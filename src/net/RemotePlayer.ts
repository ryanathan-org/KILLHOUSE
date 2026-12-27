import * as THREE from 'three';
import { buildGun, fitPistol, type GunAsset } from '../guns';
import type { GunId } from '../guns/catalog';
import type { PistolAsset } from '../weapon/ProceduralPistol';
import { ARM_GRIP_WRIST_R, clonePistol } from '../weapon/ProceduralPistol';
import type { Body, Pose } from '../world/Body';
import { FLAG, INTERP_MS, type PlayerState } from './shared';

interface Snapshot {
  at: number;
  x: number;
  z: number;
  yaw: number;
  pitch: number;
  lean: number;
}

const turnTo = (a: number, b: number, k: number): number => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

/** Someone else in the room: their body, the gun in their hands, their name. */
export class RemotePlayer {
  readonly root: THREE.Group;
  state: PlayerState;
  /** Metres walked since the last footstep. */
  stepped = 0;
  speed = 0;
  /** 0 standing, 1 down behind something. Only the campaign's guards do this. */
  crouch = 0;

  private readonly past: Snapshot[] = [];
  private readonly holder = new THREE.Group();
  private readonly guns = new Map<GunId, GunAsset>();
  private gun: GunAsset | null = null;
  private readonly label: THREE.Sprite;
  private readonly glow: THREE.Sprite;
  private stride = 0;
  private aim = 0;
  private sprint = 0;
  private reload = 0;
  private down = 0;
  private kick = 0;
  private lean = 0;
  /** Where the legs face, off the body, and the yaw the feet stand at. */
  private legYaw = 0;
  private planted = 0;
  private stepping = 1;
  private readonly footTilt = new THREE.Quaternion();
  private readonly fallAxis = new THREE.Vector3(1, 0, 0);
  private readonly velocity = new THREE.Vector3();
  private readonly tmp = new THREE.Vector3();
  private readonly look = new THREE.Vector3();
  private readonly up = new THREE.Vector3();
  private readonly quat = new THREE.Quaternion();

