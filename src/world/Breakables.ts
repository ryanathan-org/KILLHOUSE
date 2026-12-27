import * as THREE from 'three';

export type PropKind = 'crate' | 'barricade' | 'sign' | 'lamp' | 'exit' | 'fuelDrum' | 'drum';

/** Damage each kind takes before it breaks, in pistol rounds. */
const TOUGHNESS: Record<PropKind, number> = { crate: 5, barricade: 6, sign: 3, lamp: 1, exit: 1, fuelDrum: 3, drum: Infinity };
const PLANKS = 160;
const PLANKS_EACH = 8;

interface Range {
  geometry: THREE.BufferGeometry;
  start: number;
  count: number;
  saved: Float32Array;
}

export interface BreakableProp {
  readonly id: number;
  readonly kind: PropKind;
  readonly box: THREE.Box3;
  broken: boolean;
  damage: number;
  /** Where its triangles sit inside the merged room meshes. */
  ranges: Range[];
  collider: THREE.Box3 | null;
  colliderBox: THREE.Box3 | null;
  /** For fixtures that switch off instead of falling apart. */
  proxy: THREE.Mesh | null;
  onChange: ((broken: boolean) => void) | null;
}

/**
 * Things in the map that bullets can destroy. The map is a few merged meshes,
 * so a prop "breaks" by folding its own triangles to a point: no extra draw
 * calls, and bullets and the laser stop seeing it at once. Ids follow build
 * order, so every player's copy of the map agrees on them.
 */
export class Breakables {
  readonly props: BreakableProp[] = [];
  readonly planks: THREE.InstancedMesh;
  /** Called when something breaks here, not when `break` replays it. */
  onBreak: ((prop: BreakableProp) => void) | null = null;

  private readonly flying: { slot: number; t: number; from: THREE.Vector3; to: THREE.Vector3; spin: THREE.Euler; yaw: number; size: THREE.Vector3 }[] = [];
  private nextPlank = 0;
  private readonly pose = new THREE.Object3D();

