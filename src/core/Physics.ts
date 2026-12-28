import { Box3, Vector3 } from 'three';

export interface MoveCommand {
  forward: number;
  strafe: number;
  sprint: boolean;
  /** Weapon-driven speed multiplier (slower while aiming or reloading). */
  speedScale: number;
  yaw: number;
}

const STAND = 1.72;
/** Head height lost when crouched. */
export const DUCK = 0.5;
/** Cover up to this high can be climbed over. */
const CLIMB = 1.3;
const SLIDE_SECONDS = 0.75;

/**
 * Quake-style ground movement with acceleration curves, footstep phase
 * generation and circle-vs-AABB collision against axis-aligned map geometry.
 */
export class Physics {
  readonly position = new Vector3(0, 0, 8.7);
  readonly velocity = new Vector3();
  readonly colliders: Box3[] = [];

  readonly radius = 0.28;
  walkSpeed = 2.65;
  sprintSpeed = 4.65;

  bobPhase = 0;
  justStepped = false;
  sprinting = false;
  isMoving = false;
  groundSpeed = 0;

  /** 0 standing, 1 crouched, eased. */
  crouch = 0;
  sliding = false;
  /** How far the body is up in the air while climbing over something. */
  lift = 0;

  private stepCounter = 0;
  private ducked = false;
  private slideFor = 0;
  private climb: { x: number; z: number; toX: number; toZ: number; top: number; seconds: number; t: number } | null = null;

  get climbing(): boolean {
    return this.climb !== null;
  }

  private get height(): number {
    return STAND - DUCK * this.crouch;
  }

  /** Crouch key: up or down, or a slide when running. */
  toggleCrouch(): void {
    if (this.climb || this.sliding) return;
    if (this.sprinting && this.groundSpeed > 3.4) {
      this.sliding = this.ducked = true;
      this.slideFor = 0;
      const push = 5.6 / this.groundSpeed;
      this.velocity.x *= push;
      this.velocity.z *= push;
    } else this.ducked = !this.ducked;
  }

  /** Climb over whatever low cover is right ahead. False if there is none, it is too high, or nothing to land on. */
  tryClimb(yaw: number): boolean {
    if (this.climb) return false;
    const dx = -Math.sin(yaw);
    const dz = -Math.cos(yaw);
    const { x, z } = this.position;
    const at = (d: number, feet?: number, head?: number): boolean => this.canOccupy(x + dx * d, z + dz * d, this.radius, feet, head);
    let edge = 0.1;
    while (edge < 0.8 && at(edge)) edge += 0.1;
    if (edge >= 0.8) return false;
    let land = edge + 0.2;
    while (land < 2.5 && !at(land)) land += 0.1;
    if (land >= 2.5) return false;
    // The lowest height at which the whole way over is open.
    let top = 0.3;
    for (let d = 0; d <= land; d += 0.1) while (top <= CLIMB && !at(d, top, top + 1)) top += 0.05;
    if (top > CLIMB) return false;
    this.sliding = this.ducked = false;
    this.climb = { x, z, toX: x + dx * land, toZ: z + dz * land, top, seconds: 0.4 + 0.16 * land + 0.12 * top, t: 0 };
    return true;
  }

  private stepClimb(dt: number): void {
    const c = this.climb!;
    c.t = Math.min(1, c.t + dt / c.seconds);
    const k = c.t * c.t * (3 - 2 * c.t);
    this.position.set(c.x + (c.toX - c.x) * k, 0, c.z + (c.toZ - c.z) * k);
    this.lift = Math.sin(Math.PI * c.t) * c.top * 0.6;
    this.sprinting = false;
    if (c.t < 1) return;
    const speed = this.walkSpeed / Math.max(0.1, Math.hypot(c.toX - c.x, c.toZ - c.z));
    this.velocity.set((c.toX - c.x) * speed, 0, (c.toZ - c.z) * speed);
    this.lift = 0;
    this.climb = null;
    this.justStepped = true;
  }

  addCollider(box: Box3): void {
    this.colliders.push(box.clone());
  }

  addBox(minX: number, maxX: number, minY: number, maxY: number, minZ: number, maxZ: number): Box3 {
    const box = new Box3(new Vector3(Math.min(minX, maxX), Math.min(minY, maxY), Math.min(minZ, maxZ)), new Vector3(Math.max(minX, maxX), Math.max(minY, maxY), Math.max(minZ, maxZ)));
    this.colliders.push(box);
    return box;
  }

  setSpawn(x: number, z: number): void {
    this.position.set(x, 0, z);
    this.velocity.set(0, 0, 0);
    this.bobPhase = 0;
    this.stepCounter = 0;
    this.groundSpeed = 0;
    this.sprinting = false;
    this.isMoving = false;
    this.ducked = this.sliding = false;
    this.climb = null;
    this.crouch = this.lift = 0;
  }

  /** Circle-vs-AABB test at a candidate ground position. */
  canOccupy(x: number, z: number, radius = this.radius, feetY = 0.12, headY = STAND): boolean {
    for (const box of this.colliders) {
      if (box.max.y <= feetY || box.min.y >= headY) continue;
      const closestX = Math.max(box.min.x, Math.min(x, box.max.x));
      const closestZ = Math.max(box.min.z, Math.min(z, box.max.z));
      const dx = x - closestX;
      const dz = z - closestZ;
      if (dx * dx + dz * dz < radius * radius) return false;
    }
    return true;
  }

