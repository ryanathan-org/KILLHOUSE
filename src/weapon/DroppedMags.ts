import * as THREE from 'three';

interface Dropped {
  holder: THREE.Group;
  velocity: THREE.Vector3;
  spin: THREE.Vector3;
  flat: THREE.Quaternion;
  age: number;
  resting: boolean;
}

const MAX_DROPPED = 5;
const LIFETIME = 12;
const FLOOR = 0.022;
const SIDE = new THREE.Vector3(1, 0, 0);
const UP = new THREE.Vector3(0, 1, 0);

/** Spent magazines: they fall from the gun, bounce once and lie on the floor. */
export class DroppedMags {
  private readonly items: Dropped[] = [];
  private readonly tmp = new THREE.Vector3();
  private readonly tmpQ = new THREE.Quaternion();

  constructor(private readonly scene: THREE.Scene, private readonly onLand: (at: THREE.Vector3) => void) {}

  /** Let go of `mag` where it is now. The original stays with the gun. */
  drop(mag: THREE.Object3D, velocity: THREE.Vector3): void {
    mag.updateWorldMatrix(true, true);
    const centre = new THREE.Box3().setFromObject(mag).getCenter(new THREE.Vector3());
    const holder = new THREE.Group();
    holder.position.copy(centre);
    mag.getWorldQuaternion(holder.quaternion);
    mag.getWorldScale(holder.scale);
    const copy = mag.clone(true);
    copy.visible = true;
    copy.quaternion.identity();
    copy.scale.setScalar(1);
    copy.position.copy(mag.worldToLocal(centre)).negate();
    holder.add(copy);
    this.scene.add(holder);

    // Resting pose: turned the short way until its flat side faces the floor.
    const side = SIDE.clone().applyQuaternion(holder.quaternion);
    const flat = new THREE.Quaternion().setFromUnitVectors(side, side.y < 0 ? UP.clone().negate() : UP).multiply(holder.quaternion);
    this.items.push({
      holder, flat, velocity: velocity.clone(), age: 0, resting: false,
      spin: new THREE.Vector3((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 5),
    });
    if (this.items.length > MAX_DROPPED) this.items.shift()!.holder.removeFromParent();
  }

  update(dt: number): void {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const m = this.items[i];
      m.age += dt;
      if (m.age > LIFETIME) {
        m.holder.removeFromParent();
        this.items.splice(i, 1);
        continue;
      }
      if (!m.resting) {
        m.velocity.y -= 9.81 * dt;
        m.holder.position.addScaledVector(m.velocity, dt);
        const turn = this.tmp.copy(m.spin).multiplyScalar(dt);
        const angle = turn.length();
        if (angle > 1e-5) m.holder.quaternion.premultiply(this.tmpQ.setFromAxisAngle(turn.divideScalar(angle), angle));
        if (m.holder.position.y < FLOOR && m.velocity.y < 0) {
          m.holder.position.y = FLOOR;
          if (m.velocity.y < -1.2) this.onLand(m.holder.position);
          m.resting = m.velocity.y > -1.2;
          m.velocity.set(m.velocity.x * 0.45, -m.velocity.y * 0.22, m.velocity.z * 0.45);
          m.spin.multiplyScalar(0.3);
        }
      }
      if (m.holder.position.y < 0.12) m.holder.quaternion.slerp(m.flat, 1 - Math.exp(-14 * dt));
    }
  }
}
