import * as THREE from 'three';
import { EAST } from '../net/shared';
import type { KillhouseMap } from './KillhouseMap';
import type { Props } from './Props';

// Harrow Court, a run-down block of flats: the campaign's map. It stands in the
// same world as the range, far to the east, so bullets, destruction, room
// culling and preloading all work there as they are. Coordinates below are its
// own: x is shifted by EAST, north is -z.

export { EAST };
const FIRST_ZONE = 14;
const DOOR_H = 2.12;
const HALF = 0.11;
const FLAT = 2.7;

/** What gets drawn together. Fifteen on top of the range's fourteen; the masks hold 31. */
const ZONES: [string, number, number, number, number][] = [
  ['street', -20, 20, 16, 33],
  ['alley', -20, -15, -12, 16],
  ['court', -20, 20, -24, -12],
  ['corridor', -15, 20, 1, 3.4],
  ['lobby', -1, 6, 3.4, 16],
  ['1w', -15, -7.5, 3.4, 16],
  ['1e', -7.5, -1, 3.4, 16],
  ['2w', 6, 12.5, 3.4, 16],
  ['2e', 12.5, 20, 3.4, 16],
  ['cellar', -15, -9, -12, 1],
  ['3w', -9, -2.5, -12, 1],
  ['3e', -2.5, 4, -12, 1],
  ['back', 4, 6.5, -12, 1],
  ['4w', 6.5, 13.5, -12, 1],
  ['4e', 13.5, 20, -12, 1],
];

type Finish = 'outside' | 'hall' | 'cream' | 'green' | 'red' | 'blue' | 'kitchen' | 'bath' | 'bare';
export interface Room {
  name: string;
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  finish: Finish;
  high: number;
}
const room = (name: string, x0: number, x1: number, z0: number, z1: number, finish: Finish, high = FLAT): Room => ({ name, x0, x1, z0, z1, finish, high });

/** Rooms fill their zones without gaps and share their walls. */
export const ROOMS: Room[] = [
  room('Street', -20, 20, 16, 33, 'outside', 6),
  room('Alley', -20, -15, -12, 16, 'outside', 6),
  room('Back court', -20, 20, -24, -12, 'outside', 4),
  room('Corridor', -15, 20, 1, 3.4, 'hall'),
  room('Lobby', -1, 6, 3.4, 16, 'hall', 3.3),
  room('Flat 1 living room', -15, -7.5, 9, 16, 'cream'),
  room('Flat 1 bedroom', -15, -10, 3.4, 9, 'blue'),
  room('Flat 1 bathroom', -10, -7.5, 3.4, 9, 'bath'),
  room('Flat 1 hall', -7.5, -1, 3.4, 9.5, 'cream'),
  room('Flat 1 kitchen', -7.5, -1, 9.5, 16, 'kitchen'),
  room('Flat 2 kitchen', 6, 12.5, 3.4, 9, 'kitchen'),
  room('Flat 2 back bedroom', 6, 12.5, 9, 16, 'red'),
  room('Flat 2 living room', 12.5, 20, 8.5, 16, 'green'),
  room('Flat 2 bathroom', 12.5, 15, 3.4, 8.5, 'bath'),
  room('Flat 2 bedroom', 15, 20, 3.4, 8.5, 'blue'),
  room('Laundry', -15, -9, -5, 1, 'bath'),
  room('Boiler room', -15, -9, -12, -5, 'bare', 3.4),
  room('Flat 3 living room', -9, -2.5, -5.5, 1, 'red'),
  room('Flat 3 bedroom', -9, -2.5, -12, -5.5, 'cream'),
  room('Flat 3 kitchen', -2.5, 4, -4.5, 1, 'kitchen'),
  room('Flat 3 bathroom', -2.5, 0, -12, -4.5, 'bath'),
  room('Flat 3 small room', 0, 4, -12, -4.5, 'green'),
  room('Back hall', 4, 6.5, -12, 1, 'hall'),
  room('Flat 4 living room', 6.5, 13.5, -5, 1, 'green'),
  room('Flat 4 office', 6.5, 13.5, -12, -5, 'cream'),
  room('Flat 4 bedroom', 13.5, 20, -5.5, 1, 'red'),
  room('Flat 4 workshop', 13.5, 20, -12, -5.5, 'bare'),
];
const at = (name: string): number => {
  const i = ROOMS.findIndex((r) => r.name === name);
  if (i < 0) throw new Error(`No room called ${name}`);
  return i;
};
const zoneOf = (r: Room): number => ZONES.findIndex(([, x0, x1, z0, z1]) => r.x0 >= x0 && r.x1 <= x1 && r.z0 >= z0 && r.z1 <= z1);

