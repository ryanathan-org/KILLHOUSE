import type { MissionKind } from './missions';

// How a raid is judged. Every part has its share; what goes wrong takes points
// away again. Only a flawless one is an S.

export interface Fate {
  civilian: boolean;
  name?: string;
  end: 'arrested' | 'dead' | 'loose';
  /** The gun was taken away. */
  secured: boolean;
  /** The body was called in. */
  reported: boolean;
}
export interface Tally {
  kind: MissionKind;
  deadly: boolean;
  people: Fate[];
  bombs: number;
  defused: number;
  hostage: 'none' | 'safe' | 'lost';
  downs: number;
  /** What was done that should not have been, and what each cost. */
  faults: [string, number][];
}
export interface Verdict {
  grade: string;
  /** 1 worst to 7 best, kept in the career. */
  rating: number;
  percent: number;
  /** What it was for, points got, points possible. */
  lines: [string, number, number][];
}

/** From rating 1 up. */
export const GRADES = ['F', 'D', 'C', 'B', 'A', 'A+', 'S'];
const FROM = [0, 50, 62, 74, 85, 95, 100];

export function judge(t: Tally): Verdict {
  const lines: [string, number, number][] = [];
  const suspects = t.people.filter((p) => !p.civilian);
  const residents = t.people.filter((p) => p.civilian);
  const wanted = suspects.find((p) => p.name);
  const count = (list: Fate[], end: Fate['end']): number => list.filter((p) => p.end === end).length;
  const dead = t.people.filter((p) => p.end === 'dead');

  lines.push([`${count(suspects, 'arrested')} of ${suspects.length} suspects arrested, ${count(suspects, 'dead')} dead`, 35 * count(suspects, 'arrested') + (t.deadly ? 35 : 10) * count(suspects, 'dead'), 35 * suspects.length]);
  if (residents.length) lines.push([`${count(residents, 'arrested')} of ${residents.length} residents brought to safety`, 35 * count(residents, 'arrested'), 35 * residents.length]);
  if (t.kind === 'warrant' && wanted) lines.push([`${wanted.name} taken alive`, wanted.end === 'arrested' ? 80 : 0, 80]);
  if (t.bombs) lines.push([`${t.defused} of ${t.bombs} devices cut off`, 50 * t.defused, 50 * t.bombs]);
  if (t.hostage !== 'none') lines.push(['Hostage alive', t.hostage === 'safe' ? 100 : 0, 100]);
  lines.push([`${suspects.filter((p) => p.secured).length} of ${suspects.length} weapons secured`, 5 * suspects.filter((p) => p.secured).length, 5 * suspects.length]);
  if (dead.length) lines.push([`${dead.filter((p) => p.reported).length} of ${dead.length} dead called in`, 5 * dead.filter((p) => p.reported).length, 5 * dead.length]);
  lines.push([t.downs ? `Officers down: ${t.downs}` : 'No officer down', Math.max(0, 50 - 25 * t.downs), 50]);
  for (const [why, cost] of t.faults) lines.push([why, -cost, 0]);

  const got = lines.reduce((n, l) => n + l[1], 0);
  const most = lines.reduce((n, l) => n + l[2], 0);
  const percent = Math.max(0, Math.min(100, Math.floor((100 * got) / most)));
  const best = FROM.filter((f) => percent >= f).length;
  const rating = t.faults.length ? Math.min(best, 5) : best;
  return { grade: GRADES[rating - 1], rating, percent, lines };
}
