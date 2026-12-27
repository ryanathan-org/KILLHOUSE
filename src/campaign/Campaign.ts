import * as THREE from 'three';
import type { SoundSynth } from '../audio/SoundSynth';
import type { BodycamRig } from '../camera/BodycamRig';
import type { Physics } from '../core/Physics';
import { GUNS } from '../guns/catalog';
import { finishMission, saveCareer, type Career } from '../net/career';
import { GUN_DAMAGE, PART_SCALE, rayPlayer, type HitPart, type Vec3 } from '../net/shared';
import type { NetHud } from '../ui/NetHud';
import type { Ballistics } from '../weapon/Ballistics';
import type { PistolAsset } from '../weapon/ProceduralPistol';
import type { WeaponSystem } from '../weapon/WeaponSystem';
import type { Body } from '../world/Body';
import { EAST, roomAt } from '../world/Compound';
import { zoneMaskAt, type KillhouseMap } from '../world/KillhouseMap';
import { Guard, type World } from './Guard';
import { MISSIONS, type Mission } from './missions';
import { Nav, type Spot } from './Nav';

/** Guards wear a vest, but a rifle still goes through it. */
const GUARD_SCALE: Record<HitPart, number> = { ...PART_SCALE, torso: 1.4 };
const MY_SCALE: Record<HitPart, number> = { head: 1.6, torso: 1, legs: 0.75 };
const REACH = 1.7;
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
  pistol: PistolAsset;
}

/** Single player: one mission in the depot at a time. */
export class Campaign {
  phase: 'off' | 'play' | 'dead' | 'done' = 'off';
  mission: Mission = MISSIONS[0];
  step = 0;
  hp = 100;
  readonly nav: Nav;
  readonly guards: Guard[];

