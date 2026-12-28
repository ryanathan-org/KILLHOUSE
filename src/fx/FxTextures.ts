import * as THREE from 'three';
import type { ImpactSurface } from '../audio/SoundSynth';

// ===========================================================================
// Procedural FX textures (Phase 2): impact decals with normal maps, tracer /
// laser / muzzle-flash / smoke / dot sprites. Everything is generated on
// canvases at boot; no external assets are loaded.
// ===========================================================================

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function make2d(size: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

function canvasTexture(canvas: HTMLCanvasElement, srgb: boolean, anisotropy = 4): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}

/** Tangent-space normal map from a height field (0 = deep, 1 = proud). */
function heightToNormal(height: Float32Array, size: number, strength: number): HTMLCanvasElement {
  const { canvas, ctx } = make2d(size);
  const image = ctx.createImageData(size, size);
  const data = image.data;
  const at = (x: number, y: number): number => {
    const px = x < 0 ? 0 : x >= size ? size - 1 : x;
    const py = y < 0 ? 0 : y >= size ? size - 1 : y;
    return height[py * size + px];
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      // Canvas Y runs down; tangent-space green points up.
      const inv = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      const i = (y * size + x) * 4;
      data[i] = Math.round((-dx * inv * 0.5 + 0.5) * 255);
      data[i + 1] = Math.round((dy * inv * 0.5 + 0.5) * 255);
      data[i + 2] = Math.round((inv * 0.5 + 0.5) * 255);
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

function addRadial(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r0: number,
  r1: number,
  stops: Array<[number, string]>,
): void {
  const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
  for (const [o, c] of stops) g.addColorStop(o, c);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r1, 0, Math.PI * 2);
  ctx.fill();
}

function addCracks(
  ctx: CanvasRenderingContext2D,
  rand: () => number,
  cx: number,
  cy: number,
  startR: number,
  maxLen: number,
  count: number,
  color: string,
  width: number,
): void {
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    let angle = rand() * Math.PI * 2;
    let r = startR;
    let x = cx + Math.cos(angle) * r;
    let y = cy + Math.sin(angle) * r;
    const target = startR + maxLen * (0.35 + rand() * 0.65);
    ctx.strokeStyle = color;
    ctx.lineWidth = width * (0.6 + rand() * 0.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    let guard = 0;
    while (r < target && guard++ < 24) {
      const step = 4 + rand() * 7;
      angle += (rand() - 0.5) * 0.75;
      x += Math.cos(angle) * step;
      y += Math.sin(angle) * step;
      r += step;
      ctx.lineTo(x, y);
      if (rand() < 0.16) {
        // Short branch.
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle + 0.9) * step * 1.4, y + Math.sin(angle + 0.9) * step * 1.4);
        ctx.moveTo(x, y);
      }
    }
    ctx.stroke();
  }
}

// ---------------------------------------------------------------------------
// Impact decals (albedo + alpha + normal map)
// ---------------------------------------------------------------------------

export interface ImpactDecalAsset {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  /** Roughness multiplier baked into the material per surface. */
  roughness: number;
  metalness: number;
  /** Base world size (metres) of the decal quad. */
  worldSize: number;
}

interface DecalPaint {
  albedo: (ctx: CanvasRenderingContext2D, size: number, rand: () => number, variant: number) => void;
  height: (h: Float32Array, size: number, rand: () => number, variant: number) => void;
  roughness: number;
  metalness: number;
  worldSize: number;
}

