import * as THREE from 'three';
import type { Physics } from '../core/Physics';
import type { SoundSynth } from '../audio/SoundSynth';
import { createBrassCasingTextures, createShotgunCasingTextures } from './FxTextures';

// ===========================================================================
// Spent cartridges as small rigid bodies, one instanced mesh per case shape:
// 9x19, 7.62x39, 5.56x45, .30-06 and 12 gauge. Impulse-based contacts against
// the range floor with friction, restitution and angular response, wall
// reflection through the player collider set, rolling decay and a sleep state
// that lays the case flat on its side. Fixed 1/240 s sub-steps keep the
// contacts stable at any frame rate.
// ===========================================================================

const SHELL_COUNT = 28;
const GRAVITY = 9.81;
const AIR_DRAG = 0.24;
const RESTITUTION = 0.42;
const LOW_SPEED_RESTITUTION = 0.16;
const FRICTION = 0.36;
const ROLL_DRAG = 0.55;
const WALL_RESTITUTION = 0.34;
const CEILING_Y = 3.05;
const CASE_LIFE = 7.0;
const SUB_STEP = 1 / 240;

export type CasingKind = '9mm' | '762' | '556' | '3006' | '12g';

const KIND_ORDER: readonly CasingKind[] = ['9mm', '762', '556', '3006', '12g'];
const KIND_INDEX: Record<CasingKind, number> = { '9mm': 0, '762': 1, '556': 2, '3006': 3, '12g': 4 };

/** Rim radius and half length in metres, from cartridge drawings. */
const SHELL_SHAPES: Record<CasingKind, { radius: number; halfLen: number }> = {
  '9mm': { radius: 0.00498, halfLen: 0.009575 }, // 9x19: 19.15 mm long, 9.96 mm rim
  '762': { radius: 0.005675, halfLen: 0.01935 }, // 7.62x39: 38.7 mm long, 11.35 mm rim
  '556': { radius: 0.0048, halfLen: 0.02235 }, // 5.56x45: 44.7 mm long, 9.6 mm rim
  '3006': { radius: 0.006, halfLen: 0.03165 }, // .30-06: 63.3 mm long, 12 mm rim
  '12g': { radius: 0.011, halfLen: 0.035 }, // 12 gauge: 70 mm long, 22 mm hull
};

function lathe(points: ReadonlyArray<readonly [number, number]>): THREE.LatheGeometry {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 12);
}

interface Casing {
  kind: number;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  spin: THREE.Vector3;
  quat: THREE.Quaternion;
  radius: number;
  halfLen: number;
  invIAxis: number;
  invIPerp: number;
  life: number;
  resting: boolean;
  quietTime: number;
  soundCooldown: number;
  restYaw: number;
  bounces: number;
}

const _n = new THREE.Vector3(0, 1, 0);
const _r = new THREE.Vector3();
const _u = new THREE.Vector3();
const _t = new THREE.Vector3();
const _tmp = new THREE.Vector3();
const _tmp2 = new THREE.Vector3();
const _domega = new THREE.Vector3();
const _qInv = new THREE.Quaternion();
const _qDelta = new THREE.Quaternion();
const _omegaQ = new THREE.Quaternion();
const _flatEuler = new THREE.Euler();
const _matrix = new THREE.Matrix4();
const _unitScale = new THREE.Vector3(1, 1, 1);

/** World-space angular impulse response: v += invInertiaWorld(torque) with q. */
function applyInvInertia(q: THREE.Quaternion, torque: THREE.Vector3, invIAxis: number, invIPerp: number, out: THREE.Vector3): THREE.Vector3 {
  _qInv.copy(q).invert();
  out.copy(torque).applyQuaternion(_qInv);
  out.x *= invIPerp;
  out.y *= invIAxis;
  out.z *= invIPerp;
  return out.applyQuaternion(q);
}

/**
 * Effective inverse mass at a contact point for a unit direction: k = 1/m +
 * ((I^-1 (r x d)) x r) . d. With m = 1 the linear term is 1.
 */
