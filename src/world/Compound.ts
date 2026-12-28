import * as THREE from 'three';
import { EAST } from '../net/shared';
import type { KillhouseMap } from './KillhouseMap';

// The campaign's harbour depot. It stands in the same world as the range, far
// to the east, so bullets, destruction, room culling and preloading all work
// there as they are. Coordinates below are its own: x is shifted by EAST.

export { EAST };
const FIRST_ZONE = 14;
const DOOR_H = 2.3;
const HALF = 0.11;

type Finish = 'yard' | 'bare' | 'block' | 'plaster' | 'tile' | 'green';
interface Room {
  name: string;
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  finish: Finish;
}

/** North is -z. Rooms fill the building without gaps and share their walls. */
export const ROOMS: Room[] = [
  { name: 'Yard', x0: -20, x1: 20, z0: 12, z1: 33, finish: 'yard' },
  { name: 'Loading bay', x0: -20, x1: -4, z0: 2, z1: 12, finish: 'block' },
  { name: 'Guard room', x0: -4, x1: 6, z0: 2, z1: 12, finish: 'green' },
  { name: 'Lockers', x0: 6, x1: 20, z0: 2, z1: 12, finish: 'tile' },
  { name: 'Corridor', x0: -20, x1: 20, z0: -2, z1: 2, finish: 'green' },
  { name: 'Main hall', x0: -20, x1: 4, z0: -16, z1: -2, finish: 'block' },
  { name: 'Packing', x0: 4, x1: 12, z0: -16, z1: -2, finish: 'plaster' },
  { name: 'Records', x0: 12, x1: 20, z0: -16, z1: -2, finish: 'plaster' },
  { name: 'Cold store', x0: -20, x1: -8, z0: -24, z1: -16, finish: 'tile' },
  { name: 'Boiler room', x0: -8, x1: 6, z0: -24, z1: -16, finish: 'bare' },
  { name: 'Office', x0: 6, x1: 20, z0: -24, z1: -16, finish: 'plaster' },
];
const id = (name: string): number => ROOMS.findIndex((r) => r.name === name);

interface Door {
  a: number;
  b: number;
  /** 'x': an opening in a wall along x at z = pos, from min to max. 'z' the other way. */
  along: 'x' | 'z';
  pos: number;
  min: number;
  max: number;
  high: number;
}
const door = (a: string, b: string, along: 'x' | 'z', pos: number, min: number, max: number, high = DOOR_H): Door => ({ a: id(a), b: id(b), along, pos, min, max, high });
export const DOORS: Door[] = [
  door('Yard', 'Loading bay', 'x', 12, -15, -11, 3.1),
  door('Yard', 'Guard room', 'x', 12, 0, 1.5),
  door('Yard', 'Lockers', 'x', 12, 16, 17.5),
  door('Loading bay', 'Guard room', 'z', -4, 6, 7.5),
  door('Guard room', 'Lockers', 'z', 6, 4, 5.5),
  door('Loading bay', 'Corridor', 'x', 2, -17, -15),
  door('Guard room', 'Corridor', 'x', 2, 2.5, 4),
  door('Lockers', 'Corridor', 'x', 2, 11, 12.5),
  door('Corridor', 'Main hall', 'x', -2, -13, -11),
  door('Corridor', 'Main hall', 'x', -2, -3, -1.5),
  door('Corridor', 'Packing', 'x', -2, 7, 8.5),
  door('Corridor', 'Records', 'x', -2, 17, 18.5),
  door('Main hall', 'Packing', 'z', 4, -11, -9.5),
  door('Packing', 'Records', 'z', 12, -7, -5.5),
  door('Main hall', 'Cold store', 'x', -16, -15, -13.5),
  door('Main hall', 'Boiler room', 'x', -16, -3, -1.5),
  door('Cold store', 'Boiler room', 'z', -8, -21, -19.5),
  door('Boiler room', 'Office', 'z', 6, -21, -19.5),
  door('Packing', 'Office', 'x', -16, 9, 10.5),
];

export const COMPOUND_ZONES = ROOMS.map((r, i) => ({ id: FIRST_ZONE + i, minX: r.x0 + EAST, maxX: r.x1 + EAST, minZ: r.z0, maxZ: r.z1 }));
export const COMPOUND_PORTALS = DOORS.map((d) => ({
  a: FIRST_ZONE + d.a, b: FIRST_ZONE + d.b, along: d.along,
  pos: d.along === 'x' ? d.pos : d.pos + EAST,
  min: d.along === 'x' ? d.min + EAST : d.min,
  max: d.along === 'x' ? d.max + EAST : d.max,
}));

export function roomAt(x: number, z: number): string {
  return ROOMS.find((r) => x - EAST >= r.x0 && x - EAST <= r.x1 && z >= r.z0 && z <= r.z1)?.name ?? '';
}

