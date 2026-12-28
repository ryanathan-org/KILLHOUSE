import * as THREE from 'three';
import { GUNS } from '../guns/catalog';
import { RemotePlayer } from '../net/RemotePlayer';
import { FLAG, INTERP_MS, type GuardRow, type HitPart, type PlayerState, type Vec3 } from '../net/shared';
import { EAST } from '../world/Compound';
import type { GuardSpec } from './missions';
import type { Nav, Spot } from './Nav';

// One guard. He only knows what he has seen or heard: `known` is where he
// believes you are, never where you really are. How it is meant to feel comes
// from what makes such fights fair and readable: a human pause before the first
// shot, opening shots that miss, few guards firing at once while the rest move,
// cover and reloads out of sight, and calls that tell you what they are up to.

export interface Person {
  id: number;
  x: number;
  z: number;
  headX: number;
  headZ: number;
  speed: number;
  alive: boolean;
  lit: boolean;
  /** 0 standing to 1 crouched. */
  crouch: number;
}

export interface World {
  nav: Nav;
  guards: Guard[];
  /** The player this guard is dealing with right now. */
  me: Person;
  now: number;
  error: number;
  /** May this guard shoot now? At most a few do at the same time. */
  token(g: Guard): boolean;
  /** Fire one shot; the campaign works out where it goes and who it hits. */
  shoot(g: Guard, origin: THREE.Vector3, directions: THREE.Vector3[]): void;
  say(g: Guard, line: string): void;
  /** Tell the others nearby. */
  alarm(g: Guard, radius: number): void;
}

type Plan = 'custody' | 'post' | 'check' | 'engage' | 'toCover' | 'cover' | 'peek' | 'hold' | 'flank' | 'hunt';

const pick = <T>(list: T[]): T => list[Math.floor(Math.random() * list.length)];
const rand = (a: number, b: number): number => a + Math.random() * (b - a);
const yawTo = (dx: number, dz: number): number => Math.atan2(-dx, -dz);
const wrap = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));
const gauss = (): number => (Math.random() + Math.random() + Math.random() - 1.5) * 1.15;

export class Guard {
  readonly body: RemotePlayer;
  hp = 0;
  plan: Plan = 'post';
  /** In the fight, waiting in reserve, or not in this mission. */
  active = false;
  /** 0 has no idea, 1 sure. */
  aware = 0;
  alert = false;
  sees = false;
  known: Spot | null = null;
  knownAt = -1e9;
  shootingAt = -1e9;
  spec!: GuardSpec;
  /** Has given up: hands in the air. */
  hands = false;
  /** Arrested: walks with whoever `target` is, unless told to wait. */
  cuffed = false;
  waiting = false;
  private gaveUpAt = -1e9;
  private corneredFor = 0;
  private pathAt = 0;

  x = 0;
  z = 0;
  yaw = 0;
  private pitch = 0;
  private lean = 0;
  private crouch = 0;
  private speed = 0;
  private vx = 0;
  private vz = 0;
  /** Where the head looks, off the body; it moves long before the feet do. */
  private glance = 0;
  private glanceUntil = 0;
  private route: Spot[] = [];
  private pace = 0;
  private until = 0;
  private reactAt = 0;
  private settle = 0;
  private nextShot = 0;
  private burst = 0;
  private ammo = 0;
  private reloadAt = 0;
  private flinch = 0;
  /** Which player he is after. */
  target = 0;
  private flags = 0;
  private blinded = 0;
  private facing = 0;
  private nextSense = 0;
  private walkStep = 0;
  private cover: { at: Spot; peek: Spot } | null = null;
  private stuck = 0;
  private sweep = 0;
  private readonly origin = new THREE.Vector3();
  private readonly state: PlayerState;

  constructor(readonly id: number, body: ConstructorParameters<typeof RemotePlayer>[1], pistol: ConstructorParameters<typeof RemotePlayer>[2], glow: THREE.Texture) {
    this.state = { id, name: '', skin: 'mita', gun: 'ak47', p: [0, 0, 0], yaw: 0, pitch: 0, lean: 0, flags: 0, hp: 0, alive: true, kills: 0, deaths: 0, ping: 0 };
    this.body = new RemotePlayer(this.state, body, pistol, glow);
    this.body.root.visible = false;
  }