  private seconds = 0;
  private kills = 0;
  private headshots = 0;
  private hold = 0;
  private near = false;
  private diedAt = 0;
  private overAt = 0;
  private spokeAt = 0;
  private quietFor = 0;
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
      me: { x: 0, z: 0, headX: 0, headZ: 0, speed: 0, alive: true, lit: false },
      token: (g) => {
        const busy = this.guards.filter((o) => o !== g && o.alive && this.world.now - o.shootingAt < 1000);
        return busy.length < this.mission.shooters;
      },
      shoot: (g, origin, directions) => this.guardShot(g, origin, directions),
      say: (g, line) => this.say(g, line),
      alarm: (g, radius) => {
        for (const o of this.guards) if (o !== g && Math.hypot(o.x - g.x, o.z - g.z) < radius) o.rouse(g.known ?? g, this.world, 0.5 + Math.random() * 0.8);
      },
    };
    const first = weapon.onShotFired;
    weapon.onShotFired = (origin, pellets) => {
      first?.(origin, pellets);
      if (this.phase === 'play') this.myShot(origin, pellets);
    };
  }

  get active(): boolean {
    return this.phase !== 'off';
  }

  get alive(): boolean {
    return this.phase !== 'dead';
  }

  /** The end card is up and waits for a key. */
  get over(): boolean {
    return (this.phase === 'dead' || this.phase === 'done') && this.overAt > 0 && performance.now() - this.overAt > 900;
  }

  /** How far down after being shot, 0..1. */
  get fallen(): number {
    return this.phase === 'dead' ? Math.min(1, (performance.now() - this.diedAt) / 450) : 0;
  }

  get prompt(): string | null {
    const o = this.mission.objectives[this.step];
    if (this.phase !== 'play' || !this.near || o?.kind !== 'use') return null;
    return this.hold > 0 ? `${o.verb} ${Math.round((this.hold / o.seconds) * 100)}%` : `Hold: ${o.verb}`;
  }

  start(mission: Mission): void {
    const { physics, rig, map, weapon, hud } = this.on;
    this.mission = mission;
    this.phase = 'play';
    this.hp = 100;
    this.step = this.seconds = this.kills = this.headshots = this.hold = this.overAt = this.quietFor = 0;
    const [x, z, yaw] = mission.start;
    physics.setSpawn(x + EAST, z);
    rig.reset(yaw, 0);
    map.breakables.reset(physics.position);
    weapon.restock();
    this.guards.forEach((g, i) => {
      if (mission.guards[i]) g.place(mission.guards[i]);
      else g.active = false;
    });
    this.world.error = mission.error;
    mission.aid.forEach(([ax, az], i) => this.aid[i].position.set(ax + EAST, 0, az));
    this.aid.forEach((a, i) => (a.userData.out = i >= mission.aid.length));
    const uses = mission.objectives.filter((o) => o.kind === 'use');
    this.trackers.forEach((t) => (t.userData.set = false));
    this.laptop.userData.set = uses.some((o) => o.item === 'log');
    for (const o of uses) if (o.item === 'log') {
      this.laptop.position.set(o.at[0] + EAST, o.at[1], o.at[2]);
      this.laptop.rotation.y = -Math.PI / 2;
    }
    hud.hide();
    hud.banner(mission.name, mission.objectives[0].text, 4200);
  }

  /** The key on the end card: again, or on to the next one. */
  next(): void {
    const i = MISSIONS.indexOf(this.mission);
    this.start(this.phase === 'done' ? (MISSIONS[i + 1] ?? MISSIONS[0]) : this.mission);
  }

  stop(): void {
    if (!this.active) return;
    this.phase = 'off';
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
    const g = this.guards[id - FIRST_ID];
    if (!g?.alive || this.phase !== 'play') return;
    const bone = piece.parent?.name ?? '';
    const part: HitPart = /head|neck/.test(bone) ? 'head' : /leg|shin|foot/.test(bone) ? 'legs' : 'torso';
    const { physics, weapon, hud, audio } = this.on;
    const dead = g.hurt(part, GUN_DAMAGE[weapon.gunId] * GUARD_SCALE[part], { x: physics.position.x, z: physics.position.z }, this.world);
    hud.hit(part === 'head', dead);
    audio.hitMark(part === 'head');
    if (!dead) return;
    this.kills++;
    if (part === 'head') this.headshots++;
    hud.feed(['Guard down', part === 'head' ? '  headshot' : ''], 'mine');
    for (const o of this.guards) if (o.alive && Math.hypot(o.x - g.x, o.z - g.z) < 9 && this.nav.sees(o.x, 1.5, o.z, g.x, 1, g.z)) {
      o.rouse(physics.position, this.world, 0.5);
      this.say(o, 'Man down!');
    }
  }

  private myShot(origin: THREE.Vector3, pellets: number[][]): void {
    const loud = 32 * this.on.weapon.loudness;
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
      const hit = rayPlayer(origin.toArray() as Vec3, d.toArray() as Vec3, physics.position.toArray() as Vec3, 45, [Math.cos(yaw) * lean, -Math.sin(yaw) * lean]);
      if (hit && !ballistics.blocked(origin, this.tmp.copy(origin).addScaledVector(d, hit.distance))) damage += GUN_DAMAGE[spec.gun] * this.mission.damage * MY_SCALE[hit.part];
    });
    audio.shot(spec.gun, body.stats.loudness, origin, ballistics.blocked(camera.position, origin));
    if (!damage) return;
    this.hp = Math.max(0, this.hp - damage);
    this.hold = 0;
    hud.hurt(Math.atan2(g.x - physics.position.x, -(g.z - physics.position.z)) + rig.getAimYaw(), this.hp);
    rig.addPositionJolt(0.03 * Math.sign(Math.random() - 0.5), -0.02);
    audio.impact('rubber', camera.position);
    if (this.hp > 0) return;
    this.phase = 'dead';
    this.diedAt = this.overAt = performance.now();
    hud.result({ title: 'You were shot', career: null, notes: [`${GUNS[spec.gun].name}, ${Math.round(Math.hypot(g.x - physics.position.x, g.z - physics.position.z))} metres away`, `${this.kills} ${this.kills === 1 ? 'guard' : 'guards'} down in ${clock(this.seconds)}`, 'Press X to try again, Esc for the menu'] });
  }

  /** What they call out, as captions: they tell you what they are about to do. */
  private say(g: Guard, line: string): void {
    const { physics, hud } = this.on;
    const { now } = this.world;
    if (now - this.spokeAt < 1300 || Math.hypot(g.x - physics.position.x, g.z - physics.position.z) > 20) return;
    this.spokeAt = now;
    hud.feed(['Guard', `  ${line}`]);
  }

  // --- Every frame ---------------------------------------------------------

  update(dt: number, zoneMask: number, using: boolean): void {
    if (!this.active) return;
    const { physics, rig, map, audio, camera, hud, weapon, ballistics } = this.on;
    const { world } = this;
    const p = physics.position;
    world.now += dt * 1000;
    const lean = rig.leanOffsetApplied;
    world.me = {
      x: p.x, z: p.z, headX: p.x + Math.cos(rig.viewYaw) * lean, headZ: p.z - Math.sin(rig.viewYaw) * lean, speed: physics.groundSpeed,
      alive: this.phase === 'play', lit: (weapon.hasLight && weapon.flashlightOn) || map.litAt(p.x, p.z),
    };
    if (this.phase === 'play') {
      this.seconds += dt;
      if (physics.justStepped) {
        const carry = physics.sprinting ? 9 : 2.6;
        for (const g of this.guards) if (g.alive && !g.alert && Math.hypot(g.x - p.x, g.z - p.z) < carry) g.hear(p, false, world);
      }
    }
    for (const g of this.guards) {
      if (!g.active) continue;
      g.think(dt, world);
      const seen = (zoneMaskAt(g.x, g.z) & zoneMask) !== 0;
      g.draw(dt, world.now, camera.position, seen);
      const run = g.body.speed > 3.2;
      if (g.body.stepped > (run ? 1.25 : 0.8)) {
        g.body.stepped = 0;
        if (g.alive) audio.footstep(map.getFloorSurface(g.x, g.z), run, g.body.root.position, ballistics.blocked(camera.position, this.tmp.set(g.x, 1, g.z)));
      }
    }
    if (this.phase === 'play') this.progress(dt, using);
    this.show(zoneMask);
    const o = this.mission.objectives[this.step];
    const goal = this.goal();
    const left = this.guards.filter((g) => g.alive).length;
    hud.mission({
      top: o?.text ?? 'Mission complete',
      sub: !o ? clock(this.seconds) : o.kind === 'clear' ? `${left} ${left === 1 ? 'guard' : 'guards'} left` : goal ? `${roomAt(goal.x, goal.z)}, ${Math.round(Math.hypot(goal.x - p.x, goal.z - p.z))} m ${this.bearing(goal)}` : '',
      hp: this.hp, down: this.phase === 'dead', card: this.overAt > 0,
    });
  }

  private goal(): Spot | null {
    const o = this.mission.objectives[this.step];
    if (o?.kind === 'use') return { x: o.at[0] + EAST, z: o.at[2] };
    return o?.kind === 'leave' ? { x: this.mission.start[0] + EAST, z: this.mission.start[1] } : null;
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
    this.near = !!goal && Math.hypot(goal.x - p.x, goal.z - p.z) < REACH;
    let done = false;
    if (o.kind === 'use') {
      this.hold = using && this.near ? this.hold + dt : 0;
      done = this.hold >= o.seconds;
      if (done && o.item === 'tracker') {
        const t = this.trackers.find((q) => !q.userData.set)!;
        t.userData.set = true;
        t.position.set(o.at[0] + EAST, o.at[1] + 0.02, o.at[2]);
      }
    } else if (o.kind === 'leave') done = this.near;
    else {
      const left = this.guards.filter((g) => g.alive);
      done = !left.length;
      // The last few come looking, so nobody combs the building for one man.
      this.quietFor = left.some((g) => g.sees) ? 0 : this.quietFor + dt;
      if (left.length <= 3 && this.quietFor > 12) {
        this.quietFor = 0;
        for (const g of left) g.rouse(p, this.world, 0.5);
      }
    }
    for (const a of this.aid) {
      if (a.userData.out || this.hp >= 100 || Math.hypot(a.position.x - p.x, a.position.z - p.z) > 0.9) continue;
      a.userData.out = true;
      this.hp = Math.min(100, this.hp + 60);
      audio.uiClick();
      hud.feed(['First aid', '  +60 health'], 'mine');
    }
    if (!done) return;
    this.step++;
    this.hold = 0;
    this.near = false;
    audio.resetBeep();
    this.mission.guards.forEach((spec, i) => {
      const g = this.guards[i];
      if (spec.after !== this.step || g.active) return;
      g.active = true;
      g.rouse(p, this.world, 1);
    });
    const next = this.mission.objectives[this.step];
    if (next) {
      hud.banner(next.text, '', 3200);
      return;
    }
    this.phase = 'done';
    this.overAt = performance.now();
    const best = this.on.career.missions[this.mission.id];
    const result = finishMission(this.on.career, this.mission.id, this.seconds, this.mission.reward, this.kills, this.headshots);
    saveCareer(this.on.career);
    const more = MISSIONS[MISSIONS.indexOf(this.mission) + 1];
    hud.result({ title: this.mission.name, career: result, notes: [`Time ${clock(this.seconds)}${best ? `, best ${clock(Math.min(best, this.seconds))}` : ''}`, `Press X for ${more ? more.name : 'the first mission again'}, Esc for the menu`] });
  }

  private show(zoneMask: number): void {
    const seen = (o: THREE.Object3D): boolean => (zoneMaskAt(o.position.x, o.position.z) & zoneMask) !== 0;
    const o = this.mission.objectives[this.step];
    if (o?.kind === 'use') this.marker.position.set(o.at[0] + EAST, o.at[1] + 0.12, o.at[2]);
    this.marker.visible = o?.kind === 'use' && seen(this.marker);
    this.marker.scale.setScalar(0.32 + 0.06 * Math.sin(this.world.now / 260));
    this.laptop.visible = this.laptop.userData.set === true && seen(this.laptop);
    for (const t of this.trackers) t.visible = t.userData.set === true && seen(t);
    for (const a of this.aid) a.visible = !a.userData.out && seen(a);
  }
}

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
