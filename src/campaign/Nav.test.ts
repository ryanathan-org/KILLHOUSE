import assert from 'node:assert/strict';
import { Box3, Vector3 } from 'three';
import type { Physics } from '../core/Physics';
import { Nav } from './Nav';

// The depot lies 120 m east. One wall across it, with a doorway at x 129..131.
const walls = [new Box3(new Vector3(99, 0, -0.1), new Vector3(129, 3, 0.1)), new Box3(new Vector3(131, 0, -0.1), new Vector3(141, 3, 0.1))];
const canOccupy = (x: number, z: number, r: number): boolean => x > 100 + r && x < 140 - r && z > -24 + r && z < 33 - r &&
  !walls.some((w) => x > w.min.x - r && x < w.max.x + r && z > w.min.z - r && z < w.max.z + r);
const nav = new Nav({ colliders: walls, canOccupy } as unknown as Physics);

const a = { x: 110, z: 5 };
const b = { x: 110, z: -5 };
assert(!nav.sees(a.x, 1.6, a.z, b.x, 1.6, b.z), 'a wall hides you');
assert(nav.sees(130, 1.6, 5, 130, 1.6, -5), 'a doorway does not');
assert(nav.sees(a.x, 3.5, a.z, b.x, 3.5, b.z), 'over the top is clear');
const way = nav.path(a, b)!;
assert(way && Math.hypot(way.at(-1)!.x - b.x, way.at(-1)!.z - b.z) < 0.4, 'the way ends there');
let from = a;
for (const p of way) {
  assert(nav.straight(from, p) || from === a, 'every leg can be walked');
  if (from.z > 0 !== p.z > 0) {
    const x = from.x + ((p.x - from.x) * from.z) / (from.z - p.z);
    assert(x > 129 && x < 131, 'through the door');
  }
  from = p;
}
walls[1].max.x = walls[1].min.x = 0;
nav.refresh(135, 0);
assert(nav.free(135, 0), 'a wall that is gone can be walked through');
walls[0].max.x = 141;
assert.equal(new Nav({ colliders: walls, canOccupy } as unknown as Physics).path(a, b), null, 'no door, no way');
console.log('navigation: all passed');