function contactInvMass(q: THREE.Quaternion, r: THREE.Vector3, d: THREE.Vector3, invIAxis: number, invIPerp: number): number {
  _tmp.crossVectors(r, d);
  applyInvInertia(q, _tmp, invIAxis, invIPerp, _tmp2);
  _tmp.crossVectors(_tmp2, r);
  return 1 + _tmp.dot(d);
}

export class CasingField {
  private readonly casings: Casing[] = [];
  private readonly kindMeshes: THREE.InstancedMesh[][];
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly textures: THREE.Texture[] = [];
  private readonly physics: Physics;
  private readonly audio: SoundSynth;
  private readonly counts = new Int32Array(KIND_ORDER.length);
  private next = 0;

  constructor(scene: THREE.Scene, environment: THREE.Texture | null, physics: Physics, audio: SoundSynth) {
    this.physics = physics;
    this.audio = audio;
    this.kindMeshes = KIND_ORDER.map((): THREE.InstancedMesh[] => []);

    const brassTextures = createBrassCasingTextures();
    const shotTextures = createShotgunCasingTextures();
    this.textures.push(
      brassTextures.map,
      brassTextures.roughnessMap,
      shotTextures.hullMap,
      shotTextures.baseMap,
      shotTextures.baseRoughnessMap,
    );

    const brass = new THREE.MeshStandardMaterial({
      map: brassTextures.map,
      roughnessMap: brassTextures.roughnessMap,
      // Below white, or the muzzle flash turns every case into a glowing ember.
      color: 0x8c8c8c,
      roughness: 1.0,
      metalness: 1.0,
      envMap: environment,
      envMapIntensity: 1.2,
      side: THREE.DoubleSide,
    });
    const hull = new THREE.MeshStandardMaterial({
      map: shotTextures.hullMap,
      color: 0xb4b4b4,
      roughness: 0.52,
      metalness: 0.02,
      envMap: environment,
      envMapIntensity: 0.65,
      side: THREE.DoubleSide,
    });
    const base = new THREE.MeshStandardMaterial({
      map: shotTextures.baseMap,
      roughnessMap: shotTextures.baseRoughnessMap,
      color: 0x8c8c8c,
      roughness: 1.0,
      metalness: 1.0,
      envMap: environment,
      envMapIntensity: 1.2,
      side: THREE.DoubleSide,
    });
    this.materials.push(brass, hull, base);

    const addMesh = (kind: CasingKind, geometry: THREE.BufferGeometry, material: THREE.Material): void => {
      const mesh = new THREE.InstancedMesh(geometry, material, SHELL_COUNT);
      // World-space instances near the lens: never cull on a stale bounding sphere.
      mesh.frustumCulled = false;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.count = 0;
      mesh.visible = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      scene.add(mesh);
      this.kindMeshes[KIND_INDEX[kind]].push(mesh);
      this.geometries.push(geometry);
    };

    // Profiles run base -> mouth; LatheGeometry maps v 0 -> 1 along them.
    const h9 = SHELL_SHAPES['9mm'].halfLen;
    addMesh('9mm', lathe([
      [0, -h9],
      [0.00498, -h9],
      [0.00498, -h9 + 0.0012],
      [0.0042, -h9 + 0.0016],
      [0.0042, -h9 + 0.0026],
      [0.00472, -h9 + 0.0031],
      [0.00478, h9 - 0.0012],
      [0.00445, h9],
      [0, h9],
    ]), brass);

    const h762 = SHELL_SHAPES['762'].halfLen;
    addMesh('762', lathe([
      [0, -h762],
      [0.005675, -h762],
      [0.005675, -h762 + 0.0015],
      [0.0048, -h762 + 0.0019],
      [0.0048, -h762 + 0.0028],
      [0.00545, -h762 + 0.0033],
      [0.00555, 0.0064],
      [0.00435, 0.0118],
      [0.0043, 0.0180],
      [0.00395, h762],
      [0, h762],
    ]), brass);

    const h556 = SHELL_SHAPES['556'].halfLen;
    addMesh('556', lathe([
      [0, -h556],
      [0.0048, -h556],
      [0.0048, -h556 + 0.0012],
      [0.004, -h556 + 0.0016],
      [0.004, -h556 + 0.0024],
      [0.00455, -h556 + 0.003],
      [0.00475, 0.0078],
      [0.00335, 0.0132],
      [0.00325, 0.0214],
      [0.003, h556],
      [0, h556],
    ]), brass);

    const h3006 = SHELL_SHAPES['3006'].halfLen;
    addMesh('3006', lathe([
      [0, -h3006],
      [0.006, -h3006],
      [0.006, -h3006 + 0.0015],
      [0.0051, -h3006 + 0.0019],
      [0.0051, -h3006 + 0.0029],
      [0.00565, -h3006 + 0.0035],
      [0.00585, 0.017],
      [0.00455, 0.0238],
      [0.00445, 0.0304],
      [0.00415, h3006],
      [0, h3006],
    ]), brass);

    const h12 = SHELL_SHAPES['12g'].halfLen;
    addMesh('12g', lathe([
      [0, -h12],
      [0.011, -h12],
      [0.011, -h12 + 0.0018],
      [0.0098, -h12 + 0.0024],
      [0.0098, -h12 + 0.0034],
      [0.0108, -h12 + 0.004],
      [0.0108, -h12 + 0.0185],
      [0, -h12 + 0.0185],
    ]), base);
    addMesh('12g', lathe([
      [0, -h12 + 0.018],
      [0.0106, -h12 + 0.018],
      [0.0106, h12 - 0.003],
      [0.0102, h12 - 0.0012],
      [0.0095, h12],
      [0, h12],
    ]), hull);

    // Contact rings on the two rim circles: 6 points per rim is enough for a
    // cylinder that pivots on its rims and rolls on its side.
    for (let i = 0; i < SHELL_COUNT; i++) {
      this.casings.push({
        kind: 0,
        position: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        spin: new THREE.Vector3(),
        quat: new THREE.Quaternion(),
        radius: 0,
        halfLen: 0,
        invIAxis: 0,
        invIPerp: 0,
        life: 0,
        resting: false,
        quietTime: 0,
        soundCooldown: 0,
        restYaw: 0,
        bounces: 0,
      });
    }
  }

