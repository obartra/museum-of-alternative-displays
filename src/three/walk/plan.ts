import { halls } from '../../data/halls';
import { inHall } from '../../data/pieces';
import { LARGE, deep, plinthOf, type Plinth } from '../plinths';
export { deep };

/**
 * The plan of the museum, in metres, with nothing drawn in it: where the walls stand, where each piece
 * stands, where a visitor may walk and how to get from one place to another.
 * Seven halls stand in a row, one for each hall of the collection, with a wall and a doorway between each
 * and the next. The door is at x = 0 and the building runs towards +x. The windows are at z = -HALF, on the
 * left of someone walking in, and the blind wall is at z = +HALF. The floor is at y = FLOOR.
 */

export const FLOOR = -0.95;
/** A standing eye, measured from the floor. */
export const EYE = 1.6;
/** From one block to the next along the hall, and from one window to the next. */
export const PITCH = 4.4;
/** Half the width of the hall, and how far each row of blocks stands from its centre line. */
export const HALF = 6.3, ROW = 3.3;
/** The largest block. The others are in plinths.ts. */
export const BLOCK = LARGE.w;
/** The wall between two halls: how thick, and how wide and high the doorway in it. A doorway, so that each hall is a room of its own. */
export const WALL = 0.4, GATE = 3, GATE_H = 3.3;
/** A window: three panes between two piers. A pier stands behind every block and takes every cross wall. */
export const WINDOW = 3, PANES = 3;
/** How much room a visitor takes up. */
export const BODY = 0.42;

export interface Place {
  id: string;
  hall: number;
  /** Position in the whole collection, from 0. */
  no: number;
  x: number;
  z: number;
  /** -1 stands by the windows and faces north. +1 stands by the blind wall and faces south. Both face the aisle. */
  side: -1 | 1;
  /** What it stands on, and how much higher or lower its top is than that of the largest block, which every model is built for. */
  plinth: Plinth; rise: number;
  /** The room this piece has to itself. It has no block in the hall, only the way in. */
  room?: Chamber;
}
/**
 * A room that one piece has to itself, behind the blind wall, for what is entered and not looked at from outside. A
 * doorway leads to it from the place where the piece's block would have stood.
 */
export interface Chamber {
  id: string;
  /** The middle of the doorway along the hall, how wide it is and how high. */
  x: number; gate: number; gateHigh: number;
  /** The inside of the room, and how high it is. */
  x0: number; x1: number; z0: number; z1: number; high: number;
  /** What stands in it and cannot be walked through: from and to along the hall, from and to across it. */
  solid: [number, number, number, number][];
  /** The piece itself, which one steps up to by pointing at it. */
  core: [number, number, number, number];
}
/**
 * The rooms, each in the measures of its piece: the piece stands at 0, 0 on the floor and is open towards +z, where the
 * doorway is. `solid` is given as x, x, z, z.
 */