  get alive(): boolean {
    return this.active && this.hp > 0;
  }

  place(spec: GuardSpec): void {
    this.spec = spec;
    [this.x, this.z, this.yaw] = [spec.x + EAST, spec.z, spec.yaw];
    this.hp = 100;
    this.plan = 'post';
    this.hands = this.cuffed = this.waiting = false;
    this.gaveUpAt = -1e9;
    this.corneredFor = this.pathAt = 0;
    this.target = this.flags = this.blinded = this.facing = 0;
    this.aware = this.settle = this.pitch = this.lean = this.crouch = this.speed = this.vx = this.vz = this.glance = this.glanceUntil = this.flinch = this.stuck = 0;
    this.reactAt = this.until = this.nextShot = this.burst = this.reloadAt = this.walkStep = 0;
    this.alert = this.sees = false;
    this.known = this.cover = null;
    this.knownAt = this.shootingAt = -1e9;
    this.route = [];
    this.ammo = GUNS[spec.gun].stats.magSize;
    this.active = !spec.after;
    // Two steps, so the body sees a jump and a fresh life.
    this.show(0, false);
    this.show(1, true);
  }

  private show(now: number, alive: boolean): void {
    const s = this.state;
    const fight = this.alert && this.plan !== 'hunt';
    const flags = (fight && !this.reloading(now) ? FLAG.aim : 0) | (this.speed > 3.3 ? FLAG.sprint : 0) | (this.reloading(now) ? FLAG.reload : 0) | (this.hands ? FLAG.hands : 0) | (this.cuffed ? FLAG.cuffed : 0);
    this.flags = flags;
    this.body.take({ ...s, gun: this.spec.gun, p: [this.x, 0, this.z], yaw: this.yaw, pitch: this.pitch, lean: this.lean, flags, alive, hp: this.hp }, now);
    this.body.crouch = this.crouch;
    this.body.calm = !this.alert;
    this.body.glance = this.glance;
  }

  /** What a partner's game needs to draw him. */
  row(slot: number): GuardRow {
    const r = (v: number): number => Math.round(v * 100) / 100;
    return [slot, r(this.x), r(this.z), r(this.yaw), r(this.pitch), r(this.lean), r(this.crouch), this.flags, Math.max(0, Math.round(this.hp)), this.alert ? 1 : this.waiting ? 2 : 0, r(this.glance)];
  }

  /** The same guard, run by the partner who hosts the mission. */
  mirror([, x, z, yaw, pitch, lean, crouch, flags, hp, alert, glance]: GuardRow, now: number): void {
    // Shot here already: an older picture of him alive changes nothing.
    if (this.active && this.hp <= 0) return;
    [this.x, this.z, this.yaw, this.pitch, this.lean, this.crouch, this.hp, this.glance] = [x, z, yaw, pitch, lean, crouch, hp, glance];
    this.alert = alert === 1;
    this.waiting = alert === 2;
    this.flags = flags;
    this.hands = (flags & FLAG.hands) !== 0;
    this.cuffed = (flags & FLAG.cuffed) !== 0;
    this.active = true;
    this.body.take({ ...this.state, gun: this.spec.gun, p: [x, 0, z], yaw, pitch, lean, flags, alive: hp > 0, hp }, now);
    this.body.crouch = crouch;
    this.body.calm = !this.alert;
    this.body.glance = glance;
  }

  draw(dt: number, now: number, camera: THREE.Vector3, visible: boolean, mirrored = false): void {
    if (!mirrored) this.show(now, this.hp > 0);
    this.body.update(dt, now + INTERP_MS, camera, visible && this.active);
  }

  reloading(now: number): boolean {
    return now < this.reloadAt;
  }

  eye(out = this.origin): THREE.Vector3 {
    return out.set(this.x + Math.cos(this.yaw) * this.lean, 1.56 - 0.42 * this.crouch, this.z - Math.sin(this.yaw) * this.lean);
  }

  // --- What reaches him ----------------------------------------------------

