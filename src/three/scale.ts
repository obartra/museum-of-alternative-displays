import { LARGE, SMALL, deep, type Plinth } from './plinths';
import { FLOOR, TOP } from './room';
import { words, type PartName } from '../words';
import { G, THREE, footprint, type Built, type Env, type Spot, type V3 } from './kit';

/**
 * How large a piece really is, said in the same five ways everywhere:
 *   real size        the thing itself on the block, and "1:1"
 *   under a lens     the thing at its real size, and in front of it a lens in which it is seen enlarged: "×5". It is one
 *                    lens for all of them, also for what no real one could show ("×6000"): it says "enlarged", and how much
 *   a model          to a scale, with a standing person at the same scale beside it: "1:3"
 *   out of doors     what is too large for any hall is shown outside the windows (see the drone show in models/drones.ts)
 *
 * Everything here is in metres. The top of the block is y = 0, its middle x = z = 0, and the visitor comes from +z.
 * The shapes of the lens, the person and the figures are each made once, the first time a piece asks for them, and
 * drawn by all of them. The lens is in lens.ts. docs/sizes.md holds the sizes and where each was read.
 */

/** How tall the standing person is. */
export const PERSON = 1.7;

const made = new Map<string, unknown>();
/** One of each, however many pieces ask. */
const shared = <T>(key: string, make: () => T): T => { let v = made.get(key) as T | undefined; if (v === undefined) { v = make(); made.set(key, v); } return v; };

// ---------- the engraved number ----------

const SIGNS = '0123456789:×', CELL = 128, TALL = 160;
/** Every colour that the shared parts and the small things on the block are painted in. Each is a patch on the same strip as the figures, so that all of it is one material. */
const PAINTS = [0xb4b8ba, 0x3a3f45, 0x1c1f23, 0xb99653, 0xd9dbd8, 0xd23a22, 0xc9402c, 0x3d7ec2, 0xd9b13a, 0x4b2f1b, 0xb08d4a, 0x15130f, 0x2a2c2e,
  0xe9ebec, 0x1a1c1f, 0x6a6f75, 0x1b1d20, 0xe0cfae, 0xd7b58e, 0xe9dfc9, 0xe5d3b2, 0xb0603e, 0x3a4148, 0x6b5138, 0x54733f, 0x688249, 0xf3f1ea, 0x9aa0a5, 0x33517a, 0x9b9fa3, 0x8c1f1f] as const;
export type Paint = (typeof PAINTS)[number];
interface Type { tex: THREE.CanvasTexture; at: Record<string, { u0: number; u1: number; w: number }>; blank: number; patch: (c: number) => number }
/** The figures, cut into brass and filled with black, all on one strip, and after them the paints. The first paint is the bare brass. */
const type = (): Type => shared('type', () => {
  const c = document.createElement('canvas'), P = 16, W = CELL * SIGNS.length + P * PAINTS.length; c.width = W; c.height = TALL;
  const g = c.getContext('2d')!;
  g.fillStyle = '#b4b8ba'; g.fillRect(0, 0, W, TALL);
  g.font = `800 ${TALL * 1.12}px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  const at: Type['at'] = {};
  [...SIGNS].forEach((s, i) => {
    g.font = g.font.replace(/[\d.]+px/, `${TALL * (s === '×' ? 1.5 : 1.12)}px`);
    const w = Math.min(CELL, g.measureText(s).width + 8), x = (i + 0.5) * CELL, y = TALL * (s === '×' ? 0.93 : 0.87);
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillText(s, x + 1.5, y + 2);
    g.fillStyle = '#121416'; g.fillText(s, x, y);
    at[s] = { u0: (x - w / 2) / W, u1: (x + w / 2) / W, w: w / TALL };
  });
  const patch = (col: number) => { const i = PAINTS.indexOf(col as Paint); if (i < 0) throw new Error(`no such paint: ${col.toString(16)}`); return (CELL * SIGNS.length + P * (i + 0.5)) / W; };
  PAINTS.forEach((col, i) => { g.fillStyle = `#${col.toString(16).padStart(6, '0')}`; g.fillRect(CELL * SIGNS.length + P * i, 0, P, TALL); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  // the figures are also looked at from afar, in smaller copies of the picture. A paint never is: all corners of a part look at one point of its patch
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return { tex, at, blank: patch(PAINTS[0]), patch };
});
/** What all of it is made of: painted metal that takes its colour, or a figure, from the strip. */
export const painted = (rough = 0.42, metal = 0.25): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ map: type().tex, roughness: rough, metalness: metal, emissive: 0xffffff, emissiveMap: type().tex, emissiveIntensity: 0 });
/** The parts of a thing as one shape, each part in the paint given with it. */
export function coloured(...parts: [THREE.BufferGeometry, Paint][]): THREE.BufferGeometry {
  const flat = parts.map(([geo, c]) => {
    const g = geo.index ? geo.toNonIndexed() : geo, uv = new Float32Array(g.attributes.position.count * 2).fill(0.5), u = type().patch(c);
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
    for (let i = 0; i < uv.length; i += 2) uv[i] = u;
    return g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  });
  const out = G.merge(flat);
  flat.forEach((g) => g.dispose()); parts.forEach(([g]) => g.dispose());
  return out;
}

