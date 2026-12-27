// Gun and attachment data plus the maths that folds a loadout into stats.
// No three.js here, so the menu, the weapon system and the viewer share it.

export type GunId = 'g17' | 'kh4' | 'vx9' | 'br12' | 'lr7';
export type Slot = 'optic' | 'muzzle' | 'magazine' | 'underbarrel' | 'side' | 'stock' | 'finish';
export const SLOTS: readonly Slot[] = ['optic', 'muzzle', 'magazine', 'underbarrel', 'side', 'stock', 'finish'];
export const SLOT_LABEL: Record<Slot, string> = {
  optic: 'Optic', muzzle: 'Muzzle', magazine: 'Magazine', underbarrel: 'Underbarrel', side: 'Side rail', stock: 'Stock', finish: 'Finish',
};

export interface GunStats {
  magSize: number;
  reserve: number;
  rpm: number;
  /** Recoil kick, 1 = stock pistol. */
  recoil: number;
  /** Bullet spread, 1 = stock pistol. */
  spread: number;
  /** Aim-in time, 1 = stock pistol, higher is slower. */
  aimTime: number;
  /** Walk speed, 1 = stock pistol. */
  mobility: number;
  /** Shot volume, 1 = unsuppressed. */
  loudness: number;
  /** Muzzle flash size, 0 = hidden. */
  flash: number;
  /** Reload seconds; for shell loading, seconds per shell. */
  reload: number;
  /** Sight magnification. */
  zoom: number;
}

export interface GunDef {
  id: GunId;
  name: string;
  kind: string;
  auto: boolean;
  pellets: number;
  reloadStyle: 'swap' | 'mag' | 'shell';
  /** Shot pitch multiplier for the sound synth: lower is a bigger gun. */
  pitch: number;
  stats: GunStats;
  slots: Partial<Record<Slot, readonly string[]>>;
}

export interface Attachment {
  id: string;
  name: string;
  note: string;
  mult?: Partial<GunStats>;
  add?: Partial<GunStats>;
  zoom?: number;
}

const OPTICS = ['reddot', 'holo', 'scope2', 'scope4'] as const;
const FINISHES = ['tan', 'olive', 'grey'] as const;

export const GUNS: Record<GunId, GunDef> = {
  g17: {
    id: 'g17', name: 'G17', kind: 'Pistol', auto: false, pellets: 1, reloadStyle: 'swap', pitch: 1,
    stats: { magSize: 17, reserve: 68, rpm: 535, recoil: 1, spread: 1, aimTime: 1, mobility: 1, loudness: 1, flash: 1, reload: 1.6, zoom: 1 },
    slots: { optic: ['reddot'], muzzle: ['comp', 'suppressor'], magazine: ['extmag'] },
  },
  vx9: {
    id: 'vx9', name: 'VX-9', kind: 'Submachine gun', auto: true, pellets: 1, reloadStyle: 'mag', pitch: 1.06,
    stats: { magSize: 30, reserve: 120, rpm: 860, recoil: 0.42, spread: 1.15, aimTime: 1.05, mobility: 0.97, loudness: 0.95, flash: 0.9, reload: 1.9, zoom: 1 },
    slots: { optic: OPTICS.slice(0, 3), muzzle: ['comp', 'suppressor'], magazine: ['extmag', 'drum'], underbarrel: ['vgrip', 'agrip'], side: ['light', 'combo'], stock: ['nostock'], finish: FINISHES },
  },
  kh4: {
    id: 'kh4', name: 'KH-4', kind: 'Carbine', auto: true, pellets: 1, reloadStyle: 'mag', pitch: 0.86,
    stats: { magSize: 30, reserve: 150, rpm: 720, recoil: 0.66, spread: 0.7, aimTime: 1.25, mobility: 0.92, loudness: 1.2, flash: 1.25, reload: 2.2, zoom: 1 },
    slots: { optic: OPTICS, muzzle: ['comp', 'suppressor'], magazine: ['extmag', 'drum'], underbarrel: ['vgrip', 'agrip', 'bipod'], side: ['light', 'combo'], stock: ['heavystock', 'nostock'], finish: FINISHES },
  },
  br12: {
    id: 'br12', name: 'BR-12', kind: 'Pump shotgun', auto: false, pellets: 8, reloadStyle: 'shell', pitch: 0.7,
    stats: { magSize: 6, reserve: 36, rpm: 75, recoil: 1.9, spread: 17, aimTime: 1.25, mobility: 0.92, loudness: 1.35, flash: 1.6, reload: 0.52, zoom: 1 },
    slots: { optic: ['reddot', 'holo'], muzzle: ['choke', 'suppressor'], magazine: ['tube'], side: ['light', 'combo'], stock: ['nostock'], finish: FINISHES },
  },
  lr7: {
    id: 'lr7', name: 'LR-7', kind: 'Marksman rifle', auto: false, pellets: 1, reloadStyle: 'mag', pitch: 0.74,
    stats: { magSize: 10, reserve: 60, rpm: 260, recoil: 1.65, spread: 0.32, aimTime: 1.55, mobility: 0.85, loudness: 1.4, flash: 1.5, reload: 2.5, zoom: 1 },
    slots: { optic: ['reddot', 'scope2', 'scope4', 'scope8'], muzzle: ['comp', 'suppressor'], magazine: ['extmag'], underbarrel: ['vgrip', 'bipod'], side: ['light', 'combo'], stock: ['heavystock'], finish: FINISHES },
  },
};
export const GUN_ORDER: readonly GunId[] = ['g17', 'vx9', 'kh4', 'br12', 'lr7'];

