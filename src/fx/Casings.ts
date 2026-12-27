import * as THREE from 'three';
import type { Physics } from '../core/Physics';
import type { SoundSynth } from '../audio/SoundSynth';

// ===========================================================================
// 9x19mm brass casings as small rigid bodies: impulse-based contacts against
// the range floor with friction, restitution and angular response, wall
// reflection through the player collider set, rolling decay and a sleep state
// that lays the case flat on its side. Fixed 1/240 s sub-steps keep the
// contacts stable at any frame rate.
// ===========================================================================

const SHELL_COUNT = 28;
const CASE_RADIUS = 0.0047;
const CASE_HALF_LEN = 0.0096;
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

// Unit-mass cylinder (m = 1): axis = local Y.
const I_AXIS = 0.5 * CASE_RADIUS * CASE_RADIUS;
const I_PERP = (3 * CASE_RADIUS * CASE_RADIUS + (2 * CASE_HALF_LEN) * (2 * CASE_HALF_LEN)) / 12;
const INV_I_AXIS = 1 / I_AXIS;
const INV_I_PERP = 1 / I_PERP;

interface Casing {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  spin: THREE.Vector3;
  quat: THREE.Quaternion;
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

/** World-space angular impulse response: v += invInertiaWorld(torque) with q. */
function applyInvInertia(q: THREE.Quaternion, torque: THREE.Vector3, out: THREE.Vector3): THREE.Vector3 {
  _qInv.copy(q).invert();
  out.copy(torque).applyQuaternion(_qInv);
  out.x *= INV_I_PERP;
  out.y *= INV_I_AXIS;
  out.z *= INV_I_PERP;
  return out.applyQuaternion(q);
}

/**
 * Effective inverse mass at a contact point for a unit direction: k = 1/m +
 * ((I^-1 (r x d)) x r) . d. With m = 1 the linear term is 1.
 */
function contactInvMass(q: THREE.Quaternion, r: THREE.Vector3, d: THREE.Vector3): number {
  _tmp.crossVectors(r, d);
  applyInvInertia(q, _tmp, _tmp2);
  _tmp.crossVectors(_tmp2, r);
  return 1 + _tmp.dot(d);
}

export class CasingField {
  private readonly casings: Casing[] = [];
  private readonly physics: Physics;
  private readonly audio: SoundSynth;
  private next = 0;

  constructor(scene: THREE.Scene, geometry: THREE.BufferGeometry, material: THREE.Material, physics: Physics, audio: SoundSynth) {
    this.physics = physics;
    this.audio = audio;

    // Contact rings on the two rim circles: 6 points per rim is enough for a
    // cylinder that pivots on its rims and rolls on its side.
    for (let i = 0; i < SHELL_COUNT; i++) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      scene.add(mesh);
      this.casings.push({
        mesh,
        velocity: new THREE.Vector3(),
        spin: new THREE.Vector3(),
        quat: new THREE.Quaternion(),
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
  eject(position: THREE.Vector3, rightDir: THREE.Vector3, forwardDir: THREE.Vector3, power = 1): void {
    const c = this.casings[this.next];
    this.next = (this.next + 1) % this.casings.length;

    const mesh = c.mesh;
    mesh.position.copy(position);
    mesh.scale.setScalar(0.94 + Math.random() * 0.12);
    c.quat.setFromEuler(_flatEuler.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI));
    mesh.quaternion.copy(c.quat);

    // Ejection port throws brass up, right and slightly back.
    c.velocity
      .copy(rightDir)
      .multiplyScalar((1.55 + Math.random() * 0.75) * power)
      .addScaledVector(_n, (1.05 + Math.random() * 0.65) * power)
      .addScaledVector(forwardDir, -0.22 - Math.random() * 0.42);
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
    mesh.visible = true;
  }

  update(dt: number): void {
    const frameDt = Math.min(Math.max(dt, 0.0001), 0.05);
    for (const c of this.casings) {
      if (c.life <= 0) continue;
      c.life -= frameDt;
      if (c.life <= 0) {
        c.mesh.visible = false;
        continue;
      }
      c.soundCooldown = Math.max(0, c.soundCooldown - frameDt);
      if (c.resting) continue;
      let remaining = frameDt;
      while (remaining > 1e-6) {
        const step = Math.min(remaining, SUB_STEP);
        remaining -= step;
        this.subStep(c, step);
        if (c.resting) break;
      }
      c.mesh.quaternion.copy(c.quat);
    }
  }

  private subStep(c: Casing, dt: number): void {
    const mesh = c.mesh;
    const pos = mesh.position;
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
      const ly = ring * CASE_HALF_LEN;
      for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2 + (ring > 0 ? Math.PI / 6 : 0);
        _r.set(Math.cos(ang) * CASE_RADIUS, ly, Math.sin(ang) * CASE_RADIUS).applyQuaternion(c.quat);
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
        const kn = contactInvMass(c.quat, _r, _n);
        const jn = (-(1 + e) * _u.y) / kn;
        if (jn <= 0) continue;
        c.velocity.y += jn;
        _tmp.crossVectors(_r, _n).multiplyScalar(jn);
        applyInvInertia(c.quat, _tmp, _domega);
        c.spin.add(_domega);

        // Coulomb friction in the contact plane.
        _u.copy(c.spin).cross(_r).add(c.velocity);
        const tx = _u.x;
        const tz = _u.z;
        const slip = Math.hypot(tx, tz);
        if (slip > 1e-4) {
          _t.set(tx / slip, 0, tz / slip);
          const kt = contactInvMass(c.quat, _r, _t);
          let jt = -slip / kt;
          const maxF = FRICTION * jn;
          if (jt < -maxF) jt = -maxF;
          c.velocity.addScaledVector(_t, jt);
          _tmp.crossVectors(_r, _t).multiplyScalar(jt);
          applyInvInertia(c.quat, _tmp, _domega);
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
    const nearFloor = pos.y < CASE_RADIUS + 0.012;
    if (nearFloor && speed < 0.14 && spin < 3.4) {
      c.quietTime += dt;
      if (c.quietTime > 0.14) {
        // Lie flat on its side at rest height.
        c.quat.setFromEuler(_flatEuler.set(Math.PI / 2, c.restYaw, 0, 'YXZ'));
        pos.y = CASE_RADIUS;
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
}
