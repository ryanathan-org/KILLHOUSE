import * as THREE from 'three';
import { EAST } from '../net/shared';
import type { Ballistics } from '../weapon/Ballistics';
import { DOORWAYS, ROOMS, type Doorway } from './Block';
import { zoneMaskAt, type KillhouseMap } from './KillhouseMap';
import type { Props } from './Props';

// The doors of Harrow Court: shut, ajar or open, locked, wedged, kicked in.
// A shut or ajar door is solid and hides what is behind it. An open one only
// stops bullets, so nobody ever gets stuck behind a door.

export const SHUT = 0;
export const AJAR = 1;
export const OPEN = 2;
const ANGLE = [0, 0.42, 1.62];
const THICK = 0.045;
const REACH = 1.55;
/** Kicks a locked door takes. */
const TOUGH = { open: 0, wood: 1, flat: 2, steel: 3 };

export class Door {
  want = SHUT;
  /** Which way it swings: 1 to the north or east of its wall, -1 to the south or west. */
  side: 1 | -1 = 1;
  locked = false;
  wedged = false;
  /** Kicks taken while locked. */
  kicks = 0;
  angle = 0;
  /** Swinging hard, after a kick. */
  fast = false;
  readonly x: number;
  readonly z: number;
  readonly pivot = new THREE.Group();
  readonly wedge: THREE.Mesh;
  /** Swinging this side there is nothing in the way. */
  readonly clear: Record<1 | -1, boolean> = { [1]: true, [-1]: true };

  constructor(readonly index: number, readonly way: Doorway, readonly box: THREE.Box3, wedge: THREE.Mesh) {
    const middle = (way.min + way.max) / 2;
    this.x = (way.along === 'x' ? middle : way.pos) + EAST;
    this.z = way.along === 'x' ? way.pos : middle;
    this.wedge = wedge;
  }

  get wide(): number {
    return this.way.max - this.way.min - 0.13;
  }

  /** 1 on the side it swings to at side 1. */
  sideOf(x: number, z: number): 1 | -1 {
    return (this.way.along === 'x' ? this.way.pos - z : x - EAST - this.way.pos) >= 0 ? 1 : -1;
  }

  /** Where the state fits in one number, for the others on the mission. */
  get code(): number {
    return this.want | (this.side > 0 ? 4 : 0) | (this.locked ? 8 : 0) | (this.wedged ? 16 : 0) | (this.fast ? 32 : 0);
  }

  get label(): string {
    return this.way.kind === 'flat' ? 'flat' : this.way.kind;
  }
}

export class Doors {
  readonly list: Door[] = [];
  /** A door stopped or started being in the way. */
  onChange: ((d: Door) => void) | null = null;

