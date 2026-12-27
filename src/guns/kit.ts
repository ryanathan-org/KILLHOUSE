import * as THREE from 'three';

// Materials for the in-house guns. Every gun ships one baked mask (R occlusion,
// G worn edges, B dirt in corners); everything else is shared tiling detail, so
// finishes are a colour change and a gun costs one 1024 px texture.

export type MatKey =
  | 'receiver' | 'furniture' | 'steel' | 'black' | 'rubber' | 'bright' | 'brass' | 'copper' | 'glass' | 'red' | 'wood' | 'checker' | 'blued' | 'mark' | 'clear' | 'paint' | 'paintred';
export type GunMaterials = Record<MatKey, THREE.MeshStandardMaterial>;

const S = 512;
type Detail = { normal: THREE.Texture; rough: THREE.Texture };
let details: Record<'metal' | 'polymer' | 'grip', Detail> | null = null;
let woodMap: THREE.Texture | null = null;

function noise(seed: number): () => number {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function texture(px: (x: number, y: number) => readonly [number, number, number], repeat: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) img.data.set([...px(x, y), 255], (y * S + x) * 4);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  // Second UV set: box projection in gun units.
  t.channel = 1;
  return t;
}

/** Stamp round bumps on a wrapping height field. */
function bumps(h: Float32Array, points: readonly (readonly [number, number])[], r: number, height: number): void {
  for (const [px, py] of points) {
    for (let y = -Math.ceil(r); y <= r; y++) {
      for (let x = -Math.ceil(r); x <= r; x++) {
        const d = Math.hypot(x, y) / r;
        if (d >= 1) continue;
        const i = ((Math.floor(py + y) + S) % S) * S + ((Math.floor(px + x) + S) % S);
        h[i] = Math.max(h[i], height * (1 - d * d));
      }
    }
  }
}

/** Soft wrapping noise, 0..1, from a few octaves of smoothed random grids. */
function clouds(rnd: () => number, cells: number, octaves: number): Float32Array {
  const out = new Float32Array(S * S);
  let gain = 0.5;
  let total = 0;
  for (let o = 0; o < octaves; o++, cells *= 2, gain *= 0.55) {
    const grid = Float32Array.from({ length: cells * cells }, rnd);
    total += gain;
    for (let y = 0; y < S; y++) {
      const gy = (y / S) * cells;
      const y0 = Math.floor(gy);
      const ty = (gy - y0) ** 2 * (3 - 2 * (gy - y0));
      for (let x = 0; x < S; x++) {
        const gx = (x / S) * cells;
        const x0 = Math.floor(gx);
        const tx = (gx - x0) ** 2 * (3 - 2 * (gx - x0));
        const at = (a: number, b: number): number => grid[(b % cells) * cells + (a % cells)];
        const top = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx;
        const low = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx;
        out[y * S + x] += (top + (low - top) * ty) * gain;
      }
    }
  }
  return out.map((v) => Math.min(1, Math.max(0, (v / total - 0.5) * 2.1 + 0.5)));
}

/** Hairline scratches: long ones along the bore, short ones any way. */
function scratches(rnd: () => number, long: number, short: number): Float32Array {
  const out = new Float32Array(S * S);
  for (let i = 0; i < long + short; i++) {
    const along = i < long;
    const a = along ? (rnd() - 0.5) * 0.35 : rnd() * Math.PI;
    const len = along ? 40 + rnd() * 220 : 8 + rnd() * 46;
    const v = 0.35 + rnd() * 0.65;
    let x = rnd() * S;
    let y = rnd() * S;
    const bend = (rnd() - 0.5) * 0.004;
    for (let k = 0; k < len; k++) {
      const fade = Math.sin((Math.PI * k) / len);
      const p = (((Math.floor(y) % S) + S) % S) * S + (((Math.floor(x) % S) + S) % S);
      out[p] = Math.max(out[p], v * fade);
      x += Math.cos(a + bend * k);
      y += Math.sin(a + bend * k);
    }
  }
  return out;
}

/** Normal map plus one packed map: R scratches, G roughness, B stains and chips. */
function detail(h: Float32Array, strength: number, repeat: number, base: number, spread: number, scratch: Float32Array, stain: Float32Array): Detail {
  const at = (x: number, y: number): number => h[((y + S) % S) * S + ((x + S) % S)];
  return {
    normal: texture((x, y) => [128 + (at(x - 1, y) - at(x + 1, y)) * strength, 128 + (at(x, y - 1) - at(x, y + 1)) * strength, 255], repeat),
    rough: texture((x, y) => [scratch[y * S + x] * 255, base + (at(x, y) - 0.5) * spread, stain[y * S + x] * 255], repeat),
  };
}

