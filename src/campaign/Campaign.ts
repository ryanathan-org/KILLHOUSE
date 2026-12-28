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
import { EAST, ROOMS, DOORWAYS, roomAt } from '../world/Block';
import type { Body } from '../world/Body';
import { AJAR, OPEN, SHUT, type Door, type Doors } from '../world/Doors';
import { zoneMaskAt, type KillhouseMap } from '../world/KillhouseMap';
import { Flashes } from './Flash';
import { Guard, type Person, type World } from './Guard';
import { BOMB_ROOMS, MISSIONS, type Look, type Mission } from './missions';
import { Nav, type Spot } from './Nav';
import { judge, type Verdict } from './score';

/** Suspects may wear a vest, but a rifle still goes through it. */
const GUARD_SCALE: Record<HitPart, number> = { ...PART_SCALE, torso: 1.4 };
const MY_SCALE: Record<HitPart, number> = { head: 1.6, torso: 1, legs: 0.75 };
const REACH = 1.7;
const REVIVE_SECONDS = 3;
/** Pictures of the people sent to partners, per second. */
const CREW_RATE = 15;
const FIRST_ID = 1000;
const GEAR = { bang: 3, taser: 2, wedge: 2, bandage: 2 };
const TASER_RANGE = 6.5;
/** Holding the key this long cracks a door instead of opening it. */
const CRACK_AFTER = 0.35;

export interface CampaignParts {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  rig: BodycamRig;
  physics: Physics;
  map: KillhouseMap;
  doors: Doors;
  ballistics: Ballistics;
  weapon: WeaponSystem;
  audio: SoundSynth;
  hud: NetHud;
  career: Career;
  /** One more body with that look. */
  people: (look: Look) => Body;
  pistol: PistolAsset;
  onStart: () => void;
}

/** Someone on the mission with us. */
export interface Mate extends Person {
  name: string;
  hp: number;
  sprinting: boolean;
}

/** The room, as a mission sees it. The host's game runs the people; the others draw what it tells them. */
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

/** What the keys ask for this frame. */
export interface Controls {
  use: boolean;
  shout: boolean;
  bang: boolean;
  taser: boolean;
  wedge: boolean;
  mirror: boolean;
  bandage: boolean;
  jobs: boolean;
}

type Deed = 'cuff' | 'gun' | 'report' | 'bomb';
interface Task {
  text: string;
  seconds: number;
  run: () => void;
}
interface Job {
  text: string;
  state: 'open' | 'done' | 'lost';
}

/** One raid on Harrow Court at a time, alone or with the others in a room. */
export class Campaign {
  /** `down`: shot, but a partner may still help us up. */
  phase: 'off' | 'play' | 'down' | 'dead' | 'done' = 'off';
  mission: Mission = MISSIONS[0];
  hp = 100;
  readonly nav: Nav;
  /** Every body there is; `guards` are the ones in this mission, in the order of its `people`. */
  readonly pool: Guard[] = [];
  readonly guards: Guard[] = [];
  readonly gear = { ...GEAR };
  /** Looking under a door through the mirror. */
  mirror: Door | null = null;

  private readonly looks: Look[] = [];
  private crew: Crew | null = null;
  private mates: Mate[] = [];
  private readonly downNow = new Set<number>();
  private sendIn = 0;
  private doorsIn = 0;
  private stepsIn = 0;
  private seconds = 0;
  private kills = 0;
  private downs = 0;
  private faults: [string, number][] = [];
  private task: Task | null = null;
  private hold = 0;
  private healing = 0;
  /** The key did something; it must be let go before the next. */
  private told = false;
  private pressed = 0;
  private door: Door | null = null;
  private kickAt = 0;
  private shoutAt = 0;
  private zapAt = 0;
  private diedAt = 0;
  private overAt = 0;
  private spokeAt = 0;
  private quietFor = 0;
  private settled = false;
  private readonly brokenSeen: boolean[] = [];
  private readonly propAt: Spot[] = [];
  private readonly devices: { mesh: THREE.Group; led: THREE.MeshStandardMaterial; on: boolean; done: boolean }[];
  private beepAt = 0;
  private readonly flashes: Flashes;
  private readonly world: World;
  private readonly tmp = new THREE.Vector3();
  private readonly look = new THREE.Vector3();