/**
 * The brass of a plate, W by H, which looks to +z. `wedge` gives it a back to stand on: it then lies back a little, its foot
 * at y = 0. `b` is the place of bare brass in its picture. The first quad is the face.
 */
function brass(W: number, H: number, wedge: boolean, b: number): { quad: (a: V3, b: V3, c: V3, d: V3, u0: number, u1: number, v0?: number, v1?: number) => void; on: (x: number, y: number, z?: number) => V3; done: () => THREE.BufferGeometry } {
  const D = 0.012, pos: number[] = [], nor: number[] = [], uv: number[] = [];
  const quad = (a: V3, b: V3, c: V3, d: V3, u0: number, u1: number, v0 = 0.5, v1 = 0.5) => {
    const n = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(new THREE.Vector3(d[0] - a[0], d[1] - a[1], d[2] - a[2])).normalize();
    for (const [p, u, v] of [[a, u0, v0], [b, u1, v0], [c, u1, v1], [a, u0, v0], [c, u1, v1], [d, u0, v1]] as [V3, number, number][]) { pos.push(...p); nor.push(n.x, n.y, n.z); uv.push(u, v); }
  };
  const lean = wedge ? 0.62 : 0, cs = Math.cos(lean), sn = Math.sin(lean), y0 = wedge ? 0 : -H / 2;
  /** A place on the face: across, and up it. */
  const on = (x: number, y: number, z = 0): V3 => [x, y0 + y * cs - z * sn + (wedge ? 0.004 : 0), -y * sn + z * cs];
  quad(on(-W / 2, 0), on(W / 2, 0), on(W / 2, H), on(-W / 2, H), b, b);
  if (wedge) {
    // the sides and the back of the block it is cut on, down to the plate of the stand
    const T: V3 = on(W / 2, H), foot = T[2] - 0.02, l = (p: V3): V3 => [-p[0], p[1], p[2]], A: V3 = [W / 2, 0, 0.004], B: V3 = [W / 2, 0, foot];
    quad(l(T), T, B, l(B), b, b); quad(l(A), A, on(W / 2, 0), on(-W / 2, 0), b, b); quad(A, B, T, on(W / 2, 0), b, b); quad(l(B), l(A), on(-W / 2, 0), l(T), b, b);
  } else for (const [p, q] of [[on(-W / 2, 0), on(W / 2, 0)], [on(W / 2, 0), on(W / 2, H)], [on(W / 2, H), on(-W / 2, H)], [on(-W / 2, H), on(-W / 2, 0)]] as [V3, V3][]) quad([p[0], p[1], p[2] - D], [q[0], q[1], q[2] - D], q, p, b, b);
  const done = () => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    return geo;
  };
  return { quad, on, done };
}

/** A plate with a number on its face. `h` is how high the figures stand. */
export function plate(text: string, h = 0.09, wedge = false): THREE.Mesh {
  const t = type(), signs = [...text], wide = signs.reduce((w, s) => w + t.at[s].w * h, 0), H = h * 1.18, p = brass(wide + h * 0.5, H, wedge, t.blank);
  let x = -wide / 2;
  for (const s of signs) { const c = t.at[s], w = c.w * h; p.quad(p.on(x, H * 0.075, 0.0006), p.on(x + w, H * 0.075, 0.0006), p.on(x + w, H * 0.925, 0.0006), p.on(x, H * 0.925, 0.0006), c.u0, c.u1, 0, 1); x += w; }
  return new THREE.Mesh(p.done(), painted());
}