function detailTextures(): Record<'metal' | 'polymer' | 'grip', Detail> {
  if (details) return details;
  const rnd = noise(7);
  const stain = clouds(rnd, 6, 5);
  const metalScratch = scratches(rnd, 70, 150);
  const polymerScratch = scratches(rnd, 16, 130);
  // Bead-blasted metal; scratches cut into it.
  const metal = new Float32Array(S * S).map((_, i) => 0.42 + rnd() * 0.22 - metalScratch[i] * 0.4);
  // Moulded polymer: dense, uneven stipple.
  const polymer = new Float32Array(S * S).map(() => rnd() * 0.15);
  bumps(polymer, Array.from({ length: 6000 }, () => [rnd() * S, rnd() * S] as const), 5, 1);
  // Grip panels and checkering: a tight field of cut diamonds.
  const n = 32;
  const grip = new Float32Array(S * S).map((_, i) => {
    const u = ((i % S) / S) * n;
    const v = (Math.floor(i / S) / S) * n;
    const p = Math.abs(((u + v) % 1) - 0.5) * 2;
    const q = Math.abs(((((u - v) % 1) + 1) % 1) - 0.5) * 2;
    return Math.min(1, Math.min(1 - p, 1 - q) * 1.7);
  });
  details = {
    metal: detail(metal, 70, 0.9, 205, 80, metalScratch, stain),
    polymer: detail(polymer, 70, 1.6, 215, 50, polymerScratch, stain),
    grip: detail(grip, 200, 1.2, 215, 50, polymerScratch, stain),
  };
  return details;
}

/** Lacquered laminate, grain along the bore. */
function wood(): THREE.Texture {
  if (woodMap) return woodMap;
  const rnd = noise(31);
  const wave = clouds(rnd, 3, 3);
  const fibre = new Float32Array(S * S);
  for (let i = 0; i < 5200; i++) {
    const y = Math.floor(rnd() * S);
    const x = Math.floor(rnd() * S);
    const len = 12 + rnd() * 90;
    const v = 0.15 + rnd() * 0.5;
    for (let k = 0; k < len; k++) {
      const p = y * S + ((x + k) % S);
      fibre[p] = Math.max(fibre[p], v * Math.sin((Math.PI * k) / len));
    }
  }
  const w = (Math.PI * 2) / S;
  woodMap = texture((x, y) => {
    const v = y * w + (wave[y * S + x] - 0.5) * 0.9;
    const ply = 0.5 + 0.3 * Math.sin(v * 11) + 0.2 * Math.sin(v * 29 + 1.3);
    const k = (0.6 + ply * 0.4) * (1 - fibre[y * S + x] * 0.6) * (0.85 + wave[y * S + x] * 0.3);
    return [158 * k, 70 * k * (0.86 + ply * 0.2), 27 * k];
  }, 0.45);
  woodMap.colorSpace = THREE.SRGBColorSpace;
  return woodMap;
}

interface Wear { color: number; amount: number; metal: number }

/** Standard material that shows bare metal on worn edges and grime in corners. */
function masked(mask: THREE.Texture, params: THREE.MeshStandardMaterialParameters, wear: Wear): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ ...params, aoMap: mask, aoMapIntensity: 1 });
  const uniforms = { wearColor: { value: new THREE.Color(wear.color) }, wearAmount: { value: wear.amount }, wearMetal: { value: wear.metal } };
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', 'uniform vec3 wearColor;\nuniform float wearAmount;\nuniform float wearMetal;\nvoid main() {')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 gunMask = texture2D(aoMap, vAoMapUv).rgb;
        vec3 fine = texture2D(roughnessMap, vRoughnessMapUv).rgb;
        vec3 broad = texture2D(roughnessMap, vRoughnessMapUv.yx * 0.21).rgb;
        // The edge mask saturates on thin raised parts: only the band is an edge.
        float edge = smoothstep(0.3, 0.52, gunMask.g) * (1.0 - smoothstep(0.76, 0.92, gunMask.g));
        float chip = broad.b * 0.62 + fine.b * 0.38;
        float worn = smoothstep(0.5, 0.78, edge * 0.62 + chip * 0.55) * edge * wearAmount;
        // Handling scratches come in patches, never evenly.
        worn = max(worn, fine.r * smoothstep(0.46, 0.72, broad.b) * 0.5 * wearAmount);
        float grime = gunMask.b * gunMask.b * (0.45 + 0.5 * broad.b);
        diffuseColor.rgb *= mix(0.4, 1.0, gunMask.r) * (0.84 + 0.32 * broad.b);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.026, 0.023, 0.018), grime * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb, wearColor, worn);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        // Oily finger marks and dry patches.
        roughnessFactor = clamp(roughnessFactor + (broad.b - 0.5) * 0.26 + (fine.b - 0.5) * 0.1, 0.05, 1.0);
        roughnessFactor = clamp(mix(roughnessFactor, 0.34, worn * wearMetal) + grime * 0.3, 0.05, 1.0);`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor * (1.0 - grime * 0.8), 0.9, worn * wearMetal);`);
  };
  m.customProgramCacheKey = () => 'gun';
  return m;
}

