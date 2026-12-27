import * as THREE from 'three';
import type { SoundSynth } from '../audio/SoundSynth';
import type { BodycamRig } from '../camera/BodycamRig';
import type { Physics } from '../core/Physics';
import { GUNS } from '../guns/catalog';
import type { NetHud } from '../ui/NetHud';
import type { PistolAsset } from '../weapon/ProceduralPistol';
import type { Ballistics } from '../weapon/Ballistics';
import type { WeaponSystem } from '../weapon/WeaponSystem';
import type { DeployDesk } from '../world/DeployDesk';
import type { DummyModels } from '../world/Dummies';
import { zoneMaskAt, type KillhouseMap } from '../world/KillhouseMap';
import type { TargetRange } from '../world/Targets';
import { loadCareer, MatchTally, saveCareer, type Career } from './career';
import { RemotePlayer } from './RemotePlayer';
import { COMPUTER, COMPUTER_RANGE, FLAG, KILLS_TO_WIN, RESPAWN_SECONDS, TICK_RATE, type ClientMessage, type MatchPhase, type PlayerState, type ServerMessage, type Skin, type Vec3 } from './shared';

export interface SessionParts {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  rig: BodycamRig;
  physics: Physics;
  map: KillhouseMap;
  targets: TargetRange;
  ballistics: Ballistics;
  weapon: WeaponSystem;
  audio: SoundSynth;
  dummies: DummyModels;
  /** Untouched copy of the pistol, for other players' hands. */
  pistol: PistolAsset;
  desk: DeployDesk;
  hud: NetHud;
  /** Entering a match: put away a gun the career has not unlocked. */
  onMatch: () => void;
  /** The connection ended without us asking. */
  onLost: (why: string) => void;
}

/** Where rooms live: this site, unless the build names another. */
function roomUrl(code: string): string {
  const base = (import.meta.env.VITE_ROOM_SERVER as string | undefined) || window.location.origin;
  return `${base.replace(/^http/, 'ws')}/room/${code}`;
}

/** Our side of one multiplayer room. */
export class Session {
  code = '';
  phase: MatchPhase = 'training';
  alive = true;
  readonly career: Career = loadCareer();

  private socket: WebSocket | null = null;
  private id = 0;
  private ends = 0;
  /** Server clock minus ours, and the round trip it was measured with. */
  private offset = 0;
  private bestTrip = Infinity;
  private trip = 0;
  private pingTimer = 0;
  private sendIn = 0;
  private diedAt = 0;
  private killer = '';
  private readonly others = new Map<number, RemotePlayer>();
  private players: PlayerState[] = [];
  private tally: MatchTally | null = null;
  private readonly glow = glowTexture();
  private readonly tmp = new THREE.Vector3();
  private readonly tmp2 = new THREE.Vector3();

  constructor(private readonly on: SessionParts) {
    on.map.breakables.onBreak = (prop) => this.send({ t: 'break', id: prop.id });
    on.weapon.onShotFired = this.chain(on.weapon.onShotFired);
  }

  private chain(first: WeaponSystem['onShotFired']): WeaponSystem['onShotFired'] {
    return (origin, pellets) => {
      first?.(origin, pellets);
      if (this.online) this.send({ t: 'shot', o: round(origin.toArray()), d: pellets.map(round), at: this.now - 100, gun: this.on.weapon.gunId });
    };
  }

  get online(): boolean {
    return this.id !== 0;
  }

  get me(): PlayerState | undefined {
    return this.players.find((p) => p.id === this.id);
  }

  private get now(): number {
    return performance.now() + this.offset;
  }

  /** How far down after being shot, 0..1. */
  get fallen(): number {
    return this.alive ? 0 : Math.min(1, (performance.now() - this.diedAt) / 450);
  }

  /** Resolves once in the room; rejects with the reason to show. */
  join(code: string, name: string, skin: Skin): Promise<void> {
    this.leave();
    this.code = code;
    return new Promise((resolve, reject) => {
      const socket = new WebSocket(roomUrl(code));
      this.socket = socket;
      let settled = false;
      const fail = (why: string): void => {
        window.clearTimeout(patience);
        if (this.socket !== socket) return;
        this.leave();
        if (settled) this.on.onLost(why);
        else reject(new Error(why));
        settled = true;
      };
      const patience = window.setTimeout(() => fail('The room server did not answer.'), 8000);
      socket.onopen = () => this.send({ t: 'hello', name, skin, gun: this.on.weapon.gunId });
      socket.onmessage = (e) => {
        if (this.socket !== socket) return;
        const m = JSON.parse(String(e.data)) as ServerMessage;
        if (m.t === 'full') {
          fail('That room is full.');
          return;
        }
        this.receive(m);
        if (m.t === 'welcome' && !settled) {
          settled = true;
          window.clearTimeout(patience);
          resolve();
        }
      };
      socket.onclose = () => fail(settled ? 'Connection to the room lost.' : 'Multiplayer is not available at this address.');
    });
  }

