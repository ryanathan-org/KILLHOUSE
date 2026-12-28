import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Physics } from '../core/Physics';
import { Breakables } from './Breakables';
import { BLOCK_PORTALS, BLOCK_ZONES, buildBlock } from './Block';
import type { Props } from './Props';
import {
  getCinderBlockTextures,
  getConcreteTextures,
  getCorrugatedTextures,
  getPaintedMetalTextures,
  getPlywoodTextures,
  getRubberTextures,
} from './ProceduralTex';

type Surface = 'concrete' | 'plywood' | 'rubber' | 'metal';
export type FloorSurface = 'concrete' | 'rubber';

interface LampState {
  root: THREE.Group;
  bulb: THREE.Mesh;
  bulbMat: THREE.MeshStandardMaterial;
  glowMat: THREE.SpriteMaterial;
  glow: THREE.Sprite;
  color: THREE.Color;
  base: number;
  mode: 0 | 1 | 2;
  seed: number;
  sway: number;
  phase: number;
  /** Current flicker factor (0..~1.2). */
  f: number;
  /** Visibility zone bits this fixture belongs to. */
  zoneMask: number;
  /** Shot out. */
  broken: boolean;
}

interface Mats {
  concreteFloor: THREE.MeshStandardMaterial;
  concreteWall: THREE.MeshStandardMaterial;
  concreteCeil: THREE.MeshStandardMaterial;
  brickWall: THREE.MeshStandardMaterial;
  plywood: THREE.MeshStandardMaterial;
  plywoodPainted: THREE.MeshStandardMaterial;
  woodDark: THREE.MeshStandardMaterial;
  rubberMat: THREE.MeshStandardMaterial;
  rubberClad: THREE.MeshStandardMaterial;
  tire: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  darkSteel: THREE.MeshStandardMaterial;
  galvanized: THREE.MeshStandardMaterial;
  hazard: THREE.MeshStandardMaterial;
  lampShade: THREE.MeshStandardMaterial;
  doorPaint: THREE.MeshStandardMaterial;
  drumBlue: THREE.MeshStandardMaterial;
  drumRed: THREE.MeshStandardMaterial;
  catwalk: THREE.MeshStandardMaterial;
  floorJoint: THREE.MeshStandardMaterial;
  laneLine: THREE.MeshStandardMaterial;
  ammoCrate: THREE.MeshStandardMaterial;
  oliveMetal: THREE.MeshStandardMaterial;
  ammoLed: THREE.MeshStandardMaterial;
  stainOil: THREE.MeshStandardMaterial;
  stainDamp: THREE.MeshStandardMaterial;
  stainRust: THREE.MeshStandardMaterial;
  puddle: THREE.MeshStandardMaterial;
  paper: THREE.MeshStandardMaterial;
  grilleDark: THREE.MeshStandardMaterial;
}

interface Gap {
  axis: 'x' | 'z';
  pos: number;
  a: number;
  b: number;
}

const H = 3.55;
const WALL_T = 0.22;
// Deep range hall to the north (z -11 .. -27) with ammo/storage wings on
// both sides: total footprint 58 m x 38 m (core 26 x 22 + north block).
const DEEP_X = 17;
const WING_X = 29;
const DEEP_Z = -27;

const GAPS: Gap[] = [
  // H1 (z = 3.4)
  { axis: 'x', pos: 3.4, a: -10.8, b: -9.2 },
  { axis: 'x', pos: 3.4, a: -1.0, b: 1.0 },
  { axis: 'x', pos: 3.4, a: 8.2, b: 9.8 },
  // H2 (z = -3.4)
  { axis: 'x', pos: -3.4, a: -10.0, b: -8.4 },
  { axis: 'x', pos: -3.4, a: 1.2, b: 2.8 },
  { axis: 'x', pos: -3.4, a: 8.4, b: 10.0 },
  // V1..V6
  { axis: 'z', pos: -4.6, a: 7.4, b: 8.8 },
  { axis: 'z', pos: 4.6, a: 5.2, b: 6.8 },
  { axis: 'z', pos: -3.2, a: -8.0, b: -6.4 },
  { axis: 'z', pos: 4.4, a: -9.2, b: -7.8 },
  { axis: 'z', pos: -3.0, a: -1.2, b: 0.4 },
  { axis: 'z', pos: 4.2, a: -2.2, b: -0.6 },
  // North wall (z = -11) openings into the deep range hall
  { axis: 'x', pos: -11, a: -9.9, b: -8.3 },
  { axis: 'x', pos: -11, a: -6.9, b: -5.5 },
  { axis: 'x', pos: -11, a: 7.95, b: 9.55 },
  // Deep hall side walls (x = -/+17) openings into the ammo / storage wings
  { axis: 'z', pos: -17, a: -15.6, b: -14.0 },
  { axis: 'z', pos: -17, a: -23.9, b: -22.3 },
  { axis: 'z', pos: 17, a: -15.4, b: -13.8 },
  { axis: 'z', pos: 17, a: -24.0, b: -22.4 },
  // Wing partition walls (z = -19)
  { axis: 'x', pos: -19, a: -24.9, b: -23.3 },
  { axis: 'x', pos: -19, a: 22.9, b: 24.5 },
];
// Openings cut into the deep hall's south wall (kept in sync with GAPS above).
const DEEP_DOORWAYS: Array<[number, number]> = [
  [-9.9, -8.3],
  [-6.9, -5.5],
  [7.95, 9.55],
];
// Only the lamps nearest the camera own a real PointLight; the rest keep
// their emissive bulb + glow sprite. Keeps the per-pixel light loop short.
const LAMP_LIGHT_POOL = 6;
const AMMO_CRATE_RADIUS = 1.5;
const FIXTURE_MATERIAL = new THREE.MeshBasicMaterial();

// ---------------------------------------------------------------------------
// Visibility zones. The map is split into 9 core rooms, the deep range hall
// and 4 side rooms. Every static mesh is tagged with a bitmask of the zones it
// belongs to (walls on a boundary belong to both sides). Each frame the
// camera's horizontal view cone is propagated through doorway portals (2D
// angular clipping through convex rooms) and only reachable zones are drawn,
// so looking at a wall skips every room behind it.
// ---------------------------------------------------------------------------
const ZONE = {
  FrontWest: 0,
  FrontCentre: 1,
  FrontEast: 2,
  MidWest: 3,
  MidCentre: 4,
  MidEast: 5,
  BackWest: 6,
  BackCentre: 7,
  BackEast: 8,
  Deep: 9,
  WingAmmo: 10,
  WingGear: 11,
  WingArmory: 12,
  WingStore: 13,
} as const;