const LIST: readonly Attachment[] = [
  { id: 'reddot', name: 'Micro dot', note: 'Open window, fastest to aim', mult: { aimTime: 0.92 } },
  { id: 'holo', name: 'Holo sight', note: 'Big window with ring reticle', mult: { aimTime: 0.96, recoil: 0.97 } },
  { id: 'scope2', name: '2x scope', note: 'Mid range glass', zoom: 2, mult: { aimTime: 1.1 } },
  { id: 'scope4', name: '4x scope', note: 'Long range, slower to aim', zoom: 4, mult: { aimTime: 1.28, mobility: 0.98 } },
  { id: 'scope8', name: '8x scope', note: 'Longest range, very narrow view', zoom: 8, mult: { aimTime: 1.45, mobility: 0.96 } },
  { id: 'comp', name: 'Compensator', note: 'Less climb, louder, more flash', mult: { recoil: 0.76, loudness: 1.12, flash: 1.25 } },
  { id: 'suppressor', name: 'Suppressor', note: 'Quiet, hides the flash', mult: { loudness: 0.3, flash: 0.08, recoil: 0.92, aimTime: 1.08 } },
  { id: 'choke', name: 'Tight choke', note: 'Pellets stay together longer', mult: { spread: 0.6 } },
  { id: 'extmag', name: 'Extended mag', note: 'Half again the rounds', mult: { magSize: 1.5, reload: 1.1, mobility: 0.99 } },
  { id: 'drum', name: 'Drum mag', note: 'Double rounds, heavy, slow reload', mult: { magSize: 2, reload: 1.4, mobility: 0.93, aimTime: 1.12 } },
  { id: 'tube', name: 'Tube extension', note: 'Three more shells', add: { magSize: 3 }, mult: { mobility: 0.98 } },
  { id: 'vgrip', name: 'Vertical grip', note: 'Best recoil control', mult: { recoil: 0.82, aimTime: 1.05 } },
  { id: 'agrip', name: 'Angled grip', note: 'Faster aim, some control', mult: { recoil: 0.92, aimTime: 0.9 } },
  { id: 'bipod', name: 'Folded bipod', note: 'Front weight steadies the gun', mult: { recoil: 0.72, aimTime: 1.15, mobility: 0.95 } },
  { id: 'light', name: 'Weapon light', note: 'F to toggle' },
  { id: 'combo', name: 'Light + laser', note: 'F toggles both, tighter hip fire', mult: { spread: 0.9 } },
  { id: 'heavystock', name: 'Heavy stock', note: 'Soaks up recoil', mult: { recoil: 0.8, mobility: 0.96, aimTime: 1.06 } },
  { id: 'nostock', name: 'No stock', note: 'Fast and light, kicks hard', mult: { recoil: 1.4, spread: 1.2, mobility: 1.05, aimTime: 0.85 } },
  { id: 'tan', name: 'Desert tan', note: 'Looks only' },
  { id: 'olive', name: 'Olive', note: 'Looks only' },
  { id: 'grey', name: 'Wolf grey', note: 'Looks only' },
];
export const ATTACHMENTS: Readonly<Record<string, Attachment>> = Object.fromEntries(LIST.map((a) => [a.id, a]));

/** Fitted attachment id per slot. */
export type Loadout = Partial<Record<Slot, string>>;

/** Drop anything the gun cannot take (old saves, hand-typed URLs). */
export function cleanLoadout(gun: GunId, raw: unknown): Loadout {
  const out: Loadout = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const slot of SLOTS) {
    const id = (raw as Record<string, unknown>)[slot];
    if (typeof id === 'string' && GUNS[gun].slots[slot]?.includes(id)) out[slot] = id;
  }
  return out;
}

export function resolveStats(gun: GunId, loadout: Loadout): GunStats {
  const out: GunStats = { ...GUNS[gun].stats };
  for (const slot of SLOTS) {
    const a = ATTACHMENTS[loadout[slot] ?? ''];
    if (!a) continue;
    for (const [k, v] of Object.entries(a.add ?? {})) out[k as keyof GunStats] += v;
    for (const [k, v] of Object.entries(a.mult ?? {})) out[k as keyof GunStats] *= v;
    if (a.zoom) out.zoom = a.zoom;
  }
  out.magSize = Math.round(out.magSize);
  return out;
}
