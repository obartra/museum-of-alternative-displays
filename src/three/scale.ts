import { G, M, THREE, footprint, pace, portal, type Built, type Env, type Spot, type V3 } from './kit';

/**
 * How large a piece really is, said in the same five ways everywhere:
 *   real size        the thing itself on the block, and "1:1"
 *   under a lens     the thing at its real size, and in front of it a lens in which it is seen enlarged: "×7"
 *   under a microscope   the same for what no eye can see, with the spot that is looked at marked on the thing: "×6000"
 *   a model          to a scale, with a standing person at the same scale beside it: "1:3"
 *   out of doors     what is too large for any hall is shown outside the windows (see the drone show in models/drones.ts)
 *
 * Everything here is in metres. The top of the block is y = 0, its middle x = z = 0, and the visitor comes from +z.
 * The lens, the microscope, the person and the figures are each one shape, made the first time a piece asks for it and
 * drawn by all of them. docs/sizes.md holds the sizes and where each was read.
 */

/** How tall the standing person is. */
export const PERSON = 1.7;

const made = new Map<string, unknown>();
/** One of each, however many pieces ask. */
const shared = <T>(key: string, make: () => T): T => { let v = made.get(key) as T | undefined; if (v === undefined) { v = make(); made.set(key, v); } return v; };

const rodAt = (a: V3, b: V3, r: number, seg = 14): THREE.BufferGeometry => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  return g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
};
const turnedAt = (pts: [number, number][], at: V3, seg = 24): THREE.BufferGeometry => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg).translate(at[0], at[1], at[2]);

// ---------- the engraved number ----------

const SIGNS = '0123456789:×', CELL = 128, TALL = 160;
/** Every colour that the shared parts and the small things on the block are painted in. Each is a patch on the same strip as the figures, so that all of it is one material. */
const PAINTS = [0xcdb27a, 0x3a3f45, 0x1c1f23, 0xb99653, 0xd9dbd8, 0xd23a22, 0xc9402c, 0x3d7ec2, 0xd9b13a, 0x4b2f1b, 0xb08d4a, 0x15130f, 0x2a2c2e,
  0xe9ebec, 0x1a1c1f, 0x6a6f75, 0x1b1d20, 0xe0cfae, 0xd7b58e, 0xe9dfc9, 0xe5d3b2, 0xb0603e, 0x3a4148, 0x6b5138, 0x54733f, 0x688249, 0xf3f1ea, 0x9aa0a5, 0x33517a, 0x9b9fa3, 0x8c1f1f] as const;