interface ZoneDef {
  id: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

const ZONES: ZoneDef[] = [
  // Front band (z 3.4 .. 11)
  { id: ZONE.FrontWest, minX: -13, maxX: -4.6, minZ: 3.4, maxZ: 11 },
  { id: ZONE.FrontCentre, minX: -4.6, maxX: 4.6, minZ: 3.4, maxZ: 11 },
  { id: ZONE.FrontEast, minX: 4.6, maxX: 13, minZ: 3.4, maxZ: 11 },
  // Middle band (z -3.4 .. 3.4)
  { id: ZONE.MidWest, minX: -13, maxX: -3.0, minZ: -3.4, maxZ: 3.4 },
  { id: ZONE.MidCentre, minX: -3.0, maxX: 4.2, minZ: -3.4, maxZ: 3.4 },
  { id: ZONE.MidEast, minX: 4.2, maxX: 13, minZ: -3.4, maxZ: 3.4 },
  // Back band (z -11 .. -3.4)
  { id: ZONE.BackWest, minX: -13, maxX: -3.2, minZ: -11, maxZ: -3.4 },
  { id: ZONE.BackCentre, minX: -3.2, maxX: 4.4, minZ: -11, maxZ: -3.4 },
  { id: ZONE.BackEast, minX: 4.4, maxX: 13, minZ: -11, maxZ: -3.4 },
  // Deep range hall + side rooms
  { id: ZONE.Deep, minX: -17, maxX: 17, minZ: -27, maxZ: -11 },
  { id: ZONE.WingAmmo, minX: -29, maxX: -17, minZ: -19, maxZ: -11 },
  { id: ZONE.WingGear, minX: -29, maxX: -17, minZ: -27, maxZ: -19 },
  { id: ZONE.WingArmory, minX: 17, maxX: 29, minZ: -19, maxZ: -11 },
  { id: ZONE.WingStore, minX: 17, maxX: 29, minZ: -27, maxZ: -19 },
  ...BLOCK_ZONES,
];

/** Doorway portals: `along: 'x'` is a wall plane z = pos with the opening on
 *  x ∈ [min, max]; `along: 'z'` is a wall plane x = pos with the opening on
 *  z ∈ [min, max]. Kept in sync with GAPS above. */
interface PortalDef {
  a: number;
  b: number;
  along: 'x' | 'z';
  pos: number;
  min: number;
  max: number;
  /** The door that can shut it. */
  door?: number;
}

const PORTALS: PortalDef[] = [
  // H1 (z = 3.4)
  { a: ZONE.FrontWest, b: ZONE.MidWest, along: 'x', pos: 3.4, min: -10.8, max: -9.2 },
  { a: ZONE.FrontCentre, b: ZONE.MidCentre, along: 'x', pos: 3.4, min: -1.0, max: 1.0 },
  { a: ZONE.FrontEast, b: ZONE.MidEast, along: 'x', pos: 3.4, min: 8.2, max: 9.8 },
  // H2 (z = -3.4)
  { a: ZONE.MidWest, b: ZONE.BackWest, along: 'x', pos: -3.4, min: -10.0, max: -8.4 },
  { a: ZONE.MidCentre, b: ZONE.BackCentre, along: 'x', pos: -3.4, min: 1.2, max: 2.8 },
  { a: ZONE.MidEast, b: ZONE.BackEast, along: 'x', pos: -3.4, min: 8.4, max: 10.0 },
  // V1 / V2 (front band)
  { a: ZONE.FrontWest, b: ZONE.FrontCentre, along: 'z', pos: -4.6, min: 7.4, max: 8.8 },
  { a: ZONE.FrontCentre, b: ZONE.FrontEast, along: 'z', pos: 4.6, min: 5.2, max: 6.8 },
  // V5 / V6 (middle band)
  { a: ZONE.MidWest, b: ZONE.MidCentre, along: 'z', pos: -3.0, min: -1.2, max: 0.4 },
  { a: ZONE.MidCentre, b: ZONE.MidEast, along: 'z', pos: 4.2, min: -2.2, max: -0.6 },
  // V3 / V4 (back band)
  { a: ZONE.BackWest, b: ZONE.BackCentre, along: 'z', pos: -3.2, min: -8.0, max: -6.4 },
  { a: ZONE.BackCentre, b: ZONE.BackEast, along: 'z', pos: 4.4, min: -9.2, max: -7.8 },
  // Core north wall (z = -11) into the deep range hall
  { a: ZONE.BackWest, b: ZONE.Deep, along: 'x', pos: -11, min: -9.9, max: -8.3 },
  { a: ZONE.BackCentre, b: ZONE.Deep, along: 'x', pos: -11, min: -6.9, max: -5.5 },
  { a: ZONE.BackEast, b: ZONE.Deep, along: 'x', pos: -11, min: 7.95, max: 9.55 },
  // Deep hall side walls into the wings
  { a: ZONE.Deep, b: ZONE.WingAmmo, along: 'z', pos: -17, min: -15.6, max: -14.0 },
  { a: ZONE.Deep, b: ZONE.WingGear, along: 'z', pos: -17, min: -23.9, max: -22.3 },
  { a: ZONE.Deep, b: ZONE.WingArmory, along: 'z', pos: 17, min: -15.4, max: -13.8 },
  { a: ZONE.Deep, b: ZONE.WingStore, along: 'z', pos: 17, min: -24.0, max: -22.4 },
  // Wing partition walls (z = -19)
  { a: ZONE.WingAmmo, b: ZONE.WingGear, along: 'x', pos: -19, min: -24.9, max: -23.3 },
  { a: ZONE.WingArmory, b: ZONE.WingStore, along: 'x', pos: -19, min: 22.9, max: 24.5 },
  ...BLOCK_PORTALS,
];

export const ZONE_ALL = (1 << ZONES.length) - 1;

/** Zone index containing (x, z); falls back to the nearest zone centre. */
export function zoneIndexAt(x: number, z: number): number {
  for (const zn of ZONES) {
    if (x >= zn.minX && x <= zn.maxX && z >= zn.minZ && z <= zn.maxZ) return zn.id;
  }
  let best = 0;
  let bestD = Infinity;
  for (const zn of ZONES) {
    const dx = x - (zn.minX + zn.maxX) * 0.5;
    const dz = z - (zn.minZ + zn.maxZ) * 0.5;
    const d = dx * dx + dz * dz;
    if (d < bestD) {
      bestD = d;
      best = zn.id;
    }
  }
  return best;
}

/** Single-zone visibility bitmask for a world point. */
export function zoneMaskAt(x: number, z: number): number {
  return 1 << zoneIndexAt(x, z);
}

function toColorSpace(tex: THREE.CanvasTexture, srgb: boolean): THREE.CanvasTexture {
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createHazardTexture(): THREE.CanvasTexture {
  const s = 256;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#c9991f';
  ctx.fillRect(0, 0, s, s);
  ctx.fillStyle = '#13130f';
  for (let i = -s; i < s * 2; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 32, 0);
    ctx.lineTo(i + 32 + s, s);
    ctx.lineTo(i + s, s);
    ctx.closePath();
    ctx.fill();
  }
  // Grime + scuffs so the paint does not look freshly printed.
  ctx.fillStyle = 'rgba(10,10,8,0.22)';
  for (let i = 0; i < 180; i++) {
    ctx.fillRect((Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * s, (Math.sin(i * 78.233) * 12543.21 % 1 + 1) % 1 * s, 1 + (i % 4), 1 + ((i * 3) % 3));
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return toColorSpace(tex, true);
}

function createDiamondPlateTexture(): THREE.CanvasTexture {
  const s = 128;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#3a4044';
  ctx.fillRect(0, 0, s, s);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const cx = x * 16 + (y % 2 === 0 ? 4 : 12);
      const cy = y * 16 + 8;
      const light = (x + y) % 2 === 0;
      ctx.strokeStyle = light ? 'rgba(146,156,162,0.8)' : 'rgba(20,23,25,0.85)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 4, cy - 4);
      ctx.lineTo(cx + 4, cy + 4);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return toColorSpace(tex, true);
}

function createExitTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#03130a';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#4dff90';
  ctx.lineWidth = 9;
  ctx.strokeRect(9, 9, w - 18, h - 18);
  ctx.fillStyle = '#a8ffcb';
  ctx.font = '900 108px "Arial Black", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EXIT', 218, 86);
  ctx.fillStyle = '#74ffa9';
  ctx.fillRect(388, 69, 52, 22);
  ctx.beginPath();
  ctx.moveTo(432, 46);
  ctx.lineTo(488, 80);
  ctx.lineTo(432, 114);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(canvas);
  return toColorSpace(tex, true);
}

function createSignTexture(title: string, subtitle: string, accent: string, warn = false): THREE.CanvasTexture {
  const w = 1024;
  const h = 340;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0b0f10';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 9;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, w - 52, h - 52);
  if (warn) {
    ctx.fillStyle = accent;
    ctx.fillRect(26, 26, 190, 42);
  }
  ctx.fillStyle = '#f1ecdc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const titleSize = Math.min(104, Math.floor(900 / Math.max(6, title.length * 0.6)));
  ctx.font = `900 ${titleSize}px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif`;
  ctx.fillText(title, w / 2, subtitle ? 140 : 170);
  if (subtitle) {
    ctx.fillStyle = accent;
    ctx.font = '700 42px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif';
    ctx.fillText(subtitle, w / 2, 252);
  }
  // Border rivets.
  ctx.fillStyle = 'rgba(190,196,192,0.55)';
  for (const rx of [44, w - 44]) {
    for (const ry of [44, h - 44]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  return toColorSpace(tex, true);
}

function createBayTexture(label: string): THREE.CanvasTexture {
  const w = 512;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);
  ctx.globalAlpha = 0.82;
  ctx.strokeStyle = '#d8b258';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.fillStyle = '#d8b258';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 92px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif';
  ctx.fillText(label, w / 2, 84);
  // Worn paint chips.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  for (let i = 0; i < 140; i++) {
    const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * w;
    const y = ((Math.sin(i * 78.233) * 12543.21) % 1 + 1) % 1 * h;
    ctx.fillRect(x, y, 2 + (i % 5), 1 + (i % 3));
  }
  ctx.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  return toColorSpace(tex, true);
}

type StainKind = 'oil' | 'damp' | 'rust' | 'puddle';

const stainTextureCache = new Map<StainKind, THREE.CanvasTexture>();

function smooth01(a: number, b: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function noise2(a: number, b: number): number {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

/**
 * Procedural surface blemishes for floor and wall decals: glossy oil stains,
 * matte damp patches with a mineral rim, vertical rust streaks and dark wet
 * puddles. All are alpha maps; colour is authored in the canvas.
 */
function createStainTexture(kind: StainKind): THREE.CanvasTexture {
  const cached = stainTextureCache.get(kind);
  if (cached) return cached;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const seed = kind === 'oil' ? 3.1 : kind === 'damp' ? 7.7 : kind === 'rust' ? 11.3 : 17.9;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size - 0.5;
      const v = (y + 0.5) / size - 0.5;
      const r = Math.hypot(u, v) * 2;
      const ang = Math.atan2(v, u);
      const n = noise2(Math.floor(x / 3) + seed, Math.floor(y / 3) - seed) * 0.3 + noise2(x, y) * 0.08;
      let a = 0;
      let cr = 0;
      let cg = 0;
      let cb = 0;
      if (kind === 'rust') {
        // Vertical drip streaks running down from the top edge (v = -0.5).
        const run = v + 0.5;
        const col = noise2(Math.floor((u + 0.5) * 22) + seed, 1.7);
        const streak = Math.pow(Math.max(0, 1 - run / (0.25 + col * 0.75)), 1.4) * (0.35 + col * 0.65);
        const band = smooth01(0.0, 0.07, run) * (1 - smooth01(0.86, 1.0, run));
        const fadeX = 1 - smooth01(0.3, 0.48, Math.abs(u) + (noise2(Math.floor(y / 6), 4.2) - 0.5) * 0.08);
        a = Math.min(1, streak * band * fadeX * 0.9);
        cr = 118 + col * 32;
        cg = 62 + col * 20;
        cb = 28 + col * 12;
      } else {
        const wob = 1 + 0.16 * Math.sin(ang * 3 + seed) + 0.09 * Math.sin(ang * 5 + seed * 2.3) + 0.05 * Math.sin(ang * 9 + seed * 4.1);
        const edge = 0.78 * wob;
        const body = 1 - smooth01(edge - 0.18, edge, r);
        if (kind === 'oil') {
          a = Math.max(0, body - n * 0.55) * 0.85;
          cr = 10;
          cg = 9;
          cb = 8;
        } else if (kind === 'puddle') {
          a = Math.max(0, body - n * 0.22) * 0.82;
          cr = 4;
          cg = 6;
          cb = 8;
        } else {
          const rim = Math.exp(-Math.pow((r - edge * 0.82) / 0.09, 2));
          const core = 1 - smooth01(edge * 0.2, edge * 0.95, r);
          cr = 24 + rim * 30;
          cg = 23 + rim * 25;
          cb = 20 + rim * 18;
          a = Math.min(1, (core * 0.5 + rim * 0.34 + body * 0.2) * (0.75 + n * 0.5));
        }
      }
      const i = (y * size + x) * 4;
      d[i] = Math.round(Math.min(255, cr));
      d[i + 1] = Math.round(Math.min(255, cg));
      d[i + 2] = Math.round(Math.min(255, cb));
      d[i + 3] = Math.round(Math.max(0, Math.min(1, a)) * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  toColorSpace(tex, true);
  stainTextureCache.set(kind, tex);
  return tex;
}

let paperTexture: THREE.CanvasTexture | null = null;

/** Pinned A4 sheet with printed lines for notice boards. */
function getPaperTexture(): THREE.CanvasTexture {
  if (paperTexture) return paperTexture;
  const w = 128;
  const h = 180;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#cfc8b4';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#2b2d2f';
  ctx.fillRect(12, 12, 74, 10);
  ctx.fillStyle = '#7a2c24';
  ctx.fillRect(12, 30, 44, 6);
  ctx.fillStyle = 'rgba(30,32,34,0.55)';
  for (let i = 0; i < 16; i++) {
    const y = 48 + i * 7.4;
    const len = 30 + ((i * 37) % 70);
    ctx.fillRect(12, y, Math.min(len, w - 24), 2);
  }
  // Fold shadow + coffee ring.
  ctx.fillStyle = 'rgba(60,50,38,0.16)';
  ctx.beginPath();
  ctx.arc(96, 132, 15, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(60,50,38,0.28)';
  ctx.stroke();
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(40,36,28,${0.03 + noise2(i, 2.2) * 0.06})`;
    ctx.fillRect(noise2(i, 1.1) * w, noise2(i, 3.3) * h, 2 + noise2(i, 5.7) * 5, 1 + noise2(i, 7.1) * 3);
  }
  paperTexture = toColorSpace(new THREE.CanvasTexture(canvas), true);
  paperTexture.anisotropy = 4;
  return paperTexture;
}

let ammoStencilTexture: THREE.CanvasTexture | null = null;

function getAmmoStencilTexture(): THREE.CanvasTexture {
  if (ammoStencilTexture) return ammoStencilTexture;
  const w = 512;
  const h = 192;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#e4d9a8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = '900 44px Bahnschrift, "DIN Alternate", Arial, sans-serif';
  ctx.fillText('AMMUNITION', 18, 46);
  ctx.font = '700 32px Bahnschrift, "DIN Alternate", Arial, sans-serif';
  ctx.fillText('9 x 19 MM   68 RDS', 18, 96);
  ctx.font = '600 26px Bahnschrift, "DIN Alternate", Arial, sans-serif';
  ctx.fillText('LOT 04-26   AXON RANGE SUPPLY', 18, 144);
  // Worn stencil: knock flecks out of the paint.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  for (let i = 0; i < 260; i++) {
    const x = (((Math.sin(i * 12.9898) * 43758.5453) % 1) + 1) % 1 * w;
    const y = (((Math.sin(i * 78.233) * 12543.21) % 1) + 1) % 1 * h;
    ctx.fillRect(x, y, 1 + (i % 5), 1 + (i % 3));
  }
  ctx.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  ammoStencilTexture = toColorSpace(tex, true);
  return ammoStencilTexture;
}

/**
 * Three-bay deep killhouse: 9 rooms behind plywood/concrete partitions,
 * overhead steel trusses, catwalk, ducting, cage lamps and a reset console nook.
 * Every bullet-blocking mesh is registered in `solids` with a `surface` tag.
 */
export class KillhouseMap {
  readonly group = new THREE.Group();
  readonly solids: THREE.Mesh[] = [];
  readonly spawn = new THREE.Vector3(0, 0, 8.7);
  /** Resupply ammo crate positions (world XZ). */
  readonly ammoCrates: Array<{ x: number; z: number }> = [];

  readonly breakables: Breakables;
  /** Built after batching, so their hit shapes stay out of the merged meshes. */
  private readonly fixtures: (() => void)[] = [];

  readonly physics: Physics;
  readonly mats: Mats;
  private readonly glowTex: THREE.CanvasTexture;
  private readonly exitTexture: THREE.CanvasTexture;
  private readonly lamps: LampState[] = [];
  private readonly lampPool: THREE.PointLight[] = [];
  private readonly poolOwner: number[] = [];
  private poolTimer = 0;
  private lampBudget = LAMP_LIGHT_POOL;
  private lampGain = 1;
  private readonly viewPos = new THREE.Vector3(0, 1.6, 8.7);
  // Zone-culled static objects (merged batches, signs, labels, lamps, doors).
  private readonly zoneObjects: Array<{ obj: THREE.Object3D; mask: number }> = [];
  private readonly visWorldBox = new THREE.Box3();
  private readonly visCam = new THREE.Vector3();
  private visibleZoneMask = ZONE_ALL;
  private readonly fogRef: THREE.FogExp2;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly rubberRects: Array<{ minX: number; maxX: number; minZ: number; maxZ: number }> = [];
  private readonly tireGeometry = new THREE.TorusGeometry(0.33, 0.13, 10, 24);
  private readonly cageRingGeometry = new THREE.TorusGeometry(0.17, 0.008, 5, 20);
  private readonly chainLinkGeometry = new THREE.TorusGeometry(0.028, 0.0075, 5, 10);
  private readonly env: THREE.Texture | null;

  constructor(scene: THREE.Scene, physics: Physics, environment: THREE.Texture | null, anisotropy: number, props: Props) {
    this.physics = physics;
    this.env = environment ?? null;
    this.group.name = 'killhouse_map';
    scene.add(this.group);

    scene.background = new THREE.Color(0x030405);
    const fog = new THREE.FogExp2(0x05080a, 0.037);
    scene.fog = fog;
    this.fogRef = fog;

    // Deliberately dim ambient fill: the range should read as a dark, shadowy
    // killhouse lit by pools of practical lamps and the weapon light.
    const hemi = new THREE.HemisphereLight(0x2b3944, 0x060708, 0.07);
    this.group.add(hemi);
    this.hemiLight = hemi;

    const aniso = Math.min(8, anisotropy);
    const cf = getConcreteTextures(1, 1, aniso);
    const cw = getConcreteTextures(1, 1, aniso);
    const pw = getPlywoodTextures(1, 1, aniso);
    const rb = getRubberTextures(1, 1, aniso);
    const cb = getCinderBlockTextures(1, 1, aniso);
    const corr = getCorrugatedTextures(1, 1, aniso);
    const pmSlate = getPaintedMetalTextures('slate', 1, 1, aniso);
    const pmDark = getPaintedMetalTextures('dark', 1, 1, aniso);
    const pmZinc = getPaintedMetalTextures('zinc', 1, 1, aniso);
    const pmGreen = getPaintedMetalTextures('green', 1, 1, aniso);
    const pmBlue = getPaintedMetalTextures('blue', 1, 1, aniso);
    const pmRed = getPaintedMetalTextures('red', 1, 1, aniso);
    const pmOlive = getPaintedMetalTextures('olive', 1, 1, aniso);
    const diamond = createDiamondPlateTexture();
    const hazardTex = createHazardTexture();
    const env = this.env;

    const concreteFloor = new THREE.MeshStandardMaterial({
      map: cf.map,
      normalMap: cf.normalMap,
      roughnessMap: cf.roughnessMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      color: 0x858a8c,
      roughness: 0.85,
      metalness: 0.05,
      envMap: env,
      envMapIntensity: 0.22,
    });
    const concreteWall = new THREE.MeshStandardMaterial({
      map: cw.map,
      normalMap: cw.normalMap,
      roughnessMap: cw.roughnessMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      color: 0x7c8386,
      roughness: 0.95,
      metalness: 0.02,
      envMap: env,
      envMapIntensity: 0.1,
    });
    // Ceiling: corrugated steel roof deck over the concrete slab.
    const concreteCeil = new THREE.MeshStandardMaterial({
      map: corr.map,
      normalMap: corr.normalMap,
      roughnessMap: corr.roughnessMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      color: 0x7d858c,
      roughness: 1.0,
      metalness: 0.55,
      envMap: env,
      envMapIntensity: 0.3,
    });
    // Worn painted cinder-block walls (deep range hall + its south wall).
    const brickWall = new THREE.MeshStandardMaterial({
      map: cb.map,
      normalMap: cb.normalMap,
      roughnessMap: cb.roughnessMap,
      normalScale: new THREE.Vector2(1.05, 1.05),
      color: 0xf4f1e8,
      roughness: 1.0,
      metalness: 0.02,
      envMap: env,
      envMapIntensity: 0.08,
    });
    const plywood = new THREE.MeshStandardMaterial({
      map: pw.map,
      normalMap: pw.normalMap,
      roughnessMap: pw.roughnessMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      color: 0xb7ad9d,
      roughness: 0.86,
      metalness: 0.02,
      envMap: env,
      envMapIntensity: 0.1,
    });
    const plywoodPainted = new THREE.MeshStandardMaterial({
      map: pw.map,
      normalMap: pw.normalMap,
      roughnessMap: pw.roughnessMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      color: 0x87968b,
      roughness: 0.9,
      metalness: 0.04,
      envMap: env,
      envMapIntensity: 0.1,
    });
    const woodDark = new THREE.MeshStandardMaterial({
      map: pw.map,
      normalMap: pw.normalMap,
      roughnessMap: pw.roughnessMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      color: 0x6f5f4c,
      roughness: 1.0,
      metalness: 0.02,
      envMap: env,
      envMapIntensity: 0.06,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      map: rb.map,
      normalMap: rb.normalMap,
      roughnessMap: rb.roughnessMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      color: 0xa9a9a9,
      roughness: 0.96,
      metalness: 0.02,
      envMap: env,
      envMapIntensity: 0.1,
    });
    const rubberClad = new THREE.MeshStandardMaterial({
      map: rb.map,
      normalMap: rb.normalMap,
      roughnessMap: rb.roughnessMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      color: 0x9a9c9e,
      roughness: 1.0,
      metalness: 0.02,
      envMap: env,
      envMapIntensity: 0.05,
    });
    const tire = new THREE.MeshStandardMaterial({
      map: rb.map,
      normalMap: rb.normalMap,
      normalScale: new THREE.Vector2(1.5, 1.5),
      color: 0x6d6d6d,
      roughness: 0.94,
      metalness: 0.02,
    });
    const steel = new THREE.MeshStandardMaterial({
      map: pmSlate.map,
      normalMap: pmSlate.normalMap,
      roughnessMap: pmSlate.roughnessMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughness: 1.0,
      metalness: 0.78,
      envMap: env,
      envMapIntensity: 0.55,
    });
    const darkSteel = new THREE.MeshStandardMaterial({
      map: pmDark.map,
      normalMap: pmDark.normalMap,
      roughnessMap: pmDark.roughnessMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughness: 1.0,
      metalness: 0.74,
      envMap: env,
      envMapIntensity: 0.5,
    });
    const galvanized = new THREE.MeshStandardMaterial({
      map: pmZinc.map,
      normalMap: pmZinc.normalMap,
      roughnessMap: pmZinc.roughnessMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      color: 0xc4cacd,
      roughness: 1.0,
      metalness: 0.78,
      envMap: env,
      envMapIntensity: 0.42,
    });
    const hazard = new THREE.MeshStandardMaterial({
      map: hazardTex,
      color: 0xd9d9d9,
      roughness: 0.72,
      metalness: 0.14,
      envMap: env,
      envMapIntensity: 0.18,
    });
    const lampShade = new THREE.MeshStandardMaterial({
      map: pmGreen.map,
      normalMap: pmGreen.normalMap,
      roughnessMap: pmGreen.roughnessMap,
      normalScale: new THREE.Vector2(0.7, 0.7),
      color: 0xb9c4bc,
      roughness: 1.0,
      metalness: 0.5,
      side: THREE.DoubleSide,
      envMap: env,
      envMapIntensity: 0.5,
    });
    const doorPaint = new THREE.MeshStandardMaterial({
      map: pmGreen.map,
      normalMap: pmGreen.normalMap,
      roughnessMap: pmGreen.roughnessMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      color: 0xc7cfc5,
      roughness: 1.0,
      metalness: 0.42,
      envMap: env,
      envMapIntensity: 0.4,
    });
    const drumBlue = new THREE.MeshStandardMaterial({
      map: pmBlue.map,
      normalMap: pmBlue.normalMap,
      roughnessMap: pmBlue.roughnessMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      roughness: 1.0,
      metalness: 0.52,
      envMap: env,
      envMapIntensity: 0.5,
    });
    const drumRed = new THREE.MeshStandardMaterial({
      map: pmRed.map,
      normalMap: pmRed.normalMap,
      roughnessMap: pmRed.roughnessMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      roughness: 1.0,
      metalness: 0.48,
      envMap: env,
      envMapIntensity: 0.42,
    });
    const catwalk = new THREE.MeshStandardMaterial({
      map: diamond,
      bumpMap: diamond,
      bumpScale: 0.025,
      color: 0x8f979a,
      roughness: 0.5,
      metalness: 0.72,
      envMap: env,
      envMapIntensity: 0.5,
    });
    const floorJoint = new THREE.MeshStandardMaterial({
      color: 0x17191b,
      roughness: 0.94,
      metalness: 0.04,
    });
    const laneLine = new THREE.MeshStandardMaterial({
      color: 0xb4b8ae,
      roughness: 0.86,
      metalness: 0.02,
    });
    // Olive-drab painted timber for the resupply ammo crates.
    const ammoCrate = new THREE.MeshStandardMaterial({
      map: pw.map,
      normalMap: pw.normalMap,
      roughnessMap: pw.roughnessMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      color: 0x6d7a4d,
      roughness: 0.92,
      metalness: 0.05,
      envMap: env,
      envMapIntensity: 0.1,
    });
    const oliveMetal = new THREE.MeshStandardMaterial({
      map: pmOlive.map,
      normalMap: pmOlive.normalMap,
      roughnessMap: pmOlive.roughnessMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughness: 1.0,
      metalness: 0.5,
      envMap: env,
      envMapIntensity: 0.42,
    });
    const ammoLed = new THREE.MeshStandardMaterial({
      color: 0x0c1f12,
      emissive: 0x3dff84,
      emissiveIntensity: 1.9,
      roughness: 0.4,
      metalness: 0,
    });
    // Surface blemish decals (shared materials so they batch per zone).
    const decalBase = {
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    } as const;
    const stainOil = new THREE.MeshStandardMaterial({
      ...decalBase,
      map: createStainTexture('oil'),
      roughness: 0.22,
      metalness: 0.12,
      envMap: env,
      envMapIntensity: 0.45,
    });
    const stainDamp = new THREE.MeshStandardMaterial({
      ...decalBase,
      map: createStainTexture('damp'),
      roughness: 0.94,
      metalness: 0.02,
    });
    const stainRust = new THREE.MeshStandardMaterial({
      ...decalBase,
      map: createStainTexture('rust'),
      roughness: 0.9,
      metalness: 0.05,
    });
    const puddle = new THREE.MeshStandardMaterial({
      ...decalBase,
      map: createStainTexture('puddle'),
      roughness: 0.06,
      metalness: 0.6,
      envMap: env,
      envMapIntensity: 1.15,
      color: 0xbfd0db,
    });
    const paper = new THREE.MeshStandardMaterial({
      map: getPaperTexture(),
      roughness: 0.92,
      metalness: 0.0,
    });
    const grilleDark = new THREE.MeshStandardMaterial({
      color: 0x090b0c,
      roughness: 0.86,
      metalness: 0.08,
    });

    this.mats = {
      concreteFloor,
      concreteWall,
      concreteCeil,
      brickWall,
      plywood,
      plywoodPainted,
      woodDark,
      rubberMat,
      rubberClad,
      tire,
      steel,
      darkSteel,
      galvanized,
      hazard,
      lampShade,
      doorPaint,
      drumBlue,
      drumRed,
      catwalk,
      floorJoint,
      laneLine,
      ammoCrate,
      oliveMetal,
      ammoLed,
      stainOil,
      stainDamp,
      stainRust,
      puddle,
      paper,
      grilleDark,
    };
    this.breakables = new Breakables(this.mats.woodDark);
    this.group.add(this.breakables.planks);
    this.glowTex = toColorSpace(
      (() => {
        const c = document.createElement('canvas');
        c.width = 128;
        c.height = 128;
        const ctx = c.getContext('2d')!;
        const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.18, 'rgba(255,255,255,0.72)');
        g.addColorStop(0.45, 'rgba(255,255,255,0.2)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 128);
        return new THREE.CanvasTexture(c);
      })(),
      true,
    );
    this.exitTexture = createExitTexture();

    // Fixed pool of real point lights shared by the nearest cage lamps.
    for (let i = 0; i < LAMP_LIGHT_POOL; i++) {
      const light = new THREE.PointLight(0xffffff, 0, 11, 2);
      light.position.set(0, H - 0.78, 0);
      this.group.add(light);
      this.lampPool.push(light);
      this.poolOwner.push(-1);
    }

    this.buildShell();
    this.buildInnerWalls();
    this.buildWainscot();
    this.buildDoorFrames();
    this.buildFloorMarks();
    this.buildDeepRange();
    this.buildWings();
    this.buildRealismDetails();
    buildBlock(this, props);
    this.batchStaticGeometry();
  }

  // -------------------------------------------------------------------------
  // Geometry helpers
  // -------------------------------------------------------------------------

  /** Box geometry with UVs scaled to world metres so tiling is consistent. */
  private box(w: number, h: number, d: number, tile: number): THREE.BoxGeometry {
    const geo = new THREE.BoxGeometry(w, h, d);
    const uv = geo.getAttribute('uv') as THREE.BufferAttribute;
    const nrm = geo.getAttribute('normal') as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) {
      const nx = Math.abs(nrm.getX(i));
      const ny = Math.abs(nrm.getY(i));
      let su: number;
      let sv: number;
      if (nx > 0.5) {
        su = d / tile;
        sv = h / tile;
      } else if (ny > 0.5) {
        su = w / tile;
        sv = d / tile;
      } else {
        su = w / tile;
        sv = h / tile;
      }
      uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
    }
    uv.needsUpdate = true;
    return geo;
  }

  addSolid(mesh: THREE.Mesh, surface: Surface, cast = true, receive = true): THREE.Mesh {
    mesh.userData.surface = surface;
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    this.solids.push(mesh);
    return mesh;
  }

  solidBox(
    parent: THREE.Object3D,
    surface: Surface,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    material: THREE.Material,
    tile: number,
    options: { cast?: boolean; receive?: boolean; rotY?: number; rotX?: number; rotZ?: number } = {},
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(this.box(w, h, d, tile), material);
    mesh.position.set(x, y, z);
    if (options.rotY) mesh.rotation.y = options.rotY;
    if (options.rotX) mesh.rotation.x = options.rotX;
    if (options.rotZ) mesh.rotation.z = options.rotZ;
    parent.add(mesh);
    return this.addSolid(mesh, surface, options.cast ?? true, options.receive ?? true);
  }

  decoBox(
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    material: THREE.Material,
    tile = 1,
    cast = false,
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(this.box(w, h, d, tile), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    parent.add(mesh);
    return mesh;
  }

  /** Plain strut between two points (no map, for braces/ladders). */
  strut(
    parent: THREE.Object3D,
    a: THREE.Vector3,
    b: THREE.Vector3,
    thickness: number,
    depth: number,
    material: THREE.Material,
  ): THREE.Mesh {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = Math.max(0.001, dir.length());
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(thickness, len, depth), material);
    mesh.position.copy(a).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.multiplyScalar(1 / len));
    parent.add(mesh);
    return mesh;
  }

  addRotatedCollider(x: number, z: number, w: number, d: number, yaw: number, minY: number, maxY: number): THREE.Box3 {
    const c = Math.abs(Math.cos(yaw));
    const s = Math.abs(Math.sin(yaw));
    const hx = (w * c + d * s) / 2;
    const hz = (w * s + d * c) / 2;
    return this.physics.addBox(x - hx, x + hx, minY, maxY, z - hz, z + hz);
  }

  hash(a: number, b: number): number {
    const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return v - Math.floor(v);
  }

  // -------------------------------------------------------------------------
  // Building shell
  // -------------------------------------------------------------------------

  private buildShell(): void {
    const m = this.mats;
    // Core floor + ceiling slabs (26 x 22 m).
    this.solidBox(this.group, 'concrete', 26.6, 0.25, 22.0, 0, -0.125, 0, m.concreteFloor, 3.2, { cast: false });
    this.solidBox(this.group, 'concrete', 26.6, 0.25, 22.0, 0, H + 0.125, 0, m.concreteCeil, 2.0, { cast: false });
    // North block floor + ceiling (deep hall + both wings, 58.6 x 16.4 m).
    this.solidBox(this.group, 'concrete', WING_X * 2 + 0.6, 0.25, 16.4, 0, -0.125, -19, m.concreteFloor, 3.2, { cast: false });
    this.solidBox(this.group, 'concrete', WING_X * 2 + 0.6, 0.25, 16.4, 0, H + 0.125, -19, m.concreteCeil, 2.0, { cast: false });

    const outerH = 3.8;
    const t = 0.34;
    // Core outer walls: west & east (z -11..11) and south (z = +11).
    this.solidBox(this.group, 'concrete', t, outerH, 22.0, -13 - t / 2, outerH / 2, 0, m.concreteWall, 2.8);
    this.physics.addBox(-13 - t, -13, 0, outerH, -11, 11);
    this.solidBox(this.group, 'concrete', t, outerH, 22.0, 13 + t / 2, outerH / 2, 0, m.concreteWall, 2.8);
    this.physics.addBox(13, 13 + t, 0, outerH, -11, 11);
    this.solidBox(this.group, 'concrete', 26.68, outerH, t, 0, outerH / 2, 11 + t / 2, m.concreteWall, 2.8);
    this.physics.addBox(-13.34, 13.34, 0, outerH, 11, 11 + t);

    // North block outer walls (painted cinder block): far west, far east, north.
    this.solidBox(this.group, 'concrete', t, outerH, 16.34, -WING_X - t / 2, outerH / 2, -19, m.brickWall, 1.25);
    this.physics.addBox(-WING_X - t, -WING_X, 0, outerH, DEEP_Z, -11);
    this.solidBox(this.group, 'concrete', t, outerH, 16.34, WING_X + t / 2, outerH / 2, -19, m.brickWall, 1.25);
    this.physics.addBox(WING_X, WING_X + t, 0, outerH, DEEP_Z, -11);
    this.solidBox(this.group, 'concrete', WING_X * 2 + 0.68, outerH, t, 0, outerH / 2, DEEP_Z - t / 2, m.brickWall, 1.25);
    this.physics.addBox(-WING_X - 0.34, WING_X + 0.34, 0, outerH, DEEP_Z - t, DEEP_Z);

    // Inner walls between the deep hall and the side wings (x = -/+17),
    // broken by the doorway openings into each wing room.
    const sideWalls: Array<{ x: number; gaps: Array<[number, number]> }> = [
      { x: -DEEP_X, gaps: [[-23.9, -22.3], [-15.6, -14.0]] },
      { x: DEEP_X, gaps: [[-24.0, -22.4], [-15.4, -13.8]] },
    ];
    for (const wall of sideWalls) {
      let z0 = DEEP_Z;
      for (const [ga, gb] of [...wall.gaps, [DEEP_Z + 16, DEEP_Z + 16] as [number, number]]) {
        const z1 = Math.min(ga, -11);
        if (z1 - z0 > 0.02) {
          this.solidBox(this.group, 'concrete', WALL_T, H, z1 - z0, wall.x, H / 2, (z0 + z1) / 2, m.brickWall, 1.25, { cast: false });
          this.physics.addBox(wall.x - WALL_T / 2, wall.x + WALL_T / 2, 0, H, z0, z1);
        }
        z0 = gb;
        if (z0 >= -11) break;
      }
    }

    // Wing partition walls (z = -19), splitting each wing into two rooms.
    const wingPartitions: Array<[number, number]> = [
      [-WING_X, -24.9],
      [-23.3, -DEEP_X],
      [DEEP_X, 22.9],
      [24.5, WING_X],
    ];
    for (const [x0, x1] of wingPartitions) {
      this.solidBox(this.group, 'concrete', x1 - x0, H, WALL_T, (x0 + x1) / 2, H / 2, -19.0, m.concreteWall, 2.2, { cast: false });
      this.physics.addBox(x0, x1, 0, H, -19.0 - WALL_T / 2, -19.0 + WALL_T / 2);
    }

    // South wall of the north block (z = -11) across the full 58 m width,
    // cut through by the three doorways into the core.
    const segments: Array<[number, number]> = [
      [-WING_X, DEEP_DOORWAYS[0][0]],
      [DEEP_DOORWAYS[0][1], DEEP_DOORWAYS[1][0]],
      [DEEP_DOORWAYS[1][1], DEEP_DOORWAYS[2][0]],
      [DEEP_DOORWAYS[2][1], WING_X],
    ];
    for (const [x0, x1] of segments) {
      const w = x1 - x0;
      if (w <= 0.01) continue;
      this.solidBox(this.group, 'concrete', w, H, WALL_T, (x0 + x1) / 2, H / 2, -11.0, m.brickWall, 1.25, { cast: false });
      this.physics.addBox(x0, x1, 0, H, -11.0 - WALL_T / 2, -11.0 + WALL_T / 2);
    }

    // Concrete plinth strips along the base of the outer walls.
    const plinthH = 0.24;
    this.decoBox(this.group, 0.05, plinthH, 21.9, -12.975, plinthH / 2, 0, m.concreteWall, 1.2);
    this.decoBox(this.group, 0.05, plinthH, 21.9, 12.975, plinthH / 2, 0, m.concreteWall, 1.2);
    this.decoBox(this.group, 25.9, plinthH, 0.05, 0, plinthH / 2, 10.975, m.concreteWall, 1.2);
    this.decoBox(this.group, 0.05, plinthH, 15.7, -WING_X + 0.025, plinthH / 2, -19, m.brickWall, 1.2);
    this.decoBox(this.group, 0.05, plinthH, 15.7, WING_X - 0.025, plinthH / 2, -19, m.brickWall, 1.2);
    this.decoBox(this.group, WING_X * 2 - 0.1, plinthH, 0.05, 0, plinthH / 2, DEEP_Z + 0.025, m.brickWall, 1.2);

    // Saw-cut floor joints: north block + core.
    const jointW = 0.035;
    const jointH = 0.006;
    for (const z of [-16.4, -21.6]) {
      this.decoBox(this.group, WING_X * 2 - 0.8, jointH, jointW, 0, jointH / 2, z, m.floorJoint, 1);
    }
    for (const x of [-23.2, -8.5, 0, 8.5, 23.2]) {
      this.decoBox(this.group, jointW, jointH, 15.4, x, jointH / 2, -19.2, m.floorJoint, 1);
    }
    for (const z of [7.0, 0.0, -7.0]) {
      this.decoBox(this.group, 25.4, jointH, jointW, 0, jointH / 2, z, m.floorJoint, 1);
    }
  }

  private buildInnerWalls(): void {
    const m = this.mats;
    const t = WALL_T;
    // Horizontal partitions (walls along X at constant Z).
    const hWalls: Array<[number, number, number]> = [
      [3.4, -13, -10.8],
      [3.4, -9.2, -1.0],
      [3.4, 1.0, 8.2],
      [3.4, 9.8, 13],
      [-3.4, -13, -10.0],
      [-3.4, -8.4, 1.2],
      [-3.4, 2.8, 8.4],
      [-3.4, 10.0, 13],
    ];
    for (const [z, x0, x1] of hWalls) {
      const w = x1 - x0;
      const cx = (x0 + x1) / 2;
      this.solidBox(this.group, 'concrete', w, H, t, cx, H / 2, z, m.concreteWall, 2.4);
      this.physics.addBox(x0, x1, 0, H, z - t / 2, z + t / 2);
    }
    // Vertical partitions (walls along Z at constant X).
    const vWalls: Array<[number, number, number]> = [
      [-4.6, 3.4, 7.4],
      [-4.6, 8.8, 11],
      [4.6, 3.4, 5.2],
      [4.6, 6.8, 11],
      [-3.2, -11, -8.0],
      [-3.2, -6.4, -3.4],
      [4.4, -11, -9.2],
      [4.4, -7.8, -3.4],
      [-3.0, -3.4, -1.2],
      [-3.0, 0.4, 3.4],
      [4.2, -3.4, -2.2],
      [4.2, -0.6, 3.4],
    ];
    for (const [x, z0, z1] of vWalls) {
      const d = z1 - z0;
      const cz = (z0 + z1) / 2;
      this.solidBox(this.group, 'concrete', t, H, d, x, H / 2, cz, m.concreteWall, 2.4);
      this.physics.addBox(x - t / 2, x + t / 2, 0, H, z0, z1);
    }
  }

  // -------------------------------------------------------------------------
  // Plywood wainscot panels + battens on the most visible walls
  // -------------------------------------------------------------------------

  private wallPanelX(zFace: number, x0: number, x1: number, facing: 1 | -1): void {
    const m = this.mats;
    const w = x1 - x0;
    const cx = (x0 + x1) / 2;
    const h = 1.12;
    const baseY = 0.04;
    const th = 0.04;
    this.solidBox(this.group, 'plywood', w, h, th, cx, baseY + h / 2, zFace + facing * (th / 2), m.plywood, 1.4, { cast: false });
    // Top rail + painted kick strip.
    this.decoBox(this.group, w + 0.02, 0.075, 0.075, cx, baseY + h + 0.035, zFace + facing * 0.035, m.woodDark, 0.7, true);
    this.decoBox(this.group, w + 0.01, 0.09, 0.022, cx, baseY + 0.05, zFace + facing * (th + 0.01), m.hazard, 0.5);
    // Vertical studs every ~1.45 m.
    const count = Math.max(2, Math.round(w / 1.5) + 1);
    for (let i = 0; i < count; i++) {
      const sx = x0 + ((i + 0.5) / count) * w;
      this.decoBox(this.group, 0.08, h, 0.035, sx, baseY + h / 2, zFace + facing * (th + 0.016), m.woodDark, 0.7);
    }
  }

  private wallPanelZ(xFace: number, z0: number, z1: number, facing: 1 | -1): void {
    const m = this.mats;
    const d = z1 - z0;
    const cz = (z0 + z1) / 2;
    const h = 1.12;
    const baseY = 0.04;
    const th = 0.04;
    this.solidBox(this.group, 'plywood', th, h, d, xFace + facing * (th / 2), baseY + h / 2, cz, m.plywood, 1.4, { cast: false });
    this.decoBox(this.group, 0.075, 0.075, d + 0.02, xFace + facing * 0.035, baseY + h + 0.035, cz, m.woodDark, 0.7, true);
    this.decoBox(this.group, 0.022, 0.09, d + 0.01, xFace + facing * (th + 0.01), baseY + 0.05, cz, m.hazard, 0.5);
    const count = Math.max(2, Math.round(d / 1.5) + 1);
    for (let i = 0; i < count; i++) {
      const sz = z0 + ((i + 0.5) / count) * d;
      this.decoBox(this.group, 0.035, h, 0.08, xFace + facing * (th + 0.016), baseY + h / 2, sz, m.woodDark, 0.7);
    }
  }

  private buildWainscot(): void {
    // H1 walls facing the spawn corridor.
    this.wallPanelX(3.51, -9.14, -1.06, 1);
    this.wallPanelX(3.51, 1.06, 8.14, 1);
    // H1 walls facing the side bay rooms (north faces of H1 segments B and C).
    this.wallPanelX(3.29, -9.1, -4.78, -1);
    this.wallPanelX(3.29, 4.78, 8.1, -1);
    // V1/V2 corridor faces.
    this.wallPanelZ(-4.49, 3.62, 7.3, 1);
    this.wallPanelZ(-4.49, 8.9, 10.9, 1);
    this.wallPanelZ(4.49, 3.62, 5.1, -1);
    this.wallPanelZ(4.49, 6.9, 10.9, -1);
    // H2 faces toward the middle bay rooms (south faces at z = -3.29).
    this.wallPanelX(-3.29, -12.85, -10.1, 1);
    this.wallPanelX(-3.29, -8.3, -3.2, 1);
    this.wallPanelX(-3.29, 2.95, 8.3, 1);
    this.wallPanelX(-3.29, 10.1, 12.8, 1);
  }

  // -------------------------------------------------------------------------
  // Doorway frames (jambs, lintels, hazard thresholds)
  // -------------------------------------------------------------------------

  private buildDoorFrames(): void {
    const m = this.mats;
    for (const gap of GAPS) {
      const span = gap.b - gap.a;
      const mid = (gap.a + gap.b) / 2;
      if (gap.axis === 'x') {
        // Lintel across X at z = pos.
        this.solidBox(this.group, 'metal', span + 0.14, 0.24, 0.27, mid, 2.54, gap.pos, m.hazard, 0.62);
        for (const end of [gap.a, gap.b]) {
          this.solidBox(this.group, 'metal', 0.075, 2.44, 0.27, end, 1.22, gap.pos, m.hazard, 0.5, { cast: false });
        }
        this.solidBox(this.group, 'metal', span, 0.008, 0.24, mid, 0.004, gap.pos, m.hazard, 0.4, { cast: false, receive: true });
        // Concrete header infill above the lintel up to the ceiling.
        this.solidBox(this.group, 'concrete', span, H - 2.66, WALL_T, mid, 2.66 + (H - 2.66) / 2, gap.pos, m.concreteWall, 2.4, { cast: false });
      } else {
        // Lintel across Z at x = pos.
        this.solidBox(this.group, 'metal', 0.27, 0.24, span + 0.14, gap.pos, 2.54, mid, m.hazard, 0.62);
        for (const end of [gap.a, gap.b]) {
          this.solidBox(this.group, 'metal', 0.27, 2.44, 0.075, gap.pos, 1.22, end, m.hazard, 0.5, { cast: false });
        }
        this.solidBox(this.group, 'metal', 0.24, 0.008, span, gap.pos, 0.004, mid, m.hazard, 0.4, { cast: false, receive: true });
        // Concrete header infill above the lintel up to the ceiling.
        this.solidBox(this.group, 'concrete', WALL_T, H - 2.66, span, gap.pos, 2.66 + (H - 2.66) / 2, mid, m.concreteWall, 2.4, { cast: false });
      }
    }
  }

  // -------------------------------------------------------------------------
  // Floor mats, bay labels, hazard square under the reset console
  // -------------------------------------------------------------------------

  private addRubberMat(cx: number, cz: number, w: number, d: number): void {
    this.solidBox(this.group, 'rubber', w, 0.012, d, cx, 0.006, cz, this.mats.rubberMat, 0.85, { cast: false, receive: true });
    this.rubberRects.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2 });
  }

  private addFloorLabel(label: string, x: number, z: number, w = 1.7, rotZ = 0): void {
    const tex = createBayTexture(label);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, w * 0.3125),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.62, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    );
    mesh.position.set(x, 0.02, z);
    mesh.rotation.set(-Math.PI / 2, 0, rotZ);
    mesh.renderOrder = 1;
    mesh.raycast = () => undefined;
    this.group.add(mesh);
    // Floor paint belongs to the zone it is painted in (slight overhang for
    // labels near a room boundary).
    const labelBox = new THREE.Box3(
      new THREE.Vector3(x - w * 0.62, 0, z - w * 0.62),
      new THREE.Vector3(x + w * 0.62, 0.1, z + w * 0.62),
    );
    this.trackZoneObject(mesh, this.zoneMaskForBounds(labelBox));
  }

  private buildFloorMarks(): void {
    // Rubber runners through the primary lanes.
    this.addRubberMat(0, 7.1, 2.6, 6.6);
    this.addRubberMat(-9.6, 8.7, 3.8, 2.4);
    this.addRubberMat(8.8, 6.1, 7.6, 1.9);
    this.addRubberMat(0, 0, 2.0, 6.2);
    this.addRubberMat(8.1, -0.4, 3.4, 2.2);
    this.addRubberMat(0.7, -7.2, 2.6, 4.2);

    // Bay markings.
    this.addFloorLabel('BAY 01', -2.55, 8.6, 1.55, 0.04);
    this.addFloorLabel('BAY 02', -8.5, 6.55, 1.5, -0.05);
    this.addFloorLabel('BAY 03', 8.7, 8.55, 1.5, 0.03);
    this.addFloorLabel('BAY 04', -8.5, 2.72, 1.45, 0.02);
    this.addFloorLabel('BAY 05', 8.25, 2.68, 1.45, -0.02);
    this.addFloorLabel('BAY 06', -8.6, -4.65, 1.5, 0.02);
    this.addFloorLabel('BAY 07', 2.2, -6.5, 1.45, -0.03);
    this.addFloorLabel('BAY 08', 7.65, -5.0, 1.45, 0.03);

    // Hazard square painted around the reset console.
    const sq = this.decoBox(this.group, 1.5, 0.006, 1.15, 2.72, 0.005, 8.2, this.mats.hazard, 0.5);
    sq.rotation.y = -0.55;
    this.buildCladding();
    this.buildProps();
    this.buildOverhead();
    this.buildLamps();
    this.buildExitDoors();
    this.buildSignage();
  }

  // -------------------------------------------------------------------------
  // Ballistic rubber cladding behind the steel plates
  // -------------------------------------------------------------------------

  private addCladding(axis: 'x' | 'z', facePos: number, faceSign: 1 | -1, c: number, len: number, y0 = 0.04, y1 = 2.74): void {
    const h = y1 - y0;
    const geo = new THREE.PlaneGeometry(len, h);
    const uv = geo.getAttribute('uv') as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (len / 1.15), uv.getY(i) * (h / 1.15));
    uv.needsUpdate = true;
    const mesh = new THREE.Mesh(geo, this.mats.rubberClad);
    if (axis === 'z') {
      mesh.position.set(c, y0 + h / 2, facePos + faceSign * 0.014);
      mesh.rotation.y = faceSign === 1 ? 0 : Math.PI;
    } else {
      mesh.position.set(facePos + faceSign * 0.014, y0 + h / 2, c);
      mesh.rotation.y = faceSign === 1 ? Math.PI / 2 : -Math.PI / 2;
    }
    this.group.add(mesh);
    this.addSolid(mesh, 'rubber', false, true);
    // Steel edge trim top and bottom.
    if (axis === 'z') {
      this.decoBox(this.group, len + 0.05, 0.055, 0.036, c, y1 + 0.03, facePos + faceSign * 0.032, this.mats.steel, 0.6);
      this.decoBox(this.group, len + 0.05, 0.05, 0.036, c, y0 - 0.022, facePos + faceSign * 0.032, this.mats.steel, 0.6);
    } else {
      this.decoBox(this.group, 0.036, 0.055, len + 0.05, facePos + faceSign * 0.032, y1 + 0.03, c, this.mats.steel, 0.6);
      this.decoBox(this.group, 0.036, 0.05, len + 0.05, facePos + faceSign * 0.032, y0 - 0.022, c, this.mats.steel, 0.6);
    }
  }

  private buildCladding(): void {
    // Outer walls behind torso plates.
    this.addCladding('x', -13, 1, 8.65, 4.3); // west, front-left bay
    this.addCladding('x', 13, -1, 5.6, 4.4); // east, front-right bay
    this.addCladding('x', -13, 1, 1.0, 4.0); // west, middle-left bay
    this.addCladding('x', 13, -1, -1.0, 4.0); // east, middle-right bay
    this.addCladding('x', -13, 1, -6.0, 4.0); // west, back-left bay
    this.addCladding('x', 13, -1, -8.6, 4.0); // east, back-right bay
    this.addCladding('z', -11, 1, 0.9, 3.2); // north wall behind the back-centre popper
    this.addCladding('x', 4.09, -1, 0.9, 2.8); // V6 corridor face behind torso plate
  }

  // -------------------------------------------------------------------------
  // Props: crates, barricades, tyres, drums, columns
  // -------------------------------------------------------------------------

  addCrate(x: number, z: number, w: number, h: number, d: number, yaw: number, baseY = 0, painted = false): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, baseY, z);
    root.rotation.y = yaw;
    this.group.add(root);
    this.solidBox(root, 'plywood', w, h, d, 0, h / 2, 0, painted ? m.plywoodPainted : m.plywood, 1.35, { cast: true });
    const post = 0.075;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this.decoBox(root, post, h + 0.014, post, sx * (w / 2 - post / 2 + 0.014), h / 2, sz * (d / 2 - post / 2 + 0.014), m.woodDark, 0.7, true);
      }
    }
    for (const sy of [0.04, h - 0.04]) {
      for (const sz of [-1, 1]) {
        this.decoBox(root, w + 0.032, 0.075, 0.035, 0, sy, sz * (d / 2 + 0.012), m.woodDark, 0.7);
      }
      for (const sx of [-1, 1]) {
        this.decoBox(root, 0.035, 0.075, d + 0.032, sx * (w / 2 + 0.012), sy, 0, m.woodDark, 0.7);
      }
    }
    const angle = Math.atan2(h - 0.2, w - 0.2);
    const brace = this.decoBox(root, Math.hypot(w - 0.2, h - 0.2) + 0.04, 0.07, 0.03, 0, h / 2, d / 2 + 0.027, m.woodDark, 0.7);
    brace.rotation.z = painted ? angle : -angle;
    this.decoBox(root, 0.16, 0.075, 0.012, w / 2 - 0.18, h * 0.64, d / 2 + 0.047, m.hazard, 0.35);
    const solid = this.addRotatedCollider(x, z, w, d, yaw, baseY, baseY + h);
    root.userData.breakable = this.breakables.add('crate', solid.clone(), solid);
  }

  addBarricade(x: number, z: number, yaw: number, width = 1.8, height = 1.04): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    this.group.add(root);
    const lift = 0.085;
    const th = 0.085;
    this.solidBox(root, 'plywood', width, height, th, 0, lift + height / 2, 0, m.plywoodPainted, 1.25, { cast: true });
    this.decoBox(root, width + 0.08, 0.075, 0.125, 0, lift + height + 0.032, 0, m.woodDark, 0.7, true);
    for (const sz of [-1, 1]) {
      for (const sx of [-0.36, 0.36]) {
        this.decoBox(root, 0.085, height, 0.028, sx * width, lift + height / 2, sz * (th / 2 + 0.014), m.woodDark, 0.6);
      }
    }
    for (const sx of [-1, 1]) {
      const px = sx * (width / 2 - 0.2);
      this.solidBox(root, 'plywood', 0.12, 0.075, 0.78, px, 0.0375, 0, m.woodDark, 0.7, { cast: false });
      for (const sz of [-1, 1]) {
        this.strut(root, new THREE.Vector3(px, 0.07, sz * 0.34), new THREE.Vector3(px, lift + 0.82, sz * (th / 2 + 0.02)), 0.07, 0.055, m.woodDark);
      }
    }
    this.decoBox(root, width * 0.84, 0.075, 0.012, 0, lift + 0.16, th / 2 + 0.008, m.hazard, 0.45);
    const solid = this.addRotatedCollider(x, z, width + 0.04, 0.42, yaw, 0, lift + height);
    root.userData.breakable = this.breakables.add('barricade', solid.clone(), solid);
  }

  addTireStack(x: number, z: number, count: number, seed: number): void {
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    this.group.add(root);
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(this.tireGeometry, this.mats.tire);
      mesh.rotation.order = 'YXZ';
      mesh.rotation.set(Math.PI / 2, this.hash(seed, i) * Math.PI * 2, 0);
      const jx = (this.hash(seed + 3, i) - 0.5) * 0.075 * (i > 0 ? 1 : 0.3);
      const jz = (this.hash(seed + 9, i) - 0.5) * 0.075 * (i > 0 ? 1 : 0.3);
      mesh.position.set(jx, 0.132 + i * 0.232, jz);
      root.add(mesh);
      this.addSolid(mesh, 'rubber', true, true);
    }
    const top = 0.132 + (count - 1) * 0.232 + 0.13;
    this.physics.addBox(x - 0.45, x + 0.45, 0, top, z - 0.45, z + 0.45);
  }

  addDrum(x: number, z: number, color: 'blue' | 'red', yaw = 0): void {
    const m = this.mats;
    const mat = color === 'blue' ? m.drumBlue : m.drumRed;
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    this.group.add(root);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.88, 22, 1), mat);
    body.position.y = 0.44;
    root.add(body);
    this.addSolid(body, 'metal', true, true);
    for (const ry of [0.27, 0.61]) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.294, 0.012, 6, 26), m.steel);
      rib.rotation.x = Math.PI / 2;
      rib.position.y = ry;
      root.add(rib);
    }
    for (const ly of [0.008, 0.878]) {
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 22), m.steel);
      lid.position.y = ly;
      root.add(lid);
    }
    const solid = this.physics.addBox(x - 0.27, x + 0.27, 0, 0.9, z - 0.27, z + 0.27);
    root.userData.breakable = this.breakables.add(color === 'red' ? 'fuelDrum' : 'drum', solid.clone(), solid);
  }

  addColumn(x: number, z: number): void {
    const m = this.mats;
    this.solidBox(this.group, 'concrete', 0.46, H, 0.46, x, H / 2, z, m.concreteWall, 2.0, { cast: true });
    this.physics.addBox(x - 0.23, x + 0.23, 0, H, z - 0.23, z + 0.23);
    this.decoBox(this.group, 0.474, 0.3, 0.474, x, 0.17, z, m.hazard, 0.42);
    this.decoBox(this.group, 0.5, 0.085, 0.5, x, 2.46, z, m.darkSteel, 0.6);
    this.decoBox(this.group, 0.5, 0.085, 0.5, x, H - 0.06, z, m.darkSteel, 0.6);
  }

  private buildProps(): void {
    // Concrete columns.
    const columns: Array<[number, number]> = [
      [-8.9, 10.0],
      [6.6, 9.6],
      [-11.6, -2.3],
      [11.2, -2.4],
      [-6.2, -6.2],
      [-10.6, -9.4],
      [-1.0, -9.55],
      [3.0, -6.6],
      [6.0, -9.7],
      [9.9, 1.6],
    ];
    for (const [x, z] of columns) this.addColumn(x, z);

    // Crates (some stacked, some painted olive).
    this.addCrate(3.72, 9.92, 1.0, 0.8, 0.9, 0.12, 0, false);
    this.addCrate(3.7, 9.98, 0.72, 0.52, 0.66, -0.18, 0.8, true);
    this.addCrate(6.1, 4.25, 1.0, 0.85, 0.85, -0.08, 0, true);
    this.addCrate(11.8, 6.8, 0.9, 0.8, 0.9, 0.3, 0, false);
    this.addCrate(-12.2, 10.2, 1.1, 0.9, 0.9, 0.05, 0, false);
    this.addCrate(-12.25, 2.72, 0.95, 0.8, 0.8, -0.06, 0, true);
    this.addCrate(12.14, 2.55, 1.0, 0.85, 0.85, 0.06, 0, false);
    this.addCrate(-4.6, -4.35, 0.95, 0.85, 0.85, 0.1, 0, false);
    this.addCrate(-2.4, -9.95, 0.95, 0.8, 0.85, -0.12, 0, true);
    this.addCrate(5.3, -4.5, 1.0, 0.85, 0.85, 0.15, 0, true);

    // Low plywood barricades.
    this.addBarricade(-3.05, 6.35, 0.18);
    this.addBarricade(-8.2, 7.2, -0.22);
    this.addBarricade(7.4, 7.3, -0.35);
    this.addBarricade(-7.0, 1.55, -0.15);
    this.addBarricade(7.05, 0.85, 0.28);
    this.addBarricade(-6.6, -7.9, 0.25);
    this.addBarricade(-0.95, -6.3, -0.18);
    this.addBarricade(6.4, -7.9, -0.3);

    // Stacks of tyres.
    this.addTireStack(-3.95, 9.9, 4, 1);
    this.addTireStack(-6.1, 4.25, 4, 2);
    this.addTireStack(11.15, 9.95, 4, 3);
    this.addTireStack(12.05, 9.55, 3, 4);
    this.addTireStack(-11.8, -0.5, 4, 5);
    this.addTireStack(11.6, 2.42, 4, 6);
    this.addTireStack(2.45, -10.4, 3, 7);
    this.addTireStack(-12.1, -10.15, 4, 8);
    this.addTireStack(11.55, -10.1, 4, 9);

    // Steel drums.
    this.addDrum(3.95, 7.15, 'blue', 0.3);
    this.addDrum(-12.3, 4.1, 'red', 0.8);
    this.addDrum(-4.3, -10.32, 'blue', 0.1);
    this.addDrum(12.1, 1.35, 'red', 0.5);
  }

  // -------------------------------------------------------------------------
  // Overhead: roof trusses, purlins, ducts, pipes, catwalk and ladder
  // -------------------------------------------------------------------------

  private buildOverhead(): void {
    const m = this.mats;
    const chordGeo = new THREE.BoxGeometry(26.2, 0.075, 0.075);
    const vertGeo = new THREE.BoxGeometry(0.055, 0.38, 0.055);
    const diagGeo = new THREE.BoxGeometry(2.12, 0.045, 0.045);
    const angle = Math.atan2(0.35, 2.0);

    for (const z of [-8.4, -2.2, 4.6, 8.9]) {
      const bottom = new THREE.Mesh(chordGeo, m.steel);
      bottom.position.set(0, 3.05, z);
      this.group.add(bottom);
      const top = new THREE.Mesh(chordGeo, m.steel);
      top.position.set(0, 3.47, z);
      this.group.add(top);
      for (let i = 0; i <= 13; i++) {
        const v = new THREE.Mesh(vertGeo, m.steel);
        v.position.set(-13 + i * 2, 3.26, z);
        this.group.add(v);
      }
      for (let i = 0; i < 13; i++) {
        const d = new THREE.Mesh(diagGeo, m.steel);
        d.position.set(-13 + i * 2 + 1.0, 3.26, z);
        d.rotation.z = i % 2 === 0 ? angle : -angle;
        this.group.add(d);
      }
    }

    // Longitudinal purlins under the ceiling deck.
    for (const x of [-10.5, -5.2, 0, 5.2, 10.5]) {
      this.decoBox(this.group, 0.085, 0.085, 21.9, x, 3.505, 0, m.darkSteel);
    }

    // Rectangular supply duct along the east side + flange ribs + hangers.
    this.decoBox(this.group, 0.64, 0.36, 21.4, 10.95, 3.18, 0.35, m.galvanized);
    for (let z = -9.6; z <= 10.41; z += 2.5) {
      this.decoBox(this.group, 0.68, 0.4, 0.055, 10.95, 3.18, z, m.darkSteel);
    }
    for (const z of [-9.0, -4.2, 0.5, 5.4, 9.8]) {
      for (const sx of [-1, 1]) {
        this.decoBox(this.group, 0.025, 0.2, 0.05, 10.95 + sx * 0.335, 3.44, z, m.darkSteel);
      }
    }

    // Round galvanised duct on the west side.
    const roundDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 21.6, 16), m.galvanized);
    roundDuct.rotation.x = Math.PI / 2;
    roundDuct.position.set(-11.55, 3.28, 0);
    this.group.add(roundDuct);
    for (const z of [-8.0, -3.0, 2.2, 7.0]) {
      this.decoBox(this.group, 0.48, 0.04, 0.08, -11.55, 3.53, z, m.darkSteel);
    }

    // Red fire main across the front corridor + hangers.
    const redTex = getPaintedMetalTextures('red', 1, 1, 8);
    const redMat = new THREE.MeshStandardMaterial({
      map: redTex.map,
      normalMap: redTex.normalMap,
      roughnessMap: redTex.roughnessMap,
      roughness: 1.0,
      metalness: 0.45,
      envMap: this.env,
      envMapIntensity: 0.4,
    });
    const main = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 25.6, 12), redMat);
    main.rotation.z = Math.PI / 2;
    main.position.set(0, 3.2, 9.4);
    this.group.add(main);
    for (const x of [-10.5, -5.2, 0, 5.2, 10.5]) {
      this.decoBox(this.group, 0.05, 0.26, 0.2, x, 3.4, 9.4, m.darkSteel);
    }

    // Green service pipe along the west wall.
    const greenTex = getPaintedMetalTextures('green', 1, 1, 8);
    const greenMat = new THREE.MeshStandardMaterial({
      map: greenTex.map,
      normalMap: greenTex.normalMap,
      roughnessMap: greenTex.roughnessMap,
      roughness: 1.0,
      metalness: 0.4,
      envMap: this.env,
      envMapIntensity: 0.35,
    });
    const greenPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 21.7, 12), greenMat);
    greenPipe.rotation.x = Math.PI / 2;
    greenPipe.position.set(-12.55, 3.3, 0);
    this.group.add(greenPipe);

    // Elevated catwalk along the north wall.
    this.decoBox(this.group, 25.7, 0.06, 1.0, 0, 2.56, -10.42, m.catwalk, 0.7);
    for (let x = -12.4; x <= 12.41; x += 2.48) {
      this.decoBox(this.group, 0.05, 0.86, 0.05, x, 3.02, -9.95, m.darkSteel);
      this.decoBox(this.group, 0.05, 0.05, 0.92, x, 2.505, -10.46, m.darkSteel);
      this.strut(this.group, new THREE.Vector3(x, 2.18, -10.92), new THREE.Vector3(x, 2.52, -10.3), 0.06, 0.055, m.darkSteel);
    }
    this.decoBox(this.group, 25.8, 0.05, 0.05, 0, 3.44, -9.95, m.steel);
    this.decoBox(this.group, 25.8, 0.04, 0.04, 0, 3.05, -9.95, m.steel);
    this.decoBox(this.group, 25.7, 0.13, 0.03, 0, 2.54, -9.92, m.darkSteel);

    // Access ladder at the east end of the catwalk.
    for (const lx of [12.48, 12.8]) {
      this.decoBox(this.group, 0.05, 2.56, 0.05, lx, 1.33, -9.85, m.darkSteel);
    }
    for (let y = 0.32; y <= 2.5; y += 0.3) {
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.32, 8), m.steel);
      rung.rotation.z = Math.PI / 2;
      rung.position.set(12.64, y, -9.85);
      this.group.add(rung);
    }
  }

  // -------------------------------------------------------------------------
  // Hanging cage lamps
  // -------------------------------------------------------------------------

  private readonly clothShade = new THREE.MeshStandardMaterial({ color: 0xcdb58c, emissive: 0xffb469, emissiveIntensity: 0.35, roughness: 0.95, side: THREE.DoubleSide });

  addLamp(x: number, z: number, color: number, base: number, mode: 0 | 1 | 2, seed: number, sway = 0, y = H, home = false): { root: THREE.Object3D; color: THREE.Color } {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, y, z);
    this.group.add(root);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.5, 8), m.darkSteel);
    stem.position.y = -0.25;
    root.add(stem);
    const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.11, 0.05, 14), m.darkSteel);
    canopy.position.y = -0.025;
    root.add(canopy);

    // At home a cloth shade instead of a wire cage.
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(home ? 0.15 : 0.085, home ? 0.25 : 0.315, 0.25, 22, 1, true), home ? this.clothShade : m.lampShade);
    shade.position.y = -0.62;
    root.add(shade);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.085, 0.075, 16), m.lampShade);
    cap.position.y = -0.49;
    if (!home) root.add(cap);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.011, 6, 26), m.darkSteel);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.745;
    if (!home) root.add(rim);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0x24221e,
      emissive: new THREE.Color(color),
      emissiveIntensity: 3.2,
      roughness: 0.35,
      metalness: 0,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), bulbMat);
    bulb.position.y = -0.71;
    root.add(bulb);

    for (let i = 0; i < 6 && !home; i++) {
      const a = (i / 6) * Math.PI * 2;
      this.strut(
        root,
        new THREE.Vector3(Math.cos(a) * 0.2, -0.75, Math.sin(a) * 0.2),
        new THREE.Vector3(Math.cos(a) * 0.075, -0.875, Math.sin(a) * 0.075),
        0.009,
        0.009,
        m.darkSteel,
      );
    }
    const ring = new THREE.Mesh(this.cageRingGeometry, m.darkSteel);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.79;
    if (!home) root.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.007, 5, 18), m.darkSteel);
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = -0.875;
    if (!home) root.add(ring2);

    const glowMat = new THREE.SpriteMaterial({
      map: this.glowTex,
      color,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.set(1.5, 1.5, 1);
    glow.position.y = -0.72;
    root.add(glow);

    // The real PointLight comes from the shared pool in update() so the
    // renderer only ever shades the nearest few lamps.
    const fixtureBox = new THREE.Box3(new THREE.Vector3(x - 0.55, 0.2, z - 0.55), new THREE.Vector3(x + 0.55, H, z + 0.55));
    const zoneMask = this.zoneMaskForBounds(fixtureBox);
    this.trackZoneObject(root, zoneMask);
    this.lamps.push({
      root,
      bulb,
      bulbMat,
      glowMat,
      glow,
      color: new THREE.Color(color),
      base,
      mode,
      seed,
      sway,
      phase: seed * 3.1,
      f: 1,
      zoneMask,
      broken: false,
    });
    const lamp = this.lamps[this.lamps.length - 1];
    this.fixtures.push(() => this.addFixture('lamp', root, new THREE.CylinderGeometry(0.1, 0.32, 0.4, 12), new THREE.Vector3(0, -0.68, 0), (broken) => {
      lamp.broken = broken;
      glow.visible = !broken;
      this.poolTimer = 0;
    }));
    return lamp;
  }

  private buildLamps(): void {
    this.addLamp(0.25, 6.2, 0xffd9ac, 11.5, 0, 1.1);
    this.addLamp(-8.6, 7.5, 0xffd2a0, 10.5, 2, 2.3, 0.012);
    this.addLamp(8.7, 7.3, 0xe4ecf4, 10.5, 1, 3.7);
    this.addLamp(-8.2, 0.4, 0xffd9ae, 9, 0, 4.4, 0.01);
    this.addLamp(8.2, 0.3, 0xe8eff6, 10, 2, 5.9);
    this.addLamp(-8.0, -7.3, 0xffcf9c, 9.5, 1, 6.2, 0.008);
    this.addLamp(0.9, -7.0, 0xdde7f2, 8.5, 0, 7.6);
    this.addLamp(8.5, -7.2, 0xffd6a6, 10.5, 2, 8.8);
  }

  // -------------------------------------------------------------------------
  // Exit doors with HDR EXIT signs
  // -------------------------------------------------------------------------

  private addExitDoor(x: number, zWall: number, facing: 1 | -1): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, 0, zWall);
    root.rotation.y = facing === 1 ? 0 : Math.PI;
    this.group.add(root);

    // Wall face is local z = 0; fixtures protrude toward local +Z.
    for (const sx of [-1, 1]) {
      this.decoBox(root, 0.12, 2.34, 0.15, sx * 1.14, 1.17, 0.065, m.darkSteel, 0.6);
      this.solidBox(root, 'metal', 1.04, 2.2, 0.07, sx * 0.525, 1.1, 0.075, m.doorPaint, 1.0, { cast: false });
      this.decoBox(root, 0.96, 0.24, 0.012, sx * 0.525, 0.2, 0.117, m.steel, 0.5);
      this.decoBox(root, 0.96, 0.035, 0.012, sx * 0.525, 1.98, 0.117, m.steel, 0.5);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.86, 10), m.steel);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(sx * 0.525, 1.07, 0.19);
      root.add(bar);
      for (const bx of [-0.34, 0.34]) {
        this.decoBox(root, 0.045, 0.085, 0.1, sx * 0.525 + bx, 1.07, 0.145, m.darkSteel, 0.4);
      }
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x0c1416,
        roughness: 0.16,
        metalness: 0.35,
        emissive: 0x163024,
        emissiveIntensity: 0.55,
        envMap: this.env,
        envMapIntensity: 0.7,
      });
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.52), glassMat);
      glass.position.set(sx * 0.525, 1.62, 0.114);
      root.add(glass);
    }
    this.decoBox(root, 2.36, 0.16, 0.16, 0, 2.3, 0.065, m.darkSteel, 0.6);
    this.decoBox(root, 0.024, 2.2, 0.014, 0, 1.1, 0.113, m.darkSteel, 0.4);

    const signMat = new THREE.MeshBasicMaterial({
      map: this.exitTexture,
      color: new THREE.Color(2.0, 2.0, 2.0),
      toneMapped: false,
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.36), signMat);
    sign.position.set(0, 2.72, 0.03);
    root.add(sign);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0x3dff86,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    glow.scale.set(1.9, 0.95, 1);
    glow.position.set(0, 2.72, 0.05);
    root.add(glow);
    // The door's merged solids/glass carry their own masks; its basic sign
    // plane and additive glow sprite ride on this root.
    const doorBox = new THREE.Box3(new THREE.Vector3(x - 1.3, 0, zWall - 0.35), new THREE.Vector3(x + 1.3, 2.9, zWall + 0.35));
    this.trackZoneObject(root, this.zoneMaskForBounds(doorBox));
    this.fixtures.push(() => this.addFixture('exit', root, new THREE.BoxGeometry(1.15, 0.36, 0.06), new THREE.Vector3(0, 2.72, 0.03), (broken) => {
      signMat.color.setScalar(broken ? 0.06 : 2);
      glow.visible = !broken;
    }));
  }

  /** An invisible target for bullets over a light that goes dark when shot. */
  private addFixture(kind: 'lamp' | 'exit', root: THREE.Object3D, shape: THREE.BufferGeometry, at: THREE.Vector3, onChange: (broken: boolean) => void): void {
    const proxy = new THREE.Mesh(shape, FIXTURE_MATERIAL);
    proxy.position.copy(at);
    proxy.visible = false;
    proxy.userData.surface = 'metal';
    root.add(proxy);
    root.updateMatrixWorld(true);
    const id = this.breakables.add(kind, new THREE.Box3().setFromObject(proxy));
    Object.assign(this.breakables.props[id], { proxy, onChange });
    proxy.userData.breakable = id;
    this.solids.push(proxy);
  }

  private buildExitDoors(): void {
    this.addExitDoor(0.0, 11.0, -1); // south wall, behind spawn
    this.addExitDoor(0.9, -11.0, 1); // north wall, back-centre bay
  }

  // -------------------------------------------------------------------------
  // Wall signage
  // -------------------------------------------------------------------------

  addSign(title: string, subtitle: string, accent: string, w: number, h: number, x: number, y: number, z: number, yaw: number): void {
    this.addSignPlane(createSignTexture(title, subtitle, accent), w, h, x, y, z, yaw);
  }

  addSignPlane(tex: THREE.CanvasTexture, w: number, h: number, x: number, y: number, z: number, yaw: number): void {
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.78,
      metalness: 0.18,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: tex,
      emissiveIntensity: 0.1,
      envMap: this.env,
      envMapIntensity: 0.2,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = yaw;
    this.group.add(mesh);
    this.addSolid(mesh, 'metal', false);
    const half = Math.max(w, h) * 0.55;
    const signBox = new THREE.Box3(new THREE.Vector3(x - half, y - h / 2, z - half), new THREE.Vector3(x + half, y + h / 2, z + half));
    mesh.userData.breakable = this.breakables.add('sign', signBox);
  }

  private buildSignage(): void {
    // Above the H1 centre doorway, facing the spawn corridor.
    this.addSignPlane(createSignTexture('KILLHOUSE // 03', 'LIVE FIRE RANGE  ·  BAY 01', '#d8b258'), 2.3, 0.72, 0, 3.02, 3.526, 0);
    // Corridor face of V2, near the spawn.
    this.addSignPlane(createSignTexture('RESTRICTED', 'AUTHORIZED PERSONNEL ONLY', '#d65a3a'), 1.5, 0.5, 4.476, 1.95, 8.9, -Math.PI / 2);
    // Above the H2 centre doorway, facing the middle bay.
    this.addSignPlane(createSignTexture('DEEP RANGE', 'BAYS 06  ·  07  ·  08', '#d8b258'), 2.0, 0.64, 2.0, 3.0, -3.276, 0);
  }

  // -------------------------------------------------------------------------
  // Deep range hall (north extension): 34 m wide x 16 m deep steel lane
  // -------------------------------------------------------------------------

  private buildDeepRange(): void {
    this.buildDeepMarks();
    this.buildDeepCladding();
    this.buildDeepProps();
    this.buildDeepOverhead();
    this.buildDeepLamps();
    this.buildDeepSigns();
  }

  private buildDeepMarks(): void {
    // Rubber runners: firing line strip + individual lane mats.
    this.addRubberMat(0, -12.55, 21.0, 1.5);
    this.addRubberMat(-4.0, -14.9, 2.4, 2.6);
    this.addRubberMat(4.0, -14.9, 2.4, 2.6);
    // Painted lane lines running down-range.
    for (const x of [-7.9, -2.65, 2.65, 7.9]) {
      this.decoBox(this.group, 0.07, 0.005, 6.6, x, 0.0025, -15.8, this.mats.laneLine, 1);
    }
    // Distance tick lines across the lanes.
    for (const z of [-17.6, -21.4, -25.2]) {
      this.decoBox(this.group, 15.9, 0.005, 0.05, 0, 0.0025, z, this.mats.laneLine, 1);
    }
    this.addFloorLabel('BAY 09', -9.3, -13.5, 1.5, 0.03);
    this.addFloorLabel('BAY 10', 0.4, -13.5, 1.5, -0.02);
    this.addFloorLabel('BAY 11', 9.4, -13.5, 1.5, 0.02);
    this.addFloorLabel('DEEP RANGE', 0, -16.55, 3.0, 0);
    this.addFloorLabel('10 M', -11.2, -17.9, 1.2, 0);
    this.addFloorLabel('20 M', 11.2, -21.7, 1.2, 0);
    this.addFloorLabel('25 M', 0, -25.1, 1.5, 0);
  }

  private buildDeepCladding(): void {
    const m = this.mats;
    // Ballistic rubber backstop across the north wall.
    this.addCladding('z', DEEP_Z, 1, 0, 33.2, 0.16, 3.3);
    // Angled steel deflector plate at the foot of the backstop.
    const trap = this.decoBox(this.group, 33.2, 0.065, 1.7, 0, 0.45, -26.0, m.darkSteel, 2.2, true);
    trap.rotation.x = 0.55;
    this.physics.addBox(-16.6, 16.6, 0, 0.9, -26.85, -25.2);
    // Hazard band above the rubber.
    this.decoBox(this.group, 33.2, 0.14, 0.03, 0, 3.41, DEEP_Z + 0.185, m.hazard, 0.6);
  }

  private addFiringBench(x: number, z: number, w: number): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    this.group.add(root);
    const topH = 0.98;
    // Plywood top with dark timber edge trim.
    this.solidBox(root, 'plywood', w, 0.05, 0.62, 0, topH - 0.025, 0, m.plywoodPainted, 1.2, { cast: true });
    this.decoBox(root, w + 0.04, 0.06, 0.03, 0, topH - 0.03, 0.32, m.woodDark, 0.6, true);
    this.decoBox(root, w + 0.04, 0.06, 0.03, 0, topH - 0.03, -0.32, m.woodDark, 0.6, true);
    // Steel frame legs + lower shelf.
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this.decoBox(root, 0.055, topH - 0.05, 0.055, sx * (w / 2 - 0.1), (topH - 0.05) / 2, sz * 0.26, m.darkSteel, 0.5, true);
      }
      this.decoBox(root, 0.04, 0.04, 0.56, sx * (w / 2 - 0.1), 0.16, 0, m.darkSteel, 0.5);
    }
    this.solidBox(root, 'plywood', w - 0.24, 0.035, 0.5, 0, 0.18, 0, m.plywood, 1.1, { cast: false });
    this.physics.addBox(x - w / 2, x + w / 2, 0, topH, z - 0.33, z + 0.33);
  }

  private buildDeepProps(): void {
    const m = this.mats;
    // Concrete columns.
    const columns: Array<[number, number]> = [
      [-11.3, -13.5],
      [11.3, -13.5],
      [-11.3, -24.4],
      [11.3, -24.4],
      [-15.9, -19.0],
      [15.9, -19.0],
    ];
    for (const [x, z] of columns) this.addColumn(x, z);

    // Firing benches either side of the open centre lane.
    this.addFiringBench(-3.9, -13.25, 2.8);
    this.addFiringBench(4.1, -13.25, 2.6);
    // Bench clutter: open ammo cans, loose boxes, a cleaning mat.
    this.addAmmoCan(this.group, -4.55, 1.005, -13.2, 0.12);
    this.addAmmoCan(this.group, -4.2, 1.005, -13.08, -0.22);
    this.addAmmoCan(this.group, -4.4, 1.219, -13.2, 0.05);
    this.addAmmoCan(this.group, 4.55, 1.005, -13.18, 0.18);
    this.addAmmoCan(this.group, 3.7, 1.005, -13.3, -0.1);
    this.decoBox(this.group, 0.5, 0.045, 0.36, 3.14, 1.028, -13.3, m.woodDark, 0.5, true);
    this.addAmmoCan(this.group, -4.95, 0, -13.64, 0.3);
    this.addAmmoCan(this.group, -4.6, 0, -13.66, -0.15);
    this.addAmmoCan(this.group, 4.92, 0, -13.68, 0.2);

    // Low barricades: lane dividers + down-range cover.
    this.addBarricade(-2.75, -15.0, Math.PI / 2, 2.5, 1.02);
    this.addBarricade(2.75, -15.0, Math.PI / 2, 2.5, 1.02);
    this.addBarricade(-8.2, -19.8, 0.12, 2.0);
    this.addBarricade(8.4, -19.2, -0.1, 2.0);

    // Crates, drums and tyres around the pad.
    this.addCrate(13.5, -14.0, 1.0, 0.85, 0.9, 0.16, 0, false);
    this.addCrate(13.42, -14.06, 0.72, 0.52, 0.66, -0.2, 0.85, true);
    this.addCrate(-13.6, -16.1, 0.95, 0.8, 0.85, -0.1, 0, true);
    this.addDrum(-13.2, -12.5, 'red', 0.4);
    this.addDrum(13.1, -23.3, 'blue', 0.7);
    this.addDrum(-13.3, -21.6, 'blue', 0.15);
    this.addTireStack(13.6, -12.6, 3, 21);
    this.addTireStack(-13.5, -24.5, 4, 22);
    this.addTireStack(12.5, -24.7, 3, 23);
  }

  private buildDeepOverhead(): void {
    const m = this.mats;
    const chordGeo = new THREE.BoxGeometry(DEEP_X * 2 - 0.4, 0.075, 0.075);
    const vertGeo = new THREE.BoxGeometry(0.055, 0.38, 0.055);
    const diagGeo = new THREE.BoxGeometry(2.12, 0.045, 0.045);
    const angle = Math.atan2(0.35, 2.0);

    // Roof trusses continuing the core rhythm.
    for (const z of [-14.8, -19.6, -24.4]) {
      const bottom = new THREE.Mesh(chordGeo, m.steel);
      bottom.position.set(0, 3.05, z);
      this.group.add(bottom);
      const top = new THREE.Mesh(chordGeo, m.steel);
      top.position.set(0, 3.47, z);
      this.group.add(top);
      for (let i = 0; i <= 17; i++) {
        const v = new THREE.Mesh(vertGeo, m.steel);
        v.position.set(-16 + i * 2, 3.26, z);
        this.group.add(v);
      }
      for (let i = 0; i < 17; i++) {
        const d = new THREE.Mesh(diagGeo, m.steel);
        d.position.set(-16 + i * 2 + 1.0, 3.26, z);
        d.rotation.z = i % 2 === 0 ? angle : -angle;
        this.group.add(d);
      }
    }

    // Longitudinal purlins under the deck.
    for (const x of [-15.2, -10.4, -5.2, 0, 5.2, 10.4, 15.2]) {
      this.decoBox(this.group, 0.085, 0.085, 15.6, x, 3.505, -19, m.darkSteel);
    }

    // Rectangular supply duct (east side) with flange ribs and hangers.
    this.decoBox(this.group, 0.64, 0.36, 14.6, 14.4, 3.18, -19, m.galvanized);
    for (let z = -25.8; z <= -12.21; z += 2.4) {
      this.decoBox(this.group, 0.68, 0.4, 0.055, 14.4, 3.18, z, m.darkSteel);
    }
    for (const z of [-24.6, -19.6, -14.6]) {
      for (const sx of [-1, 1]) {
        this.decoBox(this.group, 0.025, 0.2, 0.05, 14.4 + sx * 0.335, 3.44, z, m.darkSteel);
      }
    }

    // Round galvanised duct (west side).
    const roundDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 15.4, 16), m.galvanized);
    roundDuct.rotation.x = Math.PI / 2;
    roundDuct.position.set(-15.3, 3.28, -19);
    this.group.add(roundDuct);
    for (const z of [-24.0, -19.0, -14.0]) {
      this.decoBox(this.group, 0.48, 0.04, 0.08, -15.3, 3.53, z, m.darkSteel);
    }

    // Red fire main across the back of the hall + hangers.
    const redTex = getPaintedMetalTextures('red', 1, 1, 8);
    const redMat = new THREE.MeshStandardMaterial({
      map: redTex.map,
      normalMap: redTex.normalMap,
      roughnessMap: redTex.roughnessMap,
      roughness: 1.0,
      metalness: 0.45,
      envMap: this.env,
      envMapIntensity: 0.4,
    });
    const fireMain = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, DEEP_X * 2 - 0.6, 12), redMat);
    fireMain.rotation.z = Math.PI / 2;
    fireMain.position.set(0, 3.22, -26.55);
    this.group.add(fireMain);
    for (const x of [-13.5, -6.8, 0, 6.8, 13.5]) {
      this.decoBox(this.group, 0.05, 0.3, 0.2, x, 3.4, -26.55, m.darkSteel);
    }

    // Ceiling conduit runs.
    for (const z of [-12.9, -17.2]) {
      const line = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, DEEP_X * 2 - 1.2, 8), m.darkSteel);
      line.rotation.z = Math.PI / 2;
      line.position.set(0, 3.42, z);
      this.group.add(line);
    }
  }

  private buildDeepLamps(): void {
    this.addLamp(-9.4, -16.6, 0xffe0bb, 11.0, 0, 9.1);
    this.addLamp(0.0, -15.2, 0xe6edf5, 10.0, 1, 10.3);
    this.addLamp(9.3, -17.2, 0xffd9b0, 11.0, 2, 11.4);
    this.addLamp(0.0, -22.6, 0xffd6a8, 12.0, 0, 12.6);
  }

  private buildDeepSigns(): void {
    // Signs on the hall-facing side of the south wall.
    this.addSignPlane(createSignTexture('DEEP RANGE', '25 METRE STEEL LANE  ·  LIVE FIRE', '#d8b258'), 2.6, 0.72, 8.75, 3.04, -11.12, Math.PI);
    this.addSignPlane(createSignTexture('BAY 09', 'DEEP RANGE ACCESS', '#d8b258'), 1.6, 0.5, -9.1, 3.0, -11.12, Math.PI);
    // Side wall signs.
    this.addSignPlane(createSignTexture('BAY 10', '10 M  ·  20 M  ·  25 M', '#d8b258'), 1.6, 0.5, -16.95, 2.1, -15.6, Math.PI / 2);
    this.addSignPlane(createSignTexture('DANGER', 'MUZZLE DOWNRANGE AT ALL TIMES', '#d65a3a'), 1.7, 0.5, 16.95, 2.1, -16.4, -Math.PI / 2);
    // Wayfinding plate on the core side of the north wall.
    this.addSignPlane(createSignTexture('DEEP RANGE', 'THROUGH THE NORTH DOORS', '#d8b258'), 1.6, 0.46, 2.9, 2.36, -10.875, 0);
    // Decorative exit on the hall's south-west wall.
    this.addExitDoor(-15.35, -11.115, -1);
  }

  // -------------------------------------------------------------------------
  // Resupply ammo crates, wing rooms (storage / armory), static batching
  // -------------------------------------------------------------------------

  private ammoStencilMat: THREE.MeshStandardMaterial | null = null;

  private getAmmoStencil(): THREE.MeshStandardMaterial {
    if (!this.ammoStencilMat) {
      this.ammoStencilMat = new THREE.MeshStandardMaterial({
        map: getAmmoStencilTexture(),
        transparent: true,
        roughness: 0.86,
        metalness: 0.02,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
    }
    return this.ammoStencilMat;
  }

  addAmmoCrate(x: number, z: number, yaw: number, resupply = true): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    this.group.add(root);
    const w = 0.94;
    const d = 0.56;
    const baseY = 0.08;
    const bodyH = 0.42;
    // Timber skids.
    for (const sx of [-1, 1]) {
      this.decoBox(root, 0.1, baseY, d - 0.06, sx * (w / 2 - 0.16), baseY / 2, 0, m.woodDark, 0.5);
    }
    // Olive-drab body + overhanging lid.
    this.solidBox(root, 'plywood', w, bodyH, d, 0, baseY + bodyH / 2, 0, m.ammoCrate, 1.1, { cast: true });
    this.decoBox(root, w + 0.04, 0.05, d + 0.04, 0, baseY + bodyH + 0.025, 0, m.ammoCrate, 1.1, true);
    for (const sz of [-1, 1]) {
      this.decoBox(root, w + 0.05, 0.035, 0.04, 0, baseY + bodyH + 0.066, sz * (d / 2 - 0.08), m.woodDark, 0.6, true);
    }
    // Steel corner straps + front latches.
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this.decoBox(root, 0.07, bodyH + 0.03, 0.012, sx * (w / 2 - 0.035), baseY + bodyH / 2, sz * (d / 2 + 0.007), m.darkSteel, 0.4);
      }
      this.decoBox(root, 0.075, 0.085, 0.02, sx * 0.26, baseY + bodyH - 0.012, d / 2 + 0.012, m.steel, 0.4);
      // Rope side handles.
      this.decoBox(root, 0.03, 0.09, 0.2, sx * (w / 2 + 0.016), baseY + bodyH * 0.62, 0, m.woodDark, 0.4);
    }
    // Stencilled plate on the front and lid.
    const stencil = this.getAmmoStencil();
    const front = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.285), stencil);
    front.position.set(0, baseY + bodyH / 2 + 0.005, d / 2 + 0.013);
    root.add(front);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.285), stencil);
    top.rotation.x = -Math.PI / 2;
    top.position.set(0, baseY + bodyH + 0.053, 0.01);
    root.add(top);
    // Green resupply LED on a small steel housing.
    this.decoBox(root, 0.075, 0.05, 0.02, -w / 2 + 0.105, baseY + bodyH - 0.085, d / 2 + 0.016, m.darkSteel, 0.4);
    this.decoBox(root, 0.036, 0.022, 0.014, -w / 2 + 0.105, baseY + bodyH - 0.085, d / 2 + 0.03, m.ammoLed, 0.4);
    this.addRotatedCollider(x, z, w + 0.06, d + 0.06, yaw, 0, baseY + bodyH + 0.08);
    if (resupply) this.ammoCrates.push({ x, z });
  }

  private addAmmoCan(parent: THREE.Object3D, x: number, y: number, z: number, yaw: number): void {
    const m = this.mats;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = yaw;
    parent.add(g);
    this.decoBox(g, 0.3, 0.17, 0.15, 0, 0.085, 0, m.oliveMetal, 0.4);
    this.decoBox(g, 0.31, 0.028, 0.16, 0, 0.184, 0, m.oliveMetal, 0.4);
    this.decoBox(g, 0.13, 0.022, 0.035, 0, 0.208, 0, m.darkSteel, 0.4);
    this.decoBox(g, 0.045, 0.06, 0.018, 0.07, 0.175, 0.083, m.steel, 0.4);
  }

  addShelving(x: number, z: number, yaw: number, width: number, seed: number): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    this.group.add(root);
    const depth = 0.52;
    const h = 2.05;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this.decoBox(root, 0.055, h, 0.055, sx * (width / 2 - 0.03), h / 2, sz * (depth / 2 - 0.03), m.darkSteel, 0.5);
      }
      this.decoBox(root, 0.03, 0.04, depth, sx * (width / 2 - 0.03), 0.35, 0, m.darkSteel, 0.5);
    }
    const levels = [0.2, 0.76, 1.32, 1.86];
    for (let li = 0; li < levels.length; li++) {
      const y = levels[li];
      this.decoBox(root, width - 0.06, 0.035, depth - 0.04, 0, y, 0, m.galvanized, 0.8);
      const n = Math.max(2, Math.floor((width - 0.2) / 0.44));
      for (let i = 0; i < n; i++) {
        const hse = this.hash(seed + li * 7, i * 3.1);
        const px = -width / 2 + 0.28 + (i * (width - 0.56)) / Math.max(1, n - 1);
        if (hse < 0.55) {
          this.addAmmoCan(root, px, y + 0.018, 0.02, (this.hash(seed, i) - 0.5) * 0.4);
          if (hse < 0.22) this.addAmmoCan(root, px + 0.02, y + 0.232, 0.0, (this.hash(seed + 2, i) - 0.5) * 0.35);
        } else if (hse < 0.86) {
          const bw = 0.32 + this.hash(seed + 4, i) * 0.1;
          const bh = 0.2 + this.hash(seed + 5, i) * 0.12;
          this.decoBox(root, bw, bh, 0.3, px, y + 0.018 + bh / 2, 0.01, m.plywood, 0.7);
        }
      }
    }
    this.addRotatedCollider(x, z, width, depth + 0.04, yaw, 0, h);
  }

  addLockerBank(x: number, z: number, yaw: number, count: number): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    this.group.add(root);
    const uw = 0.45;
    const w = uw * count;
    const d = 0.48;
    const h = 1.92;
    this.decoBox(root, w + 0.02, 0.08, d, 0, 0.04, 0, m.darkSteel, 0.5);
    this.solidBox(root, 'metal', w, h - 0.08, d, 0, 0.08 + (h - 0.08) / 2, 0, m.doorPaint, 1.0, { cast: true });
    for (let i = 0; i <= count; i++) {
      this.decoBox(root, 0.014, h - 0.16, 0.014, -w / 2 + i * uw, 0.08 + (h - 0.08) / 2, d / 2 + 0.007, m.darkSteel, 0.4);
    }
    for (let i = 0; i < count; i++) {
      const lx = -w / 2 + uw * (i + 0.5);
      for (let v = 0; v < 3; v++) {
        this.decoBox(root, 0.24, 0.014, 0.01, lx, 1.52 + v * 0.045, d / 2 + 0.006, m.darkSteel, 0.4);
      }
      this.decoBox(root, 0.03, 0.13, 0.03, lx + uw * 0.3, 1.02, d / 2 + 0.016, m.steel, 0.4);
      this.decoBox(root, 0.06, 0.045, 0.01, lx, 1.71, d / 2 + 0.006, m.hazard, 0.3);
    }
    this.decoBox(root, w + 0.04, 0.03, d + 0.04, 0, h + 0.015, 0, m.darkSteel, 0.5);
    this.addRotatedCollider(x, z, w + 0.02, d + 0.02, yaw, 0, h);
  }

  addPallet(x: number, z: number, yaw: number, load: 'ammo' | 'crates' | 'empty'): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    this.group.add(root);
    for (const sz of [-0.42, 0, 0.42]) {
      this.decoBox(root, 1.06, 0.05, 0.09, 0, 0.025, sz, m.woodDark, 0.5);
    }
    for (let i = 0; i < 6; i++) {
      this.decoBox(root, 0.11, 0.03, 1.06, -0.46 + i * 0.184, 0.065, 0, m.plywood, 0.8);
    }
    let topY = 0.08;
    if (load === 'ammo') {
      for (let ix = 0; ix < 3; ix++) {
        for (let iz = 0; iz < 3; iz++) {
          const px = -0.36 + ix * 0.36;
          const pz = -0.3 + iz * 0.3;
          this.addAmmoCan(root, px, 0.08, pz, (ix + iz) % 2 === 0 ? 0.05 : -0.08);
          if ((ix + iz) % 2 === 0) this.addAmmoCan(root, px, 0.08 + 0.214, pz, 0.03);
        }
      }
      topY = 0.08 + 0.43;
    } else if (load === 'crates') {
      // Crates are placed in world space on the pallet deck.
      const cw = 0.5;
      const ch = 0.4;
      const cd = 0.48;
      this.addCrate(x - 0.27, z - 0.27, cw, ch, cd, yaw + 0.04, 0.08, true);
      this.addCrate(x + 0.27, z - 0.27, cw, ch, cd, yaw - 0.05, 0.08, false);
      this.addCrate(x - 0.27, z + 0.27, cw, ch, cd, yaw + 0.07, 0.08, false);
      this.addCrate(x + 0.27, z + 0.27, cw, ch, cd, yaw - 0.03, 0.08, true);
      this.addCrate(x - 0.02, z + 0.02, cw * 0.92, ch * 0.9, cd * 0.92, yaw + 0.18, 0.08 + ch, true);
      // The crates block the way themselves; once shot away only the deck is left.
    }
    this.addRotatedCollider(x, z, 1.08, 1.08, yaw, 0, topY);
  }

  addWorkbench(x: number, z: number, yaw: number, width: number): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    this.group.add(root);
    const topH = 0.92;
    this.solidBox(root, 'plywood', width, 0.06, 0.72, 0, topH - 0.03, 0, m.plywood, 1.2, { cast: true });
    this.decoBox(root, width + 0.04, 0.05, 0.76, 0, topH - 0.055, 0, m.darkSteel, 0.6, true);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this.decoBox(root, 0.06, topH - 0.06, 0.06, sx * (width / 2 - 0.12), (topH - 0.06) / 2, sz * 0.3, m.darkSteel, 0.5, true);
      }
    }
    this.decoBox(root, width - 0.3, 0.04, 0.06, 0, 0.2, 0.29, m.darkSteel, 0.5);
    this.solidBox(root, 'plywood', width - 0.28, 0.035, 0.6, 0, 0.24, 0, m.plywoodPainted, 1.1, { cast: false });
    const bins = Math.max(2, Math.floor(width / 0.8));
    for (let i = 0; i < bins; i++) {
      const bx = -width / 2 + 0.45 + i * 0.72;
      if (bx > width / 2 - 0.3) break;
      this.decoBox(root, 0.44, 0.2, 0.44, bx, 0.36, 0.02, m.plywoodPainted, 0.8);
    }
    // Bench vise + a few loose rounds boxes.
    this.decoBox(root, 0.16, 0.12, 0.22, width / 2 - 0.36, topH + 0.06, 0.06, m.steel, 0.4, true);
    this.decoBox(root, 0.1, 0.05, 0.1, width / 2 - 0.36, topH + 0.055, 0.22, m.darkSteel, 0.4);
    this.addAmmoCan(root, -width / 2 + 0.42, topH, 0.02, 0.12);
    this.addAmmoCan(root, -width / 2 + 0.76, topH, -0.05, -0.1);
    this.addAmmoCan(root, -width / 2 + 0.58, topH + 0.214, 0.02, 0.04);
    // Pegboard back board + top rail.
    this.decoBox(root, width - 0.12, 0.78, 0.025, 0, topH + 0.44, -0.34, m.plywoodPainted, 0.9);
    this.decoBox(root, width - 0.02, 0.05, 0.04, 0, topH + 0.86, -0.34, m.woodDark, 0.5);
    this.addRotatedCollider(x, z, width, 0.82, yaw, 0, topH + 0.1);
  }

  addToolChest(x: number, z: number, yaw: number): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    this.group.add(root);
    this.solidBox(root, 'metal', 0.62, 0.86, 0.46, 0, 0.14 + 0.43, 0, m.drumRed, 0.9, { cast: true });
    for (let i = 0; i < 4; i++) {
      this.decoBox(root, 0.56, 0.16, 0.02, 0, 0.26 + i * 0.2, 0.235, m.drumRed, 0.7);
      this.decoBox(root, 0.3, 0.022, 0.03, 0, 0.32 + i * 0.2, 0.25, m.steel, 0.4);
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 10), m.darkSteel);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(sx * 0.24, 0.05, sz * 0.16);
        root.add(wheel);
      }
    }
    this.decoBox(root, 0.66, 0.03, 0.5, 0, 0.14 + 0.86 + 0.015, 0, m.darkSteel, 0.6);
    this.addAmmoCan(root, -0.12, 0.14 + 0.86 + 0.03, 0.02, 0.08);
    this.addRotatedCollider(x, z, 0.66, 0.5, yaw, 0, 1.05);
  }

  addExtinguisher(x: number, y: number, z: number, yaw: number): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, y, z);
    root.rotation.y = yaw;
    this.group.add(root);
    this.decoBox(root, 0.16, 0.36, 0.03, 0, -0.06, 0.015, m.darkSteel, 0.4);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.34, 12), m.drumRed);
    tank.position.set(0, -0.05, 0.095);
    root.add(tank);
    this.decoBox(root, 0.05, 0.09, 0.05, 0, 0.16, 0.095, m.darkSteel, 0.4);
    this.decoBox(root, 0.13, 0.025, 0.03, 0.02, 0.2, 0.095, m.darkSteel, 0.4);
    const hose = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), m.woodDark);
    hose.position.set(0.085, -0.02, 0.1);
    hose.rotation.z = 0.18;
    root.add(hose);
  }

  private buildWingSigns(): void {
    // Doorway plates on the deep-hall side of the wing walls.
    this.addSignPlane(createSignTexture('AMMO STORAGE', 'RESERVE AMMUNITION', '#d8b258'), 1.5, 0.44, -16.86, 3.0, -14.8, Math.PI / 2);
    this.addSignPlane(createSignTexture('GEAR STORE', 'PPE  ·  RANGE KITS', '#9fb1bb'), 1.5, 0.44, -16.86, 3.0, -23.1, Math.PI / 2);
    this.addSignPlane(createSignTexture('ARMORY', 'WEAPONS  ·  SERVICE', '#d8b258'), 1.5, 0.44, 16.86, 3.0, -14.6, -Math.PI / 2);
    this.addSignPlane(createSignTexture('TARGET STORE', 'STEEL  ·  STANDS', '#9fb1bb'), 1.5, 0.44, 16.86, 3.0, -23.2, -Math.PI / 2);
    // Interior wall plates.
    this.addSignPlane(
      createSignTexture('AMMO STORAGE', 'NO OPEN FLAME  ·  LIVE ORDNANCE', '#d8b258', true),
      2.0,
      0.6,
      -28.93,
      2.72,
      -14.7,
      Math.PI / 2,
    );
    this.addSignPlane(createSignTexture('GEAR STORE', 'PPE  ·  LOAD-BEARING  ·  RANGE KIT', '#9fb1bb'), 2.0, 0.6, -21.3, 2.74, -26.93, 0);
    this.addSignPlane(createSignTexture('ARMORY', 'WEAPON ISSUE  ·  CLEANING STATION', '#d8b258'), 2.0, 0.6, 28.93, 2.74, -16.9, -Math.PI / 2);
    this.addSignPlane(createSignTexture('TARGET STORE', 'STEEL PLATES  ·  STANDS  ·  STORES', '#9fb1bb'), 2.0, 0.6, 28.93, 2.74, -25.6, -Math.PI / 2);
  }

  private buildWingOverhead(): void {
    const m = this.mats;
    for (const side of [-1, 1]) {
      const cx = side * 23.0;
      for (const z of [-13.4, -16.1, -20.6, -23.4, -26.0]) {
        this.decoBox(this.group, 11.4, 0.14, 0.075, cx, 3.3, z, m.darkSteel);
      }
      const main = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 15.4, 10), m.drumRed);
      main.rotation.x = Math.PI / 2;
      main.position.set(side * 24.6, 3.36, -19.0);
      this.group.add(main);
      const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 15.4, 8), m.darkSteel);
      conduit.rotation.x = Math.PI / 2;
      conduit.position.set(side * 20.6, 3.4, -19.0);
      this.group.add(conduit);
    }
  }

  private buildWingLamps(): void {
    this.addLamp(-22.6, -14.8, 0xffe0bb, 10.0, 0, 15.1);
    this.addLamp(-22.8, -23.6, 0xe4ebf2, 9.5, 1, 16.3);
    this.addLamp(22.5, -14.6, 0xffd9b0, 9.5, 2, 17.4);
    this.addLamp(22.7, -23.4, 0xe6edf5, 10.0, 0, 18.6);
  }

  private buildWings(): void {
    const m = this.mats;
    this.buildWingOverhead();
    this.buildWingLamps();
    this.buildWingSigns();

    // --- West wing: ammo storage (south) + gear store (north) ---------------
    this.addShelving(-28.65, -13.0, Math.PI / 2, 2.5, 11);
    this.addShelving(-28.65, -16.4, Math.PI / 2, 2.5, 12);
    this.addShelving(-21.4, -11.42, 0, 2.8, 13);
    this.addPallet(-25.3, -15.6, 0.08, 'ammo');
    this.addPallet(-24.9, -12.55, -0.1, 'crates');
    this.addAmmoCrate(-19.3, -17.7, 0.12, true);
    this.addDrum(-27.5, -18.25, 'blue', 0.4);
    this.addExtinguisher(-17.125, 1.15, -16.7, -Math.PI / 2);
    this.addFloorLabel('AMMO', -21.6, -14.25, 1.7, 0.04);

    this.addLockerBank(-28.72, -25.3, Math.PI / 2, 5);
    this.addLockerBank(-28.72, -21.7, Math.PI / 2, 4);
    this.addShelving(-21.3, -26.68, 0, 2.8, 21);
    this.addPallet(-22.0, -20.2, 0.1, 'ammo');
    this.addWorkbench(-27.0, -19.52, Math.PI, 2.4);
    this.addTireStack(-27.6, -23.35, 3, 31);
    this.addAmmoCrate(-19.9, -20.5, -0.15, true);
    this.addExtinguisher(-17.125, 1.15, -21.2, -Math.PI / 2);
    this.addFloorLabel('GEAR', -22.6, -24.6, 1.7, -0.03);

    // --- East wing: armory (south) + target store (north) -------------------
    this.addWorkbench(28.62, -13.0, -Math.PI / 2, 2.6);
    this.addToolChest(28.55, -16.6, -Math.PI / 2);
    this.addLockerBank(24.6, -11.52, Math.PI, 4);
    this.addShelving(26.6, -18.55, Math.PI, 2.4, 31);
    this.addCrate(19.4, -17.9, 0.95, 0.82, 0.85, 0.1, 0, true);
    this.addCrate(19.43, -17.94, 0.68, 0.5, 0.6, -0.12, 0.82, false);
    this.addAmmoCrate(19.6, -12.4, 0.12, true);
    this.addDrum(28.4, -15.3, 'blue', 0.3);
    this.addExtinguisher(17.125, 1.15, -16.4, Math.PI / 2);
    this.addFloorLabel('ARMORY', 22.7, -15.4, 1.9, 0.02);

    for (let i = 0; i < 4; i++) {
      const sheet = this.decoBox(this.group, 1.9, 1.45, 0.035, 24.9 + i * 0.065, 0.72, -26.5 - i * 0.045, m.plywood, 1.3, true);
      sheet.rotation.x = -0.16;
    }
    this.physics.addBox(23.85, 25.95, 0, 1.5, -26.95, -25.95);
    this.addShelving(28.6, -22.6, -Math.PI / 2, 2.6, 41);
    this.addPallet(26.8, -25.8, 0.1, 'crates');
    this.addCrate(20.9, -25.8, 1.0, 0.82, 0.88, 0.08, 0, true);
    this.addCrate(20.86, -25.84, 0.7, 0.5, 0.62, -0.12, 0.82, false);
    this.addTireStack(27.4, -20.2, 3, 43);
    this.addAmmoCrate(19.7, -20.4, -0.14, true);
    this.addExtinguisher(17.125, 1.15, -25.5, Math.PI / 2);
    this.addFloorLabel('TARGETS', 23.4, -22.4, 1.9, -0.02);

    // --- Resupply ammo crates spread through the core + deep range ----------
    this.addAmmoCrate(-9.8, 8.6, 0.3, true);
    this.addAmmoCrate(6.3, 5.6, -0.35, true);
    this.addAmmoCrate(-5.5, 0.2, 0.12, true);
    this.addAmmoCrate(6.5, -2.65, 0.2, true);
    this.addAmmoCrate(-9.6, -7.4, -0.2, true);
    this.addAmmoCrate(7.9, -5.15, 0.3, true);
    this.addAmmoCrate(1.9, -13.15, 0.05, true);
    this.addAmmoCrate(12.6, -16.9, -0.2, true);
    this.addAmmoCrate(-12.7, -18.4, 0.25, true);
    this.addAmmoCrate(-2.9, -23.7, 0.4, true);
  }

  // -------------------------------------------------------------------------
  // Realism pass: surface blemishes, wall fixtures, hanging clutter, cabling
  // -------------------------------------------------------------------------

  private addStainPlane(
    kind: StainKind,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    rx: number,
    ry: number,
    rz = 0,
  ): void {
    const m = this.mats;
    const mat =
      kind === 'oil' ? m.stainOil : kind === 'damp' ? m.stainDamp : kind === 'rust' ? m.stainRust : m.puddle;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    // Tiny depth bias along the surface normal keeps decals off z-fighting.
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    this.group.add(mesh);
  }

  /** Grey steel distribution panel with conduit running up to the ceiling. */
  addBreakerPanel(x: number, y: number, z: number, yaw: number, title: string, subtitle: string): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, y, z);
    root.rotation.y = yaw;
    this.group.add(root);
    // Back plate, door and recessed door skin.
    this.decoBox(root, 0.6, 0.8, 0.025, 0, 0, 0.012, m.darkSteel, 0.5);
    this.decoBox(root, 0.53, 0.71, 0.11, 0, 0, 0.07, m.galvanized, 0.8, true);
    this.decoBox(root, 0.47, 0.63, 0.012, 0, 0, 0.131, m.galvanized, 0.8);
    this.decoBox(root, 0.018, 0.6, 0.02, 0.248, 0, 0.132, m.darkSteel, 0.4);
    this.decoBox(root, 0.04, 0.17, 0.04, 0.17, -0.03, 0.15, m.steel, 0.4);
    for (const hy of [-0.24, 0.24]) {
      this.decoBox(root, 0.055, 0.085, 0.03, -0.252, hy, 0.13, m.darkSteel, 0.4);
    }
    // Breaker handles glimpsed through the door seam.
    for (let i = 0; i < 5; i++) {
      this.decoBox(root, 0.035, 0.05, 0.02, -0.2 + i * 0.0, 0, 0, m.grilleDark, 0.3);
    }
    // Warning plate.
    const tex = createSignTexture(title, subtitle, '#d8b258', true);
    const plateMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.82,
      metalness: 0.12,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: tex,
      emissiveIntensity: 0.06,
    });
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.12), plateMat);
    plate.position.set(0, 0.215, 0.139);
    root.add(plate);
    // Twin conduits from the panel top into the ceiling + a coupling box.
    const topLocal = H - y;
    const runLen = Math.max(0.3, topLocal - 0.39);
    for (const cx of [-0.16, 0.16]) {
      const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, runLen, 8), m.darkSteel);
      conduit.position.set(cx, 0.39 + runLen / 2, 0.035);
      root.add(conduit);
      this.decoBox(root, 0.075, 0.028, 0.06, cx, 0.78, 0.035, m.darkSteel, 0.4);
      this.decoBox(root, 0.075, 0.028, 0.06, cx, Math.min(topLocal - 0.3, 1.7), 0.035, m.darkSteel, 0.4);
    }
    this.decoBox(root, 0.22, 0.16, 0.09, 0, Math.min(topLocal - 0.18, 1.92), 0.045, m.galvanized, 0.6);
  }

  /** Louvred ventilation grille mounted on a wall. */
  addVentGrille(x: number, y: number, z: number, yaw: number, w = 0.82, h = 0.46): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, y, z);
    root.rotation.y = yaw;
    this.group.add(root);
    this.decoBox(root, w, h, 0.02, 0, 0, 0.012, m.grilleDark, 0.5);
    this.decoBox(root, w + 0.09, 0.05, 0.07, 0, h / 2 + 0.022, 0.033, m.darkSteel, 0.4);
    this.decoBox(root, w + 0.09, 0.05, 0.07, 0, -h / 2 - 0.022, 0.033, m.darkSteel, 0.4);
    this.decoBox(root, 0.05, h + 0.09, 0.07, -w / 2 - 0.022, 0, 0.033, m.darkSteel, 0.4);
    this.decoBox(root, 0.05, h + 0.09, 0.07, w / 2 + 0.022, 0, 0.033, m.darkSteel, 0.4);
    const slats = Math.max(3, Math.round(h / 0.068));
    for (let i = 0; i < slats; i++) {
      const sy = -h / 2 + ((i + 0.5) * h) / slats;
      const slat = this.decoBox(root, w - 0.03, 0.012, 0.05, 0, sy, 0.036, m.steel, 0.4);
      slat.rotation.x = -0.62;
    }
  }

  /** Pinned-paper notice board (range rules, schedules, safety sheets). */
  addNoticeBoard(x: number, y: number, z: number, yaw: number): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, y, z);
    root.rotation.y = yaw;
    this.group.add(root);
    this.decoBox(root, 1.26, 0.94, 0.03, 0, 0, 0.015, m.woodDark, 0.7, true);
    this.decoBox(root, 1.14, 0.82, 0.022, 0, 0, 0.038, m.plywood, 1.0);
    this.decoBox(root, 1.32, 0.055, 0.05, 0, 0.48, 0.032, m.woodDark, 0.6);
    this.decoBox(root, 1.32, 0.055, 0.05, 0, -0.48, 0.032, m.woodDark, 0.6);
    const sheets: Array<[number, number, number]> = [
      [-0.37, 0.16, 0.035],
      [-0.04, 0.18, -0.045],
      [0.33, 0.14, 0.055],
      [-0.3, -0.2, -0.03],
      [0.07, -0.19, 0.04],
      [0.38, -0.22, -0.055],
    ];
    for (let i = 0; i < sheets.length; i++) {
      const [sx, sy, rz] = sheets[i];
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.297), m.paper);
      sheet.position.set(sx, sy, 0.052 + i * 0.0009);
      sheet.rotation.z = rz;
      root.add(sheet);
      this.decoBox(root, 0.022, 0.022, 0.02, sx, sy + 0.132, 0.062, i % 2 === 0 ? m.drumRed : m.drumBlue, 0.2);
    }
  }

  /** Flush cast-iron floor drain grate. */
  addFloorDrain(x: number, z: number): void {
    const m = this.mats;
    this.decoBox(this.group, 0.52, 0.012, 0.52, x, 0.006, z, m.darkSteel, 0.5);
    this.decoBox(this.group, 0.42, 0.014, 0.42, x, 0.007, z, m.grilleDark, 0.5);
    for (let i = -2; i <= 2; i++) {
      this.decoBox(this.group, 0.37, 0.016, 0.03, x + i * 0.072, 0.011, z, m.steel, 0.3);
    }
    this.decoBox(this.group, 0.45, 0.02, 0.032, x, 0.011, z, m.steel, 0.3);
  }

  /** Chain hanging from a roof truss, ending in a lifting hook. */
  addHangingChain(x: number, z: number, topY: number, links: number, seed: number): void {
    const m = this.mats;
    const root = new THREE.Group();
    root.position.set(x, topY, z);
    this.group.add(root);
    for (let i = 0; i < links; i++) {
      const link = new THREE.Mesh(this.chainLinkGeometry, m.darkSteel);
      link.position.set(0, -0.03 - i * 0.047, 0);
      link.rotation.set(0.03 * Math.sin(i + seed), i % 2 === 0 ? 0 : Math.PI / 2, 0);
      root.add(link);
    }
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 14, Math.PI * 1.45), m.darkSteel);
    hook.position.set(0, -0.05 - links * 0.047, 0);
    hook.rotation.set(Math.PI / 2, 0.3 + seed, 0.5);
    root.add(hook);
  }

  /** Slack cable sagging between two anchor points (segmented polyline). */
  private addCableRun(a: THREE.Vector3, b: THREE.Vector3, sag: number, segments = 6): void {
    let prev = a.clone();
    for (let i = 1; i <= segments; i++) {
      const t = i / segments;
      const p = new THREE.Vector3().lerpVectors(a, b, t);
      p.y -= sag * 4 * t * (1 - t);
      this.strut(this.group, prev, p, 0.016, 0.016, this.mats.grilleDark);
      prev = p;
    }
  }

  private buildRealismDetails(): void {
    const m = this.mats;
    // --- Floor blemishes ---------------------------------------------------
    // Oil drips under drums, tool chests and crates.
    this.addStainPlane('oil', 3.85, 0.004, 7.0, 1.35, 1.3, -Math.PI / 2, 0, 0.4);
    this.addStainPlane('oil', -12.1, 0.004, 3.95, 1.15, 1.05, -Math.PI / 2, 0, 1.1);
    this.addStainPlane('oil', 11.75, 0.004, 1.05, 1.25, 1.15, -Math.PI / 2, 0, 0.2);
    this.addStainPlane('oil', 13.25, 0.004, -14.45, 1.5, 1.3, -Math.PI / 2, 0, 0.6);
    this.addStainPlane('oil', -13.05, 0.004, -21.85, 1.55, 1.4, -Math.PI / 2, 0, 1.6);
    this.addStainPlane('oil', 12.9, 0.004, -22.95, 1.35, 1.2, -Math.PI / 2, 0, 2.1);
    this.addStainPlane('oil', 27.85, 0.004, -16.75, 1.15, 1.05, -Math.PI / 2, 0, 0.5);
    // Dark reflective puddles catching lamp / flashlight specular.
    this.addStainPlane('puddle', -10.9, 0.0045, -14.75, 2.4, 1.7, -Math.PI / 2, 0, 0.5);
    this.addStainPlane('puddle', 7.9, 0.0045, -23.3, 2.8, 1.9, -Math.PI / 2, 0, -0.4);
    this.addStainPlane('puddle', -11.15, 0.0045, -8.65, 1.85, 1.3, -Math.PI / 2, 0, 0.9);
    this.addStainPlane('puddle', 10.05, 0.0045, 9.55, 1.9, 1.3, -Math.PI / 2, 0, 1.3);
    this.addStainPlane('puddle', -25.8, 0.0045, -24.0, 1.8, 1.4, -Math.PI / 2, 0, 0.2);

    // --- Wall damp stains --------------------------------------------------
    this.addStainPlane('damp', -12.992, 1.35, -5.6, 2.2, 1.7, 0, Math.PI / 2, 0.1);
    this.addStainPlane('damp', 12.992, 1.4, 1.8, 1.85, 1.5, 0, -Math.PI / 2, 0.3);
    this.addStainPlane('damp', -7.4, 1.3, 10.992, 2.4, 1.8, 0, Math.PI, 0.05);
    this.addStainPlane('damp', 5.9, 1.2, 3.516, 1.8, 1.5, 0, 0, 0);
    this.addStainPlane('damp', -0.9, 1.3, -3.516, 2.0, 1.6, 0, Math.PI, 0);
    this.addStainPlane('damp', -10.6, 1.4, -10.884, 2.0, 1.6, 0, 0, 0);
    this.addStainPlane('damp', -16.884, 1.4, -18.0, 2.1, 1.7, 0, Math.PI / 2, 0.15);
    this.addStainPlane('damp', 16.884, 1.45, -18.7, 2.2, 1.7, 0, -Math.PI / 2, 0.1);
    this.addStainPlane('damp', -11.4, 1.3, -11.116, 1.7, 1.5, 0, Math.PI, 0.05);
    this.addStainPlane('damp', -19.3, 1.4, -11.116, 1.8, 1.5, 0, Math.PI, 0);
    this.addStainPlane('damp', 26.5, 1.4, -11.116, 1.9, 1.55, 0, Math.PI, -0.05);

    // --- Rust streaks under pipes, conduits and roof leaks ------------------
    this.addStainPlane('rust', -12.992, 2.45, -4.2, 0.55, 1.2, 0, Math.PI / 2, 0);
    this.addStainPlane('rust', 12.992, 2.5, -5.0, 0.6, 1.2, 0, -Math.PI / 2, 0);
    this.addStainPlane('rust', -16.884, 2.42, -21.5, 0.6, 1.3, 0, Math.PI / 2, 0);
    this.addStainPlane('rust', 16.884, 2.45, -13.3, 0.55, 1.2, 0, -Math.PI / 2, 0);
    this.addStainPlane('rust', -24.0, 2.55, -26.992, 0.5, 1.1, 0, 0, 0);
    this.addStainPlane('rust', 28.992, 2.55, -15.4, 0.5, 1.2, 0, -Math.PI / 2, 0);
    this.addStainPlane('rust', -11.2, 2.5, 3.526, 0.5, 1.15, 0, 0, 0);
    this.addStainPlane('rust', 7.0, 2.5, -10.884, 0.55, 1.2, 0, 0, 0);

    // --- Wall fixtures ------------------------------------------------------
    this.addBreakerPanel(-5.8, 1.48, -3.516, Math.PI, 'DANGER', '400V DISTRIBUTION');
    this.addBreakerPanel(-16.884, 1.48, -20.85, Math.PI / 2, 'MAIN SWITCH', 'ISOLATE BEFORE SERVICE');
    this.addBreakerPanel(-26.6, 1.48, -26.992, 0, 'DANGER', 'LIVE CIRCUIT');
    this.addBreakerPanel(28.992, 1.48, -17.7, -Math.PI / 2, 'SUB PANEL', 'LIGHTING · SOCKETS');

    this.addVentGrille(-16.884, 2.78, -13.1, Math.PI / 2, 0.82, 0.44);
    this.addVentGrille(6.2, 2.82, 3.516, 0, 0.74, 0.4);
    this.addVentGrille(-26.0, 2.74, -26.992, 0, 0.8, 0.42);
    this.addVentGrille(16.884, 2.74, -21.0, -Math.PI / 2, 0.82, 0.44);
    this.addVentGrille(23.9, 2.74, -11.116, Math.PI, 0.8, 0.42);

    this.addNoticeBoard(-6.4, 1.72, 3.546, 0);
    this.addNoticeBoard(-13.05, 1.72, -11.146, Math.PI);

    this.addFloorDrain(-4.2, -17.6);
    this.addFloorDrain(7.6, -20.6);
    this.addFloorDrain(-22.6, -14.4);
    this.addFloorDrain(4.1, -6.2);

    this.addExtinguisher(-11.8, 1.15, -11.135, Math.PI);
    this.addExtinguisher(28.985, 1.15, -12.6, -Math.PI / 2);
    this.addExtinguisher(-9.4, 1.15, 10.985, Math.PI);

    // --- Overhead clutter: hanging chains, hooks and slack cables ----------
    this.addHangingChain(-5.6, -14.8, 3.05, 11, 1.3);
    this.addHangingChain(8.2, -19.6, 3.05, 15, 2.1);
    this.addHangingChain(-11.4, -24.4, 3.05, 9, 3.7);
    this.addHangingChain(3.4, -8.4, 3.05, 8, 4.2);
    this.addHangingChain(-7.1, 4.6, 3.05, 10, 5.4);
    this.addCableRun(new THREE.Vector3(10.5, 3.02, -14.8), new THREE.Vector3(16.8, 2.66, -17.4), 0.34, 6);
    this.addCableRun(new THREE.Vector3(2.4, 3.02, -8.4), new THREE.Vector3(4.2, 2.92, -10.84), 0.28, 5);
    this.addCableRun(new THREE.Vector3(20.1, 3.02, -19.0), new THREE.Vector3(22.2, 2.72, -11.3), 0.4, 7);
    this.addCableRun(new THREE.Vector3(-20.4, 3.02, -19.0), new THREE.Vector3(-22.6, 2.7, -26.8), 0.42, 7);
    // A couple of spare pipe sections leaning against walls (materials read).
    this.strut(this.group, new THREE.Vector3(15.6, 0.04, -25.8), new THREE.Vector3(16.62, 1.65, -25.9), 0.05, 0.05, m.galvanized);
    this.strut(this.group, new THREE.Vector3(15.4, 0.04, -25.55), new THREE.Vector3(16.56, 1.5, -25.7), 0.04, 0.04, m.darkSteel);
    this.strut(this.group, new THREE.Vector3(9.0, 0.04, 10.62), new THREE.Vector3(9.9, 1.65, 10.68), 0.045, 0.045, m.galvanized);
  }

  /** World-space AABB of a mesh in the map (after `group.updateMatrixWorld`). */
  private meshWorldBox(mesh: THREE.Mesh, out: THREE.Box3): THREE.Box3 {
    const src = mesh.geometry;
    if (!src.boundingBox) src.computeBoundingBox();
    return out.copy(src.boundingBox!).applyMatrix4(mesh.matrixWorld);
  }

  /** Bitmask of all zones a world-space AABB touches (or contains). */
  private zoneMaskForBounds(box: THREE.Box3): number {
    let mask = 0;
    const margin = 0.12;
    for (const zn of ZONES) {
      if (
        box.max.x >= zn.minX - margin &&
        box.min.x <= zn.maxX + margin &&
        box.max.z >= zn.minZ - margin &&
        box.min.z <= zn.maxZ + margin
      ) {
        mask |= 1 << zn.id;
      }
    }
    if (mask === 0) {
      mask = zoneMaskAt((box.min.x + box.max.x) * 0.5, (box.min.z + box.max.z) * 0.5);
    }
    return mask;
  }

  trackZoneObject(obj: THREE.Object3D, mask: number): void {
    obj.userData.zoneMask = mask;
    this.zoneObjects.push({ obj, mask });
    if (this.visibleZoneMask !== ZONE_ALL) obj.visible = (mask & this.visibleZoneMask) !== 0;
  }

  private applyZoneMask(mask: number): void {
    for (const entry of this.zoneObjects) {
      const vis = (entry.mask & mask) !== 0;
      if (entry.obj.visible !== vis) entry.obj.visible = vis;
    }
  }

  /**
   * Portal visibility: propagate the camera's horizontal view cone through
   * doorway openings in 2D. Each room is convex, so a doorway is visible when
   * its angular interval (in camera space) overlaps the cone the ray enters
   * with; that clipped overlap becomes the cone for the next room. Looking at
   * a solid wall collapses the visible set to the current room, and looking
   * down a corridor chain-lightens rooms through the aligned doorways.
   * Zones within 0.28 m of the camera are always admitted (doorway threshold).
   */
  updateVisibility(camera: THREE.Camera): number {
    camera.updateMatrixWorld();
    const e = camera.matrixWorld.elements;
    this.visCam.setFromMatrixPosition(camera.matrixWorld);
    const camX = this.visCam.x;
    const camZ = this.visCam.z;
    // Camera basis projected to the XZ floor plane (fallback when pitched
    // straight down/up, where the projected forward vector nearly vanishes).
    let rx = e[0];
    let rz = e[2];
    const rl = Math.hypot(rx, rz) || 1;
    rx /= rl;
    rz /= rl;
    let fx = -e[8];
    let fz = -e[10];
    const fl = Math.hypot(fx, fz);
    if (fl < 0.05) {
      fx = rz;
      fz = -rx;
    } else {
      fx /= fl;
      fz /= fl;
    }
    const m0 = camera.projectionMatrix.elements[0];
    const halfH = Math.atan2(1, Math.max(0.2, m0)) * 1.07;

    const conesByZone: Array<Array<{ lo: number; hi: number }>> = Array.from({ length: ZONES.length }, () => []);
    const queue: Array<{ zone: number; lo: number; hi: number }> = [];
    let mask = 0;
    for (const zn of ZONES) {
      if (camX >= zn.minX - 0.28 && camX <= zn.maxX + 0.28 && camZ >= zn.minZ - 0.28 && camZ <= zn.maxZ + 0.28) {
        mask |= 1 << zn.id;
        conesByZone[zn.id].push({ lo: -halfH, hi: halfH });
        queue.push({ zone: zn.id, lo: -halfH, hi: halfH });
      }
    }
    if (mask === 0) {
      const start = zoneIndexAt(camX, camZ);
      mask = 1 << start;
      conesByZone[start].push({ lo: -halfH, hi: halfH });
      queue.push({ zone: start, lo: -halfH, hi: halfH });
    }
    const contains = (list: Array<{ lo: number; hi: number }>, lo: number, hi: number): boolean => {
      for (const c of list) if (c.lo <= lo + 1e-4 && c.hi >= hi - 1e-4) return true;
      return false;
    };

    for (let qi = 0; qi < queue.length; qi++) {
      const st = queue[qi];
      for (const portal of PORTALS) {
        let other: number;
        if (portal.a === st.zone) other = portal.b;
        else if (portal.b === st.zone) other = portal.a;
        else continue;
        // Portal end points in the XZ plane.
        let ax: number;
        let az: number;
        let bx: number;
        let bz: number;
        if (portal.along === 'x') {
          ax = portal.min;
          az = portal.pos;
          bx = portal.max;
          bz = portal.pos;
        } else {
          ax = portal.pos;
          az = portal.min;
          bx = portal.pos;
          bz = portal.max;
        }
        let au = (ax - camX) * fx + (az - camZ) * fz;
        let av = (ax - camX) * rx + (az - camZ) * rz;
        let bu = (bx - camX) * fx + (bz - camZ) * fz;
        let bv = (bx - camX) * rx + (bz - camZ) * rz;
        // Clip the opening to the half-plane in front of the camera so its
        // angular interval is well defined (angles stay within ±π/2).
        const near = 0.02;
        if (au < near && bu < near) continue;
        if (au < near) {
          const t = (near - au) / (bu - au);
          au = near;
          av += (bv - av) * t;
        } else if (bu < near) {
          const t = (near - bu) / (au - bu);
          bu = near;
          bv += (av - bv) * t;
        }
        const a1 = Math.atan2(av, au);
        const a2 = Math.atan2(bv, bu);
        const lo = Math.max(Math.min(a1, a2), st.lo);
        const hi = Math.min(Math.max(a1, a2), st.hi);
        if (hi - lo < 1e-4) continue;
        if (portal.door !== undefined && this.shutDoors.has(portal.door)) continue;
        mask |= 1 << other;
        if (contains(conesByZone[other], lo, hi)) continue;
        conesByZone[other].push({ lo, hi });
        queue.push({ zone: other, lo, hi });
      }
    }

    if (mask !== this.visibleZoneMask) {
      this.visibleZoneMask = mask;
      this.applyZoneMask(mask);
    }
    return mask;
  }

  /** Small things that change with time: a car's flashing lights. */
  readonly ticks: ((t: number) => void)[] = [];

  /** Doors nobody can see through right now. */
  readonly shutDoors = new Set<number>();

  get visibleZones(): number {
    return this.visibleZoneMask;
  }

  /**
   * Collapse static geometry into merged batches keyed by material + zone
   * visibility mask (decor) or material + surface + shadow flags + mask
   * (solids). Lamp cages merge inside each animated lamp root. Each merged
   * mesh carries userData.zoneMask so updateVisibility() can switch whole
   * rooms off while colliders and bullet queries stay intact.
   */
  private batchStaticGeometry(): void {
    this.group.updateMatrixWorld(true);
    const lampRoots = new Set<THREE.Object3D>();
    for (const lamp of this.lamps) lampRoots.add(lamp.root);
    interface Bucket {
      mat: THREE.Material;
      geos: THREE.BufferGeometry[];
      meshes: THREE.Mesh[];
      mask: number;
    }
    interface SolidBucket {
      mat: THREE.Material;
      surface: Surface;
      cast: boolean;
      receive: boolean;
      geos: THREE.BufferGeometry[];
      meshes: THREE.Mesh[];
      mask: number;
    }
    const tmp = new THREE.Matrix4();
    const cloneGeo = (mesh: THREE.Mesh, local: THREE.Matrix4): THREE.BufferGeometry | null => {
      const src = mesh.geometry;
      if (!src.getAttribute('position') || !src.getAttribute('normal') || !src.getAttribute('uv')) return null;
      const g = src.index ? src.toNonIndexed() : src.clone();
      for (const name of Object.keys(g.attributes)) {
        if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
      }
      g.applyMatrix4(local);
      return g;
    };

    // 1) Static cage geometry inside every animated lamp root.
    for (const lamp of this.lamps) {
      const inv = new THREE.Matrix4().copy(lamp.root.matrixWorld).invert();
      const localBuckets = new Map<string, Bucket>();
      lamp.root.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (!mesh.isMesh || mesh === lamp.bulb) return;
        const mat = Array.isArray(mesh.material) ? null : mesh.material;
        if (!mat || (mat as THREE.MeshBasicMaterial).isMeshBasicMaterial) return;
        tmp.multiplyMatrices(inv, mesh.matrixWorld);
        const g = cloneGeo(mesh, tmp);
        if (!g) return;
        let b = localBuckets.get(mat.uuid);
        if (!b) {
          b = { mat, geos: [], meshes: [], mask: lamp.zoneMask };
          localBuckets.set(mat.uuid, b);
        }
        b.geos.push(g);
        b.meshes.push(mesh);
      });
      for (const b of localBuckets.values()) {
        const merged = mergeGeometries(b.geos, false);
        for (const g of b.geos) g.dispose();
        if (!merged) continue;
        const mesh = new THREE.Mesh(merged, b.mat);
        mesh.castShadow = false;
        mesh.receiveShadow = true;
        lamp.root.add(mesh);
        for (const old of b.meshes) old.parent?.remove(old);
      }
    }

    // 2) Decorative meshes outside the animated roots and the solids list.
    this.group.updateMatrixWorld(true);
    const invGroup = new THREE.Matrix4().copy(this.group.matrixWorld).invert();
    const solidSet = new Set<THREE.Object3D>(this.solids);
    const decoBuckets = new Map<string, Bucket>();
    this.group.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || solidSet.has(mesh) || mesh === this.breakables.planks) return;
      let p: THREE.Object3D | null = mesh;
      while (p) {
        if (lampRoots.has(p)) return;
        p = p.parent;
      }
      const mask = this.zoneMaskForBounds(this.meshWorldBox(mesh, this.visWorldBox));
      const mat = Array.isArray(mesh.material) ? null : mesh.material;
      // Basic-material plates stay in place but are tracked for zone culling.
      if (!mat || (mat as THREE.MeshBasicMaterial).isMeshBasicMaterial) {
        this.trackZoneObject(mesh, mask);
        return;
      }
      tmp.multiplyMatrices(invGroup, mesh.matrixWorld);
      const g = cloneGeo(mesh, tmp);
      if (!g) {
        this.trackZoneObject(mesh, mask);
        return;
      }
      const key = `${mat.uuid}|${mask}`;
      let b = decoBuckets.get(key);
      if (!b) {
        b = { mat, geos: [], meshes: [], mask };
        decoBuckets.set(key, b);
      }
      b.geos.push(g);
      b.meshes.push(mesh);
    });
    for (const b of decoBuckets.values()) {
      if (b.meshes.length < 2) {
        for (const g of b.geos) g.dispose();
        const id = Breakables.ownerOf(b.meshes[0]);
        if (id !== undefined) {
          const own = (b.meshes[0].geometry = b.meshes[0].geometry.clone());
          this.breakables.claim(id, own, 0, own.getAttribute('position').count);
        }
        this.trackZoneObject(b.meshes[0], b.mask);
        continue;
      }
      const merged = mergeGeometries(b.geos, false);
      if (merged) this.claimParts(merged, b.geos, b.meshes);
      for (const g of b.geos) g.dispose();
      if (!merged) {
        for (const old of b.meshes) this.trackZoneObject(old, b.mask);
        continue;
      }
      for (const old of b.meshes) old.parent?.remove(old);
      const mesh = new THREE.Mesh(merged, b.mat);
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      this.group.add(mesh);
      this.trackZoneObject(mesh, b.mask);
    }

    // 3) Solids: merge by material + surface + shadow flags + zone mask. Each
    //    merged chunk keeps its surface tag so impact FX/audio still work, and
    //    the raycaster tests a few dozen chunks instead of hundreds of boxes.
    const oldSolids = [...this.solids];
    const solidBuckets = new Map<string, SolidBucket>();
    const keptSolids: THREE.Mesh[] = [];
    for (const mesh of oldSolids) {
      const mat = Array.isArray(mesh.material) ? null : mesh.material;
      if (!mat) {
        keptSolids.push(mesh);
        continue;
      }
      const surface = (mesh.userData.surface as Surface | undefined) ?? 'concrete';
      const mask = this.zoneMaskForBounds(this.meshWorldBox(mesh, this.visWorldBox));
      const key = `${mat.uuid}|${surface}|${mesh.castShadow ? 1 : 0}|${mesh.receiveShadow ? 1 : 0}|${mask}`;
      tmp.multiplyMatrices(invGroup, mesh.matrixWorld);
      const g = cloneGeo(mesh, tmp);
      if (!g) {
        keptSolids.push(mesh);
        continue;
      }
      let b = solidBuckets.get(key);
      if (!b) {
        b = { mat, surface, cast: mesh.castShadow, receive: mesh.receiveShadow, geos: [], meshes: [], mask };
        solidBuckets.set(key, b);
      }
      b.geos.push(g);
      b.meshes.push(mesh);
    }
    const mergedSolids: THREE.Mesh[] = [];
    for (const b of solidBuckets.values()) {
      const merged = mergeGeometries(b.geos, false);
      if (merged) this.claimParts(merged, b.geos, b.meshes);
      for (const g of b.geos) g.dispose();
      if (!merged) {
        for (const old of b.meshes) keptSolids.push(old);
        continue;
      }
      for (const old of b.meshes) old.parent?.remove(old);
      const mesh = new THREE.Mesh(merged, b.mat);
      mesh.castShadow = b.cast;
      mesh.receiveShadow = b.receive;
      mesh.userData.surface = b.surface;
      this.group.add(mesh);
      this.trackZoneObject(mesh, b.mask);
      mergedSolids.push(mesh);
    }
    this.solids.length = 0;
    for (const m of keptSolids) {
      this.solids.push(m);
      this.trackZoneObject(m, this.zoneMaskForBounds(this.meshWorldBox(m, this.visWorldBox)));
    }
    for (const m of mergedSolids) this.solids.push(m);
    for (const build of this.fixtures) build();
  }

  /** Remember which vertices of a merged mesh belong to which breakable prop. */
  private claimParts(merged: THREE.BufferGeometry, geos: THREE.BufferGeometry[], meshes: THREE.Mesh[]): void {
    let start = 0;
    geos.forEach((g, i) => {
      const count = g.getAttribute('position').count;
      const id = Breakables.ownerOf(meshes[i]);
      if (id !== undefined) this.breakables.claim(id, merged, start, count);
      start += count;
    });
  }

  // -------------------------------------------------------------------------
  // Per-frame animation and queries
  // -------------------------------------------------------------------------

  update(dt: number, elapsed: number, viewPosition?: THREE.Vector3): void {
    const t = elapsed;
    this.breakables.update(dt);
    for (const tick of this.ticks) tick(t);
    if (viewPosition) this.viewPos.copy(viewPosition);
    for (const lamp of this.lamps) {
      let f = 0.94 + 0.06 * Math.sin(t * 1.7 + lamp.seed * 5.1);
      if (lamp.mode === 1) {
        const buzz = Math.sin(t * (31 + lamp.seed * 9) + lamp.seed * 4) * Math.sin(t * (11.3 + lamp.seed * 2) + lamp.seed);
        f = 0.8 + 0.2 * buzz;
        if (this.hash(Math.floor(t * 9 + lamp.seed * 17), 3 + lamp.seed) > 0.9) f *= 0.38;
      } else if (lamp.mode === 2) {
        const slot = Math.floor(t * 13 + lamp.seed * 29);
        const n = this.hash(slot, 11 + lamp.seed * 3);
        const n2 = this.hash(slot * 7 + 3, 5 + lamp.seed);
        if (n > 0.68) {
          f = 0.06 + 0.2 * n2 * (0.6 + 0.4 * Math.sin(t * 55 + lamp.seed));
        } else {
          f = 0.88 + 0.12 * Math.sin(t * 23 + lamp.seed * 9);
        }
        if (n < 0.07) f = 1.12;
      }
      if (lamp.broken) f = 0;
      lamp.f = f;
      lamp.bulbMat.emissiveIntensity = lamp.broken ? 0 : 0.2 + 1.9 * f;
      lamp.glowMat.opacity = 0.02 + 0.09 * f;
      const gs = 0.95 + f * 0.28;
      lamp.glow.scale.set(gs, gs, 1);
      if (lamp.sway > 0) {
        lamp.root.rotation.z = Math.sin(t * 0.55 + lamp.phase) * lamp.sway;
        lamp.root.rotation.x = Math.sin(t * 0.43 + lamp.phase * 1.7) * lamp.sway * 0.6;
      }
    }

    // Reassign the lamp light pool every ~0.12 s. Lamps already in the pool
    // get a small distance bonus so crossings do not pop back and forth.
    this.poolTimer -= dt;
    if (this.poolTimer <= 0) {
      this.poolTimer = 0.08;
      // Only lamps whose zone is currently visible can own a pool light.
      const scores: Array<{ i: number; d: number }> = [];
      for (let i = 0; i < this.lamps.length; i++) {
        const lamp = this.lamps[i];
        if (lamp.broken || (lamp.zoneMask & this.visibleZoneMask) === 0) continue;
        scores.push({
          i,
          d:
            Math.hypot(lamp.root.position.x - this.viewPos.x, lamp.root.position.z - this.viewPos.z) -
            (this.poolOwner.includes(i) ? 1.6 : 0),
        });
      }
      scores.sort((a, b) => a.d - b.d);
      const wanted = scores.slice(0, Math.min(this.lampBudget, scores.length)).map((s) => s.i);
      const used = new Set<number>();
      for (let s = 0; s < this.lampPool.length; s++) {
        const owner = this.poolOwner[s];
        if (s < this.lampBudget && owner >= 0 && wanted.includes(owner) && !used.has(owner)) {
          used.add(owner);
        } else {
          this.poolOwner[s] = -1;
        }
      }
      for (let s = 0; s < this.lampBudget; s++) {
        if (this.poolOwner[s] >= 0) continue;
        const next = wanted.find((w) => !used.has(w));
        if (next === undefined) break;
        used.add(next);
        this.poolOwner[s] = next;
      }
    }
    for (let s = 0; s < this.lampPool.length; s++) {
      const light = this.lampPool[s];
      const owner = s < this.lampBudget ? this.poolOwner[s] : -1;
      if (owner < 0) {
        light.intensity = 0;
        continue;
      }
      const lamp = this.lamps[owner];
      light.position.set(lamp.root.position.x, lamp.root.position.y - 0.78, lamp.root.position.z);
      light.color.copy(lamp.color);
      light.intensity = lamp.base * lamp.f * this.lampGain;
    }
  }

  /**
   * Graphics preset hook.
   * - Pooled lamp PointLights: 6 on high, 4 on balanced, 2 in potato mode
   *   (emissive bulbs and glow sprites stay in every mode).
   * - Potato mode has no auto exposure, so a stronger hemisphere fill keeps the
   *   room readable. It also uses dimmer lamp
   *   lights and thicker fog so the reduced lighting still reads as a dark
   *   range (all shadows are disabled from main via shadowMap + castShadow).
   */
  setQuality(mode: 'high' | 'balanced' | 'potato'): void {
    const potato = mode === 'potato';
    const budget = potato ? 2 : mode === 'balanced' ? 4 : LAMP_LIGHT_POOL;
    // Uniform dark-room look in every preset: dim hemisphere fill, warm lamps
    // at reduced gain and heavier fog. Presets only change how much is drawn
    // (lamp light count, shadows, post chain, resolution), not the mood.
    this.lampGain = 0.68;
    this.fogRef.density = 0.052;
    // Potato's simple materials get no reflected light, so the fill replaces it.
    this.hemiLight.color.setHex(potato ? 0x8b99a6 : 0x2b3944);
    this.hemiLight.groundColor.setHex(potato ? 0x5a544c : 0x060708);
    this.hemiLight.intensity = potato ? 2 : 0.032;
    if (budget !== this.lampBudget) {
      this.lampBudget = budget;
      for (let s = 0; s < this.lampPool.length; s++) {
        const light = this.lampPool[s];
        if (s >= budget) {
          this.poolOwner[s] = -1;
          light.intensity = 0;
        }
        light.visible = s < budget;
      }
    }
    this.poolTimer = 0;
  }

  /** Index of the nearest resupply ammo crate in reach, or -1. */
  getNearbyAmmoCrate(x: number, z: number): number {
    let best = -1;
    let bestD = AMMO_CRATE_RADIUS;
    for (let i = 0; i < this.ammoCrates.length; i++) {
      const c = this.ammoCrates[i];
      const d = Math.hypot(c.x - x, c.z - z);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  }

  /** Is someone standing here in the light of a working lamp? */
  litAt(x: number, z: number): boolean {
    const here = zoneMaskAt(x, z);
    return this.lamps.some((l) => !l.broken && (l.zoneMask & here) !== 0 && Math.hypot(l.root.position.x - x, l.root.position.z - z) < 5);
  }

  /** Surface under the player's feet for footstep synthesis. */
  getFloorSurface(x: number, z: number): FloorSurface {
    for (const r of this.rubberRects) {
      if (x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ) return 'rubber';
    }
    return 'concrete';
  }
}