export interface FinishColors { receiver: number; furniture: number; steel?: number; /** Replace wooden furniture with black polymer. */ black?: boolean }

export function createGunMaterials(mask: THREE.Texture, env: THREE.Texture | null, colors: FinishColors): GunMaterials {
  const d = detailTextures();
  const make = (color: number, roughness: number, metalness: number, env_: number, kind: keyof typeof d, bump: number, wear: Wear, map: THREE.Texture | null = null): THREE.MeshStandardMaterial =>
    masked(mask, {
      color, roughness, metalness, map, envMap: env, envMapIntensity: env_,
      normalMap: d[kind].normal, normalScale: new THREE.Vector2(bump, bump), roughnessMap: d[kind].rough,
    }, wear);
  // Tones measured on the supplied G17: near-black, neutral, worn to mid grey.
  const alloy: Wear = { color: new THREE.Color(colors.receiver).lerp(new THREE.Color(0x8d8c88), 0.72).getHex(), amount: 0.85, metal: 1 };
  const steelWear: Wear = { color: 0x7d7c78, amount: 0.9, metal: 1 };
  const plastic: Wear = { color: new THREE.Color(colors.furniture).lerp(new THREE.Color(0x8c8a84), 0.32).getHex(), amount: 0.7, metal: 0 };
  const none: Wear = { color: 0, amount: 0, metal: 0 };
  const steel = colors.steel ?? 0x2a2a2b;
  return {
    receiver: make(colors.receiver, 0.6, 0.6, 0.5, 'metal', 0.35, alloy),
    furniture: make(colors.furniture, 0.8, 0, 0.26, 'polymer', 0.5, plastic),
    steel: make(steel, 0.52, 0.8, 0.6, 'metal', 0.3, steelWear),
    blued: make(0x171a20, 0.27, 0.95, 1.05, 'metal', 0.1, { ...steelWear, amount: 0.7 }),
    black: make(0x1b1b1c, 0.64, 0.35, 0.36, 'metal', 0.35, { ...steelWear, amount: 0.5 }),
    rubber: make(0x121212, 0.95, 0, 0.14, 'grip', 0.9, none),
    bright: make(0x85868a, 0.38, 1, 0.7, 'metal', 0.25, { color: 0x3c3b39, amount: 0.5, metal: 0 }),
    brass: make(0xa87c34, 0.36, 0.95, 0.65, 'metal', 0.15, { color: 0x5e451f, amount: 0.4, metal: 0 }),
    copper: make(0x93512e, 0.38, 0.95, 0.6, 'metal', 0.15, none),
    glass: make(0x16242e, 0.05, 1, 0.55, 'metal', 0, none),
    red: make(0xa8281a, 0.5, 0, 0.35, 'polymer', 0.2, none),
    clear: make(0x5a4a2e, 0.34, 0, 0.6, 'polymer', 0.12, { color: 0x8a7a58, amount: 0.5, metal: 0 }),
    mark: make(0x6b6a66, 0.6, 0.5, 0.45, 'metal', 0.3, none),
    wood: colors.black ? make(0x17181a, 0.8, 0, 0.26, 'polymer', 0.55, plastic) : make(0xffffff, 0.42, 0, 0.55, 'metal', 0.08, { color: 0x8a5a34, amount: 0.7, metal: 0 }, wood()),
    checker: colors.black ? make(0x121314, 0.9, 0, 0.2, 'grip', 0.9, none) : make(0xb59a92, 0.6, 0, 0.35, 'grip', 1, { color: 0x8a5a34, amount: 0.6, metal: 0 }, wood()),
    paint: make(0xa9a9a2, 0.8, 0, 0.2, 'metal', 0.2, none),
    paintred: make(0xa8241a, 0.8, 0, 0.2, 'metal', 0.2, none),
  };
}
