import assert from 'node:assert/strict';
import { MISSIONS } from '../src/campaign/missions';
import map from '../src/net/map.json';
import { COMPUTER, EAST, EYE_HEIGHT, GUN_DAMAGE, MAX_CREW, MAX_PLAYERS, REVIVE_HP, REVIVE_RANGE, type ServerMessage, type Vec3 } from '../src/net/shared';
import { Room } from './room';

// npm test. Plays whole matches against the rules, with a pretend clock.

let now = 1_000_000;
class Client {
  readonly got: ServerMessage[] = [];
  readonly id: number;
  p: Vec3 = [0, 0, 0];
  constructor(readonly room: Room, name = 'A', gun = 'ak47') {
    const id = room.join((t) => {
      const m = JSON.parse(t) as ServerMessage;
      this.got.push(m);
      if (m.t === 'spawn') this.p = m.p;
    }, now);
    assert(id !== null);
    this.id = id;
    this.say({ t: 'hello', name, skin: 'rumi', gun });
  }
  say(m: object): boolean {
    return this.room.message(this.id, JSON.stringify(m), now);
  }
  move(p: Vec3, extra = {}): void {
    this.say({ t: 'move', p, yaw: 0, pitch: 0, lean: 0, flags: 0, gun: 'ak47', ...extra });
  }
  take<T extends ServerMessage['t']>(t: T): Extract<ServerMessage, { t: T }>[] {
    const out = this.got.filter((m) => m.t === t) as Extract<ServerMessage, { t: T }>[];
    this.got.length = 0;
    return out;
  }
  me(): { hp: number; alive: boolean; p: Vec3; kills: number } {
    this.room.tick(now);
    const s = this.got.filter((m) => m.t === 'state').at(-1);
    assert(s?.t === 'state');
    return s.players.find((q) => q.id === this.id)!;
  }
}
const run = (room: Room, ms: number): void => {
  for (let t = 0; t < ms; t += 50) {
    now += 50;
    room.tick(now);
  }
};
/** Walk without going faster than allowed. */
const walk = (c: Client, to: Vec3): void => {
  for (let i = 0; i < 400 && Math.hypot(to[0] - c.p[0], to[2] - c.p[2]) > 0.01; i++) {
    now += 50;
    const dx = to[0] - c.p[0];
    const dz = to[2] - c.p[2];
    const k = Math.min(1, 0.2 / Math.hypot(dx, dz));
    c.p = [c.p[0] + dx * k, 0, c.p[2] + dz * k];
    c.move(c.p);
  }
};
const shoot = (a: Client, b: Client, height = 1.1, at = now): void => {
  const o: Vec3 = [a.p[0], EYE_HEIGHT, a.p[2]];
  const d = [b.p[0] - o[0], height - o[1], b.p[2] - o[2]];
  const l = Math.hypot(...d);
  a.say({ t: 'shot', o, d: [d.map((v) => v / l)], at, gun: 'ak47' });
};

// Training: shots hurt nobody, one player alone cannot deploy.
const room = new Room();
const a = new Client(room, '  Ana\u0007 ');
assert.equal(a.take('welcome')[0].players[0].name, 'Ana');
const door: Vec3 = [COMPUTER[0] + 1, 0, COMPUTER[1] - 1.2];
walk(a, door);
a.got.length = 0;
a.say({ t: 'deploy' });
assert.equal(a.take('note').length, 1, 'needs a second player');
const b = new Client(room, 'Ben');
assert.equal(a.take('join')[0].name, 'Ben');
shoot(a, b);
assert.equal(b.me().hp, 100, 'training is safe');

// Teleporting and walls are refused.
b.got.length = 0;
now += 2000;
b.move([20, 0, -20]);
assert.equal(b.take('spawn').length, 1, 'teleport is put back');

