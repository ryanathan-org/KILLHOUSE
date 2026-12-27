import { CanvasTexture, NoColorSpace, RepeatWrapping, SRGBColorSpace, Texture } from 'three';

export interface TextureSet {
  map: Texture;
  normalMap: Texture;
  roughnessMap: Texture;
}

interface GeneratedCanvases {
  map: HTMLCanvasElement;
  normal: HTMLCanvasElement;
  roughness: HTMLCanvasElement;
}

const SIZE = 256;
const canvasCache = new Map<string, GeneratedCanvases>();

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

function hash2(ix: number, iy: number, seed: number): number {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

/** Tileable value noise on an integer lattice. */
function noise2(x: number, y: number, seed: number, period: number): number {
  const xf = Math.floor(x);
  const yf = Math.floor(y);
  const tx = smooth(x - xf);
  const ty = smooth(y - yf);
  const x0 = ((xf % period) + period) % period;
  const y0 = ((yf % period) + period) % period;
  const x1 = (x0 + 1) % period;
  const y1 = (y0 + 1) % period;
  const a = hash2(x0, y0, seed);
  const b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed);
  const d = hash2(x1, y1, seed);
  const top = a + (b - a) * tx;
  const bottom = c + (d - c) * tx;
  return top + (bottom - top) * ty;
}

function fbm(u: number, v: number, seed: number, basePeriod: number, octaves: number): number {
  let sum = 0;
  let amplitude = 0.5;
  let norm = 0;
  let period = basePeriod;
  let x = u;
  let y = v;
  for (let i = 0; i < octaves; i++) {
    sum += noise2(x, y, seed + i * 17, period) * amplitude;
    norm += amplitude;
    amplitude *= 0.5;
    x *= 2;
    y *= 2;
    period *= 2;
  }
  return sum / norm;
}

function makeCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  return canvas;
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v | 0;
}

function writePixel(data: Uint8ClampedArray, index: number, r: number, g: number, b: number, a = 255): void {
  data[index] = clampByte(r);
  data[index + 1] = clampByte(g);
  data[index + 2] = clampByte(b);
  data[index + 3] = clampByte(a);
}

