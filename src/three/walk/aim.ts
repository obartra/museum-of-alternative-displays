import { THREE } from '../kit';
import { TALL, TOP } from '../room';
import * as plan from './plan';

/** Where a ray first meets a box, as a distance along it, or Infinity. */
function hitBox(o: THREE.Vector3, d: THREE.Vector3, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): number {
  let near = 0, far = Infinity;
  for (const [p, v, a, b] of [[o.x, d.x, x0, x1], [o.y, d.y, y0, y1], [o.z, d.z, z0, z1]]) {
    if (Math.abs(v) < 1e-9) { if (p < a || p > b) return Infinity; continue; }
    const t0 = (a - p) / v, t1 = (b - p) / v;
    near = Math.max(near, Math.min(t0, t1)); far = Math.min(far, Math.max(t0, t1));
    if (near > far) return Infinity;
  }
  return near;
}

/** What a ray from the visitor's eye, or from a hand, lands on: a piece, a place on the floor to walk to, or nothing of use. */
export function landing(o: THREE.Vector3, d: THREE.Vector3): { piece?: plan.Place; floor?: [number, number] } {
  const top = plan.FLOOR + TALL;
  let wall = Infinity;
  for (const x of plan.walls) {
    for (const s of [-1, 1]) wall = Math.min(wall, hitBox(o, d, x - plan.WALL / 2, x + plan.WALL / 2, plan.FLOOR, top, s > 0 ? plan.GATE / 2 : -plan.HALF, s > 0 ? plan.HALF : -plan.GATE / 2));
    wall = Math.min(wall, hitBox(o, d, x - plan.WALL / 2, x + plan.WALL / 2, plan.FLOOR + plan.GATE_H, top, -plan.GATE / 2, plan.GATE / 2));
  }
  // from inside a room, what can be reached is what stands in it, and through its doorway the floor of the hall
  const inside = plan.roomAt(o.x, o.z);
  if (inside) {
    const p = plan.placeOf(inside.id)!, [x0, x1, z0, z1] = inside.solid.reduce((a, s) => [Math.min(a[0], s[0]), Math.max(a[1], s[1]), Math.min(a[2], s[2]), Math.max(a[3], s[3])], [Infinity, -Infinity, Infinity, -Infinity]);
    const among = o.x > x0 && o.x < x1 && o.z > z0 && o.z < z1;
    if (!among && hitBox(o, d, x0, x1, plan.FLOOR + 0.3, plan.FLOOR + inside.high, z0, z1) < Infinity) return { piece: p };
    if (d.y >= -1e-4) return {};
    const f = (plan.FLOOR - o.y) / d.y, x = o.x + d.x * f, z = o.z + d.z * f, k = d.z < 0 ? (plan.HALF - o.z) / d.z : Infinity;
    // the walls of the room are in the way, but not its doorway
    if (z < inside.z0 ? Math.abs(o.x + d.x * k - inside.x) > inside.gate / 2 : x < inside.x0 || x > inside.x1 || z > inside.z1) return {};
    return { floor: plan.free(x, z) };
  }
  let best: plan.Place | undefined, t = wall;
  for (const p of plan.places) {
    if (p.room) {
      const h = hitBox(o, d, p.x - p.room.gate / 2, p.x + p.room.gate / 2, plan.FLOOR, plan.FLOOR + p.room.gateHigh, plan.HALF - 0.01, plan.HALF);
      if (h < t) { t = h; best = p; }
      continue;
    }
    const h = hitBox(o, d, p.x - plan.BLOCK / 2, p.x + plan.BLOCK / 2, plan.FLOOR, TOP + 1.6, p.z - plan.BLOCK / 2, p.z + plan.BLOCK / 2);
    if (h < t) { t = h; best = p; }
  }
  if (best) return { piece: best };
  if (d.y >= -1e-4) return {};
  const f = (plan.FLOOR - o.y) / d.y, x = o.x + d.x * f, z = o.z + d.z * f;
  if (f > wall || x < 0 || x > plan.LENGTH || Math.abs(z) > plan.HALF) return {};
  return { floor: plan.free(x, z) };
}