export interface RoomPlan { left: number; right: number; back: number; front: number; high: number; gate: number; gateHigh: number; core: [number, number, number, number]; solid: [number, number, number, number][] }
export const ROOMS: Record<string, RoomPlan> = {
  // the first CAVE stood in a hall of 30 by 20 by 13 feet. Ours is larger, so that one can walk all the way round behind
  // the screens. In this order: the three walls and the posts behind them, the projectors, the mirrors on their stands,
  // the computers and the operator's table
  cave: { left: -4.9, right: 4.9, back: -6.3, front: 4.05, high: 4.7, gate: 2.8, gateHigh: 3.2, core: [-1.68, 1.68, -2.2, 1.62], solid: [
    [-1.68, -1.5, -1.68, 1.62], [1.5, 1.68, -1.68, 1.62], [-1.68, 1.68, -2.2, -1.5],
    [-3, -1.8, -2.6, -1.45], [1.8, 3, -2.6, -1.45], [1.2, 2.65, -4.65, -3.6],
    [-4.9, -4, -0.55, 0.35], [-4.4, -3.7, 0, 0.7], [-4.2, -3.1, 0.55, 1.7], [4, 4.9, -0.55, 0.35], [3.7, 4.4, 0, 0.7], [3.1, 4.2, 0.55, 1.7],
    [-1.75, -0.4, -6.3, -4.5], [-0.4, 0.8, -6.3, -5],
    [-4.9, -4.05, 1.75, 4], [3.95, 4.9, 1.6, 3.85],
  ] },
  // a dark chamber of boards: the wall with the picture at its back, a table to draw at, and a bench
  'camera-obscura': { left: -2.1, right: 2.1, back: -2.7, front: 2.6, high: 3.1, gate: 1.3, gateHigh: 2.2, core: [-2.1, 2.1, -2.7, -2.4], solid: [[-2.1, 2.1, -2.7, -2.5], [0.8, 1.75, -1.35, -0.55], [-2.1, -1.65, -1.4, 0.6]] },
  // a small theatre: the stage with its pit in front, a way round behind the scenes, and three benches for the house
  'peppers-ghost': { left: -3.9, right: 3.9, back: -5.3, front: 5, high: 4.2, gate: 2, gateHigh: 2.6, core: [-2.5, 2.5, -4.3, 0.2], solid: [
    [-2.62, 2.62, -4.35, 0.25], [-1.72, 1.72, 1.32, 1.7], [-1.72, 1.72, 2.27, 2.65], [-1.72, 1.72, 3.22, 3.6],
  ] },
  // a hall of boards: the platform with the play, a way round it to the puppeteer's side, and two benches
  'shadow-play': { left: -3.4, right: 3.4, back: -3.2, front: 4.3, high: 3.2, gate: 1.8, gateHigh: 2.4, core: [-1.8, 1.8, -0.4, 0.15], solid: [
    [-2.08, 2.08, -1.78, 0.33], [-0.95, 0.95, 1.4, 1.7], [-0.95, 0.95, 2.3, 2.6],
  ] },
};
export interface Bay { hall: number; from: number; to: number }

/** One bay for each hall of the collection. Pieces go down it in pairs, left then right, as a visitor would look. */
export const bays: Bay[] = [];
export const places: Place[] = [];
export const rooms: Chamber[] = [];
{
  let x = 0, no = 0;
  for (const h of halls) {
    const list = inHall(h.id), cols = Math.ceil(list.length / 2);
    // the first bay has the door in it, and a column's worth of floor to arrive on
    const lead = bays.length ? 1 : 2, from = x, to = x + (cols + lead) * PITCH;
    list.forEach((p, i) => {
      const side = i % 2 ? 1 : -1;
      const at = from + (Math.floor(i / 2) + lead) * PITCH, r = ROOMS[p.id];
      if (r) {
        if (side < 0) throw new Error(`${p.id} has a room of its own and must stand by the blind wall`);
        // it is turned round, like everything on this side
        const z = HALF + WALL + r.front;
        const turned = ([a, b, c, d]: RoomPlan['core']): RoomPlan['core'] => [at - b, at - a, z - d, z - c];
        rooms.push({ id: p.id, x: at, gate: r.gate, gateHigh: r.gateHigh, x0: at - r.right, x1: at - r.left, z0: HALF + WALL, z1: z - r.back, high: r.high, core: turned(r.core), solid: r.solid.map(turned) });
        places.push({ id: p.id, hall: h.id, no: no++, x: at, z, side, plinth: LARGE, rise: 0, room: rooms[rooms.length - 1] });
      } else { const plinth = plinthOf(p.id); places.push({ id: p.id, hall: h.id, no: no++, x: at, z: side * ROW, side, plinth, rise: plinth.h - LARGE.h }); }
    });
    bays.push({ hall: h.id, from, to });
    x = to;
  }
}
export const LENGTH = bays[bays.length - 1].to;
/** Where the cross walls stand: between one bay and the next. */
export const walls: number[] = bays.slice(1).map((b) => b.from);
/** The windows of the long south wall: one between every two columns, the whole length of the hall. */
export const windows: { from: number; to: number; panes: number }[] = [];
for (let x = PITCH / 2; x < LENGTH; x += PITCH) windows.push({ from: x - WINDOW / 2, to: x + WINDOW / 2, panes: PANES });