// Deploy: countdown, then a match far apart, props whole.
a.say({ t: 'break', id: 3 });
a.got.length = 0;
a.say({ t: 'deploy' });
assert.equal(a.take('phase')[0].phase, 'count');
run(room, 5100);
assert.equal(b.take('phase').at(-1)!.phase, 'play');
assert(Math.hypot(a.p[0] - b.p[0], a.p[2] - b.p[2]) > 5, 'spawns apart');

// Damage, protection, walls, kills. Put them face to face through the private state.
const inside = (room: Room) => room as unknown as { players: Map<number, { state: { p: Vec3; hp: number }; past: { at: number; p: Vec3; lean: number[] }[]; protectedUntil: number; arriving: number }> };
const place = (room: Room, c: Client, p: Vec3): void => {
  const q = inside(room).players.get(c.id)!;
  q.state.p = c.p = p;
  q.past = [{ at: now - 1000, p, lean: [0, 0] }];
  q.arriving = 0;
};
const face = (): void => {
  place(room, a, [0, 0, 9]);
  place(room, b, [0, 0, 6.5]);
};
face();
shoot(a, b);
assert.equal(b.me().hp, 100, 'just spawned: protected');
run(room, 1600);
face();
shoot(a, b);
assert.equal(b.me().hp, 100 - GUN_DAMAGE.ak47);
assert.equal(a.take('hit')[0].part, 'torso');
shoot(a, b);
shoot(a, b);
shoot(a, b);
shoot(a, b);
assert(b.me().hp > 0, 'fires no faster than the gun can');
place(room, a, [0, 0, 9]);
place(room, b, [0, 0, -8]);
run(room, 500);
shoot(a, b);
assert.equal(b.take('hurt').length <= 2, true, 'walls stop bullets');

// Rewind: b moved away 150 ms ago, a still saw them there.
run(room, 9000);
face();
inside(room).players.get(b.id)!.past = [[300, 0], [140, 0], [0, 1.5]].map(([ago, x]) => ({ at: now - ago, p: [x, 0, 6.5], lean: [0, 0] }));
b.got.length = 0;
shoot(a, b, 1.1, now - 150);
assert.equal(b.take('hurt').length, 1, 'judged by what the shooter saw');

// Peeking moves the head: a shot at where it leans to hits, one at the empty middle does not.
run(room, 9000);
for (const [aim, hits] of [[0, 0], [0.3, 1]] as const) {
  run(room, 1000);
  face();
  b.move(b.p, { lean: 0.3 });
  now += 1000;
  b.got.length = 0;
  const o: Vec3 = [aim, EYE_HEIGHT, 9];
  a.say({ t: 'shot', o, d: [[0, 0, -1]], at: now, gun: 'ak47' });
  assert.equal(b.take('hurt').length, hits, 'leaning head');
}
// One bullet to the head. In a duel both start the next round, as often as they like.
const before = a.me().kills;
for (let i = 1; i <= 30; i++) {
  for (const c of [a, b]) c.say({ t: 'ping', at: now });
  run(room, 5000);
  face();
  a.got.length = b.got.length = 0;
  shoot(a, b, 1.6);
  assert.equal(a.got.filter((m) => m.t === 'kill').length, 1, 'one tap');
  assert.equal(a.me().kills, before + i);
  run(room, 3100);
  assert.equal(a.take('spawn').length, 1, 'the winner starts again too');
  assert.equal(b.take('spawn').length, 1);
}
b.say({ t: 'end' });
const over = a.got.filter((m) => m.t === 'phase').at(-1);
assert(over?.t === 'phase' && over.phase === 'over' && over.winner === a.id);
run(room, 10_200);
assert.equal(a.take('phase').at(-1)!.phase, 'training');
assert.equal(a.me().kills, 0);