/** Convert a tileable height field into a tangent-space normal map canvas. */
function heightToNormalCanvas(height: Float32Array, strength: number): HTMLCanvasElement {
  const canvas = makeCanvas();
  const ctx = canvas.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const at = (x: number, y: number) => height[((y + SIZE) % SIZE) * SIZE + ((x + SIZE) % SIZE)];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      let nx = -dx;
      let ny = -dy;
      let nz = 1;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;
      const index = (y * SIZE + x) * 4;
      data[index] = clampByte((nx * 0.5 + 0.5) * 255);
      data[index + 1] = clampByte((ny * 0.5 + 0.5) * 255);
      data[index + 2] = clampByte((nz * 0.5 + 0.5) * 255);
      data[index + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

function heightToRoughnessCanvas(rough: Float32Array): HTMLCanvasElement {
  const canvas = makeCanvas();
  const ctx = canvas.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  for (let i = 0; i < SIZE * SIZE; i++) {
    const v = clampByte(rough[i] * 255);
    data[i * 4] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

function makeTexture(canvas: HTMLCanvasElement, colorSpace: 'srgb' | 'data', repeatX: number, repeatY: number, anisotropy: number): CanvasTexture {
  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.anisotropy = anisotropy;
  texture.colorSpace = colorSpace === 'srgb' ? SRGBColorSpace : NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function textureSet(canvases: GeneratedCanvases, repeatX: number, repeatY: number, anisotropy: number): TextureSet {
  return {
    map: makeTexture(canvases.map, 'srgb', repeatX, repeatY, anisotropy),
    normalMap: makeTexture(canvases.normal, 'data', repeatX, repeatY, anisotropy),
    roughnessMap: makeTexture(canvases.roughness, 'data', repeatX, repeatY, anisotropy),
  };
}

// ---------------------------------------------------------------------------
// Rough poured concrete with formwork seams, cracks and aggregate.
// ---------------------------------------------------------------------------
function generateConcrete(): GeneratedCanvases {
  const map = makeCanvas();
  const ctx = map.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const height = new Float32Array(SIZE * SIZE);
  const rough = new Float32Array(SIZE * SIZE);
  const rand = mulberry32(1337);

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const v = y / SIZE;
      const broad = fbm(u, v, 11, 4, 4);
      const medium = fbm(u, v, 29, 12, 3);
      const fine = fbm(u, v, 53, 40, 2);
      const grain = rand();
      const aggregate = grain > 0.94 ? (grain - 0.94) * 900 : grain < 0.05 ? -(0.05 - grain) * 500 : 0;
      const heightValue = broad * 0.58 + medium * 0.27 + fine * 0.15;
      height[y * SIZE + x] = heightValue;
      const base = 86 + heightValue * 54 + aggregate * 0.24;
      let r = base * 1.02;
      let g = base * 1.0;
      let b = base * 0.95;
      // Damp stains / water marks in cold corners.
      const stain = fbm(u + 0.3, v + 0.1, 97, 3, 3);
      if (stain < 0.42) {
        const damp = (0.42 - stain) * 1.9;
        r *= 1 - damp * 0.4;
        g *= 1 - damp * 0.37;
        b *= 1 - damp * 0.3;
      }
      // Subtle warm/cool aggregate colour drift.
      const drift = (fbm(u, v, 71, 7, 2) - 0.5) * 16;
      r += drift;
      b -= drift * 0.6;
      const index = (y * SIZE + x) * 4;
      writePixel(data, index, r, g, b);
      rough[y * SIZE + x] = 0.72 + (1 - heightValue) * 0.2 + (grain - 0.5) * 0.05;
    }
  }
  ctx.putImageData(image, 0, 0);

  // Formwork seams and hairline cracks (drawn on top, then wrapped edges).
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = '#17191a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 1);
  ctx.lineTo(SIZE, 1);
  ctx.moveTo(1, 0);
  ctx.lineTo(1, SIZE);
  ctx.stroke();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = '#1c1e20';
  ctx.lineWidth = 1;
  const cracks: Array<[number, number, number, number, number, number, number, number]> = [
    [22, 112, 52, 96, 74, 132, 108, 146],
    [108, 146, 136, 154, 164, 132, 196, 138],
    [182, 42, 196, 64, 214, 72, 236, 54],
  ];
  for (const c of cracks) {
    ctx.beginPath();
    ctx.moveTo(c[0], c[1]);
    ctx.bezierCurveTo(c[2], c[3], c[4], c[5], c[6], c[7]);
    ctx.stroke();
  }
  ctx.restore();

  return { map, normal: heightToNormalCanvas(height, 9), roughness: heightToRoughnessCanvas(rough) };
}

// ---------------------------------------------------------------------------
// Scuffed sheet plywood with grain, knots and edge darkening.
// ---------------------------------------------------------------------------
function generatePlywood(): GeneratedCanvases {
  const map = makeCanvas();
  const ctx = map.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const height = new Float32Array(SIZE * SIZE);
  const rough = new Float32Array(SIZE * SIZE);
  const rand = mulberry32(4242);
  const knots = Array.from({ length: 4 }, () => ({
    x: rand() * SIZE,
    y: rand() * SIZE,
    rx: 10 + rand() * 16,
    ry: 4 + rand() * 6,
  }));

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const v = y / SIZE;
      const warp = fbm(u, v, 7, 3, 3) * 0.11;
      const grain = Math.sin((v * 46 + warp * 28 + fbm(u, v, 21, 9, 2) * 2.4) * Math.PI * 2);
      const fineGrain = fbm(u * 0.35, v * 3.0, 33, 20, 2);
      let tone = 0.48 + grain * 0.09 + (fineGrain - 0.5) * 0.28 + (fbm(u, v, 5, 4, 3) - 0.5) * 0.3;

      // Knots are stretched dark rings that locally warp the grain.
      let knotShade = 0;
      for (const knot of knots) {
        const dx = (x - knot.x) / knot.rx;
        const dy = (y - knot.y) / knot.ry;
        const d = dx * dx + dy * dy;
        if (d < 2.2) {
          knotShade = Math.max(knotShade, Math.exp(-d * 1.7) * (0.75 + 0.25 * Math.sin(d * 10)));
        }
      }
      tone -= knotShade * 0.32;
      let r = 142 * (0.62 + tone) + 12;
      let g = 108 * (0.62 + tone) + 4;
      let b = 68 * (0.62 + tone);
      // Scuffs and black overspray from training use.
      const scuff = fbm(u + 0.7, v + 0.4, 131, 5, 3);
      if (scuff > 0.63) {
        const k = (scuff - 0.63) * 2.4;
        r *= 1 - k * 0.6;
        g *= 1 - k * 0.6;
        b *= 1 - k * 0.56;
      }
      // Edge darkening at tile boundaries.
      const edge = Math.min(x, y, SIZE - 1 - x, SIZE - 1 - y);
      const edgeShade = edge < 6 ? 0.8 + edge * 0.032 : 1;
      const index = (y * SIZE + x) * 4;
      writePixel(data, index, r * edgeShade, g * edgeShade, b * edgeShade);
      height[y * SIZE + x] = tone + knotShade * 0.25 - (edge < 2 ? 0.35 : 0);
      rough[y * SIZE + x] = 0.62 + (1 - tone) * 0.18 + (scuff > 0.63 ? 0.1 : 0);
    }
  }
  ctx.putImageData(image, 0, 0);
  return { map, normal: heightToNormalCanvas(height, 8), roughness: heightToRoughnessCanvas(rough) };
}

// ---------------------------------------------------------------------------
// Ballistic rubber wall cladding made from shredded tyre crumb.
// ---------------------------------------------------------------------------
function generateRubber(): GeneratedCanvases {
  const map = makeCanvas();
  const ctx = map.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const height = new Float32Array(SIZE * SIZE);
  const rough = new Float32Array(SIZE * SIZE);
  const rand = mulberry32(909);
  const crumbPalette: Array<[number, number, number]> = [
    [24, 26, 27],
    [37, 39, 40],
    [52, 54, 55],
    [68, 69, 68],
    [58, 44, 38],
    [44, 48, 56],
  ];

  // Soft base variation at pixel scale.
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const n = fbm(x / SIZE, y / SIZE, 41, 8, 3);
      const base = 19 + n * 15;
      const index = (y * SIZE + x) * 4;
      writePixel(data, index, base, base * 1.02, base * 1.04);
      height[y * SIZE + x] = n * 0.35;
      rough[y * SIZE + x] = 0.88 + (rand() - 0.5) * 0.08;
    }
  }
  ctx.putImageData(image, 0, 0);

  // Tens of thousands of tiny crumb chips, drawn with wrapped copies so the
  // texture tiles cleanly on long walls.
  for (let i = 0; i < 5200; i++) {
    const cx = rand() * SIZE;
    const cy = rand() * SIZE;
    const rx = 0.8 + rand() * 2.6;
    const ry = 0.7 + rand() * 1.8;
    const palette = crumbPalette[(rand() * crumbPalette.length) | 0];
    const bright = 0.65 + rand() * 0.7;
    const rotation = rand() * Math.PI;
    ctx.fillStyle = `rgba(${clampByte(palette[0] * bright)},${clampByte(palette[1] * bright)},${clampByte(palette[2] * bright)},${0.55 + rand() * 0.4})`;
    for (let ox = -SIZE; ox <= SIZE; ox += SIZE) {
      for (let oy = -SIZE; oy <= SIZE; oy += SIZE) {
        if (cx + ox < -4 || cx + ox > SIZE + 4 || cy + oy < -4 || cy + oy > SIZE + 4) continue;
        ctx.beginPath();
        ctx.ellipse(cx + ox, cy + oy, rx, ry, rotation, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Rebuild a height field from the rendered luminance for the normal map.
  const finalData = ctx.getImageData(0, 0, SIZE, SIZE).data;
  for (let i = 0; i < SIZE * SIZE; i++) {
    height[i] = finalData[i * 4] / 255;
  }
  return { map, normal: heightToNormalCanvas(height, 5.5), roughness: heightToRoughnessCanvas(rough) };
}

// ---------------------------------------------------------------------------
// Dark Multicam / ranger-green ripstop fabric used on rolled sleeves and gear.
// ---------------------------------------------------------------------------
function generateFabric(): GeneratedCanvases {
  const map = makeCanvas();
  const ctx = map.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const height = new Float32Array(SIZE * SIZE);
  const rough = new Float32Array(SIZE * SIZE);
  const palette: Array<[number, number, number]> = [
    [39, 46, 33],
    [52, 59, 41],
    [70, 67, 45],
    [92, 83, 58],
    [29, 35, 28],
  ];

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const v = y / SIZE;
      const n1 = fbm(u, v, 3, 5, 3);
      const n2 = fbm(u + 0.37, v + 0.21, 19, 8, 3);
      const n3 = fbm(u + 0.11, v + 0.64, 47, 14, 2);
      let colorIndex = 0;
      if (n1 > 0.57) colorIndex = 1;
      if (n1 > 0.63 && n2 > 0.5) colorIndex = 2;
      if (n2 > 0.61) colorIndex = 3;
      if (n1 < 0.4) colorIndex = 4;
      if (n3 > 0.67 && n1 > 0.5) colorIndex = 2;
      const c = palette[colorIndex];
      // Ripstop weave: alternating warp/weft ribs and a faint reinforcement grid.
      const warp = Math.sin((x / SIZE) * Math.PI * 2 * 64);
      const weft = Math.sin((y / SIZE) * Math.PI * 2 * 64);
      const grid = Math.sin((x / SIZE) * Math.PI * 2 * 8) * Math.sin((y / SIZE) * Math.PI * 2 * 8);
      const weave = (x + y) % 2 === 0 ? 0.94 : 1.05;
      const shade = 0.88 + warp * 0.025 + weft * 0.025 + grid * 0.025;
      const grime = 0.82 + fbm(u, v, 77, 3, 2) * 0.3;
      const index = (y * SIZE + x) * 4;
      writePixel(data, index, c[0] * shade * weave * grime, c[1] * shade * weave * grime, c[2] * shade * weave * grime);
      height[y * SIZE + x] = 0.5 + warp * 0.12 + weft * 0.12 + (grid > 0.72 ? 0.12 : 0) + (n1 - 0.5) * 0.18;
      rough[y * SIZE + x] = 0.82 + (1 - n1) * 0.12;
    }
  }
  ctx.putImageData(image, 0, 0);
  return { map, normal: heightToNormalCanvas(height, 3.4), roughness: heightToRoughnessCanvas(rough) };
}

// ---------------------------------------------------------------------------
// Synthetic leather tactical glove: micro-pebble grain + stretch panels.
// ---------------------------------------------------------------------------
function generateGlove(): GeneratedCanvases {
  const map = makeCanvas();
  const ctx = map.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const height = new Float32Array(SIZE * SIZE);
  const rough = new Float32Array(SIZE * SIZE);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const v = y / SIZE;
      const base = fbm(u, v, 13, 5, 3);
      const cellA = fbm(u * 1.6, v * 1.6, 29, 22, 2);
      const cellB = fbm(u * 1.9, v * 1.9, 61, 26, 2);
      const pebble = Math.pow(Math.abs(cellA - cellB) + 0.5, 2.4);
      // Perforation dots on a staggered grid (touchscreen compatible fingers).
      const gx = (x % 16) - 8;
      const gy = (y % 16) - 8;
      const stagger = ((y / 16) | 0) % 2 === 0 ? 0 : 8;
      const px = ((x + stagger) % 16) - 8;
      const hole = gx * gx + gy * gy < 5 || px * px + gy * gy < 5 ? 0.45 : 0;
      const value = 27 + base * 18 + pebble * 8 - hole * 14;
      const index = (y * SIZE + x) * 4;
      writePixel(data, index, value * 0.96, value * 1.02, value * 0.93);
      height[y * SIZE + x] = pebble * 0.65 + base * 0.2 - hole * 0.8;
      rough[y * SIZE + x] = 0.58 + (1 - cellA) * 0.2 + hole * 0.25;
    }
  }
  ctx.putImageData(image, 0, 0);
  return { map, normal: heightToNormalCanvas(height, 5), roughness: heightToRoughnessCanvas(rough) };
}

