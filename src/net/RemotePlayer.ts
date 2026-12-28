import * as THREE from 'three';
import { buildGun, fitPistol, type GunAsset } from '../guns';
import { GUNS, type GunId } from '../guns/catalog';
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
  /** Nothing to shoot at: the gun hangs low, the body stands easy. */
  calm = false;
  /** Nothing in the hands: they hang at the sides. */
  unarmed = false;
  /** Where the head looks, off the body. */
  glance = 0;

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
  private ease = 0;
  private look2 = 0;
  /** Fades after a bullet lands; the push is in the body's own frame. */
  private stagger = 0;
  private readonly push = new THREE.Vector3();
  private clock = 0;
  private reloadFor = 0;
  /** Dying: how far the body turns so that it lands on its back or front, and where the gun lets go. */
  private spin = 0;
  private face = -1;
  private readonly dropAt = new THREE.Vector3();
  private readonly dropTurn = new THREE.Quaternion();
  private dropFor = -1;
  private readonly butt = new THREE.Vector3();
  private readonly spare = new THREE.Vector3();
  private kick = 0;
  /** Hands in the air, and hands cuffed behind the back, 0..1. */
  private raised = 0;
  private cuffs = 0;
  private lean = 0;
  /** Where the legs face, off the body, and the yaw the feet stand at. */
  private legYaw = 0;
  private planted = 0;
  private stepping = 1;
  private readonly footTilt = new THREE.Quaternion();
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
    if (state.alive && this.state.alive && state.hp < this.state.hp) this.hurt(this.root.position.x - Math.sin(state.yaw), this.root.position.z - Math.cos(state.yaw));
    if (state.alive) this.spin = 0;
    this.state = state;
    this.past.push({ at, x: state.p[0], z: state.p[2], yaw: state.yaw, pitch: state.pitch, lean: state.lean });
    if (this.past.length > 30) this.past.shift();
    if (this.gun?.id !== state.gun) this.carry(state.gun);
  }

  /** Knocked away from a hit; they stumble and catch themselves. */
  hurt(fromX: number, fromZ: number): void {
    this.stagger = 1;
    this.push.set(this.root.position.x - fromX, 0, this.root.position.z - fromZ).normalize().applyAxisAngle(this.up.set(0, 1, 0), -(this.state.yaw + Math.PI));
  }

  /** Falls away from whoever shot them, turning so that they land on their front or back. */
  fall(fromX: number, fromZ: number): void {
    this.hurt(fromX, fromZ);
    const side = Math.atan2(this.push.x, this.push.z);
    this.face = Math.abs(side) < Math.PI / 2 ? 1 : -1;
    this.spin = this.face > 0 ? side : turnTo(0, side - Math.PI, 1);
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
    this.raised = ease(this.raised, flags & FLAG.hands ? 1 : 0, 7);
    this.cuffs = ease(this.cuffs, flags & FLAG.cuffed ? 1 : 0, 6);
    this.down = alive ? 0 : Math.min(1, this.down + dt / 0.85);
    this.ease = ease(this.ease, this.calm && alive ? 1 : 0, this.calm ? 3 : 9);
    this.look2 = ease(this.look2, this.glance, 3.5);
    this.stagger = ease(this.stagger, 0, 4.5);
    this.clock += dt;
    this.reloadFor = flags & FLAG.reload ? this.reloadFor + dt : 0;
    this.root.visible = zoneVisible;
    this.holder.visible = !this.unarmed;
    this.glow.visible = alive && (flags & FLAG.light) !== 0;
    const distance = camera.distanceTo(position);
    this.label.visible = alive && distance < 14;
    // A torch only dazzles from the front.
    const facing = Math.max(0, this.tmp.copy(camera).sub(position).setY(0).normalize().dot(this.look.set(-Math.sin(yaw), 0, -Math.cos(yaw))));
    this.glow.material.opacity = 0.12 + 0.88 * facing ** 6;
    this.glow.scale.setScalar(0.07 + 0.25 * facing ** 6);
    if (!zoneVisible) return;

    // The model faces +Z, the game's yaw 0 looks down -Z.
    // Knees first, then over.
    const over = THREE.MathUtils.smoothstep(this.down, 0.12, 1) ** 1.6;
    this.root.quaternion.setFromAxisAngle(this.up.set(0, 1, 0), yaw + Math.PI + this.spin * Math.min(1, over * 1.6));
    if (this.down) {
      const fallen = over * (Math.PI / 2 - 0.05);
      this.root.quaternion.multiply(this.quat.setFromAxisAngle(this.up.set(this.face, 0, 0), fallen));
      position.y = Math.sin(fallen) * 0.13;
    }
    this.stand(dt, yaw, pitch);
  }

  /** Legs follow the movement, the upper body and the gun follow the aim. */
  private stand(dt: number, yaw: number, pitch: number): void {
    const { body } = this;
    const { hips, turn, reach } = body.pose;
    const long = this.gun!.long;
    const { sprint, aim, reload, down, stagger, push } = this;
    const rest = this.ease;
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
      const ahead = (s > 0 ? 0.13 : -0.12) * (1 - go) * (1 - 0.7 * rest);
      const toe = feet + s * 0.16 * (1 - 0.7 * go) - (long && s < 0 ? 0.3 * (1 - go) * (1 - 0.6 * rest) : 0);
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
    const breath = Math.sin(this.clock * 1.7 + this.state.id) * (1 - sprint);
    // Dying knees give way, and stay a little bent.
    const buckle = down ? 0.34 * Math.sin(Math.PI * Math.min(1, down * 1.25)) + 0.05 * down : 0;
    hips.set(
      0.02 * Math.cos(pass) * go - lean * 0.3 + push.x * 0.07 * stagger,
      -0.035 + 0.02 * rest - 0.02 * go - 0.02 * sprint + 0.018 * Math.cos(pass * 2) * go - 0.05 * Math.abs(lean) - 0.42 * this.crouch - 0.05 * stagger - buckle,
      push.z * 0.07 * stagger,
    );
    const blade = (long ? -0.5 : -0.12) * (1 - 0.6 * rest);
    const stoop = 0.07 - 0.05 * rest + 0.16 * sprint + 0.012 * breath;
    // Cheek down on the stock when aiming a long gun.
    const cheek = long ? aim * (1 - sprint) * (1 - reload) * (1 - rest) : 0;
    // The pelvis goes with the legs, the chest stays with the gun. Peeking bends the trunk sideways.
    const pelvis = feet * 0.55 + 0.1 * Math.sin(pass) * go;
    const bend = lean * 0.62 - push.x * 0.3 * stagger;
    const jerk = push.z * 0.35 * stagger;
    turn.hips.set(0, blade * 0.5 + pelvis, 0.02 * Math.cos(pass) * go);
    turn.spine.set(stoop * 0.5 - pitch * 0.25 + 0.05 * cheek + jerk * 0.5, blade * 0.25 - pelvis * 0.6, bend);
    turn.chest.set(stoop * 0.5 - pitch * 0.25 + 0.05 * cheek + jerk * 0.5, blade * 0.25 - pelvis * 0.4 + push.x * 0.25 * stagger, bend);
    const see = this.look2 * (1 - down);
    turn.neck.set(0.2 * cheek - jerk * 0.5 + 0.35 * down, -blade * 0.4 + see * 0.4, 0.1 * cheek);
    turn.head.set(-stoop - pitch * 0.4 - 0.12 * cheek + (long ? 0 : 0.1 * aim) - 0.25 * down, -blade * 0.6 + see * 0.6 + 0.6 * down * (this.state.id % 2 ? 1 : -1), 0.16 * cheek - bend * 0.8);
    turn.braid.set(-0.2 * go, 0, 0.05 * Math.sin(pass));
    turn.braid2.set(-0.15 * go, 0, 0.08 * Math.sin(pass - 0.6));
    body.bend();

    // Gun: along the view when it matters, muzzle to the ground at ease, across the chest at a run.
    const { holder, gun } = this;
    const dir = this.look.set(0, Math.sin(pitch), Math.cos(pitch));
    dir.lerp(this.tmp.set(long ? 0.5 : 0.12, -0.8, 0.62), rest * (1 - sprint));
    dir.lerp(this.tmp.set(0.75, -0.55, 0.6), sprint);
    dir.lerp(this.tmp.set(0.18, long ? 0.12 : 0.3, 1), reload * 0.8);
    dir.y += 0.012 * breath - 0.3 * stagger;
    dir.x += 0.25 * push.x * stagger;
    dir.normalize();
    holder.up.set(-lean * 0.6 - (long ? 0.35 : 0.2) * reload, 1, 0).normalize();
    // Object3D.lookAt points +Z; the gun looks down -Z.
    holder.quaternion.setFromRotationMatrix(LOOK.lookAt(ORIGIN, dir, holder.up));
    if (long) {
      // The stock sits in the pocket of the shoulder, wherever the body has put that.
      const pocket = body.posed('armR', this.tmp).add(this.up.set(0.075, 0.035 + 0.03 * cheek - 0.07 * rest - 0.05 * reload - 0.05 * sprint, 0.1).applyQuaternion(body.facing('chest')));
      pocket.addScaledVector(dir, -0.035 * this.kick);
      holder.position.copy(this.up.copy(this.butt).negate().applyQuaternion(holder.quaternion)).add(pocket);
    } else {
      const eye = body.posed('head', this.tmp);
      eye.x -= 0.02 + lean * 0.35;
      eye.y += 0.07 - gun!.sightY - 0.1 * (1 - aim) - 0.24 * rest - 0.1 * sprint - 0.08 * reload;
      eye.z += 0.07;
      holder.position.copy(eye).addScaledVector(dir, 0.43 - 0.05 * this.kick - 0.08 * sprint - 0.12 * rest - 0.1 * reload);
    }

    this.hand(reach.armR, ARM_GRIP_WRIST_R, 0, -0.03, 0.02, -0.55, RIGHT_FINGERS);
    // Open hands cannot curl, so the fingers cross under the guard and up its far side.
    this.hand(reach.armL, gun!.support, long ? 0.05 : 0.02, long ? -0.012 : -0.02, long ? 0.06 : 0.085, 0.45, long ? CRADLE : LEFT_FINGERS);
    this.refill(reload);
    if (this.unarmed) for (const [arm, s] of [[reach.armL, 1], [reach.armR, -1]] as const) {
      const swing = Math.sin(pass) * s * go * (0.1 + 0.12 * sprint);
      arm.at.copy(body.posed('hips', this.tmp)).add(this.up.set(s * 0.25, -0.02 + Math.abs(swing) * 0.4 + 0.2 * sprint, 0.05 + swing + 0.12 * sprint));
      arm.bend.set(s * 0.4, 0, -1);
      arm.point!.set(-s * 0.05, -1 + sprint, 0.15 + sprint).normalize();
    }
    if (down || this.state.flags & (FLAG.hands | FLAG.cuffed)) this.letGo(dt, yaw);
    else this.dropFor = -1;
    if (this.raised > 0.01 || this.cuffs > 0.01) this.surrender();
    body.reachOut();
  }

  /** The support hand's trip to the belt and back while reloading. */
  private refill(reload: number): void {
    const gun = this.gun!;
    const { reloadStyle } = GUNS[gun.id];
    const one = reloadStyle === 'shell';
    const u = one ? (this.reloadFor / 0.62) % 1 : Math.min(1, this.reloadFor / Math.max(1, gun.stats.reload));
    // Off the gun, down to the belt, up with the new one, then home.
    const smooth = THREE.MathUtils.smoothstep;
    const off = one ? 1 : smooth(u, 0.05, 0.22) * (1 - smooth(u, 0.8, 0.95));
    const belt = one ? 0.5 + 0.5 * Math.cos(u * Math.PI * 2) : smooth(u, 0.28, 0.48) * (1 - smooth(u, 0.52, 0.74));
    if (reloadStyle === 'mag' || reloadStyle === 'swap') gun.magazine.visible = !reload || u < 0.3 || u > 0.7;
    if (reload < 0.02) return;
    const { armL } = this.body.pose.reach;
    const well = this.spare.copy(gun.magHand).applyQuaternion(this.holder.quaternion).add(this.holder.position);
    this.body.posed('hips', this.tmp).add(this.up.set(0.13, 0.12, 0.17));
    well.lerp(this.tmp, belt);
    armL.at.lerp(well, off * Math.min(1, reload * 1.5));
    armL.point!.lerp(this.up.set(-0.35, 0.2 - 1.1 * belt, 0.6), off).normalize();
  }

  /** Empty hands: up beside the head, or together at the small of the back. */
  private surrender(): void {
    const { reach } = this.body.pose;
    const limp = 1 - THREE.MathUtils.smoothstep(this.down, 0.05, 0.5);
    for (const [arm, s] of [[reach.armL, 1], [reach.armR, -1]] as const) {
      const up = this.raised * limp;
      arm.at.lerp(this.body.posed('head', this.tmp).add(this.up.set(s * 0.27, 0.07, 0.08)), up);
      arm.bend.lerp(this.tmp.set(s, -0.5, 0.1), up);
      arm.point!.lerp(this.tmp.set(s * 0.08, 1, 0.05), up).normalize();
      const back = this.cuffs * limp;
      arm.at.lerp(this.body.posed('hips', this.tmp).add(this.up.set(s * 0.045, 0.03, -0.18)), back);
      arm.bend.lerp(this.tmp.set(s * 0.8, 0.1, -1), back);
      arm.point!.lerp(this.tmp.set(-s * 0.25, -1, 0), back).normalize();
    }
  }

  /** Dead hands: the gun drops to the floor beside them and the arms go where they fall. */
  private letGo(dt: number, yaw: number): void {
    const { holder, root } = this;
    if (this.dropFor < 0) {
      this.dropFor = 0;
      root.updateMatrixWorld();
      this.dropAt.copy(holder.position).applyMatrix4(root.matrixWorld);
      this.dropTurn.setFromAxisAngle(this.up.set(0, 1, 0), yaw + this.state.id).multiply(this.quat.setFromAxisAngle(this.up.set(0, 0, 1), Math.PI / 2));
    }
    this.dropFor += dt;
    const t = Math.max(0, this.dropFor - 0.12);
    const y = Math.max(0.05, this.dropAt.y - 4.9 * t * t);
    const back = this.quat.copy(root.quaternion).invert();
    holder.position.set(this.dropAt.x, y, this.dropAt.z).sub(root.position).applyQuaternion(back);
    holder.quaternion.slerp(back.multiply(this.dropTurn), Math.min(1, t * 3));
    const limp = THREE.MathUtils.smoothstep(this.down, 0.1, 0.7);
    const { armL, armR } = this.body.pose.reach;
    for (const [arm, x, up] of [[armL, 0.5, 1.25], [armR, -0.42, 0.98]] as const) {
      arm.at.lerp(this.tmp.set(x, up, 0.03), limp);
      arm.bend.lerp(this.tmp.set(Math.sign(x), -0.4, 0), limp);
      arm.point!.lerp(this.tmp.set(Math.sign(x) * 0.7, up > 1.1 ? 0.6 : -0.7, 0.1), limp).normalize();
    }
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
    if (gun.long) this.butt.copy(buttOf(gun));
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

const butts = new Map<GunId, THREE.Vector3>();
/** Middle of the butt plate, in metres in the frame of whatever holds the gun. */
function buttOf(gun: GunAsset): THREE.Vector3 {
  let butt = butts.get(gun.id);
  if (butt) return butt;
  gun.root.updateWorldMatrix(true, true);
  const home = gun.root.parent!.matrixWorld.clone().invert();
  const p = new THREE.Vector3();
  const each = (see: () => void): void => gun.root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const at = o.geometry.getAttribute('position') as THREE.BufferAttribute;
    const m = home.clone().multiply(o.matrixWorld);
    for (let i = 0; i < at.count; i += 3) {
      p.fromBufferAttribute(at, i).applyMatrix4(m);
      see();
    }
  });
  let end = -Infinity;
  each(() => (end = Math.max(end, p.z)));
  let sum = 0;
  let count = 0;
  each(() => {
    if (p.z < end - 0.02) return;
    sum += p.y;
    count++;
  });
  butt = new THREE.Vector3(0, sum / count, end);
  butts.set(gun.id, butt);
  return butt;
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