function stampCrater(
  ctx: CanvasRenderingContext2D,
  size: number,
  rand: () => number,
  inner: string,
  mid: string,
  outer: string,
  scale = 1,
): void {
  const c = size / 2;
  // Irregular chipped polygon around the punched hole.
  const points = 26;
  const lobes = [rand() * 6, rand() * 6, rand() * 6];
  ctx.beginPath();
  for (let i = 0; i <= points; i++) {
    const a = (i / points) * Math.PI * 2;
    const r =
      size *
      0.2 *
      scale *
      (0.86 + 0.2 * Math.sin(a * 3 + lobes[0]) + 0.12 * Math.sin(a * 5 + lobes[1]) + 0.08 * Math.sin(a * 9 + lobes[2]));
    const x = c + Math.cos(a) * r;
    const y = c + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = mid;
  ctx.fill();
  addRadial(ctx, c, c, 0, size * 0.095 * scale, [
    [0, inner],
    [0.62, inner],
    [1, outer],
  ]);
}

const DECAL_PAINTS: Record<ImpactSurface, DecalPaint> = {
  concrete: {
    roughness: 0.94,
    metalness: 0.02,
    worldSize: 0.135,
    albedo: (ctx, size, rand) => {
      const c = size / 2;
      // Abraded dust bloom.
      addRadial(ctx, c, c, size * 0.08, size * 0.48, [
        [0, 'rgba(205,198,186,0.34)'],
        [0.45, 'rgba(190,183,172,0.16)'],
        [1, 'rgba(180,174,164,0)'],
      ]);
      addCracks(ctx, rand, c, c, size * 0.1, size * 0.4, 7, 'rgba(30,28,26,0.62)', 1.6);
      stampCrater(ctx, size, rand, 'rgba(6,6,7,1)', 'rgba(58,55,51,0.96)', 'rgba(84,79,73,0.9)');
      // Chipped pale aggregate inside the crater ring.
      for (let i = 0; i < 26; i++) {
        const a = rand() * Math.PI * 2;
        const r = size * (0.07 + rand() * 0.13);
        ctx.fillStyle = `rgba(178,170,158,${0.25 + rand() * 0.45})`;
        ctx.beginPath();
        ctx.arc(c + Math.cos(a) * r, c + Math.sin(a) * r, 1 + rand() * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      // Soot heart.
      addRadial(ctx, c, c, 0, size * 0.075, [
        [0, 'rgba(0,0,0,1)'],
        [0.7, 'rgba(2,2,2,0.92)'],
        [1, 'rgba(6,6,6,0)'],
      ]);
    },
    height: (h, size, rand) => {
      const c = size / 2;
      const lobes = [rand() * 6, rand() * 6];
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const dx = x - c;
          const dy = y - c;
          const r = Math.hypot(dx, dy) / size;
          const a = Math.atan2(dy, dx);
          const rim = 0.2 * (0.88 + 0.16 * Math.sin(a * 4 + lobes[0]) + 0.09 * Math.sin(a * 7 + lobes[1]));
          let v = 0.62;
          // Crater bowl.
          if (r < rim) v = 0.62 - 0.5 * Math.pow(1 - r / rim, 0.7);
          // Raised chipped lip.
          const lip = Math.exp(-Math.pow((r - rim) / 0.025, 2));
          v += lip * 0.13;
          h[y * size + x] = v;
        }
      }
    },
  },
  plywood: {
    roughness: 0.86,
    metalness: 0.02,
    worldSize: 0.15,
    albedo: (ctx, size, rand, variant) => {
      const c = size / 2;
      // Soot bloom.
      addRadial(ctx, c, c, size * 0.04, size * 0.42, [
        [0, 'rgba(28,22,16,0.55)'],
        [0.5, 'rgba(34,27,20,0.2)'],
        [1, 'rgba(30,24,18,0)'],
      ]);
      ctx.save();
      ctx.translate(c, c);
      ctx.rotate(variant === 0 ? 0.12 : -0.28);
      // Splinter fan: pale torn wood rays of varied length.
      for (let i = 0; i < 38; i++) {
        const a = rand() * Math.PI * 2;
        const len = size * (0.1 + rand() * rand() * 0.38);
        const wid = size * (0.008 + rand() * 0.028);
        const x0 = Math.cos(a) * size * 0.05;
        const y0 = Math.sin(a) * size * 0.05;
        const x1 = Math.cos(a) * len;
        const y1 = Math.sin(a) * len;
        const px = -Math.sin(a) * wid;
        const py = Math.cos(a) * wid;
        const tone = rand();
        const fill =
          tone < 0.45 ? `rgba(214,182,138,${0.5 + rand() * 0.4})` : tone < 0.8 ? `rgba(150,113,72,${0.55 + rand() * 0.35})` : `rgba(92,64,38,${0.6 + rand() * 0.3})`;
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo((x0 + x1) * 0.5 + px, (y0 + y1) * 0.5 + py, x1, y1);
        ctx.quadraticCurveTo((x0 + x1) * 0.5 - px * 0.4, (y0 + y1) * 0.5 - py * 0.4, x0, y0);
        ctx.fill();
      }
      ctx.restore();
      // Punched core, slightly elongated along the grain.
      ctx.save();
      ctx.translate(c, c);
      ctx.rotate(variant === 0 ? 0.12 : -0.28);
      ctx.scale(1, 0.72);
      addRadial(ctx, 0, 0, 0, size * 0.11, [
        [0, 'rgba(3,2,1,1)'],
        [0.55, 'rgba(10,7,4,0.98)'],
        [0.8, 'rgba(32,22,12,0.7)'],
        [1, 'rgba(32,22,12,0)'],
      ]);
      ctx.restore();
    },
    height: (h, size, rand) => {
      const c = size / 2;
      const seed = rand() * 6.28;
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const dx = x - c;
          const dy = y - c;
          const r = Math.hypot(dx, dy) / size;
          const a = Math.atan2(dy, dx);
          const fibers = 0.5 + 0.5 * Math.sin(a * 23 + seed + Math.sin(a * 7 + seed));
          let v = 0.58 + (fibers - 0.5) * 0.06;
          if (r < 0.17) v -= (1 - r / 0.17) * 0.42 * (0.7 + 0.3 * fibers);
          const lip = Math.exp(-Math.pow((r - 0.175) / 0.02, 2)) * (0.06 + 0.1 * fibers);
          v += lip;
          h[y * size + x] = v;
        }
      }
    },
  },
  metal: {
    roughness: 0.48,
    metalness: 0.72,
    worldSize: 0.105,
    albedo: (ctx, size, rand) => {
      const c = size / 2;
      // Scorched paint halo.
      addRadial(ctx, c, c, size * 0.03, size * 0.45, [
        [0, 'rgba(12,12,14,0.82)'],
        [0.35, 'rgba(20,20,22,0.4)'],
        [1, 'rgba(24,24,26,0)'],
      ]);
      // Scraped bare-steel ring.
      addRadial(ctx, c, c, 0, size * 0.24, [
        [0, 'rgba(150,155,162,0)'],
        [0.34, 'rgba(176,180,186,0.86)'],
        [0.62, 'rgba(132,136,142,0.6)'],
        [1, 'rgba(60,62,66,0)'],
      ]);
      // Radial scrape petals (bright steel drag marks).
      for (let i = 0; i < 34; i++) {
        const a = rand() * Math.PI * 2;
        const r0 = size * (0.045 + rand() * 0.03);
        const r1 = r0 + size * (0.03 + rand() * 0.17);
        ctx.strokeStyle = `rgba(${200 + Math.floor(rand() * 40)},${205 + Math.floor(rand() * 40)},${212 + Math.floor(rand() * 40)},${0.35 + rand() * 0.5})`;
        ctx.lineWidth = 0.8 + rand() * 2.4;
        ctx.beginPath();
        ctx.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0);
        ctx.lineTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1);
        ctx.stroke();
      }
      // Bullet hole with a tiny bright torn lip.
      addRadial(ctx, c, c, size * 0.03, size * 0.075, [
        [0, 'rgba(0,0,0,1)'],
        [0.55, 'rgba(4,4,5,1)'],
        [0.82, 'rgba(146,150,156,0.9)'],
        [1, 'rgba(90,92,96,0)'],
      ]);
      addRadial(ctx, c, c, 0, size * 0.052, [
        [0, 'rgba(0,0,0,1)'],
        [0.8, 'rgba(2,2,3,1)'],
        [1, 'rgba(4,4,5,0)'],
      ]);
    },
    height: (h, size, rand) => {
      const c = size / 2;
      const seed = rand() * 6.28;
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const dx = x - c;
          const dy = y - c;
          const r = Math.hypot(dx, dy) / size;
          const a = Math.atan2(dy, dx);
          let v = 0.6;
          if (r < 0.15) v -= (1 - r / 0.15) * 0.5;
          v += Math.exp(-Math.pow((r - 0.15) / 0.028, 2)) * 0.17;
          // Petal gouges.
          v += Math.sin(a * 17 + seed) * 0.012 * Math.min(1, r * 6);
          h[y * size + x] = v;
        }
      }
    },
  },
  rubber: {
    roughness: 0.78,
    metalness: 0.02,
    worldSize: 0.12,
    albedo: (ctx, size, rand) => {
      const c = size / 2;
      addRadial(ctx, c, c, size * 0.05, size * 0.4, [
        [0, 'rgba(18,18,20,0.6)'],
        [0.6, 'rgba(14,14,16,0.2)'],
        [1, 'rgba(12,12,14,0)'],
      ]);
      // Torn rubber lip: radial jagged star.
      const points = 34;
      const lobes = [rand() * 6, rand() * 6];
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const a = (i / points) * Math.PI * 2;
        const r = size * 0.19 * (0.8 + 0.16 * Math.sin(a * 5 + lobes[0]) + 0.1 * Math.sin(a * 11 + lobes[1]));
        const x = c + Math.cos(a) * r;
        const y = c + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(66,68,72,0.95)';
      ctx.fill();
      addRadial(ctx, c, c, 0, size * 0.175, [
        [0, 'rgba(8,8,9,1)'],
        [0.45, 'rgba(22,22,24,0.95)'],
        [0.7, 'rgba(88,90,94,0.8)'],
        [0.86, 'rgba(52,54,58,0.55)'],
        [1, 'rgba(40,42,46,0)'],
      ]);
      addRadial(ctx, c, c, 0, size * 0.07, [
        [0, 'rgba(0,0,0,1)'],
        [0.8, 'rgba(2,2,2,0.95)'],
        [1, 'rgba(4,4,4,0)'],
      ]);
    },
    height: (h, size, rand) => {
      const c = size / 2;
      const lobes = [rand() * 6, rand() * 6];
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const dx = x - c;
          const dy = y - c;
          const r = Math.hypot(dx, dy) / size;
          const a = Math.atan2(dy, dx);
          const rim = 0.19 * (0.85 + 0.15 * Math.sin(a * 5 + lobes[0]) + 0.09 * Math.sin(a * 11 + lobes[1]));
          let v = 0.6;
          if (r < rim) v -= (1 - r / rim) * 0.46;
          v += Math.exp(-Math.pow((r - rim) / 0.024, 2)) * 0.15;
          h[y * size + x] = v;
        }
      }
    },
  },
};

