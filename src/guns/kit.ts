import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Small modelling kit for the in-house guns. Everything is authored in the same
// raw frame as the G17 GLB: 1 unit = 10 cm, +Y up, +Z muzzle, shooter's right
// is -X. Each finished part is merged to one mesh per material, so a whole gun
// costs a handful of draw calls and no download.

export type MatKey = 'receiver' | 'furniture' | 'steel' | 'black' | 'rubber' | 'bright' | 'brass' | 'glass' | 'red';
export type GunMaterials = Record<MatKey, THREE.Material>;
type Pt = readonly [number, number];

/** Vertex tint for chamfer faces: bevels read as worn edges without a texture. */
const EDGE_WEAR = 1.5;

function finish(geo: THREE.BufferGeometry, wear: boolean): THREE.BufferGeometry {
  let g = geo.index ? geo.toNonIndexed() : geo;
  if (wear) g = toCreasedNormals(g, 0.6);
  const pos = g.getAttribute('position');
  const nor = g.getAttribute('normal');
  const uv = new Float32Array(pos.count * 2);
  const col = new Float32Array(pos.count * 3);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  for (let i = 0; i < pos.count; i += 3) {
    a.fromBufferAttribute(pos, i);
    b.fromBufferAttribute(pos, i + 1).sub(a);
    c.fromBufferAttribute(pos, i + 2).sub(a);
    const n = b.cross(c).normalize();
    const ax = Math.abs(n.x);
    const ay = Math.abs(n.y);
    const az = Math.abs(n.z);
    const chamfer = wear && Math.max(ax, ay, az) < 0.86;
    for (let k = i; k < i + 3; k++) {
      // Box projection keeps the shared grain at one scale on every part.
      const x = pos.getX(k);
      const y = pos.getY(k);
      const z = pos.getZ(k);
      uv[k * 2] = ax > ay && ax > az ? z : x;
      uv[k * 2 + 1] = ay >= ax && ay >= az ? z : y;
      const shade = (0.86 + 0.14 * nor.getY(k)) * (chamfer ? EDGE_WEAR : 1);
      col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = shade;
    }
  }
  for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

export class PartBuilder {
  private readonly buckets = new Map<MatKey, THREE.BufferGeometry[]>();

  add(mat: MatKey, geo: THREE.BufferGeometry, at: readonly [number, number, number], rot: readonly [number, number, number] = [0, 0, 0], wear = false): this {
    geo.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(...at),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),
        new THREE.Vector3(1, 1, 1),
      ),
    );
    const list = this.buckets.get(mat) ?? [];
    list.push(finish(geo, wear));
    this.buckets.set(mat, list);
    return this;
  }

  /** Chamfered box, size [x, y, z]. */
  box(mat: MatKey, size: readonly [number, number, number], at: readonly [number, number, number], rot?: readonly [number, number, number], bevel = 0.02): this {
    const [w, h, l] = size;
    const b = Math.min(bevel, w * 0.3, h * 0.3, l * 0.3);
    if (b < 0.006) return this.add(mat, new THREE.BoxGeometry(w, h, l), at, rot);
    return this.side(mat, [[-l / 2, -h / 2], [l / 2, -h / 2], [l / 2, h / 2], [-l / 2, h / 2]], w, { at, rot, bevel: b });
  }

  /** Side profile given as [z, y] points, extruded symmetrically across X. */
  side(
    mat: MatKey,
    pts: readonly Pt[],
    width: number,
    o: { at?: readonly [number, number, number]; rot?: readonly [number, number, number]; bevel?: number; holes?: readonly (readonly Pt[])[] } = {},
  ): this {
    const bevel = o.bevel ?? 0.025;
    const shape = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
    for (const h of o.holes ?? []) shape.holes.push(new THREE.Path(h.map(([z, y]) => new THREE.Vector2(z, y))));
    const depth = Math.max(0.002, width - bevel * 2);
    const g = new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments: 6,
    });
    g.translate(0, 0, -depth / 2);
    g.rotateY(-Math.PI / 2);
    return this.add(mat, g, o.at ?? [0, 0, 0], o.rot, true);
  }

  /** Cross-section given as [x, y] points, extruded along the bore. */
  bar(mat: MatKey, pts: readonly Pt[], z0: number, z1: number, bevel = 0.02): this {
    const depth = Math.max(0.002, z1 - z0 - bevel * 2);
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), {
      depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 1,
    });
    return this.add(mat, g, [0, 0, z0 + bevel], undefined, true);
  }

  /** Solid cylinder along the bore. */
  rod(mat: MatKey, r: number, z0: number, z1: number, y: number, x = 0, sides = 18, r1 = r): this {
    return this.add(mat, new THREE.CylinderGeometry(r1, r, z1 - z0, sides), [x, y, (z0 + z1) / 2], [Math.PI / 2, 0, 0]);
  }

  /** Open tube along the bore; `prof` is [radius, z] running outside then inside. */
  lathe(mat: MatKey, prof: readonly Pt[], y: number, x = 0, sides = 24): this {
    const g = new THREE.LatheGeometry(prof.map(([r, z]) => new THREE.Vector2(r, z)), sides);
    return this.add(mat, g, [x, y, 0], [Math.PI / 2, 0, 0]);
  }

  /** Cross pin / button through the receiver. */
  pin(mat: MatKey, r: number, width: number, y: number, z: number, sides = 10): this {
    return this.add(mat, new THREE.CylinderGeometry(r, r, width, sides), [0, y, z], [0, 0, Math.PI / 2]);
  }

  /** Accessory rail with cross slots, top surface at `y`. */
  rail(mat: MatKey, z0: number, z1: number, y: number, up: 1 | -1 = 1): this {
    this.add(mat, new THREE.BoxGeometry(0.16, 0.05, z1 - z0), [0, y - up * 0.075, (z0 + z1) / 2]);
    const pitch = 0.1;
    const n = Math.floor((z1 - z0) / pitch);
    for (let i = 0; i < n; i++) {
      const g = new THREE.CylinderGeometry(0.113, 0.113, 0.055, 6);
      g.scale(1, 1, 0.42);
      this.add(mat, g, [0, y - up * 0.035, z0 + pitch * (i + 0.5)], [Math.PI / 2, 0, 0]);
    }
    return this;
  }

  build(mats: GunMaterials, name: string): THREE.Group {
    const group = new THREE.Group();
    group.name = name;
    for (const [key, geos] of this.buckets) {
      const merged = mergeGeometries(geos, false);
      for (const g of geos) g.dispose();
      if (!merged) throw new Error(`guns: could not merge ${name}/${key}`);
      const mesh = new THREE.Mesh(merged, mats[key]);
      mesh.name = `${name}_${key}`;
      group.add(mesh);
    }
    this.buckets.clear();
    return group;
  }
}

