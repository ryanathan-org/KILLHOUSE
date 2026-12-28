import * as THREE from 'three';

// A rigged character (tools/blender/rig_dummies.py). Every bone rests on the
// character's own axes: +Z ahead, +Y up, its left hand on +X.

export type Limb = 'armL' | 'armR' | 'legL' | 'legR';
const CHAIN: Record<Limb, readonly [string, string, string]> = {
  armL: ['armL', 'foreL', 'handL'],
  armR: ['armR', 'foreR', 'handR'],
  legL: ['legL', 'shinL', 'footL'],
  legR: ['legR', 'shinR', 'footR'],
};
const ORDER = ['hips', 'spine', 'chest', 'neck', 'head', 'braid', 'braid2'] as const;
type Core = (typeof ORDER)[number];

export interface Reach {
  at: THREE.Vector3;
  bend: THREE.Vector3;
  /** Hands only: where the fingers point; without it they follow the forearm. */
  point?: THREE.Vector3;
  /** Feet only: turned from flat and straight ahead. */
  turn?: THREE.Quaternion;
}

/** Everything in the character's own space: metres and radians. */
export interface Pose {
  /** Hips moved from standing. */
  hips: THREE.Vector3;
  /** Turns added at each step up the body, on top of the part below. */
  turn: Record<Core, THREE.Euler>;
  /** Wrist and ankle positions, and which way each elbow or knee points. */
  reach: Record<Limb, Reach>;
}

export class Body {
  readonly root = new THREE.Group();
  /** Coarse invisible pieces, one per bone, that only bullets see. */
  readonly hits: THREE.Mesh[] = [];
  readonly pose: Pose;
  private readonly bones = new Map<string, THREE.Bone>();
  private readonly rest = new Map<string, THREE.Vector3>();
  private readonly turned = new Map<string, THREE.Quaternion>();
  private readonly placed = new Map<string, THREE.Vector3>();
  private readonly tmpQ = new THREE.Quaternion();
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();
  private readonly c = new THREE.Vector3();

  constructor(model: THREE.Object3D, hitName: string) {
    this.root.add(model);
    this.root.updateMatrixWorld(true);
    let hit: THREE.SkinnedMesh | null = null;
    model.traverse((o) => {
      if (o instanceof THREE.Bone) {
        this.bones.set(o.name, o);
        this.rest.set(o.name, o.getWorldPosition(new THREE.Vector3()));
        this.turned.set(o.name, new THREE.Quaternion());
        this.placed.set(o.name, new THREE.Vector3());
      }
      if (o instanceof THREE.SkinnedMesh) {
        if (o.name === 'hit') hit = o;
        else {
          // The pose moves it out of its resting bounds, and bullets have `hits`.
          o.frustumCulled = false;
          o.raycast = () => undefined;
        }
      }
    });
    if (hit) this.cutHits(hit, hitName);
    const turn = Object.fromEntries(ORDER.map((n) => [n, new THREE.Euler()])) as Pose['turn'];
    const limb = (l: Limb): Reach => ({ at: this.rest.get(CHAIN[l][2])!.clone(), bend: new THREE.Vector3(0, 0, l.startsWith('leg') ? 1 : -1) });
    this.pose = { hips: new THREE.Vector3(), turn, reach: { armL: limb('armL'), armR: limb('armR'), legL: limb('legL'), legR: limb('legR') } };
  }

  /** Where a joint is on the resting body. */
  joint(name: string): THREE.Vector3 {
    return this.rest.get(name)!;
  }

  bone(name: string): THREE.Bone {
    return this.bones.get(name)!;
  }

  /** The bone carrying the piece nearest a world point. */
  boneAt(point: THREE.Vector3): THREE.Object3D {
    let best = this.hits[0];
    let near = Infinity;
    for (const piece of this.hits) {
      if (!piece.geometry.boundingSphere) piece.geometry.computeBoundingSphere();
      const d = piece.localToWorld(this.a.copy(piece.geometry.boundingSphere!.center)).distanceTo(point) - piece.geometry.boundingSphere!.radius;
      if (d < near) [near, best] = [d, piece];
    }
    return best.parent!;
  }

  /** Where a joint is once the trunk is posed, in the body's own space. */
  posed(name: string, out: THREE.Vector3): THREE.Vector3 {
    return out.copy(this.place(name));
  }

  /** How a trunk joint is turned once the trunk is posed. */
  facing(name: Core): THREE.Quaternion {
    return this.turned.get(name)!;
  }

  /** Bend the trunk and head to `pose`. The gun is placed on it before the limbs reach. */
  bend(): void {
    for (const name of ORDER) {
      const bone = this.bones.get(name);
      if (!bone) continue;
      const q = this.turned.get(name)!.setFromEuler(this.pose.turn[name]);
      const parent = bone.parent as THREE.Bone;
      if (parent.isBone) q.premultiply(this.turned.get(parent.name)!);
      this.place(name);
      if (name === 'hips') this.placed.get(name)!.add(this.pose.hips);
      this.write(name);
    }
  }