/** open: no door at all. flat: a flat's front door. steel: to the outside. */
export type DoorKind = 'open' | 'wood' | 'flat' | 'steel';
export interface Doorway {
  a: number;
  b: number;
  /** 'x': an opening in a wall along x at z = pos, from min to max. 'z' the other way. */
  along: 'x' | 'z';
  pos: number;
  min: number;
  max: number;
  high: number;
  kind: DoorKind;
}
const door = (a: string, b: string, along: 'x' | 'z', pos: number, min: number, kind: DoorKind = 'wood', max = min + 1, high = DOOR_H): Doorway => ({ a: at(a), b: at(b), along, pos, min, max, high, kind });
export const DOORWAYS: Doorway[] = [
  door('Street', 'Alley', 'x', 16, -19.8, 'open', -15.2, 6),
  door('Back court', 'Alley', 'x', -12, -19.8, 'open', -15.2, 4),
  door('Street', 'Lobby', 'x', 16, 2, 'steel'),
  door('Alley', 'Corridor', 'z', -15, 1.7, 'steel'),
  door('Back court', 'Back hall', 'x', -12, 4.75, 'steel'),
  door('Back court', 'Boiler room', 'x', -12, -12.5, 'steel'),
  door('Corridor', 'Lobby', 'x', 3.4, 1, 'open', 3.6, 2.4),
  door('Corridor', 'Back hall', 'x', 1, 4.6, 'open', 5.9, 2.4),
  door('Corridor', 'Flat 1 hall', 'x', 3.4, -5, 'flat'),
  door('Corridor', 'Flat 2 kitchen', 'x', 3.4, 8.5, 'flat'),
  door('Corridor', 'Flat 3 living room', 'x', 1, -7, 'flat'),
  door('Corridor', 'Flat 4 living room', 'x', 1, 10, 'flat'),
  door('Corridor', 'Laundry', 'x', 1, -12.5),
  door('Laundry', 'Boiler room', 'x', -5, -11),
  door('Back hall', 'Flat 3 kitchen', 'z', 4, -2),
  door('Back hall', 'Flat 4 office', 'z', 6.5, -9),
  door('Flat 1 hall', 'Flat 1 kitchen', 'x', 9.5, -4.5, 'open', -3.2, 2.3),
  door('Flat 1 hall', 'Flat 1 bathroom', 'z', -7.5, 4.5),
  door('Flat 1 kitchen', 'Flat 1 living room', 'z', -7.5, 11.5),
  door('Flat 1 living room', 'Flat 1 bedroom', 'x', 9, -13.5),
  door('Flat 1 bedroom', 'Flat 1 bathroom', 'z', -10, 6.5),
  door('Flat 2 kitchen', 'Flat 2 back bedroom', 'x', 9, 7.5),
  door('Flat 2 kitchen', 'Flat 2 bathroom', 'z', 12.5, 5),
  door('Flat 2 back bedroom', 'Flat 2 living room', 'z', 12.5, 12),
  door('Flat 2 living room', 'Flat 2 bedroom', 'x', 8.5, 17),
  door('Flat 2 living room', 'Flat 2 bathroom', 'x', 8.5, 13.2),
  door('Flat 3 living room', 'Flat 3 kitchen', 'z', -2.5, -2.4, 'open', -1.1, 2.3),
  door('Flat 3 living room', 'Flat 3 bedroom', 'x', -5.5, -8),
  door('Flat 3 kitchen', 'Flat 3 bathroom', 'x', -4.5, -1.8),
  door('Flat 3 kitchen', 'Flat 3 small room', 'x', -4.5, 2),
  door('Flat 3 bedroom', 'Flat 3 bathroom', 'z', -2.5, -9),
  door('Flat 4 living room', 'Flat 4 office', 'x', -5, 11),
  door('Flat 4 living room', 'Flat 4 bedroom', 'z', 13.5, -3),
  door('Flat 4 bedroom', 'Flat 4 workshop', 'x', -5.5, 16),
  door('Flat 4 office', 'Flat 4 workshop', 'z', 13.5, -9.5),
];

export const BLOCK_ZONES = ZONES.map(([, x0, x1, z0, z1], i) => ({ id: FIRST_ZONE + i, minX: x0 + EAST, maxX: x1 + EAST, minZ: z0, maxZ: z1 }));
/** `door`: which of DOORWAYS can shut this one. */
export const BLOCK_PORTALS = DOORWAYS.flatMap((d, i) => {
  const [a, b] = [zoneOf(ROOMS[d.a]), zoneOf(ROOMS[d.b])];
  const off = d.along === 'x' ? 0 : EAST;
  const slide = d.along === 'x' ? EAST : 0;
  return a === b ? [] : [{ a: FIRST_ZONE + a, b: FIRST_ZONE + b, along: d.along, pos: d.pos + off, min: d.min + slide, max: d.max + slide, door: i }];
});

export function roomAt(x: number, z: number): string {
  return ROOMS.find((r) => x - EAST >= r.x0 && x - EAST <= r.x1 && z >= r.z0 && z <= r.z1)?.name ?? '';
}

// --- Painted surfaces ------------------------------------------------------

