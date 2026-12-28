import type { GunId } from '../guns/catalog';

// Every mission is played in the same depot, entered and guarded differently.
// Positions are the depot's own (src/world/Compound.ts), yaw 0 looks north.

export interface GuardSpec {
  x: number;
  z: number;
  yaw: number;
  gun: GunId;
  /** Walks from here to each point and round again. */
  walk?: [number, number][];
  /** Comes in from this spot once that many objectives are done. */
  after?: number;
  /** The man the warrant is for: he fights with little heart and gives up when hurt, hit or cornered. */
  wanted?: { name: string };
}

export type Objective =
  | { kind: 'use'; text: string; item: 'log' | 'tracker' | 'safe'; verb: string; seconds: number; at: [number, number, number] }
  | { kind: 'arrest'; text: string; verb: string; seconds: number }
  | { kind: 'clear'; text: string }
  | { kind: 'leave'; text: string };

export interface Mission {
  id: string;
  name: string;
  brief: string;
  start: [number, number, number];
  /** Guards who may shoot at the same moment. */
  shooters: number;
  /** Share of a gun's full damage their bullets do. */
  damage: number;
  /** Aim error: 1 is a trained guard, more is worse. */
  error: number;
  reward: number;
  objectives: Objective[];
  guards: GuardSpec[];
  /** First-aid boxes. */
  aid: [number, number][];
}