export function buildCompound(map: KillhouseMap, H: number): void {
  const { group, mats: m, physics } = map;
  const tint = (from: THREE.MeshStandardMaterial, color: number, more: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial => {
    const c = from.clone();
    c.color.setHex(color);
    c.setValues(more);
    return c;
  };
  const wall: Record<Finish, [THREE.Material, number]> = {
    yard: [tint(m.concreteCeil, 0x6b7378), 2.4],
    bare: [m.concreteWall, 2.4],
    block: [m.brickWall, 1.25],
    plaster: [tint(m.concreteWall, 0xb3a78e), 3.2],
    tile: [tint(m.brickWall, 0xaebfc2, { roughness: 0.55 }), 0.7],
    green: [tint(m.concreteWall, 0x8c9c8c), 2.8],
  };
  const skirting = m.darkSteel;
  const asphalt = tint(m.concreteFloor, 0x3f4345, { roughness: 0.95 });
  const carpet = tint(m.rubberMat, 0x7a5148);
  const lino = tint(m.concreteFloor, 0x9aa79c, { roughness: 0.6 });
  const officeCeil = tint(m.concreteWall, 0xa9a89f);
  const steelRed = tint(m.concreteCeil, 0xa24a35);
  const steelBlue = tint(m.concreteCeil, 0x3e6485);
  const steelGreen = tint(m.concreteCeil, 0x4e6e52);
  const white = tint(m.galvanized, 0xc9cdcb, { metalness: 0.25 });
  const card = new THREE.MeshStandardMaterial({ color: 0x9a7650, roughness: 0.95, bumpMap: m.concreteWall.map, bumpScale: 0.4 });
  const wrap = new THREE.MeshStandardMaterial({ color: 0x59636a, roughness: 0.5, metalness: 0.05 });
  const cloth = new THREE.MeshStandardMaterial({ color: 0x39434a, roughness: 1 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x0a0f12, roughness: 0.12, metalness: 0.4 });
  const screen = new THREE.MeshStandardMaterial({ color: 0x05080a, emissive: 0x4f87a8, emissiveIntensity: 0.7, roughness: 0.4 });
  const led = new THREE.MeshStandardMaterial({ color: 0x07140b, emissive: 0x35d27a, emissiveIntensity: 1.6 });

  type Surface = 'concrete' | 'plywood' | 'rubber' | 'metal';
  /** A box that stops bullets and, unless `walk` is set, people. */
  const block = (s: Surface, w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, tile: number, walk = false, cast = true): void => {
    map.solidBox(group, s, w, h, d, x + EAST, y, z, mat, tile, { cast });
    if (!walk) physics.addBox(x + EAST - w / 2, x + EAST + w / 2, y - h / 2, y + h / 2, z - d / 2, z + d / 2);
  };
  const deco = (w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, tile = 1): THREE.Mesh => map.decoBox(group, w, h, d, x + EAST, y, z, mat, tile);
  const tube = (r: number, len: number, x: number, y: number, z: number, axis: 'x' | 'y' | 'z', mat: THREE.Material): THREE.Mesh => {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, r > 0.2 ? 24 : 10), mat);
    if (axis === 'x') t.rotation.z = Math.PI / 2;
    if (axis === 'z') t.rotation.x = Math.PI / 2;
    t.position.set(x + EAST, y, z);
    group.add(t);
    return t;
  };

  // --- Floors, ceilings and walls ----------------------------------------
  for (const r of ROOMS) {
    const w = r.x1 - r.x0;
    const d = r.z1 - r.z0;
    const [cx, cz] = [(r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2];
    const office = r.finish === 'plaster';
    const outside = r.finish === 'yard';
    const floor = outside ? asphalt : r.finish === 'tile' || r.finish === 'green' ? lino : office ? carpet : m.concreteFloor;
    block('concrete', w, 0.25, d, cx, -0.125, cz, floor, office ? 1.4 : 3.2, true, false);
    if (!outside) block('concrete', w, 0.25, d, cx, H + 0.125, cz, office ? officeCeil : m.concreteCeil, 2, true, false);
    const [mat, tile] = wall[r.finish];
    for (const side of ['n', 's', 'w', 'e'] as const) {
      const alongX = side === 'n' || side === 's';
      const pos = { n: r.z0, s: r.z1, w: r.x0, e: r.x1 }[side];
      // Each room builds its own half of a shared wall, in its own finish.
      const at = pos + (side === 'n' || side === 'w' ? 1 : -1) * (HALF / 2);
      const high = outside ? (side === 'n' ? 5.4 : 3.4) : H;
      const surface = outside && side === 'n' ? 'metal' : 'concrete';
      const piece = (from: number, to: number, y0: number, y1: number, walk = false): void => {
        if (to - from < 0.01) return;
        const [mid, len, y, h] = [(from + to) / 2, to - from, (y0 + y1) / 2, y1 - y0];
        const own = outside && side !== 'n' ? m.concreteWall : mat;
        if (alongX) block(surface, len, h, HALF, mid, y, at, own, tile, walk, false);
        else block(surface, HALF, h, len, at, y, mid, own, tile, walk, false);
      };
      const gaps = DOORS.filter((o) => (ROOMS[o.a] === r || ROOMS[o.b] === r) && (o.along === 'x') === alongX && o.pos === pos).sort((p, q) => p.min - q.min);
      let from = alongX ? r.x0 : r.z0;
      const end = alongX ? r.x1 : r.z1;
      for (const g of [...gaps, null]) {
        const to = g ? g.min : end;
        piece(from, to, 0, high);
        if (to > from && !outside) {
          const [mid, len] = [(from + to) / 2, to - from];
          const face = at + (at > pos ? 1 : -1) * (HALF / 2 + 0.008);
          if (alongX) deco(len, 0.1, 0.016, mid, 0.05, face, skirting);
          else deco(0.016, 0.1, len, face, 0.05, mid, skirting);
        }
        if (g) {
          piece(g.min, g.max, g.high, high, true);
          from = g.max;
        }
      }
    }
  }

  // Steel frames, and a door leaf folded back against the wall.
  for (const [i, d] of DOORS.entries()) {
    const span = d.max - d.min;
    const mid = (d.min + d.max) / 2;
    const frame = d.high > 3 ? m.hazard : m.darkSteel;
    const put = (along: number, h: number, thick: number, at: number, y: number): void => {
      if (d.along === 'x') block('metal', along, h, thick, at, y, d.pos, frame, 0.5, true, false);
      else block('metal', thick, h, along, d.pos, y, at, frame, 0.5, true, false);
    };
    put(span + 0.12, 0.09, 0.3, mid, d.high);
    put(0.06, d.high, 0.3, d.min, d.high / 2);
    put(0.06, d.high, 0.3, d.max, d.high / 2);
    if (span > 1.6) continue;
    const leaf = new THREE.Group();
    const face = i % 2 ? 1 : -1;
    const off = d.pos + face * 0.17;
    if (d.along === 'x') leaf.position.set(d.max + EAST + span / 2 + 0.03, 0, off);
    else {
      leaf.position.set(off + EAST, 0, d.max + span / 2 + 0.03);
      leaf.rotation.y = Math.PI / 2;
    }
    group.add(leaf);
    map.solidBox(leaf, 'metal', span - 0.06, d.high - 0.08, 0.045, 0, d.high / 2, 0, m.doorPaint, 1, { cast: false });
    for (const s of [-1, 1]) {
      map.decoBox(leaf, 0.13, 0.03, 0.05, span / 2 - 0.16, 1.04, s * 0.05, m.steel, 0.4);
      map.decoBox(leaf, 0.26, 0.5, 0.012, 0, 1.6, s * 0.024, glass, 0.4);
    }
  }

  // --- Prop makers --------------------------------------------------------
  const container = (x: number, z: number, long: 'x' | 'z', mat: THREE.Material, y = 0): void => {
    const [w, d] = long === 'x' ? [6.06, 2.44] : [2.44, 6.06];
    block('metal', w, 2.5, d, x, y + 1.3, z, mat, 1.7);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) deco(0.16, 2.6, 0.16, x + sx * (w / 2 - 0.06), y + 1.3, z + sz * (d / 2 - 0.06), m.darkSteel);
      const [bw, bd] = long === 'x' ? [6.1, 0.14] : [0.14, 6.1];
      const [ox, oz] = long === 'x' ? [0, sx * (d / 2 - 0.05)] : [sx * (w / 2 - 0.05), 0];
      for (const h of [0.07, 2.54]) deco(bw, 0.14, bd, x + ox, y + h, z + oz, m.darkSteel);
      // Locking bars on the door end.
      for (const k of [0.3, 0.8]) {
        const [bx, bz] = long === 'x' ? [w / 2 + 0.03, sx * k] : [sx * k, d / 2 + 0.03];
        tube(0.02, 2.3, x + bx, y + 1.3, z + bz, 'y', m.galvanized);
      }
    }
  };
  const truck = (x: number, z: number): void => {
    // Backed up to the loading door, nose to the south.
    block('metal', 2.3, 2.3, 4.6, x, 1.95, z, white, 1.6);
    block('metal', 2.2, 1.9, 1.7, x, 1.35, z + 3.3, steelBlue, 1.6);
    block('metal', 0.9, 0.5, 6, x, 0.6, z + 0.9, m.darkSteel, 0.8);
    deco(2.0, 0.7, 0.04, x, 1.85, z + 4.16, glass);
    deco(2.22, 0.55, 0.9, x, 1.85, z + 3.4, glass);
    deco(2.3, 0.28, 0.12, x, 0.55, z + 4.2, m.darkSteel);
    for (const s of [-1, 1]) {
      deco(0.34, 0.2, 0.05, x + s * 0.8, 0.92, z + 4.17, m.galvanized);
      for (const dz of [-1.5, -0.6, 3.3]) tube(0.46, 0.3, x + s * 0.98, 0.46, z + dz, 'x', m.tire);
    }
    physics.addBox(x + EAST - 1.15, x + EAST + 1.15, 0, 1, z - 2.3, z + 4.2);
  };
  const rack = (x: number, z: number, long: number, seed: number): void => {
    // Pallet racking along x, stacked with cartons.
    for (const lx of [-long / 2, 0, long / 2]) for (const lz of [-0.5, 0.5]) deco(0.09, 3.1, 0.09, x + lx, 1.55, z + lz, steelBlue);
    for (const y of [0.12, 1.25, 2.4]) {
      for (const lz of [-0.5, 0.5]) deco(long, 0.1, 0.06, x, y, z + lz, m.hazard, 0.5);
      block('metal', long, 0.04, 1.0, x, y + 0.06, z, m.galvanized, 0.9, true, false);
      const n = Math.round(long / 0.95);
      for (let i = 0; i < n; i++) {
        const v = map.hash(seed + y * 9, i);
        if (y > 2 && v > 0.75) continue;
        const h = 0.62 + v * 0.36;
        map.solidBox(group, 'plywood', long / n - 0.07, h, 0.82 + 0.1 * v, x + EAST - long / 2 + (long / n) * (i + 0.5), y + 0.08 + h / 2, z, v > 0.62 ? wrap : card, 0.8, { rotY: (v - 0.5) * 0.08 });
      }
    }
    physics.addBox(x + EAST - long / 2, x + EAST + long / 2, 0, 2.3, z - 0.52, z + 0.52);
  };
  const desk = (x: number, z: number, yaw: number, pc = true): void => {
    const g = new THREE.Group();
    g.position.set(x + EAST, 0, z);
    g.rotation.y = yaw;
    group.add(g);
    map.solidBox(g, 'plywood', 1.7, 0.05, 0.8, 0, 0.75, 0, m.woodDark, 1.2);
    for (const s of [-1, 1]) map.solidBox(g, 'plywood', 0.42, 0.72, 0.72, s * 0.6, 0.36, 0, m.woodDark, 1);
    map.solidBox(g, 'plywood', 1.6, 0.5, 0.03, 0, 0.47, -0.36, m.woodDark, 1);
    for (const s of [-1, 1]) for (const y of [0.18, 0.4, 0.61]) map.decoBox(g, 0.14, 0.02, 0.02, s * 0.6, y, 0.37, m.steel);
    if (pc) {
      map.solidBox(g, 'metal', 0.58, 0.36, 0.035, -0.15, 1.08, -0.18, m.grilleDark, 1, { cast: false });
      map.decoBox(g, 0.53, 0.31, 0.01, -0.15, 1.08, -0.158, screen);
      map.decoBox(g, 0.05, 0.16, 0.05, -0.15, 0.84, -0.2, m.grilleDark);
      map.decoBox(g, 0.46, 0.02, 0.15, -0.12, 0.785, 0.1, m.grilleDark);
    }
    for (const [px, pz, r] of [[0.45, 0.05, 0.2], [0.58, -0.1, -0.3]]) {
      const sheet = map.decoBox(g, 0.21, 0.004, 0.297, px, 0.779, pz, m.paper);
      sheet.rotation.y = r;
    }
    map.addRotatedCollider(x + EAST, z, 1.7, 0.8, yaw, 0, 0.78);
  };
  const chair = (x: number, z: number, yaw: number): void => {
    const g = new THREE.Group();
    g.position.set(x + EAST, 0, z);
    g.rotation.y = yaw;
    group.add(g);
    map.solidBox(g, 'rubber', 0.48, 0.07, 0.46, 0, 0.47, 0, cloth, 1);
    map.solidBox(g, 'rubber', 0.44, 0.52, 0.06, 0, 0.8, 0.23, cloth, 1);
    map.decoBox(g, 0.05, 0.42, 0.05, 0, 0.24, 0, m.darkSteel);
    for (const a of [0, 1, 2]) map.decoBox(g, 0.56, 0.035, 0.05, 0, 0.05, 0, m.darkSteel).rotation.y = (a * Math.PI) / 3;
  };
  const cabinet = (x: number, z: number, yaw: number, n: number): void => {
    const g = new THREE.Group();
    g.position.set(x + EAST, 0, z);
    g.rotation.y = yaw;
    group.add(g);
    map.solidBox(g, 'metal', n * 0.47, 1.34, 0.6, 0, 0.67, 0, m.oliveMetal, 1);
    for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) {
      const cx = (i - (n - 1) / 2) * 0.47;
      map.decoBox(g, 0.43, 0.3, 0.015, cx, 0.19 + k * 0.325, 0.305, m.oliveMetal);
      map.decoBox(g, 0.12, 0.02, 0.03, cx, 0.27 + k * 0.325, 0.32, m.steel);
    }
    map.addRotatedCollider(x + EAST, z, n * 0.47, 0.6, yaw, 0, 1.34);
  };
  const server = (x: number, z: number, yaw: number): void => {
    const g = new THREE.Group();
    g.position.set(x + EAST, 0, z);
    g.rotation.y = yaw;
    group.add(g);
    map.solidBox(g, 'metal', 0.62, 2, 0.8, 0, 1, 0, m.grilleDark, 1);
    for (let i = 0; i < 11; i++) {
      map.decoBox(g, 0.54, 0.12, 0.02, 0, 0.24 + i * 0.158, 0.405, m.darkSteel);
      map.decoBox(g, 0.1, 0.016, 0.01, -0.18 + 0.1 * (i % 3), 0.24 + i * 0.158, 0.418, led);
    }
    map.addRotatedCollider(x + EAST, z, 0.62, 0.8, yaw, 0, 2);
  };
  const bunk = (x: number, z: number): void => {
    for (const y of [0.42, 1.35]) {
      block('rubber', 0.9, 0.16, 1.95, x, y, z, cloth, 1, true);
      deco(0.94, 0.06, 2, x, y - 0.11, z, m.oliveMetal);
      deco(0.6, 0.1, 0.34, x, y + 0.12, z - 0.72, m.paper);
    }
    for (const sx of [-0.45, 0.45]) for (const sz of [-1, 1]) deco(0.05, 1.8, 0.05, x + sx, 0.9, z + sz, m.oliveMetal);
    physics.addBox(x + EAST - 0.47, x + EAST + 0.47, 0, 1.5, z - 1, z + 1);
  };
  const sign = (title: string, sub: string, x: number, y: number, z: number, yaw: number, accent = '#9fb1bb', w = 1.4): void =>
    map.addSign(title, sub, accent, w, w * 0.32, x + EAST, y, z, yaw);
  const [S, N, E, W] = [0, Math.PI, Math.PI / 2, -Math.PI / 2];
  const X = (x: number): number => x + EAST;

  // --- Yard ---------------------------------------------------------------
  container(-16.5, 27, 'z', steelRed);
  container(-6.5, 24, 'x', steelBlue);
  container(-6.5, 24, 'x', steelGreen, 2.6);
  container(4.2, 28, 'z', steelGreen);
  container(12.5, 21.5, 'x', steelRed);
  container(17.6, 28.2, 'z', steelBlue);
  truck(-13, 16);
  map.addPallet(X(-2.5), 17.2, 0.2, 'crates');
  map.addPallet(X(5.5), 16.4, -0.1, 'crates');
  map.addPallet(X(-18.4), 19.5, 0.1, 'empty');
  map.addTireStack(X(8.6), 13, 4, 21);
  map.addTireStack(X(-19.2), 14, 3, 22);
  map.addDrum(X(-9.6), 13, 'red', 0.4);
  map.addDrum(X(-9), 13.5, 'blue', 0.2);
  map.addDrum(X(13.4), 14.2, 'red', 1);
  map.addBarricade(X(0.7), 20.4, 0.1, 2.2);
  map.addBarricade(X(9.8), 17.2, -0.4);
  map.addCrate(X(-3.8), 29.6, 1.1, 0.9, 1, 0.1);
  map.addCrate(X(18.8), 18.4, 1, 0.85, 1, -0.1, 0, true);
  for (const [x, z, s] of [[-8, 19, 3.2], [3, 22, 2.6], [15, 16, 2.8], [0, 30, 2.2]]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.7), m.puddle);
    p.rotation.x = -Math.PI / 2;
    p.position.set(X(x), 0.008, z);
    group.add(p);
  }
  // Perimeter wire.
  for (const [ax, az, bx, bz] of [[-19.8, 12, -19.8, 33], [19.8, 12, 19.8, 33], [-20, 32.8, 20, 32.8]]) {
    const n = 12;
    for (let i = 0; i <= n; i++) deco(0.05, 0.6, 0.05, ax + ((bx - ax) * i) / n, 3.7, az + ((bz - az) * i) / n, m.darkSteel);
    for (const y of [3.55, 3.75, 3.95]) map.strut(group, new THREE.Vector3(X(ax), y, az), new THREE.Vector3(X(bx), y, bz), 0.012, 0.012, m.galvanized);
  }
  // Main gate behind the start.
  for (const s of [-1, 1]) for (let i = 0; i < 12; i++) deco(0.05, 2.7, 0.05, s * (0.12 + i * 0.19), 1.4, 32.78, m.galvanized);
  for (const y of [0.15, 1.4, 2.7]) deco(4.8, 0.08, 0.08, 0, y, 32.76, m.darkSteel);
  sign('DEPOT 17', 'HARBOUR STORAGE  ·  DELIVERIES LEFT', 0.75, 3.05, 12.13, S, '#d8b258', 2.6);
  sign('STAFF', 'LOCKERS  ·  WASH ROOM', 16.75, 2.75, 12.13, S);

  // --- Loading bay --------------------------------------------------------
  map.addColumn(X(-9), 7.2);
  map.addPallet(X(-18.6), 10.4, 0, 'crates');
  map.addPallet(X(-18.6), 8.8, 0.1, 'crates');
  map.addPallet(X(-7), 10.6, -0.1, 'ammo');
  map.addCrate(X(-12.8), 6.4, 1.2, 1, 1.1, 0.2);
  map.addCrate(X(-12.7), 6.4, 0.8, 0.55, 0.7, -0.1, 1, true);
  map.addCrate(X(-5.2), 3.1, 1.1, 0.95, 1, 0, 0, true);
  map.addBarricade(X(-16.2), 5.6, 0.1);
  map.addDrum(X(-19.4), 3.2, 'blue', 0.3);
  map.addToolChest(X(-10.8), 2.5, S);
  map.addWorkbench(X(-8), 2.6, S, 2.2);
  map.addBreakerPanel(X(-19.88), 1.6, 5.6, E, 'MAINS', '400 V');
  sign('LOADING BAY', 'KEEP CLEAR', -10, 2.9, 2.13, S, '#d8b258', 1.8);

  // --- Guard room ---------------------------------------------------------
  desk(-1.6, 9.6, N);
  chair(-1.6, 10.6, 0.3);
  desk(4.7, 8.6, W, false);
  cabinet(-3.55, 3.6, E, 3);
  map.addNoticeBoard(X(5.88), 1.6, 9.8, W);
  bunk(5.3, 11);
  map.addCrate(X(0.4), 5.6, 1, 0.9, 0.9, 0.3);
  map.addLockerBank(X(-0.6), 2.38, S, 4);
  map.addAmmoCrate(X(-3.4), 11.5, S);
  sign('SECURITY', 'SIGN IN', 0.7, 2.85, 11.87, N);

  // --- Lockers ------------------------------------------------------------
  map.addLockerBank(X(9), 6.4, S, 6);
  map.addLockerBank(X(9), 5.9, N, 6);
  map.addLockerBank(X(14.6), 8.4, S, 6);
  map.addLockerBank(X(14.6), 7.9, N, 6);
  map.addLockerBank(X(8.4), 11.7, N, 7);
  block('plywood', 2.4, 0.06, 0.36, 9, 0.44, 8.4, m.plywood, 1, false);
  block('plywood', 2.4, 0.06, 0.36, 14.8, 0.44, 5.2, m.plywood, 1, false);
  for (const s of [-1, 1]) for (const [x, z] of [[9, 8.4], [14.8, 5.2]]) deco(0.06, 0.42, 0.3, x + s, 0.21, z, m.darkSteel);
  for (let i = 0; i < 4; i++) {
    block('concrete', 0.5, 0.16, 0.42, 19.6, 0.85, 3.2 + i * 0.95, white, 1, true);
    deco(0.02, 0.5, 0.4, 19.86, 1.55, 3.2 + i * 0.95, glass);
    tube(0.02, 0.16, 19.72, 1.0, 3.2 + i * 0.95, 'y', m.steel);
  }
  map.addFloorDrain(X(18.4), 5);

  // --- Corridor -----------------------------------------------------------
  map.addCrate(X(-8), -1.3, 1, 0.9, 0.9, 0.1);
  map.addCrate(X(-7.8), -1.35, 0.7, 0.5, 0.65, -0.2, 0.9, true);
  map.addBarricade(X(5.6), 0.9, E, 1.7);
  map.addPallet(X(14.6), 1.2, 0, 'crates');
  map.addLockerBank(X(-3.4), 1.64, N, 3);
  map.addTireStack(X(-19.3), -1.3, 3, 23);
  map.addExtinguisher(X(0.5), 1.4, 1.87, N);
  map.addBreakerPanel(X(10), 1.6, -1.88, S, 'LIGHTING', 'NORTH SIDE');
  for (const z of [-1.5, 1.6]) tube(0.05, 39.6, 0, 3.3, z, 'x', z > 0 ? m.drumRed : m.galvanized);
  sign('MAIN HALL', '', -12, 2.85, -1.87, S);
  sign('RECORDS', 'NO ENTRY', 17.75, 2.85, -1.87, S, '#d65a3a');
  sign('PACKING', '', 7.75, 2.85, -1.87, S);

  // --- Main hall ----------------------------------------------------------
  rack(-15.6, -6.2, 5.6, 31);
  rack(-6.6, -6.2, 5.6, 32);
  rack(-15.6, -10.4, 5.6, 33);
  rack(-6.6, -10.4, 5.6, 34);
  for (const [x, z] of [[-11, -8.3], [-1.4, -8.3], [-11, -13.4]]) map.addColumn(X(x), z);
  map.addPallet(X(1.8), -5.2, 0.1, 'crates');
  map.addPallet(X(-18.6), -3.4, 0, 'crates');
  map.addPallet(X(-6.4), -13.6, 0.1, 'crates');
  map.addCrate(X(0.6), -12.8, 1.3, 1.05, 1.2, 0.1);
  map.addCrate(X(-9.4), -3.6, 1.1, 0.95, 1, -0.15, 0, true);
  map.addBarricade(X(1.6), -9, 0.4, 2);
  map.addBarricade(X(-17.4), -13.2, 0, 2);
  map.addDrum(X(3.4), -15.3, 'red', 0.1);
  map.addDrum(X(2.7), -15.4, 'blue', 0.6);
  map.addDrum(X(-19.4), -8.2, 'red', 0.3);
  map.addAmmoCrate(X(3.5), -7.2, W);
  for (const z of [-4, -8.3, -12.6]) {
    deco(23.8, 0.2, 0.1, -8, 3.42, z, m.darkSteel);
    deco(23.8, 0.05, 0.22, -8, 3.32, z, m.darkSteel);
  }
  for (const [x, s] of [[-12.4, 1], [-3.4, 2]]) map.addHangingChain(X(x), -8.3, 3.3, 14, s);
  sign('AISLE A', '', -19.87, 2.6, -6.2, E, '#d8b258', 1.2);
  sign('AISLE B', '', -19.87, 2.6, -10.4, E, '#d8b258', 1.2);

  // --- Packing ------------------------------------------------------------
  for (const z of [-5.4, -8.4, -13]) {
    block('metal', 2.6, 0.05, 1, 8.2, 0.9, z, m.galvanized, 0.9, false);
    for (const sx of [-1.2, 1.2]) for (const sz of [-0.42, 0.42]) deco(0.05, 0.88, 0.05, 8.2 + sx, 0.44, z + sz, m.steel);
    // Turned on its side: a table nobody can see or shoot under.
    block('metal', 2.4, 0.7, 0.04, 8.2, 0.5, z - 0.4, m.galvanized, 0.9, false, false);
    for (let i = 0; i < 7; i++) {
      const v = map.hash(z, i);
      block('plywood', 0.24, 0.1 + 0.08 * v, 0.16, 7.15 + i * 0.34, 0.98 + 0.04 * v, z + (v - 0.5) * 0.4, v > 0.5 ? wrap : card, 0.5, true, false);
    }
  }
  map.addShelving(X(4.4), -5.4, E, 3, 41);
  map.addShelving(X(11.6), -11.6, W, 3.4, 42);
  map.addCrate(X(5.2), -14.8, 1, 0.9, 1, 0.1);
  map.addCrate(X(11.2), -3.2, 0.9, 0.8, 0.9, 0.1, 0, true);

  // --- Records ------------------------------------------------------------
  for (const z of [-9.4, -11.6, -13.8]) {
    map.addShelving(X(15.2), z, S, 3.6, 50 - z);
    // Files fill these, so nothing sees through.
    block('plywood', 3.5, 1.9, 0.1, 15.2, 1.0, z, m.woodDark, 1, true);
  }
  desk(18.6, -8.6, W);
  chair(17.6, -8.6, W);
  for (const x of [13, 13.7, 14.4]) server(x, -2.7, N);
  cabinet(19.6, -12.6, W, 5);
  map.addCrate(X(15.4), -5.4, 1, 0.85, 0.9, 0.2);
  map.addVentGrille(X(16), 2.7, -15.88, S);

  // --- Cold store ---------------------------------------------------------
  for (const z of [-18.2, -21.8]) {
    tube(0.03, 9, -14.6, 2.7, z, 'x', m.steel);
    for (let i = 0; i < 6; i++) {
      const x = -18.4 + i * 1.5 + map.hash(z, i) * 0.4;
      map.addHangingChain(X(x), z, 2.7, 6, i);
      const sack = tube(0.23, 1.15, x, 1.75, z, 'y', wrap);
      map.addSolid(sack, 'rubber');
    }
  }
  map.addPallet(X(-18.8), -23, 0, 'crates');
  map.addPallet(X(-9.4), -23.2, 0.1, 'crates');
  map.addCrate(X(-12.2), -20, 1.4, 1, 1.1, 0.1);
  map.addCrate(X(-17.6), -20, 1, 0.9, 1, -0.2, 0, true);
  map.addFloorDrain(X(-14), -20);
  for (let i = 0; i < 9; i++) deco(0.14, 2.25, 0.008, -14.92 + i * 0.167, 1.16, -16.2 - 0.02 * (i % 2), glass);
  sign('COLD STORE', 'KEEP DOOR CLOSED', -14.25, 2.8, -15.87, S);

  // --- Boiler room --------------------------------------------------------
  for (const [x, z] of [[-5.6, -22.2], [-3, -22.2]]) {
    const tank = tube(0.85, 2.5, x, 1.4, z, 'y', m.galvanized);
    map.addSolid(tank, 'metal');
    for (const y of [0.5, 1.4, 2.3]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.025, 6, 28), m.darkSteel);
      band.rotation.x = Math.PI / 2;
      band.position.set(X(x), y, z);
      group.add(band);
    }
    physics.addBox(X(x) - 0.75, X(x) + 0.75, 0, 2.65, z - 0.75, z + 0.75);
    tube(0.09, 0.9, x, 3.08, z, 'y', m.drumRed);
  }
  for (const [y, z, r] of [[3.1, -22.2, 0.09], [2.9, -17, 0.06], [3.15, -17.25, 0.06], [2.7, -23.7, 0.05]]) tube(r, 13.8, -1, y, z, 'x', r > 0.08 ? m.drumRed : m.galvanized);
  map.addCrate(X(2.6), -18, 1.2, 1, 1, 0.1);
  map.addBarricade(X(0.6), -20.6, E + 0.2, 1.8);
  map.addToolChest(X(-7.5), -18, E);
  map.addDrum(X(5.4), -23.3, 'red', 0.2);
  map.addDrum(X(4.7), -23.4, 'red', 0.7);
  map.addVentGrille(X(1.6), 2.6, -23.88, S, 1.4, 0.7);

  // --- Office -------------------------------------------------------------
  desk(16.4, -21, W);
  chair(17.6, -21, W);
  desk(9.4, -22.6, S, false);
  cabinet(13, -23.6, S, 6);
  block('metal', 0.9, 1.3, 0.8, 19.4, 0.65, -23.4, m.darkSteel, 0.8);
  tube(0.09, 0.06, 19.4, 0.8, -22.97, 'z', m.steel);
  block('rubber', 2.2, 0.42, 0.9, 13.6, 0.24, -17, cloth, 1);
  block('rubber', 2.2, 0.5, 0.22, 13.6, 0.7, -16.55, cloth, 1);
  block('plywood', 1.1, 0.4, 0.6, 13.6, 0.22, -18.6, m.woodDark, 1);
  map.addLockerBank(X(19.7), -18.4, W, 4);
  map.addAmmoCrate(X(7), -17, E);

  // --- Lights -------------------------------------------------------------
  const lamp = (x: number, z: number, color: number, power: number, mode: 0 | 1 | 2 = 0, y = H): void => map.addLamp(X(x), z, color, power, mode, Math.abs(x * 0.37 + z * 0.61) + 1, 0, y);
  const [warm, cool, red] = [0xffcf9c, 0xdce8f2, 0xff5238];
  for (const [x, z] of [[-9.8, 12.5], [6, 12.5], [18.6, 12.5]]) {
    lamp(x, z + 0.3, warm, 15, 0, 4.4);
    deco(0.06, 0.06, 0.7, x, 4.4, z, m.darkSteel);
  }
  for (const [x, z] of [[1.9, 24.4], [-11.6, 29.4], [9.6, 29]]) {
    // Yard posts.
    tube(0.06, 4.6, x, 2.3, z, 'y', m.darkSteel);
    physics.addBox(X(x) - 0.08, X(x) + 0.08, 0, 4.6, z - 0.08, z + 0.08);
    deco(0.06, 0.06, 0.6, x, 4.6, z - 0.28, m.darkSteel);
    lamp(x, z - 0.55, cool, 13, x === 1.9 ? 1 : 0, 4.6);
  }
  lamp(-13, 8.6, warm, 12);
  lamp(-6.6, 5.2, cool, 9, 2);
  lamp(0.8, 7.6, warm, 11);
  lamp(9.6, 9.4, cool, 10, 1);
  lamp(16.6, 4.6, cool, 9);
  lamp(-14, 0, cool, 8, 2);
  lamp(-1, 0, cool, 9);
  lamp(14, 0, warm, 8, 1);
  lamp(-11, -4.2, warm, 11);
  lamp(-1.6, -5.6, cool, 10, 1);
  lamp(-11, -12.2, cool, 9, 2);
  lamp(-1.4, -13.4, warm, 11);
  lamp(8.2, -6.6, cool, 12);
  lamp(8.2, -12.6, cool, 10, 1);
  lamp(16.4, -6.4, warm, 10);
  lamp(17.8, -12, warm, 8, 2);
  lamp(-14, -20, cool, 11);
  lamp(-1.6, -19.4, red, 10);
  lamp(3.6, -21.6, red, 7, 1);
  lamp(15.8, -20, warm, 12);
  lamp(9.4, -19.6, warm, 8);
}
