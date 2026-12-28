import type { GunId } from '../guns/catalog';

// Rules and message format shared by the browser and the room server. No DOM,
// no three.js: the server imports this file as it is.

export const MAX_PLAYERS = 8;
/** Officers on one career mission. */
export const MAX_CREW = 4;
/** From someone using the computer to everyone deploying. */
export const COUNT_SECONDS = 5;
/** Seconds the final scoreboard stays up before everyone is back in training. */
export const BREAK_SECONDS = 10;
export const MAX_HEALTH = 100;
export const REGEN_DELAY = 6;
export const REGEN_PER_SECOND = 10;
export const RESPAWN_SECONDS = 3;
/** No damage taken this long after a respawn; firing ends it early. */
export const PROTECT_SECONDS = 1.5;
/** Client position messages and server snapshots per second. */
export const TICK_RATE = 20;
/** Remote players are drawn this far in the past. */
export const INTERP_MS = 100;
/** Furthest back in time the server rewinds targets for a shot. */
export const MAX_REWIND_MS = 400;
export const SPRINT_SPEED = 4.65;
export const PLAYER_RADIUS = 0.28;
export const EYE_HEIGHT = 1.6;
/** Someone silent this long has gone. Hidden tabs still ping about once a minute. */
export const SILENCE_MS = 150_000;
/** A dropped connection keeps its place this long, and the game tries to get it back. */
export const AWAY_MS = 40_000;
export const CODE_PATTERN = /^[A-Z]{4}$/;
export const NAME_MAX = 14;
/** The deploy computer in the training room (x, z) and how close you must be. */
export const COMPUTER: [number, number] = [-2.4, 10.4];
export const COMPUTER_RANGE = 1.7;
/** Where people stand when they arrive in the training room (x, z). */
export const TRAINING_SPAWNS: [number, number][] = [[0, 8.7], [-1.1, 8.7], [1.1, 8.7], [0, 9.6], [-1.1, 7.7], [1.1, 7.5], [0, 7.6], [1.1, 9.6]];
/** Character models a player can wear. */
export const SKINS = ['mita', 'rumi'] as const;
export type Skin = (typeof SKINS)[number];

export type Vec3 = [number, number, number];
export type HitPart = 'head' | 'torso' | 'legs';

/** Damage per bullet or pellet at any range. Fire rate and pellets are in GUNS (guns/catalog.ts). */
export const GUN_DAMAGE: Record<GunId, number> = { g17: 28, mp5: 24, ak47: 36, akt: 33, aug: 29, garand: 62, m4s: 11, r870: 14 };
export const PART_SCALE: Record<HitPart, number> = { head: 4, torso: 1, legs: 0.75 };

export interface PlayerState {
  id: number;
  name: string;
  skin: Skin;
  gun: GunId;
  /** Feet position. */
  p: Vec3;
  /** Radians, three.js convention: yaw 0 looks down -Z, pitch up is positive. */
  yaw: number;
  pitch: number;
  /** Metres the head is out to the right, round a corner. */
  lean: number;
  /** Bit flags: 1 sprinting, 2 aiming, 4 reloading, 8 weapon light on, 16 protected. */
  flags: number;
  hp: number;
  alive: boolean;
  kills: number;
  deaths: number;
  /** Round trip in milliseconds, as last measured. */
  ping: number;
}
/** The campaign's depot lies this far east of the range. */
export const EAST = 120;
/** Health after a partner helps you up, and how close they must be. */
export const REVIVE_HP = 50;
/** Hitting someone with the gun itself. */
export const MELEE_DAMAGE = 60;
export const MELEE_RANGE = 1.9;
export const MELEE_MS = 700;
export const REVIVE_RANGE = 1.7;
export const MAX_LEAN = 0.4;
export const FLAG = { sprint: 1, aim: 2, reload: 4, light: 8, protected: 16, crouch: 32, hands: 64, cuffed: 128 } as const;

/** Free for all, one against one in rounds (a kill ends the round and both start again), or the campaign together. */
export type Mode = 'free' | 'duel' | 'career';
export interface Rules {
  mode: Mode;
  /** Players can also hurt each other in the training room. */
  friendly: boolean;
  /** Career: which mission, counted from 0. */
  mission: number;
}

/** One person in the building as the host sees them: slot, x, z, yaw, pitch, lean, crouch, flags, hp, alert, glance, marks (1 gun secured, 2 called in, 4 stunned). */
export type GuardRow = number[];
/**
 * Between players on a mission. The room only passes these on: from the host
 * (who runs the guards) to everyone, from anyone else to the host.
 */
export type CrewMessage =
  | { k: 'state'; at: number; seconds: number; guards: GuardRow[]; bombs: number[][]; doors?: number[] }
  | { k: 'shot'; g: number; o: Vec3; d: Vec3[] }
  | { k: 'say'; g: number; line: string }
  | { k: 'down'; g: number; by: number; head: boolean; from: [number, number] }
  | { k: 'fail'; why?: string }
  | { k: 'hit'; g: number; part: HitPart; gun: GunId; melee?: boolean }
  /** Hands on: cuff someone, take a gun away, call in a body, cut off a device. */
  | { k: 'do'; what: 'cuff' | 'gun' | 'report' | 'bomb'; i: number }
  /** A door's new state (Doors.ts); `kick`: with a boot against it. */
  | { k: 'door'; i: number; s: number; kick?: boolean }
  | { k: 'shout'; by: number }
  | { k: 'bang'; by: number; o: Vec3; v: Vec3 }
  | { k: 'zap'; by: number; g: number }
  /** An officer calls the operation done; the host answers with how it went. */
  | { k: 'end' }
  | { k: 'over'; grade: string; rating: number; percent: number; lines: [string, number, number][] };

