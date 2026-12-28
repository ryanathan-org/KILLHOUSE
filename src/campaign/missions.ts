import type { GunId } from '../guns/catalog';

// Every raid is on Harrow Court, with other people behind other doors each time.
// Rooms go by their names in src/world/Block.ts. No three.js here: the room
// server reads this file too.

/** Bodies in public/models/dummies. */
export type Look = 'guard' | 'masked' | 'casual' | 'nathan' | 'eric' | 'carla' | 'claudia' | 'sophia';

export interface PersonSpec {
  role: 'suspect' | 'civilian';
  look: Look;
  gun: GunId;
  /** One of these, picked anew each time. */
  rooms: string[];
  /** 0 gives up at the first shout, 1 never does. */
  nerve: number;
  name?: string;
  /** Wanders between a few spots until something happens. */
  walks?: boolean;
  /** Goes after the residents instead of waiting for us. */
  hunts?: boolean;
  /** Which of `people` he keeps at gunpoint. */
  holds?: number;
}

export type MissionKind = 'order' | 'warrant' | 'raid' | 'bomb' | 'hostage' | 'shooter';
export interface Mission {
  id: string;
  name: string;
  kind: MissionKind;
  brief: string;
  start: [number, number, number];
  /** Suspects who may shoot at the same moment. */
  shooters: number;
  /** Share of a gun's full damage their bullets do. */
  damage: number;
  /** Aim error: 1 is a trained man, more is worse. */
  error: number;
  reward: number;
  /** Shooting armed suspects on sight is allowed. */
  deadly: boolean;
  people: PersonSpec[];
  bombs?: number;
  /** Until the bombs go off. */
  seconds?: number;
}

const FLAT1 = ['Flat 1 living room', 'Flat 1 bedroom', 'Flat 1 kitchen', 'Flat 1 bathroom'];
const FLAT2 = ['Flat 2 kitchen', 'Flat 2 back bedroom', 'Flat 2 living room', 'Flat 2 bedroom'];
const FLAT3 = ['Flat 3 living room', 'Flat 3 bedroom', 'Flat 3 kitchen', 'Flat 3 small room'];
const FLAT4 = ['Flat 4 living room', 'Flat 4 office', 'Flat 4 bedroom', 'Flat 4 workshop'];
const SHARED = ['Laundry', 'Boiler room', 'Corridor', 'Lobby', 'Back hall'];
const FLATS = [...FLAT1, ...FLAT2, ...FLAT3, ...FLAT4];

const suspect = (look: Look, gun: GunId, rooms: string[], nerve: number, more: Partial<PersonSpec> = {}): PersonSpec => ({ role: 'suspect', look, gun, rooms, nerve, ...more });
const resident = (look: Look, rooms: string[], nerve = 0.3, more: Partial<PersonSpec> = {}): PersonSpec => ({ role: 'civilian', look, gun: 'g17', rooms, nerve, ...more });

