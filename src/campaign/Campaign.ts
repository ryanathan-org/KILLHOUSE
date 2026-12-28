import * as THREE from 'three';
import type { SoundSynth } from '../audio/SoundSynth';
import type { BodycamRig } from '../camera/BodycamRig';
import type { Physics } from '../core/Physics';
import { GUNS } from '../guns/catalog';
import type { GunId } from '../guns/catalog';
import { finishMission, saveCareer, type Career } from '../net/career';
import { GUN_DAMAGE, PART_SCALE, MELEE_DAMAGE, MELEE_RANGE, rayPlayer, REVIVE_RANGE, type CrewMessage, type HitPart, type Vec3 } from '../net/shared';
import type { NetHud } from '../ui/NetHud';
import type { Ballistics } from '../weapon/Ballistics';
import type { PistolAsset } from '../weapon/ProceduralPistol';
import type { WeaponSystem } from '../weapon/WeaponSystem';
import type { Body } from '../world/Body';
import { EAST, roomAt } from '../world/Compound';
import { zoneMaskAt, type KillhouseMap } from '../world/KillhouseMap';
import { Guard, type Person, type World } from './Guard';
import { MISSIONS, type Mission } from './missions';
import { Nav, type Spot } from './Nav';

/** Guards wear a vest, but a rifle still goes through it. */
const GUARD_SCALE: Record<HitPart, number> = { ...PART_SCALE, torso: 1.4 };
const MY_SCALE: Record<HitPart, number> = { head: 1.6, torso: 1, legs: 0.75 };
const REACH = 1.7;
const REVIVE_SECONDS = 3;
/** Pictures of the guards sent to partners, per second. */
const CREW_RATE = 15;
const FIRST_ID = 1000;
const CREW = Math.max(...MISSIONS.map((m) => m.guards.length));

export interface CampaignParts {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  rig: BodycamRig;
  physics: Physics;
  map: KillhouseMap;
  ballistics: Ballistics;
  weapon: WeaponSystem;
  audio: SoundSynth;
  hud: NetHud;
  career: Career;
  guard: () => Body;
  /** Someone in ordinary clothes. */
  civilian: () => Body;
  pistol: PistolAsset;
}

/** Someone on the mission with us. */
export interface Mate extends Person {
  name: string;
  hp: number;
  sprinting: boolean;
}

/** The room, as a mission sees it. The host's game runs the guards; the others draw what it tells them. */
export interface Crew {
  readonly host: boolean;
  readonly me: number;
  readonly hostName: string;
  mates(): Mate[];
  send(m: CrewMessage): void;
  vitals(hp: number): void;
  revive(id: number): void;
  again(mission: number): void;
}

/** Where a retry picks up: the moment the last objective was done. */
interface Checkpoint {
  step: number;
  seconds: number;
  kills: number;
  headshots: number;
  dead: boolean[];
  aid: boolean[];
  at: Spot;
  yaw: number;
}

/** One mission in the depot at a time, alone or with the others in a room. */
export class Campaign {
  /** `down`: shot, but a partner may still help us up. */
  phase: 'off' | 'play' | 'down' | 'dead' | 'done' = 'off';
  mission: Mission = MISSIONS[0];
  step = 0;
  hp = 100;
  readonly nav: Nav;
  readonly guards: Guard[];
  /** Stands in the first guard's place on missions with a man to arrest. */
  readonly wanted: Guard;
  private readonly first: Guard;

  private crew: Crew | null = null;
  private mates: Mate[] = [];
  private sendIn = 0;
  private stepsIn = 0;
  private helping: Mate | null = null;
  private saved: Checkpoint | null = null;
  private retries = 0;
  private taken = 0;
  private readonly brokenSeen: boolean[] = [];
  private readonly propAt: Spot[] = [];
  private seconds = 0;
  private kills = 0;
  private headshots = 0;
  private hold = 0;
  private near = false;
  private diedAt = 0;
  private overAt = 0;
  private spokeAt = 0;
  private quietFor = 0;
  /** The wanted man has been seen, so we know where he is. */
  private spotted = false;
  /** Told the prisoner something; the key must be let go before the next word. */
  private told = false;
  private readonly marker: THREE.Sprite;
  private readonly laptop: THREE.Group;
  private readonly trackers: THREE.Mesh[];
  private readonly aid: THREE.Group[];
  private readonly world: World;
  private readonly tmp = new THREE.Vector3();

