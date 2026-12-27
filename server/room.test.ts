import assert from 'node:assert/strict';
import { COMPUTER, EYE_HEIGHT, GUN_DAMAGE, MAX_PLAYERS, type ServerMessage, type Vec3 } from '../src/net/shared';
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
const inside = room as unknown as { players: Map<number, { state: { p: Vec3; hp: number }; past: { at: number; p: Vec3; lean: number[] }[]; protectedUntil: number; arriving: number }> };
const place = (c: Client, p: Vec3): void => {
  const q = inside.players.get(c.id)!;
  q.state.p = c.p = p;
  q.past = [{ at: now - 1000, p, lean: [0, 0] }];
  q.arriving = 0;
};
const face = (): void => {
  place(a, [0, 0, 9]);
  place(b, [0, 0, 6.5]);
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
place(a, [0, 0, 9]);
place(b, [0, 0, -8]);
run(room, 500);
shoot(a, b);
assert.equal(b.take('hurt').length <= 2, true, 'walls stop bullets');

// Rewind: b moved away 150 ms ago, a still saw them there.
run(room, 9000);
face();
inside.players.get(b.id)!.past = [[300, 0], [140, 0], [0, 1.5]].map(([ago, x]) => ({ at: now - ago, p: [x, 0, 6.5], lean: [0, 0] }));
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
assert.deepEqual(b.take('rules').at(-1)!.rules, { mode: 'free', friendly: true });
face();
shoot(a, b, 1.6);
assert.equal(b.me().alive, false);
assert.equal(a.me().kills, 0);
run(room, 3100);
assert.equal(b.me().alive, true);
const c = new Client(room, 'Cat');
a.say({ t: 'rules', rules: { mode: 'duel', friendly: false } });
place(a, door);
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
let alive = true;
for (let i = 0; i < 200; i++) alive &&= a.say({ t: 'ping', c: 1, rtt: 1 });
assert.equal(alive, false, 'flooding is cut off');

run(room, 151_000);
assert.equal(room.size, 0, 'silent players are dropped');

const full = new Room();
for (let i = 0; i < MAX_PLAYERS; i++) new Client(full);
assert.equal(full.join(() => undefined, now), null, 'room is full');
console.log('room rules: all passed');