  /** Distance along a ray to the nearest collision box, or maxDistance. */
  raycastDistance(origin: Vector3, direction: Vector3, maxDistance: number): number {
    let best = maxDistance;
    for (const box of this.colliders) {
      const hit = this.rayBox(origin, direction, box, best);
      if (hit !== null && hit < best) best = hit;
    }
    return best;
  }

  private rayBox(origin: Vector3, dir: Vector3, box: Box3, maxDistance: number): number | null {
    let tMin = 0;
    let tMax = maxDistance;
    const axes: Array<'x' | 'y' | 'z'> = ['x', 'y', 'z'];
    for (const axis of axes) {
      const o = origin[axis];
      const d = dir[axis];
      const min = box.min[axis];
      const max = box.max[axis];
      if (Math.abs(d) < 1e-8) {
        if (o < min || o > max) return null;
        continue;
      }
      let t1 = (min - o) / d;
      let t2 = (max - o) / d;
      if (t1 > t2) {
        const swap = t1;
        t1 = t2;
        t2 = swap;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return null;
    }
    return tMin >= 0 ? tMin : null;
  }

  update(dt: number, cmd: MoveCommand): void {
    const stepDt = Math.min(dt, 0.05);
    this.justStepped = false;
    if (this.climb) {
      this.stepClimb(stepDt);
      this.groundSpeed = 0;
      return;
    }

    // Yaw-relative movement basis. At yaw 0 forward is -Z.
    const sin = Math.sin(cmd.yaw);
    const cos = Math.cos(cmd.yaw);
    let wx = -sin * cmd.forward + cos * cmd.strafe;
    let wz = -cos * cmd.forward - sin * cmd.strafe;
    const wishLength = Math.hypot(wx, wz);
    if (wishLength > 1) {
      wx /= wishLength;
      wz /= wishLength;
    }

    const hasInput = wishLength > 0.01;
    const wantsRun = cmd.sprint && cmd.forward > 0.1 && cmd.speedScale > 0.72 && hasInput;
    if (this.sliding) {
      this.slideFor += stepDt;
      this.sliding = this.slideFor < SLIDE_SECONDS && this.groundSpeed > 1.6;
    } else if (wantsRun) this.ducked = false;
    // Nobody stands up into a ceiling.
    const low = this.ducked || (this.crouch > 0.05 && !this.canOccupy(this.position.x, this.position.z));
    this.crouch += ((low ? 1 : 0) - this.crouch) * (1 - Math.exp(-(this.sliding ? 16 : 11) * stepDt));
    if (this.crouch < 0.002) this.crouch = 0;
    this.sprinting = wantsRun && !low;
    const maxSpeed = (this.sprinting ? this.sprintSpeed : this.walkSpeed * (1 - 0.48 * this.crouch)) * cmd.speedScale;
    const targetVx = wx * maxSpeed;
    const targetVz = wz * maxSpeed;

    // Exponential acceleration toward the target velocity gives crisp starts
    // and a short, weighty slide to a stop without ever overshooting.
    const response = hasInput ? (this.sprinting ? 10.5 : 14.0) : 12.5;
    const blend = 1 - Math.exp(-response * stepDt);
    if (this.sliding) {
      const drag = Math.exp(-1.5 * stepDt);
      this.velocity.x *= drag;
      this.velocity.z *= drag;
    } else {
      this.velocity.x += (targetVx - this.velocity.x) * blend;
      this.velocity.z += (targetVz - this.velocity.z) * blend;
    }

    const nextX = this.position.x + this.velocity.x * stepDt;
    if (this.canOccupy(nextX, this.position.z, this.radius, 0.12, this.height)) {
      this.position.x = nextX;
    } else {
      this.velocity.x = 0;
    }

    const nextZ = this.position.z + this.velocity.z * stepDt;
    if (this.canOccupy(this.position.x, nextZ, this.radius, 0.12, this.height)) {
      this.position.z = nextZ;
    } else {
      this.velocity.z = 0;
    }

    this.position.y = 0;
    this.groundSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    this.isMoving = this.groundSpeed > 0.18;

    if (this.isMoving && !this.sliding) {
      const stride = this.sprinting ? 1.08 : 0.78 - 0.14 * this.crouch;
      const phaseAdvance = (this.groundSpeed / stride) * Math.PI * stepDt;
      this.bobPhase += phaseAdvance;
      const counter = Math.floor(this.bobPhase / Math.PI);
      if (counter !== this.stepCounter) {
        this.stepCounter = counter;
        this.justStepped = true;
      }
    } else {
      // Settle bob smoothly back onto the neutral phase.
      const nearest = Math.round(this.bobPhase / Math.PI) * Math.PI;
      this.bobPhase += (nearest - this.bobPhase) * (1 - Math.exp(-8 * stepDt));
      this.stepCounter = Math.round(this.bobPhase / Math.PI);
    }
  }
}