// Friendly fire: training hurts too, but does not count.
walk(a, door);
a.say({ t: 'rules', rules: { mode: 'free', friendly: true } });
assert.deepEqual(b.take('rules').at(-1)!.rules, { mode: 'free', friendly: true, mission: 0 });
face();
shoot(a, b, 1.6);
assert.equal(b.me().alive, false);
assert.equal(a.me().kills, 0);
run(room, 3100);
assert.equal(b.me().alive, true);
const c = new Client(room, 'Cat');
a.say({ t: 'rules', rules: { mode: 'duel', friendly: false } });
place(room, a, door);
a.say({ t: 'rules', rules: { mode: 'duel', friendly: false } });
a.got.length = 0;
a.say({ t: 'deploy' });
assert.equal(a.take('note').length, 1, 'a duel is for two');
room.leave(c.id);

// Leaving mid-match ends it; bad messages drop the sender.
room.leave(b.id);
assert.equal(room.message(a.id, 'not json', now), false);
assert.equal(a.say({ t: 'move', p: ['x', 0, 0], yaw: null }), true);
now += 1100;
// Four seconds of messages held up by a bad line and arriving at once must not cost anyone their place.
let kept = true;
a.got.length = 0;
for (let i = 0; i < 1000; i++) kept &&= a.say({ t: 'ping', c: 1, rtt: 1 });
assert.equal(kept, true, 'a burst after a hiccup is not punished');
assert(a.take('pong').length <= 400, 'but only so many are answered');

run(room, 151_000);
assert.equal(room.size, 0, 'silent players are dropped');

const full = new Room();
for (let i = 0; i < MAX_PLAYERS; i++) new Client(full);
assert.equal(full.join(() => undefined, now), null, 'room is full');
// Career rooms hold one crew; a duel or free for all takes more.
{
  const r = new Room();
  const crew = Array.from({ length: MAX_CREW }, (_, i) => new Client(r, `Crew ${i}`));
  walk(crew[0], door);
  crew[0].say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  const got: ServerMessage[] = [];
  const link = r.join((text) => got.push(JSON.parse(text) as ServerMessage), now)!;
  assert.equal(r.message(link, JSON.stringify({ t: 'hello', name: 'Fifth', skin: 'mita', gun: 'g17' }), now), false, 'no fifth officer');
  assert.deepEqual(got.map((m) => m.t), ['full'], 'and they are told why');
  r.bye(link);
  crew[0].say({ t: 'rules', rules: { mode: 'free', friendly: false, mission: 0 } });
  new Client(r, 'Fifth');
  crew[0].say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  crew[0].got.length = 0;
  crew[0].say({ t: 'deploy' });
  assert.equal(crew[0].take('phase').length, 0, 'five cannot deploy a mission');
}

// Career: one player can deploy a career mission, a duel still needs two.
{
  const r = new Room();
  const solo = new Client(r, 'Solo');
  walk(solo, door);
  solo.say({ t: 'rules', rules: { mode: 'duel', friendly: false } });
  solo.got.length = 0;
  solo.say({ t: 'deploy' });
  assert.equal(solo.got.filter((m) => m.t === 'phase').length, 0, 'a lone duel does not start');
  assert.equal(solo.take('note').length, 1, 'a duel still needs two players');
  solo.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  solo.got.length = 0;
  solo.say({ t: 'deploy' });
  assert.equal(solo.take('phase')[0]?.phase, 'count', 'one player alone can deploy a career mission');
  run(r, 5100);
  const phase = solo.got.filter((m) => m.t === 'phase').at(-1);
  assert.equal(phase?.t === 'phase' && phase.phase, 'play', 'the lone player starts the mission');
  assert.equal(solo.me().alive, true, 'the lone player is spawned alive');
}