  /** A noise. Loud enough and he knows it is trouble. */
  hear(at: Spot, danger: boolean, w: World): void {
    if (!this.alive || this.hands || this.cuffed) return;
    if (danger) this.rouse(at, w, rand(0.35, 0.8));
    else if (!this.alert) {
      this.aware = Math.min(0.9, this.aware + 0.35);
      this.known = { ...at };
      if (this.plan === 'post' && this.aware > 0.5 && !this.spec.wanted) {
        this.plan = 'check';
        this.route = [];
        this.until = w.now + 9000;
        w.say(this, pick(['Hear that?', 'Who is there?', 'Checking a noise']));
      }
    }
  }

  /** Told or shown that there is a fight. */
  rouse(at: Spot, w: World, delay: number): void {
    if (!this.alive || this.hands || this.cuffed) return;
    // Told, not seen: he knows about where, no better than a few steps.
    if (!this.known || w.now - this.knownAt > 1200) this.known = w.nav.around(at, 0.5, 3) ?? { ...at };
    if (this.alert) return;
    this.alert = true;
    this.aware = 1;
    this.route = [];
    this.reactAt = w.now + delay * 1000;
    this.knownAt = Math.max(this.knownAt, w.now - 800);
    this.go('hold', w);
  }

  hurt(part: HitPart, damage: number, from: Spot, w: World): boolean {
    if (!this.alive) return false;
    const { wanted } = this.spec;
    // The rest of the burst that made him give up does not count.
    if (wanted && w.now - this.gaveUpAt < 900) return false;
    // Short of a shot in the head, he drops his gun before he dies.
    if (wanted && !this.hands && !this.cuffed && part !== 'head') damage = Math.min(damage, this.hp - 35);
    this.hp -= damage;
    this.body.state.hp = this.hp;
    this.body.hurt(from.x, from.z);
    this.flinch = 1;
    this.settle *= 0.3;
    this.nextShot = Math.max(this.nextShot, w.now + (part === 'legs' ? 250 : 380));
    if (this.hp <= 0) {
      this.body.fall(from.x, from.z);
      this.sees = false;
      return true;
    }
    if (this.hands || this.cuffed) return false;
    this.rouse(from, w, 0.25);
    this.known = { ...from };
    if (wanted && this.hp <= 60) {
      this.giveUp(w);
      return false;
    }
    if (this.plan !== 'cover' && this.plan !== 'toCover') this.go('toCover', w);
    w.say(this, pick(['I am hit!', 'Taking fire!']));
    return false;
  }

  /** A bullet went past his head. */
  suppress(w: World): void {
    if (!this.alive || this.hands || this.cuffed) return;
    this.settle *= 0.5;
    this.flinch = Math.max(this.flinch, 0.5);
    if (this.plan === 'peek' && Math.random() < 0.6) this.go('cover', w);
  }

  /** Drops the gun and raises his hands. */
  giveUp(w: World): void {
    if (this.hands || this.cuffed) return;
    this.hands = true;
    this.alert = this.sees = false;
    this.aware = 0;
    this.plan = 'custody';
    this.route = [];
    this.reloadAt = this.reactAt = 0;
    this.gaveUpAt = w.now;
    w.say(this, pick(['Do not shoot! I give up!', 'All right, all right! I give up!']));
  }

  /** In handcuffs, and walking with player `by`. */
  arrest(by: number): void {
    this.hands = this.alert = this.sees = this.waiting = false;
    this.cuffed = true;
    this.plan = 'custody';
    this.target = by;
    this.route = [];
  }

  /** Hands up he stays where he is; in cuffs he keeps a few steps behind his player. Returns where to look. */
  private custody(w: World): Spot | null {
    const { me } = w;
    if (!this.cuffed || this.waiting) {
      this.route = [];
      return me;
    }
    const far = Math.hypot(me.x - this.x, me.z - this.z);
    if (far < 1.9) this.route = [];
    else if (w.now > this.pathAt) {
      this.pathAt = w.now + 350;
      this.route = w.nav.path(this, me) ?? this.route;
    }
    this.pace = far > 6 ? 4.4 : far > 3 ? 3.1 : 1.7;
    return this.route.length ? null : me;
  }

  // --- Thinking ------------------------------------------------------------