// ---------------------------------------------------------------------------
// Painted steel range plate with chipped paint and grime.
// ---------------------------------------------------------------------------
function generatePlate(paint: 'white' | 'yellow'): GeneratedCanvases {
  const map = makeCanvas();
  const ctx = map.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const height = new Float32Array(SIZE * SIZE);
  const rough = new Float32Array(SIZE * SIZE);
  const baseColor: [number, number, number] = paint === 'white' ? [224, 220, 205] : [213, 172, 44];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const v = y / SIZE;
      const grime = fbm(u, v, 5, 4, 3);
      const chipNoise = fbm(u, v, 37, 9, 3);
      const speckle = fbm(u, v, 73, 30, 2);
      const edgeDist = Math.min(u, v, 1 - u, 1 - v);
      const edgeFactor = Math.max(0, 0.18 - edgeDist) * 3.2;
      const chipThreshold = 0.61 - edgeFactor * 0.22;
      const isChip = chipNoise + edgeFactor * 0.22 + (speckle - 0.5) * 0.25 > chipThreshold;
      let r = baseColor[0] * (0.8 + grime * 0.22);
      let g = baseColor[1] * (0.8 + grime * 0.22);
      let b = baseColor[2] * (0.8 + grime * 0.22);
      if (isChip) {
        const steel = 42 + speckle * 26;
        r = steel;
        g = steel * 1.02;
        b = steel * 1.05;
      }
      const scratch = Math.abs(fbm(u * 0.5, v * 3.1, 91, 12, 2) - 0.5) < 0.012 && grime > 0.46;
      if (scratch) {
        r *= 0.58;
        g *= 0.58;
        b *= 0.58;
      }
      const index = (y * SIZE + x) * 4;
      writePixel(data, index, r, g, b);
      height[y * SIZE + x] = isChip ? 0.2 : 0.62 + grime * 0.12 - (scratch ? 0.3 : 0);
      rough[y * SIZE + x] = isChip ? 0.46 : 0.52 + grime * 0.25;
    }
  }
  ctx.putImageData(image, 0, 0);
  return { map, normal: heightToNormalCanvas(height, 3), roughness: heightToRoughnessCanvas(rough) };
}