// Career spawns at the chosen mission start, apart and facing its yaw; bad missions use 0.
{
  const r = new Room();
  const host = new Client(r, 'Host');
  const mate = new Client(r, 'Mate');
  walk(host, door);
  host.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 2 } });
  host.got.length = mate.got.length = 0;
  host.say({ t: 'deploy' });
  run(r, 5100);
  const start = MISSIONS[2].start;
  const hs = host.got.filter((m) => m.t === 'spawn').at(-1);
  const ms = mate.got.filter((m) => m.t === 'spawn').at(-1);
  assert(hs?.t === 'spawn', 'the host gets a mission spawn');
  assert(ms?.t === 'spawn', 'the partner gets a mission spawn');
  assert(Math.abs(hs.p[0] - (start[0] + EAST)) <= 2 && hs.p[2] === start[1], 'the host spawns at the mission start');
  assert(Math.abs(ms.p[0] - (start[0] + EAST)) <= 2 && ms.p[2] === start[1], 'the partner spawns at the mission start');
  assert(Math.hypot(hs.p[0] - ms.p[0], hs.p[2] - ms.p[2]) >= 0.8, 'the two spawn at least 0.8 m apart');
  assert.equal(hs.yaw, start[2], 'the host faces the start yaw');
  assert.equal(ms.yaw, start[2], 'the partner faces the start yaw');

  const r2 = new Room();
  const solo = new Client(r2, 'Solo');
  walk(solo, door);
  solo.got.length = 0;
  solo.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 99 } });
  const rules = solo.take('rules').at(-1);
  assert.equal(rules?.rules.mission, 0, 'an invalid mission number falls back to 0');
}

// Crew messages: host to everyone else, guest to the host only, never outside a mission.
{
  const r = new Room();
  const host = new Client(r, 'Host');
  const g1 = new Client(r, 'Guest One');
  const g2 = new Client(r, 'Guest Two');
  host.got.length = g1.got.length = g2.got.length = 0;
  host.say({ t: 'crew', m: { k: 'say', g: 1, line: 'training' } });
  g1.say({ t: 'crew', m: { k: 'say', g: 1, line: 'training' } });
  assert.equal(host.got.filter((m) => m.t === 'crew').length + g1.got.filter((m) => m.t === 'crew').length + g2.got.filter((m) => m.t === 'crew').length, 0, 'crew is ignored outside a mission');
  walk(host, door);
  host.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  host.got.length = g1.got.length = g2.got.length = 0;
  host.say({ t: 'deploy' });
  host.say({ t: 'crew', m: { k: 'fail' } });
  g1.say({ t: 'crew', m: { k: 'fail' } });
  assert.equal(host.got.filter((m) => m.t === 'crew').length + g1.got.filter((m) => m.t === 'crew').length, 0, 'crew is ignored during the countdown');
  run(r, 5100);
  host.got.length = g1.got.length = g2.got.length = 0;
  host.say({ t: 'crew', m: { k: 'say', g: 2, line: 'host line' } });
  assert.equal(host.got.filter((m) => m.t === 'crew').length, 0, 'the host does not receive its own crew message');
  const guestCrew = g1.got.filter((m) => m.t === 'crew');
  assert.equal(guestCrew.length, 1, 'a guest receives the host crew message');
  assert.equal(guestCrew[0].from, host.id, 'the host crew message carries the host as sender');
  assert.deepEqual(guestCrew[0].m, { k: 'say', g: 2, line: 'host line' }, 'the host crew payload arrives intact');
  const thirdCrew = g2.got.filter((m) => m.t === 'crew');
  assert.equal(thirdCrew.length, 1, 'a third player also receives the host crew message');
  assert.equal(thirdCrew[0].from, host.id, 'the third player sees the host as sender');
  host.got.length = g1.got.length = g2.got.length = 0;
  g1.say({ t: 'crew', m: { k: 'used', step: 1 } });
  const onHost = host.got.filter((m) => m.t === 'crew');
  assert.equal(onHost.length, 1, 'a guest crew message reaches only the host');
  assert.equal(onHost[0].from, g1.id, 'the guest crew message carries the guest as sender');
  assert.equal(g1.got.filter((m) => m.t === 'crew').length, 0, 'the guest does not receive its own crew message');
  assert.equal(g2.got.filter((m) => m.t === 'crew').length, 0, 'another guest does not receive the guest crew message');
}

