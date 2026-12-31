import { deep } from '../plinths';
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
    const p = plan.placeOf(inside.id)!, [x0, x1, z0, z1] = inside.core, within = (x: number, z: number) => x > x0 && x < x1 && z > z0 && z < z1, among = within(o.x, o.z);
    if (!among && hitBox(o, d, x0, x1, plan.FLOOR + 0.2, plan.FLOOR + 3.3, z0, z1) < Infinity) return { piece: p };
    if (d.y >= -1e-4) return {};
    const f = (plan.FLOOR - o.y) / d.y, x = o.x + d.x * f, z = o.z + d.z * f, k = d.z < 0 ? (plan.HALF - o.z) / d.z : Infinity;
    // whoever stands in the piece can only point out of its open side, which is towards the hall
    if (among && !within(x, z)) { const at = d.z < 0 ? o.x + (d.x * (z0 - o.z)) / d.z : NaN; if (!(at > x0 && at < x1)) return {}; }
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
    const half = p.plinth.w / 2, far = deep(p.plinth) / 2, h = hitBox(o, d, p.x - half, p.x + half, plan.FLOOR, TOP + p.rise + 1.6 * p.plinth.card, p.z - far, p.z + far);
    if (h < t) { t = h; best = p; }
  }
  if (best) return { piece: best };
  if (d.y >= -1e-4) return {};
  const f = (plan.FLOOR - o.y) / d.y, x = o.x + d.x * f, z = o.z + d.z * f;
  if (f > wall || x < 0 || x > plan.LENGTH || Math.abs(z) > plan.HALF) return {};
  return { floor: plan.free(x, z) };
}