export const placeOf = (id: string): Place | undefined => places.find((p) => p.id === id);
export const bayAt = (x: number): Bay => bays.find((b) => x < b.to) ?? bays[bays.length - 1];
export const bayOf = (hall: number): Bay => bays[hall - 1];

/** Where someone stands who has just come in at the door, and which way they face: down the hall. */
export const DOOR = { x: 1.7, z: 0, yaw: -Math.PI / 2 };
/** How far along the blind wall the name plate of a hall hangs: over the clear floor just inside its doorway, where no block stands in front of it. */
export const plateAt = (hall: number): number => (hall === 1 ? 5.4 : bayOf(hall).from + 2.2);
/**
 * Where a visitor arrives in a hall: just inside its doorway, across the floor from the wall that carries its
 * name and looking up at it a little, with the first pieces along that wall in view to the right.
 * The first hall is arrived at by the door, looking down the building through every doorway.
 */
export const arrival = (hall: number): { x: number; z: number; yaw: number; pitch?: number } => {
  if (hall === 1) return DOOR;
  const x = bayOf(hall).from + 2.0, z = -3.4;
  // facing the blind wall, the rest of the hall is on the left
  return { x, z, yaw: Math.atan2(-1.1, -(HALF - z)), pitch: 0.08 };
};
/** How far across the hall the middle of a piece is: of its block, or of what there is to be seen in its room. */
export const middleOf = (p: Place): number => (p.room ? (p.room.core[2] + p.room.core[3]) / 2 : p.z);
/** How far back one stands from a piece, where `back` is how far that is from the largest block: as near as the size of it asks for, with room for a body before it. */
export const backFrom = (p: Place, back: number): number => Math.max(deep(p.plinth) / 2 + (p.plinth.w < 0.6 ? 0.52 : 0.62), Math.min((back * p.plinth.seen) / LARGE.w, p.room ? Infinity : 2 * ROW - LARGE.w / 2 - BODY - 0.1));
/** How far one stands from a piece on the largest block, in a window of this shape: far enough for the piece to fit across it, and for the name plate under it to be in the picture. `half` is half of the height that the lens takes in, at one metre. */
export const backIn = (half: number, aspect: number): number => Math.min(4.9, Math.max(3.3, 0.4 + 1.25 / (half * aspect), 1.1 + 0.85 / Math.tan(Math.max(0.1, Math.atan(half) - 0.05))));
/** How much closer whoever stands before a small thing looks at it, and at nothing round it: as many times nearer as makes the thing and its name fill the picture. */
export function heed(p: Place, half: number, aspect: number): number {
  if (!p.plinth.fills) return 1;
  const far = Math.hypot(backFrom(p, backIn(half, aspect)), p.plinth.h + p.plinth.aim - EYE);
  return Math.min(1.7, Math.max(1, Math.min((2 * half * far) / p.plinth.fills, (2 * half * aspect * (far - p.plinth.w * 0.3)) / p.plinth.w)));
}
/** The place to stand to look at a piece, `back` metres from the middle of its block, on the aisle side. A piece with a room is looked at from inside it. */
export const standing = (p: Place, back: number): { x: number; z: number; yaw: number } => {
  let d = back;
  if (p.room) {
    // where a bench stands in the way, behind it, or else before it
    const most = p.z - p.room.z0 - 0.75, free = (q: number) => !blocked(p.x, p.z - q); d = Math.min(back, most);
    for (let i = 0; !free(d) && i < 40; i++) { const near = Math.min(back, most) - i * 0.1, far = near + i * 0.2; d = far <= most && free(far) ? far : near; }
  }
  return { x: p.x, z: p.z - p.side * d, yaw: p.side < 0 ? 0 : Math.PI };
};

