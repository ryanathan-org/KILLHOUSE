import { GUN_ORDER, type GunId } from '../guns/catalog';

// Multiplayer career: experience, ranks, gun unlocks and match history, kept
// in this browser. shortcut: anyone can edit their own save; needs accounts to be tamper-proof.

const KEY = 'killhouse.career';
const HISTORY = 20;
export const MAX_LEVEL = 30;
/** Total experience for a level; each one costs 125 more than the last, starting at 300. */
const levelXp = (level: number): number => 300 * (level - 1) + 62.5 * (level - 1) * (level - 2);

const TITLES = ['Recruit', 'Officer', 'Senior Officer', 'Corporal', 'Sergeant', 'Staff Sergeant', 'Lieutenant', 'Captain', 'Commander', 'Deputy Chief', 'Chief', 'Inspector', 'Chief Inspector', 'Marshal', 'Chief Marshal', 'Director'];

/** Level at which each gun may be taken into a match. Training and single player have them all. */
export const UNLOCK_LEVEL: Record<GunId, number> = { g17: 1, mp5: 1, r870: 2, ak47: 3, m4s: 4, aug: 5, garand: 6, akt: 7 };

export const XP = { kill: 100, headshot: 50, streak: 50, finished: 150, win: 300 } as const;

export interface MatchRecord {
  date: string;
  place: number;
  players: number;
  kills: number;
  deaths: number;
  xp: number;
}

export interface Career {
  xp: number;
  matches: number;
  wins: number;
  kills: number;
  deaths: number;
  headshots: number;
  /** Campaign missions done, with the best time in seconds. */
  missions: Record<string, number>;
  /** Best rating of each mission done, 1 to 3. */
  ratings: Record<string, number>;
  /** Newest first. */
  history: MatchRecord[];
}

export interface Rank {
  level: number;
  title: string;
  /** Experience inside this level, and what the level takes (0 at the top). */
  into: number;
  needed: number;
}

export function rankFor(xp: number): Rank {
  let level = 1;
  while (level < MAX_LEVEL && xp >= levelXp(level + 1)) level++;
  const title = level === MAX_LEVEL ? TITLES[15] : TITLES[Math.ceil((level - 1) / 2)];
  return { level, title, into: xp - levelXp(level), needed: level < MAX_LEVEL ? levelXp(level + 1) - levelXp(level) : 0 };
}

export const isUnlocked = (c: Career, gun: GunId): boolean => rankFor(c.xp).level >= UNLOCK_LEVEL[gun];

const count = (v: unknown): number => (typeof v === 'number' && v > 0 && Number.isFinite(v) ? Math.floor(v) : 0);

const counts = (v: unknown): Record<string, number> => Object.fromEntries(Object.entries(v && typeof v === 'object' ? v : {}).filter(([, n]) => count(n) > 0).map(([id, n]) => [id, count(n)]));

/** Read a save field by field, so one damaged value never loses the rest. */
export function cleanCareer(raw: unknown): Career {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const history = (Array.isArray(r.history) ? r.history : []).filter((m): m is Record<string, unknown> => !!m && typeof m === 'object').slice(0, HISTORY);
  return {
    xp: count(r.xp), matches: count(r.matches), wins: count(r.wins), kills: count(r.kills), deaths: count(r.deaths), headshots: count(r.headshots),
    missions: counts(r.missions), ratings: counts(r.ratings),
    history: history.map((m) => ({ date: typeof m.date === 'string' ? m.date : '', place: count(m.place), players: count(m.players), kills: count(m.kills), deaths: count(m.deaths), xp: count(m.xp) })),
  };
}

export function loadCareer(): Career {
  try {
    return cleanCareer(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return cleanCareer(null);
  }
}

export function saveCareer(c: Career): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {
    // Private windows: the career lasts until the tab closes.
  }
}

export interface MatchResult {
  lines: [label: string, xp: number][];
  xp: number;
  before: Rank;
  after: Rank;
  unlocked: GunId[];
}

/** A finished campaign mission. Doing one again pays about a third. */
export function finishMission(c: Career, id: string, seconds: number, reward: number, kills: number, headshots: number, rating = 1): MatchResult {
  const again = id in c.missions;
  const better = Math.max(0, rating - (c.ratings[id] ?? 1));
  return pay(c, ([
    ['Mission complete', again ? Math.round(reward / 3) : reward],
    [`${kills} ${kills === 1 ? 'guard' : 'guards'} down`, kills * (again ? 8 : 25)],
    [`${headshots} ${headshots === 1 ? 'headshot' : 'headshots'}`, headshots * (again ? 5 : 15)],
    ['Rating bonus', better * 100],
  ] as [string, number][]).filter(([, xp]) => xp), () => {
    const time = Math.max(1, Math.round(seconds));
    c.missions[id] = again ? Math.min(c.missions[id], time) : time;
    c.ratings[id] = Math.max(c.ratings[id] ?? 0, rating);
    c.kills += kills;
    c.headshots += headshots;
  });
}

function pay(c: Career, lines: [string, number][], write: (xp: number) => void): MatchResult {
  const xp = lines.reduce((sum, l) => sum + l[1], 0);
  const before = rankFor(c.xp);
  c.xp += xp;
  write(xp);
  const after = rankFor(c.xp);
  return { lines, xp, before, after, unlocked: GUN_ORDER.filter((g) => UNLOCK_LEVEL[g] > before.level && UNLOCK_LEVEL[g] <= after.level) };
}

/** One match as it goes; `finish` writes it into the career. */
export class MatchTally {
  kills = 0;
  deaths = 0;
  private headshots = 0;
  private streak = 0;
  private streaks = 0;

  kill(head: boolean): void {
    this.kills++;
    if (head) this.headshots++;
    if (++this.streak % 3 === 0) this.streaks++;
  }

  death(): void {
    this.deaths++;
    this.streak = 0;
  }

  finish(c: Career, place: number, players: number, date: string): MatchResult {
    const lines = ([
      [`${this.kills} kills`, this.kills * XP.kill],
      [`${this.headshots} headshots`, this.headshots * XP.headshot],
      [`${this.streaks} three-kill streaks`, this.streaks * XP.streak],
      ['Match finished', XP.finished],
      // Someone who never fought does not win by default.
      ['Victory', place === 1 && this.kills ? XP.win : 0],
    ] as [string, number][]).filter(([, xp]) => xp);
    return pay(c, lines, (xp) => {
      c.matches++;
      c.kills += this.kills;
      c.deaths += this.deaths;
      c.headshots += this.headshots;
      if (place === 1 && this.kills) c.wins++;
      c.history = [{ date, place, players, kills: this.kills, deaths: this.deaths, xp }, ...c.history].slice(0, HISTORY);
    });
  }
}