function painted(size: number, metres: number, draw: (c: CanvasRenderingContext2D, s: number) => void, more: THREE.MeshStandardMaterialParameters = {}): [THREE.MeshStandardMaterial, number] {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const c = canvas.getContext('2d')!;
  draw(c, size);
  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return [new THREE.MeshStandardMaterial({ map, roughness: 0.92, metalness: 0, ...more }), metres];
}
const rnd = (a: number, b: number): number => a + Math.random() * (b - a);
/** Years of hands, damp and smoke. Wraps round at the edges. */
function grime(c: CanvasRenderingContext2D, s: number, strength: number): void {
  for (let i = 0; i < 26; i++) {
    const [x, y, r] = [rnd(0, s), rnd(0, s), rnd(s * 0.06, s * 0.3)];
    for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
      const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
      g.addColorStop(0, `rgba(${i % 4 ? '38,30,18' : '210,205,190'},${strength * rnd(0.3, 1)})`);
      g.addColorStop(1, 'rgba(38,30,18,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, s, s);
    }
  }
  for (let i = 0; i < s * 3; i++) {
    c.fillStyle = `rgba(${i % 2 ? '255,255,250' : '15,12,8'},${rnd(0.01, 0.07)})`;
    c.fillRect(rnd(0, s), rnd(0, s), rnd(1, 3), rnd(1, 4));
  }
}
/** Old wallpaper: stripes with a small figure between them. */
const paper = (ground: string, stripe: string, figure: string): [THREE.MeshStandardMaterial, number] => painted(512, 1.5, (c, s) => {
  c.fillStyle = ground;
  c.fillRect(0, 0, s, s);
  const step = s / 8;
  for (let i = 0; i < 8; i++) {
    c.fillStyle = stripe;
    c.globalAlpha = i % 2 ? 0.5 : 0.22;
    c.fillRect(i * step, 0, step * 0.5, s);
    c.globalAlpha = 0.55;
    c.strokeStyle = c.fillStyle = figure;
    for (let k = 0; k < 6; k++) {
      const [x, y] = [i * step + step * 0.75, ((k + (i % 2) / 2) * s) / 6 + 20];
      c.beginPath();
      for (let p = 0; p < 5; p++) c.ellipse(x + Math.cos(p * 1.257) * 6, y + Math.sin(p * 1.257) * 6, 4.6, 2.6, p * 1.257, 0, 7);
      c.fill();
      c.beginPath();
      c.moveTo(x, y + 6);
      c.quadraticCurveTo(x + 8, y + 18, x - 2, y + 30);
      c.stroke();
    }
  }
  c.globalAlpha = 1;
  grime(c, s, 0.2);
});
const tiles = (tone: string, grout: string, n: number, metres: number, second = tone, rough = 0.45): [THREE.MeshStandardMaterial, number] => painted(512, metres, (c, s) => {
  c.fillStyle = grout;
  c.fillRect(0, 0, s, s);
  const t = s / n;
  for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) {
    c.fillStyle = (i + k) % 2 ? tone : second;
    c.fillRect(i * t + 1.5, k * t + 1.5, t - 3, t - 3);
    c.fillStyle = `rgba(0,0,0,${rnd(0, 0.1)})`;
    c.fillRect(i * t + 1.5, k * t + 1.5, t - 3, t - 3);
  }
  grime(c, s, 0.16);
}, { roughness: rough });
const boards = (): [THREE.MeshStandardMaterial, number] => painted(512, 1.8, (c, s) => {
  const rows = 12;
  for (let i = 0; i < rows; i++) {
    const cut = rnd(0.2, 0.8) * s;
    for (const [x, w] of [[0, cut], [cut, s - cut]]) {
      const v = rnd(0.75, 1.1);
      c.fillStyle = `rgb(${96 * v},${64 * v},${40 * v})`;
      c.fillRect(x + 1, (i * s) / rows + 1, w - 2, s / rows - 2);
      c.strokeStyle = 'rgba(30,16,8,0.25)';
      for (let g = 0; g < 5; g++) {
        const y = (i * s) / rows + rnd(3, s / rows - 3);
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + w, y + rnd(-2, 2));
        c.stroke();
      }
    }
  }
  grime(c, s, 0.2);
}, { roughness: 0.62 });
const plaster = (tone: string, dado?: string): [THREE.MeshStandardMaterial, number] => painted(512, 3, (c, s) => {
  c.fillStyle = tone;
  c.fillRect(0, 0, s, s);
  if (dado) {
    c.fillStyle = dado;
    c.fillRect(0, 0, s, s);
  }
  grime(c, s, 0.3);
  c.strokeStyle = 'rgba(20,16,10,0.35)';
  for (let i = 0; i < 4; i++) {
    let [x, y] = [rnd(0, s), rnd(0, s)];
    c.beginPath();
    c.moveTo(x, y);
    for (let k = 0; k < 9; k++) c.lineTo((x += rnd(-14, 14)), (y += rnd(4, 22)));
    c.stroke();
  }
});

/** What furniture is made of, for bullets. Anything not here is wood. */
const MADE: Record<string, 'metal' | 'rubber' | 'concrete'> = Object.fromEntries([
  ...['skip', 'skip2', 'panel', 'car', 'files', 'extinguisher', 'fridge', 'stove', 'cabinet', 'bicycle', 'barrels', 'bath', 'boiler', 'pipe', 'pipebend', 'radiator', 'generator', 'streetlamp', 'washer', 'cctv', 'bulkhead'].map((n) => [n, 'metal']),
  ...['bed', 'bags', 'armchair', 'sofa', 'loveseat', 'armchair2', 'sofa2', 'officechair', 'rubbish', 'carpet', 'boxes'].map((n) => [n, 'rubber']),
  ...['basin', 'toilet', 'sink', 'barrier'].map((n) => [n, 'concrete']),
]);
const [S, N, E, W] = [0, Math.PI, Math.PI / 2, -Math.PI / 2];