/**
 * A plate that says which part of the thing its number counts for: "pixel ×250". The word is in the language of the page,
 * so it has a small picture of its own. A model is kept while the visitor changes the language, so the plate is cut again
 * when `update` finds other words, and when a face with the letters of this one has arrived. Its brass is one unit wide,
 * and whoever puts it up makes it as `wide` as the word needs.
 */
export function partPlate(part: PartName, times: number, h = 0.09, wedge = false): { mesh: THREE.Mesh; wide: () => number; update: () => void } | undefined {
  if (words.parts === null) return undefined;
  const c = document.createElement('canvas'), g = c.getContext('2d')!, H = h * 1.18, FACE = '"Sofia Sans Extra Condensed Variable"';
  c.width = 1280; c.height = TALL;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const geo = brass(1, H, wedge, 0.005).done(), uv = geo.attributes.uv;
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.25, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0 }));
  const font = (size: number) => { g.font = `800 ${TALL * size}px ${FACE}, "Arial Narrow", sans-serif`; }, gap = TALL * 0.2, edge = TALL * 0.25;
  let cut: typeof words.parts | null, done = false, wide = 1;
  const draw = () => {
    // the × is small in this face, and is cut larger, as on the other plates
    const run: [string, number, number][] = [[cut?.[part] ?? part, 0.92, 0.8], ['×', 1.4, 0.9], [String(times), 0.92, 0.8]];
    const each = run.map(([s, size]) => { font(size); return g.measureText(s).width; }), W = Math.min(c.width, each[0] + each[1] + each[2] + gap + edge * 2);
    g.fillStyle = '#b4b8ba'; g.fillRect(0, 0, c.width, TALL); g.textBaseline = 'alphabetic';
    let x = edge;
    run.forEach(([s, size, y], i) => {
      font(size);
      g.fillStyle = 'rgba(255,255,255,.55)'; g.fillText(s, x + 1.5, TALL * y + 2); g.fillStyle = '#121416'; g.fillText(s, x, TALL * y);
      x += each[i] + (i ? 0 : gap);
    });
    // the picture lies on the face, whose six corners come first. The rest is bare brass
    [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]].forEach(([u, v], i) => uv.setXY(i, (u * W) / c.width, v));
    uv.needsUpdate = tex.needsUpdate = true; wide = (H * W) / TALL;
  };
  const update = () => {
    if (done && cut === words.parts) return;
    cut = words.parts; done = true; draw();
    const now = cut; void document.fonts?.load(`800 40px ${FACE}`, now?.[part] ?? part).then((faces) => { if (faces.length && cut === now) draw(); }, () => undefined);
  };
  update();
  return { mesh, wide: () => wide, update };
}

/** At night the numbers are lit, just enough to be read. */
export const lightPlates = (plates: THREE.Mesh[], lights: number): void => { for (const p of plates) (p.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.32 * (1 - lights) ** 2; };

// ---------- the standing person ----------

/** Somebody standing with their arms at their sides, 1.70 m tall, feet at y = 0, looking to +z. Without a face, and all in red lead, so that nobody takes them for a part of the piece. */
export const person = (): THREE.BufferGeometry => shared('person', () => {
  const parts: THREE.BufferGeometry[] = [];
  const blob = (r: number, at: V3, s: V3) => parts.push(new THREE.SphereGeometry(r, 10, 7).scale(...s).translate(...at));
  const limb = (a: V3, b: V3, r0: number, r1: number) => {
    const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), g = new THREE.CylinderGeometry(r1, r0, d.length(), 8, 1, true);
    parts.push(g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())).translate(...A.addScaledVector(d, 0.5).toArray() as V3));
  };
  // a coat to the hips, turned like a vase and pressed flat from the front
  parts.push(new THREE.LatheGeometry([[0, 0.8], [0.165, 0.8], [0.17, 0.9], [0.148, 1.06], [0.172, 1.24], [0.182, 1.34], [0.15, 1.41], [0.06, 1.45], [0.052, 1.52], [0, 1.52]].map(([r, y]) => new THREE.Vector2(r, y)), 14).scale(1, 1, 0.62));
  blob(0.095, [0, 1.585, 0.012], [0.82, 1.21, 0.98]);
  for (const s of [-1, 1]) {
    blob(0.058, [s * 0.178, 1.365, 0], [1, 1, 1]);
    limb([s * 0.186, 1.36, 0], [s * 0.225, 1.08, -0.012], 0.05, 0.04); blob(0.04, [s * 0.225, 1.08, -0.012], [1, 1, 1]);
    limb([s * 0.225, 1.08, -0.012], [s * 0.232, 0.84, 0.03], 0.039, 0.029); blob(0.04, [s * 0.233, 0.79, 0.036], [0.6, 1.35, 0.95]);
    limb([s * 0.088, 0.84, 0], [s * 0.094, 0.46, 0.012], 0.084, 0.058); blob(0.058, [s * 0.094, 0.46, 0.012], [1, 1, 1]);
    limb([s * 0.094, 0.46, 0.012], [s * 0.1, 0.07, -0.012], 0.057, 0.043);
    blob(0.06, [s * 0.106, 0.036, 0.042], [0.78, 0.6, 2.1]);
  }
  const g = coloured(...parts.map((p): [THREE.BufferGeometry, Paint] => [p, 0xc9402c]));
  // the soles stand on the ground, and the crown is at 1.70 m
  g.computeBoundingBox(); const { min, max } = g.boundingBox!; g.translate(0, -min.y, 0); g.scale(1, PERSON / (max.y - min.y), 1);
  return g;
});