  constructor(state: PlayerState, private readonly body: Body, private readonly pistol: PistolAsset, glowMap: THREE.Texture) {
    this.state = state;
    this.root = body.root;
    this.root.name = `player_${state.id}`;
    for (const h of body.hits) h.userData.player = state.id;
    this.root.add(this.holder);
    this.label = nameplate(state.name);
    this.root.add(this.label);
    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, color: 0xdfeaff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.8 }));
    this.glow.raycast = this.label.raycast = () => undefined;
    this.holder.add(this.glow);
    this.carry(state.gun);
    this.root.position.set(state.p[0], 0, state.p[2]);
  }

  /** World position of the muzzle, for flashes and tracers. */
  muzzle(out: THREE.Vector3): THREE.Vector3 {
    return this.gun!.muzzle.getWorldPosition(out);
  }

  get stats(): GunAsset['stats'] {
    return this.gun!.stats;
  }

  take(state: PlayerState, at: number): void {
    const jumped = Math.hypot(state.p[0] - this.state.p[0], state.p[2] - this.state.p[2]) > 2;
    if (jumped || (state.alive && !this.state.alive)) this.past.length = 0;
    this.state = state;
    this.past.push({ at, x: state.p[0], z: state.p[2], yaw: state.yaw, pitch: state.pitch, lean: state.lean });
    if (this.past.length > 30) this.past.shift();
    if (this.gun?.id !== state.gun) this.carry(state.gun);
  }

  /** Falls away from whoever shot them. */
  fall(fromX: number, fromZ: number): void {
    const x = this.root.position.x - fromX;
    const z = this.root.position.z - fromZ;
    const yaw = -this.root.rotation.y;
    // Into the body's own frame, which turns with it.
    this.fallAxis.set(z, 0, -x).applyAxisAngle(this.up.set(0, 1, 0), yaw).normalize();
    if (!this.fallAxis.lengthSq()) this.fallAxis.set(-1, 0, 0);
  }

  fired(): void {
    this.kick = 1;
  }

  update(dt: number, serverNow: number, camera: THREE.Vector3, zoneVisible: boolean): void {
    const at = serverNow - INTERP_MS;
    while (this.past.length > 2 && this.past[1].at <= at) this.past.shift();
    const [a, b = a] = this.past;
    if (!a) return;
    const k = b.at > a.at ? THREE.MathUtils.clamp((at - a.at) / (b.at - a.at), 0, 1) : 1;
    const x = a.x + (b.x - a.x) * k;
    const z = a.z + (b.z - a.z) * k;
    const yaw = turnTo(a.yaw, b.yaw, k);
    const pitch = a.pitch + (b.pitch - a.pitch) * k;
    this.lean = a.lean + (b.lean - a.lean) * k;
    const { position } = this.root;
    const moved = Math.hypot(x - position.x, z - position.z);
    const far = moved > 2;
    this.velocity.lerp(this.tmp.set((x - position.x) / Math.max(dt, 1e-3), 0, (z - position.z) / Math.max(dt, 1e-3)), far ? 0 : 1 - Math.exp(-dt * 14));
    this.speed = this.velocity.length();
    if (!far) this.stepped += moved;
    position.set(x, 0, z);

    const { flags, alive } = this.state;
    const ease = (v: number, to: number, rate: number): number => v + (to - v) * (1 - Math.exp(-dt * rate));
    this.aim = ease(this.aim, flags & FLAG.aim ? 1 : 0, 12);
    this.sprint = ease(this.sprint, flags & FLAG.sprint ? 1 : 0, 9);
    this.reload = ease(this.reload, flags & FLAG.reload ? 1 : 0, 9);
    this.kick = ease(this.kick, 0, 18);
    this.down = alive ? 0 : Math.min(1, this.down + dt / 0.55);
    this.root.visible = zoneVisible;
    this.glow.visible = alive && (flags & FLAG.light) !== 0;
    const distance = camera.distanceTo(position);
    this.label.visible = alive && distance < 14;
    // A torch only dazzles from the front.
    const facing = Math.max(0, this.tmp.copy(camera).sub(position).setY(0).normalize().dot(this.look.set(-Math.sin(yaw), 0, -Math.cos(yaw))));
    this.glow.material.opacity = 0.12 + 0.88 * facing ** 6;
    this.glow.scale.setScalar(0.07 + 0.25 * facing ** 6);
    if (!zoneVisible) return;

    // The model faces +Z, the game's yaw 0 looks down -Z.
    this.root.quaternion.setFromAxisAngle(this.up.set(0, 1, 0), yaw + Math.PI);
    if (this.down) {
      const fallen = this.down * this.down * (Math.PI / 2 - 0.07);
      this.root.quaternion.multiply(this.quat.setFromAxisAngle(this.fallAxis, fallen));
      position.y = Math.sin(fallen) * 0.13;
    }
    this.stand(dt, yaw, pitch);
  }

  /** Legs follow the movement, the upper body and the gun follow the aim. */
  private stand(dt: number, yaw: number, pitch: number): void {
    const { body } = this;
    const { hips, turn, reach } = body.pose;
    const long = this.gun!.long;
    const { sprint, aim, reload } = this;
    // Movement in the body's own frame: +Z ahead, +X its left.
    const v = this.tmp.copy(this.velocity).applyAxisAngle(this.up.set(0, 1, 0), -(yaw + Math.PI));
    const go = Math.min(1, this.speed / 1.2);
    // Metres covered by a left and a right step.
    const cycle = 1 + 0.32 * this.speed;
    this.stride = (this.stride + (this.speed * dt) / cycle) % 1;
    // Legs turn towards where they are going; past a right angle they walk backwards.
    let heading = this.speed > 0.05 ? Math.atan2(v.x, v.z) : 0;
    const back = Math.abs(heading) > 1.9;
    if (back) heading -= Math.sign(heading) * Math.PI;
    this.legYaw += (THREE.MathUtils.clamp(heading, -1, 1) * go - this.legYaw) * (1 - Math.exp(-dt * 9));
    const travel = this.legYaw + (heading - THREE.MathUtils.clamp(heading, -1, 1));
    // Turning on the spot: the feet stay put, then step round.
    const off = turnTo(0, this.planted - yaw, 1);
    if (go > 0.3 || Math.abs(off) > 1.6) this.planted = turnTo(this.planted, yaw, 1 - Math.exp(-dt * 12));
    else if (this.stepping >= 1 && Math.abs(off) > 0.5) this.stepping = 0;
    if (this.stepping < 1) {
      this.stepping = Math.min(1, this.stepping + dt / 0.3);
      this.planted = turnTo(this.planted, yaw, 1 - Math.exp(-dt * 14));
    }
    const feet = this.legYaw + turnTo(0, this.planted - yaw, 1);
    // On the ground a foot stays where it landed while the body passes over it.
    const ground = Math.min(0.62, 0.84 / cycle);
    const half = (ground * cycle) / 2;
    const wide = Math.max(0.1, Math.min(0.15, body.joint('legL').x + 0.05)) * (1 - 0.3 * go);
    const smooth = (t: number): number => t * t * (3 - 2 * t);
    for (const [side, s] of [['L', 1], ['R', -1]] as const) {
      const foot = reach[`leg${side}`];
      const t = (this.stride + (s > 0 ? 0 : 0.5)) % 1;
      let along: number;
      let tilt: number;
      let lift = 0;
      if (t < ground) {
        // Heel down, roll over the foot, push off with the toes.
        const k = t / ground;
        along = half * (1 - 2 * k);
        tilt = k < 0.18 ? -0.32 * (1 - k / 0.18) : 0.75 * Math.max(0, (k - 0.6) / 0.4) ** 2;
      } else {
        const k = (t - ground) / (1 - ground);
        along = -half * Math.cos(Math.PI * k);
        tilt = 0.75 - 1.07 * smooth(k);
        lift = Math.sin(Math.PI * k) * (0.07 + (0.1 + 0.16 * (1 - k)) * sprint);
      }
      if (back) [along, tilt] = [-along, -0.4 * tilt];
      tilt *= go;
      lift = lift * go + (this.stepping < 1 ? 0.06 * Math.max(0, Math.sin(Math.PI * (this.stepping * 2 - (s > 0 ? 0 : 1)))) : 0);
      // Left foot ahead in a shooting stance.
      const ahead = (s > 0 ? 0.13 : -0.12) * (1 - go);
      const toe = feet + s * 0.16 * (1 - 0.7 * go) - (long && s < 0 ? 0.3 * (1 - go) : 0);
      foot.at.copy(body.joint(`foot${side}`));
      foot.at.x = Math.cos(feet) * s * wide + Math.sin(feet) * ahead + Math.sin(travel) * along * go;
      foot.at.z = -Math.sin(feet) * s * wide + Math.cos(feet) * ahead + Math.cos(travel) * along * go;
      foot.at.y += lift + 0.12 * Math.sin(Math.max(0, tilt));
      foot.bend.set(Math.sin(toe), 0, Math.cos(toe));
      foot.turn = (foot.turn ?? new THREE.Quaternion()).setFromAxisAngle(this.up.set(0, 1, 0), toe).multiply(this.footTilt.setFromAxisAngle(this.up.set(1, 0, 0), tilt));
    }
    // Highest as a leg passes under the body, and over that leg.
    const pass = (this.stride - ground / 2) * Math.PI * 2;
    const { lean } = this;
    hips.set(0.02 * Math.cos(pass) * go - lean * 0.3, -0.035 - 0.02 * go - 0.02 * sprint + 0.018 * Math.cos(pass * 2) * go - 0.05 * Math.abs(lean) - 0.42 * this.crouch, 0);
    const blade = long ? -0.5 : -0.12;
    const stoop = 0.07 + 0.16 * sprint;
    // The pelvis goes with the legs, the chest stays with the gun. Peeking bends the trunk sideways.
    const pelvis = feet * 0.55 + 0.1 * Math.sin(pass) * go;
    const bend = lean * 0.62;
    turn.hips.set(0, blade * 0.5 + pelvis, 0.02 * Math.cos(pass) * go);
    turn.spine.set(stoop * 0.5 - pitch * 0.25, blade * 0.25 - pelvis * 0.6, bend);
    turn.chest.set(stoop * 0.5 - pitch * 0.25, blade * 0.25 - pelvis * 0.4, bend);
    turn.neck.set(0, -blade * 0.4, 0);
    turn.head.set(-stoop - pitch * 0.4 + 0.1 * aim, -blade * 0.6, (long ? 0.1 * aim : 0) - bend * 0.8);
    turn.braid.set(-0.2 * go, 0, 0.05 * Math.sin(pass));
    turn.braid2.set(-0.15 * go, 0, 0.08 * Math.sin(pass - 0.6));

    // Gun: along the view, sights at the eye when aiming, across the chest at a run.
    const dir = this.look.set(0.75 * sprint, Math.sin(pitch) * (1 - sprint) - 0.55 * sprint - 0.35 * reload, Math.cos(pitch) * (1 - 0.3 * sprint)).normalize();
    const eye = this.tmp.copy(body.joint('head')).add(hips);
    eye.x -= (long ? 0.05 : 0.02) + lean * 0.7;
    eye.y += 0.07 + pitch * 0.02;
    eye.z += 0.07;
    const { holder, gun } = this;
    holder.up.set(-lean * 0.6, 1, 0).normalize();
    // Object3D.lookAt points +Z; the gun looks down -Z.
    holder.quaternion.setFromRotationMatrix(LOOK.lookAt(ORIGIN, dir, holder.up));
    const low = gun!.sightY + 0.1 * (1 - aim) + 0.1 * sprint + 0.05 * reload;
    holder.position.copy(eye).addScaledVector(dir, (long ? 0.27 : 0.43) - 0.05 * this.kick - 0.08 * sprint);
    holder.position.addScaledVector(this.up.set(0, 1, 0).applyQuaternion(holder.quaternion), -low);

    this.hand(reach.armR, ARM_GRIP_WRIST_R, 0, -0.03, 0.02, -0.75, RIGHT_FINGERS);
    const s = gun!.support;
    this.up.copy(s);
    if (reload > 0.02) this.up.lerp(gun!.magHand, reload * (0.75 + 0.25 * Math.sin(performance.now() / 160)));
    // Open hands cannot curl, so the fingers cross under the guard and up its far side.
    this.hand(reach.armL, this.up, long ? 0.05 : 0.02, long ? -0.012 : -0.02, long ? 0.06 : 0.085, 0.75, long ? CRADLE : LEFT_FINGERS);
    body.apply();
  }

  private hand(reach: Pose['reach']['armL'], at: THREE.Vector3, x: number, y: number, z: number, elbow: number, fingers: THREE.Vector3): void {
    // The gun's right is the body's -X, which the holder's rotation takes care of.
    reach.at.set(at.x - x, at.y + y, at.z + z).applyQuaternion(this.holder.quaternion).add(this.holder.position);
    reach.bend.set(elbow, -1, -0.15);
    reach.point = (reach.point ?? new THREE.Vector3()).copy(fingers).applyQuaternion(this.holder.quaternion);
  }

  private carry(id: GunId): void {
    // Kept in place but hidden, so the loading screen draws every gun once.
    if (this.gun) this.gun.root.visible = false;
    let gun = this.guns.get(id);
    if (!gun) {
      gun = id === 'g17' ? fitPistol(clonePistol(this.pistol), {}, this.pistol.environment) : buildGun(id, {}, this.pistol.environment);
      gun.root.traverse((o) => (o.raycast = () => undefined));
      this.guns.set(id, gun);
    }
    gun.root.visible = true;
    this.gun = gun;
    this.holder.add(gun.root);
    gun.root.updateMatrix();
    this.glow.position.copy(gun.flashlightLens.position).applyMatrix4(gun.root.matrix);
    this.glow.position.z -= 0.03;
  }

  dispose(): void {
    this.root.removeFromParent();
    for (const g of this.guns.values()) g.dispose();
    this.label.material.map?.dispose();
    this.label.material.dispose();
    this.glow.material.dispose();
    this.root.traverse((o) => {
      if (o instanceof THREE.SkinnedMesh) o.skeleton.dispose();
    });
    for (const h of this.body.hits) h.geometry.dispose();
  }
}

const LOOK = new THREE.Matrix4();
const ORIGIN = new THREE.Vector3();
/** Where fingers point, in the gun's frame: -Z to the muzzle, +X its right. */
const RIGHT_FINGERS = new THREE.Vector3(-0.1, -0.05, -1).normalize();
const LEFT_FINGERS = new THREE.Vector3(0.3, 0, -1).normalize();
const CRADLE = new THREE.Vector3(0.62, 0.3, -0.72).normalize();

function nameplate(name: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 48;
  const c = canvas.getContext('2d')!;
  c.font = '600 28px "Segoe UI", Arial, sans-serif';
  c.textAlign = 'center';
  c.lineWidth = 5;
  c.strokeStyle = 'rgba(0,0,0,0.75)';
  c.strokeText(name, 128, 34, 240);
  c.fillStyle = '#eef1f2';
  c.fillText(name, 128, 34, 240);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false }));
  s.scale.set(0.8, 0.15, 1);
  s.position.y = 1.98;
  return s;
}
