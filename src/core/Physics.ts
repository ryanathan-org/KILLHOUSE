import { Box3, Vector3 } from 'three';

export interface MoveCommand {
  forward: number;
  strafe: number;
  sprint: boolean;
  /** Weapon-driven speed multiplier (slower while aiming or reloading). */
  speedScale: number;
  yaw: number;
}

/**
 * Quake-style ground movement with acceleration curves, footstep phase
 * generation and circle-vs-AABB collision against axis-aligned map geometry.
 */
export class Physics {
  readonly position = new Vector3(0, 0, 8.7);
  readonly velocity = new Vector3();
  readonly colliders: Box3[] = [];

  readonly radius = 0.28;
  readonly height = 1.72;
  walkSpeed = 2.65;
  sprintSpeed = 4.65;

  bobPhase = 0;
  justStepped = false;
  sprinting = false;
  isMoving = false;
  groundSpeed = 0;

  private stepCounter = 0;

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
  }

  /** Circle-vs-AABB test at a candidate ground position. */
  canOccupy(x: number, z: number, radius = this.radius): boolean {
    const feetY = 0.12;
    const headY = this.height;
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
    this.sprinting = cmd.sprint && cmd.forward > 0.1 && cmd.speedScale > 0.72 && hasInput;
    const maxSpeed = (this.sprinting ? this.sprintSpeed : this.walkSpeed) * cmd.speedScale;
    const targetVx = wx * maxSpeed;
    const targetVz = wz * maxSpeed;

    // Exponential acceleration toward the target velocity gives crisp starts
    // and a short, weighty slide to a stop without ever overshooting.
    const response = hasInput ? (this.sprinting ? 10.5 : 14.0) : 12.5;
    const blend = 1 - Math.exp(-response * stepDt);
    this.velocity.x += (targetVx - this.velocity.x) * blend;
    this.velocity.z += (targetVz - this.velocity.z) * blend;

    const nextX = this.position.x + this.velocity.x * stepDt;
    if (this.canOccupy(nextX, this.position.z)) {
      this.position.x = nextX;
    } else {
      this.velocity.x = 0;
    }

    const nextZ = this.position.z + this.velocity.z * stepDt;
    if (this.canOccupy(this.position.x, nextZ)) {
      this.position.z = nextZ;
    } else {
      this.velocity.z = 0;
    }

    this.position.y = 0;
    this.groundSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    this.isMoving = this.groundSpeed > 0.18;

    if (this.isMoving) {
      const stride = this.sprinting ? 1.08 : 0.78;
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
