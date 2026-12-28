import { GUN_ORDER, GUNS } from '../src/guns/catalog';
import { MISSIONS } from '../src/campaign/missions';
import map from '../src/net/map.json';
import {
  BREAK_SECONDS, COMPUTER, COMPUTER_RANGE, COUNT_SECONDS, EAST, EYE_HEIGHT, FLAG, GUN_DAMAGE, MAX_HEALTH, MAX_CREW, MAX_LEAN, MAX_PLAYERS,
  MAX_REWIND_MS, MELEE_DAMAGE, MELEE_MS, MELEE_RANGE, NAME_MAX, PART_SCALE, PROTECT_SECONDS, rayBox, rayPlayer, REGEN_DELAY, REGEN_PER_SECOND, RESPAWN_SECONDS, REVIVE_HP, REVIVE_RANGE, SILENCE_MS, AWAY_MS, SKINS, SPRINT_SPEED,
  TRAINING_SPAWNS,
  type ClientMessage, type MatchPhase, type PlayerState, type Rules, type ServerMessage, type Vec3,
} from '../src/net/shared';

// One room's rules. No sockets or timers in here: the caller passes messages
// and the time in, so the whole match can be tested without a server.

const FLAG_MASK = FLAG.sprint | FLAG.aim | FLAG.reload | FLAG.light | FLAG.crouch;
/** Messages counted per second; the rest are ignored. After a hiccup, seconds of them can arrive at once. */
const MESSAGE_LIMIT = 400;
/** Furthest anyone can be from the middle of the range. */
const FAR = 160;
/** Props in the depot are numbered after the ones in map.json. */
const MAX_PROPS = 1000;

interface Past {
  at: number;
  p: Vec3;
  /** Where the head leans to, metres in x and z. */
  lean: [number, number];
}

interface Player {
  state: PlayerState;
  send: (text: string) => void;
  ready: boolean;
  /** Recent positions, for judging shots by what the shooter saw. */
  past: Past[];
  movedAt: number;
  /** Told to go to its new place; older positions still on the way are ignored. */
  arriving: number;
  hurtAt: number;
  respawnAt: number;
  protectedUntil: number;
  /** Shots it may fire right now (two, for late packets); refills at the gun's rate. */
  shots: number;
  shotAt: number;
  meleeAt: number;
  windowAt: number;
  messages: number;
  /** The connection this player is on, and the secret that lets them come back on another. */
  link: number;
  key: string;
  /** When the connection dropped, 0 while it is up. */
  awayAt: number;
}

const finite = (v: unknown, limit: number): v is number => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= limit;
const vec = (v: unknown, limit: number): v is Vec3 => Array.isArray(v) && v.length === 3 && v.every((x) => finite(x, limit));

export class Room {
  private readonly players = new Map<number, Player>();
  /** Connections to players. A player who comes back is on a new one. */
  private readonly links = new Map<number, Player>();
  private readonly broken = new Set<number>();
  private phase: MatchPhase = 'training';
  private rules: Rules = { mode: 'duel', friendly: false, mission: 0 };
  /** Who runs the guards in a career mission. */
  private host = 0;
  private ends = 0;
  private nextId = 1;
  private last = 0;

  get size(): number {
    return this.players.size;
  }

  /** Returns the number of the new connection, or null when the room is full. */
  join(send: (text: string) => void, now: number): number | null {
    if (this.players.size >= MAX_PLAYERS) return null;
    const id = this.nextId++;
    const p: Player = {
      state: { id, name: 'Player', skin: 'mita', gun: 'g17', p: [0, 0, 8.7], yaw: 0, pitch: 0, lean: 0, flags: 0, hp: MAX_HEALTH, alive: false, kills: 0, deaths: 0, ping: 0 },
      send, ready: false, past: [], movedAt: now, arriving: 0, hurtAt: 0, respawnAt: 0, protectedUntil: 0, shots: 0, shotAt: now, meleeAt: 0, windowAt: now, messages: 0, link: id, key: '', awayAt: 0,
    };
    this.players.set(id, p);
    this.links.set(id, p);
    return id;
  }

