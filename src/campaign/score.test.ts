import assert from 'node:assert/strict';
import { MISSIONS } from './missions';
import { judge, type Fate, type Tally } from './score';

const gone = (civilian: boolean, more: Partial<Fate> = {}): Fate => ({ civilian, end: 'arrested', secured: !civilian, reported: false, ...more });
const clean: Tally = { kind: 'order', deadly: false, people: [gone(false), gone(false), gone(true)], bombs: 0, defused: 0, hostage: 'none', downs: 0, faults: [] };
const v = judge(clean);
assert.deepEqual([v.grade, v.rating, v.percent], ['S', 7, 100], 'everyone out alive and every gun secured is an S');
assert(judge({ ...clean, downs: 1 }).rating < 7, 'an officer down is not');
const shot = { ...clean, people: [gone(false, { end: 'dead' }), gone(false), gone(true)] };
assert(judge({ ...shot, deadly: true }).percent > judge(shot).percent, 'shooting costs more where talking was expected');
assert(judge({ ...shot, deadly: true }).percent < 100, 'the dead must be called in');
const bad = judge({ ...clean, faults: [['Resident shot by an officer', 75]] });
assert(bad.rating <= 5 && bad.percent < 100, 'a breach of the rules caps the grade');
assert.equal(judge({ ...clean, people: clean.people.map((p) => ({ ...p, end: 'loose', secured: false })), downs: 2 }).grade, 'F');
assert(judge({ ...clean, kind: 'bomb', bombs: 2, defused: 1 }).percent < 100, 'both devices count');
for (const m of MISSIONS) {
  assert(m.people.some((p) => p.role === 'suspect'), `${m.name} has suspects`);
  for (const p of m.people) assert(p.rooms.length || p.holds !== undefined, `${m.name}: everyone has a room`);
  for (const p of m.people) if (p.holds !== undefined) assert.equal(m.people[p.holds].role, 'civilian', `${m.name}: a hostage is a resident`);
}
console.log('score: all passed');