  leave(): void {
    const { socket } = this;
    this.socket = null;
    socket?.close();
    window.clearInterval(this.pingTimer);
    for (const p of this.others.values()) p.dispose();
    this.others.clear();
    this.players = [];
    this.id = 0;
    this.phase = 'training';
    this.ends = 0;
    this.alive = true;
    this.bestTrip = Infinity;
    this.tally = null;
    this.on.hud.hide();
    this.on.desk.show(['OFFLINE'], 'Start multiplayer', 'from the main menu');
  }

  send(m: ClientMessage): void {
    if (this.socket?.readyState === WebSocket.OPEN) this.socket.send(JSON.stringify(m));
  }

  get nearComputer(): boolean {
    const { position: p } = this.on.physics;
    return this.phase !== 'play' && this.phase !== 'over' && Math.hypot(p.x - COMPUTER[0], p.z - COMPUTER[1]) < COMPUTER_RANGE;
  }

  private nameOf(id: number): string {
    return this.players.find((p) => p.id === id)?.name ?? 'Someone';
  }

  private receive(m: ServerMessage): void {
    const { hud, map, targets, physics, rig, weapon, ballistics, audio } = this.on;
    switch (m.t) {
      case 'welcome': {
        this.id = m.id;
        this.offset = m.now - performance.now();
        this.phase = m.phase;
        this.ends = m.ends;
        targets.resetAll();
        map.breakables.reset(physics.position);
        for (const b of m.broken) map.breakables.break(b);
        this.take(m.players, m.now);
        if (m.phase === 'play') this.startMatch();
        const ping = (): void => this.send({ t: 'ping', c: performance.now(), rtt: this.trip });
        ping();
        this.pingTimer = window.setInterval(ping, 2000);
        return;
      }
      case 'pong': {
        this.trip = performance.now() - m.c;
        // The quickest answer gives the truest clock; older ones slowly expire.
        this.bestTrip += 1;
        if (this.trip <= this.bestTrip) {
          this.bestTrip = this.trip;
          this.offset = m.now + this.trip / 2 - performance.now();
        }
        return;
      }
      case 'state':
        this.take(m.players, m.now);
        return;
      case 'join':
        hud.feed([m.name, ' joined']);
        audio.uiClick();
        return;
      case 'leave':
        hud.feed([m.name, ' left']);
        return;
      case 'spawn':
        physics.setSpawn(m.p[0], m.p[2]);
        if (m.fix) return;
        rig.reset(m.yaw, 0);
        this.alive = true;
        weapon.restock();
        hud.alive();
        return;
      case 'shot': {
        const p = this.others.get(m.id);
        if (!p) return;
        p.fired();
        const o = this.tmp.set(...m.o);
        const muzzle = p.root.visible ? p.muzzle(new THREE.Vector3()) : o.clone();
        const near = this.nearness(o);
        m.d.forEach((d, i) => ballistics.fire(o, this.tmp2.set(...d), muzzle, 0, i === 0 && p.root.visible ? p.stats.flash : -1, m.id));
        audio.shot(p.stats.loudness, GUNS[m.gun].pitch, near);
        return;
      }
      case 'hit':
        hud.hit(m.part === 'head', m.killed);
        return;
      case 'hurt': {
        const dx = m.from[0] - physics.position.x;
        const dz = m.from[2] - physics.position.z;
        // Screen angle to the shooter: 0 ahead, clockwise.
        hud.hurt(Math.atan2(dx, -dz) + rig.getAimYaw(), m.hp);
        rig.addPositionJolt(0.03 * Math.sign(Math.random() - 0.5), -0.02);
        audio.impact('rubber', 0.5);
        return;
      }
      case 'kill': {
        hud.kill(this.nameOf(m.by), this.nameOf(m.victim), GUNS[m.gun].name, m.head, m.by === this.id ? 'mine' : m.victim === this.id ? 'me' : '');
        const by = this.players.find((p) => p.id === m.by);
        if (m.by === this.id) this.tally?.kill(m.head);
        if (m.victim === this.id) {
          this.alive = false;
          this.diedAt = performance.now();
          this.killer = this.nameOf(m.by);
          this.tally?.death();
        } else if (by) this.others.get(m.victim)?.fall(by.p[0], by.p[2]);
        return;
      }
      case 'break': {
        const prop = map.breakables.props[m.id];
        if (!prop || prop.broken) return;
        const center = prop.box.getCenter(this.tmp);
        const distance = center.distanceTo(this.on.camera.position);
        map.breakables.break(m.id);
        if (prop.kind === 'lamp' || prop.kind === 'exit') audio.glassBreak(distance);
        else if (prop.kind === 'fuelDrum') audio.drumBlast(distance);
        else audio.woodBreak(distance);
        return;
      }
      case 'reset':
        targets.resetAll();
        map.breakables.reset(physics.position);
        hud.banner('Range reset', '', 1500);
        return;
      case 'phase':
        this.enter(m);
        return;
      case 'note':
        hud.banner(m.text, '', 2200);
    }
  }