// ---------------------------------------------------------------------------
// Worn painted cinder-block wall (tile = 1.2 m: 6 courses x 2 blocks/row).
// ---------------------------------------------------------------------------
function generateCinderBlock(): GeneratedCanvases {
  const map = makeCanvas();
  const ctx = map.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const height = new Float32Array(SIZE * SIZE);
  const rough = new Float32Array(SIZE * SIZE);
  const rand = mulberry32(2468);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const v = y / SIZE;
      const courses = 6;
      const course = Math.min(courses - 1, Math.floor(v * courses));
      const fv = v * courses - course;
      const offs = course % 2 === 0 ? 0 : 0.5;
      const bu = u * 2 + offs;
      const fi = bu - Math.floor(bu);
      const mortar = fv < 0.075 || fv > 0.925 || fi < 0.03 || fi > 0.97;
      const grime = fbm(u, v, 31, 5, 3);
      const streak = fbm(u * 2.0, v * 0.4, 57, 6, 3);
      const chipNoise = fbm(u, v, 77, 14, 3);
      const fine = fbm(u, v, 91, 36, 2);
      const edgeNear = fv < 0.16 || fv > 0.84 || fi < 0.06 || fi > 0.94;
      const isChip = !mortar && chipNoise + (edgeNear ? 0.16 : 0) + (fine - 0.5) * 0.2 > 0.63;
      let r: number;
      let g: number;
      let b: number;
      let h: number;
      let ro: number;
      if (mortar) {
        const t = 0.8 + grime * 0.4;
        r = 96 * t;
        g = 94 * t;
        b = 88 * t;
        h = 0.28 + fine * 0.08;
        ro = 0.9;
      } else if (isChip) {
        const t = 0.75 + fine * 0.5;
        r = 122 * t;
        g = 120 * t;
        b = 112 * t;
        h = 0.5 + fine * 0.15;
        ro = 0.92;
      } else {
        // Worn industrial paint (muted green-grey) with damp streaks.
        const stain = streak < 0.44 ? (0.44 - streak) * 2.2 : 0;
        const t = 0.78 + grime * 0.22 + (fine - 0.5) * 0.08;
        r = (128 - stain * 46) * t;
        g = (131 - stain * 44) * t;
        b = (122 - stain * 38) * t;
        h = 0.68 + grime * 0.1 + (fine - 0.5) * 0.06;
        ro = 0.66 + grime * 0.22 + (rand() - 0.5) * 0.04;
      }
      const index = (y * SIZE + x) * 4;
      writePixel(data, index, r, g, b);
      height[y * SIZE + x] = h;
      rough[y * SIZE + x] = ro;
    }
  }
  ctx.putImageData(image, 0, 0);
  return { map, normal: heightToNormalCanvas(height, 16), roughness: heightToRoughnessCanvas(rough) };
}