  think(dt: number, w: World): void {
    if (!this.alive) return;
    if (this.hands || this.cuffed) {
      this.flinch = Math.max(0, this.flinch - dt * 3);
      this.pace = this.glance = 0;
      const look = this.custody(w);
      // Ducks while the others shoot.
      const low = this.hands || w.guards.some((g) => g.alive && w.now - g.shootingAt < 1500 && Math.hypot(g.x - this.x, g.z - this.z) < 16);
      const to = low ? (this.route.length ? 0.45 : 0.9) : 0;
      this.crouch += (to - this.crouch) * (1 - Math.exp(-dt * 6));
      this.lean *= Math.exp(-dt * 8);
      this.move(dt, look, w);
      return;
    }
    if (w.now >= this.nextSense) {
      this.sense((w.now - this.nextSense > 500 ? 0.12 : 0.12 + (w.now - this.nextSense) / 1000), w);
      this.nextSense = w.now + 120;
    }
    this.flinch = Math.max(0, this.flinch - dt * 3);
    this.settle = this.sees && this.speed < 3 ? Math.min(1, this.settle + dt / 1.5) : Math.max(0, this.settle - dt / 1.2);
    if (this.reloadAt && w.now >= this.reloadAt) {
      this.reloadAt = 0;
      this.ammo = GUNS[this.spec.gun].stats.magSize;
    }
    if (this.spec.wanted) {
      // Alone, with someone right on top of him.
      const alone = !w.guards.some((g) => g !== this && g.alive && Math.hypot(g.x - this.x, g.z - this.z) < 9);
      const close = this.alert && this.sees && Math.hypot(w.me.x - this.x, w.me.z - this.z) < 5;
      this.corneredFor = alone && close ? this.corneredFor + dt : 0;
      if (this.corneredFor > 0.9) {
        this.giveUp(w);
        return;
      }
    }
    let lean = 0;
    let crouch = 0;
    let look: Spot | null = null;
    this.pace = 0;
    this.peer(w);

    if (!this.alert) look = this.calm(w);
    else if (w.now < this.reactAt) {
      // The human pause: turn towards it, nothing else.
      look = this.known;
      this.route = [];
    } else {
      look = this.known;
      switch (this.plan) {
        case 'engage':
          if (this.sees) this.fire(w);
          if (w.now > this.until || this.ammo === 0) this.go(this.ammo === 0 || Math.random() < 0.65 ? 'toCover' : 'engage', w);
          else if (!this.sees && w.now - this.knownAt > 700) this.go('hold', w);
          break;
        case 'toCover':
          this.pace = 4.1;
          if (!this.route.length) this.go(this.cover ? 'cover' : this.ammo ? 'engage' : 'cover', w);
          break;
        case 'cover':
          crouch = 1;
          if (this.ammo < GUNS[this.spec.gun].stats.magSize * 0.35) this.startReload(w);
          if (w.now > this.until && !this.reloading(w.now)) this.go('peek', w);
          break;
        case 'peek': {
          const p = this.cover?.peek;
          if (p && Math.hypot(p.x - this.x, p.z - this.z) > 0.25) {
            if (!this.route.length) this.route = [p];
            this.pace = 2.2;
          }
          if (this.sees) this.fire(w);
          if (this.ammo === 0 || w.now > this.until) {
            if (!this.sees && w.now - this.knownAt > 3500) this.go(this.mayFlank(w) ? 'flank' : 'hold', w);
            else if (this.cover && Math.random() < 0.7) {
              this.route = [this.cover.at];
              this.go('toCover', w, true);
            } else this.go('toCover', w);
          }
          break;
        }
        case 'hold':
          // Watch the last place, and now and then put a burst through it.
          if (this.sees) {
            this.go(w.token(this) ? 'engage' : 'toCover', w);
            break;
          }
          crouch = this.sweep < 0.5 ? 0.6 : 0;
          if (this.sweep > 0.45 && this.blinded < 6 && w.now - this.knownAt < 2600) this.fire(w, true);
          if (this.ammo < 3) this.startReload(w);
          if (w.now > this.until && !this.reloading(w.now)) this.go(this.mayFlank(w) ? 'flank' : 'hunt', w);
          break;
        case 'flank':
        case 'hunt': {
          this.pace = this.plan === 'flank' ? 3.9 : 1.9;
          if (this.sees) {
            this.go(w.token(this) ? 'engage' : 'toCover', w);
            break;
          }
          if (this.route.length) look = this.plan === 'hunt' ? this.ahead() : null;
          else if (this.plan === 'flank') this.go('hold', w);
          else {
            look = { x: this.x - Math.sin(this.sweep), z: this.z - Math.cos(this.sweep) };
            if (w.now > this.until) this.go('hunt', w);
            else if (Math.random() < dt * 0.6) this.sweep = this.yaw + rand(-1.4, 1.4);
          }
          break;
        }
        default:
          this.go('hold', w);
      }
    }
    // Step out from behind a corner with the body, the way the player leans.
    if (this.plan === 'peek' && this.cover && this.known) {
      const side = Math.cos(this.yaw) * (this.cover.peek.x - this.cover.at.x) - Math.sin(this.yaw) * (this.cover.peek.z - this.cover.at.z);
      if (Math.abs(side) > 0.3) lean = Math.sign(side) * 0.22;
    }
    const ease = (v: number, to: number, rate: number): number => v + (to - v) * (1 - Math.exp(-dt * rate));
    this.lean = ease(this.lean, lean, 8);
    this.crouch = ease(this.crouch, crouch, 9);
    this.move(dt, look, w);
  }