/** Closed profile helper: n-gon with flats, for handguards and receivers. */
export function ngon(rx: number, ry: number, cy: number, n = 8): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) / n) * Math.PI * 2;
    out.push([Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return out;
}

let grain: { normal: THREE.CanvasTexture; rough: THREE.CanvasTexture } | null = null;

/** One 128 px grain set shared by every gun and attachment. */
function grainTextures(): { normal: THREE.CanvasTexture; rough: THREE.CanvasTexture } {
  if (grain) return grain;
  const S = 128;
  const h = new Float32Array(S * S);
  let seed = 7;
  const rnd = (): number => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < h.length; i++) h[i] = rnd();
  // Fine scratches along the bore direction.
  for (let s = 0; s < 40; s++) {
    let x = rnd() * S;
    let y = rnd() * S;
    const dx = 0.2 + rnd() * 0.5;
    const len = 8 + rnd() * 34;
    for (let i = 0; i < len; i++) {
      h[(Math.floor(y) % S) * S + (Math.floor(x) % S)] = 1.35;
      x += dx;
      y += 1;
    }
  }
  const make = (px: (x: number, y: number, o: Uint8ClampedArray, i: number) => void): THREE.CanvasTexture => {
    const c = document.createElement('canvas');
    c.width = c.height = S;
    const ctx = c.getContext('2d')!;
    const img = ctx.createImageData(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) px(x, y, img.data, (y * S + x) * 4);
    ctx.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1.6, 1.6);
    t.anisotropy = 4;
    return t;
  };
  const at = (x: number, y: number): number => h[((y + S) % S) * S + ((x + S) % S)];
  grain = {
    normal: make((x, y, o, i) => {
      o[i] = 128 + (at(x - 1, y) - at(x + 1, y)) * 26;
      o[i + 1] = 128 + (at(x, y - 1) - at(x, y + 1)) * 26;
      o[i + 2] = 255;
      o[i + 3] = 255;
    }),
    rough: make((x, y, o, i) => {
      const v = 205 + (at(x, y) - 0.5) * 70;
      o[i] = o[i + 1] = o[i + 2] = v;
      o[i + 3] = 255;
    }),
  };
  return grain;
}

export interface FinishColors { receiver: number; furniture: number }

export function createGunMaterials(env: THREE.Texture | null, colors: FinishColors): GunMaterials {
  const { normal, rough } = grainTextures();
  const std = (color: number, roughness: number, metalness: number, envMapIntensity: number, bump = 0.5): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({
      color, roughness, metalness, envMap: env, envMapIntensity, vertexColors: true,
      normalMap: normal, normalScale: new THREE.Vector2(bump, bump), roughnessMap: rough,
    });
  return {
    receiver: std(colors.receiver, 0.66, 0.5, 0.3, 0.18),
    furniture: std(colors.furniture, 0.95, 0, 0.18, 0.7),
    steel: std(0x34373b, 0.55, 0.85, 0.42, 0.15),
    black: std(0x131416, 0.75, 0.3, 0.24, 0.25),
    rubber: std(0x0b0c0d, 1, 0, 0.12, 0.8),
    bright: std(0x8d9296, 0.4, 1, 0.55, 0.15),
    brass: std(0x8a6a2c, 0.6, 0.8, 0.4, 0.1),
    glass: new THREE.MeshStandardMaterial({ color: 0x16242e, roughness: 0.05, metalness: 1, envMap: env, envMapIntensity: 0.45, vertexColors: true }),
    red: std(0x8e1f1a, 0.6, 0.1, 0.5, 0.4),
  };
}