// ---------- the thing itself, and a model with somebody beside it ----------

/** Give the places to look from in the measures of the block: those of the model go wherever the model was put. */
export function placed(views: Built['views'], into: THREE.Object3D, block?: THREE.Object3D): Built['views'] {
  if (!views) return undefined;
  into.updateMatrixWorld(true);
  const v = new THREE.Vector3(), to = (p: V3): V3 => { v.set(...p).applyMatrix4(into.matrixWorld); return (block ? block.worldToLocal(v) : v).toArray() as V3; };
  return Object.fromEntries(Object.entries(views).map(([id, s]): [string, Spot] => [id, { ...s, at: s.room ? s.at : to(s.at), to: to(s.to) }]));
}
/** Put a model on the block at `k` metres to each of its own, standing on its lowest point with its middle at `at`. */
function stood(b: Built, k: number, at: [number, number]): THREE.Group {
  const box = footprint(b.root), c = box.getCenter(new THREE.Vector3());
  b.root.scale.setScalar(k); b.root.position.set(at[0] - c.x * k, -box.min.y * k, at[1] - c.z * k);
  b.root.name ||= 'As it was built';
  return G.group(b.root);
}

/** The same piece with its plates lit at night. */
const lit = (b: Built, ...plates: THREE.Mesh[]): Built['update'] => (env) => { b.update?.(env); lightPlates(plates, env.lights); };

/** How the hall looks at a piece somebody has stepped up to, as `Look.place` has it: how far back, for a window of this shape, and with half of what lens. */
const HALF_UP = Math.tan(THREE.MathUtils.degToRad(22)), away = (zoom: number, aspect: number, narrow = 1) => (5.1 / zoom) * 1.05 * (1.02 / Math.min(1, aspect) / (1 + (narrow - 1) * THREE.MathUtils.clamp((1 - aspect) / 0.4, 0, 1))) * (Math.tan(THREE.MathUtils.degToRad(15)) / HALF_UP);
/**
 * Lay a sign where it can be read by whoever has stepped up: on the top of the block, as near as can be to where it is, but in the picture whatever the shape of the
 * window, clear of the key at its lower edge, and with nothing of the thing over it or before it. Where there is no such place it is made smaller.
 * Says whether there was a place. `fromHall` keeps it in sight of a visitor in front of the block as well.
 */
