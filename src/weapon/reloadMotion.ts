import type { GunId } from '../guns/catalog';

// How the gun itself moves through a reload, on top of its carry pose. Long guns
// turn about the butt of the stock, so they stay in the shoulder instead of
// floating out in front. Springs follow these beats and give them weight.

/** Share of the reload, then pitch (muzzle up), yaw (left), roll (radians) and x, y, z (metres). */
type Beat = readonly [u: number, pitch: number, yaw: number, roll: number, x: number, y: number, z: number];

const REST: Beat = [0, 0, 0, 0, 0, 0, 0];

/** Old magazine out, fresh one in, by `seat`. */
const MAGAZINE: readonly Beat[] = [
  REST,
  [0.1, 0.17, 0.1, -0.5, 0, 0.03, -0.01],
  // Ripped out: the gun is dragged down and springs back.
  [0.18, 0.09, 0.08, -0.36, 0, 0.012, 0],
  [0.27, 0.19, 0.12, -0.52, 0, 0.032, 0],
  [0.46, 0.15, 0.1, -0.46, 0.004, 0.026, 0],
  [0.56, 0.12, 0.1, -0.5, 0, 0.022, 0],
  // Driven home.
  [0.62, 0.23, 0.1, -0.4, 0, 0.045, -0.006],
];
/** Handle on the right: roll it up to the hand coming over the top, then haul. */
const BOLT_OVER: readonly Beat[] = [
  [0.71, 0.1, 0.12, 0.3, -0.012, 0.03, 0],
  [0.79, 0.12, 0.1, 0.34, -0.012, 0.028, 0.03],
  [0.85, 0.03, 0.05, 0.18, 0, 0.01, -0.012],
  [0.93, 0, 0, 0, 0, 0, 0],
];
/** Handle on the left front: slapped down, or pulled and let go. */
const BOLT_LEFT: readonly Beat[] = [
  [0.72, 0.13, 0, -0.3, 0, 0.026, 0],
  [0.8, 0.15, 0, -0.32, 0, 0.03, 0],
  [0.84, 0.03, 0.04, -0.2, 0, 0.006, 0],
  [0.93, 0, 0, 0, 0, 0, 0],
];
const HOME: readonly Beat[] = [
  [0.69, 0.1, 0.06, -0.26, 0, 0.02, 0],
  [0.78, 0, 0, 0, 0, 0, 0],
];
/** Muzzle dips and the open action faces up while the clip goes in from above. */
const CLIP: readonly Beat[] = [
  REST,
  [0.12, -0.02, 0.1, -0.12, -0.012, -0.004, -0.02],
  [0.17, 0.05, 0.1, -0.08, -0.012, 0.004, -0.02],
  [0.35, 0, 0.12, -0.16, -0.012, 0.004, -0.02],
  [0.53, 0.01, 0.12, -0.14, -0.012, 0.002, -0.02],
  [0.61, -0.1, 0.12, -0.12, -0.012, -0.02, -0.02],
  [0.7, 0, 0.1, -0.1, -0.01, 0, -0.01],
  [0.8, -0.04, 0.04, 0.06, 0, -0.004, 0],
  [0.92, 0, 0, 0, 0, 0, 0],
];
/** Pistol: pulled in to the chest, muzzle up, grip turned to the free hand. */
const PISTOL: readonly Beat[] = [
  REST,
  [0.13, 0.34, 0.24, -0.46, -0.03, 0.014, 0.012],
  [0.2, 0.26, 0.2, -0.36, -0.028, 0, 0.012],
  [0.42, 0.3, 0.24, -0.44, -0.03, 0.01, 0.012],
  [0.52, 0.26, 0.24, -0.46, -0.03, 0.004, 0.012],
  [0.58, 0.4, 0.22, -0.4, -0.03, 0.03, 0.01],
  [0.66, 0.18, 0.1, -0.2, -0.014, 0.008, 0.004],
];
const PISTOL_END: Beat = [0.78, 0, 0, 0, 0, 0, 0];
const PISTOL_SLIDE: readonly Beat[] = [
  [0.72, 0.12, 0.08, -0.16, -0.012, 0.004, 0.01],
  [0.78, 0, 0.02, -0.06, 0, -0.004, -0.008],
  [0.9, 0, 0, 0, 0, 0, 0],
];
/** Loading port turned to the hand; each shell nudges it. `u` is one shell. */
const SHELL: readonly Beat[] = [
  [0, 0.12, 0.1, -0.62, 0, 0.03, 0],
  [0.4, 0.1, 0.1, -0.58, 0, 0.026, 0],
  [0.76, 0.1, 0.1, -0.62, 0, 0.026, 0],
  [0.94, 0.17, 0.1, -0.64, 0, 0.042, -0.012],
  [1, 0.13, 0.1, -0.62, 0, 0.032, -0.004],
];

const FULL: Partial<Record<GunId, readonly Beat[]>> = {
  mp5: [...MAGAZINE, ...BOLT_LEFT],
  aug: [...MAGAZINE, ...BOLT_LEFT],
  g17: [...PISTOL, ...PISTOL_SLIDE],
};
const LONG_FULL = [...MAGAZINE, ...BOLT_OVER];
const LONG_PART = [...MAGAZINE, ...HOME];
const PISTOL_PART = [...PISTOL, PISTOL_END];

export function reloadBeats(gun: GunId, style: 'swap' | 'mag' | 'shell' | 'clip', empty: boolean): readonly Beat[] {
  if (style === 'shell') return SHELL;
  if (style === 'clip') return CLIP;
  if (style === 'swap') return empty ? FULL.g17! : PISTOL_PART;
  return empty ? (FULL[gun] ?? LONG_FULL) : LONG_PART;
}

/** Straight between beats: the springs that follow round the corners. */
export function sampleBeats(beats: readonly Beat[], u: number, turn: { set(x: number, y: number, z: number): unknown }, move: { set(x: number, y: number, z: number): unknown }): void {
  let i = 1;
  while (i < beats.length - 1 && beats[i][0] < u) i++;
  const [a, b] = [beats[i - 1], beats[i]];
  const k = Math.min(1, Math.max(0, (u - a[0]) / (b[0] - a[0])));
  const at = (n: 1 | 2 | 3 | 4 | 5 | 6): number => a[n] + (b[n] - a[n]) * k;
  turn.set(at(1), at(2), at(3));
  move.set(at(4), at(5), at(6));
}