  /** Posts, rounds and odd noises, before he knows of anyone. Returns where to look. */
  private calm(w: World): Spot | null {
    if (this.plan === 'check' && this.known) {
      this.pace = 1.7;
      if (!this.route.length) {
        const there = Math.hypot(this.known.x - this.x, this.known.z - this.z) < 1.6;
        if (!there && w.now < this.until) this.route = w.nav.path(this, this.known) ?? [];
        if (there || !this.route.length) {
          if (this.sweep === 0) this.sweep = w.now + 3000;
          if (w.now > this.sweep) {
            this.sweep = 0;
            this.plan = 'post';
            this.known = null;
            this.aware = 0.2;
            this.route = w.nav.path(this, { x: this.spec.x + EAST, z: this.spec.z }) ?? [];
          }
          return null;
        }
      }
      return this.route.length ? null : this.known;
    }
    this.pace = 1.25;
    if (this.route.length) return null;
    const { walk } = this.spec;
    if (walk) {
      if (!this.facing) {
        // At a stop: turn to the most open side and stand there looking.
        let far = 0;
        for (let a = 0; a < 6.2; a += 0.52) {
          let d = 1;
          while (d < 12 && w.nav.free(this.x - Math.sin(a) * d, this.z - Math.cos(a) * d)) d += 1;
          d += Math.random() * 3;
          if (d > far) [far, this.facing] = [d, a + 0.001];
        }
        this.until = w.now + rand(3000, 6500);
      }
      if (w.now < this.until) return { x: this.x - Math.sin(this.facing) * 3, z: this.z - Math.cos(this.facing) * 3 };
      const stops: [number, number][] = [[this.spec.x, this.spec.z], ...walk];
      this.walkStep = (this.walkStep + 1) % stops.length;
      const [x, z] = stops[this.walkStep];
      this.route = w.nav.path(this, { x: x + EAST, z }) ?? [];
      this.facing = 0;
      return null;
    }
    // On post: the feet stay, the head does the looking.
    return { x: this.x - Math.sin(this.spec.yaw), z: this.z - Math.cos(this.spec.yaw) };
  }

  /** Look about in unhurried steps; straight ahead as soon as there is someone to watch. */
  private peer(w: World): void {
    if (this.alert && this.plan !== 'hunt') this.glance = 0;
    else if (w.now > this.glanceUntil) {
      const wide = this.plan === 'post' && !this.route.length ? 1.05 : 0.6;
      this.glance = Math.random() < 0.35 ? 0 : rand(-wide, wide);
      this.glanceUntil = w.now + (this.alert || this.plan === 'check' ? rand(600, 1500) : rand(1500, 4500));
    }
  }