export const MISSIONS: Mission[] = [
  {
    id: 'log',
    name: 'Night Shift',
    brief: 'Depot 17 moves guns through the harbour. Get into the records room, copy the shipping log and walk out. Six guards on shift, and they have friends nearby.',
    start: [0, 31, 0],
    shooters: 1,
    damage: 0.3,
    error: 1.6,
    reward: 300,
    objectives: [
      { kind: 'use', text: 'Copy the shipping log', item: 'log', verb: 'Copy the log', seconds: 3, at: [18.4, 0.79, -8.6] },
      { kind: 'leave', text: 'Get back to the gate' },
    ],
    guards: [
      { x: -2.5, z: 15, yaw: -1.57, gun: 'mp5', walk: [[10, 14.5], [10, 19], [-2.5, 19]] },
      { x: 1.8, z: 8, yaw: 1.2, gun: 'g17' },
      { x: -10, z: 0, yaw: -1.57, gun: 'mp5', walk: [[16, 0.2]] },
      { x: 9.8, z: -7, yaw: 3.1, gun: 'ak47' },
      { x: 14, z: -4, yaw: -2.4, gun: 'g17', walk: [[18, -5], [18, -11]] },
      { x: -11, z: -4, yaw: 0, gun: 'r870', walk: [[-1.5, -3.5], [-1.5, -11.9], [-11, -15]] },
      { x: 2, z: -20, yaw: -1.57, gun: 'ak47', after: 1 },
      { x: -14, z: 10, yaw: 0, gun: 'mp5', after: 1 },
    ],
    aid: [[-3.3, 8.6], [11, -14.6]],
  },
  {
    id: 'warrant',
    name: 'Arrest Warrant',
    brief: 'There is a warrant for Viktor Renn, the depot manager. He is in the back office tonight, in a blue sweater. Bring him to the gate alive: wound him, hit him with the gun or corner him alone, and he gives up. If he dies, the job has failed.',
    start: [0, 31, 0],
    shooters: 2,
    damage: 0.32,
    error: 1.5,
    reward: 400,
    objectives: [
      { kind: 'arrest', text: 'Arrest Viktor Renn', verb: 'Put the cuffs on', seconds: 2 },
      { kind: 'leave', text: 'Take him to the gate' },
    ],
    guards: [
      { x: 14.6, z: -20.6, yaw: 1.4, gun: 'g17', wanted: { name: 'Viktor Renn' } },
      { x: -2.5, z: 15, yaw: -1.57, gun: 'mp5', walk: [[10, 14.5], [10, 19], [-2.5, 19]] },
      { x: 1.8, z: 8, yaw: 1.2, gun: 'g17' },
      { x: 0, z: 0.3, yaw: 1.57, gun: 'ak47', walk: [[-17, 0], [17, -0.3]] },
      { x: -11, z: -4, yaw: 0, gun: 'mp5', walk: [[-1.5, -3.5]] },
      { x: 9.8, z: -10.6, yaw: 0, gun: 'r870' },
      { x: 2, z: -20, yaw: -1.57, gun: 'aug' },
      { x: 17.8, z: -10.4, yaw: 3, gun: 'g17' },
      { x: 6, z: 20, yaw: 3.1, gun: 'ak47', after: 1 },
      { x: -17, z: -18.8, yaw: -2, gun: 'mp5', after: 1 },
    ],
    aid: [[-3.3, 8.6], [11, -14.6], [7, -23]],
  },
  {
    id: 'trackers',
    name: 'Tagged Cargo',
    brief: 'A shipment leaves at dawn. Hide a tracker in the loading bay, the cold store and on the packing line before it does. They doubled the guard after the last visit.',
    start: [17.5, 24, 0],
    shooters: 2,
    damage: 0.35,
    error: 1.4,
    reward: 450,
    objectives: [
      { kind: 'use', text: 'Tag the crates in the loading bay', item: 'tracker', verb: 'Hide the tracker', seconds: 3, at: [-12.8, 1.0, 7.05] },
      { kind: 'use', text: 'Tag the crates in the cold store', item: 'tracker', verb: 'Hide the tracker', seconds: 3, at: [-12.2, 1.0, -19.5] },
      { kind: 'use', text: 'Tag the packing line', item: 'tracker', verb: 'Hide the tracker', seconds: 3, at: [9.3, 0.93, -8.4] },
      { kind: 'leave', text: 'Get back to the gate' },
    ],
    guards: [
      { x: 6, z: 20, yaw: 3.1, gun: 'ak47', walk: [[8, 14.6], [-1, 14.6]] },
      { x: -17.5, z: 21.5, yaw: -1.8, gun: 'mp5', walk: [[-3, 21.4]] },
      { x: 17, z: 9.5, yaw: 1.4, gun: 'r870' },
      { x: 2, z: 7, yaw: 1.5, gun: 'mp5' },
      { x: -7, z: 8.8, yaw: 1.6, gun: 'ak47', walk: [[-16.6, 11.2], [-16.6, 7.4]] },
      { x: 14, z: -0.4, yaw: 1.57, gun: 'aug', walk: [[-18, 0]] },
      { x: -11, z: -4.4, yaw: 0, gun: 'ak47', walk: [[-11, -15], [-1.5, -11.9], [-1.5, -3.5]] },
      { x: -17, z: -18.8, yaw: -2, gun: 'mp5' },
      { x: 6.6, z: -10.6, yaw: 1.57, gun: 'akt' },
      { x: -2, z: -18.5, yaw: 1, gun: 'ak47', after: 2 },
      { x: 15.6, z: -7.4, yaw: 1.4, gun: 'mp5', after: 2 },
      { x: 1, z: 24, yaw: 0, gun: 'akt', after: 3 },
    ],
    aid: [[7, 3], [-19.2, -4.8], [11.2, -9.2]],
  },
  {
    id: 'broker',
    name: 'The Broker',
    brief: 'The man who runs the depot keeps his books in a safe in the back office, and tonight every guard he has is here. Clear the building, open his safe, leave.',
    start: [-13, 30.5, 0],
    shooters: 2,
    damage: 0.4,
    error: 1.25,
    reward: 700,
    objectives: [
      { kind: 'clear', text: 'Clear the depot' },
      { kind: 'use', text: 'Open the safe in the back office', item: 'safe', verb: 'Open the safe', seconds: 5, at: [19.4, 1.32, -23.1] },
      { kind: 'leave', text: 'Get back to the gate' },
    ],
    guards: [
      { x: -2, z: 19, yaw: 0, gun: 'ak47', walk: [[-2, 26]] },
      { x: 9, z: 24.5, yaw: 2.6, gun: 'mp5' },
      { x: -9.5, z: 15, yaw: -1.57, gun: 'r870' },
      { x: -7.5, z: 5, yaw: 3, gun: 'aug' },
      { x: 1.5, z: 9, yaw: 2.4, gun: 'mp5' },
      { x: 12.6, z: 9.8, yaw: 2.8, gun: 'akt' },
      { x: 0, z: 0.3, yaw: 1.57, gun: 'ak47', walk: [[-17, 0], [17, -0.3]] },
      { x: -11, z: -4, yaw: -1.57, gun: 'akt', walk: [[-1.5, -3.5]] },
      { x: 1.6, z: -14.4, yaw: 2.4, gun: 'r870' },
      { x: 9.8, z: -10.6, yaw: 0, gun: 'aug' },
      { x: 17.8, z: -10.4, yaw: 3, gun: 'ak47' },
      { x: 14.6, z: -20.6, yaw: 1.4, gun: 'akt' },
    ],
    aid: [[-5, 11], [13, -5], [-1.2, -14.8], [7, -23]],
  },
  {
    id: 'blackout',
    name: 'Lights Out',
    brief: 'A quiet night job. Hide trackers on the crates in the cold store and on the packing line, copy the log in Records and slip back out. Nine guards are on shift, and two more turn up once you start working.',
    start: [-13, 30.5, 0],
    shooters: 2,
    damage: 0.4,
    error: 1.2,
    reward: 800,
    objectives: [
      { kind: 'use', text: 'Tag the crates in the cold store', item: 'tracker', verb: 'Hide the tracker', seconds: 3, at: [-12.2, 1.0, -19.5] },
      { kind: 'use', text: 'Tag the packing line', item: 'tracker', verb: 'Hide the tracker', seconds: 3, at: [9.3, 0.93, -8.4] },
      { kind: 'use', text: 'Copy the shipping log', item: 'log', verb: 'Copy the log', seconds: 3, at: [18.4, 0.79, -8.6] },
      { kind: 'leave', text: 'Get back to the gate' },
    ],
    guards: [
      { x: -9.5, z: 15, yaw: -1.57, gun: 'mp5', walk: [[-2.5, 15]] },
      { x: 6, z: 20, yaw: 3.1, gun: 'r870', walk: [[8, 14.6], [-1, 14.6]] },
      { x: -7.5, z: 5, yaw: 3, gun: 'akt' },
      { x: 1.8, z: 8, yaw: 1.2, gun: 'g17' },
      { x: 12.6, z: 9.8, yaw: 2.8, gun: 'ak47' },
      { x: 14, z: -0.4, yaw: 1.57, gun: 'aug', walk: [[-18, 0]] },
      { x: -11, z: -4.4, yaw: 0, gun: 'ak47', walk: [[-11, -15], [-1.5, -11.9], [-1.5, -3.5]] },
      { x: 9.8, z: -7, yaw: 3.1, gun: 'r870' },
      { x: 15.6, z: -7.4, yaw: 1.4, gun: 'g17' },
      { x: -17, z: -18.8, yaw: -2, gun: 'mp5', after: 2 },
      { x: 14.6, z: -20.6, yaw: 1.4, gun: 'akt', after: 3 },
    ],
    aid: [[-3.3, 8.6], [-1.2, -14.8]],
  },
  {
    id: 'crossfire',
    name: 'Shift Change',
    brief: 'The night shift hands over and the depot is packed with guards. Clear the whole building, then copy the log in Records and walk out the gate. They work in pairs and watch each other, so pick your fights.',
    start: [17.5, 24, 0],
    shooters: 3,
    damage: 0.4,
    error: 1.2,
    reward: 950,
    objectives: [
      { kind: 'clear', text: 'Clear the depot' },
      { kind: 'use', text: 'Copy the shipping log', item: 'log', verb: 'Copy the log', seconds: 3, at: [18.4, 0.79, -8.6] },
      { kind: 'leave', text: 'Get back to the gate' },
    ],
    guards: [
      { x: 1, z: 24, yaw: 0, gun: 'mp5' },
      { x: -2, z: 19, yaw: 0, gun: 'g17' },
      { x: 2, z: 7, yaw: 1.5, gun: 'r870' },
      { x: 1.5, z: 9, yaw: 2.4, gun: 'ak47' },
      { x: -7.5, z: 5, yaw: 3, gun: 'aug' },
      { x: -7, z: 8.8, yaw: 1.6, gun: 'mp5' },
      { x: 9.8, z: -7, yaw: 3.1, gun: 'akt' },
      { x: 9.8, z: -10.6, yaw: 0, gun: 'r870' },
      { x: 14, z: -4, yaw: -2.4, gun: 'ak47' },
      { x: 15.6, z: -7.4, yaw: 1.4, gun: 'aug' },
      { x: 1.6, z: -14.4, yaw: 2.4, gun: 'mp5' },
      { x: -2, z: -18.5, yaw: 1, gun: 'akt' },
    ],
    aid: [[7, 3], [-19.2, -4.8], [7, -23]],
  },
  {
    id: 'lastcall',
    name: 'Last Shipment',
    brief: 'One last shipment goes out tonight. Open the safe in the back office, tag the loading bay crates and copy the log in Records before you leave. Nine guards start on shift, and three more arrive as the job goes on.',
    start: [0, 31, 0],
    shooters: 3,
    damage: 0.45,
    error: 1.1,
    reward: 1200,
    objectives: [
      { kind: 'use', text: 'Open the safe in the back office', item: 'safe', verb: 'Open the safe', seconds: 5, at: [19.4, 1.32, -23.1] },
      { kind: 'use', text: 'Tag the crates in the loading bay', item: 'tracker', verb: 'Hide the tracker', seconds: 3, at: [-12.8, 1.0, 7.05] },
      { kind: 'use', text: 'Copy the shipping log', item: 'log', verb: 'Copy the log', seconds: 3, at: [18.4, 0.79, -8.6] },
      { kind: 'leave', text: 'Get back to the gate' },
    ],
    guards: [
      { x: 14.6, z: -20.6, yaw: 1.4, gun: 'aug' },
      { x: 14, z: -4, yaw: -2.4, gun: 'mp5', walk: [[18, -5]] },
      { x: 6.6, z: -10.6, yaw: 1.57, gun: 'akt' },
      { x: -17, z: -18.8, yaw: -2, gun: 'r870' },
      { x: -11, z: -4, yaw: 0, gun: 'ak47', walk: [[-1.5, -3.5]] },
      { x: 0, z: 0.3, yaw: 1.57, gun: 'mp5', walk: [[-17, 0], [17, -0.3]] },
      { x: -7, z: 8.8, yaw: 1.6, gun: 'aug', walk: [[-16.6, 11.2], [-16.6, 7.4]] },
      { x: 17, z: 9.5, yaw: 1.4, gun: 'g17' },
      { x: 2, z: 7, yaw: 1.5, gun: 'g17' },
      { x: 2, z: -20, yaw: -1.57, gun: 'ak47', after: 1 },
      { x: 12.6, z: 9.8, yaw: 2.8, gun: 'r870', after: 2 },
      { x: 17.8, z: -10.4, yaw: 3, gun: 'akt', after: 3 },
    ],
    aid: [[-5, 11], [11.2, -9.2], [11, -14.6]],
  },
];

/** How many missions, from the first, are open after finishing `done` of them: always two new ones to choose from. */
export const openMissions = (done: number): number => Math.min(MISSIONS.length, done + 2);