  constructor(private readonly on: CampaignParts) {
    const { scene, physics, ballistics, weapon, map } = on;
    this.nav = new Nav(physics);
    // The first few searches run slowly until the browser has optimised them: do those while loading.
    const gate = { x: EAST, z: 31 };
    for (let i = 0; i < 8; i++) this.nav.path(gate, { x: EAST + 10, z: -21 }, i % 2 ? { x: EAST, z: 0 } : null);
    const glow = glowMap();
    const coats = [0xffffff, 0xd8b98c, 0x8fa3b8];
    this.guards = Array.from({ length: CREW }, (_, i) => {
      const body = on.guard();
      body.root.traverse((o) => {
        if (!(o instanceof THREE.SkinnedMesh)) return;
        const m = (o.material as THREE.MeshStandardMaterial).clone();
        m.color.setHex(coats[i % coats.length]);
        o.material = m;
      });
      const g = new Guard(FIRST_ID + i, body, on.pistol, glow);
      scene.add(g.body.root);
      ballistics.addSolid(g.body.root);
      // Every gun they carry is built now, not when they first draw it.
      for (const m of MISSIONS) if (m.guards[i]) g.place(m.guards[i]);
      g.active = false;
      g.draw(0, 0, on.camera.position, false);
      return g;
    });

    this.first = this.guards[0];
    this.wanted = new Guard(FIRST_ID, on.civilian(), on.pistol, glow);
    scene.add(this.wanted.body.root);
    ballistics.addSolid(this.wanted.body.root);
    this.wanted.place({ x: 0, z: 0, yaw: 0, gun: 'g17' });
    this.wanted.active = false;
    this.wanted.draw(0, 0, on.camera.position, false);

    this.marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffb347, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    this.marker.raycast = () => undefined;
    const { mats } = map;
    const box = (w: number, h: number, d: number, m: THREE.Material): THREE.Mesh => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      b.raycast = () => undefined;
      return b;
    };
    const light = new THREE.MeshStandardMaterial({ color: 0x0a1a20, emissive: 0x7fc4e8, emissiveIntensity: 1.1 });
    this.laptop = new THREE.Group();
    const lid = box(0.34, 0.23, 0.012, mats.grilleDark);
    const face = box(0.31, 0.2, 0.004, light);
    lid.position.set(0, 0.12, -0.13);
    face.position.set(0, 0.12, -0.122);
    this.laptop.add(box(0.34, 0.02, 0.24, mats.darkSteel), lid, face);
    const led = new THREE.MeshStandardMaterial({ color: 0x1a0808, emissive: 0xff3b2e, emissiveIntensity: 2 });
    this.trackers = [0, 1, 2].map(() => {
      const t = box(0.09, 0.04, 0.06, mats.grilleDark);
      const dot = box(0.012, 0.012, 0.012, led);
      dot.position.set(0.025, 0.024, 0);
      t.add(dot);
      return t;
    });
    const white = new THREE.MeshStandardMaterial({ color: 0xd9ddda, roughness: 0.5 });
    const green = new THREE.MeshStandardMaterial({ color: 0x1f8f4d, emissive: 0x1f8f4d, emissiveIntensity: 0.5 });
    this.aid = Array.from({ length: Math.max(...MISSIONS.map((m) => m.aid.length)) }, () => {
      const g = new THREE.Group();
      const body = box(0.38, 0.2, 0.26, white);
      body.position.y = 0.1;
      g.add(body);
      for (const [w, d] of [[0.14, 0.045], [0.045, 0.14]]) {
        const bar = box(w, 0.006, d, green);
        bar.position.y = 0.203;
        g.add(bar);
      }
      return g;
    });
    for (const o of [this.marker, this.laptop, ...this.trackers, ...this.aid]) {
      o.visible = false;
      scene.add(o);
    }