// Career shots are relayed as tracers but never hurt a partner, even with friendly fire on.
{
  const r = new Room();
  const a = new Client(r, 'Ana');
  const b = new Client(r, 'Ben');
  walk(a, door);
  a.say({ t: 'rules', rules: { mode: 'career', friendly: true, mission: 0 } });
  a.got.length = b.got.length = 0;
  a.say({ t: 'deploy' });
  run(r, 5100);
  place(r, a, [EAST, 0, 10]);
  place(r, b, [EAST, 0, 7.5]);
  a.got.length = b.got.length = 0;
  shoot(a, b);
  const tracers = b.got.filter((m) => m.t === 'shot');
  assert.equal(tracers.length, 1, 'a partner receives the shot for tracers');
  assert.equal(tracers[0].id, a.id, 'the relayed shot names the shooter');
  assert.equal(a.got.filter((m) => m.t === 'shot').length, 0, 'the shooter does not get its own tracer');
  assert.equal(b.got.filter((m) => m.t === 'hurt').length, 0, 'a shot does not hurt a partner');
  assert.equal(a.got.filter((m) => m.t === 'hit').length, 0, 'the shooter gets no hit on a partner');
  assert.equal(b.got.filter((m) => m.t === 'kill').length, 0, 'a shot does not kill a partner');
  const state = b.me();
  assert.equal(state.hp, 100, 'the partner keeps full health');
  assert.equal(state.alive, true, 'the partner stays alive');
}

// Vitals: self-reported health, death, no movement or shots when dead, no regen or respawn.
{
  const r = new Room();
  const a = new Client(r, 'Ana');
  const b = new Client(r, 'Ben');
  walk(a, door);
  a.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  a.got.length = b.got.length = 0;
  a.say({ t: 'deploy' });
  run(r, 5100);
  b.say({ t: 'vitals', hp: 40 });
  assert.equal(b.me().hp, 40, 'vitals lowers hp in the state');
  b.say({ t: 'vitals', hp: 0 });
  assert.equal(b.me().hp, 0, 'zero health shows as zero');
  assert.equal(b.me().alive, false, 'zero health means not alive');
  place(r, b, [EAST, 0, 12]);
  b.got.length = 0;
  b.move([EAST + 2, 0, 12]);
  assert.equal(b.me().p[0], EAST, 'a dead player cannot move');
  a.got.length = b.got.length = 0;
  shoot(b, a);
  assert.equal(a.got.filter((m) => m.t === 'shot').length, 0, 'a dead player cannot shoot');
  assert.equal(a.got.filter((m) => m.t === 'hurt').length, 0, 'a dead player cannot hurt a partner');
  b.say({ t: 'vitals', hp: 80 });
  const dead = b.me();
  assert.equal(dead.alive, false, 'further vitals cannot revive a dead player');
  assert.equal(dead.hp, 0, 'further vitals leave a dead player at zero');
  a.say({ t: 'vitals', hp: 30 });
  run(r, 7000);
  assert.equal(a.me().hp, 30, 'hp does not regenerate on a mission');
  run(r, 10_000);
  assert.equal(b.me().alive, false, 'a dead player does not respawn automatically');
}

