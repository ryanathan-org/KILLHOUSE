import { Vector3 } from 'three';

/**
 * One-dimensional Hooke's-law spring-damper integrated with semi-implicit
 * Euler and fixed sub-steps so stiff settings stay stable at any frame rate.
 */
export class Spring {
  value: number;
  target: number;
  velocity = 0;
  stiffness: number;
  damping: number;
  mass: number;

  constructor(value = 0, stiffness = 120, damping = 18, mass = 1) {
    this.value = value;
    this.target = value;
    this.stiffness = stiffness;
    this.damping = damping;
    this.mass = mass;
  }

  /** Advance the spring by dt seconds toward an optional new target. */
  step(dt: number, target?: number): number {
    if (target !== undefined) this.target = target;
    if (dt <= 0) return this.value;

    const clampedDt = Math.min(dt, 0.05);
    const steps = Math.max(1, Math.ceil(clampedDt / (1 / 140)));
    const h = clampedDt / steps;
    const invMass = 1 / this.mass;

    for (let i = 0; i < steps; i++) {
      const force = (this.target - this.value) * this.stiffness;
      const damper = -this.velocity * this.damping;
      const acceleration = (force + damper) * invMass;
      this.velocity += acceleration * h;
      this.value += this.velocity * h;
    }
    return this.value;
  }

  /** Add velocity in units/second (an impulsive kick, already mass-scaled). */
  impulse(velocityDelta: number): void {
    this.velocity += velocityDelta;
  }

  /** Add an instantaneous displacement and clear motion. */
  snap(value: number): void {
    this.value = value;
    this.target = value;
    this.velocity = 0;
  }

  configure(stiffness: number, damping: number, mass = this.mass): void {
    this.stiffness = stiffness;
    this.damping = damping;
    this.mass = mass;
  }
}

/**
 * Three-axis spring-damper for positions, rotations and offsets. Uses
 * allocation-free arithmetic in the integration loop.
 */
export class Spring3 {
  readonly value = new Vector3();
  readonly target = new Vector3();
  readonly velocity = new Vector3();
  stiffness: number;
  damping: number;
  mass: number;

  constructor(stiffness = 120, damping = 18, mass = 1) {
    this.stiffness = stiffness;
    this.damping = damping;
    this.mass = mass;
  }

  step(dt: number, target?: Vector3): Vector3 {
    if (target) this.target.copy(target);
    if (dt <= 0) return this.value;

    const clampedDt = Math.min(dt, 0.05);
    const steps = Math.max(1, Math.ceil(clampedDt / (1 / 140)));
    const h = clampedDt / steps;
    const invMass = 1 / this.mass;
    const k = this.stiffness;
    const c = this.damping;

    for (let i = 0; i < steps; i++) {
      const ax = ((this.target.x - this.value.x) * k - this.velocity.x * c) * invMass;
      const ay = ((this.target.y - this.value.y) * k - this.velocity.y * c) * invMass;
      const az = ((this.target.z - this.value.z) * k - this.velocity.z * c) * invMass;
      this.velocity.x += ax * h;
      this.velocity.y += ay * h;
      this.velocity.z += az * h;
      this.value.x += this.velocity.x * h;
      this.value.y += this.velocity.y * h;
      this.value.z += this.velocity.z * h;
    }
    return this.value;
  }

  impulse(x: number, y: number, z: number): void {
    this.velocity.x += x;
    this.velocity.y += y;
    this.velocity.z += z;
  }

  snap(x: number, y: number, z: number): void {
    this.value.set(x, y, z);
    this.target.set(x, y, z);
    this.velocity.set(0, 0, 0);
  }
}