/** Everyone trains together until someone deploys the room from the computer. */
export type MatchPhase = 'training' | 'count' | 'play' | 'over';

/** Browser to server. */
export type ClientMessage =
  /** `rules` only count from whoever opens the room. */
  | { t: 'hello'; name: string; skin: Skin; gun: GunId; rules?: Rules; key?: string }
  /** Leaving on purpose: the place need not be kept. */
  | { t: 'bye' }
  /** Movement, TICK_RATE per second. */
  | { t: 'move'; p: Vec3; yaw: number; pitch: number; lean: number; flags: number; gun: GunId }
  /** One shot: eye position, one unit direction per pellet, and the server time the shooter was seeing. */
  | { t: 'shot'; o: Vec3; d: Vec3[]; at: number; gun: GunId }
  /** Swung the gun at whoever is right in front. */
  | { t: 'melee' }
  /** A lamp or prop this player broke. */
  | { t: 'break'; id: number }
  /** Put the props back (training only). */
  | { t: 'reset' }
  /** Used the computer: start the match, or call it off while it counts down. */
  | { t: 'deploy' }
  /** Change the room's rules, at the computer in training. */
  | { t: 'rules'; rules: Rules }
  /** Matches have no limit: someone ends them. */
  | { t: 'end' }
  | { t: 'crew'; m: CrewMessage }
  /** Career: our own health, since each player judges the guards' bullets that reach them. */
  | { t: 'vitals'; hp: number }
  | { t: 'revive'; id: number }
  /** Career, host only: this mission, from the start. */
  | { t: 'again'; mission: number }
  | { t: 'ping'; c: number; rtt: number };

/** Server to browser. */
export type ServerMessage =
  | { t: 'welcome'; id: number; now: number; phase: MatchPhase; ends: number; broken: number[]; players: PlayerState[]; rules: Rules; host: number }
  | { t: 'crew'; from: number; m: CrewMessage }
  /** Someone helped you up. */
  | { t: 'up'; hp: number; by: string }
  | { t: 'rules'; rules: Rules }
  | { t: 'full' }
  | { t: 'join'; id: number; name: string }
  | { t: 'leave'; id: number; name: string }
  /** Everyone, TICK_RATE per second. `now` is the server clock in ms. */
  | { t: 'state'; now: number; players: PlayerState[] }
  /** Someone else fired: draw the tracers and play the sound. */
  | { t: 'shot'; id: number; o: Vec3; d: Vec3[]; gun: GunId }
  /** To the shooter only. */
  | { t: 'hit'; victim: number; part: HitPart; damage: number; killed: boolean }
  /** To the victim only: where it came from. */
  | { t: 'hurt'; by: number; from: Vec3; damage: number; hp: number }
  | { t: 'kill'; by: number; victim: number; gun: GunId; head: boolean }
  /** To the player who (re)spawns: move there now. `fix`: only put back after an impossible move. */
  | { t: 'spawn'; p: Vec3; yaw: number; fix?: true }
  | { t: 'break'; id: number }
  | { t: 'reset' }
  /** `ends`: server time the phase runs out, 0 for none. Entering training or play puts the props back. */
  | { t: 'phase'; phase: MatchPhase; ends: number; winner?: number; host: number }
  /** Why nothing happened. */
  | { t: 'note'; text: string }
  | { t: 'pong'; c: number; now: number };

/** Slab test: distance along a unit ray to an axis-aligned box, or null. */
export function rayBox(o: Vec3, d: Vec3, min: Vec3, max: Vec3, far: number): number | null {
  let near = 0;
  for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < 1e-9) {
      if (o[i] < min[i] || o[i] > max[i]) return null;
      continue;
    }
    const a = (min[i] - o[i]) / d[i];
    const b = (max[i] - o[i]) / d[i];
    near = Math.max(near, Math.min(a, b));
    far = Math.min(far, Math.max(a, b));
    if (near > far) return null;
  }
  return near;
}

/** Nearest body part a unit ray hits on a player with feet at `p`, leaning `lean` metres (x, z) at the head. */
export function rayPlayer(o: Vec3, d: Vec3, p: Vec3, far: number, [lx, lz]: readonly [number, number] = [0, 0], crouch = 0): { part: HitPart; distance: number } | null {
  let best: { part: HitPart; distance: number } | null = null;
  const take = (part: HitPart, distance: number | null): void => {
    if (distance !== null && distance >= 0 && distance <= (best?.distance ?? far)) best = { part, distance };
  };
  const cx = p[0] + lx - o[0];
  const cy = p[1] + 1.6 - 0.5 * crouch - o[1];
  const cz = p[2] + lz - o[2];
  const along = cx * d[0] + cy * d[1] + cz * d[2];
  const off = cx * cx + cy * cy + cz * cz - along * along;
  if (along > 0 && off < 0.14 * 0.14) take('head', Math.max(0, along - Math.sqrt(0.14 * 0.14 - off)));
  const [tx, tz] = [p[0] + lx * 0.55, p[2] + lz * 0.55];
  const hip = 0.85 - 0.42 * crouch;
  take('torso', rayBox(o, d, [tx - 0.24, p[1] + hip, tz - 0.24], [tx + 0.24, p[1] + 1.46 - 0.5 * crouch, tz + 0.24], far));
  take('legs', rayBox(o, d, [p[0] - 0.2, p[1], p[2] - 0.2], [p[0] + 0.2, p[1] + hip, p[2] + 0.2], far));
  return best;
}