// Revive: a living partner close by brings the dead up with REVIVE_HP; far, dead or living targets fail.
{
  const r = new Room();
  const helper = new Client(r, 'Helper');
  const victim = new Client(r, 'Victim');
  walk(helper, door);
  helper.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  helper.got.length = victim.got.length = 0;
  helper.say({ t: 'deploy' });
  run(r, 5100);
  place(r, helper, [EAST, 0, 10]);
  place(r, victim, [EAST, 0, 11]);
  victim.say({ t: 'vitals', hp: 0 });
  assert.equal(victim.me().alive, false, 'the victim is down');
  victim.got.length = 0;
  helper.say({ t: 'revive', id: victim.id });
  const up = victim.got.filter((m) => m.t === 'up');
  assert.equal(up.length, 1, 'a nearby living partner revives the dead');
  assert.equal(up[0].hp, REVIVE_HP, 'the up message carries REVIVE_HP');
  assert.equal(up[0].by, 'Helper', 'the up message names the helper');
  const revived = victim.me();
  assert.equal(revived.alive, true, 'the revived player is alive');
  assert.equal(revived.hp, REVIVE_HP, 'the revived player has REVIVE_HP');

  victim.say({ t: 'vitals', hp: 20 });
  victim.got.length = 0;
  helper.say({ t: 'revive', id: victim.id });
  assert.equal(victim.got.filter((m) => m.t === 'up').length, 0, 'reviving someone alive does nothing');
  assert.equal(victim.me().hp, 20, 'reviving someone alive leaves their health alone');

  victim.say({ t: 'vitals', hp: 0 });
  place(r, helper, [EAST, 0, 10]);
  place(r, victim, [EAST, 0, 10 + REVIVE_RANGE + 2]);
  victim.got.length = 0;
  helper.say({ t: 'revive', id: victim.id });
  assert.equal(victim.got.filter((m) => m.t === 'up').length, 0, 'a partner too far away cannot revive');
  assert.equal(victim.me().alive, false, 'the far player stays down');

  place(r, victim, [EAST, 0, 11]);
  helper.say({ t: 'vitals', hp: 0 });
  helper.got.length = 0;
  victim.got.length = 0;
  helper.say({ t: 'revive', id: victim.id });
  assert.equal(victim.got.filter((m) => m.t === 'up').length, 0, 'a dead helper cannot revive');
  assert.equal(victim.me().alive, false, 'a dead helper leaves the victim down');
}

// Again: the host restarts everyone on a new mission; guests and bad indices do nothing.
{
  const r = new Room();
  const host = new Client(r, 'Host');
  const guest = new Client(r, 'Guest');
  walk(host, door);
  host.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  host.got.length = guest.got.length = 0;
  host.say({ t: 'deploy' });
  run(r, 5100);
  host.got.length = guest.got.length = 0;
  guest.say({ t: 'again', mission: 2 });
  assert.equal(host.got.length + guest.got.length, 0, 'a guest cannot restart the mission');
  host.say({ t: 'again', mission: 99 });
  assert.equal(host.got.length + guest.got.length, 0, 'a bad mission index restarts nothing');
  guest.say({ t: 'vitals', hp: 0 });
  host.say({ t: 'vitals', hp: 20 });
  assert.equal(host.me().hp, 20, 'the host is hurt before again');
  assert.equal(guest.me().alive, false, 'the guest is down before again');
  host.got.length = guest.got.length = 0;
  host.say({ t: 'again', mission: 1 });
  const start = MISSIONS[1].start;
  for (const c of [host, guest]) {
    const rules = c.got.filter((m) => m.t === 'rules').at(-1);
    assert.deepEqual(rules?.rules, { mode: 'career', friendly: false, mission: 1 }, 'again broadcasts the new rules');
    const phase = c.got.filter((m) => m.t === 'phase').at(-1);
    assert.equal(phase?.t === 'phase' && phase.phase, 'play', 'again broadcasts the play phase');
    assert.equal(phase?.t === 'phase' && phase.host, host.id, 'the phase keeps the host');
    const spawn = c.got.filter((m) => m.t === 'spawn').at(-1);
    assert(spawn?.t === 'spawn', 'again respawns every player');
    assert(Math.abs(spawn.p[0] - (start[0] + EAST)) <= 2 && spawn.p[2] === start[1], 'again spawns at the new mission start');
    assert.equal(spawn.yaw, start[2], 'again spawns facing the start yaw');
    const state = c.me();
    assert.equal(state.alive, true, 'again brings every player back alive');
    assert.equal(state.hp, 100, 'again restores full health');
  }
}

