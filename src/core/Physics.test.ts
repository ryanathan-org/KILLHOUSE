import assert from 'node:assert/strict';
import { Physics } from './Physics';

const p = new Physics();
const go = (forward: number, sprint: boolean, seconds: number): void => {
  for (let t = 0; t < seconds; t += 1 / 60) p.update(1 / 60, { forward, strafe: 0, sprint, speedScale: 1, yaw: 0 });
};
// A crate 1 m high, a wall, and a gap one can only crouch through.
p.addBox(-1, 1, 0, 1, 4, 5);
p.addBox(-5, 5, 0, 3, -6, -5);
p.addBox(9, 11, 1.4, 3, -5, 5);

p.setSpawn(0, 7);
go(1, false, 2);
assert(p.position.z > 5.2, 'a crate stops a walk');
assert(p.tryClimb(0), 'and can be climbed over');
go(0, false, 0.4);
assert(p.climbing && p.lift > 0.2, 'up on the way');
go(0, false, 1);
assert(!p.climbing && p.lift === 0 && p.position.z < 4 && p.canOccupy(p.position.x, p.position.z), 'down on the far side');
assert(!p.tryClimb(0), 'nothing to climb in the open');
p.setSpawn(0, -4.6);
assert(!p.tryClimb(0), 'a wall is too high');

p.setSpawn(4, 0);
p.toggleCrouch();
go(0, false, 0.6);
assert(p.crouch > 0.95 && !p.sliding, 'crouched');
go(1, false, 0.5);
assert(p.groundSpeed < 1.6, 'and slow');
p.toggleCrouch();
go(0, false, 0.8);
assert(p.crouch < 0.05, 'and up again');

p.setSpawn(3, 9);
go(1, true, 0.8);
const from = p.position.z;
p.toggleCrouch();
assert(p.sliding, 'a slide out of a sprint');
go(0, false, 1);
assert(!p.sliding && from - p.position.z > 2 && from - p.position.z < 4 && p.crouch > 0.9, 'ends crouched, a few metres on');

p.setSpawn(10, 7);
go(1, false, 2);
assert(p.position.z > 5, 'too low to walk under');
p.toggleCrouch();
go(1, false, 3);
assert(p.position.z < 4, 'but not to crouch under');
p.toggleCrouch();
go(0, false, 0.6);
assert(p.crouch > 0.5, 'no standing up into a ceiling');
console.log('movement: all passed');