// ---------------------------------------------------------------------------
// Corrugated galvanised steel roof deck with dirt runs and rust blooms.
// ---------------------------------------------------------------------------
function generateCorrugated(): GeneratedCanvases {
  const map = makeCanvas();
  const ctx = map.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const height = new Float32Array(SIZE * SIZE);
  const rough = new Float32Array(SIZE * SIZE);
  const rand = mulberry32(8642);
  const ribs = 8;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const v = y / SIZE;
      const prof = Math.sin(u * ribs * Math.PI * 2);
      const shade = 0.66 + 0.32 * (prof * 0.5 + 0.5);
      const grime = fbm(u, v, 13, 4, 3);
      const drip = fbm(u * 3.0, v * 0.35, 43, 7, 3);
      const rustN = fbm(u, v, 71, 10, 4);
      const speck = fbm(u, v, 101, 30, 2);
      const rust = rustN > 0.62 ? Math.min(1, (rustN - 0.62) * 5.5) : 0;
      const dirt = Math.max(0, 0.5 - drip) * 0.9 + Math.max(0, 0.42 - grime) * 0.7;
      let r = (128 + (speck - 0.5) * 14) * shade;
      let g = (136 + (speck - 0.5) * 14) * shade;
      let b = (142 + (speck - 0.5) * 12) * shade;
      r *= 1 - dirt * 0.42;
      g *= 1 - dirt * 0.4;
      b *= 1 - dirt * 0.36;
      if (rust > 0) {
        r = r * (1 - rust) + 126 * rust * shade;
        g = g * (1 - rust) + 66 * rust * shade;
        b = b * (1 - rust) + 32 * rust * shade;
      }
      const index = (y * SIZE + x) * 4;
      writePixel(data, index, r, g, b);
      height[y * SIZE + x] = 0.5 + 0.42 * prof;
      rough[y * SIZE + x] = 0.4 + rust * 0.35 + dirt * 0.3 + grime * 0.1 + (rand() - 0.5) * 0.03;
    }
  }
  ctx.putImageData(image, 0, 0);
  return { map, normal: heightToNormalCanvas(height, 18), roughness: heightToRoughnessCanvas(rough) };
}

