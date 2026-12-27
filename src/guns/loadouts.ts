import { cleanLoadout, GUN_ORDER, type GunId, type Loadout } from './catalog';

const KEY = 'killhouse.loadouts';

export interface SavedLoadouts {
  last: GunId;
  fitted: Record<GunId, Loadout>;
}

/** Fresh installs carry a light on every long gun: the range is dark. */
const STARTER: Record<GunId, Loadout> = {
  g17: {},
  mp5: { side: 'light', optic: 'reddot' },
  ak47: { side: 'light' },
  akt: { side: 'light', muzzle: 'suppressor' },
  aug: { side: 'light' },
  garand: { side: 'light' },
  m4s: { side: 'light' },
  r870: { side: 'light' },
};

export function loadLoadouts(): SavedLoadouts {
  const out: SavedLoadouts = { last: 'g17', fitted: structuredClone(STARTER) };
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) ?? 'null') as Partial<SavedLoadouts> | null;
    for (const id of GUN_ORDER) {
      if (raw?.fitted?.[id]) out.fitted[id] = cleanLoadout(id, raw.fitted[id]);
      if (raw?.last === id) out.last = id;
    }
  } catch {
    // Missing, blocked or damaged storage: start from the defaults.
  }
  return out;
}

export function saveLoadouts(data: SavedLoadouts, last: GunId): void {
  data.last = last;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Private windows: the loadout lasts until the tab closes.
  }
}