    this.world = {
      nav: this.nav, guards: this.guards, now: 0, error: 1,
      me: { id: 0, x: 0, z: 0, headX: 0, headZ: 0, speed: 0, alive: true, lit: false, crouch: 0 },
      token: (g) => {
        const busy = this.guards.filter((o) => o !== g && o.alive && this.world.now - o.shootingAt < 1000);
        return busy.length < this.mission.shooters + this.mates.length;
      },
      shoot: (g, origin, directions) => {
        this.guardShot(g, origin, directions);
        this.crew?.send({ k: 'shot', g: this.guards.indexOf(g), o: short(origin), d: directions.map(short) });
      },
      say: (g, line) => {
        this.say(g, line);
        this.crew?.send({ k: 'say', g: this.guards.indexOf(g), line });
      },
      alarm: (g, radius) => {
        for (const o of this.guards) if (o !== g && Math.hypot(o.x - g.x, o.z - g.z) < radius) o.rouse(g.known ?? g, this.world, 0.5 + Math.random() * 0.8);
      },
    };
    const first = weapon.onShotFired;
    weapon.onShotFired = (origin, pellets) => {
      first?.(origin, pellets);
      if (this.phase === 'play' && !this.guest) this.noise(origin, pellets, 32 * weapon.loudness);
    };
    for (const prop of map.breakables.props) {
      const c = prop.box.getCenter(this.tmp);
      this.propAt.push({ x: c.x, z: c.z });
      this.brokenSeen.push(prop.broken);
    }
  }

  get active(): boolean {
    return this.phase !== 'off';
  }

  get alive(): boolean {
    return this.phase !== 'dead' && this.phase !== 'down';
  }

  /** A partner runs the guards. */
  private get guest(): boolean {
    return this.crew !== null && !this.crew.host;
  }

  /** The end card is up; it takes the key once a held X has had time to let go. */
  get over(): boolean {
    return (this.phase === 'dead' || this.phase === 'done') && this.overAt > 0 && performance.now() - this.overAt > 900;
  }

  /** How far down after being shot, 0..1. */
  get fallen(): number {
    return !this.alive && this.hp <= 0 ? Math.min(1, (performance.now() - this.diedAt) / 450) : 0;
  }

  get prompt(): string | null {
    const o = this.mission.objectives[this.step];
    if (this.phase === 'play' && this.helping) return this.hold > 0 ? `Helping ${this.helping.name} ${Math.round((this.hold / REVIVE_SECONDS) * 100)}%` : `Hold: Help ${this.helping.name} up`;
    if (this.phase !== 'play') return null;
    if (this.prisonerNear) return this.told ? null : `Hold: Tell him to ${this.guards[0].waiting ? 'come along' : 'wait here'}`;
    if (!this.near || (o?.kind !== 'use' && o?.kind !== 'arrest')) return null;
    return this.hold > 0 ? `${o.verb} ${Math.round((this.hold / o.seconds) * 100)}%` : `Hold: ${o.verb}`;
  }

  start(mission: Mission, crew: Crew | null = null, from: Checkpoint | null = null): void {
    const { physics, rig, map, weapon, hud } = this.on;
    this.mission = mission;
    this.crew = crew;
    this.mates = [];
    this.helping = null;
    this.saved = from;
    this.diedAt = 0;
    this.retries = from ? this.retries + 1 : 0;
    if (!from) this.taken = 0;
    this.phase = 'play';
    this.hp = 100;
    this.hold = this.overAt = this.quietFor = 0;
    this.step = from?.step ?? 0;
    this.seconds = from?.seconds ?? 0;
    this.kills = from?.kills ?? 0;
    this.headshots = from?.headshots ?? 0;
    this.spotted = this.told = false;
    this.first.active = this.wanted.active = false;
    this.first.body.root.visible = this.wanted.body.root.visible = false;
    this.guards[0] = mission.guards[0].wanted ? this.wanted : this.first;
    // In a room the server has already put us at the gate.
    if (!crew) {
      const [x, z, yaw] = mission.start;
      physics.setSpawn(from?.at.x ?? x + EAST, from?.at.z ?? z);
      rig.reset(from?.yaw ?? yaw, 0);
    }
    map.breakables.reset(physics.position);
    weapon.restock();
    this.guards.forEach((g, i) => {
      if (mission.guards[i]) g.place(mission.guards[i]);
      if (!mission.guards[i] || this.guest || from?.dead[i]) g.active = false;
      else if (from) g.active = (mission.guards[i].after ?? 0) <= from.step;
    });
    if (from && mission.objectives.slice(0, from.step).some((o) => o.kind === 'arrest')) {
      const at = this.nav.around(from.at, 0.7, 1.6) ?? from.at;
      [this.wanted.x, this.wanted.z] = [at.x, at.z];
      this.wanted.arrest(0);
    }
    this.world.error = mission.error;
    mission.aid.forEach(([ax, az], i) => this.aid[i].position.set(ax + EAST, 0, az));
    this.aid.forEach((a, i) => (a.userData.out = i >= mission.aid.length || !!from?.aid[i]));
    const uses = mission.objectives.filter((o) => o.kind === 'use');
    this.trackers.forEach((t) => (t.userData.set = false));
    mission.objectives.slice(0, this.step).filter((o) => o.kind === 'use' && o.item === 'tracker').forEach((o, i) => {
      if (o.kind !== 'use') return;
      this.trackers[i].userData.set = true;
      this.trackers[i].position.set(o.at[0] + EAST, o.at[1] + 0.02, o.at[2]);
    });
    this.laptop.userData.set = uses.some((o) => o.item === 'log');
    for (const o of uses) if (o.item === 'log') {
      this.laptop.position.set(o.at[0] + EAST, o.at[1], o.at[2]);
      this.laptop.rotation.y = -Math.PI / 2;
    }
    hud.hide();
    hud.banner(mission.name, mission.objectives[this.step].text, 4200);
  }

  /** The key on the end card: again, or on to the next one. */
  next(): void {
    const i = MISSIONS.indexOf(this.mission);
    const to = this.phase === 'done' ? (i + 1) % MISSIONS.length : i;
    if (this.crew) {
      if (this.crew.host) this.crew.again(to);
    } else this.start(MISSIONS[to], null, this.phase === 'dead' ? this.saved : null);
  }

  stop(): void {
    if (!this.active) return;
    this.phase = 'off';
    this.on.rig.strain = 0;
    this.crew = null;
    this.mates = [];
    for (const g of this.guards) {
      g.active = false;
      g.body.root.visible = false;
    }
    for (const o of [this.marker, this.laptop, ...this.trackers, ...this.aid]) o.visible = false;
    this.on.hud.hide();
  }

  // --- Shots ---------------------------------------------------------------

  /** Our bullet met part of a guard. */
  struck(id: number, piece: THREE.Object3D): void {
    const slot = id - FIRST_ID;
    const g = this.guards[slot];
    if (!g?.alive || this.phase !== 'play') return;
    const bone = piece.parent?.name ?? '';
    const part: HitPart = /head|neck/.test(bone) ? 'head' : /leg|shin|foot/.test(bone) ? 'legs' : 'torso';
    const { weapon, hud, audio, physics } = this.on;
    hud.hit(part === 'head', false);
    audio.hitMark(part === 'head');
    if (this.guest) this.crew!.send({ k: 'hit', g: slot, part, gun: weapon.gunId });
    else this.wound(slot, part, weapon.gunId, this.crew?.me ?? 0, physics.position);
  }

  /** Swing the gun at a guard right in front. */
  melee(): boolean {
    const { physics: { position: p }, rig, camera, hud, audio, weapon } = this.on;
    const fx = -Math.sin(rig.viewYaw);
    const fz = -Math.cos(rig.viewYaw);
    const slot = this.phase !== 'play' ? -1 : this.guards.findIndex((g) => {
      const [dx, dz] = [g.x - p.x, g.z - p.z];
      const far = Math.hypot(dx, dz);
      return g.alive && !g.hands && !g.cuffed && far < MELEE_RANGE && (dx * fx + dz * fz) / Math.max(far, 0.01) > 0.7 && this.nav.sees(p.x, 1.2, p.z, g.x, 1.2, g.z);
    });
    if (slot < 0) return false;
    hud.hit(false, false);
    audio.impact('rubber', camera.position);
    if (this.guest) this.crew!.send({ k: 'hit', g: slot, part: 'torso', gun: weapon.gunId, melee: true });
    else this.wound(slot, 'torso', weapon.gunId, this.crew?.me ?? 0, p, true);
    return true;
  }

  /** Host: someone's bullet does its damage. */
  private wound(slot: number, part: HitPart, gun: GunId, by: number, from: Spot, melee = false): void {
    const g = this.guards[slot];
    if (!g?.alive) return;
    g.target = by;
    // Someone who never saw it coming goes down at once, and quietly.
    const quiet = melee && !g.alert;
    if (!g.hurt(part, quiet ? 999 : melee ? MELEE_DAMAGE : GUN_DAMAGE[gun] * GUARD_SCALE[part], from, this.world)) return;
    const head = part === 'head';
    this.crew?.send({ k: 'down', g: slot, by, head, from: [from.x, from.z] });
    if (g.spec.wanted) {
      const why = `${g.spec.wanted.name} is dead. The warrant wanted him alive.`;
      this.crew?.send({ k: 'fail', why });
      this.fail(why);
      return;
    }
    this.dropped(by, head);
    for (const o of this.guards) if (o.alive && Math.hypot(o.x - g.x, o.z - g.z) < 9 && this.nav.sees(o.x, 1.5, o.z, g.x, 1, g.z)) {
      o.rouse(from, this.world, 0.5);
      this.world.say(o, 'Man down!');
    }
  }

  private dropped(by: number, head: boolean): void {
    const { hud } = this.on;
    if (by !== (this.crew?.me ?? 0)) {
      hud.feed([this.mates.find((m) => m.id === by)?.name ?? 'Partner', ' took a guard down']);
      return;
    }
    this.kills++;
    if (head) this.headshots++;
    hud.hit(head, true);
    hud.feed(['Guard down', head ? '  headshot' : ''], 'mine');
  }

  /** Someone fired: guards hear it, and duck when it goes past their heads. */
  noise(origin: THREE.Vector3, pellets: number[][], loud: number): void {
    if (this.phase === 'off' || this.guest) return;
    const [dx, dy, dz] = pellets[0];
    for (const g of this.guards) {
      if (!g.alive) continue;
      const far = Math.hypot(g.x - origin.x, g.z - origin.z);
      // Close by it is a fight; further off it is a noise to look into.
      if (far < loud) g.hear(origin, far < loud * 0.45, this.world);
      const head = g.eye(this.tmp).sub(origin);
      const along = head.x * dx + head.y * dy + head.z * dz;
      if (along > 1 && head.lengthSq() - along * along < 0.8 && this.nav.sees(origin.x, origin.y, origin.z, g.x, 1.4, g.z)) g.suppress(this.world);
    }
  }

  // --- Partners ------------------------------------------------------------

  /** Word from another player on this mission. */
  hear(from: number, m: CrewMessage): void {
    if (!this.crew || this.phase === 'off') return;
    if (this.crew.host) {
      const mate = this.mates.find((q) => q.id === from);
      if (!mate) return;
      if (m.k === 'hit' && m.gun in GUN_DAMAGE && m.part in GUARD_SCALE) this.wound(m.g, m.part, m.gun, from, mate, m.melee === true);
      else if (m.k === 'used' && m.step === this.step && (this.mission.objectives[this.step]?.kind === 'use' || this.wanted.hands)) this.advance(from);
      else if (m.k === 'order') this.order(from);
      else if (m.k === 'aid' && this.aid[m.i]) this.aid[m.i].userData.out = true;
      return;
    }
    if (m.k === 'fail') {
      this.fail(typeof m.why === 'string' ? m.why.slice(0, 90) : 'Everyone is down');
      return;
    }
    if (m.k === 'state') {
      // Follow the host's clock; bodies are drawn a little behind it.
      if (Math.abs(m.at - this.world.now) > 250) this.world.now = m.at;
      this.seconds = m.seconds;
      this.aid.forEach((a, i) => (a.userData.out ||= (m.aid & (1 << i)) !== 0));
      for (const row of m.guards) if (this.mission.guards[row[0]]) this.guards[row[0]].mirror(row, m.at);
      while (this.step < m.step && this.phase !== 'done') this.advance();
      return;
    }
    const g = this.guards[m.k === 'shot' || m.k === 'say' || m.k === 'down' ? m.g : -1];
    if (!g?.active) return;
    if (m.k === 'shot') this.guardShot(g, new THREE.Vector3(...m.o), m.d.map((d) => new THREE.Vector3(...d)));
    else if (m.k === 'say') this.say(g, String(m.line));
    else if (m.k === 'down') {
      g.hp = 0;
      g.body.take({ ...g.body.state, alive: false, hp: 0 }, this.world.now);
      g.body.fall(...m.from);
      if (!g.spec.wanted) this.dropped(m.by, m.head);
    }
  }

  /** Our connection was gone for a moment: tell the room how we are. */
  resync(): void {
    this.crew?.vitals(this.hp);
  }

  /** A partner helped us up. */
  up(hp: number, by: string): void {
    if (this.phase !== 'down') return;
    this.phase = 'play';
    this.hp = hp;
    this.on.hud.alive();
    this.on.hud.banner(`${by} helped you up`, '', 1800);
  }

  private meet(): void {
    const { crew } = this;
    if (!crew) return;
    this.mates = crew.mates();
    const p = this.on.physics.position;
    this.helping = this.mates.find((m) => !m.alive && Math.hypot(m.x - p.x, m.z - p.z) < REVIVE_RANGE) ?? null;
    if (crew.host && this.phase === 'down' && !this.mates.some((m) => m.alive)) {
      crew.send({ k: 'fail' });
      this.fail('Everyone is down');
    }
  }

  private fail(why: string): void {
    if (this.phase === 'dead' || this.phase === 'done') return;
    this.phase = 'dead';
    this.diedAt ||= performance.now();
    this.overAt = performance.now();
    const { career } = this.on;
    career.deaths++;
    saveCareer(career);
    const again = this.crew ? (this.crew.host ? 'Press X to start the mission again' : `${this.crew.hostName} can start the mission again`)
      : this.saved ? `Press X to go on from "${this.mission.objectives[this.step].text}"` : 'Press X to try again';
    this.on.hud.result({ title: 'Mission failed', career: null, notes: [why, `${this.kills} ${this.kills === 1 ? 'guard' : 'guards'} down in ${clock(this.seconds)}`, `${again}, Esc for the menu`] });
  }

  /** The player a guard deals with: the one he sees, else whoever is near, now and then another. */
  private personFor(g: Guard, everyone: Person[]): Person {
    const now = everyone.find((m) => m.id === g.target && m.alive);
    if (now && (g.cuffed || g.sees || Math.random() < 0.9)) return now;
    let best = everyone[0];
    let score = Infinity;
    for (const m of everyone) {
      if (!m.alive) continue;
      const d = Math.hypot(m.x - g.x, m.z - g.z) * (0.6 + Math.random() * 0.8);
      if (d < score) [best, score] = [m, d];
    }
    g.target = best.id;
    return best;
  }

  private guardShot(g: Guard, origin: THREE.Vector3, directions: THREE.Vector3[]): void {
    const { ballistics, audio, physics, rig, hud, camera } = this.on;
    const { body, spec } = g;
    const muzzle = body.root.visible ? body.muzzle(new THREE.Vector3()) : origin.clone();
    const lean = rig.leanOffsetApplied;
    const yaw = rig.viewYaw;
    let damage = 0;
    directions.forEach((d, i) => {
      ballistics.fire(origin, d, muzzle, 0, i === 0 && body.root.visible ? body.stats.flash : -1, g.id);
      if (this.phase !== 'play') return;
      const hit = rayPlayer(origin.toArray() as Vec3, d.toArray() as Vec3, physics.position.toArray() as Vec3, 45, [Math.cos(yaw) * lean, -Math.sin(yaw) * lean], physics.crouch);
      if (hit && !ballistics.blocked(origin, this.tmp.copy(origin).addScaledVector(d, hit.distance))) damage += GUN_DAMAGE[spec.gun] * this.mission.damage * MY_SCALE[hit.part];
    });
    audio.shot(spec.gun, body.stats.loudness, origin, ballistics.blocked(camera.position, origin));
    if (!damage) return;
    this.hp = Math.max(0, this.hp - damage);
    this.taken += damage;
    this.crew?.vitals(this.hp);
    // Shaken, not back to nothing.
    this.hold = Math.max(0, this.hold - 0.4);
    hud.hurt(Math.atan2(g.x - physics.position.x, -(g.z - physics.position.z)) + rig.getAimYaw(), this.hp);
    rig.addPositionJolt(0.03 * Math.sign(Math.random() - 0.5), -0.02);
    audio.impact('rubber', camera.position);
    if (this.hp > 0) return;
    this.diedAt = performance.now();
    if (this.mates.some((m) => m.alive)) {
      this.phase = 'down';
      this.crew?.vitals(0);
      return;
    }
    if (this.guest) this.phase = 'down';
    else {
      this.crew?.send({ k: 'fail' });
      this.fail(`${GUNS[spec.gun].name}, ${Math.round(Math.hypot(g.x - physics.position.x, g.z - physics.position.z))} metres away`);
    }
  }

  /** What they call out, as captions: they tell you what they are about to do. */
  private say(g: Guard, line: string): void {
    const { physics, hud } = this.on;
    const { now } = this.world;
    // Someone giving up is always heard.
    if ((now - this.spokeAt < 1300 && !g.hands) || Math.hypot(g.x - physics.position.x, g.z - physics.position.z) > 20) return;
    this.spokeAt = now;
    hud.feed([g.spec.wanted?.name ?? 'Guard', `  ${line}`]);
  }

  // --- Every frame ---------------------------------------------------------

  update(dt: number, zoneMask: number, using: boolean): void {
    if (!this.active) return;
    const { physics, rig, map, audio, camera, hud, weapon, ballistics } = this.on;
    const { world } = this;
    const p = physics.position;
    world.now += dt * 1000;
    const lean = rig.leanOffsetApplied;
    this.meet();
    rig.strain = this.alive ? Math.max(0, 1 - this.hp / 60) : 0;
    const self: Person = {
      id: this.crew?.me ?? 0, x: p.x, z: p.z, headX: p.x + Math.cos(rig.viewYaw) * lean, headZ: p.z - Math.sin(rig.viewYaw) * lean, speed: physics.groundSpeed,
      alive: this.phase === 'play', crouch: physics.crouch, lit: (weapon.hasLight && weapon.flashlightOn) || map.litAt(p.x, p.z),
    };
    const everyone: Person[] = [self, ...this.mates];
    const { props } = map.breakables;
    for (let i = 0; i < this.brokenSeen.length; i++) if (props[i].broken !== this.brokenSeen[i]) {
      this.brokenSeen[i] = props[i].broken;
      this.nav.refresh(this.propAt[i].x, this.propAt[i].z);
    }
    const fighting = this.phase === 'play' || this.phase === 'down';
    if (fighting && !this.guest) {
      this.seconds += dt;
      if (physics.justStepped) this.footfall(p, physics.sprinting, physics.crouch);
      this.stepsIn -= dt;
      if (this.stepsIn <= 0) {
        this.stepsIn = 0.5;
        for (const m of this.mates) if (m.alive && m.speed > 0.8) this.footfall(m, m.sprinting, m.crouch);
      }
    }
    for (const g of this.guards) {
      if (!g.active) continue;
      if (!this.guest) {
        world.me = this.personFor(g, everyone);
        g.think(dt, world);
      }
      const seen = (zoneMaskAt(g.x, g.z) & zoneMask) !== 0;
      g.draw(dt, world.now, camera.position, seen, this.guest);
      const run = g.body.speed > 3.2;
      if (g.body.stepped > (run ? 1.25 : 0.8)) {
        g.body.stepped = 0;
        if (g.alive) audio.footstep(map.getFloorSurface(g.x, g.z), run, g.body.root.position, ballistics.blocked(camera.position, this.tmp.set(g.x, 1, g.z)));
      }
    }
    const suspect = this.guards[0].spec?.wanted && this.guards[0].active ? this.guards[0] : null;
    if (suspect && !this.spotted && this.phase === 'play') {
      const [dx, dz] = [suspect.x - p.x, suspect.z - p.z];
      const far = Math.hypot(dx, dz);
      if (far < 18 && -(dx * Math.sin(rig.viewYaw) + dz * Math.cos(rig.viewYaw)) > far * 0.75 && this.nav.sees(p.x, 1.6, p.z, suspect.x, 1.4, suspect.z)) {
        this.spotted = true;
        if (!suspect.cuffed) hud.banner(`That is ${suspect.spec.wanted!.name}`, 'Take him alive', 2600);
      }
    }
    if (fighting) this.progress(dt, using);
    if (this.crew?.host) this.report(dt);
    this.show(zoneMask);
    const o = this.mission.objectives[this.step];
    const goal = this.goal();
    const left = this.guards.filter((g) => g.alive).length;
    const partners = this.mates.map((m) => m.alive ? `${m.name} ${Math.round(m.hp)} health` : `${m.name} is down, ${Math.round(Math.hypot(m.x - p.x, m.z - p.z))} m ${this.bearing(m)}`).join(', ');
    if (this.phase === 'down') hud.banner('You are down', 'Your partner can help you up', 200);
    hud.mission({
      partners,
      top: o?.text ?? 'Mission complete',
      sub: !o ? clock(this.seconds) : o.kind === 'clear' ? `${left} ${left === 1 ? 'guard' : 'guards'} left`
        : o.kind === 'arrest' && suspect?.hands ? 'He has given up: put the cuffs on'
        : o.kind === 'arrest' && !this.spotted && goal ? `Last seen in the ${roomAt(goal.x, goal.z).toLowerCase()}` : goal ? `${roomAt(goal.x, goal.z)}, ${Math.round(Math.hypot(goal.x - p.x, goal.z - p.z))} m ${this.bearing(goal)}${suspect?.cuffed ? `, ${suspect.waiting ? 'prisoner waiting' : 'prisoner'} ${Math.round(Math.hypot(suspect.x - p.x, suspect.z - p.z))} m ${this.bearing(suspect)}` : ''}` : '',
      hp: this.hp, down: !this.alive && this.hp <= 0, card: this.overAt > 0,
    });
  }

  /** Steps carry a short way, running much further. */
  private footfall(at: Spot, running: boolean, crouch: number): void {
    const carry = running ? 9 : 2.6 - 1.7 * crouch;
    for (const g of this.guards) if (g.alive && !g.alert && Math.hypot(g.x - at.x, g.z - at.z) < carry) g.hear(at, false, this.world);
  }

  /** Host: the state of things, for the partners. */
  private report(dt: number): void {
    this.sendIn -= dt;
    if (this.sendIn > 0) return;
    this.sendIn = 1 / CREW_RATE;
    const guards = this.guards.flatMap((g, i) => (g.active ? [g.row(i)] : []));
    this.crew!.send({ k: 'state', at: Math.round(this.world.now), step: this.step, seconds: Math.round(this.seconds * 10) / 10, aid: this.aid.reduce((n, a, i) => n | (a.userData.out ? 1 << i : 0), 0), guards });
  }

  private goal(): Spot | null {
    const o = this.mission.objectives[this.step];
    if (o?.kind === 'use') return { x: o.at[0] + EAST, z: o.at[2] };
    if (o?.kind === 'arrest') {
      const { spec, x, z } = this.guards[0];
      return this.spotted || this.guards[0].hands ? { x, z } : { x: spec.x + EAST, z: spec.z };
    }
    return o?.kind === 'leave' ? { x: this.mission.start[0] + EAST, z: this.mission.start[1] } : null;
  }

  /** Someone in cuffs beside us, away from the gate. */
  private get prisonerNear(): boolean {
    const g = this.guards[0];
    const { position: p } = this.on.physics;
    return g.cuffed && g.alive && !this.near && !this.helping && Math.hypot(g.x - p.x, g.z - p.z) < 2.1;
  }

  /** Tell the prisoner to wait, or to come along with player `by`. */
  private order(by: number): void {
    const g = this.guards[0];
    if (!g.cuffed || !g.alive) return;
    g.waiting = !g.waiting;
    g.target = by;
    this.world.say(g, g.waiting ? 'Fine, I am staying here' : 'I am coming, I am coming');
  }

  private bearing(goal: Spot): string {
    const { physics: { position: p }, rig } = this.on;
    const a = Math.atan2(goal.x - p.x, -(goal.z - p.z)) + rig.getAimYaw();
    const turn = Math.atan2(Math.sin(a), Math.cos(a));
    return Math.abs(turn) < 0.6 ? 'ahead' : Math.abs(turn) > 2.4 ? 'behind' : turn > 0 ? 'right' : 'left';
  }

  private progress(dt: number, using: boolean): void {
    const { physics: { position: p }, audio, hud } = this.on;
    const o = this.mission.objectives[this.step];
    const goal = this.goal();
    this.near = !!goal && Math.hypot(goal.x - p.x, goal.z - p.z) < REACH && (o.kind !== 'arrest' || this.guards[0].hands);
    if (!using) this.told = false;
    const awake = this.phase === 'play';
    if (awake && this.helping) {
      this.hold = using ? this.hold + dt : 0;
      if (this.hold >= REVIVE_SECONDS) {
        this.crew!.revive(this.helping.id);
        this.hold = 0;
      }
    } else if (awake && this.prisonerNear) {
      this.hold = using && !this.told ? this.hold + dt : 0;
      if (this.hold > 0.35) {
        this.hold = 0;
        this.told = true;
        if (this.guest) this.crew!.send({ k: 'order' });
        else this.order(this.crew?.me ?? 0);
      }
    } else if (o.kind === 'use' || o.kind === 'arrest') {
      // Letting go loses the work slowly, so an interruption does not cost all of it.
      this.hold = awake && using && this.near ? this.hold + dt : this.near ? Math.max(0, this.hold - dt * 0.5) : 0;
    } else this.hold = 0;
    if (awake) for (const [i, a] of this.aid.entries()) {
      if (a.userData.out || this.hp >= 100 || Math.hypot(a.position.x - p.x, a.position.z - p.z) > 0.9) continue;
      a.userData.out = true;
      this.hp = Math.min(100, this.hp + 60);
      this.crew?.vitals(this.hp);
      if (this.guest) this.crew!.send({ k: 'aid', i });
      audio.uiClick();
      hud.feed(['First aid', '  +60 health'], 'mine');
    }
    const used = (o.kind === 'use' || o.kind === 'arrest') && !this.helping && this.hold >= o.seconds;
    if (this.guest) {
      if (!used) return;
      // The host decides; until its answer comes the bar stays full.
      this.hold = 0;
      // Still holding the key must not become the first order to him.
      this.told = true;
      this.crew!.send({ k: 'used', step: this.step });
      return;
    }
    let done = used;
    if (o.kind === 'leave') done = this.near && awake && this.mates.every((m) => m.alive && Math.hypot(goal!.x - m.x, goal!.z - m.z) < REACH + 1.5) &&
      (!this.guards[0].cuffed || Math.hypot(goal!.x - this.guards[0].x, goal!.z - this.guards[0].z) < REACH + 2.5);
    else if (o.kind === 'clear') {
      const left = this.guards.filter((g) => g.alive);
      done = !left.length;
      // The last few come looking, so nobody combs the building for one man.
      this.quietFor = left.some((g) => g.sees) ? 0 : this.quietFor + dt;
      // Clearing a whole building is long: every few guards, a quiet moment is kept.
      if (!this.crew && this.quietFor > 1.5 && this.kills >= (this.saved?.kills ?? 0) + 4) {
        this.save();
        hud.feed(['Progress saved'], 'mine');
      }
      if (left.length <= 3 && this.quietFor > 12) {
        this.quietFor = 0;
        for (const g of left) g.rouse(p, this.world, 0.5);
      }
    }
    if (done) this.advance();
  }

  /** Alone, a retry starts from here. */
  private save(): void {
    if (this.crew) return;
    const { physics: { position: p }, rig } = this.on;
    this.saved = {
      step: this.step, seconds: this.seconds, kills: this.kills, headshots: this.headshots,
      dead: this.guards.map((g, i) => (g.active && g.hp <= 0) || !!this.saved?.dead[i]), aid: this.aid.map((a) => a.userData.out === true), at: { x: p.x, z: p.z }, yaw: rig.viewYaw,
    };
  }

  /** The current objective is done. */
  private advance(by = this.crew?.me ?? 0): void {
    const { physics: { position: p }, audio, hud } = this.on;
    const o = this.mission.objectives[this.step];
    if (o?.kind === 'use' && o.item === 'tracker') {
      const t = this.trackers.find((q) => !q.userData.set);
      if (t) {
        t.userData.set = true;
        t.position.set(o.at[0] + EAST, o.at[1] + 0.02, o.at[2]);
      }
    }
    if (o?.kind === 'arrest' && !this.guest) {
      this.guards[0].arrest(by);
      this.told = true;
    }
    this.step++;
    this.hold = 0;
    this.near = false;
    audio.resetBeep();
    if (!this.guest) this.mission.guards.forEach((spec, i) => {
      const g = this.guards[i];
      if (spec.after !== this.step || g.active) return;
      g.active = true;
      g.rouse(p, this.world, 1);
    });
    const next = this.mission.objectives[this.step];
    if (next) {
      this.save();
      hud.banner(next.text, this.crew ? '' : 'Progress saved', 3200);
      return;
    }
    // A last picture, so the partners finish too.
    if (this.crew?.host) {
      this.sendIn = 0;
      this.report(0);
    }
    this.phase = 'done';
    this.overAt = performance.now();
    const par = parFor(this.mission);
    const goals: [boolean, string][] = [[this.seconds <= par, `under ${clock(par)}`], [this.retries === 0, 'no retries'], [this.taken < 60, 'under 60 damage taken']];
    const rating = Math.max(1, goals.filter(([ok]) => ok).length);
    const best = this.on.career.missions[this.mission.id];
    const result = finishMission(this.on.career, this.mission.id, this.seconds, this.mission.reward, this.kills, this.headshots, rating);
    saveCareer(this.on.career);
    const missed = goals.filter(([ok]) => !ok).map(([, text]) => text);
    const more = MISSIONS[MISSIONS.indexOf(this.mission) + 1];
    const go = this.crew && !this.crew.host ? `${this.crew.hostName} can start the next mission` : `Press X for ${more ? more.name : 'the first mission again'}`;
    hud.result({ title: this.mission.name, career: result, notes: [
      `Rating ${rating} of 3${missed.length ? `, missed: ${missed.join(', ')}` : ', clean work'}`,
      `Time ${clock(this.seconds)}${best ? `, best ${clock(Math.min(best, this.seconds))}` : ''}`, `${go}, Esc for the menu`] });
  }

  private show(zoneMask: number): void {
    const seen = (o: THREE.Object3D): boolean => (zoneMaskAt(o.position.x, o.position.z) & zoneMask) !== 0;
    const o = this.mission.objectives[this.step];
    if (o?.kind === 'use') this.marker.position.set(o.at[0] + EAST, o.at[1] + 0.12, o.at[2]);
    const suspect = this.guards[0];
    if (o?.kind === 'arrest') this.marker.position.set(suspect.x, 1.15, suspect.z);
    this.marker.visible = (o?.kind === 'use' || (o?.kind === 'arrest' && suspect.hands)) && seen(this.marker);
    this.marker.scale.setScalar(0.32 + 0.06 * Math.sin(this.world.now / 260));
    this.laptop.visible = this.laptop.userData.set === true && seen(this.laptop);
    for (const t of this.trackers) t.visible = t.userData.set === true && seen(t);
    for (const a of this.aid) a.visible = !a.userData.out && seen(a);
  }
}

/** The time that earns the best rating. */
export const parFor = (m: Mission): number => 45 + 40 * m.objectives.length + 11 * m.guards.length;
const short = (v: THREE.Vector3): Vec3 => [v.x, v.y, v.z].map((n) => Math.round(n * 1e4) / 1e4) as Vec3;

export const clock = (s: number): string => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function glowMap(): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const c = canvas.getContext('2d')!;
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, '#fff');
  g.addColorStop(0.25, 'rgba(255,255,255,0.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}
