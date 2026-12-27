// Gun and attachment data plus the maths that folds a loadout into stats.
// No three.js here, so the menu, the weapon system and the viewer share it.

export type GunId = 'g17' | 'mp5' | 'ak47' | 'akt' | 'aug' | 'garand' | 'm4s' | 'r870';
export type Slot = 'optic' | 'muzzle' | 'magazine' | 'underbarrel' | 'side';
export const SLOTS: readonly Slot[] = ['optic', 'muzzle', 'magazine', 'underbarrel', 'side'];
export const SLOT_LABEL: Record<Slot, string> = {
  optic: 'Optic', muzzle: 'Muzzle', magazine: 'Magazine', underbarrel: 'Underbarrel', side: 'Side rail',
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
  reloadStyle: 'swap' | 'mag' | 'shell' | 'clip';
  /** The support hand works the action between shots. */
  pump?: boolean;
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

const LIGHTS = ['light', 'combo'] as const;


export const GUNS: Record<GunId, GunDef> = {
  g17: {
    id: 'g17', name: 'G17', kind: 'Pistol', auto: false, pellets: 1, reloadStyle: 'swap', pitch: 1,
    stats: { magSize: 17, reserve: 68, rpm: 535, recoil: 1, spread: 1, aimTime: 1, mobility: 1, loudness: 1, flash: 1, reload: 1.6, zoom: 1 },
    slots: { optic: ['reddot'], muzzle: ['comp', 'suppressor'], magazine: ['extmag'] },
  },
  mp5: {
    id: 'mp5', name: 'MP5SD', kind: 'Suppressed submachine gun', auto: true, pellets: 1, reloadStyle: 'mag', pitch: 1.06,
    stats: { magSize: 30, reserve: 120, rpm: 700, recoil: 0.4, spread: 1.1, aimTime: 1.05, mobility: 0.97, loudness: 0.3, flash: 0.08, reload: 2, zoom: 1 },
    slots: { optic: ['reddot', 'holo', 'scope2'], side: LIGHTS },
  },
  ak47: {
    id: 'ak47', name: 'AK-47', kind: 'Assault rifle', auto: true, pellets: 1, reloadStyle: 'mag', pitch: 0.79,
    stats: { magSize: 30, reserve: 120, rpm: 600, recoil: 0.95, spread: 0.88, aimTime: 1.3, mobility: 0.9, loudness: 1.28, flash: 1.4, reload: 2.4, zoom: 1 },
    slots: { muzzle: ['comp', 'suppressor'], side: LIGHTS },
  },
  akt: {
    id: 'akt', name: 'AK Tactical', kind: 'Assault rifle', auto: true, pellets: 1, reloadStyle: 'mag', pitch: 0.82,
    stats: { magSize: 30, reserve: 150, rpm: 640, recoil: 0.86, spread: 0.8, aimTime: 1.2, mobility: 0.93, loudness: 1.25, flash: 1.3, reload: 2.2, zoom: 1 },
    slots: { muzzle: ['comp', 'suppressor'], underbarrel: ['vgrip', 'agrip'], side: LIGHTS },
  },
  aug: {
    id: 'aug', name: 'AUG A1', kind: 'Bullpup rifle, 1.5x scope', auto: true, pellets: 1, reloadStyle: 'mag', pitch: 0.92,
    stats: { magSize: 30, reserve: 150, rpm: 700, recoil: 0.56, spread: 0.72, aimTime: 1.2, mobility: 0.95, loudness: 1.15, flash: 1.1, reload: 2.6, zoom: 1.5 },
    slots: { muzzle: ['suppressor'], side: LIGHTS },
  },
  garand: {
    id: 'garand', name: 'M1 Garand', kind: 'Battle rifle', auto: false, pellets: 1, reloadStyle: 'clip', pitch: 0.72,
    stats: { magSize: 8, reserve: 56, rpm: 280, recoil: 1.6, spread: 0.35, aimTime: 1.4, mobility: 0.87, loudness: 1.4, flash: 1.5, reload: 2.1, zoom: 1 },
    slots: { side: LIGHTS },
  },
  m4s: {
    id: 'm4s', name: 'M4 Super 90', kind: 'Semi-auto shotgun', auto: false, pellets: 8, reloadStyle: 'shell', pitch: 0.72,
    stats: { magSize: 7, reserve: 35, rpm: 190, recoil: 1.75, spread: 18, aimTime: 1.25, mobility: 0.91, loudness: 1.35, flash: 1.6, reload: 0.55, zoom: 1 },
    slots: { optic: ['reddot', 'holo'], side: LIGHTS },
  },
  r870: {
    id: 'r870', name: 'Model 870', kind: 'Pump shotgun', auto: false, pellets: 8, reloadStyle: 'shell', pump: true, pitch: 0.7,
    stats: { magSize: 7, reserve: 42, rpm: 80, recoil: 1.9, spread: 15, aimTime: 1.2, mobility: 0.93, loudness: 1.35, flash: 1.6, reload: 0.5, zoom: 1 },
    slots: { side: LIGHTS },
  },
};
export const GUN_ORDER: readonly GunId[] = ['g17', 'mp5', 'ak47', 'akt', 'aug', 'garand', 'm4s', 'r870'];

const LIST: readonly Attachment[] = [
  { id: 'reddot', name: 'Micro dot', note: 'Open window, fastest to aim', mult: { aimTime: 0.92 } },
  { id: 'holo', name: 'Holo sight', note: 'Big window with ring reticle', mult: { aimTime: 0.96, recoil: 0.97 } },
  { id: 'scope2', name: '2x scope', note: 'Mid range glass', zoom: 2, mult: { aimTime: 1.1 } },
  { id: 'comp', name: 'Compensator', note: 'Less climb, louder, more flash', mult: { recoil: 0.76, loudness: 1.12, flash: 1.25 } },
  { id: 'suppressor', name: 'Suppressor', note: 'Quiet, hides the flash', mult: { loudness: 0.3, flash: 0.08, recoil: 0.92, aimTime: 1.08 } },
  { id: 'extmag', name: 'Extended mag', note: 'Half again the rounds', mult: { magSize: 1.5, reload: 1.1, mobility: 0.99 } },
  { id: 'vgrip', name: 'Vertical grip', note: 'Best recoil control', mult: { recoil: 0.82, aimTime: 1.05 } },
  { id: 'agrip', name: 'Angled grip', note: 'Faster aim, some control', mult: { recoil: 0.92, aimTime: 0.9 } },
  { id: 'light', name: 'Weapon light', note: 'F to toggle' },
  { id: 'combo', name: 'Light + laser', note: 'F toggles both, tighter hip fire', mult: { spread: 0.9 } },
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