  private enter(m: ServerMessage & { t: 'phase' }): void {
    const { hud, map, targets, physics, audio } = this.on;
    const from = this.phase;
    this.phase = m.phase;
    this.ends = m.ends;
    if (m.phase === 'count') audio.resetBeep();
    if (m.phase === 'play' || (m.phase === 'training' && from === 'over')) {
      targets.resetAll();
      map.breakables.reset(physics.position);
      hud.result(null);
    }
    if (m.phase === 'play') {
      this.startMatch();
      hud.banner('Fight', `First to ${KILLS_TO_WIN} kills`, 2200);
      audio.slideRack();
    }
    if (m.phase === 'training' && from === 'count') hud.banner('Deployment called off', '', 1800);
    if (m.phase !== 'over') return;
    const table = ranked(this.players);
    const place = table.findIndex((p) => p.id === this.id) + 1;
    const won = m.winner === this.id;
    const result = this.tally?.finish(this.career, won ? 1 : Math.max(2, place), table.length, new Date().toISOString()) ?? null;
    this.tally = null;
    saveCareer(this.career);
    hud.result({ title: won ? 'You win' : `${this.nameOf(m.winner ?? 0)} wins`, career: result });
  }

  private startMatch(): void {
    this.tally = new MatchTally();
    this.on.onMatch();
  }

  private take(players: PlayerState[], at: number): void {
    this.players = players;
    const seen = new Set<number>();
    for (const s of players) {
      if (s.id === this.id) continue;
      seen.add(s.id);
      let p = this.others.get(s.id);
      // Everyone starts with a default look until their first message arrives.
      if (!p) {
        p = new RemotePlayer(s, this.on.dummies[s.skin].another!(), this.on.pistol, this.glow);
        this.others.set(s.id, p);
        this.on.scene.add(p.root);
        this.on.ballistics.addSolid(p.root);
      }
      p.take(s, at);
    }
    for (const [id, p] of this.others) {
      if (seen.has(id)) continue;
      this.on.ballistics.removeSolid(p.root);
      p.dispose();
      this.others.delete(id);
    }
  }

  /** Loudness of something at a point: full beside us, faint across the building. */
  private nearness(at: THREE.Vector3): number {
    return 1 / (1 + (at.distanceTo(this.on.camera.position) / 9) ** 1.6);
  }

  /** Every frame, also while a menu is open. */
  update(dt: number, zoneMask: number, showBoard: boolean): void {
    if (!this.online) return;
    const { physics, rig, weapon, map, audio, camera, hud, desk } = this.on;
    this.sendIn -= dt;
    if (this.sendIn <= 0) {
      this.sendIn = Math.max(0, this.sendIn + 1 / TICK_RATE);
      const flags = (physics.sprinting ? FLAG.sprint : 0) | (rig.adsBlend > 0.5 ? FLAG.aim : 0) | (weapon.isReloading ? FLAG.reload : 0) | (weapon.flashlightOn && weapon.hasLight ? FLAG.light : 0);
      if (this.alive) this.send({ t: 'move', p: round(physics.position.toArray()), yaw: rig.viewYaw, pitch: rig.viewPitch, flags, gun: weapon.gunId });
    }
    const now = this.now;
    for (const p of this.others.values()) {
      const { x, z } = p.root.position;
      p.update(dt, now, camera.position, (zoneMaskAt(x, z) & zoneMask) !== 0);
      const run = (p.state.flags & FLAG.sprint) !== 0;
      if (p.stepped > (run ? 1.25 : 0.8)) {
        p.stepped = 0;
        if (p.state.alive) audio.footstep(map.getFloorSurface(x, z), run, this.nearness(p.root.position) * 0.9);
      }
    }
    const left = this.ends ? Math.max(0, (this.ends - now) / 1000) : 0;
    const me = this.me;
    const names = this.players.map((p) => p.name).join(', ');
    if (this.phase === 'count') desk.show([`ROOM ${this.code}`, names], `Deploying in ${Math.ceil(left)}`, 'X  call it off');
    else desk.show([`ROOM ${this.code}`, names], this.players.length < 2 ? 'Waiting for a second player' : `${this.players.length} players ready`, this.players.length < 2 ? `Send them the code ${this.code}` : 'X  deploy everyone');
    hud.update({
      phase: this.phase, left, code: this.code, hp: this.alive ? (me?.hp ?? 100) : 0,
      players: ranked(this.players), me: this.id, board: showBoard || this.phase === 'over',
      down: this.alive ? null : { by: this.killer, left: Math.max(0, RESPAWN_SECONDS - (performance.now() - this.diedAt) / 1000) },
      ping: Math.round(this.trip),
    });
  }
}

const ranked = (players: PlayerState[]): PlayerState[] => [...players].sort((a, b) => b.kills - a.kills || a.deaths - b.deaths);
const round = (v: number[]): Vec3 => v.map((x) => Math.round(x * 1e5) / 1e5) as Vec3;

function glowTexture(): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const c = canvas.getContext('2d')!;
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, '#fff');
  g.addColorStop(0.2, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