  /** They left on purpose, or talk nonsense. */
  bye(link: number): void {
    const p = this.links.get(link);
    if (p) this.leave(p.state.id);
  }

  /** The connection is gone. Someone who did not say goodbye may still come back. */
  drop(link: number, now: number): void {
    const p = this.links.get(link);
    this.links.delete(link);
    if (!p) return;
    if (!p.ready || !p.key) {
      this.leave(p.state.id);
      return;
    }
    p.awayAt = now;
    p.protectedUntil = now + AWAY_MS;
    p.send = () => undefined;
    this.all({ t: 'note', text: `${p.state.name} lost the connection` });
  }

  /** The same player on a new connection: everything stays as it was. */
  private back(now: number, fresh: Player, p: Player): void {
    this.players.delete(fresh.state.id);
    this.links.delete(p.link);
    this.links.set(fresh.link, p);
    p.link = fresh.link;
    p.send = fresh.send;
    p.windowAt = now;
    p.messages = p.protectedUntil = 0;
    this.tell(p, { t: 'welcome', rules: this.rules, host: this.host, id: p.state.id, now, phase: this.phase, ends: this.ends, broken: [...this.broken], players: this.states() });
    for (const o of this.ready()) if (o !== p) this.tell(o, { t: 'note', text: `${p.state.name} is back` });
  }

  private leave(id: number): void {
    const p = this.players.get(id);
    if (!p) return;
    this.players.delete(id);
    this.links.delete(p.link);
    if (p.ready) this.all({ t: 'leave', id, name: p.state.name });
    if (this.career && id === this.host && this.players.size) {
      this.enter('training', this.last);
      this.all({ t: 'note', text: `${p.state.name} ran the mission and left` });
    }
    if (!this.players.size) {
      this.phase = 'training';
      this.ends = 0;
      this.broken.clear();
    }
  }

  /** A career mission is on. */
  private get career(): boolean {
    return this.phase === 'play' && this.rules.mode === 'career';
  }

  /** Returns false when the client should be dropped. */
  message(link: number, text: string, now: number): boolean {
    const p = this.links.get(link);
    if (!p || text.length > 6000) return false;
    if (now - p.windowAt > 1000) {
      p.windowAt = now;
      p.messages = 0;
    }
    if (++p.messages > MESSAGE_LIMIT) return true;
    let m: ClientMessage;
    try {
      m = JSON.parse(text) as ClientMessage;
    } catch {
      return false;
    }
    if (!m || typeof m !== 'object') return false;
    if (m.t === 'bye') return false;
    if (m.t === 'hello') return this.hello(p, m, now);
    if (p.ready) this.handle(p, m, now);
    return true;
  }