  constructor(private readonly on: CampaignParts) {
    const { scene, physics, ballistics, weapon, map, doors, audio } = on;
    // Whoever plans a way counts on opening doors; only a wedge makes one a wall.
    this.nav = new Nav(physics, new Set(doors.list.map((d) => d.box)));
    doors.onChange = (d) => {
      if (d.wedged !== this.nav.soft.has(d.box)) return;
      if (d.wedged) this.nav.soft.delete(d.box);
      else this.nav.soft.add(d.box);
      this.nav.refresh(d.x, d.z);
    };
    // The first few searches run slowly until the browser has optimised them: do those while loading.
    const gate = { x: EAST + 2.5, z: 21 };
    for (let i = 0; i < 8; i++) this.nav.path(gate, { x: EAST + 16, z: -8 }, i % 2 ? { x: EAST, z: 2 } : null);
    const glow = glowMap();
    for (const m of MISSIONS) {
      const need = new Map<Look, number>();
      for (const { look } of m.people) need.set(look, (need.get(look) ?? 0) + 1);
      for (const [look, n] of need) while (this.looks.filter((l) => l === look).length < n) {
        const g = new Guard(FIRST_ID + this.pool.length, on.people(look), on.pistol, glow);
        this.looks.push(look);
        this.pool.push(g);
        scene.add(g.body.root);
        ballistics.addSolid(g.body.root);
      }
    }
    // Every gun they carry is built now, not when they first draw it.
    for (const m of MISSIONS) this.cast(m).forEach((g, i) => {
      g.place(m.people[i], { x: 0, z: 0 }, 0);
      g.draw(0, 0, on.camera.position, false);
    });
    for (const g of this.pool) {
      g.active = false;
      g.body.root.visible = false;
    }

    this.flashes = new Flashes(scene, physics, glow);
    this.flashes.onBounce = (at) => audio.impact('metal', at);
    this.flashes.onBang = (at) => this.banged(at);

    this.devices = Array.from({ length: Math.max(...MISSIONS.map((m) => m.bombs ?? 0)) }, () => {
      const led = new THREE.MeshStandardMaterial({ color: 0x1a0808, emissive: 0xff2a1c, emissiveIntensity: 3 });
      const mesh = device(map, led);
      mesh.visible = false;
      scene.add(mesh);
      return { mesh, led, on: false, done: false };
    });

    this.world = {
      nav: this.nav, guards: this.guards, doors, now: 0, error: 1,
      me: { id: 0, x: 0, z: 0, headX: 0, headZ: 0, speed: 0, alive: true, lit: false, crouch: 0 },
      token: (g) => {
        const busy = this.guards.filter((o) => o !== g && o.alive && this.world.now - o.shootingAt < 1000);
        return busy.length < this.mission.shooters + this.mates.length;
      },
      shoot: (g, origin, directions) => {
        this.guardShot(g, origin, directions);
        this.crew?.send({ k: 'shot', g: this.guards.indexOf(g), o: short(origin), d: directions.map(short) });
        // Everyone in the building hears that.
        for (const o of this.guards) if (o !== g && o.civilian && Math.hypot(o.x - g.x, o.z - g.z) < 16) o.hear(g, true, this.world);
      },
      say: (g, line) => {
        this.say(g, line);
        this.crew?.send({ k: 'say', g: this.guards.indexOf(g), line });
      },
      alarm: (g, radius) => {
        for (const o of this.guards) if (o !== g && !o.civilian && Math.hypot(o.x - g.x, o.z - g.z) < radius) o.rouse(g.known ?? g, this.world, 0.5 + Math.random() * 0.8);
      },
      open: (g, d) => {
        // They live here: they have the key.
        doors.set(d, { want: OPEN, side: doors.away(d, g.x, g.z), locked: false });
        this.doorHeard(d, 'open');
        this.crew?.send({ k: 'door', i: doors.list.indexOf(d), s: d.code });
      },
      watched: (g) => {
        const { position: p } = physics;
        const far = Math.hypot(g.x - p.x, g.z - p.z);
        if (this.phase === 'play' && far < 12 && this.facing(g, far) > 0.6 && this.nav.sees(p.x, 1.5, p.z, g.x, 1.2, g.z)) return true;
        return this.mates.some((m) => m.alive && Math.hypot(m.x - g.x, m.z - g.z) < 4);
      },
      harm: (by, victim, damage) => {
        if (!victim.alive) return;
        victim.hp -= damage;
        if (victim.hp > 0) return;
        victim.body.fall(by.x, by.z);
        this.dropped(this.guards.indexOf(victim), -1, false, by);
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

  /** Both hands are on something else than the gun. */
  get busy(): boolean {
    return this.phase === 'play' && (this.mirror !== null || this.healing > 0 || (this.hold > 0 && this.task !== null));
  }

  /** A partner runs the people. */
  private get guest(): boolean {
    return this.crew !== null && !this.crew.host;
  }

  private get me(): number {
    return this.crew?.me ?? 0;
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
    if (this.phase !== 'play') return null;
    if (this.healing > 0) return `Bandaging ${Math.round((this.healing / 2.5) * 100)}%`;
    if (this.mirror) return null;
    const { task, door } = this;
    if (task) return this.hold > 0.05 ? `${task.text} ${Math.round((this.hold / task.seconds) * 100)}%` : `Hold: ${task.text}`;
    if (!door) return null;
    if (door.wedged) return 'Take the wedge out';
    return door.want === OPEN ? 'Shut the door' : door.want === AJAR ? 'Open the door' : 'Open the door, hold to crack it';
  }

  /** The bodies for a mission's people, the same ones in everyone's game. */
  private cast(m: Mission): Guard[] {
    const used = new Set<number>();
    return m.people.map(({ look }) => {
      const i = this.looks.findIndex((l, j) => l === look && !used.has(j));
      used.add(i);
      return this.pool[i];
    });
  }

  start(mission: Mission, crew: Crew | null = null): void {
    const { physics, rig, map, weapon, hud, doors } = this.on;
    this.mission = mission;
    this.crew = crew;
    this.mates = [];
    this.downNow.clear();
    this.phase = 'play';
    this.hp = 100;
    Object.assign(this.gear, GEAR);
    this.hold = this.healing = this.overAt = this.diedAt = this.quietFor = this.seconds = this.kills = this.downs = 0;
    this.kickAt = this.shoutAt = this.zapAt = this.pressed = this.doorsIn = 0;
    this.faults = [];
    this.task = this.door = this.mirror = null;
    this.settled = false;
    this.told = true;
    // In a room the server has already put us at the start.
    if (!crew) {
      const [x, z, yaw] = mission.start;
      physics.setSpawn(x + EAST, z);
      rig.reset(yaw, 0);
    }
    map.breakables.reset(physics.position);
    weapon.restock();
    this.flashes.clear();
    for (const g of this.pool) {
      g.active = false;
      g.body.root.visible = false;
    }
    this.guards.splice(0, this.guards.length, ...this.cast(mission));
    this.world.error = mission.error;
    this.devices.forEach((d) => (d.on = d.done = false));
    if (this.guest) this.guards.forEach((g, i) => {
      g.place(mission.people[i], { x: 0, z: 0 }, 0);
      g.active = false;
    });
    else {
      doors.scatter();
      this.populate();
    }
    hud.hide();
    hud.banner(mission.name, jobText[mission.kind](mission), 5200);
    this.on.onStart();
  }

  /** Everyone gets a room and a place in it, devices too. */
  private populate(): void {
    const { mission } = this;
    const taken: string[] = [];
    const from = { x: mission.start[0] + EAST, z: mission.start[1] };
    const placeIn = (rooms: string[]): Spot => {
      const free = rooms.filter((r) => !taken.includes(r));
      const names = [...(free.length ? free : rooms)].sort(() => Math.random() - 0.5);
      for (const name of names) {
        const at = this.spotIn(name, from);
        if (!at) continue;
        taken.push(name);
        return at;
      }
      return this.nav.around({ x: EAST + 5, z: 2.2 }, 0, 3) ?? { x: EAST + 5, z: 2.2 };
    };
    mission.people.forEach((spec, i) => {
      const g = this.guards[i];
      if (spec.holds !== undefined) {
        // Behind his hostage, both facing the door.
        const captive = this.guards[spec.holds];
        const at = this.nav.around(captive, 0.6, 1.2) ?? captive;
        g.place(spec, at, this.toDoor(at));
        g.captive = captive;
        captive.captor = g;
        return;
      }
      const at = placeIn(spec.rooms);
      const walk = spec.walks ? [0, 1].flatMap(() => this.spotIn(spec.rooms[Math.floor(Math.random() * spec.rooms.length)], from) ?? []) : [];
      g.place(spec, at, Math.random() < 0.55 ? this.toDoor(at) : Math.random() * 6.28, walk);
    });
    for (let i = 0; i < (mission.bombs ?? 0); i++) {
      const at = placeIn(BOMB_ROOMS);
      const d = this.devices[i];
      d.on = true;
      d.mesh.position.set(at.x, 0, at.z);
      d.mesh.rotation.y = Math.random() * 6.28;
    }
  }

  /** Somewhere to stand in a room that can be walked to. */
  private spotIn(name: string, from: Spot): Spot | null {
    const r = ROOMS.find((q) => q.name === name)!;
    for (let i = 0; i < 40; i++) {
      const at = { x: EAST + r.x0 + 0.6 + Math.random() * (r.x1 - r.x0 - 1.2), z: r.z0 + 0.6 + Math.random() * (r.z1 - r.z0 - 1.2) };
      if (!this.nav.free(at.x, at.z) || Math.hypot(at.x - from.x, at.z - from.z) < 11) continue;
      if (this.guards.some((g) => g.active && Math.hypot(g.x - at.x, g.z - at.z) < 1)) continue;
      if (this.on.doors.list.some((d) => Math.hypot(d.x - at.x, d.z - at.z) < 0.9)) continue;
      if (this.nav.path(from, at)) return at;
    }
    return null;
  }

  private toDoor(at: Spot): number {
    const name = roomAt(at.x, at.z);
    const ways = DOORWAYS.filter((w) => ROOMS[w.a].name === name || ROOMS[w.b].name === name);
    const w = ways[Math.floor(Math.random() * ways.length)];
    if (!w) return 0;
    const middle = (w.min + w.max) / 2;
    const [x, z] = w.along === 'x' ? [middle + EAST, w.pos] : [w.pos + EAST, middle];
    return Math.atan2(at.x - x, at.z - z);
  }

  /** The key on the end card: again, or on to the next one. */
  next(): void {
    const i = MISSIONS.indexOf(this.mission);
    const to = this.phase === 'done' ? (i + 1) % MISSIONS.length : i;
    if (this.crew) {
      if (this.crew.host) this.crew.again(to);
    } else this.start(MISSIONS[to]);
  }

  stop(): void {
    if (!this.active) return;
    this.phase = 'off';
    this.on.rig.strain = 0;
    this.crew = null;
    this.mates = [];
    this.mirror = null;
    this.on.weapon.stowed = this.on.weapon.hidden = false;
    this.flashes.clear();
    for (const g of this.pool) {
      g.active = false;
      g.body.root.visible = false;
    }
    for (const d of this.devices) d.mesh.visible = d.on = false;
    this.on.hud.hide();
  }

  // --- Shots ---------------------------------------------------------------

  /** Our bullet met part of someone. */
  struck(id: number, piece: THREE.Object3D): void {
    const slot = this.guards.findIndex((g) => g.id === id);
    if (!this.guards[slot]?.alive || this.phase !== 'play') return;
    const bone = piece.parent?.name ?? '';
    const part: HitPart = /head|neck/.test(bone) ? 'head' : /leg|shin|foot/.test(bone) ? 'legs' : 'torso';
    const { weapon, physics } = this.on;
    if (this.guest) this.crew!.send({ k: 'hit', g: slot, part, gun: weapon.gunId });
    else this.wound(slot, part, weapon.gunId, this.me, physics.position);
  }

  /** Swing the gun at someone right in front. */
  melee(): boolean {
    const { physics: { position: p }, camera, audio, weapon } = this.on;
    const slot = this.phase !== 'play' ? -1 : this.guards.findIndex((g) => {
      const far = Math.hypot(g.x - p.x, g.z - p.z);
      return g.loose && far < MELEE_RANGE && this.facing(g, far) > 0.7 && this.nav.sees(p.x, 1.2, p.z, g.x, 1.2, g.z);
    });
    if (slot < 0) return false;
    audio.impact('rubber', camera.position);
    if (this.guest) this.crew!.send({ k: 'hit', g: slot, part: 'torso', gun: weapon.gunId, melee: true });
    else this.wound(slot, 'torso', weapon.gunId, this.me, p, true);
    return true;
  }

  /** Host: an officer's bullet, or the butt of a gun, does its damage. */
  private wound(slot: number, part: HitPart, gun: GunId, by: number, from: Spot, melee = false): void {
    const g = this.guards[slot];
    if (!g?.alive) return;
    const allowed = !g.civilian && g.loose && (g.threat || this.mission.deadly);
    const gaveUp = g.hands || g.cuffed;
    g.target = by;
    if (melee) {
      // A blow stuns, it does not kill.
      g.stun(3, 0.3, from, this.world);
      if (g.civilian || gaveUp) this.fault(g.civilian ? 'Resident struck' : 'Prisoner struck', 15);
      g.hp = Math.max(5, g.hp - MELEE_DAMAGE * 0.3);
      return;
    }
    const dead = g.hurt(part, GUN_DAMAGE[gun] * GUARD_SCALE[part], from, this.world);
    if (!dead) {
      if (g.civilian) this.fault('Resident shot', 25);
      else if (gaveUp) this.fault('Prisoner shot', 25);
      return;
    }
    if (g.civilian) this.fault('Resident killed by an officer', 75);
    else if (gaveUp) this.fault('Suspect killed after giving up', 100);
    else if (!allowed) this.fault('Suspect killed without a warning', 40);
    this.dropped(slot, by, part === 'head', from);
  }

  private fault(why: string, cost: number): void {
    this.faults.push([why, cost]);
    this.on.hud.feed(['Command:', `  ${why}. That will be looked into.`]);
  }

  /** Someone has died: everybody's game lets them fall, whoever saw it takes it to heart. */
  private dropped(slot: number, by: number, head: boolean, from: Spot): void {
    const g = this.guards[slot];
    this.crew?.send({ k: 'down', g: slot, by, head, from: [from.x, from.z] });
    if (by === this.me) this.kills++;
    g.hp = 0;
    for (const o of this.guards) if (o.loose && Math.hypot(o.x - g.x, o.z - g.z) < 9 && this.nav.sees(o.x, 1.5, o.z, g.x, 1, g.z)) {
      if (o.civilian) o.hear(g, true, this.world);
      else if (by >= 0) {
        o.shake(0.16);
        o.rouse(from, this.world, 0.5);
        if (!g.civilian) this.world.say(o, 'Man down!');
      }
    }
  }

  /** Someone fired: people hear it, and duck when it goes past their heads. */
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

  // --- Voice, doors and gear -----------------------------------------------

  /** Shout for hands. Host works out who listens; `at` is the officer. */
  private shouted(at: Person): void {
    const { audio, physics, camera, ballistics } = this.on;
    const mine = at.id === this.me;
    const mouth = new THREE.Vector3(at.x, 1.6, at.z);
    audio.voice('police', mine ? undefined : mouth, 0.97 + Math.random() * 0.06, !mine && ballistics.blocked(camera.position, mouth));
    if (mine || Math.hypot(at.x - physics.position.x, at.z - physics.position.z) < 25) this.on.hud.feed([mine ? 'You:' : `${this.nameOf(at.id)}:`, '  Police! On the ground!'], mine ? 'mine' : undefined);
    if (this.guest) return;
    for (const g of this.guards) {
      if (!g.loose) continue;
      const far = Math.hypot(g.x - at.x, g.z - at.z);
      if (far < 13 && this.nav.sees(at.x, 1.5, at.z, g.x, 1.3, g.z)) g.shouted(at, far, this.world);
      else if (far < 12) g.hear(at, false, this.world);
    }
  }

  private nameOf(id: number): string {
    return this.mates.find((m) => m.id === id)?.name ?? 'Partner';
  }

  private doorHeard(d: Door, what: 'open' | 'shut' | 'creak' | 'rattle' | 'latch' | 'kick'): void {
    this.on.audio.door(what, new THREE.Vector3(d.x, 1.1, d.z), d.way.kind === 'steel');
  }

  /** We changed a door: it does so here at once, and the others hear of it. */
  private tellDoor(d: Door, kick = false): void {
    this.crew?.send({ k: 'door', i: this.on.doors.list.indexOf(d), s: d.code, kick });
  }

  /** Host: people notice what an officer does to a door. */
  private doorNoticed(d: Door, at: Spot, kick: boolean): void {
    if (this.guest) return;
    for (const g of this.guards) {
      if (!g.loose) continue;
      const far = Math.hypot(g.x - d.x, g.z - d.z);
      if (kick && far < 14) {
        const gave = d.want === OPEN;
        g.hear(d, far < 7, this.world);
        if (far < 9) g.shake(gave ? 0.14 : 0.05);
        // Behind it when it flew open.
        if (gave && far < 1.7 && d.sideOf(g.x, g.z) !== d.sideOf(at.x, at.z)) g.stun(2, 0.2, at, this.world);
      } else if (!kick && far < (d.want === AJAR ? 1.5 : 3.4)) g.hear(d, false, this.world);
    }
  }

  /** V at a shut door. False: there is none, so the gun gets swung instead. */
  kick(): boolean {
    const { physics: { position: p }, rig, doors } = this.on;
    if (this.phase !== 'play' || this.busy) return false;
    const d = doors.facing(p.x, p.z, rig.viewYaw, 1.35);
    if (!d || d.want === OPEN) return false;
    if (this.world.now < this.kickAt) return true;
    this.kickAt = this.world.now + 850;
    rig.addPositionJolt(0, -0.05);
    const gave = doors.kick(d, p.x, p.z);
    this.doorHeard(d, 'kick');
    if (!gave && d.wedged) this.on.hud.feed(['A wedge holds the door'], 'mine');
    this.tellDoor(d, true);
    this.doorNoticed(d, p, true);
    return true;
  }

  /** Nobody stands in the doorway. */
  private doorwayFree(d: Door): boolean {
    const { position: p } = this.on.physics;
    return [p, ...this.mates, ...this.guards.filter((g) => g.active)].every((q) => {
      const [across, along] = d.way.along === 'x' ? [q.z - d.z, q.x - d.x] : [q.x - d.x, q.z - d.z];
      return Math.abs(across) > 0.36 || Math.abs(along) > (d.way.max - d.way.min) / 2 + 0.2;
    });
  }

  private turnDoor(d: Door, crack: boolean): void {
    const { physics: { position: p }, doors, hud } = this.on;
    if (d.wedged) {
      doors.set(d, { wedged: false });
      this.gear.wedge++;
      this.doorHeard(d, 'latch');
    } else if (d.want === OPEN || (crack && d.want === AJAR)) {
      if (!this.doorwayFree(d)) {
        hud.feed(['Someone is in the doorway'], 'mine');
        return;
      }
      doors.set(d, { want: crack && d.want === OPEN ? AJAR : SHUT });
      this.doorHeard(d, 'shut');
    } else {
      doors.set(d, { want: crack ? AJAR : OPEN, side: d.want === AJAR ? d.side : doors.away(d, p.x, p.z) });
      this.doorHeard(d, crack ? 'creak' : 'open');
    }
    this.tellDoor(d);
    this.doorNoticed(d, p, false);
  }

  private throwBang(by: number, o: THREE.Vector3, v: THREE.Vector3): void {
    this.flashes.throw(o, v);
    if (!this.guest || by === this.me) this.crew?.send({ k: 'bang', by, o: short(o), v: short(v) });
  }

  /** A flashbang went off, in every game at about the same place. */
  private banged(at: THREE.Vector3): void {
    const { audio, camera, hud, rig } = this.on;
    const eye = camera.position;
    const far = eye.distanceTo(at);
    const clear = far < 12 && this.nav.sees(at.x, 0.4, at.z, eye.x, eye.y, eye.z);
    let much = 0;
    if (clear && this.phase === 'play') {
      camera.getWorldDirection(this.look);
      const front = this.tmp.copy(at).sub(eye).normalize().dot(this.look);
      much = Math.max(0, 1 - far / 12) * (front > 0.2 ? 1.25 : 0.45);
    }
    audio.bang(at, Math.min(1, much));
    if (much > 0.12) hud.flash(much);
    rig.addPositionJolt(0.02, -0.03 * Math.max(0, 1 - far / 10));
    if (this.guest) return;
    for (const g of this.guards) {
      if (!g.alive || g.cuffed) continue;
      const d = Math.hypot(g.x - at.x, g.z - at.z);
      if (d < 8 && this.nav.sees(at.x, 0.4, at.z, g.x, 1.3, g.z)) g.stun(8 - d * 0.55, 0.32, at, this.world);
      else if (d < 20) {
        g.hear(at, d < 9, this.world);
        if (d < 9) g.shake(0.08);
      }
    }
  }

  private zap(): void {
    const { physics: { position: p }, audio, camera } = this.on;
    let hit = -1;
    let best = 0.965;
    this.guards.forEach((g, i) => {
      const far = Math.hypot(g.x - p.x, g.z - p.z);
      if (!g.alive || far > TASER_RANGE) return;
      const f = this.facing(g, far);
      if (f > best && this.nav.sees(p.x, 1.5, p.z, g.x, 1.2, g.z)) [hit, best] = [i, f];
    });
    this.gear.taser--;
    audio.sparkZap(camera.position);
    if (hit < 0) this.on.hud.feed(['Taser', '  missed'], 'mine');
    if (this.crew) this.crew.send({ k: 'zap', by: this.me, g: hit });
    if (!this.guest) this.zapped(hit, p);
  }

  private zapped(slot: number, from: Spot): void {
    const g = this.guards[slot];
    if (!g?.alive) return;
    if (g.civilian || g.hands || g.cuffed) this.fault(g.civilian ? 'Resident tasered' : 'Prisoner tasered', 15);
    g.stun(7, 0.45, from, this.world);
  }

  // --- Partners ------------------------------------------------------------

  /** Word from another player on this mission. */
  hear(from: number, m: CrewMessage): void {
    if (!this.crew || this.phase === 'off') return;
    const { doors, audio } = this.on;
    const { host } = this.crew;
    const mate = this.mates.find((q) => q.id === from);
    if (host) {
      if (!mate) return;
      if (m.k === 'hit' && m.gun in GUN_DAMAGE && m.part in GUARD_SCALE) this.wound(m.g, m.part, m.gun, from, mate, m.melee === true);
      else if (m.k === 'do') this.act(m.what, m.i, from);
      else if (m.k === 'end') this.finish();
      else if (m.k === 'shout') {
        this.shouted(mate);
        this.crew.send({ k: 'shout', by: from });
      } else if (m.k === 'bang' && isVec(m.o) && isVec(m.v)) this.throwBang(from, new THREE.Vector3(...m.o), new THREE.Vector3(...m.v).clampLength(0, 14));
      else if (m.k === 'zap') {
        audio.sparkZap(new THREE.Vector3(mate.x, 1.4, mate.z));
        this.zapped(m.g, mate);
        this.crew.send({ k: 'zap', by: from, g: m.g });
      } else if (m.k === 'door' && doors.list[m.i]) {
        this.theirDoor(doors.list[m.i], m.s, m.kick === true, mate);
        this.crew.send({ k: 'door', i: m.i, s: doors.list[m.i].code, kick: m.kick });
      }
      return;
    }
    if (m.k === 'fail') this.fail(typeof m.why === 'string' ? m.why.slice(0, 90) : 'Everyone is down');
    else if (m.k === 'over') this.done(m);
    else if (m.k === 'state') {
      // Follow the host's clock; bodies are drawn a little behind it.
      if (Math.abs(m.at - this.world.now) > 250) this.world.now = m.at;
      this.seconds = m.seconds;
      for (const row of m.guards) this.guards[row[0]]?.mirror(row, m.at);
      m.bombs.forEach(([x, z, done], i) => {
        const d = this.devices[i];
        if (!d) return;
        d.on = true;
        d.done = done === 1;
        d.mesh.position.set(x, 0, z);
      });
      m.doors?.forEach((s, i) => doors.list[i] && doors.take(doors.list[i], s, this.seconds < 1.5));
    } else if (m.k === 'door' && doors.list[m.i]) this.theirDoor(doors.list[m.i], m.s, m.kick === true, null);
    else if (m.k === 'shout' && m.by !== this.me) {
      const who = this.mates.find((q) => q.id === m.by);
      if (who) this.shouted(who);
    } else if (m.k === 'bang' && m.by !== this.me) this.flashes.throw(new THREE.Vector3(...m.o), new THREE.Vector3(...m.v));
    else if (m.k === 'zap' && m.by !== this.me) {
      const who = this.mates.find((q) => q.id === m.by);
      if (who) audio.sparkZap(new THREE.Vector3(who.x, 1.4, who.z));
    } else if (m.k === 'shot' || m.k === 'say' || m.k === 'down') {
      const g = this.guards[m.g];
      if (!g?.active) return;
      if (m.k === 'shot') this.guardShot(g, new THREE.Vector3(...m.o), m.d.map((d) => new THREE.Vector3(...d)));
      else if (m.k === 'say') this.say(g, String(m.line));
      else {
        g.hp = 0;
        g.body.take({ ...g.body.state, alive: false, hp: 0 }, this.world.now);
        g.body.fall(...m.from);
        if (m.by === this.me) this.kills++;
      }
    }
  }

  /** Someone else changed a door. */
  private theirDoor(d: Door, code: number, kick: boolean, by: Spot | null): void {
    const was = d.want;
    // Our own change coming back is no news.
    if (!kick && ((d.code ^ code) & 31) === 0) return;
    if (kick && was !== OPEN) d.kicks++;
    this.on.doors.take(d, code);
    if (kick && was !== OPEN) this.doorHeard(d, 'kick');
    else if (d.want !== was) this.doorHeard(d, d.want === OPEN ? 'open' : d.want === AJAR ? 'creak' : 'shut');
    if (by) this.doorNoticed(d, by, kick);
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
    if (this.phase !== 'play' && this.phase !== 'down') return;
    for (const m of this.mates) {
      if (m.alive) this.downNow.delete(m.id);
      else if (!this.downNow.has(m.id)) {
        this.downNow.add(m.id);
        this.downs++;
        this.on.audio.voice('officer_down');
        this.on.hud.feed([m.name, ' is down']);
      }
    }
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
    const again = this.crew ? (this.crew.host ? 'Press X to start the mission again' : `${this.crew.hostName} can start the mission again`) : 'Press X to try again';
    this.on.hud.result({ title: 'Mission failed', career: null, notes: [why, `After ${clock(this.seconds)}`, `${again}, Esc for the menu`] });
  }

  /** The officer someone deals with: the one he sees, else whoever is near, now and then another. */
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
    this.crew?.vitals(this.hp);
    // Shaken, not back to nothing.
    this.hold = Math.max(0, this.hold - 0.4);
    this.healing = 0;
    hud.hurt(Math.atan2(g.x - physics.position.x, -(g.z - physics.position.z)) + rig.getAimYaw(), this.hp);
    rig.addPositionJolt(0.03 * Math.sign(Math.random() - 0.5), -0.02);
    audio.impact('rubber', camera.position);
    if (this.hp > 0) return;
    this.diedAt = performance.now();
    this.downs++;
    this.mirror = null;
    if (this.guest || this.mates.some((m) => m.alive)) {
      this.phase = 'down';
      return;
    }
    this.crew?.send({ k: 'fail' });
    this.fail(`${GUNS[spec.gun].name}, ${Math.round(Math.hypot(g.x - physics.position.x, g.z - physics.position.z))} metres away`);
  }

  /** What they call out, as captions: they tell you what they are about to do. */
  private say(g: Guard, line: string): void {
    const { physics, hud, audio, camera, ballistics } = this.on;
    const { now } = this.world;
    const far = Math.hypot(g.x - physics.position.x, g.z - physics.position.z);
    // Someone giving up is always heard.
    if ((now - this.spokeAt < 1300 && !g.hands) || far > 20) return;
    this.spokeAt = now;
    if (/hit|shot me|God|help/i.test(line)) {
      const mouth = new THREE.Vector3(g.x, 1.5, g.z);
      const woman = ['carla', 'claudia', 'sophia'].includes(g.spec.look);
      audio.voice(woman ? 'scream' : 'yell', mouth, 0.95 + Math.random() * 0.1, ballistics.blocked(camera.position, mouth));
    }
    // Behind a wall you hear a voice, not who it is.
    const known = far < 15 && this.nav.sees(physics.position.x, 1.5, physics.position.z, g.x, 1.4, g.z);
    hud.feed([`${known ? this.title(g) : 'Voice'}:`, `  ${line}`]);
  }

  private title(g: Guard): string {
    return g.spec.name ?? (g.civilian ? 'Resident' : 'Suspect');
  }

  // --- Hands on ------------------------------------------------------------

  /** How squarely we look at a point `far` metres away, 1 dead on. */
  private facing(at: Spot, far: number): number {
    const { physics: { position: p }, rig } = this.on;
    return -((at.x - p.x) * Math.sin(rig.viewYaw) + (at.z - p.z) * Math.cos(rig.viewYaw)) / Math.max(far, 0.01);
  }

  /** What holding the key would do here, if anything. */
  private findTask(): Task | null {
    const { physics: { position: p }, doors, rig } = this.on;
    const near = (at: Spot, reach: number): boolean => {
      const far = Math.hypot(at.x - p.x, at.z - p.z);
      return far < reach && (far < 0.6 || this.facing(at, far) > 0.55) && this.nav.sees(p.x, 1.2, p.z, at.x, 0.7, at.z);
    };
    const mate = this.mates.find((m) => !m.alive && Math.hypot(m.x - p.x, m.z - p.z) < REVIVE_RANGE);
    if (mate) return { text: `Help ${mate.name} up`, seconds: REVIVE_SECONDS, run: () => this.crew!.revive(mate.id) };
    const deed = (what: Deed, i: number, text: string, seconds: number): Task => ({
      text, seconds,
      run: () => {
        if (this.guest) this.crew!.send({ k: 'do', what, i });
        else this.act(what, i, this.me);
      },
    });
    for (let i = 0; i < this.devices.length; i++) if (this.devices[i].on && !this.devices[i].done && near(this.devices[i].mesh.position, 1.5)) return deed('bomb', i, 'Cut the device off', 5);
    for (let i = 0; i < this.guards.length; i++) {
      const g = this.guards[i];
      if (!g.active || !near(g, REACH)) continue;
      if (g.alive && !g.cuffed && (g.hands || g.stunned)) return deed('cuff', i, `Cuff ${g.spec.name ?? (g.civilian ? 'the resident' : 'the suspect')}`, 1.4);
      if (!g.civilian && !g.secured && (g.cuffed || !g.alive)) return deed('gun', i, 'Take the weapon', 0.6);
      if (!g.alive && !g.reported) return deed('report', i, 'Report the body', 0.9);
    }
    const [x, z] = this.mission.start;
    if (this.seconds > 15 && Math.hypot(x + EAST - p.x, z - p.z) < REACH) return {
      text: this.settled ? 'Finish the operation' : 'Call the operation off here', seconds: this.settled ? 0.8 : 2.5,
      run: () => {
        if (this.guest) this.crew!.send({ k: 'end' });
        else this.finish();
      },
    };
    const d = doors.facing(p.x, p.z, rig.viewYaw);
    if (d?.locked && d.want === SHUT && !d.wedged) return {
      text: 'Pick the lock', seconds: 4,
      run: () => {
        doors.set(d, { locked: false });
        this.doorHeard(d, 'latch');
        this.tellDoor(d);
      },
    };
    return null;
  }

  /** Host: an officer has done something to a person or a device. */
  private act(what: Deed, i: number, by: number): void {
    const { audio, hud } = this.on;
    const who = by === this.me ? 'You' : this.nameOf(by);
    if (what === 'bomb') {
      const d = this.devices[i];
      if (!d?.on || d.done) return;
      d.done = true;
      hud.feed([`${who}:`, '  Device is dead']);
      return;
    }
    const g = this.guards[i];
    if (!g?.active) return;
    if (what === 'cuff' && g.alive && !g.cuffed && (g.hands || g.stunned)) {
      g.target = by;
      g.arrest();
      audio.door('latch', new THREE.Vector3(g.x, 0.8, g.z), false);
      for (const o of this.guards) if (o.loose && !o.civilian && Math.hypot(o.x - g.x, o.z - g.z) < 9) o.shake(0.08);
    } else if (what === 'gun' && (g.cuffed || !g.alive)) g.secured = true;
    else if (what === 'report' && !g.alive) {
      g.reported = true;
      hud.feed([`${who}:`, `  ${this.title(g)} down, ${roomAt(g.x, g.z).toLowerCase()}`]);
    }
  }

  private hands(dt: number, c: Controls): void {
    const { physics: { position: p }, rig, doors, camera, audio, hud, weapon } = this.on;
    const { now } = this.world;
    if (this.phase !== 'play') {
      this.task = this.door = this.mirror = null;
      this.hold = this.healing = 0;
      weapon.stowed = weapon.hidden = false;
      return;
    }
    if (!c.use) this.told = false;
    const task = this.findTask();
    if (task?.text !== this.task?.text) this.hold = 0;
    this.task = task;
    // Letting go loses the work slowly, so an interruption does not cost all of it.
    if (task) this.hold = c.use && !this.told ? this.hold + dt : Math.max(0, this.hold - dt * 0.7);
    if (task && this.hold >= task.seconds) {
      this.hold = 0;
      this.told = true;
      task.run();
    }

    const faced = doors.facing(p.x, p.z, rig.viewYaw);
    this.door = faced && !(faced.locked && faced.want === SHUT && !faced.wedged) ? faced : null;
    if (task || !this.door) {
      this.pressed = 0;
    } else if (c.use && !this.told) {
      this.pressed += dt;
      if (this.pressed > CRACK_AFTER) {
        this.pressed = 0;
        this.told = true;
        this.turnDoor(this.door, true);
      }
    } else if (this.pressed > 0) {
      this.pressed = 0;
      this.turnDoor(this.door, false);
    }

    this.mirror = c.mirror && faced && faced.want !== OPEN ? faced : null;
    if (c.shout && now > this.shoutAt) {
      this.shoutAt = now + 1700;
      this.crew?.send({ k: 'shout', by: this.me });
      this.shouted({ ...this.world.me, id: this.me, x: p.x, z: p.z });
    }
    if (c.bang) {
      if (this.gear.bang <= 0) hud.feed(['No flashbangs left'], 'mine');
      else {
        this.gear.bang--;
        camera.getWorldDirection(this.look);
        this.throwBang(this.me, camera.position.clone().addScaledVector(this.look, 0.2), this.look.clone().multiplyScalar(8.5).setY(this.look.y * 8.5 + 1.6));
      }
    }
    if (c.taser && now > this.zapAt) {
      this.zapAt = now + 900;
      if (this.gear.taser > 0) this.zap();
      else hud.feed(['The taser is empty'], 'mine');
    }
    if (c.wedge) {
      if (!faced || faced.want !== SHUT || faced.wedged) hud.feed(['Wedges go under a shut door'], 'mine');
      else if (this.gear.wedge > 0) {
        this.gear.wedge--;
        doors.set(faced, { wedged: true });
        this.doorHeard(faced, 'latch');
        this.tellDoor(faced);
      }
    }
    const heal = c.bandage && this.gear.bandage > 0 && this.hp < 100;
    this.healing = heal ? this.healing + dt : 0;
    if (this.healing >= 2.5) {
      this.healing = 0;
      this.gear.bandage--;
      this.hp = Math.min(100, this.hp + 40);
      this.crew?.vitals(this.hp);
      audio.uiClick();
    }
    weapon.stowed = this.busy;
    weapon.hidden = this.mirror !== null;
  }

  /** The little mirror on a stick: our eyes, on the floor beyond the door. */
  applyMirror(camera: THREE.PerspectiveCamera): void {
    const d = this.mirror;
    if (!d) return;
    const { position: p } = this.on.physics;
    const beyond = 0.16 * d.sideOf(p.x, p.z);
    if (d.way.along === 'x') camera.position.set(d.x, 0.09, d.z + beyond);
    else camera.position.set(d.x - beyond, 0.09, d.z);
  }

  // --- Every frame ---------------------------------------------------------

  update(dt: number, zoneMask: number, c: Controls): void {
    if (!this.active) return;
    const { physics, rig, map, audio, camera, hud, weapon, ballistics } = this.on;
    const { world } = this;
    const p = physics.position;
    world.now += dt * 1000;
    const lean = rig.leanOffsetApplied;
    this.meet();
    rig.strain = this.alive ? Math.max(0, 1 - this.hp / 60) : 0;
    const self: Person = {
      id: this.me, x: p.x, z: p.z, headX: p.x + Math.cos(rig.viewYaw) * lean, headZ: p.z - Math.sin(rig.viewYaw) * lean, speed: physics.groundSpeed,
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
    world.me = self;
    this.flashes.update(dt);
    this.hands(dt, c);
    if (fighting) this.progress(dt);
    if (this.crew?.host) this.report(dt);
    this.showDevices(zoneMask);

    const jobs = this.jobs();
    const partners = this.mates.map((m) => m.alive ? `${m.name} ${Math.round(m.hp)} health` : `${m.name} is down, ${Math.round(Math.hypot(m.x - p.x, m.z - p.z))} m ${this.bearing(m)}`).join(', ');
    if (this.phase === 'down') hud.banner('You are down', 'Your partner can help you up', 200);
    const left = (this.mission.seconds ?? 0) - this.seconds;
    const start = { x: this.mission.start[0] + EAST, z: this.mission.start[1] };
    const { bang, taser, wedge, bandage } = this.gear;
    const told = !this.overAt && (c.jobs || this.seconds < 9);
    hud.mission({
      partners,
      top: this.phase === 'done' ? 'Operation over' : this.settled ? 'Go back to where you came in' : this.mission.seconds && this.devices.some((d) => d.on && !d.done) ? clock(Math.max(0, left)) : '',
      sub: this.settled && this.phase !== 'done' ? `${Math.round(Math.hypot(start.x - p.x, start.z - p.z))} m ${this.bearing(start)}` : '',
      hp: this.hp, down: !this.alive && this.hp <= 0, card: this.overAt > 0,
      gear: told ? [['3', `Flashbang x${bang}`], ['4', `Taser x${taser}`], ['5', `Wedge x${wedge}`], ['6', 'Mirror'], ['7', `Bandage x${bandage}`], ['Z', 'Shout'], ['V', 'Kick']] : [],
      jobs: told ? jobs : [],
    });
  }

  /** Steps carry a short way, running much further. */
  private footfall(at: Spot, running: boolean, crouch: number): void {
    const carry = running ? 8 : 2.4 - 1.6 * crouch;
    for (const g of this.guards) if (g.loose && !g.alert && Math.hypot(g.x - at.x, g.z - at.z) < carry) g.hear(at, false, this.world);
  }

  /** Host: the state of things, for the partners. */
  private report(dt: number): void {
    this.sendIn -= dt;
    this.doorsIn -= dt;
    if (this.sendIn > 0) return;
    this.sendIn = 1 / CREW_RATE;
    const guards = this.guards.flatMap((g, i) => (g.active ? [g.row(i)] : []));
    const bombs = this.devices.filter((d) => d.on).map((d) => [Math.round(d.mesh.position.x * 100) / 100, Math.round(d.mesh.position.z * 100) / 100, d.done ? 1 : 0]);
    const doors = this.doorsIn <= 0 ? this.on.doors.list.map((d) => d.code & 31) : undefined;
    if (doors) this.doorsIn = 1;
    this.crew!.send({ k: 'state', at: Math.round(this.world.now), seconds: Math.round(this.seconds * 10) / 10, guards, bombs, doors });
  }

  private bearing(goal: Spot): string {
    const { physics: { position: p }, rig } = this.on;
    const a = Math.atan2(goal.x - p.x, -(goal.z - p.z)) + rig.getAimYaw();
    const turn = Math.atan2(Math.sin(a), Math.cos(a));
    return Math.abs(turn) < 0.6 ? 'ahead' : Math.abs(turn) > 2.4 ? 'behind' : turn > 0 ? 'right' : 'left';
  }

  private jobs(): Job[] {
    const { mission } = this;
    const on = this.guards.filter((g) => g.active);
    const handled = (g: Guard): boolean => g.hp <= 0 || g.cuffed;
    const all = (list: Guard[]): Job['state'] => (list.length && list.every(handled) ? 'done' : 'open');
    const jobs: Job[] = [];
    const wanted = on.find((g) => g.spec.name && !g.civilian);
    if (wanted) jobs.push({ text: `Arrest ${wanted.spec.name}, alive`, state: wanted.hp <= 0 ? 'lost' : wanted.cuffed ? 'done' : 'open' });
    const hostage = on.find((g) => g.spec.name && g.civilian);
    if (hostage) jobs.push({ text: `Get ${hostage.spec.name} out alive`, state: hostage.hp <= 0 ? 'lost' : hostage.cuffed ? 'done' : 'open' });
    if (mission.bombs) {
      const done = this.devices.filter((d) => d.done).length;
      jobs.push({ text: `Cut off the devices (${done} of ${mission.bombs})`, state: done === mission.bombs ? 'done' : 'open' });
    }
    const suspects = on.filter((g) => !g.civilian);
    jobs.push({ text: mission.kind === 'shooter' ? 'Stop the shooters' : 'Arrest or stop every suspect', state: all(suspects) });
    jobs.push({ text: 'Secure every resident', state: all(on.filter((g) => g.civilian)) });
    const loose = on.some((g) => (!g.civilian && !g.secured && handled(g)) || (g.hp <= 0 && !g.reported));
    jobs.push({ text: 'Take the weapons, report the dead', state: jobs.every((j) => j.state !== 'open') && !loose ? 'done' : 'open' });
    return jobs;
  }

  private progress(dt: number): void {
    const { hud, audio } = this.on;
    const jobs = this.jobs();
    // The last job is extra: worth points, but nobody has to search for it.
    const settled = jobs.slice(0, -1).every((j) => j.state !== 'open');
    if (settled && !this.settled && this.seconds > 2) {
      this.settled = true;
      audio.voice('toc_clear');
      hud.banner('Building is clear', 'Take the weapons and go back to where you came in', 4200);
    }
    if (this.guest) return;
    const { mission } = this;
    if (mission.seconds && this.seconds > mission.seconds && this.devices.some((d) => d.on && !d.done)) {
      const why = 'The devices went off';
      this.crew?.send({ k: 'fail', why });
      this.fail(why);
      return;
    }
    // Nobody should comb the building for one man: word comes in after a while.
    const left = this.guards.filter((g) => g.loose);
    this.quietFor = left.some((g) => g.sees) || left.length > 3 ? 0 : this.quietFor + dt;
    if (this.quietFor > 60 && left.length) {
      this.quietFor = 0;
      const g = left[Math.floor(Math.random() * left.length)];
      const line = `Movement in the ${roomAt(g.x, g.z).toLowerCase()}`;
      hud.feed(['Command:', `  ${line}`]);
    }
  }

  /** Host: the operation is over; say how it went. */
  private finish(): void {
    if (this.phase === 'done' || this.phase === 'dead') return;
    const { mission } = this;
    const hostage = this.guards.find((g) => g.spec.name && g.civilian);
    const v = judge({
      kind: mission.kind, deadly: mission.deadly,
      people: this.guards.map((g) => ({ civilian: g.civilian, name: g.spec.name, end: g.hp <= 0 ? 'dead' : g.cuffed ? 'arrested' : 'loose', secured: g.secured, reported: g.reported })),
      bombs: mission.bombs ?? 0, defused: this.devices.filter((d) => d.on && d.done).length,
      hostage: mission.kind !== 'hostage' ? 'none' : hostage!.hp > 0 && hostage!.cuffed ? 'safe' : 'lost',
      downs: this.downs, faults: this.faults,
    });
    if (this.crew) {
      this.sendIn = 0;
      this.report(0);
      this.crew.send({ k: 'over', ...v });
    }
    this.done(v);
  }

  private done(v: Verdict): void {
    if (this.phase === 'done' || this.phase === 'dead') return;
    const { career, hud, audio } = this.on;
    this.phase = 'done';
    this.overAt = performance.now();
    this.mirror = null;
    const arrests = this.guards.filter((g) => !g.civilian && g.cuffed).length;
    const best = career.missions[this.mission.id];
    const passed = v.rating > 1;
    // Under half the points it does not count as done.
    const result = passed ? finishMission(career, this.mission.id, this.seconds, Math.round((this.mission.reward * v.percent) / 100), arrests, this.kills, v.rating) : null;
    if (passed) {
      saveCareer(career);
      audio.voice('toc_secured');
    }
    const more = MISSIONS[(MISSIONS.indexOf(this.mission) + 1) % MISSIONS.length];
    const go = this.crew && !this.crew.host ? `${this.crew.hostName} can start the next mission` : `Press X for ${more.name}`;
    hud.result({ title: `${this.mission.name}: grade ${v.grade}`, career: result, notes: [
      ...v.lines.map(([why, got, most]) => (most ? `${why}: ${got} of ${most}` : `${why}: ${got}`)),
      `${v.percent} of 100 points in ${clock(this.seconds)}${best ? `, best time ${clock(Math.min(best, this.seconds))}` : ''}`,
      ...(passed ? [] : ['Too little for a pass']), `${go}, Esc for the menu`] });
  }

  private showDevices(zoneMask: number): void {
    const { now } = this.world;
    const total = this.mission.seconds ?? 1;
    // Faster as the time runs out.
    const pace = 350 + 1250 * Math.max(0, 1 - this.seconds / total);
    const beep = now > this.beepAt;
    if (beep) this.beepAt = now + pace;
    for (const d of this.devices) {
      const { x, z } = d.mesh.position;
      d.mesh.visible = d.on && (zoneMaskAt(x, z) & zoneMask) !== 0;
      if (!d.on) continue;
      d.led.emissive.setHex(d.done ? 0x1fae4a : 0xff2a1c);
      d.led.emissiveIntensity = d.done || this.beepAt - now > pace - 120 ? 4 : 0.2;
      if (beep && !d.done && this.phase === 'play') this.on.audio.beep(d.mesh.position);
    }
  }
}

const jobText: Record<Mission['kind'], (m: Mission) => string> = {
  order: () => 'Find everyone and bring order',
  warrant: (m) => `Arrest ${m.people.find((p) => p.name)?.name}, alive`,
  raid: () => 'Stop the workshop',
  bomb: (m) => `Find ${m.bombs} devices in ${clock(m.seconds ?? 0)}`,
  hostage: (m) => `Get ${m.people.find((p) => p.name)?.name} out alive`,
  shooter: () => 'Stop them, now',
};

/** Pipes, a battery and a small light that blinks. */
function device(map: KillhouseMap, led: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const { mats } = map;
  const add = (geometry: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
    const o = new THREE.Mesh(geometry, m);
    o.position.set(x, y, z);
    o.raycast = () => undefined;
    g.add(o);
    return o;
  };
  add(new THREE.BoxGeometry(0.36, 0.03, 0.26), mats.grilleDark, 0, 0.015, 0);
  const pipe = new THREE.CylinderGeometry(0.026, 0.026, 0.3, 12);
  for (const z of [-0.075, -0.015, 0.045]) add(pipe, mats.galvanized, 0, 0.056, z).rotation.z = Math.PI / 2;
  add(new THREE.BoxGeometry(0.13, 0.05, 0.06), mats.darkSteel, 0.02, 0.105, -0.015);
  add(new THREE.BoxGeometry(0.018, 0.012, 0.018), led, 0.055, 0.136, -0.015);
  return g;
}

const isVec = (v: unknown): v is Vec3 => Array.isArray(v) && v.length === 3 && v.every((n) => Number.isFinite(n));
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