/**
 * What can be seen through the doorway of a room by an eye on one side of it, on the other side: whether a round thing of
 * radius `r` at (x, z) is in that wedge.
 */
export function through(c: Chamber, ex: number, ez: number, x: number, z: number, r: number): boolean {
  const door = ez > HALF ? HALF : c.z0, d = door - ez, far = z - ez;
  if (Math.abs(d) < 0.3) return true;
  if (far / d < 1) return Math.abs(z - door) < r + 1;
  const k = far / d, a = ex + (c.x - c.gate / 2 - ex) * k, b = ex + (c.x + c.gate / 2 - ex) * k;
  return x + r > Math.min(a, b) && x - r < Math.max(a, b);
}

/** The room somebody is in, if they have left the hall. The doorway belongs to it. */
export const roomAt = (x: number, z: number): Chamber | undefined => (z > HALF ? rooms.find((r) => x > r.x0 && x < r.x1) : undefined);
/** The same for one who stands in the hall within reach of the wall, or behind it. */
function shutIn(x: number, z: number, r: number): boolean {
  const c = rooms.find((q) => x > q.x0 && x < q.x1);
  if (!c || z < 0) return true;
  // in the doorway there is a wall on either hand
  if (z < c.z0 + r) return Math.abs(x - c.x) > c.gate / 2 - r;
  if (x < c.x0 + r || x > c.x1 - r || z > c.z1 - r) return true;
  // among what stands in a room one can turn sideways
  const q = r - 0.14;
  return c.solid.some(([a, b, d, e]) => x > a - q && x < b + q && z > d - q && z < e + q);
}

/** Whether a body of radius `r` standing here would be in a wall or a block. */
export function blocked(x: number, z: number, r = BODY): boolean {
  if (x < r || x > LENGTH - r) return true;
  if (Math.abs(z) > HALF - r) return shutIn(x, z, r);
  for (const w of walls) if (Math.abs(x - w) < WALL / 2 + r && Math.abs(z) > GATE / 2 - r) return true;
  for (const p of places) if (!p.room && Math.abs(x - p.x) < p.plinth.w / 2 + r && Math.abs(z - p.z) < deep(p.plinth) / 2 + r) return true;
  return false;
}

/** One step of walking. What cannot be walked through is slid along. */
export function step(x: number, z: number, dx: number, dz: number): [number, number] {
  // short moves, so that a fast walker cannot jump a wall
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.08));
  for (let i = 0; i < n; i++) {
    const sx = dx / n, sz = dz / n;
    if (!blocked(x + sx, z + sz)) { x += sx; z += sz; }
    else if (!blocked(x + sx, z)) x += sx;
    else if (!blocked(x, z + sz)) z += sz;
  }
  return [x, z];
}

// ---------- finding a way ----------

const CELL = 0.25, NX = Math.ceil(LENGTH / CELL), NZ = Math.ceil((Math.max(HALF, ...rooms.map((r) => r.z1)) + HALF) / CELL);
/** How far a glide keeps from walls and blocks: a little more than a walker has to. */
const CLEAR = BODY + 0.02;
let shut: Uint8Array | undefined;
/** The floor as squares of a quarter of a metre, each open or shut. Worked out once. */
function grid(): Uint8Array {
  if (shut) return shut;
  shut = new Uint8Array(NX * NZ);
  // a square is open when its middle is well clear, so that a straight line from one open square to the next is clear too
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) shut[j * NX + i] = blocked((i + 0.5) * CELL, (j + 0.5) * CELL - HALF, CLEAR + CELL / 2 + 0.01) ? 1 : 0;
  return shut;
}
const cellOf = (x: number, z: number): [number, number] => [Math.min(NX - 1, Math.max(0, Math.floor(x / CELL))), Math.min(NZ - 1, Math.max(0, Math.floor((z + HALF) / CELL)))];

/** Whether the straight line between two points crosses nothing. */
export function clear(ax: number, az: number, bx: number, bz: number): boolean {
  const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 0.2));
  for (let i = 0; i <= n; i++) if (blocked(ax + ((bx - ax) * i) / n, az + ((bz - az) * i) / n, CLEAR)) return false;
  return true;
}