  /** Eject a spent casing from the ejection port with realistic spin. */
  eject(
    position: THREE.Vector3,
    rightDir: THREE.Vector3,
    forwardDir: THREE.Vector3,
    power = 1,
    kind: CasingKind = '9mm',
    inherited?: THREE.Vector3,
  ): void {
    const c = this.casings[this.next];
    this.next = (this.next + 1) % this.casings.length;

    const shape = SHELL_SHAPES[kind];
    c.kind = KIND_INDEX[kind];
    c.radius = shape.radius;
    c.halfLen = shape.halfLen;
    const iAxis = 0.5 * shape.radius * shape.radius;
    const iPerp = (3 * shape.radius * shape.radius + (2 * shape.halfLen) * (2 * shape.halfLen)) / 12;
    c.invIAxis = 1 / iAxis;
    c.invIPerp = 1 / iPerp;

    c.position.copy(position);
    c.quat.setFromEuler(_flatEuler.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI));

    // Ejection port throws brass up, right and slightly back.
    c.velocity
      .copy(rightDir)
      .multiplyScalar((1.55 + Math.random() * 0.75) * power)
      .addScaledVector(_n, (1.05 + Math.random() * 0.65) * power)
      .addScaledVector(forwardDir, -0.22 - Math.random() * 0.42);
    // Keep the shot-relative toss when the shooter is moving.
    if (inherited) c.velocity.add(inherited);
    // Tumbling around an axis mostly perpendicular to the flight path.
    const tumble = 26 + Math.random() * 34;
    c.spin
      .copy(forwardDir)
      .multiplyScalar((Math.random() - 0.55) * tumble)
      .addScaledVector(rightDir, (Math.random() - 0.5) * tumble * 0.7)
      .addScaledVector(_n, (Math.random() - 0.5) * tumble * 0.5);