export function layInSight(tag: THREE.Object3D, box: THREE.Box3, look: Pick<Built, 'view' | 'zoom' | 'aimLift' | 'narrow'>, on: Plinth, fromHall = false): boolean {
  const was = tag.position.clone(), size = footprint(tag).getSize(new THREE.Vector3()), full = tag.scale.clone(), [az, el] = (look.view ?? [28, 13]).map(THREE.MathUtils.degToRad), aimY = 0.42 + (look.aimLift ?? 0) - TOP;
  const eyes = [1.18, 1.7, 0.8, 0.5].map((aspect) => { const d = away(look.zoom ?? 1, aspect, look.narrow), c = new THREE.PerspectiveCamera(44, aspect, 0.01, 50); c.position.set(Math.sin(az) * Math.cos(el) * d, aimY + Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d); c.lookAt(0, aimY, 0); c.updateMatrixWorld(); return c; });
  const X = on.w / 2 - 0.02, Z = deep(on) / 2 - 0.02, step = on.w / 26, p = new THREE.Vector3(), ray = new THREE.Ray(), hit = new THREE.Vector3(), hall = new THREE.Vector3(0, EYE_OVER - on.h, on.seen * 1.5);
  const hidden = (eye: THREE.Vector3, x: number, z: number, h: number) => { ray.origin.copy(eye); ray.direction.set(x, h, z).sub(eye).normalize(); return !!ray.intersectBox(box, hit) && hit.distanceTo(eye) < p.set(x, h, z).distanceTo(eye); };
  const fits = (x: number, z: number, k: number): boolean => {
    const w = (size.x * k) / 2, h = size.y * k, d = (size.z * k) / 2;
    if (Math.abs(x) + w > X || Math.abs(z) + d > Z || (x + w > box.min.x - 0.01 && x - w < box.max.x + 0.01 && z + d > box.min.z - 0.01 && z - d < box.max.z + 0.01)) return false;
    for (const c of eyes) for (const a of [-w, w]) {
      for (const y of [0, h]) { p.set(x + a, y, z + d).project(c); if (Math.abs(p.x) > 0.94 || p.y < (Math.abs(p.x) < 0.36 ? -0.76 : -0.86) || p.y > 0.9) return false; }
      if (hidden(c.position, x + a, z, h * 0.5) || (fromHall && hidden(hall, x + a, z, h * 0.5))) return false;
    }
    return true;
  };
  if (fits(was.x, was.z, 1)) return true;
  for (const k of [1, 0.85, 0.7, 0.55]) {
    let least = Infinity;
    for (let x = -X; x <= X; x += step) for (let z = -Z; z <= Z; z += step) { const far = Math.hypot(x - was.x, z - was.z); if (far < least && fits(x, z, k)) { least = far; tag.position.set(x, was.y, z); } }
    if (least < Infinity) { tag.scale.copy(full).multiplyScalar(k); return true; }
  }
  return false;
}
/** How high the eyes of a visitor are. */
const EYE_OVER = 1.6;

/**
 * The thing at its real size. `unit` is how many metres one unit of the model really is. Without a source for that it is only as
 * large as things of its kind are, and has no plate (`likely`).
 */
export function realSize(b: Built, unit: number, on: Plinth = LARGE, likely = false): Built {
  const root = stood(b, unit, [0, 0]), box = footprint(root), edge = on.w / 2 - 0.05, front = deep(on) / 2 - 0.05, high = on === LARGE ? 0.07 : on.w < 1 ? 0.04 : 0.055, tag = plate('1:1', high, true);
  // beside it, or in front where it fills the block from side to side
  if (on.w < 1) tag.position.set(edge - 0.05, 0, front - 0.02); else if (box.max.x < edge - 0.2) tag.position.set(Math.min(edge - 0.1, box.max.x + 0.13), 0, Math.min(front - 0.06, box.max.z + 0.06)); else tag.position.set(edge - 0.1, 0, Math.min(front - 0.06, box.max.z + 0.4));
  // on the right of a low plinth stands its name
  if (on.h < 0.6) tag.position.x *= -1;
  // what is small on its block is met from nearer by, but with enough of the block in sight to tell its size
  const wide = box.max.x - box.min.x, tall = box.max.y - box.min.y, met = on !== LARGE ? framed(wide, tall, 0) : {};
  if (!likely) { if (on.h > 0.6) layInSight(tag, box, { ...b, ...met }, on, true); root.add(tag); }
  return { ...b, root, metres: true, update: lit(b, tag), views: placed(b.views, b.root), ...met };
}

/** How a thing `wide` and `high`, standing `at` above the block, is seen whole and fills the picture: from as near as its size asks for. */
export const framed = (wide: number, high: number, at: number, fills = 1.9): { zoom: number; aimLift: number } => ({ zoom: THREE.MathUtils.clamp(fills / Math.max(wide, high * 1.25), Math.max(wide, high) > 2.6 ? 0.6 : 1, 13), aimLift: TOP + at + high / 2 - 0.42 });