  /** Start a plan. */
  private go(plan: Plan, w: World, keepRoute = false): void {
    // He hides in his office; the hunting is for the others.
    if (this.spec.wanted && (plan === 'hunt' || plan === 'flank')) plan = 'hold';
    this.plan = plan;
    if (!keepRoute) this.route = [];
    this.stuck = 0;
    const now = w.now;
    const at = this.known ?? this;
    if (plan === 'engage') this.until = now + rand(1100, 2400);
    if (plan === 'cover') this.until = now + rand(500, 1700);
    if (plan === 'peek') this.until = now + rand(1300, 2600);
    if (plan === 'hold') {
      this.blinded = 0;
      this.until = now + rand(2200, 5200);
      this.sweep = Math.random();
    }
    if (plan === 'toCover' && !keepRoute) {
      this.cover = this.findCover(at, w);
      this.route = this.cover ? (w.nav.path(this, this.cover.at) ?? []) : [];
      if (!this.cover && this.ammo === 0) this.startReload(w);
    }
    if (plan === 'flank') {
      this.route = w.nav.path(this, at, at) ?? [];
      // Stop short, with the corner still ahead.
      if (this.route.length > 1) this.route.pop();
      w.say(this, pick(['Moving round!', 'Flanking!', 'Going around']));
    }
    if (plan === 'hunt') {
      const cold = now - this.knownAt > 7000;
      const goal = cold ? w.nav.around(at, 2, 5 + Math.min(12, (now - this.knownAt) / 2500)) : at;
      this.route = (goal && w.nav.path(this, goal)) ?? [];
      this.until = now + rand(1800, 3600);
      this.sweep = this.yaw;
      if (Math.random() < 0.35) w.say(this, cold ? pick(['Where did he go?', 'Check the corners', 'Still in here somewhere']) : pick(['Moving up', 'Pushing']));
    }
  }

  /** One man pins you, the others go round. */
  private mayFlank(w: World): boolean {
    const others = w.guards.filter((g) => g !== this && g.alive && g.alert);
    return others.some((g) => g.plan === 'hold' || g.plan === 'peek' || g.plan === 'engage' || g.plan === 'cover') && !others.some((g) => g.plan === 'flank');
  }

  private startReload(w: World): void {
    if (this.reloadAt) return;
    const { stats, reloadStyle } = GUNS[this.spec.gun];
    this.ammo = 0;
    this.reloadAt = w.now + 1000 * (reloadStyle === 'shell' ? 3.2 : stats.reload + 0.6);
    w.say(this, pick(['Reloading!', 'Changing mags!', 'Cover me!']));
  }

  /** Somewhere close that hides a crouching man, with a place beside or above it to shoot from. */
  private findCover(from: Spot, w: World): { at: Spot; peek: Spot } | null {
    const { nav } = w;
    let best: { at: Spot; peek: Spot } | null = null;
    let bestScore = Infinity;
    for (let i = 0; i < 26; i++) {
      const s = nav.around(this, 0.4, i < 14 ? 5 : 9);
      if (!s) continue;
      const far = Math.hypot(s.x - from.x, s.z - from.z);
      if (far < 3.5 || nav.sees(from.x, 1.6, from.z, s.x, 0.95, s.z)) continue;
      const score = Math.hypot(s.x - this.x, s.z - this.z) + Math.abs(far - 9) * 0.35 + (w.guards.some((g) => g !== this && g.alive && Math.hypot(g.x - s.x, g.z - s.z) < 1.8) ? 6 : 0);
      if (score >= bestScore) continue;
      let peek: Spot | null = nav.sees(from.x, 1.6, from.z, s.x, 1.5, s.z) ? s : null;
      if (!peek) {
        const away = Math.atan2(s.z - from.z, s.x - from.x);
        for (const step of [0.6, -0.6, 1, -1, 1.5, -1.5]) {
          const p = { x: s.x - Math.sin(away) * step, z: s.z + Math.cos(away) * step };
          if (nav.free(p.x, p.z) && nav.straight(s, p) && nav.sees(from.x, 1.6, from.z, p.x, 1.5, p.z)) {
            peek = p;
            break;
          }
        }
      }
      if (peek) [best, bestScore] = [{ at: s, peek }, score];
    }
    return best;
  }