// Leaving: a guest leaving keeps the mission going, the host leaving returns everyone to training.
{
  const r = new Room();
  const host = new Client(r, 'Host');
  const g1 = new Client(r, 'Guest One');
  const g2 = new Client(r, 'Guest Two');
  walk(host, door);
  host.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  host.got.length = g1.got.length = g2.got.length = 0;
  host.say({ t: 'deploy' });
  run(r, 5100);
  host.got.length = g1.got.length = g2.got.length = 0;
  r.leave(g1.id);
  assert.equal(host.got.filter((m) => m.t === 'leave').length, 1, 'the host hears that a guest left');
  assert.equal(host.got.filter((m) => m.t === 'phase').length, 0, 'a guest leaving does not change the phase');
  host.say({ t: 'crew', m: { k: 'fail' } });
  assert.equal(g2.got.filter((m) => m.t === 'crew').length, 1, 'the mission still passes crew after a guest leaves');
  run(r, 100);
  assert.equal(host.got.filter((m) => m.t === 'phase').length + g2.got.filter((m) => m.t === 'phase').length, 0, 'a guest leaving keeps the mission playing');
  host.got.length = g2.got.length = 0;
  r.leave(host.id);
  const phase = g2.got.filter((m) => m.t === 'phase').at(-1);
  assert.equal(phase?.t === 'phase' && phase.phase, 'training', 'the host leaving returns the others to training');
  const notes = g2.got.filter((m) => m.t === 'note');
  assert.equal(notes.length, 1, 'the others get a note when the host leaves');
  assert(notes[0].text.includes('Host'), 'the note says the host left');
  const spawn = g2.got.filter((m) => m.t === 'spawn').at(-1);
  assert(spawn?.t === 'spawn', 'the remaining player comes back to training');
  assert(Math.abs(spawn.p[0]) < 10, 'the remaining player is spawned in the range, not the depot');
}

// Ending a career mission goes back to training, not the scoreboard.
{
  const r = new Room();
  const host = new Client(r, 'Host');
  const guest = new Client(r, 'Guest');
  walk(host, door);
  host.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  host.got.length = guest.got.length = 0;
  host.say({ t: 'deploy' });
  run(r, 5100);
  host.got.length = guest.got.length = 0;
  host.say({ t: 'end' });
  for (const c of [host, guest]) {
    const phase = c.got.filter((m) => m.t === 'phase').at(-1);
    assert.equal(phase?.t === 'phase' && phase.phase, 'training', 'end on a mission goes back to training');
    assert.equal(phase?.t === 'phase' && phase.winner, undefined, 'end on a mission shows no scoreboard winner');
    assert.equal(c.got.filter((m) => m.t === 'phase' && m.phase === 'over').length, 0, 'end on a mission never enters the scoreboard');
  }
  assert.equal(host.me().alive, true, 'the host is back alive in training');
}

// Joining mid-mission spawns at the mission start and teaches host, rules and phase.
{
  const r = new Room();
  const host = new Client(r, 'Host');
  const mate = new Client(r, 'Mate');
  walk(host, door);
  host.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 2 } });
  host.got.length = mate.got.length = 0;
  host.say({ t: 'deploy' });
  run(r, 5100);
  const late = new Client(r, 'Late');
  const welcome = late.got.find((m) => m.t === 'welcome');
  assert(welcome?.t === 'welcome', 'a late player is welcomed');
  assert.equal(welcome.host, host.id, 'the welcome names the host');
  assert.deepEqual(welcome.rules, { mode: 'career', friendly: false, mission: 2 }, 'the welcome carries the mission rules');
  assert.equal(welcome.phase, 'play', 'the welcome says the mission is playing');
  const spawn = late.got.find((m) => m.t === 'spawn');
  assert(spawn?.t === 'spawn', 'a late player is spawned');
  const start = MISSIONS[2].start;
  assert(Math.abs(spawn.p[0] - (start[0] + EAST)) <= 2 && spawn.p[2] === start[1], 'the late player spawns at the mission start');
  assert.equal(spawn.yaw, start[2], 'the late player faces the start yaw');
  assert.equal(late.me().alive, true, 'the late player starts alive');
}