  /** False when there is no place left for them. */
  private hello(p: Player, m: ClientMessage & { t: 'hello' }, now: number): boolean {
    if (p.ready) return true;
    const key = typeof m.key === 'string' && m.key.length >= 16 && m.key.length <= 64 ? m.key : '';
    const before = key && [...this.players.values()].find((o) => o.ready && o.key === key);
    if (before) {
      this.back(now, p, before);
      return true;
    }
    if (this.rules.mode === 'career' && this.ready().length >= MAX_CREW) {
      this.tell(p, { t: 'full' });
      return false;
    }
    p.key = key;
    p.ready = true;
    // Control characters out; the browser shows names as plain text only.
    const name = typeof m.name === 'string' ? m.name.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e]/g, '').trim().slice(0, NAME_MAX) : '';
    p.state.name = name || `Player ${p.state.id}`;
    if (SKINS.includes(m.skin)) p.state.skin = m.skin;
    if (GUN_ORDER.includes(m.gun)) p.state.gun = m.gun;
    if (this.ready().length === 1) this.setRules(m.rules);
    // A duel is for two: a third player turns it into a free for all.
    else if (this.phase === 'play' && this.rules.mode === 'duel') this.rules = { ...this.rules, mode: 'free' };
    this.tell(p, { t: 'welcome', rules: this.rules, host: this.host, id: p.state.id, now, phase: this.phase, ends: this.ends, broken: [...this.broken], players: this.states() });
    for (const o of this.players.values()) if (o !== p && o.ready) {
      this.tell(o, { t: 'join', id: p.state.id, name: p.state.name });
      this.tell(o, { t: 'rules', rules: this.rules });
    }
    this.spawn(p, now);
    return true;
  }

  private handle(p: Player, m: ClientMessage, now: number): void {
    const s = p.state;
    switch (m.t) {
      case 'move': {
        if (!vec(m.p, FAR) || !finite(m.yaw, 1e4) || !finite(m.pitch, 2) || !finite(m.lean, MAX_LEAN) || !finite(m.flags, 255) || !s.alive) return;
        if (GUN_ORDER.includes(m.gun)) s.gun = m.gun;
        s.yaw = m.yaw;
        s.pitch = m.pitch;
        s.lean = m.lean;
        s.flags = (m.flags & FLAG_MASK) | (now < p.protectedUntil ? FLAG.protected : 0);
        const to: Vec3 = [m.p[0], 0, m.p[2]];
        const step = Math.hypot(to[0] - s.p[0], to[2] - s.p[2]);
        if (p.arriving) {
          if (step > 1 && now - p.arriving < 1500) return;
          p.arriving = 0;
        }
        // Whoever was cut off kept walking on their own screen.
        const allowed = SPRINT_SPEED * 1.3 * Math.min(p.awayAt ? AWAY_MS / 1000 : 1, (now - p.movedAt) / 1000) + 0.6;
        p.movedAt = now;
        p.awayAt = 0;
        if (step > allowed || this.blocked(to)) {
          p.arriving = now;
          this.tell(p, { t: 'spawn', p: s.p, yaw: s.yaw, fix: true });
          return;
        }
        s.p = to;
        p.past.push({ at: now, p: to, lean: [Math.cos(s.yaw) * s.lean, -Math.sin(s.yaw) * s.lean] });
        while (p.past.length && now - p.past[0].at > MAX_REWIND_MS + 200) p.past.shift();
        return;
      }
      case 'shot':
        this.shot(p, m, now);
        return;
      case 'melee':
        this.melee(p, now);
        return;
      case 'break':
        if (!Number.isInteger(m.id) || m.id < 0 || m.id >= (this.career ? MAX_PROPS : map.props) || this.broken.has(m.id) || !s.alive) return;
        this.broken.add(m.id);
        this.all({ t: 'break', id: m.id }, p);
        return;
      case 'reset':
        if (this.phase !== 'training' && this.phase !== 'count') return;
        this.broken.clear();
        this.all({ t: 'reset' });
        return;
      case 'deploy':
        if (!this.atComputer(p)) return;
        if (this.phase === 'count') this.enter('training', now, false);
        else if (this.phase !== 'training') return;
        else if (this.rules.mode === 'career') {
          if (this.ready().length > MAX_CREW) {
            this.tell(p, { t: 'note', text: `Career missions are for up to ${MAX_CREW} players` });
            return;
          }
          this.host = p.state.id;
          this.enter('count', now);
        } else if (this.ready().length < 2) this.tell(p, { t: 'note', text: 'Deploying needs a second player' });
        else if (this.rules.mode === 'duel' && this.ready().length > 2) this.tell(p, { t: 'note', text: '1v1 is for two players. Switch to free for all.' });
        else this.enter('count', now);
        return;
      case 'rules':
        if (this.phase !== 'training' || !this.atComputer(p)) return;
        this.setRules(m.rules);
        this.all({ t: 'rules', rules: this.rules });
        return;
      case 'end':
        if (this.phase === 'play') this.enter(this.career ? 'training' : 'over', now);
        return;
      case 'crew':
        if (!this.career || !m.m || typeof m.m !== 'object') return;
        if (s.id === this.host) this.all({ t: 'crew', from: s.id, m: m.m }, p);
        else {
          const host = this.players.get(this.host);
          if (host) this.tell(host, { t: 'crew', from: s.id, m: m.m });
        }
        return;
      case 'vitals':
        if (!this.career || !s.alive || !finite(m.hp, MAX_HEALTH)) return;
        s.hp = Math.max(0, m.hp);
        s.alive = s.hp > 0;
        if (!s.alive) s.deaths += 1;
        return;
      case 'revive': {
        const q = this.players.get(m.id);
        if (!this.career || !s.alive || !q?.ready || q.state.alive || Math.hypot(q.state.p[0] - s.p[0], q.state.p[2] - s.p[2]) > REVIVE_RANGE + 0.7) return;
        q.state.alive = true;
        q.state.hp = REVIVE_HP;
        q.movedAt = now;
        this.tell(q, { t: 'up', hp: REVIVE_HP, by: s.name });
        return;
      }
      case 'again':
        if (!this.career || s.id !== this.host || !MISSIONS[m.mission]) return;
        this.rules = { ...this.rules, mission: m.mission };
        this.all({ t: 'rules', rules: this.rules });
        this.enter('play', now);
        return;
      case 'ping':
        if (!finite(m.c, 1e15)) return;
        if (finite(m.rtt, 1e4)) s.ping = Math.max(0, Math.round(m.rtt));
        this.tell(p, { t: 'pong', c: m.c, now });
    }
  }

  private atComputer({ state: s }: Player): boolean {
    return Math.hypot(s.p[0] - COMPUTER[0], s.p[2] - COMPUTER[1]) <= COMPUTER_RANGE + 0.7;
  }

  private setRules(r: Rules | undefined): void {
    if (!r || typeof r !== 'object') return;
    this.rules = { mode: r.mode === 'free' || r.mode === 'career' ? r.mode : 'duel', friendly: r.friendly === true, mission: MISSIONS[r.mission] ? r.mission : 0 };
  }

  private shot(p: Player, m: ClientMessage & { t: 'shot' }, now: number): void {
    const s = p.state;
    if (!s.alive || !GUN_ORDER.includes(m.gun) || !vec(m.o, FAR) || !finite(m.at, 1e15) || !Array.isArray(m.d)) return;
    const gun = GUNS[m.gun];
    if (!m.d.length || m.d.length > gun.pellets) return;
    for (const d of m.d) if (!vec(d, 1.01) || Math.abs(Math.hypot(...d) - 1) > 0.01) return;
    if (Math.hypot(m.o[0] - s.p[0], m.o[1] - EYE_HEIGHT, m.o[2] - s.p[2]) > 1.2) return;
    p.shots = Math.min(2, p.shots + ((now - p.shotAt) / 1000) * (gun.stats.rpm / 60) * 1.15);
    p.shotAt = now;
    if (p.shots < 1) return;
    p.shots -= 1;
    s.gun = m.gun;
    p.protectedUntil = 0;
    this.all({ t: 'shot', id: s.id, o: m.o, d: m.d, gun: m.gun }, p);
    // Partners cannot hurt each other; the host judges hits on guards.
    if (this.career) return;
    const match = this.phase === 'play';
    if (!match && !(this.rules.friendly && this.phase !== 'over')) return;

    const at = Math.min(now, Math.max(now - MAX_REWIND_MS, m.at));
    const hurt = new Map<Player, { damage: number; part: 'head' | 'torso' | 'legs' }>();
    for (const d of m.d) {
      const wall = this.wall(m.o, d);
      let best: { q: Player; part: 'head' | 'torso' | 'legs'; distance: number } | null = null;
      for (const q of this.players.values()) {
        if (q === p || !q.ready || !q.state.alive || now < q.protectedUntil) continue;
        const then = this.positionAt(q, at);
        const h = rayPlayer(m.o, d, then.p, best?.distance ?? wall, then.lean, q.state.flags & FLAG.crouch ? 1 : 0);
        if (h) best = { q, ...h };
      }
      if (!best) continue;
      const sum = hurt.get(best.q) ?? { damage: 0, part: best.part };
      sum.damage += GUN_DAMAGE[m.gun] * PART_SCALE[best.part];
      if (best.part === 'head') sum.part = 'head';
      hurt.set(best.q, sum);
    }
    for (const [q, h] of hurt) this.damage(p, q, Math.round(h.damage), h.part, now);
  }

  /** The gun swung at the nearest player right in front. */
  private melee(p: Player, now: number): void {
    const s = p.state;
    if (!s.alive || this.career || now - p.meleeAt < MELEE_MS - 100) return;
    p.meleeAt = now;
    if (this.phase !== 'play' && !(this.rules.friendly && this.phase !== 'over')) return;
    for (const q of this.players.values()) {
      const [dx, dz] = [q.state.p[0] - s.p[0], q.state.p[2] - s.p[2]];
      const far = Math.hypot(dx, dz);
      if (q === p || !q.ready || !q.state.alive || now < q.protectedUntil || far > MELEE_RANGE + 0.3 || far < 0.01) continue;
      const d: Vec3 = [dx / far, 0, dz / far];
      if (-Math.sin(s.yaw) * d[0] - Math.cos(s.yaw) * d[2] < 0.65 || this.wall([s.p[0], 1.2, s.p[2]], d) < far) continue;
      this.damage(p, q, MELEE_DAMAGE, 'torso', now);
      return;
    }
  }

  private damage(p: Player, q: Player, damage: number, part: 'head' | 'torso' | 'legs', now: number): void {
    const s = p.state;
    const match = this.phase === 'play';
    const v = q.state;
    v.hp = Math.max(0, v.hp - damage);
    q.hurtAt = now;
    const killed = v.hp === 0;
    this.tell(p, { t: 'hit', victim: v.id, part, damage, killed });
    this.tell(q, { t: 'hurt', by: s.id, from: s.p, damage, hp: v.hp });
    if (!killed) return;
    v.alive = false;
    q.respawnAt = now + RESPAWN_SECONDS * 1000;
    if (match) {
      v.deaths += 1;
      s.kills += 1;
      // The round is over: the winner starts again too.
      if (this.rules.mode === 'duel') p.respawnAt = q.respawnAt;
    }
    this.all({ t: 'kill', by: s.id, victim: v.id, gun: s.gun, head: part === 'head' });
  }

  tick(now: number): void {
    const dt = Math.min(0.5, (now - (this.last || now)) / 1000);
    this.last = now;
    for (const [id, p] of this.players) if (now - p.windowAt > (this.links.has(p.link) ? SILENCE_MS : AWAY_MS)) this.leave(id);
    const enough = this.rules.mode === 'career' ? this.players.has(this.host) : this.ready().length >= 2;
    if (this.phase === 'count' && !enough) this.enter('training', now, false);
    else if (this.phase === 'play' && !enough) this.enter('over', now);
    else if (this.ends && now >= this.ends) this.enter(this.phase === 'count' ? 'play' : this.phase === 'play' ? 'over' : 'training', now);
    for (const p of this.players.values()) {
      const s = p.state;
      if (!p.ready) continue;
      if (p.respawnAt && now >= p.respawnAt && this.phase !== 'over') this.spawn(p, now);
      // A duel round has no second wind.
      if (s.alive && !(this.phase === 'play' && this.rules.mode !== 'free') && s.hp < MAX_HEALTH && now - p.hurtAt > REGEN_DELAY * 1000) s.hp = Math.min(MAX_HEALTH, s.hp + REGEN_PER_SECOND * dt);
    }
    this.all({ t: 'state', now, players: this.states() });
  }

  private enter(phase: MatchPhase, now: number, fresh = true): void {
    this.phase = phase;
    const seconds = { training: 0, count: COUNT_SECONDS, play: 0, over: BREAK_SECONDS }[phase];
    this.ends = seconds ? now + seconds * 1000 : 0;
    const best = this.ready().sort((a, b) => b.state.kills - a.state.kills || a.state.deaths - b.state.deaths)[0];
    this.all({ t: 'phase', phase, ends: this.ends, host: this.host, ...(phase === 'over' && best ? { winner: best.state.id } : {}) });
    if (!fresh || (phase !== 'play' && phase !== 'training')) return;
    this.broken.clear();
    for (const p of this.ready()) {
      p.state.alive = false;
      p.state.kills = p.state.deaths = 0;
      p.respawnAt = 0;
    }
    for (const p of this.ready()) this.spawn(p, now);
  }

  private spawn(p: Player, now: number): void {
    const others = this.ready().filter((o) => o !== p && o.state.alive);
    const { start } = MISSIONS[this.rules.mission];
    const spots = this.career ? [0, 1, -1, 2, -2, 3, -3, 4].map((side) => [start[0] + EAST + side, start[1], start[2]]) : this.phase === 'play' || this.phase === 'over' ? map.spawns : TRAINING_SPAWNS.map(([x, z]) => [x, z, 0]);
    // Far from everyone in a match; just not on top of anyone in training.
    let best = spots[0];
    let score = -1;
    for (const spot of spots) {
      const near = Math.min(30, ...others.map((o) => Math.hypot(o.state.p[0] - spot[0], o.state.p[2] - spot[1])));
      const v = this.phase === 'play' && !this.career ? near + Math.random() * 6 : near >= 0.8 ? 1 : 0;
      if (v > score) [best, score] = [spot, v];
    }
    const s = p.state;
    s.p = [best[0], 0, best[1]];
    s.yaw = best[2];
    s.pitch = 0;
    s.lean = 0;
    s.hp = MAX_HEALTH;
    s.alive = true;
    p.past = [{ at: now, p: s.p, lean: [0, 0] }];
    p.movedAt = p.arriving = now;
    p.respawnAt = 0;
    p.protectedUntil = this.phase === 'play' && !this.career ? now + PROTECT_SECONDS * 1000 : 0;
    this.tell(p, { t: 'spawn', p: s.p, yaw: s.yaw });
  }

  private positionAt(q: Player, at: number): Pick<Past, 'p' | 'lean'> {
    const { past } = q;
    for (let i = past.length - 1; i > 0; i--) {
      const a = past[i - 1];
      const b = past[i];
      if (a.at > at) continue;
      const k = b.at > a.at ? Math.min(1, (at - a.at) / (b.at - a.at)) : 1;
      const mix = (from: number, to: number): number => from + (to - from) * k;
      return { p: [mix(a.p[0], b.p[0]), 0, mix(a.p[2], b.p[2])], lean: [mix(a.lean[0], b.lean[0]), mix(a.lean[1], b.lean[1])] };
    }
    return past[0] ?? { p: q.state.p, lean: [0, 0] };
  }

  /** Distance to the first wall or whole prop along a ray. */
  private wall(o: Vec3, d: Vec3): number {
    let far = 80;
    for (const [x0, x1, y0, y1, z0, z1, prop] of map.boxes) {
      if (this.broken.has(prop)) continue;
      far = rayBox(o, d, [x0, y0, z0], [x1, y1, z1], far) ?? far;
    }
    return far;
  }

  private blocked([x, , z]: Vec3): boolean {
    return map.boxes.some(([x0, x1, y0, y1, z0, z1, prop]) => y1 > 0.12 && y0 < 1.72 && x > x0 && x < x1 && z > z0 && z < z1 && !this.broken.has(prop));
  }

  private ready(): Player[] {
    return [...this.players.values()].filter((p) => p.ready);
  }

  private states(): PlayerState[] {
    const r = (v: number): number => Math.round(v * 1000) / 1000;
    return this.ready().map(({ state: s }) => ({ ...s, p: [r(s.p[0]), 0, r(s.p[2])], yaw: r(s.yaw), pitch: r(s.pitch), lean: r(s.lean), hp: Math.round(s.hp) }));
  }

  private tell(p: Player, m: ServerMessage): void {
    p.send(JSON.stringify(m));
  }

  private all(m: ServerMessage, except?: Player): void {
    const text = JSON.stringify(m);
    for (const p of this.players.values()) if (p.ready && p !== except) p.send(text);
  }
}