  private sense(dt: number, w: World): void {
    const { me } = w;
    const dx = me.headX - this.x;
    const dz = me.headZ - this.z;
    const far = Math.hypot(dx, dz);
    const off = Math.abs(wrap(yawTo(dx, dz) - this.yaw - this.glance * 0.7));
    const eye = this.eye();
    // Dark corners hide you, unless your own light gives you away.
    const range = me.lit ? (this.alert ? 34 : 22) : this.alert ? 16 : 8.5;
    const clear = me.alive && far < range && off < (this.alert ? 1.75 : 1.05) &&
      (w.nav.sees(eye.x, eye.y, eye.z, me.headX, 1.6 - 0.5 * me.crouch, me.headZ) || w.nav.sees(eye.x, eye.y, eye.z, me.x, 1.05 - 0.45 * me.crouch, me.z));
    this.sees = false;
    if (!clear) {
      if (this.alert) return;
      this.aware = Math.max(0, this.aware - dt * 0.12);
      // A friend on the floor needs no explaining.
      const down = w.guards.find((g) => g.active && g.hp <= 0 && Math.hypot(g.x - this.x, g.z - this.z) < 9 &&
        Math.abs(wrap(yawTo(g.x - this.x, g.z - this.z) - this.yaw - this.glance * 0.7)) < 1 && w.nav.sees(eye.x, eye.y, eye.z, g.x, 0.4, g.z));
      if (!down) return;
      this.rouse(down, w, rand(0.6, 1.1));
      w.say(this, pick(['Man down!', 'We have a body here!']));
      w.alarm(this, 12);
      return;
    }
    if (!this.alert) {
      // Close and in front is noticed at once, far off to the side takes a second or two.
      this.aware += dt / ((0.12 + far * 0.055 + off * 0.5) * (1 + 0.6 * me.crouch));
      if (this.aware < 1) {
        if (this.aware > 0.45 && this.plan === 'post' && !this.spec.wanted) {
          this.known = { x: me.x, z: me.z };
          this.plan = 'check';
          this.sweep = 0;
          this.route = [];
          this.until = w.now + 9000;
        }
        return;
      }
      this.known = { x: me.x, z: me.z };
      this.knownAt = w.now;
      this.rouse(me, w, rand(0.4, 0.75));
      w.say(this, pick(['Contact!', 'Intruder!', 'There!']));
      w.alarm(this, 15);
    }
    if (w.now - this.knownAt > 2500) {
      // Found again: a shorter pause, and the word goes out.
      this.reactAt = w.now + rand(220, 420);
      w.say(this, pick(['Got him!', 'I see him!', 'Over there!']));
      w.alarm(this, 15);
    }
    this.sees = true;
    this.known = { x: me.x, z: me.z };
    this.knownAt = w.now;
  }

  /** Bursts at `known`. `blind` keeps heads down through the last place. */
  private fire(w: World, blind = false): void {
    if (w.now < this.nextShot || this.reloading(w.now) || this.speed > 2.6 || !this.known) return;
    if (this.ammo <= 0) {
      if (this.plan !== 'peek') this.startReload(w);
      return;
    }
    if (!w.token(this)) return;
    const eye = this.eye();
    const aim = Math.abs(wrap(yawTo(this.known.x - this.x, this.known.z - this.z) - this.yaw));
    if (aim > 0.12) return;
    const def = GUNS[this.spec.gun];
    const to = new THREE.Vector3(this.known.x, 1.25 - 0.45 * w.me.crouch, this.known.z).sub(eye);
    const far = to.length();
    to.divideScalar(far);
    // Never through a friend.
    for (const g of w.guards) {
      if (g === this || !g.alive) continue;
      const along = (g.x - eye.x) * to.x + (g.z - eye.z) * to.z;
      if (along > 0 && along < far && Math.hypot(eye.x + to.x * along - g.x, eye.z + to.z * along - g.z) < 0.45) return;
    }
    if (this.burst <= 0) this.burst = def.auto ? Math.round(rand(2, far < 6 ? 6 : 4)) : Math.round(rand(1, 2));
    // Wide at first, tightening the longer he has you in his sights.
    const degrees = (1 + 5.5 * (1 - this.settle) ** 1.6) * w.error * (1 + 0.16 * w.me.speed) * (1 + 0.5 * this.speed) * (1 + this.flinch) * (blind ? 1.8 : 1);
    const spread = THREE.MathUtils.degToRad(degrees);
    const right = new THREE.Vector3(-to.z, 0, to.x).normalize();
    to.addScaledVector(right, gauss() * spread);
    to.y += gauss() * spread * 0.7;
    to.normalize();
    const list = [to];
    for (let i = 1; i < def.pellets; i++) list.push(to.clone().addScaledVector(right, gauss() * 0.04).add(new THREE.Vector3(0, gauss() * 0.04, 0)).normalize());
    if (blind && this.blinded++ === 0) w.say(this, pick(['Keep his head down!', 'Covering fire!']));
    this.ammo--;
    this.burst--;
    this.shootingAt = w.now;
    const gap = 60000 / def.stats.rpm;
    this.nextShot = w.now + (this.burst > 0 ? Math.max(gap, def.auto ? 0 : 260) * rand(1, 1.15) : rand(380, 900) + (def.pump ? 500 : 0));
    this.body.fired();
    w.shoot(this, eye.clone(), list);
  }