// Depot: players walk around the depot and break depot props during a mission only.
{
  const r = new Room();
  const a = new Client(r, 'Ana');
  const b = new Client(r, 'Ben');
  a.got.length = b.got.length = 0;
  a.say({ t: 'break', id: map.props + 1 });
  assert.equal(b.got.filter((m) => m.t === 'break').length, 0, 'a prop above map.props cannot be broken in training');
  walk(a, door);
  a.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 0 } });
  a.got.length = b.got.length = 0;
  a.say({ t: 'deploy' });
  run(r, 5100);
  run(r, 500);
  const step1: Vec3 = [a.p[0] + 0.5, 0, a.p[2]];
  a.move(step1);
  run(r, 100);
  const step2: Vec3 = [step1[0] + 0.5, 0, step1[2] + 0.5];
  a.move(step2);
  assert.deepEqual(a.me().p, step2, 'a player can walk around the depot');
  assert(Math.abs(a.me().p[0] - (MISSIONS[0].start[0] + EAST)) < 5, 'the depot is near EAST');
  b.got.length = 0;
  a.say({ t: 'break', id: map.props + 1 });
  const broke = b.got.filter((m) => m.t === 'break');
  assert.equal(broke.length, 1, 'a prop above map.props can be broken during a mission');
  assert.equal(broke[0].id, map.props + 1, 'the broken prop id is passed on');
}

// A dropped connection: the place is kept for a while and the same key gets it back, mission and all.
{
  const KEY = 'a-secret-only-the-guest-knows';
  const again = (r: Room, key: string): Client => {
    const c = Object.create(Client.prototype) as { -readonly [K in keyof Client]: Client[K] };
    Object.assign(c, { got: [], room: r, p: [0, 0, 0] });
    c.id = r.join((t) => c.got.push(JSON.parse(t)), now)!;
    c.say({ t: 'hello', name: 'Guest', skin: 'rumi', gun: 'ak47', key });
    return c;
  };
  const r = new Room();
  const host = new Client(r, 'Host');
  const guest = again(r, KEY);
  walk(host, door);
  host.say({ t: 'rules', rules: { mode: 'career', friendly: false, mission: 1 } });
  host.say({ t: 'deploy' });
  run(r, 5100);
  guest.say({ t: 'vitals', hp: 40 });
  const was = guest.got.find((m) => m.t === 'welcome');
  assert(was?.t === 'welcome');
  host.got.length = 0;
  r.drop(guest.id, now);
  run(r, 20_000);
  assert.equal(host.got.filter((m) => m.t === 'phase' || m.t === 'leave').length, 0, 'the mission goes on without them');
  const thief = again(r, 'some-other-long-enough-key');
  const got = thief.got.find((m) => m.t === 'welcome');
  assert(got?.t === 'welcome' && got.id !== was.id, 'another key gets a new player, not the old place');
  r.bye(thief.id);
  const back = again(r, KEY);
  const now2 = back.got.find((m) => m.t === 'welcome');
  assert(now2?.t === 'welcome' && now2.id === was.id && now2.phase === 'play', 'the same key gets the same player back in the mission');
  assert.equal(now2.players.find((q) => q.id === was.id)?.hp, 40, 'with the health they had');
  assert.equal(back.got.filter((m) => m.t === 'spawn').length, 0, 'and is not sent back to the gate');
  r.drop(guest.id, now);
  back.got.length = 0;
  run(r, 100);
  assert(back.got.some((m) => m.t === 'state'), 'the old connection closing late changes nothing');
  assert.equal(r.message(guest.id, '{"t":"ping","c":1,"rtt":1}', now), false, 'the old connection is not listened to');
  r.drop(back.id, now);
  run(r, 41_000);
  assert(host.got.some((m) => m.t === 'leave'), 'after that they are gone');
}
console.log('room rules: all passed');
