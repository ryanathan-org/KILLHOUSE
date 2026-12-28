import * as THREE from 'three';
import type { Physics } from '../core/Physics';

/** Flashbangs in the air and on the floor. Every game throws the same one and works out for itself who it blinds. */
export class Flashes {
  private readonly pool: { mesh: THREE.Mesh; v: THREE.Vector3; fuse: number; live: boolean }[];
  private readonly glow: THREE.Sprite;
  private glowFor = 0;
  private readonly dir = new THREE.Vector3();
  onBang: (at: THREE.Vector3) => void = () => undefined;
  onBounce: (at: THREE.Vector3) => void = () => undefined;

  constructor(scene: THREE.Scene, private readonly physics: Physics, glowMap: THREE.Texture) {
    const body = new THREE.CylinderGeometry(0.022, 0.022, 0.115, 10);
    const steel = new THREE.MeshStandardMaterial({ color: 0x2b2f30, roughness: 0.45, metalness: 0.7 });
    this.pool = Array.from({ length: 6 }, () => {
      const mesh = new THREE.Mesh(body, steel);
      mesh.visible = false;
      mesh.raycast = () => undefined;
      scene.add(mesh);
      return { mesh, v: new THREE.Vector3(), fuse: 0, live: false };
    });
    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    this.glow.raycast = () => undefined;
    this.glow.visible = false;
    scene.add(this.glow);
  }

  throw(from: THREE.Vector3, v: THREE.Vector3): void {
    const f = this.pool.find((q) => !q.live) ?? this.pool[0];
    f.live = f.mesh.visible = true;
    f.mesh.position.copy(from);
    f.v.copy(v);
    f.fuse = 1.7;
  }

  clear(): void {
    for (const f of this.pool) f.live = f.mesh.visible = false;
    this.glow.visible = false;
  }

  update(dt: number): void {
    this.glowFor -= dt;
    if (this.glowFor <= 0) this.glow.visible = false;
    for (const f of this.pool) {
      if (!f.live) continue;
      const p = f.mesh.position;
      f.fuse -= dt;
      f.v.y -= 9.8 * dt;
      // One side at a time: whichever way is blocked is turned round.
      for (const axis of ['x', 'y', 'z'] as const) {
        const step = f.v[axis] * dt;
        this.dir.set(0, 0, 0)[axis] = Math.sign(step);
        const room = step ? this.physics.raycastDistance(p, this.dir, Math.abs(step) + 0.05) : 1;
        if (room < Math.abs(step) + 0.05) {
          if (Math.abs(f.v[axis]) > 1) this.onBounce(p);
          f.v[axis] *= -0.42;
        } else p[axis] += step;
      }
      if (p.y < 0.03) {
        p.y = 0.03;
        if (f.v.y < -0.9) this.onBounce(p);
        f.v.y = Math.abs(f.v.y) > 0.9 ? -f.v.y * 0.36 : 0;
        f.v.x *= 0.72;
        f.v.z *= 0.72;
      }
      f.mesh.rotation.x += f.v.length() * dt * 3;
      f.mesh.rotation.z += f.v.length() * dt * 2;
      if (f.fuse > 0) continue;
      f.live = f.mesh.visible = false;
      this.glow.position.copy(p).setY(p.y + 0.15);
      this.glow.scale.setScalar(5);
      this.glow.visible = true;
      this.glowFor = 0.12;
      this.onBang(p.clone());
    }
  }
}