  constructor(wood: THREE.Material) {
    this.planks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), wood, PLANKS);
    this.planks.frustumCulled = false;
    this.planks.receiveShadow = true;
    this.planks.raycast = () => undefined;
    this.clearPlanks();
  }

  add(kind: PropKind, box: THREE.Box3, collider: THREE.Box3 | null = null): number {
    const id = this.props.length;
    this.props.push({ id, kind, box, broken: false, damage: 0, ranges: [], collider, colliderBox: collider?.clone() ?? null, proxy: null, onChange: null });
    return id;
  }

  /** The prop a map mesh was built for, looking up through its parents. */
  static ownerOf(obj: THREE.Object3D): number | undefined {
    for (let o: THREE.Object3D | null = obj; o; o = o.parent) if (o.userData.breakable !== undefined) return o.userData.breakable as number;
    return undefined;
  }

  claim(id: number, geometry: THREE.BufferGeometry, start: number, count: number): void {
    const p = geometry.getAttribute('position') as THREE.BufferAttribute;
    this.props[id].ranges.push({ geometry, start, count, saved: (p.array as Float32Array).slice(start * 3, (start + count) * 3) });
  }

  private find(object: THREE.Object3D, faceIndex: number): BreakableProp | null {
    const direct = object.userData.breakable as number | undefined;
    if (direct !== undefined) return this.props[direct];
    const geometry = (object as THREE.Mesh).geometry;
    // Merged meshes have no index: face n is vertices 3n to 3n + 2.
    const v = faceIndex * 3;
    for (const p of this.props) for (const r of p.ranges) if (r.geometry === geometry && v >= r.start && v < r.start + r.count) return p;
    return null;
  }

  /** Damage whatever was hit. Returns the prop, with `broken` set if that finished it. */
  hit(object: THREE.Object3D, faceIndex: number, damage: number): BreakableProp | null {
    const p = this.find(object, faceIndex);
    if (!p || p.broken) return null;
    p.damage += damage;
    if (p.damage >= TOUGHNESS[p.kind]) {
      this.break(p.id);
      this.onBreak?.(p);
    }
    return p;
  }

  /** Everything still whole within reach of a blast or resting on a broken prop. */
  near(center: THREE.Vector3, radius: number): BreakableProp[] {
    return this.props.filter((p) => !p.broken && p.kind !== 'drum' && p.box.distanceToPoint(center) < radius);
  }

  restingOn(prop: BreakableProp): BreakableProp[] {
    const reach = prop.box.clone();
    reach.min.y = reach.max.y - 0.05;
    reach.max.y += 0.1;
    return this.props.filter((p) => !p.broken && p.kind === 'crate' && p.box.min.y > prop.box.min.y + 0.1 && p.box.intersectsBox(reach));
  }

  break(id: number): void {
    const p = this.props[id];
    if (!p || p.broken) return;
    p.broken = true;
    this.fold(p, true);
    if (p.collider) p.collider.set(new THREE.Vector3(0, -9, 0), new THREE.Vector3(0, -9, 0));
    if (p.proxy) p.proxy.raycast = () => undefined;
    p.onChange?.(true);
    if (p.kind === 'crate' || p.kind === 'barricade') this.scatter(p);
  }

  /** Put everything back, except what would trap someone standing in its place. */
  reset(player: THREE.Vector3): void {
    for (const p of this.props) {
      p.damage = 0;
      if (!p.broken) continue;
      const c = p.colliderBox;
      if (c && player.x > c.min.x - 0.35 && player.x < c.max.x + 0.35 && player.z > c.min.z - 0.35 && player.z < c.max.z + 0.35) continue;
      p.broken = false;
      this.fold(p, false);
      if (p.collider && c) p.collider.copy(c);
      if (p.proxy) p.proxy.raycast = THREE.Mesh.prototype.raycast;
      p.onChange?.(false);
    }
    this.clearPlanks();
  }

  update(dt: number): void {
    if (!this.flying.length) return;
    for (let i = this.flying.length - 1; i >= 0; i--) {
      const f = this.flying[i];
      f.t = Math.min(1, f.t + dt / 0.5);
      const { pose } = this;
      pose.position.lerpVectors(f.from, f.to, f.t);
      pose.position.y = f.from.y + (f.to.y - f.from.y) * f.t * f.t + 0.5 * f.t * (1 - f.t);
      const left = 1 - f.t;
      pose.rotation.set(f.spin.x * left, f.yaw + f.spin.y * left, f.spin.z * left);
      pose.scale.copy(f.size);
      pose.updateMatrix();
      this.planks.setMatrixAt(f.slot, pose.matrix);
      if (f.t === 1) this.flying.splice(i, 1);
    }
    this.planks.instanceMatrix.needsUpdate = true;
  }

  private fold(p: BreakableProp, away: boolean): void {
    for (const r of p.ranges) {
      const a = r.geometry.getAttribute('position') as THREE.BufferAttribute;
      const out = a.array as Float32Array;
      if (away) for (let i = 0; i < r.saved.length; i++) out[r.start * 3 + i] = r.saved[i % 3];
      else out.set(r.saved, r.start * 3);
      a.addUpdateRange(r.start * 3, r.saved.length);
      a.needsUpdate = true;
    }
  }

  private scatter(p: BreakableProp): void {
    const size = p.box.getSize(new THREE.Vector3());
    const at = (min: number, len: number, spread = 1): number => min + len * (0.5 + (Math.random() - 0.5) * spread);
    for (let i = 0; i < PLANKS_EACH; i++) {
      const slot = this.nextPlank;
      this.nextPlank = (this.nextPlank + 1) % PLANKS;
      const old = this.flying.findIndex((f) => f.slot === slot);
      if (old >= 0) this.flying.splice(old, 1);
      this.flying.push({
        slot, t: 0,
        from: new THREE.Vector3(at(p.box.min.x, size.x), at(p.box.min.y, size.y), at(p.box.min.z, size.z)),
        to: new THREE.Vector3(at(p.box.min.x, size.x, 1.5), 0.016 + i * 0.006, at(p.box.min.z, size.z, 1.5)),
        spin: new THREE.Euler((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 7),
        yaw: Math.random() * Math.PI,
        size: new THREE.Vector3(0.25 + Math.random() * 0.45, 0.022, 0.07 + Math.random() * 0.09),
      });
    }
  }

  private clearPlanks(): void {
    this.flying.length = 0;
    this.pose.scale.setScalar(0);
    this.pose.updateMatrix();
    for (let i = 0; i < PLANKS; i++) this.planks.setMatrixAt(i, this.pose.matrix);
    this.planks.instanceMatrix.needsUpdate = true;
  }
}