    c.life = CASE_LIFE;
    c.resting = false;
    c.quietTime = 0;
    c.soundCooldown = 0;
    c.restYaw = Math.random() * Math.PI * 2;
    c.bounces = 0;
  }

  update(dt: number): void {
    const frameDt = Math.min(Math.max(dt, 0.0001), 0.05);
    this.counts.fill(0);
    for (let i = 0; i < this.casings.length; i++) {
      const c = this.casings[i];
      if (c.life <= 0) continue;
      c.life -= frameDt;
      if (c.life <= 0) continue;
      c.soundCooldown = Math.max(0, c.soundCooldown - frameDt);
      if (!c.resting) {
        let remaining = frameDt;
        while (remaining > 1e-6) {
          const step = Math.min(remaining, SUB_STEP);
          remaining -= step;
          this.subStep(c, step);
          if (c.resting) break;
        }
      }
      const instance = this.counts[c.kind]++;
      _matrix.compose(c.position, c.quat, _unitScale);
      const meshes = this.kindMeshes[c.kind];
      for (let m = 0; m < meshes.length; m++) meshes[m].setMatrixAt(instance, _matrix);
    }
    for (let k = 0; k < this.kindMeshes.length; k++) {
      const active = this.counts[k];
      const meshes = this.kindMeshes[k];
      for (let m = 0; m < meshes.length; m++) {
        const mesh = meshes[m];
        if (mesh.count !== active) mesh.count = active;
        mesh.visible = active > 0;
        if (active > 0) mesh.instanceMatrix.needsUpdate = true;
      }
    }
  }

  private subStep(c: Casing, dt: number): void {
    const pos = c.position;
    const prevX = pos.x;
    const prevZ = pos.z;

    // Semi-implicit Euler: gravity + light air drag.
    c.velocity.y -= GRAVITY * dt;
    c.velocity.multiplyScalar(Math.exp(-AIR_DRAG * dt));
    c.spin.multiplyScalar(Math.exp(-0.08 * dt));
    pos.addScaledVector(c.velocity, dt);

    // Quaternion integration: q' = q + 0.5 * dt * (omega, 0) * q.
    _omegaQ.set(c.spin.x, c.spin.y, c.spin.z, 0);
    _qDelta.copy(_omegaQ).multiply(c.quat);
    c.quat.x += 0.5 * dt * _qDelta.x;
    c.quat.y += 0.5 * dt * _qDelta.y;
    c.quat.z += 0.5 * dt * _qDelta.z;
    c.quat.w += 0.5 * dt * _qDelta.w;
    c.quat.normalize();

    // Floor contacts on both rim circles.
    let maxPen = 0;
    let touching = false;
    let strongestImpact = 0;
    for (let ring = -1; ring <= 1; ring += 2) {
      const ly = ring * c.halfLen;
      for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2 + (ring > 0 ? Math.PI / 6 : 0);
        _r.set(Math.cos(ang) * c.radius, ly, Math.sin(ang) * c.radius).applyQuaternion(c.quat);
        const py = pos.y + _r.y;
        if (py >= 0) continue;
        const pen = -py;
        if (pen > maxPen) maxPen = pen;
        touching = true;
        // Velocity of the material point: u = v + omega x r.
        _u.copy(c.spin).cross(_r).add(c.velocity);
        if (_u.y >= 0) continue;
        const impact = -_u.y;
        if (impact > strongestImpact) strongestImpact = impact;
        // Restitution fades out for low-speed contacts so the case settles.
        const e = impact > 0.55 ? RESTITUTION : impact > 0.22 ? LOW_SPEED_RESTITUTION : 0;
        const kn = contactInvMass(c.quat, _r, _n, c.invIAxis, c.invIPerp);
        const jn = (-(1 + e) * _u.y) / kn;
        if (jn <= 0) continue;
        c.velocity.y += jn;
        _tmp.crossVectors(_r, _n).multiplyScalar(jn);
        applyInvInertia(c.quat, _tmp, c.invIAxis, c.invIPerp, _domega);
        c.spin.add(_domega);

        // Coulomb friction in the contact plane.
        _u.copy(c.spin).cross(_r).add(c.velocity);
        const tx = _u.x;
        const tz = _u.z;
        const slip = Math.hypot(tx, tz);
        if (slip > 1e-4) {
          _t.set(tx / slip, 0, tz / slip);
          const kt = contactInvMass(c.quat, _r, _t, c.invIAxis, c.invIPerp);
          let jt = -slip / kt;
          const maxF = FRICTION * jn;
          if (jt < -maxF) jt = -maxF;
          c.velocity.addScaledVector(_t, jt);
          _tmp.crossVectors(_r, _t).multiplyScalar(jt);
          applyInvInertia(c.quat, _tmp, c.invIAxis, c.invIPerp, _domega);
          c.spin.add(_domega);
        }
      }
    }

    if (maxPen > 0) {
      pos.y += maxPen;
      // Rolling / skidding resistance while in contact.
      const damp = Math.exp(-ROLL_DRAG * dt);
      c.velocity.x *= damp;
      c.velocity.z *= damp;
      c.spin.multiplyScalar(Math.exp(-0.9 * dt));
    }

    if (touching && strongestImpact > 0.32 && c.soundCooldown <= 0) {
      const volume = Math.min(0.17, 0.045 + strongestImpact * 0.03);
      this.audio.shellTinkle(volume, (0.82 + Math.random() * 0.5) * (1.28 - Math.min(0.45, strongestImpact * 0.12)), pos);
      c.soundCooldown = 0.05;
      c.bounces += 1;
    }

    // Ceiling.
    if (pos.y > CEILING_Y && c.velocity.y > 0) {
      pos.y = CEILING_Y;
      c.velocity.y *= -WALL_RESTITUTION;
      c.spin.multiplyScalar(0.7);
    }

    // Walls / props via the player collider set.
    if (!this.physics.canOccupy(pos.x, pos.z, 0.02)) {
      const canX = this.physics.canOccupy(pos.x, prevZ, 0.02);
      const canZ = this.physics.canOccupy(prevX, pos.z, 0.02);
      if (canX && !canZ) {
        pos.z = prevZ;
        c.velocity.z *= -WALL_RESTITUTION;
      } else if (canZ && !canX) {
        pos.x = prevX;
        c.velocity.x *= -WALL_RESTITUTION;
      } else {
        pos.x = prevX;
        pos.z = prevZ;
        c.velocity.x *= -WALL_RESTITUTION;
        c.velocity.z *= -WALL_RESTITUTION;
      }
      c.spin.multiplyScalar(0.7);
    }

    // Sleep when the case has settled onto the floor.
    const speed = c.velocity.length();
    const spin = c.spin.length();
    const nearFloor = pos.y < c.radius + 0.012;
    if (nearFloor && speed < 0.14 && spin < 3.4) {
      c.quietTime += dt;
      if (c.quietTime > 0.14) {
        // Lie flat on its side at rest height.
        c.quat.setFromEuler(_flatEuler.set(Math.PI / 2, c.restYaw, 0, 'YXZ'));
        pos.y = c.radius;
        c.velocity.set(0, 0, 0);
        c.spin.set(0, 0, 0);
        c.resting = true;
      }
    } else {
      c.quietTime = 0;
    }

    // Failsafe: anything that escapes the range floor falls out and hides.
    if (pos.y < -2) {
      c.life = 0;
    }
  }

  dispose(): void {
    for (const meshes of this.kindMeshes) for (const mesh of meshes) mesh.removeFromParent();
    for (const geometry of this.geometries) geometry.dispose();
    for (const material of this.materials) material.dispose();
    for (const texture of this.textures) texture.dispose();
  }
}
