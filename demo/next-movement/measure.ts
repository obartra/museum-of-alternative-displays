import { TOP } from '../../src/three/room';
import type { Gallery } from '../../src/three/walk/gallery';
import * as plan from '../../src/three/walk/plan';
import type { Movement } from './movement';

/** What one idea asks of the visitor, worked out from the very movement of the page, a two hundred and fortieth of a second at a time, with nothing drawn. */
export interface Sum {
  idea: number; secs: number; far: boolean; steps: number;
  /** Degrees the view turned, in all and in the one step that turned it most, and how fast at the fastest. */
  degrees: number; most: number; fastest: number; turns: number;
  /** Metres the eye travelled. In idea 4 those that the row of blocks travelled. And how fast at the fastest, in metres a second. */
  metres: number; blocks: number; quickest: number;
  /** Seconds from the press until the piece stands still: the usual step (the middle one), the longest and all together. */
  usual: number; longest: number; all: number;
  /** Seconds that the next piece is in view before the visitor arrives: the usual step and the least. */
  seen: number; least: number;
}
export interface Row { from: number; to: number; T: number; degrees: number; metres: number; blocks: number; fastest: number; quickest: number; seen: number }

const wrap = (a: number) => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI;
const middle = (list: number[]) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];

export function measure(gallery: Gallery, m: Movement, list?: [number, number][]): { sum: Sum; rows: Row[] } {
  const g = gallery as unknown as { x: number; z: number; yaw: number; camera: Gallery['camera']; back: number; advance(dt: number): boolean };
  const dt = 1 / 240, rows: Row[] = [];
  /** Whether the middle of a piece is in the picture, with no wall between it and the eye. */
  const inView = (i: number): boolean => {
    const p = plan.places[i], cam = g.camera, dx = p.x - g.x, dz = p.z - g.z;
    const ahead = -dx * Math.sin(g.yaw) - dz * Math.cos(g.yaw), right = dx * Math.cos(g.yaw) - dz * Math.sin(g.yaw), up = TOP + 0.6 - (plan.FLOOR + plan.EYE);
    if (ahead <= 0.1) return false;
    const tan = Math.tan((cam.fov * Math.PI) / 360);
    if (Math.abs(right / ahead) > tan * cam.aspect || Math.abs(up / ahead) > tan) return false;
    return plan.walls.every((w) => (w - g.x) * (w - p.x) >= 0 || Math.abs(g.z + ((w - g.x) / dx) * dz) < plan.GATE / 2);
  };
  m.dry = true;
  const steps = list ?? plan.places.slice(1).map((_, i): [number, number] => [i, i + 1]);
  for (const [from, to] of steps) {
    if (m.piece !== from) { m.go(from); for (let n = 0; m.moving && n < 9999; n++) g.advance(dt); }
    m.go(to);
    const r: Row = { from, to, T: m.planned, degrees: 0, metres: 0, blocks: 0, fastest: 0, quickest: 0, seen: 0 };
    let x = g.x, z = g.z, yaw = g.yaw, belt = m.blocks.at, veil = m.veilK, t = 0;
    for (let n = 0; m.moving && n < 9999; n++) {
      g.advance(dt); t += dt;
      const turn = (Math.abs(wrap(g.yaw - yaw)) * 180) / Math.PI, way = Math.hypot(g.x - x, g.z - z), row = Math.abs(m.blocks.at - belt) * plan.PITCH;
      // the moment at which one view takes the place of another is not a movement: what was there is still there, and fades
      const swap = m.veilK > 0 && veil === 0, done = !m.moving && m.blocks.order === 'belt';
      if (!swap) { r.degrees += turn; r.metres += way; r.fastest = Math.max(r.fastest, turn / dt); r.quickest = Math.max(r.quickest, way / dt); }
      if (!done) { r.blocks += row; r.quickest = Math.max(r.quickest, row / dt); }
      x = g.x; z = g.z; yaw = g.yaw; belt = m.blocks.at; veil = m.veilK;
      if (m.moving) r.seen = inView(to) && m.veilK < 0.5 ? r.seen + dt : 0;
    }
    rows.push(r);
  }
  m.dry = false;
  const total = (f: (r: Row) => number) => rows.reduce((a, r) => a + f(r), 0), most = (f: (r: Row) => number) => Math.max(...rows.map(f));
  return { rows, sum: {
    idea: m.idea, secs: m.secs[m.idea], far: m.far, steps: rows.length,
    degrees: total((r) => r.degrees), most: most((r) => r.degrees), fastest: most((r) => r.fastest), turns: rows.filter((r) => r.degrees > 150).length,
    metres: total((r) => r.metres), blocks: total((r) => r.blocks), quickest: most((r) => r.quickest),
    usual: middle(rows.map((r) => r.T)), longest: most((r) => r.T), all: total((r) => r.T),
    seen: middle(rows.map((r) => r.seen)), least: Math.min(...rows.map((r) => r.seen)),
  } };
}