export const MISSIONS: Mission[] = [
  {
    id: 'harrow_call',
    name: 'Shots Reported',
    kind: 'order',
    brief: 'Neighbours heard an argument and two shots at Harrow Court. Three armed people are somewhere on the ground floor, and residents are still at home. Shout before you shoot, cuff everyone, secure the guns.',
    start: [2.5, 21.5, 0],
    shooters: 1,
    damage: 0.45,
    error: 1.6,
    reward: 300,
    deadly: false,
    people: [
      suspect('casual', 'g17', FLAT1, 0.5, { walks: true }),
      suspect('nathan', 'g17', FLAT3, 0.6),
      suspect('masked', 'r870', [...FLAT2, 'Laundry'], 0.65),
      resident('carla', FLAT2),
      resident('claudia', FLAT4, 0.25, { walks: true }),
      resident('eric', [...FLAT3, 'Lobby'], 0.4),
    ],
  },
  {
    id: 'harrow_warrant',
    name: 'Arrest Warrant',
    kind: 'warrant',
    brief: 'We hold a warrant for Viktor Renn, who sells guns out of flat 4. Black waistcoat, tie, dark hair. He is worth nothing to us dead: shout him down, use the taser or a flashbang. His men will be less polite.',
    start: [2, -17.5, Math.PI],
    shooters: 2,
    damage: 0.5,
    error: 1.5,
    reward: 450,
    deadly: false,
    people: [
      suspect('eric', 'g17', FLAT4, 0.45, { name: 'Viktor Renn' }),
      suspect('guard', 'mp5', FLAT4, 0.75, { walks: true }),
      suspect('masked', 'ak47', [...FLAT3, 'Corridor'], 0.7),
      suspect('guard', 'r870', ['Back hall', 'Corridor', 'Boiler room'], 0.65, { walks: true }),
      suspect('casual', 'g17', [...FLAT2, 'Lobby'], 0.5),
      resident('sophia', FLAT4, 0.35),
      resident('carla', FLAT1),
      resident('nathan', FLAT2, 0.45),
    ],
  },
  {
    id: 'harrow_bomb',
    name: 'Dead Timer',
    kind: 'bomb',
    brief: 'A caller says two devices are hidden in Harrow Court and gave us six minutes. Find both and cut them off. Whoever planted them is still inside, and so are the people who live there.',
    start: [-17.5, 13.8, 0],
    shooters: 2,
    damage: 0.5,
    error: 1.4,
    reward: 600,
    deadly: false,
    bombs: 2,
    seconds: 360,
    people: [
      suspect('masked', 'mp5', ['Boiler room', 'Laundry'], 0.75),
      suspect('masked', 'akt', FLAT3, 0.8, { walks: true }),
      suspect('casual', 'g17', FLAT1, 0.55),
      suspect('guard', 'aug', [...FLAT4, 'Back hall'], 0.75),
      resident('claudia', FLAT1),
      resident('sophia', FLAT2, 0.3, { walks: true }),
      resident('eric', FLAT4, 0.4),
    ],
  },
  {
    id: 'harrow_hostage',
    name: 'Nobody Moves',
    kind: 'hostage',
    brief: 'A robbery went wrong and the crew ran in here. They have taken Claudia Marsh, white blouse, and keep a gun on her. Give them time to think and they will use it. Fast, quiet, and a flashbang first.',
    start: [2.5, 21.5, 0],
    shooters: 2,
    damage: 0.55,
    error: 1.3,
    reward: 750,
    deadly: true,
    people: [
      resident('claudia', [...FLAT2, ...FLAT4], 0.1, { name: 'Claudia Marsh' }),
      suspect('masked', 'g17', [], 0.7, { holds: 0 }),
      suspect('casual', 'mp5', ['Corridor', 'Lobby', 'Laundry'], 0.65, { walks: true }),
      suspect('guard', 'r870', [...FLAT2, ...FLAT3], 0.7),
      suspect('masked', 'ak47', [...FLAT4, ...FLAT1], 0.75, { walks: true }),
      suspect('nathan', 'g17', FLATS, 0.5),
      resident('carla', FLAT3),
      resident('eric', FLAT1, 0.45),
    ],
  },
  {
    id: 'harrow_raid',
    name: 'Workshop',
    kind: 'raid',
    brief: 'The workshop in flat 4 turns out more guns than some armies, and everyone in the building is paid to guard it. They have fired on us before: armed suspects may be shot on sight. Eight of them.',
    start: [2, -17.5, Math.PI],
    shooters: 3,
    damage: 0.55,
    error: 1.25,
    reward: 900,
    deadly: true,
    people: [
      suspect('guard', 'ak47', ['Flat 4 workshop'], 0.9),
      suspect('masked', 'aug', FLAT4, 0.85, { walks: true }),
      suspect('guard', 'mp5', ['Back hall', 'Corridor'], 0.8, { walks: true }),
      suspect('masked', 'r870', FLAT3, 0.85),
      suspect('casual', 'akt', FLAT2, 0.75),
      suspect('nathan', 'g17', FLAT1, 0.55),
      suspect('guard', 'ak47', ['Boiler room', 'Laundry', 'Lobby'], 0.85),
      suspect('masked', 'mp5', [...FLAT1, ...FLAT2], 0.8, { walks: true }),
      resident('sophia', [...FLAT1, ...FLAT3]),
    ],
  },
  {
    id: 'harrow_shooter',
    name: 'Every Second',
    kind: 'shooter',
    brief: 'Two men with rifles are going from flat to flat right now. No talking, no waiting: go to the sound of the shots and stop them before they reach the next door.',
    start: [-17.5, 13.8, 0],
    shooters: 2,
    damage: 0.6,
    error: 1.2,
    reward: 1100,
    deadly: true,
    people: [
      suspect('masked', 'ak47', ['Flat 4 workshop', 'Flat 4 bedroom', 'Flat 2 living room'], 0.95, { hunts: true }),
      suspect('masked', 'r870', ['Flat 3 bedroom', 'Boiler room', 'Flat 4 office'], 0.9, { hunts: true }),
      resident('carla', FLAT1),
      resident('claudia', FLAT2, 0.2),
      resident('eric', FLAT3, 0.35),
      resident('sophia', [...FLAT4, 'Laundry'], 0.2),
      resident('nathan', [...FLAT1, 'Lobby'], 0.4),
    ],
  },
];

/** Where the devices may be. */
export const BOMB_ROOMS = [...SHARED.slice(0, 2), 'Lobby', 'Back hall', ...FLATS];

/** How many missions, from the first, are open after finishing `done` of them: always two new ones to choose from. */
export const openMissions = (done: number): number => Math.min(MISSIONS.length, done + 2);