/** A thing at its real size that one could hold: by itself on a small plinth, with "1:1" at its foot. Stepping up brings the visitor as near as its size asks for. */
export function inHand(b: Built, unit: number): Built {
  const root = stood(b, unit, [0, 0]), box = footprint(root), size = box.getSize(new THREE.Vector3()), tag = plate('1:1', 0.026, true), edge = SMALL.w / 2 - 0.05, mid = box.getCenter(new THREE.Vector3());
  // the shadow map of the hall is coarser than the parts of so small a thing, and would only draw blots on it
  b.root.traverse((q) => { q.userData.noShadow = true; });
  // beside its foot, so that it is in the picture whenever the thing is, and before nothing
  tag.position.set(Math.max(-edge + 0.012, mid.x - size.x / 2 - 0.035), 0, Math.min(edge - 0.01, box.max.z + 0.012)); root.add(tag);
  return { ...b, root, metres: true, update: lit(b, tag), views: placed(b.views, b.root), narrow: undefined, nearest: 0.3, ...framed(Math.max(size.x + 0.05, size.z * 0.8), size.y, 0) };
}

/** A model one to `times`, with a standing person at the same scale at `who`, and the scale on a plate at `tag`. Only for a piece with a room, on its own page: nothing in the hall stands beside a figure. */
function toScale(b: Built, unit: number, times: number, who: [number, number, number?], tag: [number, number], at: [number, number] = [0, 0]): Built {
  const root = stood(b, unit / times, at), p = new THREE.Mesh(person(), painted(0.9, 0)), t = plate(`1:${times}`, 0.1, true);
  p.scale.setScalar(1 / times); p.position.set(who[0], 0, who[1]); p.rotation.y = who[2] ?? 0; t.position.set(tag[0], 0, tag[1]);
  root.add(p, t);
  return { ...b, root, metres: true, update: lit(b, t), views: placed(b.views, b.root) };
}

/**
 * For what is entered and not looked at from outside: a model on a block with somebody beside it, and in the hall, where it
 * has a room of its own, the thing at its real size on the floor. The model is built in metres.
 */
export function walkIn(b: Built, times: number, who: [number, number, number?], tag: [number, number], at: [number, number] = [0, 0]): Built {
  const own = b.views, out = toScale(b, 1, times, who, tag, at), beside = out.root.children.filter((c) => !c.children.includes(b.root) && c !== b.root);
  const small = { s: b.root.scale.x, p: b.root.position.clone(), views: out.views, view: b.view, zoom: b.zoom, aimLift: b.aimLift };
  // the lamps of the hall do not know that there is a wall between, so what they light is painted so much darker. What a room lights itself needs none of that
  const lit = new Map<THREE.MeshStandardMaterial, { c: THREE.Color; env: number }>();
  b.root.traverse((q) => { const m = (q as THREE.Mesh).material as THREE.MeshStandardMaterial; if (m?.isMeshStandardMaterial && !m.userData.ownLight && !lit.has(m)) lit.set(m, { c: m.color.clone(), env: m.envMapIntensity }); });
  let here = false;
  // no sun gets in there, so nothing in there needs a shadow from it
  let shaded: THREE.Object3D[] | undefined;
  const update = out.update!;
  return Object.assign(out, {
    // it is always night in there
    update: (env: Env) => {
      update(here ? { ...env, lights: 0, day: env.lights } : env);
      // nor is the person or the plate there for somebody who has stepped into the room from the model
      for (const c of beside) c.visible = !here && !b.root.userData.within;
    },
    house: (inside: boolean) => {
      if (inside === here) return;
      here = inside; b.house?.(inside);
      if (!shaded) { shaded = []; b.root.traverse((q) => { if (q.castShadow) shaded!.push(q); }); }
      for (const q of shaded) q.castShadow = !inside;
      b.root.scale.setScalar(inside ? 1 : small.s);
      if (inside) b.root.position.set(0, FLOOR - TOP, 0); else b.root.position.copy(small.p);
      for (const c of beside) c.visible = !inside;
      lit.forEach((was, m) => { m.color.copy(was.c); m.envMapIntensity = was.env; if (inside) { m.color.multiplyScalar(0.05); m.envMapIntensity *= 0.08; } });
      out.root.updateMatrixWorld(true);
      // in the room one starts a step inside the door, at the height of one's own eyes
      if (inside) Object.assign(out, { views: placed(own, b.root, out.root), view: [14, 0], zoom: 1.3, aimLift: 0.2 });
      else Object.assign(out, { views: small.views, view: small.view, zoom: small.zoom, aimLift: small.aimLift });
    },
  });
}