/** The nearest open square to a point, for a start or an end that is itself in a wall. */
function open(x: number, z: number): [number, number] {
  const g = grid(), [ci, cj] = cellOf(x, z);
  for (let r = 0; r < 24; r++) for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
    if (i < 0 || j < 0 || i >= NX || j >= NZ || Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== r) continue;
    if (!g[j * NX + i]) return [i, j];
  }
  return [ci, cj];
}

/** The nearest place to a point where a visitor can stand. */
export function free(x: number, z: number): [number, number] {
  if (!blocked(x, z, CLEAR)) return [x, z];
  const [i, j] = open(x, z);
  return [(i + 0.5) * CELL, (j + 0.5) * CELL - HALF];
}

/**
 * A way from one point to another that goes round the blocks and through the openings: the corners of it,
 * start and end included. A* over the squares, then every corner that can be cut is cut.
 */
export function route(ax: number, az: number, bx: number, bz: number): [number, number][] {
  if (clear(ax, az, bx, bz)) return [[ax, az], [bx, bz]];
  const g = grid(), [si, sj] = open(ax, az), [ti, tj] = open(bx, bz);
  const start = sj * NX + si, goal = tj * NX + ti;
  const cost = new Float32Array(NX * NZ).fill(Infinity), from = new Int32Array(NX * NZ).fill(-1);
  // a small heap of squares to look at next, cheapest first
  const heap: number[] = [], rank = new Float32Array(NX * NZ);
  const push = (n: number) => { let i = heap.push(n) - 1; while (i > 0) { const p = (i - 1) >> 1; if (rank[heap[p]] <= rank[n]) break; heap[i] = heap[p]; i = p; } heap[i] = n; };
  const pop = (): number => {
    const top = heap[0], last = heap.pop()!;
    if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && rank[heap[c + 1]] < rank[heap[c]]) c++; if (rank[heap[c]] >= rank[last]) break; heap[i] = heap[c]; i = c; } heap[i] = last; }
    return top;
  };
  const guess = (n: number) => { const dx = Math.abs((n % NX) - ti), dz = Math.abs(Math.floor(n / NX) - tj); return Math.max(dx, dz) + 0.4142 * Math.min(dx, dz); };
  cost[start] = 0; rank[start] = guess(start); push(start);
  while (heap.length) {
    const n = pop();
    if (n === goal) break;
    const i = n % NX, j = Math.floor(n / NX);
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue;
      const a = i + di, b = j + dj;
      if (a < 0 || b < 0 || a >= NX || b >= NZ || g[b * NX + a]) continue;
      // no squeezing between two corners
      if (di && dj && (g[j * NX + a] || g[b * NX + i])) continue;
      const m = b * NX + a, c = cost[n] + (di && dj ? 1.4142 : 1);
      if (Math.fround(c) < cost[m]) { cost[m] = c; from[m] = n; rank[m] = c + guess(m); push(m); }
    }
  }
  // there is no way: stay
  if (from[goal] < 0 && goal !== start) return [[ax, az], [ax, az]];
  const cells: [number, number][] = [[bx, bz]];
  for (let n = goal; n >= 0; n = from[n]) cells.push([((n % NX) + 0.5) * CELL, (Math.floor(n / NX) + 0.5) * CELL - HALF]);
  cells.push([ax, az]);
  cells.reverse();
  // pull the string tight: from each corner, go straight to the furthest one in sight
  const out: [number, number][] = [cells[0]];
  const sees = (i: number, j: number) => clear(cells[i][0], cells[i][1], cells[j][0], cells[j][1]);
  for (let i = 0; i < cells.length - 1;) {
    let near = i + 1, far = cells.length - 1;
    if (sees(i, far)) near = far;
    else while (far - near > 1) { const mid = (near + far) >> 1; if (sees(i, mid)) near = mid; else far = mid; }
    out.push(cells[near]);
    i = near;
  }
  return out;
}