// ---------------------------------------------------------------------------
// Painted sheet steel: grime, fine scratches, chipped paint and rust bloom.
// ---------------------------------------------------------------------------
function generatePaintedMetal(base: [number, number, number], seed: number): GeneratedCanvases {
  const map = makeCanvas();
  const ctx = map.getContext('2d')!;
  const image = ctx.createImageData(SIZE, SIZE);
  const data = image.data;
  const height = new Float32Array(SIZE * SIZE);
  const rough = new Float32Array(SIZE * SIZE);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE;
      const v = y / SIZE;
      const grime = fbm(u, v, seed + 1, 5, 3);
      const speck = fbm(u, v, seed + 2, 26, 2);
      const scratchN = Math.abs(fbm(u * 0.35, v * 2.8, seed + 3, 10, 2) - 0.5);
      const scratch = scratchN < 0.012;
      const chipN = fbm(u, v, seed + 4, 9, 4);
      const edge = Math.max(0, 0.12 - Math.min(u, 1 - u)) + Math.max(0, 0.12 - Math.min(v, 1 - v));
      const isChip = chipN + edge * 0.45 > 0.66;
      const rustN = fbm(u, v, seed + 5, 7, 4);
      const rustHalo = !isChip && rustN > 0.63;
      const t = 0.78 + grime * 0.3;
      let r = base[0] * t;
      let g = base[1] * t;
      let b = base[2] * t;
      if (rustHalo) {
        const k = Math.min(1, (rustN - 0.63) * 5) * 0.6;
        r = r * (1 - k) + 118 * k;
        g = g * (1 - k) + 62 * k;
        b = b * (1 - k) + 30 * k;
      }
      if (isChip) {
        const steel = 56 + speck * 34;
        r = steel;
        g = steel * 1.02;
        b = steel * 1.06;
      }
      if (scratch) {
        r *= 0.66;
        g *= 0.66;
        b *= 0.66;
      }
      const index = (y * SIZE + x) * 4;
      writePixel(data, index, r, g, b);
      height[y * SIZE + x] = isChip ? 0.26 : scratch ? 0.46 : 0.62 + grime * 0.12;
      rough[y * SIZE + x] = isChippy(isChip, rustHalo, grime, speck);
    }
  }
  ctx.putImageData(image, 0, 0);
  return { map, normal: heightToNormalCanvas(height, 5), roughness: heightToRoughnessCanvas(rough) };
}