  // --- Walking -------------------------------------------------------------

  private ahead(): Spot | null {
    return this.route[0] ?? null;
  }

  private move(dt: number, look: Spot | null, w: World): void {
    const next = this.route[0];
    const pace = this.reloading(w.now) ? Math.min(this.pace, 2.4) : this.pace;
    const far = next ? Math.hypot(next.x - this.x, next.z - this.z) : 0;
    // A hit breaks the stride, and nobody stops dead at full speed.
    const want = next && pace && w.now >= this.reactAt ? Math.min(pace, this.route.length > 1 ? pace : 0.6 + far * 3.5) * (1 - 0.7 * this.flinch) : 0;
    const swing = 1 - Math.exp(-dt * 7);
    this.vx += ((far > 1e-3 ? ((next!.x - this.x) / far) * want : 0) - this.vx) * swing;
    this.vz += ((far > 1e-3 ? ((next!.z - this.z) / far) * want : 0) - this.vz) * swing;
    this.speed = Math.hypot(this.vx, this.vz);
    if (next) {
      if (far > 1e-3) {
        let nx = this.x + this.vx * dt;
        let nz = this.z + this.vz * dt;
        if (!w.nav.free(nx, nz)) {
          // The curve would clip something: straight on instead.
          const step = Math.min(far, this.speed * dt);
          nx = this.x + ((next.x - this.x) / far) * step;
          nz = this.z + ((next.z - this.z) / far) * step;
        }
        const blocked = w.guards.some((g) => g !== this && g.alive && Math.hypot(g.x - nx, g.z - nz) < 0.55 && Math.hypot(g.x - nx, g.z - nz) < Math.hypot(g.x - this.x, g.z - this.z));
        const onMe = Math.hypot(w.me.x - nx, w.me.z - nz) < 0.6;
        if (blocked || onMe) {
          this.stuck += dt;
          this.vx = this.vz = 0;
        }
        else [this.x, this.z] = [nx, nz];
      }
      if (far < 0.14 || (far < 0.45 && this.route.length > 1 && w.nav.straight(this, this.route[1]))) this.route.shift();
      // Two men in one doorway: the one who has waited goes another way.
      if (this.stuck > 0.8) {
        this.stuck = 0;
        const aside = w.nav.around(this, 0.6, 1.6);
        this.route = aside && w.nav.straight(this, aside) ? [aside, ...this.route] : [];
      }
    }
    const running = this.speed > 3 && next;
    const face = running ? next : (look ?? next);
    if (!face) return;
    const dx = face.x - this.x;
    const dz = face.z - this.z;
    if (Math.hypot(dx, dz) < 0.05) return;
    const turn = wrap(yawTo(dx, dz) - this.yaw);
    const rate = this.alert ? 7.5 : 3.2;
    this.yaw += THREE.MathUtils.clamp(turn * (1 - Math.exp(-dt * (this.alert ? 12 : 5))), -rate * dt, rate * dt);
    const down = this.alert && !running && look === this.known ? Math.atan2(1.25 - (1.56 - 0.42 * this.crouch), Math.hypot(dx, dz)) : 0;
    this.pitch += (down - this.pitch) * (1 - Math.exp(-dt * 8));
  }

  get feet(): Vec3 {
    return [this.x, 0, this.z];
  }
}