  constructor(private readonly map: KillhouseMap, props: Props, ballistics: Ballistics) {
    const { physics, mats, group } = map;
    const yellow = new THREE.MeshStandardMaterial({ color: 0xd9a520, roughness: 0.7 });
    DOORWAYS.forEach((way, i) => {
      if (way.kind === 'open') return;
      const [x0, x1, z0, z1] = way.along === 'x' ? [way.min + EAST, way.max + EAST, way.pos - 0.03, way.pos + 0.03] : [way.pos - 0.03 + EAST, way.pos + 0.03 + EAST, way.min, way.max];
      const wedge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.09), yellow);
      const d = new Door(i, way, physics.addBox(x0, x1, 0, way.high, z0, z1), wedge);
      const leaf = way.kind === 'steel' ? steelLeaf(d.wide, way.high - 0.06, mats) : this.leafFrom(props.get(way.kind === 'flat' ? 'leaf2' : 'leaf')!, d.wide, way.high - 0.07);
      d.pivot.add(leaf);
      const hinge = way.min + 0.065;
      d.pivot.position.set(way.along === 'x' ? hinge + EAST : way.pos + EAST, 0, way.along === 'x' ? way.pos : hinge);
      wedge.visible = false;
      group.add(d.pivot, wedge);
      const mask = [ROOMS[way.a], ROOMS[way.b]].reduce((m, r) => m | zoneMaskAt((r.x0 + r.x1) / 2 + EAST, (r.z0 + r.z1) / 2), 0);
      map.trackZoneObject(d.pivot, mask);
      ballistics.addSolid(d.pivot);
      this.list.push(d);
    });
    // Doors never swing into a wardrobe if they can help it.
    for (const d of this.list) {
      const [lo, hi] = [d.box.min.y, d.box.max.y];
      d.box.min.y = d.box.max.y = -10;
      for (const side of [1, -1] as const) {
        d.clear[side] = true;
        for (let r = 0.2; r <= d.wide; r += 0.1) {
          const [dx, dz] = d.way.along === 'x' ? [0, -side * r] : [side * r, 0];
          if (!physics.canOccupy(d.pivot.position.x + dx + (d.way.along === 'x' ? 0.06 : 0), d.pivot.position.z + dz + (d.way.along === 'x' ? 0 : 0.06), 0.03, 0.2, 1.9)) d.clear[side] = false;
        }
      }
      [d.box.min.y, d.box.max.y] = [lo, hi];
      this.settle(d);
    }
  }

  private leafFrom(src: THREE.Mesh, wide: number, high: number): THREE.Mesh {
    const leaf = new THREE.Mesh(src.geometry, src.material);
    const { min, max } = src.geometry.boundingBox!;
    leaf.scale.set(wide / (max.x - min.x), high / (max.y - min.y), 1);
    leaf.position.set(-min.x * leaf.scale.x, 0.012, -(min.z + max.z) / 2);
    leaf.castShadow = leaf.receiveShadow = true;
    leaf.userData.surface = 'plywood';
    return leaf;
  }

  /** A new mission: some locked, a few left open. */
  scatter(): void {
    for (const d of this.list) {
      const { kind } = d.way;
      const luck = Math.random();
      const inside = kind === 'wood';
      d.side = d.clear[1] ? 1 : -1;
      this.set(d, {
        want: inside && luck < 0.16 ? OPEN : inside && luck < 0.3 ? AJAR : SHUT,
        // The way in is never locked.
        locked: d.way.a !== 0 && luck > (inside ? 0.9 : 0.62),
        wedged: false,
      }, true);
      d.kicks = 0;
    }
  }

  set(d: Door, to: Partial<Pick<Door, 'want' | 'side' | 'locked' | 'wedged' | 'fast'>>, atOnce = false): void {
    Object.assign(d, to);
    if (atOnce) {
      d.angle = ANGLE[d.want] * d.side;
      d.fast = false;
    }
    this.settle(d);
  }

  take(d: Door, code: number, atOnce = false): void {
    // A door still swinging after a kick is no difference.
    if (((d.code ^ code) & 31) === 0) return;
    this.set(d, { want: Math.min(2, code & 3), side: code & 4 ? 1 : -1, locked: !!(code & 8), wedged: !!(code & 16), fast: !!(code & 32) }, atOnce);
  }

  /** The door someone standing at (x, z) and looking along `yaw` can reach. */
  facing(x: number, z: number, yaw: number, reach = REACH): Door | null {
    let best: Door | null = null;
    let score = 0.55;
    for (const d of this.list) {
      // An open door is reached for where the leaf hangs or where the frame is, whichever is nearer to the eye.
      const spots: [number, number][] = [[d.x, d.z]];
      if (d.want === OPEN) spots.push([d.pivot.position.x + Math.cos(this.turn(d)) * d.wide * 0.7, d.pivot.position.z - Math.sin(this.turn(d)) * d.wide * 0.7]);
      for (const [sx, sz] of spots) {
        const [dx, dz] = [sx - x, sz - z];
        const far = Math.hypot(dx, dz);
        if (far > reach) continue;
        const ahead = far < 0.3 ? 0.8 : -(dx * Math.sin(yaw) + dz * Math.cos(yaw)) / far;
        if (ahead > score) [best, score] = [d, ahead];
      }
    }
    return best;
  }

  /** A door still in the way of a step from one point towards another. */
  between(x: number, z: number, toX: number, toZ: number, near = 0.95): Door | null {
    return this.list.find((d) => {
      if (d.want === OPEN || Math.hypot(d.x - x, d.z - z) > near || d.sideOf(x, z) === d.sideOf(toX, toZ)) return false;
      // Through this doorway, not through the wall further along.
      const [a, b, ta, tb] = d.way.along === 'x' ? [x, z, toX, toZ] : [z, x, toZ, toX];
      const [mid, wall] = d.way.along === 'x' ? [d.x, d.z] : [d.z, d.x];
      return Math.abs(a + ((ta - a) * (wall - b)) / (tb - b || 1e-6) - mid) < 0.75;
    }) ?? null;
  }

  /** Open it away from someone, unless furniture is in the way there. */
  away(d: Door, x: number, z: number): 1 | -1 {
    const side = -d.sideOf(x, z) as 1 | -1;
    return d.clear[side] || !d.clear[-side as 1 | -1] ? side : (-side as 1 | -1);
  }

  /** One kick: true if it gives. */
  kick(d: Door, x: number, z: number): boolean {
    if (d.want === OPEN) return false;
    if (d.wedged || (d.locked && ++d.kicks < TOUGH[d.way.kind])) return false;
    this.set(d, { want: OPEN, side: -d.sideOf(x, z) as 1 | -1, locked: false, fast: true });
    return true;
  }

  private turn(d: Door): number {
    return (d.way.along === 'x' ? 0 : -Math.PI / 2) + d.angle;
  }

  /** What is in the way follows what it is meant to be; the leaf swings after. */
  private settle(d: Door): void {
    const { way, box } = d;
    const solid = d.want !== OPEN;
    [box.min.y, box.max.y] = solid ? [0, way.high] : [-11, -10];
    const end = d.want === AJAR ? way.min + 0.065 + d.wide * Math.cos(ANGLE[AJAR]) : way.max;
    if (way.along === 'x') box.max.x = end + EAST;
    else box.max.z = end;
    d.wedge.visible = d.wedged;
    if (d.wedged) {
      const at = d.pivot.position;
      d.wedge.position.set(way.along === 'x' ? at.x + d.wide * 0.8 : at.x, 0.025, way.along === 'x' ? at.z : at.z + d.wide * 0.8);
      d.wedge.rotation.y = way.along === 'x' ? Math.PI / 2 : 0;
    }
    if (d.want !== SHUT) this.map.shutDoors.delete(d.index);
    this.onChange?.(d);
  }

  update(dt: number): void {
    for (const d of this.list) {
      const to = ANGLE[d.want] * d.side;
      if (Math.abs(to - d.angle) > 1e-3) d.angle += (to - d.angle) * (1 - Math.exp(-dt * (d.fast ? 17 : 6.5)));
      else {
        d.angle = to;
        d.fast = false;
      }
      d.pivot.rotation.y = this.turn(d);
      if (d.want === SHUT && Math.abs(d.angle) < 0.02) this.map.shutDoors.add(d.index);
    }
  }
}

function steelLeaf(wide: number, high: number, mats: KillhouseMap['mats']): THREE.Group {
  const leaf = new THREE.Group();
  const part = (w: number, h: number, t: number, x: number, y: number, z: number, m: THREE.Material): void => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), m);
    p.position.set(x, y, z);
    p.castShadow = p.receiveShadow = true;
    p.userData.surface = 'metal';
    leaf.add(p);
  };
  part(wide, high, THICK, wide / 2, high / 2 + 0.01, 0, mats.doorPaint);
  for (const s of [-1, 1]) {
    part(wide - 0.1, 0.24, 0.006, wide / 2, 0.17, s * (THICK / 2 + 0.002), mats.steel);
    part(0.2, 0.26, 0.008, wide - 0.13, 1.03, s * (THICK / 2 + 0.003), mats.galvanized);
    part(0.13, 0.024, 0.024, wide - 0.12, 1.06, s * (THICK / 2 + 0.05), mats.darkSteel);
    part(0.024, 0.024, 0.05, wide - 0.07, 1.06, s * (THICK / 2 + 0.028), mats.darkSteel);
  }
  return leaf;
}