function isChippy(isChip: boolean, rustHalo: boolean, grime: number, speck: number): number {
  if (isChip) return 0.52;
  if (rustHalo) return 0.84;
  return 0.38 + grime * 0.24 + (speck - 0.5) * 0.08;
}

function getOrGenerate(key: string, generator: () => GeneratedCanvases): GeneratedCanvases {
  const existing = canvasCache.get(key);
  if (existing) return existing;
  const generated = generator();
  canvasCache.set(key, generated);
  return generated;
}

export function getConcreteTextures(repeatX = 1, repeatY = 1, anisotropy = 8): TextureSet {
  return textureSet(getOrGenerate('concrete', generateConcrete), repeatX, repeatY, anisotropy);
}

export function getPlywoodTextures(repeatX = 1, repeatY = 1, anisotropy = 8): TextureSet {
  return textureSet(getOrGenerate('plywood', generatePlywood), repeatX, repeatY, anisotropy);
}

export function getRubberTextures(repeatX = 1, repeatY = 1, anisotropy = 8): TextureSet {
  return textureSet(getOrGenerate('rubber', generateRubber), repeatX, repeatY, anisotropy);
}

export function getFabricTextures(repeatX = 1, repeatY = 1, anisotropy = 8): TextureSet {
  return textureSet(getOrGenerate('fabric', generateFabric), repeatX, repeatY, anisotropy);
}

export function getGloveTextures(repeatX = 1, repeatY = 1, anisotropy = 8): TextureSet {
  return textureSet(getOrGenerate('glove', generateGlove), repeatX, repeatY, anisotropy);
}

export function getPlateTextures(paint: 'white' | 'yellow', repeatX = 1, repeatY = 1, anisotropy = 8): TextureSet {
  return textureSet(getOrGenerate(`plate-${paint}`, () => generatePlate(paint)), repeatX, repeatY, anisotropy);
}

export function getCinderBlockTextures(repeatX = 1, repeatY = 1, anisotropy = 8): TextureSet {
  return textureSet(getOrGenerate('cinderblock', generateCinderBlock), repeatX, repeatY, anisotropy);
}