export function buildBlock(map: KillhouseMap, props: Props): void {
  const { group, mats: m, physics } = map;
  const X = (x: number): number => x + EAST;
  const tint = (from: THREE.MeshStandardMaterial, color: number, more: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial => {
    const c = from.clone();
    c.color.setHex(color);
    c.setValues(more);
    return c;
  };
  const brick: [THREE.Material, number] = [tint(m.brickWall, 0x8c5a48), 1.1];
  const wall: Record<Finish, [THREE.Material, number]> = {
    outside: brick,
    hall: plaster('#8a8d7c'),
    cream: paper('#b5a888', '#8f7d5a', '#7a5a3c'),
    green: paper('#7f8f76', '#5d7058', '#c3bf9a'),
    red: paper('#8e5d50', '#6d3f38', '#c8a27c'),
    blue: paper('#7d8c99', '#5e6f80', '#c5c7bd'),
    kitchen: plaster('#b0a67e'),
    bath: tiles('#9fb0ac', '#5f6a67', 10, 1.5, '#a7b8b2'),
    bare: [m.concreteWall, 2.4],
  };
  const wood = boards();
  const lino = tiles('#8b7f66', '#5a5244', 4, 1.6, '#5f6d63', 0.55);
  const floor: Record<Finish, [THREE.Material, number]> = {
    outside: [tint(m.concreteFloor, 0x3f4345, { roughness: 0.95 }), 3.2],
    hall: tiles('#7d7869', '#4c483f', 5, 2, '#6b675c', 0.6),
    cream: wood, green: wood, red: wood, blue: wood,
    kitchen: lino,
    bath: tiles('#8e9a98', '#56605e', 8, 1.6, '#c0c6c0', 0.4),
    bare: [m.concreteFloor, 3.2],
  };
  const ceiling = plaster('#a19c8c');
  const skirting = tint(m.woodDark, 0x9a8a72);
  const trim = tint(m.concreteWall, 0x8d8f8b);
  const glassDark = new THREE.MeshStandardMaterial({ color: 0x0a0f12, roughness: 0.12, metalness: 0.4 });
  const glassLit = new THREE.MeshStandardMaterial({ color: 0x3a2c18, emissive: 0xffb765, emissiveIntensity: 0.55, roughness: 0.6 });
  const glassTv = new THREE.MeshStandardMaterial({ color: 0x2a3138, emissive: 0x7fa6c8, emissiveIntensity: 0.25, roughness: 0.6 });
  // The one car model is red; ours are black.
  const patrol = (props.get('car')!.material as THREE.MeshStandardMaterial).clone();
  patrol.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.rgb = vec3(dot(diffuseColor.rgb, vec3(0.1, 0.7, 0.2)));');
  };

  type Surface = 'concrete' | 'plywood' | 'rubber' | 'metal';
  /** A box that stops bullets and, unless `walk` is set, people. */
  const block = (s: Surface, w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, tile: number, walk = false, cast = true): void => {
    map.solidBox(group, s, w, h, d, X(x), y, z, mat, tile, { cast });
    if (!walk) physics.addBox(X(x) - w / 2, X(x) + w / 2, y - h / 2, y + h / 2, z - d / 2, z + d / 2);
  };
  const deco = (w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material, tile = 1): THREE.Mesh => map.decoBox(group, w, h, d, X(x), y, z, mat, tile);

  // --- Floors, ceilings and walls ----------------------------------------
  for (const r of ROOMS) {
    const [w, d] = [r.x1 - r.x0, r.z1 - r.z0];
    const [cx, cz] = [(r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2];
    const outside = r.finish === 'outside';
    const [fm, ft] = floor[r.finish];
    block('concrete', w, 0.25, d, cx, -0.125, cz, fm, ft, true, false);
    if (!outside) block('concrete', w, 0.25, d, cx, r.high + 0.125, cz, r.finish === 'bare' ? m.concreteCeil : ceiling[0], ceiling[1], true, false);
    const [mat, tile] = wall[r.finish];
    for (const side of ['n', 's', 'w', 'e'] as const) {
      const alongX = side === 'n' || side === 's';
      const pos = { n: r.z0, s: r.z1, w: r.x0, e: r.x1 }[side];
      const inward = side === 'n' || side === 'w' ? 1 : -1;
      // Each room builds its own half of a shared wall, in its own finish.
      const mid = pos + inward * (HALF / 2);
      const piece = (from: number, to: number, y0: number, y1: number, walk = false): void => {
        if (to - from < 0.01) return;
        const [c, len, y, h] = [(from + to) / 2, to - from, (y0 + y1) / 2, y1 - y0];
        if (alongX) block('concrete', len, h, HALF, c, y, mid, mat, tile, walk, false);
        else block('concrete', HALF, h, len, mid, y, c, mat, tile, walk, false);
      };
      const gaps = DOORWAYS.filter((o) => (ROOMS[o.a] === r || ROOMS[o.b] === r) && (o.along === 'x') === alongX && o.pos === pos).sort((p, q) => p.min - q.min);
      let from = alongX ? r.x0 : r.z0;
      const end = alongX ? r.x1 : r.z1;
      for (const g of [...gaps, null]) {
        const to = g ? g.min : end;
        piece(from, to, 0, r.high);
        if (to > from && !outside) {
          const [c, len] = [(from + to) / 2, to - from];
          const strip = (high: number, thick: number, y: number, what: THREE.Material): void => {
            const face = pos + inward * (HALF + thick / 2);
            if (alongX) deco(len, high, thick, c, y, face, what);
            else deco(thick, high, len, face, y, c, what);
          };
          strip(0.11, 0.018, 0.055, skirting);
          // The hallways are painted dark to shoulder height, as such places are.
          if (r.finish === 'hall') {
            strip(1.25, 0.006, 0.735, hallPaint);
            strip(0.045, 0.02, 1.38, skirting);
          }
        }
        if (g) {
          if (g.high < r.high - 0.01) piece(g.min, g.max, g.high, r.high, true);
          from = g.max;
        }
      }
    }
  }

  // --- Things -------------------------------------------------------------
  const size = (name: string): THREE.Vector3 => props.get(name)!.geometry.boundingBox!.getSize(new THREE.Vector3());
  /** One piece of furniture. `y` lifts it; `walk` lets people through. */
  const put = (name: string, x: number, z: number, yaw = 0, y = 0, walk = false, paint?: THREE.Material): void => {
    const from = props.get(name);
    if (!from) throw new Error(`No prop called ${name}`);
    const o = new THREE.Mesh(from.geometry, paint ?? from.material);
    o.position.set(X(x), y, z);
    o.rotation.y = yaw;
    group.add(o);
    map.addSolid(o, MADE[name] ?? 'plywood');
    if (walk) return;
    const s = size(name);
    // A hair smaller than it looks, so nobody hangs on a corner they cannot see.
    map.addRotatedCollider(X(x), z, s.x - 0.04, s.z - 0.04, yaw, y, y + s.y);
  };
  /** Against a wall of a room, facing into it. `along` is where on that wall. */
  const by = (place: string, side: 'n' | 's' | 'w' | 'e', along: number, name: string, y = 0, walk = false, gap = 0.03): void => {
    const r = ROOMS[at(place)];
    const deep = HALF + gap + size(name).z / 2;
    if (side === 'n') put(name, along, r.z0 + deep, S, y, walk);
    else if (side === 's') put(name, along, r.z1 - deep, N, y, walk);
    else if (side === 'w') put(name, r.x0 + deep, along, E, y, walk);
    else put(name, r.x1 - deep, along, W, y, walk);
  };
  // Frames a little deeper than the wall, so their edges cover the plaster.
  for (const d of DOORWAYS) if (d.kind !== 'open') {
    const from = props.get(d.kind === 'flat' ? 'frame2' : 'frame')!;
    const o = new THREE.Mesh(from.geometry, d.kind === 'steel' ? m.darkSteel : from.material);
    const middle = (d.min + d.max) / 2;
    o.position.set(d.along === 'x' ? X(middle) : X(d.pos), 0, d.along === 'x' ? d.pos : middle);
    o.rotation.y = d.along === 'x' ? 0 : Math.PI / 2;
    o.scale.z = 1.38;
    group.add(o);
    map.addSolid(o, d.kind === 'steel' ? 'metal' : 'plywood');
  }
  const onTop = (name: string): number => size(name).y;
  /** A window on both faces of an outside wall, curtains drawn. */
  const pane = (place: string, side: 'n' | 's' | 'w' | 'e', along: number, lit = true): void => {
    const r = ROOMS[at(place)];
    const [pos, out] = { n: [r.z0, -1], s: [r.z1, 1], w: [r.x0, -1], e: [r.x1, 1] }[side];
    const alongX = side === 'n' || side === 's';
    for (const face of [1, -1]) {
      const off = pos + out * face * (HALF + 0.03);
      const yaw = alongX ? (out * face > 0 ? S : N) : out * face > 0 ? E : W;
      put('window', alongX ? along : off, alongX ? off : along, yaw, 0.95, true);
      const glass = face > 0 && lit ? glassLit : glassDark;
      const g = pos + out * face * (HALF + 0.012);
      if (alongX) deco(0.95, 1.12, 0.01, along, 1.62, g, glass);
      else deco(0.01, 1.12, 0.95, g, 1.62, along, glass);
    }
  };
  const chairs = (list: [number, number, number][]): void => list.forEach(([x, z, yaw]) => put('chair', x, z, yaw, 0, true));

  // Flat 1: an old couple's place, kept as well as can be.
  by('Flat 1 living room', 'w', 12.9, 'sofa');
  by('Flat 1 living room', 'e', 14.3, 'tvstand');
  put('tv', -7.85, 14.3, W, onTop('tvstand'), true);
  put('carpet', -11.5, 12.9, 0.04, 0.006, true);
  by('Flat 1 living room', 'n', -9.4, 'bookcase');
  put('armchair', -10.4, 15.1, 2.8);
  put('plant', -14.5, 15.5);
  by('Flat 1 living room', 's', -12.7, 'radiator');
  pane('Flat 1 living room', 's', -12.7);
  by('Flat 1 living room', 'w', 10.4, 'pictures', 1.2, true);
  by('Flat 1 bedroom', 'w', 5.7, 'pictures', 1.3, true);
  put('bed', -14.33, 4.6, E);
  by('Flat 1 bedroom', 'n', -11.3, 'closet');
  by('Flat 1 bedroom', 'w', 7.6, 'drawers');
  pane('Flat 1 bedroom', 'w', 6.4, false);
  by('Flat 1 bathroom', 's', -8.75, 'bath');
  by('Flat 1 bathroom', 'w', 4.3, 'toilet');
  by('Flat 1 bathroom', 'n', -8.4, 'basin');
  by('Flat 1 hall', 'e', 5.2, 'wardrobe');
  by('Flat 1 hall', 'e', 7.6, 'shelves');
  put('bicycle', -7.12, 7.6, 0);
  put('boxes', -6.5, 9.0, 0.1);
  by('Flat 1 hall', 'n', -2.8, 'pictures', 1.2, true);
  by('Flat 1 kitchen', 'e', 11, 'counter');
  put('sink', -1.42, 11, W, 0.7, true);
  by('Flat 1 kitchen', 'e', 12.4, 'stove');
  by('Flat 1 kitchen', 'e', 13.3, 'fridge');
  put('table', -4.7, 13.6, 0.06);
  chairs([[-5.3, 12.75, 0.2], [-4.1, 12.8, -0.3], [-4.2, 14.5, 3], [-5.6, 14.4, 3.5]]);
  put('flowers', -4.7, 13.6, 0.4, onTop('table'), true);
  by('Flat 1 kitchen', 's', -5, 'radiator');
  pane('Flat 1 kitchen', 's', -5);
  put('bags', -6.9, 15.4, 0.4);

  // Flat 2: lodgers, two to a room.
  by('Flat 2 kitchen', 's', 10.1, 'counter');
  put('sink', 10.1, 8.56, N, 0.7, true);
  by('Flat 2 kitchen', 's', 11.55, 'stove');
  by('Flat 2 kitchen', 'w', 7.6, 'fridge');
  put('table', 6.75, 5.1, E);
  chairs([[7.6, 4.7, W], [7.55, 5.7, -1.2]]);
  by('Flat 2 kitchen', 'n', 11, 'sideboard');
  by('Flat 2 back bedroom', 's', 7.5, 'bed');
  put('bed', 9.9, 15.3, N);
  by('Flat 2 back bedroom', 'w', 11.2, 'dresser');
  by('Flat 2 back bedroom', 'e', 14.4, 'shelves');
  by('Flat 2 back bedroom', 'n', 10.4, 'desk');
  put('computer', 10.4, 9.5, S, onTop('desk'), true);
  put('officechair', 10.3, 10.4, 2.8, 0, true);
  put('boxes', 11.6, 10.7, 1.4);
  pane('Flat 2 back bedroom', 's', 11.4, false);
  by('Flat 2 living room', 's', 16.4, 'sofa2');
  pane('Flat 2 living room', 's', 14.2);
  put('armchair2', 13.4, 14.9, 2.2);
  by('Flat 2 living room', 'n', 15.6, 'tvstand');
  put('tv', 15.6, 8.88, S, onTop('tvstand'), true);
  put('carpet', 16.4, 12.4, E, 0.006, true);
  by('Flat 2 living room', 'e', 12, 'bookcase');
  by('Flat 2 living room', 'e', 14.6, 'sideboard');
  put('plant', 19.4, 9.2);
  by('Flat 2 living room', 'w', 10.2, 'pictures', 1.2, true);
  by('Flat 2 bathroom', 'n', 13.75, 'bath');
  by('Flat 2 bathroom', 'e', 6.9, 'toilet');
  by('Flat 2 bathroom', 'e', 5.6, 'basin');
  put('bed', 19.3, 4.6, W);
  by('Flat 2 bedroom', 'n', 16.2, 'closet');
  by('Flat 2 bedroom', 'w', 6.8, 'drawers');
  put('rubbish', 18.9, 7.5, 1, 0, true);

  // Laundry and boiler room.
  for (const x of [-14.5, -13.8, -13.1]) by('Laundry', 's', x, 'washer');
  for (const z of [-3.9, -3.2, -2.5, -1.8]) by('Laundry', 'w', z, 'washer');
  by('Laundry', 'e', -1.4, 'table');
  by('Laundry', 'e', -3.6, 'basin');
  put('bags', -9.7, 0.3, 0.4);
  put('chair', -13.4, -4.4, 0.4, 0, true);
  put('boiler', -14, -8.4, 0.3);
  put('boiler', -14, -6.5, 1.2);
  by('Boiler room', 'e', -8.4, 'panel', 0.7, true);
  put('barrels', -9.9, -11.1, 0.4);
  by('Boiler room', 'e', -6.3, 'cabinet');
  for (const z of [-11.3, -9.1, -6.9]) put('pipe', -12.4, z, E, 2.7, true);
  for (const x of [-13.6, -11.4]) put('pipe', x, -5.5, 0, 2.7, true);
  put('crate', -14.5, -11.3, 0.3);
  put('crate', -14.45, -11.3, 0.1, 0.38, true);

  // Flat 3: squatted, and worse for it.
  by('Flat 3 living room', 'n', -4.4, 'loveseat');
  put('armchair', -8.2, -4.2, 0.7);
  by('Flat 3 living room', 's', -4.3, 'tvstand');
  put('tv', -4.3, 0.68, N, onTop('tvstand'), true);
  put('rubbish', -6.6, -2.6, 0.5, 0, true);
  put('crate', -4.9, -2.7, 0.3);
  put('bags', -8.3, -1.7, 1.3);
  by('Flat 3 living room', 'w', -3, 'pictures', 1.2, true);
  put('bed', -4.6, -11.35, 0);
  put('bed', -8.33, -11, E);
  by('Flat 3 bedroom', 'w', -7.4, 'dresser');
  put('boxes', -3.4, -6.4, 0.2);
  pane('Flat 3 bedroom', 'n', -6.6, false);
  put('rubbish', -5.9, -8.6, 2, 0, true);
  by('Flat 3 kitchen', 's', 0.6, 'counter');
  put('sink', 0.6, 0.55, N, 0.7, true);
  by('Flat 3 kitchen', 's', -0.75, 'stove');
  by('Flat 3 kitchen', 's', 2.1, 'fridge');
  put('table', 0.4, -2, 0.1);
  chairs([[0, -2.9, 0.1], [1.1, -1.1, 3.3]]);
  put('bags', 3.4, 0.3, 0.8);
  by('Flat 3 bathroom', 'n', -1.25, 'bath');
  by('Flat 3 bathroom', 'e', -8.6, 'toilet');
  by('Flat 3 bathroom', 'e', -7.1, 'basin');
  put('bed', 3.33, -10.8, W);
  by('Flat 3 small room', 'w', -7.4, 'closet');
  by('Flat 3 small room', 'n', 1.1, 'drawers');
  pane('Flat 3 small room', 'n', 2.4);

  // Flat 4: somebody runs a business from here.
  by('Flat 4 living room', 's', 8, 'sofa');
  by('Flat 4 living room', 'n', 8.2, 'bookcase');
  put('armchair2', 12.7, -4.2, -0.8);
  put('carpet', 9.6, -1.9, E, 0.006, true);
  put('table', 9.5, -2, 0);
  by('Flat 4 living room', 'e', -0.4, 'sideboard');
  by('Flat 4 living room', 'w', -3.4, 'pictures', 1.2, true);
  put('desk', 9.3, -7.6, S);
  put('computer', 9.3, -7.65, S, onTop('desk'), true);
  put('officechair', 9.4, -6.6, 2.9, 0, true);
  put('desk', 11.6, -10.2, E);
  for (const x of [7.1, 7.75, 8.4]) by('Flat 4 office', 'n', x, 'files');
  by('Flat 4 office', 'n', 10, 'cabinet');
  by('Flat 4 office', 'e', -6.4, 'shelves');
  put('boxes', 7.3, -5.8, 0.1);
  put('bed', 19.3, -4.1, W);
  by('Flat 4 bedroom', 's', 15.2, 'wardrobe');
  by('Flat 4 bedroom', 's', 17.6, 'drawers');
  put('armchair', 14.4, -4.7, 0.6);
  by('Flat 4 bedroom', 'n', 18.4, 'pictures', 1.2, true);
  put('carpet', 16.6, -2.4, 0.1, 0.006, true);
  map.addWorkbench(X(17), -11.4, S, 2.2);
  map.addToolChest(X(19.4), -7, W);
  put('barrels', 14.4, -11.2, 0.2);
  by('Flat 4 workshop', 'e', -9.4, 'shelves');
  put('pallet', 14.6, -7.1, 0.1);
  put('boxes', 14.6, -7.1, 0.1, 0.14);
  put('crate', 18.4, -11.4, 0.2);

  // Corridor and halls.
  by('Corridor', 'n', -2.2, 'radiator');
  by('Corridor', 's', 13.5, 'radiator');
  by('Corridor', 's', -9.6, 'extinguisher', 0.85, true);
  by('Corridor', 'n', 7.4, 'extinguisher', 0.85, true);
  put('bags', 19.2, 2.2, 0.2);
  put('armchair', -14, 3, 2.6, 0, true);
  put('bicycle', 17.2, 3.05, E);
  put('boxes', 0.4, 1.5, 0.05);
  by('Lobby', 'w', 12, 'cabinet');
  by('Lobby', 'w', 13.1, 'cabinet');
  by('Lobby', 'w', 9.4, 'loveseat');
  put('plant', -0.5, 15.5);
  put('bicycle', -0.6, 6.4, 0);
  map.addNoticeBoard(X(-0.87), 1.6, 9.4, E);
  by('Lobby', 's', 0.6, 'radiator');
  by('Lobby', 's', 4, 'panel', 0.6, true);
  // The stairs go up; the floors above are not ours tonight.
  for (let i = 0; i < 17; i++) block('concrete', 1.5, 0.19 * (i + 1), 0.3, 5.14, (0.19 * (i + 1)) / 2, 14 - i * 0.3, trim, 1.4, true, false);
  for (let i = 0; i < 17; i += 2) deco(0.03, 0.9, 0.03, 4.44, 0.19 * (i + 1) + 0.45, 14 - i * 0.3, m.darkSteel);
  map.strut(group, new THREE.Vector3(X(4.44), 1.1, 14), new THREE.Vector3(X(4.44), 4.14, 9.2), 0.045, 0.045, m.woodDark);
  physics.addBox(X(4.38), X(5.9), 0, 3.3, 9.05, 14.15);
  put('crate', 5.3, 8.4, 0.4);
  put('bicycle', 6.18, -4.4, 0);
  put('bags', 4.7, 0.2, 0.3, 0, true);
  put('crate', 4.45, -7, 0.1);
  put('extinguisher', 4.2, -10.6, E, 0.85, true);

  // Street: our cars across the road, and the ones that always stand here.
  const police = (x: number, z: number, yaw: number): void => {
    put('car', x, z, yaw, 0, false, patrol);
    const bar = new THREE.Group();
    bar.position.set(X(x), 1.36, z);
    bar.rotation.y = yaw;
    group.add(bar);
    map.decoBox(bar, 0.26, 0.05, 1.15, -0.25, 0.03, 0, m.darkSteel);
    for (const s of [-1, 1]) map.decoBox(bar, 0.22, 0.11, 0.5, -0.25, 0.1, s * 0.3, s < 0 ? strobe[0] : strobe[1]);
  };
  const strobe = [0x2b5cff, 0xff2a22].map((emissive) => new THREE.MeshStandardMaterial({ color: 0x0c0d12, emissive, emissiveIntensity: 4 }));
  police(-4.5, 27.4, 0.35);
  police(6.2, 28.2, Math.PI - 0.3);
  put('car', 12.6, 21.4, 0.03);
  put('car', -11.8, 21.3, Math.PI);
  put('barrier', -9.6, 27.6, 1.3);
  put('barrier', 11.2, 28.4, 1.75);
  block('concrete', 40, 0.12, 3.6, 0, 0.0, 17.9, trim, 1.6, true, false);
  for (let x = -18; x <= 18; x += 4) deco(1.8, 0.006, 0.12, x, 0.004, 25.6, m.paper);
  put('streetlamp', -8.6, 19.3, 0);
  put('streetlamp', 9.4, 19.3, 0);
  put('skip', -18.7, 5, E);
  put('skip2', -18.7, 8, E);
  put('bags', -15.7, 9.6, 0.6);
  put('bags', -18.4, 10.5, 1.6);
  put('rubbish', -16.8, 6, 0.2, 0, true);
  put('pallet', -15.5, -4, E);
  put('crate', -15.6, -3.9, 0.1, 0.14);
  put('boxes', -18.9, -2, 0.7);
  put('generator', -7.6, -13.2, 0);
  put('barrels', -10, -13, 0.8);
  put('skip', 10.5, -13.1, 0);
  put('bags', 12.3, -12.8, 0.9);
  put('car', 14.5, -20.4, 0.1);
  put('pallet', 0.2, -13.1, 0.1);
  put('bicycle', 7.4, -12.4, E);
  put('sofa', -3.6, -21.8, 0.3);
  put('washer', -14.2, -23.2, 0.2);
  put('washer', -13.4, -23.1, 0.1);
  by('Alley', 'e', 13.4, 'cctv', 3.1, true);
  by('Street', 'n', 0.8, 'cctv', 3.2, true);
  for (const [x, z, s] of [[-8, 23.5, 3.2], [3, 22, 2.6], [15, 25, 2.8], [-17.4, 1, 2.2], [2, -17, 3], [-10, -19, 2.4]]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.7), m.puddle);
    p.rotation.x = -Math.PI / 2;
    p.position.set(X(x), 0.008, z);
    group.add(p);
  }
  // Floors above, seen from outside only, and a few people still up.
  for (const [i, x] of [-13.5, -10.5, -7, -3.5, 0, 3.5, 7, 10.5, 14, 17.5].entries()) {
    put('window', x, 16.14, S, 4.05, true);
    deco(0.95, 1.12, 0.01, x, 4.72, 16.122, i % 4 === 1 ? glassLit : i % 7 === 3 ? glassTv : glassDark);
  }
  deco(40, 0.18, 0.14, 0, 3.62, 16.17, trim);
  for (const z of [13, 8, 3, -2, -7]) deco(0.02, 1.2, 0.95, -15.13, 4.7, z, z === 3 ? glassLit : glassDark);
  // Porch over the entrance.
  block('concrete', 2.6, 0.14, 1.3, 2.5, 2.75, 16.75, trim, 1.2, true);
  for (const s of [-1.15, 1.15]) block('concrete', 0.2, 2.68, 0.2, 2.5 + s, 1.34, 17.25, trim, 0.8);

  const sign = (title: string, sub: string, x: number, y: number, z: number, yaw: number, accent = '#9fb1bb', w = 1.4): void =>
    map.addSign(title, sub, accent, w, w * 0.32, X(x), y, z, yaw);
  sign('HARROW COURT', 'FLATS 1 TO 24', 2.5, 3.2, 17.36, S, '#d8b258', 2.2);
  sign('FLAT 1', '', -3.4, 1.72, 3.27, N, '#d8b258', 0.5);
  sign('FLAT 2', '', 10.1, 1.72, 3.27, N, '#d8b258', 0.5);
  sign('FLAT 3', '', -5.4, 1.72, 1.13, S, '#d8b258', 0.5);
  sign('FLAT 4', '', 11.6, 1.72, 1.13, S, '#d8b258', 0.5);
  sign('LAUNDRY', '', -10.9, 1.72, 1.13, S, '#9fb1bb', 0.6);

  // --- Lights -------------------------------------------------------------
  const lamp = (x: number, z: number, color: number, power: number, mode: 0 | 1 | 2 = 0, y = FLAT): ReturnType<KillhouseMap['addLamp']> => map.addLamp(X(x), z, color, power * 1.7, mode, Math.abs(x * 0.37 + z * 0.61) + 1, 0, y, color === warm && y === FLAT);
  const [warm, cool, sick, red, blue] = [0xffc88c, 0xdce8f2, 0xd9e6b8, 0xff4030, 0x4a76ff];
  // Street lamps, and the blue and red of the cars on the wet road.
  lamp(-8.4, 19.5, warm, 14, 0, 4.7);
  lamp(9.6, 19.5, warm, 13, 1, 4.7);
  lamp(2.5, 16.9, cool, 6, 0, 2.68);
  lamp(-17.5, 3, cool, 8, 2, 4.6);
  lamp(5.2, -12.6, cool, 8, 0, 3.6);
  lamp(-11, -12.8, sick, 7, 1, 3.6);
  // Too small to see: only its light counts, and it turns with the cars' own.
  const beacon = lamp(-4.2, 26.2, blue, 16, 0, 2.7);
  beacon.root.scale.setScalar(0.001);
  map.ticks.push((t) => {
    const flash = (t * 1.6) % 1;
    const on = (from: number): number => (flash > from && flash < from + 0.36 && (flash - from) % 0.14 < 0.08 ? 1 : 0);
    const [b, r] = [on(0), on(0.5)];
    strobe[0].emissiveIntensity = 0.2 + 7 * b;
    strobe[1].emissiveIntensity = 0.2 + 7 * r;
    beacon.color.setHex(flash < 0.5 ? blue : red).multiplyScalar(0.12 + 0.88 * (b + r));
  });
  lamp(-10, 2.2, sick, 6);
  lamp(-2, 2.2, sick, 5, 1);
  lamp(8.6, 2.2, sick, 6, 2);
  lamp(16.5, 2.2, sick, 5);
  lamp(2.2, 8, sick, 8, 0, 3.3);
  lamp(1.6, 13.4, sick, 7, 1, 3.3);
  lamp(-11.4, 12.6, warm, 7);
  lamp(-12.4, 6.2, warm, 5);
  lamp(-8.75, 6.2, cool, 4, 1);
  lamp(-4.2, 6.6, warm, 5);
  lamp(-4.6, 13.2, warm, 7);
  lamp(9.4, 6.4, cool, 6, 2);
  lamp(9.3, 12.6, warm, 5);
  lamp(16.2, 12.4, warm, 7);
  lamp(13.75, 6.4, cool, 4);
  lamp(17.4, 6, warm, 5);
  lamp(-12, -2.2, cool, 7, 2);
  lamp(-11.9, -8.6, red, 7, 0, 3.4);
  lamp(-5.6, -2.4, warm, 5, 1);
  lamp(-5.8, -8.8, warm, 4, 2);
  lamp(0.8, -2, cool, 6);
  lamp(-1.25, -8.4, cool, 4);
  lamp(2, -8, warm, 4, 1);
  lamp(5.25, -5.5, sick, 5, 2);
  lamp(9.8, -2, warm, 7);
  lamp(10, -8.4, cool, 7);
  lamp(16.8, -2.2, warm, 6);
  lamp(16.8, -8.6, cool, 8, 1);
}

const hallPaint = new THREE.MeshStandardMaterial({ color: 0x3f5248, roughness: 0.55 });