  /** Hands and feet to their places in `pose`. */
  reachOut(): void {
    for (const limb of Object.keys(CHAIN) as Limb[]) this.solve(limb);
  }

  /** Position of a joint carried by its parent. */
  private place(name: string): THREE.Vector3 {
    const at = this.placed.get(name)!.copy(this.rest.get(name)!);
    const parent = this.bones.get(name)!.parent as THREE.Bone;
    if (!parent.isBone) return at;
    return at.sub(this.rest.get(parent.name)!).applyQuaternion(this.turned.get(parent.name)!).add(this.placed.get(parent.name)!);
  }

  private write(name: string): void {
    const bone = this.bones.get(name)!;
    const parent = bone.parent as THREE.Bone;
    const q = this.turned.get(name)!;
    if (parent.isBone) bone.quaternion.copy(this.tmpQ.copy(this.turned.get(parent.name)!).invert()).multiply(q);
    else {
      bone.quaternion.copy(q);
      bone.position.copy(this.placed.get(name)!);
    }
  }

  /** Two-bone reach. Feet stay flat unless turned, hands follow the forearm. */
  private solve(limb: Limb): void {
    const [upper, lower, end] = CHAIN[limb];
    const { at, bend, point, turn } = this.pose.reach[limb];
    const start = this.place(upper);
    const l1 = this.rest.get(upper)!.distanceTo(this.rest.get(lower)!);
    const l2 = this.rest.get(lower)!.distanceTo(this.rest.get(end)!);
    const axis = this.a.copy(at).sub(start);
    const dist = THREE.MathUtils.clamp(axis.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.998);
    axis.normalize();
    const along = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
    const side = this.b.copy(bend).addScaledVector(axis, -bend.dot(axis)).normalize();
    const elbow = side.multiplyScalar(Math.sqrt(Math.max(0, l1 * l1 - along * along))).addScaledVector(axis, along);
    const tip = axis.multiplyScalar(dist).sub(elbow);
    this.aim(upper, lower, elbow.normalize());
    this.place(lower);
    this.aim(lower, end, tip.normalize());
    this.place(end);
    const q = this.turned.get(end)!;
    if (limb.startsWith('leg')) turn ? q.copy(turn) : q.identity();
    else {
      q.copy(this.turned.get(lower)!);
      if (point) {
        // A resting hand carries on along its forearm.
        const now = this.c.copy(this.rest.get(end)!).sub(this.rest.get(lower)!).normalize().applyQuaternion(q);
        q.premultiply(this.tmpQ.setFromUnitVectors(now, point));
      }
    }
    this.write(end);
  }

  /** Turn a bone with its parent, then swing it so its child lies along `dir`. */
  private aim(name: string, child: string, dir: THREE.Vector3): void {
    const parent = this.bones.get(name)!.parent as THREE.Bone;
    const base = this.turned.get(parent.name)!;
    const now = this.c.copy(this.rest.get(child)!).sub(this.rest.get(name)!).normalize().applyQuaternion(base);
    this.turned.get(name)!.setFromUnitVectors(now, dir).multiply(base);
    this.write(name);
  }

  /** Split the coarse mesh into rigid pieces on the bones: far cheaper to hit than a skinned one. */
  private cutHits(mesh: THREE.SkinnedMesh, name: string): void {
    const pos = mesh.geometry.getAttribute('position');
    const skin = mesh.geometry.getAttribute('skinIndex');
    const weight = mesh.geometry.getAttribute('skinWeight');
    const index = mesh.geometry.getIndex()!;
    const parts = new Map<string, number[]>();
    for (let i = 0; i < index.count; i += 3) {
      const v = index.getX(i);
      let best = 0;
      for (let k = 1; k < 4; k++) if (weight.getComponent(v, k) > weight.getComponent(v, best)) best = k;
      const bone = mesh.skeleton.bones[skin.getComponent(v, best)].name;
      const list = parts.get(bone) ?? [];
      parts.set(bone, list);
      const o = this.rest.get(bone)!;
      for (let k = 0; k < 3; k++) {
        const j = index.getX(i + k);
        list.push(pos.getX(j) - o.x, pos.getY(j) - o.y, pos.getZ(j) - o.z);
      }
    }
    mesh.removeFromParent();
    for (const [bone, list] of parts) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(list, 3));
      geometry.computeVertexNormals();
      const piece = new THREE.Mesh(geometry);
      // Kept out of the picture but still found by the bullet rays.
      piece.visible = false;
      piece.name = name;
      this.bones.get(bone)!.add(piece);
      this.hits.push(piece);
    }
  }
}