export type Paint = (typeof PAINTS)[number];
interface Type { tex: THREE.CanvasTexture; at: Record<string, { u0: number; u1: number; w: number }>; blank: number; patch: (c: number) => number }
/** The figures, cut into brass and filled with black, all on one strip, and after them the paints. The first paint is the bare brass. */
const type = (): Type => shared('type', () => {
  const c = document.createElement('canvas'), P = 16, W = CELL * SIGNS.length + P * PAINTS.length; c.width = W; c.height = TALL;
  const g = c.getContext('2d')!;
  g.fillStyle = '#cdb27a'; g.fillRect(0, 0, W, TALL);
  g.font = `800 ${TALL * 1.12}px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  const at: Type['at'] = {};
  [...SIGNS].forEach((s, i) => {
    g.font = g.font.replace(/[\d.]+px/, `${TALL * (s === '×' ? 1.5 : 1.12)}px`);
    const w = Math.min(CELL, g.measureText(s).width + 8), x = (i + 0.5) * CELL, y = TALL * (s === '×' ? 0.93 : 0.87);
    g.fillStyle = 'rgba(255,246,214,.75)'; g.fillText(s, x + 1.5, y + 2);
    g.fillStyle = '#1b1710'; g.fillText(s, x, y);
    at[s] = { u0: (x - w / 2) / W, u1: (x + w / 2) / W, w: w / TALL };
  });
  const patch = (col: number) => { const i = PAINTS.indexOf(col as Paint); if (i < 0) throw new Error(`no such paint: ${col.toString(16)}`); return (CELL * SIGNS.length + P * (i + 0.5)) / W; };
  PAINTS.forEach((col, i) => { g.fillStyle = `#${col.toString(16).padStart(6, '0')}`; g.fillRect(CELL * SIGNS.length + P * i, 0, P, TALL); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  // patches side by side would run into each other in the smaller copies of the picture
  tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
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

/** A plate with a number on its face, which looks to +z. `h` is how high the figures stand. `wedge` gives it a back to stand on: it then lies back a little, its foot at y = 0. */
export function plate(text: string, h = 0.09, wedge = false): THREE.Mesh {
  const t = type(), signs = [...text], wide = signs.reduce((w, s) => w + t.at[s].w * h, 0), W = wide + h * 0.5, H = h * 1.18, D = 0.012;
  const pos: number[] = [], nor: number[] = [], uv: number[] = [];
  const quad = (a: V3, b: V3, c: V3, d: V3, u0: number, u1: number, v0 = 0.5, v1 = 0.5) => {
    const n = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(new THREE.Vector3(d[0] - a[0], d[1] - a[1], d[2] - a[2])).normalize();
    for (const [p, u, v] of [[a, u0, v0], [b, u1, v0], [c, u1, v1], [a, u0, v0], [c, u1, v1], [d, u0, v1]] as [V3, number, number][]) { pos.push(...p); nor.push(n.x, n.y, n.z); uv.push(u, v); }
  };
  const lean = wedge ? 0.62 : 0, cs = Math.cos(lean), sn = Math.sin(lean), y0 = wedge ? 0 : -H / 2;
  /** A place on the face: across, and up it. */
  const on = (x: number, y: number, z = 0): V3 => [x, y0 + y * cs - z * sn + (wedge ? 0.004 : 0), -y * sn + z * cs];
  const b = t.blank;
  quad(on(-W / 2, 0), on(W / 2, 0), on(W / 2, H), on(-W / 2, H), b, b);
  let x = -wide / 2;
  for (const s of signs) { const c = t.at[s], w = c.w * h; quad(on(x, H * 0.075, 0.0006), on(x + w, H * 0.075, 0.0006), on(x + w, H * 0.925, 0.0006), on(x, H * 0.925, 0.0006), c.u0, c.u1, 0, 1); x += w; }
  if (wedge) {
    // the sides and the back of the block it is cut on, down to the plate of the stand
    const T: V3 = on(W / 2, H), foot = T[2] - 0.02, l = (p: V3): V3 => [-p[0], p[1], p[2]], A: V3 = [W / 2, 0, 0.004], B: V3 = [W / 2, 0, foot];
    quad(l(T), T, B, l(B), b, b); quad(l(A), A, on(W / 2, 0), on(-W / 2, 0), b, b); quad(A, B, T, on(W / 2, 0), b, b); quad(l(B), l(A), on(-W / 2, 0), l(T), b, b);
  } else for (const [p, q] of [[on(-W / 2, 0), on(W / 2, 0)], [on(W / 2, 0), on(W / 2, H)], [on(W / 2, H), on(-W / 2, H)], [on(-W / 2, H), on(-W / 2, 0)]] as [V3, V3][]) quad([p[0], p[1], p[2] - D], [q[0], q[1], q[2] - D], q, p, b, b);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return new THREE.Mesh(geo, painted());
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
function placed(views: Built['views'], into: THREE.Object3D): Built['views'] {
  if (!views) return undefined;
  into.updateMatrixWorld(true);
  const v = new THREE.Vector3(), to = (p: V3): V3 => v.set(...p).applyMatrix4(into.matrixWorld).toArray() as V3;
  return Object.fromEntries(Object.entries(views).map(([id, s]): [string, Spot] => [id, { ...s, at: s.room ? s.at : to(s.at), to: to(s.to) }]));
}
/** Put a model on the block at `k` metres to each of its own, standing on its lowest point with its middle at `at`. */
function stood(b: Built, k: number, at: [number, number]): THREE.Group {
  const box = footprint(b.root), c = box.getCenter(new THREE.Vector3());
  b.root.scale.setScalar(k); b.root.position.set(at[0] - c.x * k, -box.min.y * k, at[1] - c.z * k);
  return G.group(b.root);
}

/** The same piece with its plates lit at night. */
const lit = (b: Built, ...plates: THREE.Mesh[]): Built['update'] => (env) => { b.update?.(env); lightPlates(plates, env.lights); };

/** The thing at its real size. `unit` is how many metres one unit of the model really is. */
export function realSize(b: Built, unit: number): Built {
  const root = stood(b, unit, [0, 0]), box = footprint(root), tag = plate('1:1', 0.07, true);
  tag.position.set(box.max.x + 0.13, 0, box.max.z + 0.06); root.add(tag);
  return { ...b, root, metres: true, update: lit(b, tag), views: placed(b.views, b.root) };
}

/** A model one to `times`, with a standing person at the same scale at `who`, and the scale on a plate at `tag`. */
export function toScale(b: Built, unit: number, times: number, who: [number, number, number?], tag: [number, number], at: [number, number] = [0, 0]): Built {
  const root = stood(b, unit / times, at), p = new THREE.Mesh(person(), painted(0.9, 0)), t = plate(`1:${times}`, 0.1, true);
  p.scale.setScalar(1 / times); p.position.set(who[0], 0, who[1]); p.rotation.y = who[2] ?? 0; t.position.set(tag[0], 0, tag[1]);
  root.add(p, t);
  return { ...b, root, metres: true, update: lit(b, t), views: placed(b.views, b.root) };
}

// ---------- the lens and the microscope ----------

type Kind = 'lens' | 'microscope';
/** Radius of the glass, how high its middle is, and how far in front of the thing it stands. */
const GLASS: Record<Kind, { r: number; y: number; z: number }> = { lens: { r: 0.75, y: 1.0, z: 0.08 }, microscope: { r: 0.62, y: 1.08, z: 0.3 } };
const RIM = 0.07, STEEL = 0x3a3f45, DARK = 0x1c1f23, BRASS = 0xb99653, PALE = 0xd9dbd8;

/** The rim, with its two trunnions. Its middle is the origin and it faces +z. */
const rim = (kind: Kind): THREE.BufferGeometry => shared(`rim ${kind}`, () => {
  const { r } = GLASS[kind], c = kind === 'lens' ? BRASS : DARK, ring = (pts: [number, number][], col: Paint): [THREE.BufferGeometry, Paint] => [new THREE.LatheGeometry(pts.map(([a, z]) => new THREE.Vector2(a, z)), 72).rotateX(Math.PI / 2), col];
  const parts: [THREE.BufferGeometry, Paint][] = [ring([[r, -0.035], [r + RIM, -0.035], [r + RIM + 0.008, -0.02], [r + RIM + 0.008, 0.02], [r + RIM, 0.035], [r + 0.012, 0.035], [r, 0.02], [r, -0.035]], c)];
  // the head of a microscope is behind its round screen and tips with it
  if (kind === 'microscope') parts.push([new THREE.CylinderGeometry(r * 0.5, r + 0.03, 0.16, 48, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.115), c], [new THREE.CircleGeometry(r * 0.5, 40).rotateY(Math.PI).translate(0, 0, -0.195), c]);
  else for (const s of [-1, 1]) parts.push([new THREE.CylinderGeometry(0.03, 0.03, 0.07, 20).rotateZ(Math.PI / 2).translate(s * (r + RIM + 0.03), 0, 0), STEEL]);
  return coloured(...parts);
});

/** What carries the glass and goes round the thing with it. The middle of the thing is the origin. */
const carrier = (kind: Kind): THREE.BufferGeometry => shared(`carrier ${kind}`, () => {
  const { r, y, z } = GLASS[kind], parts: [THREE.BufferGeometry, Paint][] = [];
  if (kind === 'lens') {
    // a fork: a post either side of the glass with a knob at the pivot, on a foot that runs on a ring let into the top of the stand
    const x = r + RIM + 0.06, R = Math.hypot(x, z);
    parts.push([new THREE.RingGeometry(R - 0.014, R + 0.014, 96).rotateX(-Math.PI / 2).translate(0, 0.0015, 0), BRASS]);
    for (const s of [-1, 1]) {
      parts.push([rodAt([s * x, 0.02, z], [s * x, y + 0.045, z], 0.017), STEEL], [turnedAt([[0, 0.004], [0.075, 0.004], [0.075, 0.018], [0.03, 0.03], [0.02, 0.055], [0, 0.055]], [s * x, 0, z]), STEEL]);
      parts.push([new THREE.CylinderGeometry(0.042, 0.042, 0.05, 20).rotateZ(Math.PI / 2).translate(s * (x + 0.012), y, z), BRASS]);
    }
  } else {
    // a horseshoe foot behind, a limb that curves up beside the thing and carries the head, a stage, and the nosepiece with its objectives over it
    const top = y - r - RIM, B = -0.34;
    const shoe = new THREE.Shape(); shoe.absarc(0, 0, 0.36, 0, Math.PI, false); shoe.lineTo(-0.36, -0.3); shoe.lineTo(-0.22, -0.3); shoe.lineTo(-0.22, 0); shoe.absarc(0, 0, 0.22, Math.PI, 0, true); shoe.lineTo(0.22, -0.3); shoe.lineTo(0.36, -0.3);
    parts.push([new THREE.ExtrudeGeometry(shoe, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 20 }).rotateX(-Math.PI / 2).translate(0, 0.008, 0.02), DARK]);
    const limb = new THREE.CatmullRomCurve3([[0, 0.04, B + 0.05], [0, 0.3, B - 0.08], [0, 0.7, B - 0.1], [0, y - 0.05, B + 0.05], [0, y, z - 0.16]].map((p) => new THREE.Vector3(...(p as V3))));
    parts.push([new THREE.TubeGeometry(limb, 28, 0.055, 14), DARK]);
    // the coarse and fine focus on either side of the limb, wide enough to be seen past it
    parts.push([rodAt([-0.26, 0.2, B - 0.04], [0.26, 0.2, B - 0.04], 0.02), STEEL]);
    for (const s of [-1, 1]) parts.push([new THREE.CylinderGeometry(0.075, 0.075, 0.05, 28).rotateZ(Math.PI / 2).translate(s * 0.24, 0.2, B - 0.04), STEEL], [new THREE.CylinderGeometry(0.045, 0.045, 0.06, 24).rotateZ(Math.PI / 2).translate(s * 0.295, 0.2, B - 0.04), PALE]);
    // the tube is held by a bracket from the limb and carries the turret. One objective points at the spot, two are swung out of the way
    parts.push([rodAt([0, y - 0.36, 0], [0, top - 0.085, 0], 0.07, 24), DARK], [rodAt([0, y - 0.41, 0], [0, y - 0.41, B - 0.1], 0.045, 14), DARK]);
    parts.push([turnedAt([[0, 0], [0.095, 0], [0.115, 0.022], [0.115, 0.04], [0.075, 0.066], [0, 0.066]], [0, top - 0.14, 0], 32), PALE]);
    const objective = (len: number, band: Paint, turn: number, lean: number) => {
      for (const [pts, c] of [[[[0, 0], [0.012, 0], [0.026, -0.002 + len * 0.25], [0.034, len * 0.32], [0.034, len], [0, len]], PALE], [[[0.0345, len * 0.55], [0.0352, len * 0.55], [0.0352, len * 0.66], [0.0345, len * 0.66]], band]] as [[number, number][], Paint][]) {
        const g = turnedAt(pts, [0, -len, 0], 20);
        parts.push([g.rotateX(lean).rotateY(turn).translate(Math.sin(turn) * (lean ? -0.062 : 0), top - 0.135, Math.cos(turn) * (lean ? -0.062 : 0)), c]);
      }
    };
    objective(top - 0.135 - 0.07, 0xc9402c, 0, 0); objective(0.13, 0x3d7ec2, 1.9, 0.8); objective(0.11, 0xd9b13a, -1.9, 0.8);
    // the stage: a square table on the foot, open in the middle, with two spring clips
    const table = new THREE.Shape(); table.absarc(0, 0, 0.2, 0, Math.PI * 2, false);
    parts.push([new THREE.ExtrudeGeometry(table, { depth: 0.014, bevelEnabled: false, curveSegments: 40 }).rotateX(-Math.PI / 2).translate(0, 0.0, 0), STEEL]);
    // a red ring on the table with four marks: here, in the middle, lies what is being looked at
    parts.push([new THREE.RingGeometry(0.034, 0.038, 48).rotateX(-Math.PI / 2).translate(0, 0.0146, 0), 0xd23a22]);
    for (let q = 0; q < 4; q++) parts.push([new THREE.PlaneGeometry(0.004, 0.022).rotateX(-Math.PI / 2).translate(0, 0.0146, 0.049).rotateY(q * Math.PI / 2), 0xd23a22]);
    for (const s of [-1, 1]) parts.push([rodAt([s * 0.15, 0.014, -0.06], [s * 0.15, 0.03, -0.06], 0.011), PALE], [new THREE.BoxGeometry(0.1, 0.003, 0.012).rotateY(s * 0.5).translate(s * 0.105, 0.026, -0.036), PALE]);
  }
  return coloured(...parts);
});
/** How high the table of the microscope is. What it looks at lies on it. */
export const STAGE = 0.014;

/** The glass: a shallow dome that faces +z. */
const disc = (kind: Kind): THREE.BufferGeometry => shared(`disc ${kind}`, () => { const r = GLASS[kind].r, R = 5 * r, pts: THREE.Vector2[] = []; for (let i = 0; i <= 5; i++) { const a = (r + 0.004) * (i / 5); pts.push(new THREE.Vector2(a, Math.sqrt(R * R - a * a) - Math.sqrt(R * R - r * r))); } return new THREE.LatheGeometry(pts.reverse(), 64).rotateX(Math.PI / 2); });

/**
 * What lies behind the enlarged thing in the glass, too far out of focus to be anything: the light of the hall over the
 * dark top of the stand. A microscope looks into the dark. It covers the whole of the glass and is drawn first, over
 * whatever is there, so that nothing of the hall is left in front of the image.
 */
const beyond = (kind: Kind): THREE.BufferGeometry => shared(`beyond ${kind}`, () => {
  // seen from inside: the ball is turned inside out. Then the ground, which lies nearer than any of the ball under it
  const ball = new THREE.SphereGeometry(4, 32, 20).scale(-1, 1, 1), pos = ball.attributes.position, uv = ball.attributes.uv, n = kind === 'lens' ? 0.25 : 0.75;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, n, 0.5 + pos.getY(i) / 8.2);
  if (kind === 'microscope') return ball;
  const floor = new THREE.CircleGeometry(3.96, 32).rotateX(-Math.PI / 2);
  for (let i = 0; i < floor.attributes.uv.count; i++) floor.attributes.uv.setXY(i, 0.25, 0.02);
  return G.merge([ball, floor]);
});
const haze = (): THREE.CanvasTexture => shared('haze', () => {
  const c = document.createElement('canvas'); c.width = 8; c.height = 128;
  const g = c.getContext('2d')!, day = g.createLinearGradient(0, 0, 0, 128), dark = g.createLinearGradient(0, 0, 0, 128);
  day.addColorStop(0, '#ccd1d4'); day.addColorStop(0.25, '#ccd1d4'); day.addColorStop(0.49, '#aeb0af'); day.addColorStop(0.505, '#2a2f34'); day.addColorStop(1, '#2a2f34');
  dark.addColorStop(0.1, '#6d7479'); dark.addColorStop(0.9, '#43494e');
  g.fillStyle = day; g.fillRect(0, 0, 4, 128); g.fillStyle = dark; g.fillRect(4, 0, 4, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
  return t;
});

export interface Under {
  /** How many metres one unit of the model really is. */
  unit: number;
  /** How many times larger than real it is seen. */
  times: number;
  /** The thing at its real size, in metres, standing at y = 0. */
  real: THREE.Object3D;
  /** The point of the model in the middle of the glass, and how far the model reaches from there to the sides and to the front, in its own units. */
  centre: V3;
  reach: [number, number];
  /** Places to look from that belong to the real thing, not to what is in the glass. Already in metres. */
  near?: string[];
}

/**
 * The thing at its real size, and today's model of it seen in a lens or in a microscope. The glass goes round the thing
 * to face whoever looks, so the piece can be turned and looked into from every side. From the piece's own places, which
 * are closer than the glass, the glass is out of the way and the enlarged model stands there by itself.
 */
export function under(kind: Kind, b: Built, o: Under): Built {
  const g = GLASS[kind], k = o.unit * o.times, root = G.group(o.real);
  const turning = G.group(), tilting = G.group();
  const frame = new THREE.Mesh(rim(kind), painted(0.38, 0.45)), stand = new THREE.Mesh(carrier(kind), frame.material);
  const glass = new THREE.Mesh(disc(kind), M.bulb(0xb9c9c6, 0.4)); (glass.material as THREE.MeshPhysicalMaterial).opacity = 0.06; (glass.material as THREE.MeshPhysicalMaterial).envMapIntensity = 0.14; glass.renderOrder = 910;
  const tag = plate(`×${o.times}`, 0.11); tag.position.set(0, -g.r + 0.04, 0.05); tag.userData.noShadow = true;
  tilting.position.set(0, g.y, g.z); tilting.add(frame, glass, tag);
  const own = plate('1:1', 0.045, true); own.position.set(kind === 'lens' ? 0.23 : 0.29, 0, 0.16);
  turning.add(stand, tilting, own); root.add(turning);

  // the model as the glass shows it. It is drawn by the lamps of the hall, in the shade of its walls, and throws no shadow: it is an image
  const image = G.group(b.root), back = new THREE.Mesh(beyond(kind), new THREE.MeshBasicMaterial({ map: haze() }));
  b.root.scale.setScalar(k); b.root.position.set(-o.centre[0] * k, -o.centre[1] * k, -o.centre[2] * k);
  back.position.y = kind === 'lens' ? -o.centre[1] * k : 0;
  image.position.y = g.y; image.add(back); root.add(image);
  const solid: THREE.Mesh[] = [];
  b.root.traverse((q) => { const m = q as THREE.Mesh; if (m.isMesh && !m.userData.noShadow) solid.push(m); });
  portal([glass], image);
  solid.forEach((m) => { m.userData.shaded = true; });
  // the haze lies over all that is behind the glass, near or far, which is what the portal has a pass of its own for
  image.children[image.children.length - 1].removeFromParent();
  (back.material as THREE.MeshBasicMaterial).depthFunc = THREE.AlwaysDepth; back.renderOrder = 901;
  const masks: THREE.Material[] = [];
  b.root.traverse((q) => { const m = (q as THREE.Mesh).material; if (m) for (const x of Array.isArray(m) ? m : [m]) if (!masks.includes(x)) masks.push(x); });

  image.updateMatrixWorld(true);
  // The image lies far behind the glass, further than a window behind the stand may be. Its panes and the sky are drawn later
  // than the image and would show in front of it: so it is given a depth nearer than anything behind the glass has. The shift is the same for
  // all of it, so that its own parts still hide each other
  const NEARER = -0.03 * 2 ** 24;
  const shift = (m: THREE.Material, on: boolean, by = NEARER) => { m.polygonOffset = on; m.polygonOffsetFactor = 0; m.polygonOffsetUnits = by; };
  masks.forEach((m) => shift(m, true)); shift(back.material as THREE.Material, true); shift(glass.material as THREE.Material, true, NEARER * 1.3);
  // what is drawn only in the glass cannot be drawn outside it as well
  o.real.traverse((q) => { if (masks.includes((q as THREE.Mesh).material as THREE.Material)) throw new Error('the thing itself and the image of it need materials of their own'); });
  const eye = new THREE.Vector3(), axis = new THREE.Vector3(), ease = pace(), views = placed(b.views, b.root);
  let yaw = 0, tilt = 0, first = true, wasAside = false;
  const update = (env: Env) => {
    ease.at(env.t);
    b.update?.(env); lightPlates([tag, own], env.lights);
    const aside = !!env.view && !o.near?.includes(env.view);
    if (aside !== wasAside) {
      wasAside = aside;
      for (const m of masks) { m.stencilFunc = aside ? THREE.AlwaysStencilFunc : THREE.EqualStencilFunc; shift(m, !aside); }
      back.visible = turning.visible = o.real.visible = !aside;
    }
    if (aside) { image.position.set(0, g.y, 0); image.quaternion.identity(); return; }
    // someone further off than the next block sees the glass from round its side, as it stands. For who is near it turns
    root.worldToLocal(eye.setFromMatrixPosition(env.camera.matrixWorld)); eye.y -= g.y;
    const flat = Math.hypot(eye.x, eye.z), alone = (root.parent as THREE.Scene | null)?.isScene, near = alone || flat < 7;
    const wantYaw = near ? Math.atan2(eye.x, eye.z) : 0, wantTilt = near ? THREE.MathUtils.clamp(Math.atan2(eye.y, flat - g.z), -0.3, 1.2) : 0, s = first ? 1 : ease.k(0.16);
    let d = wantYaw - yaw; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI;
    yaw += d * s; tilt += (wantTilt - tilt) * s; first = false;
    turning.rotation.y = yaw; tilting.rotation.x = -tilt;
    // the glass stands higher than the thing, and shows it as the eye sees the thing itself: from as far above
    image.quaternion.setFromAxisAngle(axis.set(Math.cos(yaw), 0, -Math.sin(yaw)), Math.atan2(eye.y + g.y, flat) - Math.atan2(eye.y, flat));
    // the image lies behind the glass whichever way round it is, on the line from the eye through its middle
    const deep = (Math.abs(Math.sin(yaw)) * o.reach[0] + Math.abs(Math.cos(yaw)) * o.reach[1]) * k + 0.04;
    image.position.set(Math.sin(yaw) * g.z, 0, Math.cos(yaw) * g.z); eye.sub(image.position).normalize();
    image.position.addScaledVector(eye, -deep); image.position.y += g.y;
    (back.material as THREE.MeshBasicMaterial).color.setScalar(kind === 'lens' ? 0.035 + 0.965 * env.lights : 0.35 + 0.65 * env.lights);
  };
  for (const id of o.near ?? []) if (views && b.views) views[id] = b.views[id];
  return { ...b, root, metres: true, update, views, zoom: 1.02, aimLift: 0.33, narrow: kind === 'lens' ? 1.28 : 1.5 };
}
