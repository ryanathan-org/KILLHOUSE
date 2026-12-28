import type { Box3 } from 'three';
import { EAST } from '../world/Block';
import type { Physics } from '../core/Physics';

// Where guards can walk and what they can see in the depot. Both read the same
// boxes the player collides with, so a crate that is shot away stops hiding you.

const CELL = 0.3;
const X0 = EAST - 20;
const Z0 = -24;
const W = Math.round(40 / CELL);
const D = Math.round(57 / CELL);
const RADIUS = 0.3;

export interface Spot {
  x: number;
  z: number;
}

export class Nav {
  private readonly open = new Uint8Array(W * D);
  private readonly boxes: Box3[];
  private readonly cost = new Float32Array(W * D);
  private readonly from = new Int32Array(W * D);
  private readonly stamp = new Int32Array(W * D);
  private readonly settled = new Int32Array(W * D);
  private run = 0;

  /** `soft`: doors. People open those, so they are no obstacle to walking, only to seeing. */
  constructor(private readonly physics: Physics, readonly soft = new Set<Box3>()) {
    this.boxes = physics.colliders.filter((b) => b.max.x > X0 - 1 && b.min.x < X0 + 41);
    this.lifted(() => {
      for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) {
        this.open[j * W + i] = physics.canOccupy(X0 + (i + 0.5) * CELL, Z0 + (j + 0.5) * CELL, RADIUS) ? 1 : 0;
      }
    });
  }

  /** Do something with the soft boxes out of the way. */
  private lifted(work: () => void): void {
    const was = [...this.soft].map((b) => [b, b.max.y] as const);
    for (const [b] of was) b.max.y = -10;
    work();
    for (const [b, y] of was) b.max.y = y;
  }

  /** A crate was shot away or put back: what can be walked on around it has changed. */
  refresh(x: number, z: number): void {
    this.lifted(() => {
      for (let dj = -8; dj <= 8; dj++) for (let di = -8; di <= 8; di++) {
        const c = this.index(x + di * CELL, z + dj * CELL);
        if (c < 0) continue;
        const p = this.at(c);
        this.open[c] = this.physics.canOccupy(p.x, p.z, RADIUS) ? 1 : 0;
      }
    });
  }

  private index(x: number, z: number): number {
    const i = Math.floor((x - X0) / CELL);
    const j = Math.floor((z - Z0) / CELL);
    return i < 0 || j < 0 || i >= W || j >= D ? -1 : j * W + i;
  }

  private at(c: number): Spot {
    return { x: X0 + ((c % W) + 0.5) * CELL, z: Z0 + (Math.floor(c / W) + 0.5) * CELL };
  }

  free(x: number, z: number): boolean {
    const c = this.index(x, z);
    return c >= 0 && this.open[c] === 1;
  }

  /** The walkable cell nearest a point, within about a metre and a half. */
  private near(x: number, z: number): number {
    const c = this.index(x, z);
    if (c >= 0 && this.open[c]) return c;
    let best = -1;
    let bestD = Infinity;
    for (let dj = -5; dj <= 5; dj++) for (let di = -5; di <= 5; di++) {
      const n = this.index(x + di * CELL, z + dj * CELL);
      const d = di * di + dj * dj;
      if (n >= 0 && this.open[n] && d < bestD) [best, bestD] = [n, d];
    }
    return best;
  }

  /** Nothing solid between two points. */
  sees(ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean {
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    for (const { min, max } of this.boxes) {
      let t0 = 0;
      let t1 = 1;
      if (Math.abs(dx) < 1e-9) {
        if (ax < min.x || ax > max.x) continue;
      } else {
        const a = (min.x - ax) / dx;
        const b = (max.x - ax) / dx;
        t0 = Math.max(t0, Math.min(a, b));
        t1 = Math.min(t1, Math.max(a, b));
        if (t0 > t1) continue;
      }
      if (Math.abs(dz) < 1e-9) {
        if (az < min.z || az > max.z) continue;
      } else {
        const a = (min.z - az) / dz;
        const b = (max.z - az) / dz;
        t0 = Math.max(t0, Math.min(a, b));
        t1 = Math.min(t1, Math.max(a, b));
        if (t0 > t1) continue;
      }
      if (Math.abs(dy) < 1e-9) {
        if (ay < min.y || ay > max.y) continue;
      } else {
        const a = (min.y - ay) / dy;
        const b = (max.y - ay) / dy;
        t0 = Math.max(t0, Math.min(a, b));
        t1 = Math.min(t1, Math.max(a, b));
        if (t0 > t1) continue;
      }
      return false;
    }
    return true;
  }

  /** Can someone walk straight from one point to the other? */
  straight(a: Spot, b: Spot): boolean {
    const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / (CELL * 0.4));
    for (let i = 0; i <= n; i++) if (!this.free(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n)) return false;
    return true;
  }

  /** Shortest way as corner points, or null. `avoid` makes a spot's surroundings and line of fire costly, for flanking. */
  path(from: Spot, to: Spot, avoid: Spot | null = null): Spot[] | null {
    const start = this.near(from.x, from.z);
    const goal = this.near(to.x, to.z);
    if (start < 0 || goal < 0) return null;
    const run = ++this.run;
    const { cost, stamp, open } = this;
    const gi = goal % W;
    const gj = Math.floor(goal / W);
    const guess = (c: number): number => {
      const di = Math.abs((c % W) - gi);
      const dj = Math.abs(Math.floor(c / W) - gj);
      return Math.max(di, dj) + 0.414 * Math.min(di, dj);
    };
    const heap: number[] = [];
    const rank: number[] = [];
    const push = (c: number, f: number): void => {
      let k = heap.length;
      heap.push(c);
      rank.push(f);
      while (k > 0) {
        const up = (k - 1) >> 1;
        if (rank[up] <= f) break;
        heap[k] = heap[up];
        rank[k] = rank[up];
        k = up;
      }
      heap[k] = c;
      rank[k] = f;
    };
    const pop = (): number => {
      const top = heap[0];
      const c = heap.pop()!;
      const f = rank.pop()!;
      const n = heap.length;
      if (n) {
        let k = 0;
        for (;;) {
          let kid = 2 * k + 1;
          if (kid >= n) break;
          if (kid + 1 < n && rank[kid + 1] < rank[kid]) kid++;
          if (rank[kid] >= f) break;
          heap[k] = heap[kid];
          rank[k] = rank[kid];
          k = kid;
        }
        heap[k] = c;
        rank[k] = f;
      }
      return top;
    };
    const lx = avoid ? from.x - avoid.x : 0;
    const lz = avoid ? from.z - avoid.z : 0;
    const ll = Math.hypot(lx, lz) || 1;
    const toll = (c: number): number => {
      if (!avoid) return 1;
      const i = c % W;
      const x = X0 + (i + 0.5) * CELL - avoid.x;
      const z = Z0 + ((c - i) / W + 0.5) * CELL - avoid.z;
      const along = (x * lx + z * lz) / ll;
      const off = Math.abs(x * lz - z * lx) / ll;
      return along > 0 && off < 1 + along * 0.35 ? 5 : 1;
    };
    // Cells already settled are never opened again, so each is priced once per side.
    const { settled } = this;
    stamp[start] = run;
    cost[start] = 0;
    this.from[start] = -1;
    push(start, guess(start));
    while (heap.length) {
      const c = pop();
      if (c === goal) break;
      if (settled[c] === run) continue;
      settled[c] = run;
      const i = c % W;
      const j = (c - i) / W;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if ((!di && !dj) || i + di < 0 || i + di >= W || j + dj < 0 || j + dj >= D) continue;
        const n = c + dj * W + di;
        if (!open[n] || settled[n] === run || (di && dj && (!open[c + di] || !open[c + dj * W]))) continue;
        const g = cost[c] + (di && dj ? 1.414 : 1) * toll(n);
        if (stamp[n] === run && cost[n] <= g) continue;
        stamp[n] = run;
        cost[n] = g;
        this.from[n] = c;
        push(n, g + guess(n));
      }
    }
    if (stamp[goal] !== run) return null;
    const cells: Spot[] = [];
    for (let c = goal; c >= 0; c = this.from[c]) cells.push(this.at(c));
    cells.reverse();
    // Pull the string tight.
    const out: Spot[] = [];
    let here = 0;
    while (here < cells.length - 1) {
      let next = here + 1;
      for (let k = Math.min(cells.length - 1, here + 40); k > next; k--) {
        if (this.straight(cells[here], cells[k])) {
          next = k;
          break;
        }
      }
      out.push(cells[next]);
      here = next;
    }
    return out;
  }

  /** A random walkable point round another one. */
  around(p: Spot, min: number, max: number): Spot | null {
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = min + Math.random() * (max - min);
      const s = { x: p.x + Math.cos(a) * r, z: p.z + Math.sin(a) * r };
      if (this.free(s.x, s.z)) return s;
    }
    return null;
  }
}