export function getCorrugatedTextures(repeatX = 1, repeatY = 1, anisotropy = 8): TextureSet {
  return textureSet(getOrGenerate('corrugated', generateCorrugated), repeatX, repeatY, anisotropy);
}

export type PaintedMetalVariant = 'slate' | 'dark' | 'zinc' | 'green' | 'blue' | 'red' | 'olive';

const PAINTED_METAL_PALETTE: Record<PaintedMetalVariant, { base: [number, number, number]; seed: number }> = {
  slate: { base: [92, 102, 110], seed: 101 },
  dark: { base: [44, 50, 56], seed: 211 },
  zinc: { base: [152, 158, 162], seed: 307 },
  green: { base: [70, 96, 84], seed: 401 },
  blue: { base: [58, 92, 120], seed: 503 },
  red: { base: [128, 58, 46], seed: 601 },
  olive: { base: [82, 88, 60], seed: 701 },
};

export function getPaintedMetalTextures(variant: PaintedMetalVariant, repeatX = 1, repeatY = 1, anisotropy = 8): TextureSet {
  const entry = PAINTED_METAL_PALETTE[variant];
  return textureSet(
    getOrGenerate(`painted-${variant}`, () => generatePaintedMetal(entry.base, entry.seed)),
    repeatX,
    repeatY,
    anisotropy,
  );
}

/** Radial light-falloff sprite used for halos, dust motes and lamp haze cones. */
export function createRadialGlowTexture(size = 128): CanvasTexture {
  const key = `glow-${size}`;
  let canvas = canvasCache.get(key)?.map;
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.16, 'rgba(255,255,255,0.8)');
    gradient.addColorStop(0.42, 'rgba(255,255,255,0.22)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    canvasCache.set(key, { map: canvas, normal: canvas, roughness: canvas });
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/** One-shot radial lead splat with fly-off droplets for steel target impacts. */
export function createLeadSplatterTexture(size = 128): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(8821);
  const cx = size / 2;
  const cy = size / 2;
  ctx.clearRect(0, 0, size, size);

  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 0.3);
  core.addColorStop(0, 'rgba(22,22,23,0.98)');
  core.addColorStop(0.35, 'rgba(34,34,35,0.9)');
  core.addColorStop(0.62, 'rgba(38,38,39,0.45)');
  core.addColorStop(1, 'rgba(40,40,42,0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, size, size);

  // Irregular scorched halo.
  for (let i = 0; i < 46; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = rand() * size * 0.24;
    const radius = 2 + rand() * 9;
    const x = cx + Math.cos(angle) * dist * (0.75 + rand() * 0.5);
    const y = cy + Math.sin(angle) * dist * (0.75 + rand() * 0.5);
    ctx.fillStyle = `rgba(28,28,30,${0.18 + rand() * 0.35})`;
    ctx.beginPath();
    ctx.ellipse(x, y, radius * (0.8 + rand() * 0.8), radius * (0.6 + rand() * 0.6), rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  // Dense lead core + splash fingers.
  ctx.fillStyle = 'rgba(17,17,19,0.98)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, size * 0.105, size * 0.09, rand() * Math.PI, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 30; i++) {
    const angle = rand() * Math.PI * 2;
    const inner = size * 0.07;
    const outer = inner + size * (0.05 + rand() * 0.18);
    const width = 1.2 + rand() * 3.8;
    ctx.strokeStyle = `rgba(24,24,26,${0.65 + rand() * 0.35})`;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
    ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
    ctx.stroke();
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/** Reusable bullet-hole decal for plaster, plywood and concrete. */
export function createBulletHoleTexture(size = 64): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const c = size / 2;
  const gradient = ctx.createRadialGradient(c, c, 0, c, c, c);
  gradient.addColorStop(0, 'rgba(4,4,5,1)');
  gradient.addColorStop(0.22, 'rgba(8,8,9,0.98)');
  gradient.addColorStop(0.4, 'rgba(20,19,18,0.75)');
  gradient.addColorStop(0.7, 'rgba(35,32,30,0.25)');
  gradient.addColorStop(1, 'rgba(35,32,30,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
