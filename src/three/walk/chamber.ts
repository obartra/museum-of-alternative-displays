import { THREE } from '../kit';
import { WALL, type Chamber, type RoomPlan } from './plan';

/** The light in the room now, which whatever stands in it may change: its walls are painted in shades of it. */
export const roomGlow = new THREE.Color(1, 1, 1);

/**
 * The inside of a room that one piece has to itself: dark walls that catch a little of the light of what stands in it.
 * In the measures of the piece, which is open towards +z: there is the wall with the doorway in it. The floor is y = 0.
 * It is painted once and lit by no lamp, so it looks the same by day and by night and costs one drawing call.
 */
export function chamber(r: RoomPlan, light: THREE.ColorRepresentation = 0xffffff, door = true): THREE.Mesh {
  const pos: number[] = [], col: number[] = [], idx: number[] = [], glow = new THREE.Color(light), tone = new THREE.Color();
  const mouth = new THREE.Vector3(0, 1.4, 1.5), to = new THREE.Vector3(), at = new THREE.Vector3(), n = new THREE.Vector3();
  /** A stretch of wall from corner `a` along `u` and `v`, looking towards u x v, cut into squares so that the light can fall off across it. */
  const wall = (a: [number, number, number], u: [number, number, number], v: [number, number, number], base = 1, cloth = false) => {
    const U = new THREE.Vector3(...u), V = new THREE.Vector3(...v), nu = Math.max(1, Math.ceil(U.length() / (cloth ? 0.08 : 0.45))), nv = Math.max(1, Math.ceil(V.length() / (cloth ? 0.95 : 0.45))), first = pos.length / 3;
    n.crossVectors(U, V).normalize();
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      at.set(...a).addScaledVector(U, i / nu).addScaledVector(V, j / nv);
      // black cloth hangs in folds all round, to keep the light out
      const s = (i / nu) * U.length(), fold = cloth ? Math.sin(s * 15) + 0.5 * Math.sin(s * 23.7 + 1.3) : 0; if (cloth) at.addScaledVector(n, 0.06 + 0.03 * fold); pos.push(at.x, at.y, at.z);
      to.subVectors(at, mouth); const d = Math.max(0.8, to.length()); to.divideScalar(d);
      // the open side is the lamp: it shines forward, and hardly to the sides
      const hit = Math.max(0, -to.dot(n)) * THREE.MathUtils.smoothstep(to.z, -0.45, 0.7) / (d * d);
      // corners gather a little shadow
      const edge = Math.min(i, nu - i) * (U.length() / nu), rise = Math.min(j, nv - j) * (V.length() / nv), soft = 0.62 + 0.38 * Math.min(1, Math.min(edge, rise) / 0.6);
      tone.setRGB(0.017 * base + glow.r * hit * 0.62, 0.018 * base + glow.g * hit * 0.62, 0.022 * base + glow.b * hit * 0.62).multiplyScalar(soft * (cloth ? 0.72 + 0.34 * fold : 1)); col.push(tone.r, tone.g, tone.b);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = first + j * (nu + 1) + i; idx.push(p, p + 1, p + nu + 2, p, p + nu + 2, p + nu + 1); }
  };
  const { left: l, right: q, back: b, front: f, high: h } = r, w = q - l, d = f - b, g = r.gate / 2;
  wall([l, 0.004, f], [w, 0, 0], [0, 0, -d], 1.3);
  wall([l, h, b], [w, 0, 0], [0, 0, d], 0.7);
  wall([l, 0, b], [w, 0, 0], [0, h, 0], 1, true);
  wall([l, 0, f], [0, 0, -d], [0, h, 0], 1, true);
  wall([q, 0, b], [0, 0, d], [0, h, 0], 1, true);
  if (door) { wall([q, 0, f], [g - q, 0, 0], [0, h, 0], 1, true); wall([-g, 0, f], [l + g, 0, 0], [0, h, 0], 1, true); wall([g, r.gateHigh, f], [-2 * g, 0, 0], [0, h - r.gateHigh, 0]); }
  else wall([q, 0, f], [-w, 0, 0], [0, h, 0], 1, true);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true }));
  m.material.color = roomGlow; m.userData.noShadow = true;
  return m;
}

/** The passage through the wall of the hall: its two sides, its lintel and its threshold, dark like the room. `z` runs through the wall, from the hall at 0 to the room. */
export function passage(c: Chamber): THREE.BufferGeometry[] {
  const T = 0.07, g = c.gate / 2, out: THREE.BufferGeometry[] = [], box = (w: number, h: number, d: number, x: number, y: number, z: number) => out.push(new THREE.BoxGeometry(w, h, d).translate(x, y, z));
  const deep = WALL + 0.05, mid = deep / 2 - 0.05;
  for (const s of [-1, 1]) box(T, c.gateHigh + T, deep, s * (g + T / 2), (c.gateHigh + T) / 2, mid);
  box(c.gate, T, deep, 0, c.gateHigh + T / 2, mid);
  box(c.gate, 0.012, WALL + 0.02, 0, 0.002, WALL / 2);
  return out;
}