/**
 * Build a decal texture pair (albedo with alpha + tangent-space normal map)
 * for a surface. Two deterministic variants per surface keep repeated hits
 * from looking stamped.
 */
export function createImpactDecalAsset(surface: ImpactSurface, variant: number, size = 256): ImpactDecalAsset {
  const paint = DECAL_PAINTS[surface];
  const seed = (variant + 1) * 7919 + surface.length * 104729;
  const albedo = make2d(size);
  const randA = mulberry32(seed);
  paint.albedo(albedo.ctx, size, randA, variant);

  const height = new Float32Array(size * size);
  paint.height(height, size, mulberry32(seed ^ 0x9e3779b9), variant);
  const normalCanvas = heightToNormal(height, size, surface === 'metal' ? 9.5 : 13.5);

  const map = canvasTexture(albedo.canvas, true, 4);
  const normalMap = canvasTexture(normalCanvas, false, 4);
  return { map, normalMap, roughness: paint.roughness, metalness: paint.metalness, worldSize: paint.worldSize };
}

// ---------------------------------------------------------------------------
// Tracer / beam / dot / glow sprites
// ---------------------------------------------------------------------------

/** Elongated hot streak: v runs tail (0) -> head (1). */
export function createTracerTexture(width = 64, height = 128): THREE.CanvasTexture {
  const { canvas, ctx } = make2d(1);
  canvas.width = width;
  canvas.height = height;
  const image = ctx.createImageData(width, height);
  const d = image.data;
  for (let y = 0; y < height; y++) {
    const v = 1 - y / (height - 1); // bottom row = tail? flip: row 0 = top = head
    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width - 0.5;
      const core = Math.exp(-Math.pow(u / 0.085, 2)) * 0.85 + Math.exp(-Math.pow(u / 0.24, 2)) * 0.3 + Math.exp(-Math.pow(u / 0.48, 2)) * 0.08;
      const head = Math.pow(v, 2.1);
      const flash = Math.exp(-Math.pow((v - 0.94) / 0.09, 2)) * 1.5;
      const a = Math.min(1, (head + flash) * core);
      const i = (y * width + x) * 4;
      // Hot white head melting into warm amber along the tail.
      d[i] = 255;
      d[i + 1] = Math.round(200 + 55 * Math.min(1, v * 1.25));
      d[i + 2] = Math.round(120 + 120 * Math.min(1, v * 1.35));
      d[i + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvasTexture(canvas, true, 1);
}

/** Cross-section of a laser beam: razor core + soft scatter halo. */
export function createLaserBeamTexture(width = 32): THREE.CanvasTexture {
  const { canvas, ctx } = make2d(width);
  canvas.width = width;
  canvas.height = 4;
  const image = ctx.createImageData(width, 4);
  const d = image.data;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width - 0.5;
      const a =
        Math.exp(-Math.pow(u / 0.045, 2)) * 1.0 +
        Math.exp(-Math.pow(u / 0.16, 2)) * 0.34 +
        Math.exp(-Math.pow(u / 0.42, 2)) * 0.09;
      const i = (y * width + x) * 4;
      d[i] = 255;
      d[i + 1] = 255;
      d[i + 2] = 255;
      d[i + 3] = Math.round(Math.min(1, a) * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvasTexture(canvas, true, 1);
}

/**
 * Laser impact spot: hot core over a soft, slightly irregular halo. Kept
 * band-limited on purpose — older versions used high-frequency "speckle"
 * rings that aliased into visible petals when the spot filled a large area on
 * screen (gun held right against a wall).
 */
export function createLaserDotTexture(size = 128): THREE.CanvasTexture {
  const { canvas, ctx } = make2d(size);
  const image = ctx.createImageData(size, size);
  const d = image.data;
  const c = size / 2;
  const smooth = (a: number, b: number, x: number): number => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x + 0.5 - c) / c;
      const dy = (y + 0.5 - c) / c;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      // Gentle low-order halo asymmetry, no fine rings.
      const haloShape = 0.92 + 0.08 * Math.cos(ang * 2 - 0.5) + 0.05 * Math.cos(ang * 3 + 1.1);
      const core = Math.exp(-Math.pow(r / 0.075, 2)) * 1.35;
      const mid = Math.exp(-Math.pow(r / 0.17, 2)) * 0.5 * haloShape;
      const halo = Math.exp(-Math.pow(r / 0.42, 2)) * 0.16 * haloShape;
      const edge = 1 - smooth(0.78, 1.0, r);
      const a = Math.min(1, core + mid + halo) * edge;
      const hot = Math.min(1, core);
      const i = (y * size + x) * 4;
      d[i] = 255;
      d[i + 1] = Math.round(205 + 50 * hot);
      d[i + 2] = Math.round(170 + 85 * hot);
      d[i + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvasTexture(canvas, true, 1);
}

/** White-hot core with a short warm falloff; tinted by the sprite material. */
export function createHotCoreTexture(size = 128): THREE.CanvasTexture {
  const { canvas, ctx } = make2d(size);
  const c = size / 2;
  addRadial(ctx, c, c, 0, c, [
    [0, 'rgba(255,255,255,1)'],
    [0.2, 'rgba(255,250,236,0.94)'],
    [0.44, 'rgba(255,214,150,0.42)'],
    [0.72, 'rgba(255,150,60,0.12)'],
    [1, 'rgba(255,120,30,0)'],
  ]);
  return canvasTexture(canvas, true, 1);
}

/**
 * Flipbook of the forward muzzle fireball (u=0 muzzle -> u=1 tip, v across).
 * Turbulent noise carves a bright white-yellow core at the muzzle into an
 * expanding orange plume that breaks up and cools over ~90 ms. Frames are
 * generated from value-noise fbm so each one is a distinct rolling shape.
 */
export function createMuzzleFireballFrames(seed: number, frames: number, size = 192): THREE.CanvasTexture[] {
  const hash2 = (ix: number, iy: number, s: number): number => {
    let h = (ix * 374761393 + iy * 668265263 + s * 1442695041) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
  const vnoise = (x: number, y: number, s: number): number => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy, s);
    const b = hash2(ix + 1, iy, s);
    const c = hash2(ix, iy + 1, s);
    const d = hash2(ix + 1, iy + 1, s);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
  const fbm = (x: number, y: number, s: number): number => {
    let sum = 0;
    let amp = 0.5;
    let f = 1;
    for (let o = 0; o < 4; o++) {
      sum += amp * vnoise(x * f, y * f, s + o * 37);
      f *= 2.07;
      amp *= 0.5;
    }
    return sum;
  };
  const smooth = (a: number, b: number, x: number): number => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  const textures: THREE.CanvasTexture[] = [];
  for (let f = 0; f < frames; f++) {
    const age = frames > 1 ? f / (frames - 1) : 0;
    const { canvas, ctx } = make2d(size);
    const image = ctx.createImageData(size, size);
    const d = image.data;
    const reach = 0.46 + 0.46 * age;
    const expand = 0.66 + 0.5 * age;
    const heatScale = Math.pow(1 - age * 0.82, 1.15);
    const shift = age * 3.1;
    const burstAge = Math.max(0, 1 - age * 2.4);
    for (let y = 0; y < size; y++) {
      const v = (y + 0.5) / size - 0.5; // across (-0.5..0.5)
      const edgeV = smooth(0.5, 0.42, Math.abs(v));
      for (let x = 0; x < size; x++) {
        const u = (x + 0.5) / size; // along: 0 muzzle -> 1 tip
        const uu = u / reach;
        const i = (y * size + x) * 4;
        if (uu > 1.06 || edgeV <= 0.001) {
          d[i + 3] = 0;
          continue;
        }
        // Meandering jet centreline.
        const cl = (Math.sin(uu * 2.7 + seed * 0.53 + age * 0.8) * 0.055 + Math.sin(uu * 5.4 + seed * 0.19 + 1.3) * 0.02) * uu;
        const dv = v - cl;
        const rad = (0.05 + 0.185 * Math.pow(Math.max(0, uu), 0.72)) * expand;
        const rr = dv / rad;
        const inside = Math.max(0, 1 - rr * rr);
        const axial = smooth(0.0, 0.035, uu) * (1 - smooth(0.42, 1.0, uu));
        const body = inside * axial;
        // Rolling multi-scale turbulence advected along the jet.
        const n1 = fbm(uu * 3.8 - shift, dv * 8.6 + age * 0.9 + seed * 0.07, seed + f * 53);
        const n2 = fbm(uu * 9.5 - shift * 1.9, dv * 21.0 + 4.7 + seed * 0.03, seed + 701 + f * 17);
        const turb = (n1 - 0.5) * 1.25 + (n2 - 0.5) * 0.55;
        const field = body + turb * (0.28 + 0.72 * Math.min(1, body * 1.8));
        const density = smooth(0.035, 0.66, field);
        const wisps = smooth(0.5, 0.8, n2 * 0.62 + n1 * 0.38) * inside * axial * 0.4;
        // Hot bursting gas hugging the muzzle, gone after the first frames.
        const burstCore = Math.exp(-(Math.pow(u * 6.2, 2) + Math.pow(dv * 13.5, 2))) * burstAge;
        const burstHalo = Math.exp(-(Math.pow(u * 3.0, 2) + Math.pow(dv * 5.4, 2))) * burstAge;
        const dens = Math.min(1, density + wisps + burstHalo * 0.7 + burstCore);
        const heatRaw =
          density * (0.45 + 1.2 * Math.exp(-Math.max(0, uu) * 2.3)) * 1.45 +
          wisps * 0.5 +
          burstHalo * 0.78 +
          burstCore * 1.5;
        const heat = Math.min(1.7, heatRaw * heatScale);
        const alpha = Math.min(1, smooth(0.03, 0.42, dens * (0.72 + 0.5 * heatScale)) * 1.08) * edgeV;
        if (alpha <= 0.004) {
          d[i + 3] = 0;
          continue;
        }
        // Colour ramp: deep ember -> orange -> yellow -> white-hot.
        let r: number;
        let g: number;
        let b: number;
        if (heat < 0.3) {
          const t = heat / 0.3;
          r = 0.38 + 0.46 * t;
          g = 0.06 + 0.24 * t;
          b = 0.01 + 0.04 * t;
        } else if (heat < 0.68) {
          const t = (heat - 0.3) / 0.38;
          r = 0.84 + 0.16 * t;
          g = 0.3 + 0.44 * t;
          b = 0.05 + 0.12 * t;
        } else {
          const t = Math.min(1, (heat - 0.68) / 0.6);
          r = 1;
          g = 0.74 + 0.25 * t;
          b = 0.17 + 0.75 * t;
        }
        d[i] = Math.round(r * 255);
        d[i + 1] = Math.round(g * 255);
        d[i + 2] = Math.round(b * 255);
        d[i + 3] = Math.round(alpha * 255);
      }
    }
    ctx.putImageData(image, 0, 0);
    textures.push(canvasTexture(canvas, true, 1));
  }
  return textures;
}

/**
 * Brass cartridge-case maps for the lathed 9mm casing. v runs along the
 * profile: base/primer edge (0) -> rim -> extractor groove -> case body ->
 * annealed mouth (1); u wraps around the circumference.
 */
export function createBrassCasingTextures(): { map: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const w = 128;
  const h = 64;
  const rand = mulberry32(0x9ba55);
  const mk = (): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    return { canvas, ctx };
  };
  const map = mk();
  const rough = mk();
  // v = 0 is the image bottom row for lathe UVs; canvas y=0 is v=1 (mouth).
  // So: top of canvas = mouth, bottom = base.
  const bands: Array<{ y0: number; y1: number; color: string; roughness: number }> = [
    { y0: 0.0, y1: 0.14, color: '#b89440', roughness: 0.34 }, // annealed mouth
    { y0: 0.14, y1: 0.66, color: '#d9b055', roughness: 0.19 }, // case body
    { y0: 0.66, y1: 0.8, color: '#7d6226', roughness: 0.5 }, // extractor groove
    { y0: 0.8, y1: 0.94, color: '#cfa64d', roughness: 0.24 }, // rim
    { y0: 0.94, y1: 1.0, color: '#8a6f36', roughness: 0.4 }, // head edge
  ];
  for (const b of bands) {
    map.ctx.fillStyle = b.color;
    map.ctx.fillRect(0, b.y0 * h, w, (b.y1 - b.y0) * h);
    const l = Math.round(b.roughness * 255);
    rough.ctx.fillStyle = `rgb(${l},${l},${l})`;
    rough.ctx.fillRect(0, b.y0 * h, w, (b.y1 - b.y0) * h);
  }
  // Soft seams between bands and vertical drawing/brushed streaks.
  for (let i = 0; i < 90; i++) {
    const x = rand() * w;
    const y0 = rand() * h;
    const len = 3 + rand() * 22;
    const light = rand() < 0.5;
    map.ctx.strokeStyle = light ? `rgba(255,238,180,${0.05 + rand() * 0.09})` : `rgba(60,42,14,${0.05 + rand() * 0.09})`;
    map.ctx.lineWidth = 0.6 + rand() * 1.2;
    map.ctx.beginPath();
    map.ctx.moveTo(x, y0);
    map.ctx.lineTo(x + (rand() - 0.5) * 2, y0 + len);
    map.ctx.stroke();
  }
  // Subtle circumferential lathe rings / handling marks.
  for (let y = 0; y < h; y += 2) {
    map.ctx.fillStyle = `rgba(0,0,0,${0.02 + rand() * 0.04})`;
    map.ctx.fillRect(0, y, w, 1);
  }
  // Darken the very bottom of the groove for depth.
  const groove = map.ctx.createLinearGradient(0, 0.66 * h, 0, 0.8 * h);
  groove.addColorStop(0, 'rgba(30,20,6,0.55)');
  groove.addColorStop(0.5, 'rgba(30,20,6,0.15)');
  groove.addColorStop(1, 'rgba(30,20,6,0.5)');
  map.ctx.fillStyle = groove;
  map.ctx.fillRect(0, 0.66 * h, w, 0.14 * h);

  const mapTex = canvasTexture(map.canvas, true, 4);
  const roughTex = canvasTexture(rough.canvas, false, 4);
  return { map: mapTex, roughnessMap: roughTex };
}

/**
 * 12 gauge shell maps: ribbed red plastic hull (v=0 brass junction -> v=1
 * crimped mouth) and the brass head with rim and extractor groove (v=0 base
 * edge -> v=1 hull junction).
 */
export function createShotgunCasingTextures(): {
  hullMap: THREE.CanvasTexture;
  baseMap: THREE.CanvasTexture;
  baseRoughnessMap: THREE.CanvasTexture;
} {
  const w = 128;
  const h = 64;
  const rand = mulberry32(0x12ba55e);
  const mk = (): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    return { canvas, ctx };
  };
  const hull = mk();
  hull.ctx.fillStyle = '#a3211a';
  hull.ctx.fillRect(0, 0, w, h);
  // Subtle vertical draw lines along the plastic.
  for (let i = 0; i < 70; i++) {
    const x = rand() * w;
    hull.ctx.fillStyle = rand() < 0.5 ? `rgba(255,96,70,${0.03 + rand() * 0.07})` : `rgba(30,4,2,${0.04 + rand() * 0.08})`;
    hull.ctx.fillRect(x, 0, 1 + rand() * 1.5, h);
  }
  // Darker star-crimp band at the mouth with six fold shadows.
  hull.ctx.fillStyle = 'rgba(40,6,4,0.38)';
  hull.ctx.fillRect(0, 0, w, 0.16 * h);
  for (let i = 0; i < 6; i++) {
    const x0 = ((i + 0.5) / 6) * w;
    hull.ctx.fillStyle = 'rgba(20,3,2,0.32)';
    hull.ctx.beginPath();
    hull.ctx.moveTo(x0 - 4, 0);
    hull.ctx.lineTo(x0 + 4, 0);
    hull.ctx.lineTo(x0 + 1, 0.15 * h);
    hull.ctx.lineTo(x0 - 1, 0.15 * h);
    hull.ctx.closePath();
    hull.ctx.fill();
  }
  const ring = hull.ctx.createLinearGradient(0, 0.16 * h, 0, 0.28 * h);
  ring.addColorStop(0, 'rgba(255,130,96,0.22)');
  ring.addColorStop(1, 'rgba(255,130,96,0)');
  hull.ctx.fillStyle = ring;
  hull.ctx.fillRect(0, 0.16 * h, w, 0.12 * h);

  const base = mk();
  const rough = mk();
  // Canvas top (v=1) meets the hull; bottom (v=0) is the base edge.
  const bands: Array<{ y0: number; y1: number; color: string; roughness: number }> = [
    { y0: 0.0, y1: 0.04, color: '#8a6f36', roughness: 0.4 }, // head edge
    { y0: 0.04, y1: 0.6, color: '#d2a84e', roughness: 0.22 }, // brass head
    { y0: 0.6, y1: 0.74, color: '#7d6226', roughness: 0.5 }, // extractor groove
    { y0: 0.74, y1: 0.9, color: '#cfa64d', roughness: 0.24 }, // rim
    { y0: 0.9, y1: 1.0, color: '#8a6f36', roughness: 0.42 }, // base edge
  ];
  for (const b of bands) {
    base.ctx.fillStyle = b.color;
    base.ctx.fillRect(0, b.y0 * h, w, (b.y1 - b.y0) * h);
    const l = Math.round(b.roughness * 255);
    rough.ctx.fillStyle = `rgb(${l},${l},${l})`;
    rough.ctx.fillRect(0, b.y0 * h, w, (b.y1 - b.y0) * h);
  }
  for (let i = 0; i < 50; i++) {
    const x = rand() * w;
    const y0 = rand() * h;
    const len = 3 + rand() * 16;
    base.ctx.strokeStyle = rand() < 0.5 ? `rgba(255,238,180,${0.05 + rand() * 0.08})` : `rgba(60,42,14,${0.05 + rand() * 0.08})`;
    base.ctx.lineWidth = 0.6 + rand() * 1.1;
    base.ctx.beginPath();
    base.ctx.moveTo(x, y0);
    base.ctx.lineTo(x + (rand() - 0.5) * 2, y0 + len);
    base.ctx.stroke();
  }
  return {
    hullMap: canvasTexture(hull.canvas, true, 4),
    baseMap: canvasTexture(base.canvas, true, 4),
    baseRoughnessMap: canvasTexture(rough.canvas, false, 4),
  };
}

/** Soft ragged smoke/dust puff. */
export function createSmokePuffTexture(seed: number, size = 128): THREE.CanvasTexture {
  const { canvas, ctx } = make2d(size);
  const rand = mulberry32(seed);
  const c = size / 2;
  ctx.clearRect(0, 0, size, size);
  for (let i = 0; i < 22; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.pow(rand(), 0.7) * size * 0.24;
    const x = c + Math.cos(angle) * dist;
    const y = c + Math.sin(angle) * dist;
    const r = size * (0.1 + rand() * 0.18);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${0.14 + rand() * 0.12})`);
    g.addColorStop(0.55, 'rgba(255,255,255,0.07)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Circular falloff so the sprite never clips at its quad edge.
  const mask = ctx.createRadialGradient(c, c, size * 0.24, c, c, size * 0.5);
  mask.addColorStop(0, 'rgba(0,0,0,0)');
  mask.addColorStop(1, 'rgba(0,0,0,0.85)');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'source-over';
  return canvasTexture(canvas, true, 1);
}
