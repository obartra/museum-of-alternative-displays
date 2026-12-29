import { G, M, Swarm, pace, glows, screen, THREE, type Built, type V3 } from '../kit';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { dots, now } from '../../sims/draw';
import { jewel, screws, toggle, vents } from '../parts';

const FONT = '"Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif';

// ---------- what the pieces of this hall share ----------

type P = [number, number];

/** A closed outline with its corners eased. `r` is how far along each side the curve starts: one value, or one for each corner. */
function eased(pts: P[], r: number | number[], n = 4): P[] {
  const out: P[] = [];
  pts.forEach((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const t = Math.min(Array.isArray(r) ? r[i] : r, la * 0.45, lb * 0.45);
    if (t <= 0) { out.push(p); return; }
    const p0: P = [p[0] + ((a[0] - p[0]) / la) * t, p[1] + ((a[1] - p[1]) / la) * t], p1: P = [p[0] + ((b[0] - p[0]) / lb) * t, p[1] + ((b[1] - p[1]) / lb) * t];
    for (let k = 0; k <= n; k++) { const u = k / n, v = 1 - u; out.push([v * v * p0[0] + 2 * u * v * p[0] + u * u * p1[0], v * v * p0[1] + 2 * u * v * p[1] + u * u * p1[1]]); }
  });
  return out;
}

const turns = (pts: P[]): number => pts.reduce((sum, p, i) => { const q = pts[(i + 1) % pts.length]; return sum + p[0] * q[1] - q[0] * p[1]; }, 0);

/** A convex outline with every side moved inwards by `d`, or outwards if `d` is negative. */
function inset(pts: P[], d: number): P[] {
  const s = turns(pts) > 0 ? 1 : -1, n = pts.length;
  const sides = pts.map((p, i) => { const q = pts[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return { x: p[0] - (dy / l) * s * d, y: p[1] + (dx / l) * s * d, dx, dy }; });
  return sides.map((b, i) => { const a = sides[(i + n - 1) % n], t = ((b.x - a.x) * b.dy - (b.y - a.y) * b.dx) / (a.dx * b.dy - a.dy * b.dx); return [a.x + a.dx * t, a.y + a.dy * t] as P; });
}

const blankUv = (geo: THREE.BufferGeometry): THREE.BufferGeometry => geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2));

/**
 * A skin over a row of outlines, each a list of [z, y] at its own x and all of the same length, closed at both ends.
 * This is how a moulded shell is drawn: the outline shrinks towards the end and the corner comes out round.
 */
function loft(rows: { x: number; pts: P[] }[]): THREE.BufferGeometry {
  if (rows[0].x > rows[rows.length - 1].x) rows = [...rows].reverse();
  const n = rows[0].pts.length, ccw = turns(rows[0].pts) > 0, pos: number[] = [], idx: number[] = [];
  for (const r of rows) for (const [z, y] of r.pts) pos.push(r.x, y, z);
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n; j++) {
    const a = i * n + j, b = i * n + ((j + 1) % n), c = a + n, d = b + n;
    if (ccw) idx.push(a, d, b, a, c, d); else idx.push(a, b, d, a, d, c);
  }
  // the two ends are fans about their middles, on corners of their own so that the edge stays crisp
  [rows[0], rows[rows.length - 1]].forEach((r, end) => {
    const base = pos.length / 3;
    pos.push(r.x, r.pts.reduce((s, p) => s + p[1], 0) / n, r.pts.reduce((s, p) => s + p[0], 0) / n);
    for (const [z, y] of r.pts) pos.push(r.x, y, z);
    for (let j = 0; j < n; j++) { const a = base + 1 + j, b = base + 1 + ((j + 1) % n); if (ccw === (end === 0)) idx.push(base, a, b); else idx.push(base, b, a); }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx); geo.computeVertexNormals();
  return blankUv(geo);
}

/**
 * A moulded plate lying flat with its top at y = 0, and round holes through it whose rims are eased.
 * Only what can be seen is made: the top, the walls of the holes and the edge.
 */
function holed(w: number, d: number, t: number, holes: P[], rh: number, c: number, seg = 20): THREE.BufferGeometry {
  const edge = (i: number) => eased([[-w / 2 + i, -d / 2 + i], [w / 2 - i, -d / 2 + i], [w / 2 - i, d / 2 - i], [-w / 2 + i, d / 2 - i]], 0.02, 2);
  const top = edge(c), rim = edge(0), n = top.length;
  const shape = new THREE.Shape(top.map(([x, z]) => new THREE.Vector2(x, -z)));
  for (const [x, z] of holes) { const path = new THREE.Path(); path.absarc(x, -z, rh + c, 0, Math.PI * 2, true); shape.holes.push(path); }
  const parts: THREE.BufferGeometry[] = [new THREE.ShapeGeometry(shape, seg / 2).rotateX(-Math.PI / 2)];
  // a wall drawn from the top down faces inwards
  for (const [x, z] of holes) parts.push(new THREE.LatheGeometry([new THREE.Vector2(rh + c, 0), new THREE.Vector2(rh, -c), new THREE.Vector2(rh, -t)], seg).translate(x, 0, z));
  const pos: number[] = [], idx: number[] = [];
  for (const [ring, y] of [[top, 0], [rim, -c], [rim, -t]] as const) for (const [x, z] of ring) pos.push(x, y, z);
  for (let r = 0; r < 2; r++) for (let j = 0; j < n; j++) { const a = r * n + j, b = r * n + ((j + 1) % n); idx.push(a, b, a + n, b, b + n, a + n); }
  const skirt = new THREE.BufferGeometry();
  skirt.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  skirt.setIndex(idx); skirt.computeVertexNormals();
  parts.push(blankUv(skirt));
  return G.merge(parts);
}

/** Flat faces, each a list of its corners in order, counter-clockwise as seen from outside. */
function faceted(faces: V3[][]): THREE.BufferGeometry {
  const pos: number[] = [];
  for (const f of faces) for (let i = 1; i < f.length - 1; i++) pos.push(...f[0], ...f[i], ...f[i + 1]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return blankUv(geo);
}

/**
 * A finish from the kit worked out from somewhere else than the plain position of each point: `glsl` says where, in
 * terms of `position`. This is how grain is made to run along a slanted part, or to differ between copies of one.
 */
function regrain<T extends THREE.MeshStandardMaterial>(m: T, glsl: string, key: string): T {
  const base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); sh.vertexShader = sh.vertexShader.replace('vObj = position;', `vObj = ${glsl};`); };
  m.customProgramCacheKey = () => `finish-${key}`;
  return m;
}

/** One colour for a whole shape, for parts of different stuff that are drawn as one. */
function tinted(geo: THREE.BufferGeometry, colour: number): THREE.BufferGeometry {
  const c = new THREE.Color(colour), n = geo.attributes.position.count, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) arr.set([c.r, c.g, c.b], i * 3);
  return geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
}

/**
 * Everything fixed under `root` becomes one mesh for each material it is made of, with its place baked in, so that a
 * model of two hundred parts is a dozen things to draw. Whatever moves is kept out with `userData.loose`, on itself
 * or on a group above it. Wood keeps its grain along the axes of the whole model, not of the part.
 */
function fuse(root: THREE.Object3D): void {
  root.updateMatrixWorld(true);
  const home = new THREE.Matrix4().copy(root.matrixWorld).invert(), m4 = new THREE.Matrix4();
  const found: THREE.Mesh[] = [];
  const visit = (o: THREE.Object3D): void => {
    if (o.userData.loose || o.userData.noFit) return;
    const m = o as THREE.Mesh;
    if (m.isMesh && !(o as THREE.InstancedMesh).isInstancedMesh && !Array.isArray(m.material) && !m.material.transparent && !m.children.length && !m.renderOrder) found.push(m);
    else for (const kid of o.children) visit(kid);
  };
  visit(root);
  const lots = new Map<string, { mat: THREE.Material; bare: boolean; geos: THREE.BufferGeometry[] }>();
  for (const m of found) {
    const mat = m.material as THREE.Material, bare = !!m.userData.noShadow, key = mat.uuid + (bare ? '-' : '+');
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) blankUv(g);
    g.applyMatrix4(m4.multiplyMatrices(home, m.matrixWorld));
    // a part that was mirrored into place has its faces the wrong way round
    if (m4.determinant() < 0) for (const a of Object.values(g.attributes)) { const arr = a.array, s = a.itemSize; for (let i = 0; i < arr.length; i += 3 * s) for (let k = 0; k < s; k++) { const t = arr[i + s + k]; arr[i + s + k] = arr[i + 2 * s + k]; arr[i + 2 * s + k] = t; } }
    if (!lots.has(key)) lots.set(key, { mat, bare, geos: [] });
    lots.get(key)!.geos.push(g);
    m.removeFromParent(); m.geometry.dispose();
  }
  for (const { mat, bare, geos } of lots.values()) {
    const one = new THREE.Mesh(geos.length > 1 ? G.merge(geos) : geos[0], mat);
    if (geos.length > 1) for (const g of geos) g.dispose();
    if (bare) one.userData.noShadow = true;
    root.add(one);
  }
}

/** Figures in dots with a plain nought. The shared pattern has a stroke through it, as on a computer, and these signs had none. */
function figures(text: string): ReturnType<typeof dots> {
  const d = dots(text), stroke = new Set<number>();
  let x0 = 0;
  for (const ch of text) { if (ch === '0') for (const [x, y] of [[3, 2], [2, 3], [1, 4]]) stroke.add((x0 + x) * 10 + y); x0 += dots(ch).w + 1; }
  return { ...d, on: (x, y) => d.on(x, y) && !stroke.has(x * 10 + y) };
}

/** The pins of a mains plug, pointing along x from its body: two flat ones side by side in z, and the round one for the earth below them. */
function blades(w: number, h: number, d: number, mat: THREE.Material, p: V3): THREE.Group {
  return G.group(...[-1, 1].map((s) => G.box(w, h, d * 0.18, mat, [p[0], p[1] + h * 0.25, p[2] + s * d * 0.36], 0)), G.rod([p[0] - w / 2, p[1] - h * 0.55, p[2]], [p[0] + w / 2, p[1] - h * 0.55, p[2]], h * 0.22, mat, 5));
}

/** A spur gear lying in the plane of y and z, turning about x. `first` is where one of its teeth points, as an angle from +z towards +y. */
function gear(teeth: number, pitch: number, deep: number, thick: number, first = 0): THREE.BufferGeometry {
  const pts: P[] = [], tau = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) for (const [k, r] of [[-0.29, pitch - deep / 2], [-0.14, pitch + deep / 2], [0.14, pitch + deep / 2], [0.29, pitch - deep / 2]]) { const a = first + (i + k) * tau; pts.push([r * Math.cos(a), r * Math.sin(a)]); }
  // teeth are cut, not moulded: every face flat
  const geo = loft([{ x: -thick / 2, pts }, { x: thick / 2, pts }]).toNonIndexed();
  geo.computeVertexNormals();
  return geo;
}

/** Split-flap: six digit modules, HH MM SS, in one steel case. The top leaf of each falls forward to show the next numeral. */
export function splitFlap(): Built {
  const root = G.group();
  // The ten numerals are printed in five columns and two rows, and the next numeral is always one column on and one
  // row on, round the edges. Sliding the whole sheet by one place then moves every waiting leaf one numeral forward.
  const CW = 204, CH = 340, atlas = screen(CW * 5, CH * 2), g = atlas.ctx;
  g.fillStyle = '#17191b'; g.fillRect(0, 0, CW * 5, CH * 2);
  g.font = `800 ${CH * 0.98}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let n = 0; n < 10; n++) {
    const x = (n % 5) * CW, y = (1 - (n % 2)) * CH;
    g.save(); g.beginPath(); g.rect(x, y, CW, CH); g.clip();
    g.fillStyle = '#f3f1e9'; g.fillText(String(n), x + CW / 2, y + CH * 0.55);
    // the lower leaf hangs a little behind the upper one, in its shadow
    const shade = g.createLinearGradient(0, y + CH / 2, 0, y + CH * 0.56); shade.addColorStop(0, 'rgba(0,0,0,.34)'); shade.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = shade; g.fillRect(x, y + CH / 2, CW, CH * 0.06);
    g.fillStyle = '#000'; g.fillRect(x, y + CH / 2 - 2.5, CW, 5);
    g.restore();
  }
  atlas.tex.needsUpdate = true;

  const W = 0.5, H = 0.84, L = H / 2;
  const half = () => { const t = atlas.tex.clone(); t.repeat.set(0.2, 0.25); t.needsUpdate = true; return t; };
  const leaf = (t: THREE.Texture) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.62 });
  // A leaf is a rectangle with two round corners at its free edge and, at the hinge, a notch in each side that leaves
  // a small ear. The ears are the pivots: they sit in holes in the rims of the drum.
  const flap = (pose: 'up' | 'down' | 'behind') => {
    const o = eased([[-W / 2, 0], [W / 2, 0], [W / 2, 0.012], [W / 2 - 0.03, 0.012], [W / 2 - 0.03, 0.058], [W / 2, 0.058], [W / 2, L], [-W / 2, L], [-W / 2, 0.058], [-W / 2 + 0.03, 0.058], [-W / 2 + 0.03, 0.012], [-W / 2, 0.012]], [0, 0, 0, 0, 0, 0, 0.024, 0.024, 0, 0, 0, 0], 3);
    const geo = new THREE.ShapeGeometry(new THREE.Shape(o.map(([x, y]) => new THREE.Vector2(x, y))));
    if (pose === 'down') geo.rotateZ(Math.PI); else if (pose === 'behind') geo.rotateY(Math.PI);
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / W + 0.5, pose === 'up' ? pos.getY(i) / L : pose === 'down' ? 1 + pos.getY(i) / L : 1 - pos.getY(i) / L);
    return geo;
  };
  const xs = [-1.5, -0.97, -0.265, 0.265, 0.97, 1.5];
  const dark = M.dark(), pin = M.steel(), brass = M.brass(0), white = M.plastic(0xf3f1e9, 0.5);
  // Twenty leaves to a drum, each on two pins in the rim of the end plates. Two face the hall. Of the rest, the next six
  // stand in a sheaf behind the top one and lean on it, and the others hang where they fell. [height, depth] of each
  // hinge, and which way its leaf points from there.
  const RIM = 0.105, AXLE = -0.14, LEAF = L - 0.01, STOOD = 6;
  const hinge = (k: number): [number, number] => [RIM * Math.sin((k / 20) * Math.PI * 2), AXLE + RIM * Math.cos((k / 20) * Math.PI * 2)];
  const waiting = Array.from({ length: 18 }, (_, i) => {
    const k = i + 1, [hy, hz] = hinge(k);
    // a hanging leaf whose hinge is still high on the back of the drum lies against the ones hinged below it
    const tip: [number, number] = k <= STOOD ? [0.41, -0.006 - 0.012 * k] : [hy - LEAF, k < 10 ? hz + 0.0025 + 0.0045 * (10 - k) : hz];
    const len = Math.hypot(tip[0] - hy, tip[1] - hz);
    return { k, hy, hz, uy: (tip[0] - hy) / len, uz: (tip[1] - hz) / len };
  });
  // What is printed on them: the top half of a numeral on the face, the bottom half of the next on the back.
  const printed = (() => {
    const pos: number[] = [], nor: number[] = [], uv: number[] = [];
    for (const { k, hy, hz, uy, uz } of waiting) {
      for (const side of [1, -1]) {
        const ny = -uz * side, nz = uy * side, y0 = hy + ny * 0.0026, z0 = hz + nz * 0.0026, y1 = y0 + uy * LEAF, z1 = z0 + uz * LEAF;
        const n = (side > 0 ? k : k + 1) % 10, u0 = (n % 5) / 5, v0 = (n % 2) / 2 + 0.25, v1 = v0 + side * 0.25;
        const a = [-W / 2, y0, z0, u0, v0], b = [W / 2, y0, z0, u0 + 0.2, v0], c = [W / 2, y1, z1, u0 + 0.2, v1], d = [-W / 2, y1, z1, u0, v1];
        for (const p of side > 0 ? [a, b, c, a, c, d] : [a, d, c, a, c, b]) { pos.push(p[0], p[1], p[2]); nor.push(0, ny, nz); uv.push(p[3], p[4]); }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    return geo;
  })();
  // What turns the drum: a small motor above and behind it, where it can be seen from the hall side, and a train of
  // three wheels down the outer side of the module, where there is room: a pinion on the motor, an idler on a stub
  // in the partition and a wheel on the spindle. The pinion turns three times for one turn of the drum.
  const MESH = 1.83, R1 = 0.1275, R2 = 0.1133, R3 = 0.0425, at = (r: number): [number, number] => [r * Math.sin(MESH), AXLE + r * Math.cos(MESH)];
  const IDLER = at(R1 + R2), MOTOR = at(R1 + 2 * R2 + R3);
  const wheels = new Swarm(G.merge([gear(18, R1, 0.016, 0.018, MESH), new THREE.CylinderGeometry(0.032, 0.032, 0.05, 14).rotateZ(Math.PI / 2)]), brass, xs.length);
  const idlers = new Swarm(gear(16, R2, 0.016, 0.018, MESH + Math.PI + Math.PI / 16), brass, xs.length);
  const pinions = new Swarm(gear(6, R3, 0.016, 0.022, MESH + Math.PI), brass, xs.length);
  const pins = new Swarm(new THREE.CylinderGeometry(0.006, 0.006, 0.03, 6).rotateZ(Math.PI / 2), pin, xs.length * 40);
  const sheaf = new Swarm(new THREE.BoxGeometry(W, LEAF, 0.004).translate(0, LEAF / 2, 0), M.plastic(0x1b1d1f, 0.7), xs.length * waiting.length);
  const leaves = G.group();
  leaves.userData.loose = true;
  const up = flap('up'), down = flap('down'), behind = flap('behind');
  const insulation = M.plastic(0x4d2019, 0.75);
  const mods = xs.map((x, n) => {
    const tex = { top: half(), bot: half(), front: half(), back: half(), fan: atlas.tex.clone() };
    tex.fan.wrapS = tex.fan.wrapT = THREE.RepeatWrapping; tex.fan.needsUpdate = true;
    const top = new THREE.Mesh(up, leaf(tex.top)), bot = new THREE.Mesh(down, leaf(tex.bot));
    top.position.x = bot.position.x = x;
    const pivot = G.group(new THREE.Mesh(up, leaf(tex.front)), new THREE.Mesh(behind, leaf(tex.back)));
    pivot.children[1].position.z = -0.002;
    pivot.position.set(x, 0, 0.004);
    const prints = new THREE.Mesh(printed, leaf(tex.fan));
    prints.position.x = x;
    leaves.add(top, bot, pivot, prints);
    // the drum: a spindle between two end plates
    root.add(G.rod([x - 0.262, 0, AXLE], [x + 0.262, 0, AXLE], 0.022, pin), new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.012, 28).rotateZ(Math.PI / 2).translate(x - 0.256, 0, AXLE), pin), new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.012, 28).rotateZ(Math.PI / 2).translate(x + 0.256, 0, AXLE), pin));
    waiting.forEach((l, i) => sheaf.put(n * waiting.length + i, x, l.hy, l.hz, Math.atan2(l.uz, l.uy), 0, 0));
    for (let k = 0; k < 20; k++) for (const end of [0, 1]) { const [hy, hz] = hinge(k); pins.put(n * 40 + k * 2 + end, x + (end ? 0.256 : -0.256), hy, hz); }
    // the two fingers that hold each leaf up until the drum has carried its hinge far enough round
    root.add(G.box(0.022, 0.06, 0.016, pin, [x - 0.2, 0.427, 0.015], 0.004), G.box(0.022, 0.06, 0.016, pin, [x + 0.2, 0.427, 0.015], 0.004));
    const o = n % 2 ? 1 : -1, gx = x + o * 0.292;
    root.add(G.cyl(0.045, 0.19, pin, [x + o * 0.13, MOTOR[0], MOTOR[1]], 16).rotateZ(Math.PI / 2), G.cyl(0.047, 0.03, dark, [x + o * 0.03, MOTOR[0], MOTOR[1]], 16).rotateZ(Math.PI / 2), G.rod([x + o * 0.22, MOTOR[0], MOTOR[1]], [x + o * 0.305, MOTOR[0], MOTOR[1]], 0.01, pin, 8));
    // Bridge the gap between the wheel boss and drum flange.
    // Two split bands hold the motor down against the mounting shelf.
    root.add(G.rod([x + o * 0.25, 0, AXLE], [gx, 0, AXLE], 0.022, pin, 16));
    for (const offset of [0.07, 0.19]) {
      const cx = x + o * offset;
      const strap = new THREE.LatheGeometry([[0.045, -0.01], [0.049, -0.01], [0.049, 0.01], [0.045, 0.01], [0.045, -0.01]]
        .map(([r, y]) => new THREE.Vector2(r, y)), 24, 0, Math.PI).rotateZ(Math.PI / 2);
      root.add(new THREE.Mesh(strap.translate(cx, MOTOR[0], MOTOR[1]), brass));
      for (const side of [-1, 1]) root.add(G.box(0.019, 0.05, 0.004, brass,
        [cx, MOTOR[0] - 0.024, MOTOR[1] + side * 0.047], 0));
    }
    // Insulated tails loop from the brush terminals to the backplane.
    for (const s of [-1, 1]) root.add(G.wire([[x + o * 0.01, MOTOR[0] + s * 0.02, MOTOR[1]],
      [x - o * 0.045, MOTOR[0] + s * 0.026, MOTOR[1] - 0.04],
      [x - o * 0.065, MOTOR[0] + s * 0.024, -0.33]], 0.005, s > 0 ? insulation : dark, false, 4));
    root.add(G.box(0.04, 0.07, 0.03, dark, [x - o * 0.065, MOTOR[0], -0.331], 0), G.box(0.012, 0.012, 0.006, brass, [x - o * 0.065, MOTOR[0] + 0.022, -0.314], 0), G.box(0.012, 0.012, 0.006, brass, [x - o * 0.065, MOTOR[0] - 0.022, -0.314], 0));
    // the motor lies on a shelf folded out of the back, and the idler runs on a stub from the partition
    root.add(G.box(0.2, 0.012, MOTOR[1] + 0.385, dark, [x + o * 0.13, MOTOR[0] - 0.051, (MOTOR[1] - 0.305) / 2], 0), G.rod([gx - o * 0.02, IDLER[0], IDLER[1]], [x + o * 0.34, IDLER[0], IDLER[1]], 0.012, pin, 8));
    root.add(G.box(0.012, 0.03, 0.02, brass, [x + o * 0.01, MOTOR[0] + 0.02, MOTOR[1]], 0), G.box(0.012, 0.03, 0.02, brass, [x + o * 0.01, MOTOR[0] - 0.02, MOTOR[1]], 0));
    return { tex, pivot, gx, shown: -1, next: -1, p: 1, steps: 0 };
  });
  // `leavesOn` is how many leaves the drum has turned past, and may be part of one
  const turn = (i: number, gx: number, leavesOn: number) => {
    const a = (leavesOn % 20) * (Math.PI / 10);
    wheels.put(i, gx, 0, AXLE, a, 0, 0); idlers.put(i, gx, IDLER[0], IDLER[1], -a * 1.125, 0, 0); pinions.put(i, gx, MOTOR[0], MOTOR[1], 3 * a, 0, 0);
  };
  mods.forEach((m, i) => turn(i, m.gx, 0));
  pins.done(); sheaf.done(); wheels.done(); idlers.done(); pinions.done();
  root.add(leaves, pins.mesh, sheaf.mesh, wheels.mesh, idlers.mesh, pinions.mesh);
  // One case of folded steel, open above so that the drums show: a back, a floor, a partition between every two
  // modules, and a frame round the windows. The bar across the top of the windows carries the fingers, and is kept
  // slim so that the sheaves can be seen over it.
  const CWID = 3.72, CHT = 1.06;
  root.add(G.box(CWID, CHT, 0.03, dark, [0, 0, -0.36]), G.box(CWID, 0.03, 0.44, dark, [0, -CHT / 2, -0.15]), G.box(CWID + 0.06, 0.05, 0.5, pin, [0, -CHT / 2 - 0.04, -0.15]));
  for (const x of [-CWID / 2, -1.235, -0.6175, 0, 0.6175, 1.235, CWID / 2]) root.add(G.box(0.03, CHT, 0.44, dark, [x, 0, -0.15]));
  for (const x of [-CWID / 2, -0.6175, 0.6175, CWID / 2]) root.add(G.box(0.075, CHT, 0.02, dark, [x, 0, 0.065], 0.006));
  root.add(G.box(CWID, 0.04, 0.03, dark, [0, 0.447, 0.036], 0.006), G.box(CWID + 0.03, 0.075, 0.055, dark, [0, -CHT / 2 + 0.0375, 0.0475], 0.008));
  for (const x of [-0.6175, 0.6175]) for (const y of [0.16, -0.16]) root.add(G.cyl(0.036, 0.016, white, [x, y, 0.083], 20).rotateX(Math.PI / 2));
  // One loom along the back, through a bush in every partition, links the six terminal blocks to the gland.
  root.add(G.rod([-1.6, MOTOR[0] - 0.056, -0.338], [1.6, MOTOR[0] - 0.056, -0.338], 0.009, insulation, 4), G.rod([1.05, MOTOR[0] - 0.056, -0.338], [1.05, -0.31, -0.338], 0.009, insulation, 4));
  for (const x of [-1.235, -0.6175, 0, 0.6175, 1.235]) root.add(G.box(0.04, 0.034, 0.026, pin, [x, MOTOR[0] - 0.056, -0.338], 0));
  // the back comes off for service: a pressed cover on ten screws, and the maker's plate
  root.add(G.box(CWID - 0.3, CHT - 0.24, 0.014, dark, [0, 0, -0.38], 0.006), G.box(0.34, 0.13, 0.006, pin, [1.4, -0.12, -0.389], 0));
  for (const x of [-1.62, -0.81, 0, 0.81, 1.62]) for (const y of [-0.36, 0.36]) root.add(G.cyl(0.02, 0.01, pin, [x, y, -0.39], 10).rotateX(Math.PI / 2));
  // the ends are screwed to the folded edges of the back and the floor
  for (const s of [-1, 1]) for (const [y, z] of [[0.46, -0.3], [-0.46, -0.3], [-0.46, 0], [0, -0.3], [0.46, 0], [0, 0]]) root.add(G.cyl(0.018, 0.01, pin, [s * (CWID / 2 + 0.017), y, z], 10).rotateZ(Math.PI / 2));
  // the supply and signal lead: out of the back through a gland, down behind the shelf and into the foot of one tube
  root.add(G.cyl(0.036, 0.05, pin, [1.05, -0.3, -0.4], 10).rotateX(Math.PI / 2), G.wire([[1.05, -0.3, -0.4], [1.05, -0.33, -0.47], [1.08, -0.6, -0.475], [1.2, -0.88, -0.42], [1.3, -0.95, -0.33], [1.3, -0.985, -0.31]], 0.018, M.rubber(), false, 6), G.cyl(0.032, 0.03, pin, [1.3, -0.97, -0.31], 10));
  for (const x of [-1.6, -0.6, 0.6, 1.6]) for (const z of [0.0705, -0.3785]) root.add(G.box(0.12, 0.08, 0.008, pin, [x, -CHT / 2 + 0.005, z], 0), G.cyl(0.014, 0.01, brass, [x, -CHT / 2 + 0.022, z + Math.sign(z) * 0.006], 6).rotateX(Math.PI / 2));
  // two tubes carry it, flanged under the shelf and bolted down through their foot plates
  for (const x of [-1.3, 1.3]) {
    root.add(G.cyl(0.042, 0.4, pin, [x, -CHT / 2 - 0.26, -0.15], 20), G.cyl(0.085, 0.022, pin, [x, -CHT / 2 - 0.076, -0.15], 20), G.cyl(0.07, 0.03, pin, [x, -CHT / 2 - 0.44, -0.15], 20), G.rbox(0.36, 0.04, 0.6, 0.015, pin, [x, -CHT / 2 - 0.47, -0.1]));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(G.cyl(0.022, 0.016, pin, [x + sx * 0.13, -CHT / 2 - 0.445, -0.1 + sz * 0.24], 6));
  }
  fuse(root);

  const set = (t: THREE.Texture, d: number, top = false) => { t.offset.set((d % 5) / 5, (d % 2) / 2 + (top ? 0.25 : 0)); };
  let last = 0;
  return {
    root, inDark: 'vanishes', view: [22, 12], zoom: 1.12,
    views: {
      // a seat in the hall, low and to one side, so that the board is overhead as it is in a station
      hall: { room: true, at: [2.3, 0, 2.1], to: [0.4, 0.2, 0], fov: 52 },
      flaps: { at: [2.3, 1.25, 1.05], to: [1.4, 0.15, -0.05] },
    },
    update: ({ t }) => {
      const dt = THREE.MathUtils.clamp(t - last, 0, 0.1); last = t;
      const d = now().digits;
      mods.forEach((m, i) => {
        if (m.shown < 0) { m.shown = m.next = d[i]; set(m.tex.top, d[i], true); set(m.tex.front, d[i], true); set(m.tex.bot, d[i]); set(m.tex.back, d[i]); set(m.tex.fan, d[i]); }
        if (m.p >= 1 && d[i] !== m.shown) {
          m.next = d[i]; m.p = 0; m.steps++;
          // every leaf that is waiting is now one place nearer the front
          set(m.tex.top, m.next, true); set(m.tex.back, m.next); set(m.tex.front, m.shown, true); set(m.tex.bot, m.shown); set(m.tex.fan, m.next);
        }
        if (m.p < 1) {
          m.p = Math.min(1, m.p + dt / 0.3);
          m.pivot.rotation.x = Math.PI * m.p * m.p;
          if (m.p >= 1) { m.shown = m.next; set(m.tex.bot, m.shown); set(m.tex.front, m.shown, true); m.pivot.rotation.x = 0; }
          // the motor turns the drum one leaf on
          turn(i, m.gx, m.steps - 1 + m.p);
          wheels.mesh.instanceMatrix.needsUpdate = idlers.mesh.instanceMatrix.needsUpdate = pinions.mesh.instanceMatrix.needsUpdate = true;
        }
      });
    },
  };
}

/** Flip-disc: a board of two-faced discs, each turned over by a magnetic pulse and then left alone. */
export function flipDisc(): Built {
  const root = G.group();
  const COLS = 29, ROWS = 9, P = 0.1, N = COLS * ROWS, D = Math.SQRT1_2;
  // One disc, drawn as one thing in four colours: a yellow face, a black back and rim, the ends of the wire it turns
  // on. The small magnet it carries is inside.
  const YELLOW = 0xf2d21b, BLACK = 0x101112, WIRE = 0x9aa0a6;
  // The notch in its edge is there to pass one post of the magnet: it goes round the post on its way over, and the
  // whole side of the disc comes to rest on the other post.
  const makeDisc = (seg: number) => {
    const R = 0.044, NR = 0.0115, half = 2 * Math.asin(NR / (2 * R)), mid = -Math.PI / 4, edge: P[] = [];
    for (let i = 0; i <= seg; i++) { const a = mid + half + (i / seg) * (Math.PI * 2 - 2 * half); edge.push([R * Math.cos(a), R * Math.sin(a)]); }
    for (let i = 1; i < 4; i++) { const a = mid - Math.PI / 2 - 0.13 - (i / 4) * (Math.PI - 0.26); edge.push([R * Math.cos(mid) + NR * Math.cos(a), R * Math.sin(mid) + NR * Math.sin(a)]); }
    const face = new THREE.ShapeGeometry(new THREE.Shape(edge.map(([x, y]) => new THREE.Vector2(x, y))));
    const rim: V3[][] = edge.map((p, i) => { const q = edge[(i + 1) % edge.length]; return [[p[0], p[1], -0.0015], [q[0], q[1], -0.0015], [q[0], q[1], 0.0015], [p[0], p[1], 0.0015]]; });
    const back = face.clone().rotateY(Math.PI); back.rotateZ(Math.PI / 2);
    const parts = [
      tinted(face.clone().translate(0, 0, 0.0015), YELLOW), tinted(back.translate(0, 0, -0.0015), BLACK), tinted(faceted(rim), BLACK),
      ...[-1, 1].map((s) => tinted(new THREE.CylinderGeometry(0.0018, 0.0018, 0.014, 4, 1, true).rotateZ(-Math.PI / 4).translate(s * 0.048 * D, s * 0.048 * D, 0), WIRE)),
    ];
    face.dispose();
    const out = G.merge(parts);
    for (const p of parts) p.dispose();
    return out;
  };
  const disc = makeDisc(24), discLo = makeDisc(12);
  const paint = M.plastic(0xffffff, 0.6); paint.vertexColors = true;
  const discs = new Swarm(disc, paint, N);
  const discsLo = new THREE.InstancedMesh(discLo, paint, N);
  const ang = new Float32Array(N).fill(Math.PI);
  const tgt = new Float32Array(N).fill(Math.PI);
  // Each disc turns on a wire that runs corner to corner, in two small bearing posts. On the other two corners, just
  // under its rim, stand the two ends of an iron core, each wound with its coil. A pulse through the coils magnetises
  // the core one way or the other, the magnet on the disc is drawn over to match, and the core stays magnetised.
  const AXLE = new THREE.Vector3(1, 1, 0).normalize();
  const pos = (c: number, r: number): V3 => [(c - (COLS - 1) / 2) * P, ((ROWS - 1) / 2 - r) * P, 0];
  const turned = (pts: P[]) => new THREE.LatheGeometry(pts.map(([r, z]) => new THREE.Vector2(r, z)), 12).rotateX(Math.PI / 2);
  const PR = 0.0385 * D;
  const stator = G.merge([-1, 1].flatMap((s) => [
    // The core stands up under the edge of the disc, with its winding below, where the disc hides it from the street.
    tinted(turned([[0.0088, -0.0145], [0.0088, -0.0085], [0.0055, -0.0085], [0.0055, -0.0025]]), 0x7a4524), tinted(new THREE.CircleGeometry(0.0055, 6).translate(0, 0, -0.0025), WIRE),
  ].map((g) => g.translate(s * PR, -s * PR, 0)).concat(tinted(new THREE.BoxGeometry(0.011, 0.011, 0.022).rotateZ(Math.PI / 4).translate(s * 0.038, s * 0.038, -0.004), 0x1b1c1e))));
  const works = new Swarm(stator, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.7 }), N);
  for (let i = 0; i < N; i++) {
    const [x, y] = pos(i % COLS, Math.floor(i / COLS));
    discs.spin(i, x, y, 0, AXLE, Math.PI);
    works.put(i, x, y, 0);
  }
  discs.done(); works.done();
  discsLo.instanceMatrix = discs.mesh.instanceMatrix;
  discsLo.boundingBox = discs.mesh.boundingBox?.clone() ?? null;
  discsLo.boundingSphere = discs.mesh.boundingSphere?.clone() ?? null;
  discsLo.frustumCulled = false;
  discsLo.userData.noShadow = true;
  const discsLod = new THREE.LOD();
  discsLod.addLevel(discs.mesh, 0); discsLod.addLevel(discsLo, 2.4);
  const BW = COLS * P, BH = ROWS * P;
  const steel = M.steel(), dark = M.dark(), black = M.black(), rubber = M.rubber();
  const bare = (geo: THREE.BufferGeometry, mat: THREE.Material, p: V3) => { const m = new THREE.Mesh(geo, mat); m.position.set(p[0], p[1], p[2]); return m; };
  root.add(discsLod, works.mesh, G.box(BW + 0.06, BH + 0.06, 0.03, black, [0, 0, -0.03], 0.004));
  // A rain hood over the moving discs, with a turned-down drip edge and end cheeks.
  root.add(G.box(BW + 0.14, 0.018, 0.175, dark, [0, BH / 2 + 0.038, 0.16], 0),
    G.box(BW + 0.14, 0.024, 0.012, rubber, [0, BH / 2 + 0.023, 0.242], 0));
  for (const s of [-1, 1]) root.add(G.box(0.014, BH + 0.06, 0.14, dark, [s * (BW / 2 + 0.027), 0, 0.15], 0));
  // it hangs from the frame by four tabs, a screw in each, and two more tabs hold the outside of each cheek
  for (const x of [-1.2, -0.4, 0.4, 1.2]) root.add(G.box(0.12, 0.052, 0.006, dark, [x, BH / 2 + 0.07, 0.083], 0), G.cyl(0.011, 0.008, steel, [x, BH / 2 + 0.076, 0.088], 8).rotateX(Math.PI / 2));
  for (const s of [-1, 1]) for (const y of [-0.3, 0.22]) root.add(G.box(0.05, 0.1, 0.006, dark, [s * (BW / 2 + 0.058), y, 0.083], 0), G.cyl(0.011, 0.008, steel, [s * (BW / 2 + 0.062), y, 0.088], 8).rotateX(Math.PI / 2));
  // Weatherproof housing, as on the front of a bus: a frame of aluminium section screwed to a steel box.
  root.add(G.bezel(BW + 0.26, BH + 0.26, BW + 0.04, BH + 0.04, 0.012, 0.14, steel, [0, 0, 0.01], 0.04, 0.014), G.rbox(BW + 0.22, BH + 0.22, 0.2, 0.03, dark, [0, 0, -0.14]));
  for (const x of [-1.525, -0.55, 0.55, 1.525]) for (const y of [-0.525, 0.525]) root.add(bare(new THREE.CylinderGeometry(0.017, 0.017, 0.006, 10).rotateX(Math.PI / 2), dark, [x, y, 0.082]));
  // The back opens for service: a door on two hinges with two quarter-turn catches, louvres to let the damp out,
  // the maker's plate, and the lead out through a gland underneath and down into the foot of one post.
  root.add(G.box(2.3, 0.8, 0.012, M.enamel(0x4a5056), [0, 0, -0.246], 0.004), G.box(0.3, 0.1, 0.004, steel, [0.35, -0.3, -0.254], 0));
  for (let i = 0; i < 6; i++) root.add(G.box(1.1, 0.022, 0.008, black, [-0.3, 0.2 - i * 0.056, -0.254], 0));
  for (const x of [-0.8, 0.8]) {
    root.add(bare(new THREE.CylinderGeometry(0.016, 0.016, 0.2, 8).rotateZ(Math.PI / 2), steel, [x, 0.408, -0.25]), bare(new THREE.CylinderGeometry(0.032, 0.032, 0.012, 12).rotateX(Math.PI / 2), steel, [x, -0.34, -0.256]), G.box(0.012, 0.05, 0.01, steel, [x, -0.34, -0.264], 0));
  }
  root.add(bare(new THREE.CylinderGeometry(0.034, 0.034, 0.05, 10), steel, [0.84, -BH / 2 - 0.13, -0.17]), G.wire([[0.84, -BH / 2 - 0.15, -0.17], [0.84, -BH / 2 - 0.27, -0.2], [0.9, -BH / 2 - 0.4, -0.2], [0.93, -BH / 2 - 0.475, -0.16]], 0.018, rubber), bare(new THREE.CylinderGeometry(0.03, 0.03, 0.016, 10), rubber, [0.93, -BH / 2 - 0.468, -0.16]));
  for (const x of [-1, 1]) {
    root.add(bare(new THREE.CylinderGeometry(0.035, 0.035, 0.37, 16, 1, true), steel, [x, -BH / 2 - 0.295, -0.12]), bare(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 16), steel, [x, -BH / 2 - 0.12, -0.12]));
    root.add(bare(new THREE.LatheGeometry([[0.2, 0], [0.2, 0.024], [0.19, 0.034], [0, 0.034]].map(([r, y]) => new THREE.Vector2(r, y)), 32), steel, [x, -BH / 2 - 0.5075, -0.12]));
    for (let k = 0; k < 4; k++) root.add(bare(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 6), steel, [x + Math.cos(k * Math.PI / 2 + 0.785) * 0.15, -BH / 2 - 0.468, -0.12 + Math.sin(k * Math.PI / 2 + 0.785) * 0.15]));
  }
  fuse(root);
  let last = 0, first = true, stamp = '', d = figures('');
  return {
    root, inDark: 'vanishes', view: [20, 8], zoom: 1.06,
    views: { night: { room: true, at: [-2.3, 0, 2.1], to: [-0.4, 0.15, 0], fov: 52 },
      kerb: { room: true, at: [-2.3, 0, 2.1], to: [-0.4, 0.15, 0], fov: 52 },
      discs: { at: [-1.5, -0.62, 0.62], to: [-1, -0.28, 0] },
    },
    update: ({ t }) => {
      const dt = Math.min(0.1, t - last); last = t;
      const n = now();
      if (n.hhmm !== stamp) { stamp = n.hhmm; d = figures(stamp); }
      // one disc a second from the left. The row is full at half a minute, goes black and fills again
      const bar = (n.s % 30) + 1;
      let moved = false;
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        const lit = r === ROWS - 1 ? c < bar : r >= 1 && d.on(c - 2, r - 1);
        tgt[i] = lit ? 0 : Math.PI;
        if (first) ang[i] = tgt[i] + 0.002; // the board is already showing the time when the visitor arrives
        const dlt = tgt[i] - ang[i];
        if (Math.abs(dlt) > 0.001) {
          // discs snap over quickly, columns a moment apart, the way a real board ripples
          const step = Math.sign(dlt) * Math.min(Math.abs(dlt), dt * (24 + 5 * (c % 5)));
          ang[i] += step; moved = true;
          discs.spin(i, (c - (COLS - 1) / 2) * P, ((ROWS - 1) / 2 - r) * P, 0, AXLE, ang[i]);
        }
      }
      if (moved) discs.mesh.instanceMatrix.needsUpdate = true;
      first = false;
    },
  };
}

/** Mechanical television: a spinning disc with thirty holes in a spiral, a neon lamp behind it and a lens in front. */
export function nipkow(): Built {
  const root = G.group();
  // A picture is as high as two neighbouring holes are apart, and as wide as the spiral steps in over one turn. For an
  // upright picture of seven by three the spiral is therefore shallow and the picture on the disc is small.
  const CY = 1.3, LX = 0.89, LZ = -0.25;
  const lines = 30, windowHeight = (2 * Math.PI * LX) / lines, windowWidth = (windowHeight * 3) / 7, pitch = windowWidth / lines;
  const face = screen(1024, 1024);
  const g = face.ctx;
  g.fillStyle = '#a4aab0'; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = 'rgba(0,0,0,.07)'; g.lineWidth = 1;
  for (let r = 60; r < 512; r += 7) { g.beginPath(); g.arc(512, 512, r, 0, 7); g.stroke(); }
  face.tex.needsUpdate = true;
  // The holes are cut through the sheet, so they stay square however close the visitor comes.
  // Thirty of them, each one line nearer the centre than the last: one turn of the disc is one picture.
  const sheet = new THREE.Shape(); sheet.absarc(0, 0, 0.996, 0, Math.PI * 2, false);
  for (let i = 0; i < lines; i++) {
    // At the centreline of the hood, adjacent apertures scan contiguous strips.
    const a = i * 2 * Math.PI / lines, r = LX + windowWidth / 2 - (i + 0.5) * pitch;
    // drawn a little larger than one line, or they could not be seen from across the room
    const h = 0.0042, hole = new THREE.Path();
    // each hole is square to its own radius
    [[-h, -h], [h, -h], [h, h], [-h, h]].forEach(([u, v], n) => { const x = (r + u) * Math.cos(a) - v * Math.sin(a), y = (r + u) * Math.sin(a) + v * Math.cos(a); if (n) hole.lineTo(x, y); else hole.moveTo(x, y); });
    hole.closePath(); sheet.holes.push(hole);
  }
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2, hole = new THREE.Path(); hole.absarc(Math.cos(a) * 0.371, Math.sin(a) * 0.371, 0.121, 0, Math.PI * 2, true); sheet.holes.push(hole); }
  // Punch the holes through both faces, retaining the thin walls seen edge-on.
  const cut = new THREE.ExtrudeGeometry(sheet, { depth: 0.003, bevelEnabled: false, curveSegments: 28 }).translate(0, 0, -0.0015);
  const uv = cut.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.5 + 0.5, uv.getY(i) * 0.5 + 0.5);
  const plate = new THREE.MeshStandardMaterial({ map: face.tex, metalness: 0.8, roughness: 0.34 });
  const steel = M.steel(), brass = M.brass(2), black = M.black(), japan = M.enamel(0x15171a), bakelite = M.plastic(0x2b1c14, 0.32), copper = M.copper(0), fibre = M.plastic(0x6b4a30, 0.8);
  const part = (geo: THREE.BufferGeometry, mat: THREE.Material, p?: V3) => { const m = new THREE.Mesh(geo, mat); if (p) m.position.set(p[0], p[1], p[2]); return m; };
  // a shape turned about the shaft, which runs front to back: [radius, distance along the shaft]
  const spun = (pts: P[], seg: number) => new THREE.LatheGeometry(pts.map(([r, z]) => new THREE.Vector2(r, z)), seg).rotateX(Math.PI / 2);
  // What turns: the sheet with its rolled edge, clamped by six screws between the flanges of a brass boss, and behind
  // it on the same shaft an iron wheel with thirty teeth, one for each line of the picture.
  const disc = G.group(
    new THREE.Mesh(cut, plate), part(new THREE.TorusGeometry(1.0, 0.006, 5, 48), steel),
    part(spun([[0.05, -0.075], [0.09, -0.075], [0.09, -0.012], [0.16, -0.012], [0.16, 0.012], [0.075, 0.012], [0.075, 0.035], [0.05, 0.045], [0.05, -0.075]], 24), brass),
    part(gear(lines, 0.2, 0.034, 0.03).rotateY(Math.PI / 2), steel, [0, 0, -0.13]),
  );
  for (let k = 0; k < 6; k++) disc.add(part(new THREE.CylinderGeometry(0.013, 0.013, 0.011, 6).rotateX(Math.PI / 2), steel, [Math.cos(k * Math.PI / 3) * 0.125, Math.sin(k * Math.PI / 3) * 0.125, 0.0175]));
  // Bush the gap between the central bore and the narrower drive spindle.
  disc.add(part(spun([[0.03, -0.09], [0.05, -0.09], [0.05, 0.035], [0.059, 0.035],
    [0.059, 0.045], [0.03, 0.045], [0.03, -0.09]], 20), steel));
  for (let k = 0; k < 6; k++) disc.add(part(new THREE.CylinderGeometry(0.018, 0.018, 0.003, 18)
    .rotateX(Math.PI / 2), brass, [Math.cos(k * Math.PI / 3) * 0.125, Math.sin(k * Math.PI / 3) * 0.125, 0.0135]));
  // The spindle and its retaining nut turn with the clamped sheet.
  disc.add(G.rod([0, 0, -0.14], [0, 0, 0.07], 0.03, steel, 16),
    part(spun([[0.03, 0.045], [0.05, 0.045], [0.05, 0.065], [0.035, 0.08], [0, 0.08]], 6), steel));
  fuse(disc);
  disc.userData.loose = true;
  disc.name = 'Nipkow disc';
  disc.position.set(0, CY, 0);
  root.add(disc);
  // baseboard and feet
  const oak = M.wood(0x6e4a2a), rubber = M.rubber();
  root.add(G.rbox(2.6, 0.12, 1.1, 0.03, oak, [0, 0.06, -0.05]));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(part(new THREE.CylinderGeometry(0.06, 0.07, 0.04, 14), rubber, [sx * 1.19, -0.02, -0.05 + sz * 0.44]));
  // The motor: a japanned shell between two end bells, brush caps at the back, on a cast pedestal bolted to the board.
  // Its speed is set by hand. The toothed wheel on its shaft runs between two coils fed with the picture signal, which
  // pull it into step with the disc at the sending end: that is all that holds the picture still.
  const shell = part(spun([[0, -0.56], [0.1, -0.56], [0.165, -0.535], [0.185, -0.48], [0.185, -0.47], [0.2, -0.47], [0.2, -0.22], [0.185, -0.22], [0.185, -0.21], [0.165, -0.165], [0.1, -0.14], [0.06, -0.14], [0.06, -0.1], [0, -0.1]], 28), japan, [0, CY, 0]);
  root.add(shell);
  root.add(G.profile(eased([[-0.54, 0.17], [-0.14, 0.17], [-0.14, 0.21], [-0.22, 0.27], [-0.26, 0.9], [-0.21, CY - 0.13], [-0.47, CY - 0.13], [-0.42, 0.9], [-0.46, 0.27], [-0.54, 0.21]], [0.01, 0.01, 0.01, 0.05, 0.1, 0, 0, 0.1, 0.05, 0.01], 3), 0.26, japan, undefined, 0.02), G.box(0.5, 0.05, 0.46, japan, [0, 0.145, -0.34], 0.012));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) root.add(part(new THREE.CylinderGeometry(0.024, 0.024, 0.02, 6), steel, [sx * 0.2, 0.18, -0.34 + sz * 0.18]));
    root.add(part(new THREE.CylinderGeometry(0.036, 0.036, 0.06, 12).rotateZ(Math.PI / 2), bakelite, [sx * 0.2, CY, -0.5]));
    // one coil of the synchroniser: copper on a fibre bobbin, on an iron core that ends just short of the teeth
    root.add(G.box(0.2, 0.05, 0.05, steel, [sx * 0.335, CY, -0.13], 0.004), part(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 18).rotateZ(Math.PI / 2), copper, [sx * 0.34, CY, -0.13]));
    for (const e of [0.285, 0.395]) root.add(part(new THREE.CylinderGeometry(0.071, 0.071, 0.012, 18).rotateZ(Math.PI / 2), fibre, [sx * e, CY, -0.13]));
    root.add(G.box(0.03, 0.05, 0.11, steel, [sx * 0.43, CY, -0.17], 0.004));
  }
  // the coils hang from a band clamped round the nose of the motor, and the maker's plate follows the shell
  root.add(part(new THREE.CylinderGeometry(0.206, 0.206, 0.034, 24, 1, true).rotateX(Math.PI / 2), steel, [0, CY, -0.24]), part(new THREE.CylinderGeometry(0.2025, 0.2025, 0.08, 6, 1, true, Math.PI - 0.32, 0.64).rotateX(Math.PI / 2), brass, [0, CY, -0.37]));
  for (const sx of [-1, 1]) root.add(G.box(0.26, 0.05, 0.022, steel, [sx * 0.32, CY, -0.215], 0.004));
  // The neon lamp stands behind the right-hand edge of the disc. Its cathode is a flat plate, a little larger than the
  // picture, that glows all over, and the brightness of that glow is the picture signal. A wire frame in front of the
  // plate is the anode.
  const img = screen(120, 280);
  const bulb = G.lathe([[0.05, -0.34], [0.055, -0.3], [0.1, -0.24], [0.135, -0.17], [0.14, -0.1], [0.14, 0.17], [0.13, 0.23], [0.09, 0.28], [0.04, 0.305], [0, 0.31]], M.bulb(0xa9bab6, 0.75, 0x2a0e04), 28, true);
  bulb.position.set(LX, CY, LZ);
  root.add(bulb, G.plane(0.17, 0.27, M.glow(0xff5a1e, 0.6), [LX, CY, -0.18]), G.box(0.18, 0.28, 0.008, steel, [LX, CY, -0.186], 0));
  // the glow creeps round to the back of the plate as well, much weaker
  const behind = G.plane(0.17, 0.27, M.glow(0xff5a1e, 0.16), [LX, CY, -0.191]); behind.rotation.y = Math.PI; root.add(behind);
  root.add(G.wire([[LX - 0.08, CY - 0.14, -0.166], [LX + 0.08, CY - 0.14, -0.166], [LX + 0.08, CY + 0.14, -0.166], [LX - 0.08, CY + 0.14, -0.166]], 0.005, steel, true, 4));
  for (const sx of [-1, 1]) root.add(G.rod([LX + sx * 0.03, CY - 0.139, -0.186 + (sx > 0 ? 0.02 : 0)], [LX + sx * 0.025, CY - 0.34, LZ], 0.005, steel, 5));
  root.add(part(new THREE.CylinderGeometry(0.028, 0.036, 0.1, 12), M.glass(0xb9c9c6, 0.3, 0.6), [LX, CY - 0.29, LZ]));
  // its cap, the holder it plugs into, and a pillar from the board, screwed down by its foot
  root.add(G.cyl(0.065, 0.08, bakelite, [LX, CY - 0.375, LZ], 20), part(new THREE.CylinderGeometry(0.068, 0.068, 0.018, 20), brass, [LX, CY - 0.35, LZ]), G.cyl(0.095, 0.06, bakelite, [LX, CY - 0.44, LZ], 20, 0.082));
  root.add(G.rod([LX, 0.12, LZ], [LX, CY - 0.46, LZ], 0.026, steel, 10), part(new THREE.CylinderGeometry(0.09, 0.095, 0.02, 16), steel, [LX, 0.13, LZ]));
  for (let k = 0; k < 3; k++) root.add(part(new THREE.CylinderGeometry(0.012, 0.012, 0.01, 6), brass, [LX + 0.065 * Math.cos(k * 2.09 + 0.5), 0.143, LZ + 0.065 * Math.sin(k * 2.09 + 0.5)]));
  // What the eye sees through the lens is the small picture on the disc, enlarged. It is drawn at that size on the mask,
  // at the back of the hood, where it can be seen through the lens and from nowhere else.
  root.add(G.plane(0.27, 0.63, M.lit(img, 1.6, 0), [LX, CY, 0.0655]));
  // The viewing hood: a mask close to the disc, a tunnel to keep the room out, and a round reading lens in a brass
  // cell on the front board. The picture is hardly larger than a postage stamp and the lens makes it worth looking at.
  const hood = M.wood(0x4a321d, 2), board = M.wood(0x4a321d, 1), HW = 0.72, HH = 0.9;
  root.add(G.bezel(HW, HH, windowWidth, windowHeight, 0.004, 0.03, black, [LX, CY, 0.05], 0.02, 0.006));
  for (const s of [-1, 1]) root.add(G.box(0.035, HH, 0.44, hood, [LX + s * (HW / 2 - 0.0175), CY, 0.27]), G.box(HW - 0.07, 0.035, 0.44, hood, [LX, CY + s * (HH / 2 - 0.0175), 0.27]));
  const front = new THREE.Shape(eased([[-HW / 2, -HH / 2], [HW / 2, -HH / 2], [HW / 2, HH / 2], [-HW / 2, HH / 2]], 0.02, 2).map(([x, y]) => new THREE.Vector2(x, y)));
  const eye = new THREE.Path(); eye.absarc(0, 0, 0.3, 0, Math.PI * 2, true); front.holes.push(eye);
  root.add(part(blankUv(new THREE.ExtrudeGeometry(front, { depth: 0.024, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 1, curveSegments: 22 })), board, [LX, CY, 0.492]));
  root.add(part(spun([[0.292, 0], [0.335, 0], [0.335, 0.012], [0.312, 0.012], [0.312, 0.034], [0.292, 0.034], [0.292, 0]], 48), brass, [LX, CY, 0.52]));
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) root.add(part(new THREE.CylinderGeometry(0.014, 0.014, 0.008, 8).rotateX(Math.PI / 2), brass, [LX + sx * 0.31, CY + sy * 0.4, 0.523]));
  const glass = part(new THREE.SphereGeometry(0.296, 28, 10).scale(1, 1, 0.16), M.glass(0x9fb6b8, 0.07, 0.75), [LX, CY, 0.53]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(part(new THREE.CylinderGeometry(0.014, 0.014, 0.008, 8), brass, [LX + sx * 0.115, 0.163, 0.27 + sz * 0.115]));
  root.add(glass, G.box(0.12, CY - HH / 2 - 0.12, 0.16, board, [LX, (CY - HH / 2 + 0.12) / 2, 0.27]), G.box(0.3, 0.04, 0.3, board, [LX, 0.14, 0.27], 0.01));
  // On the board in front: the speed control, a ring of resistance wire swept by an arm under a knob, and four
  // terminals for the signal and the supply. Flex runs from them to the motor, the coils and the lamp.
  const RX = -0.82, RZ = 0.2, flex = M.plastic(0x5b2019, 0.9);
  root.add(G.cyl(0.165, 0.05, bakelite, [RX, 0.145, RZ], 32), part(new THREE.TorusGeometry(0.13, 0.024, 6, 30, 5.2).rotateX(Math.PI / 2).rotateY(-0.54), steel, [RX, 0.176, RZ]));
  // two clips hold the flexes to the pedestal
  for (const s of [-1, 1]) root.add(G.box(0.02, 0.03, 0.09, brass, [s * 0.245, 0.62, -0.3], 0), G.box(0.12, 0.012, 0.012, brass, [s * 0.19, 0.62, -0.31], 0));
  // The exposed turns on the rheostat follow the same open arc as the former.
  for (let i = 0; i <= 48; i++) {
    const a = -0.54 + i * 5.2 / 48;
    root.add(part(new THREE.TorusGeometry(0.025, 0.0026, 3, 8).rotateY(a), brass,
      [RX + 0.13 * Math.cos(a), 0.176, RZ - 0.13 * Math.sin(a)]));
  }
  root.add(G.box(0.14, 0.008, 0.026, brass, [RX + 0.05, 0.207, RZ + 0.045], 0).rotateY(-0.73), part(new THREE.LatheGeometry([[0.02, 0], [0.02, 0.05], [0.058, 0.05], [0.064, 0.06], [0.05, 0.1], [0.04, 0.108], [0, 0.11]].map(([r, y]) => new THREE.Vector2(r, y)), 20), bakelite, [RX, 0.17, RZ]));
  // both are screwed down to the board: the control by three lugs, the terminal strip at its ends
  const screw = (x: number, y: number, z: number) => root.add(part(new THREE.CylinderGeometry(0.013, 0.013, 0.01, 6), brass, [x, y, z]));
  for (let k = 0; k < 3; k++) { const a = 0.9 + k * 2.09, c = Math.cos(a), e = Math.sin(a); root.add(part(new THREE.BoxGeometry(0.07, 0.014, 0.045).rotateY(-a), brass, [RX + c * 0.185, 0.127, RZ + e * 0.185])); screw(RX + c * 0.2, 0.138, RZ + e * 0.2); }
  for (const x of [-0.555, 0.255]) screw(x, 0.159, 0.38);
  // cleats hold the two leads to the board
  for (const [x, z] of [[-0.9, 0.455], [0.58, 0.455], [-1.2, -0.1], [1.2, -0.1]]) root.add(z > 0 ? G.box(0.03, 0.014, 0.08, brass, [x, 0.157, z], 0) : G.box(0.08, 0.014, 0.03, brass, [x, 0.157, z], 0));
  // Every circuit is a pair of flexes: the motor through the speed control, the two coils one after the other, the lamp.
  root.add(G.box(0.86, 0.035, 0.11, bakelite, [-0.15, 0.1375, 0.38], 0.006));
  for (let i = 0; i < 6; i++) root.add(part(new THREE.CylinderGeometry(0.015, 0.015, 0.075, 8), brass, [-0.5 + i * 0.14, 0.19, 0.38]), part(new THREE.CylinderGeometry(0.032, 0.032, 0.022, 10), brass, [-0.5 + i * 0.14, 0.2, 0.38]));
  const run = (pts: V3[], w = 0.01) => root.add(G.wire(pts, w, flex, false, 4));
  run([[-0.5, 0.165, 0.37], [-0.58, 0.135, 0.3], [-0.66, 0.135, 0.27], [RX + 0.12, 0.16, RZ + 0.03]]);
  run([[RX - 0.02, 0.16, RZ - 0.15], [-0.7, 0.135, -0.1], [-0.42, 0.135, -0.34], [-0.29, 0.19, -0.42], [-0.18, 0.6, -0.46], [-0.19, CY - 0.1, -0.5], [-0.215, CY, -0.5]]);
  run([[-0.36, 0.165, 0.37], [-0.34, 0.135, 0.27], [-0.2, 0.158, 0.1], [0.2, 0.158, 0], [0.34, 0.135, -0.1], [0.34, 0.135, -0.42], [0.27, 0.3, -0.49], [0.22, 0.9, -0.52], [0.215, CY - 0.03, -0.5]]);
  // the far ends of the two coils are joined, behind the toothed wheel
  run([[-0.395, CY - 0.055, -0.172], [-0.34, CY - 0.12, -0.19], [-0.25, CY - 0.27, -0.185], [0.25, CY - 0.27, -0.185], [0.34, CY - 0.12, -0.19], [0.395, CY - 0.055, -0.172]], 0.009);
  run([[-0.22, 0.165, 0.37], [-0.27, 0.135, 0.1], [-0.29, 0.135, -0.14], [-0.28, 0.35, -0.26], [-0.24, 0.95, -0.28], [-0.3, CY - 0.09, -0.235], [-0.42, CY - 0.03, -0.215]]);
  run([[-0.08, 0.165, 0.37], [0.1, 0.135, 0.2], [0.29, 0.135, -0.08], [0.28, 0.35, -0.26], [0.24, 0.95, -0.28], [0.3, CY - 0.09, -0.235], [0.42, CY - 0.03, -0.215]]);
  for (const o of [0, 0.024]) run([[0.06 + o, 0.165, 0.37], [0.3 + o, 0.135, 0.2], [0.6, 0.135, -0.1 - o], [LX - 0.12, 0.135, LZ + 0.02 - o], [LX - 0.05 - o, 0.3, LZ + 0.05], [LX - 0.05 - o, CY - 0.6, LZ + 0.05], [LX - 0.05 - o * 0.5, CY - 0.465, LZ + 0.03]], 0.009);
  // A strap joins the coils to the lamp, so that one signal goes through all three. Two leads come in from the back of the
  // board, one round each end, and each splits to its two terminals: the mains for the motor and the signal for the rest.
  root.add(G.box(0.15, 0.006, 0.02, brass, [-0.01, 0.215, 0.38], 0));
  for (const [x, z] of [[-0.5, 0.462], [-0.36, 0.47]]) run([[x, 0.165, 0.39], [x - 0.02, 0.137, 0.45], [-0.56, 0.137, z], [-0.66, 0.137, 0.466]], 0.009);
  for (const [x, z] of [[0.2, 0.462], [-0.22, 0.47]]) run([[x, 0.165, 0.39], [x + 0.03, 0.137, 0.45], [0.28, 0.137, z], [0.38, 0.137, 0.466]], 0.009);
  root.add(G.wire([[-0.64, 0.137, 0.466], [-0.9, 0.137, 0.465], [-1.18, 0.137, 0.3], [-1.22, 0.137, -0.45], [-1.24, 0.1, -0.63], [-1.24, -0.02, -0.72], [-1.05, -0.022, -0.86]], 0.017, rubber, false, 5), G.box(0.11, 0.045, 0.07, rubber, [-0.99, -0.0175, -0.87], 0.005), ...[-1, 1].map((q) => G.rod([-0.94, -0.0175, -0.87 + q * 0.02], [-0.87, -0.0175, -0.87 + q * 0.02], 0.0075, brass, 8)));
  root.add(G.wire([[0.36, 0.137, 0.466], [0.9, 0.137, 0.465], [1.18, 0.137, 0.35], [1.22, 0.137, -0.45], [1.24, 0.1, -0.63], [1.24, -0.02, -0.72], [1.05, -0.024, -0.86]], 0.015, rubber, false, 5), G.rod([1.05, -0.02, -0.866], [0.95, -0.02, -0.88], 0.022, bakelite, 10), G.rod([0.95, -0.02, -0.88], [0.89, -0.02, -0.888], 0.009, brass, 6));
  fuse(root);
  // the neon's orange at sixteen strengths, for a lit line and for an unlit one
  const tone = (lit: number) => Array.from({ length: 16 }, (_, k) => { const v = lit * (0.36 + 0.64 * (k / 15)); return `rgba(255,${90 + Math.round(60 * v)},30,${v})`; });
  const bright = tone(1), dim = tone(0.12);
  let stamp = '', top = figures('00'), bottom = figures('00');
  return {
    root, inDark: 'glows', glow: 0xff5a1e, view: [30, 10], surface: img.canvas,
    views: { sync: { at: [0.9, 1.9, -1.1], to: [0.34, 1.3, -0.15], fov: 34, play: 0.12 },
      eyepiece: { at: [LX, CY, 1.5], to: [LX, CY, 0.01], fov: 32, play: 0.04 },
      disc: { at: [-1.3, 1.7, 1.3], to: [-0.35, 1.4, 0] },
    },
    update: ({ t }) => {
      // One revolution writes a frame. The outer hole passes the right edge first.
      const sweep = (t * 12.5) % 1;
      disc.rotation.z = -sweep * 2 * Math.PI;
      const n = now();
      const c = img.ctx;
      c.fillStyle = '#060201'; c.fillRect(0, 0, 120, 280);
      // thirty vertical lines, about twelve pictures a second
      if (n.hhmm !== stamp) { stamp = n.hhmm; top = figures(stamp.slice(0, 2)); bottom = figures(stamp.slice(3)); }
      for (let line = 0; line < lines; line++) {
        const pass = (lines - 1 - line) / lines;
        const fresh = Math.round((1 - ((sweep - pass + 1) % 1)) * 15);
        for (let y = 0; y < 70; y++) {
          const gx = Math.floor((line - 4) / 2), gy = y < 35 ? Math.floor((y - 6) / 3.4) : Math.floor((y - 41) / 3.4);
          c.fillStyle = ((y < 35 ? top : bottom).on(gx, gy) ? bright : dim)[fresh];
          c.fillRect(line * 4, y * 4, 3, 4);
        }
      }
      img.tex.needsUpdate = true;
    },
  };
}

/** Kinetic mirror: wooden tiles on servos. Tilted up they catch the light, tilted down they go dark. */
export function kineticMirror(): Built {
  const root = G.group();
  // An eight-sided field of tiles, taller than it is wide, as on Daniel Rozin's Wooden Mirror of 1999: 29 across and
  // 35 high with nine cut off along each side of every corner, which leaves 835 places. His has 830.
  const KX = 29, KY = 35, CUT = 9, P = 0.1;
  const cells: [number, number][] = [];
  for (let r = 0; r < KY; r++) for (let c = 0; c < KX; c++) if (Math.min(c, KX - 1 - c) + Math.min(r, KY - 1 - r) >= CUT) cells.push([(c - (KX - 1) / 2) * P, ((KY - 1) / 2 - r) * P]);
  const N = cells.length;
  // Every tile is its own piece of wood: sawn square, its front edges eased, no two of quite the same colour or
  // figure. It is glued to a small block, the block is screwed to the horn of a servo, and so the tile swings about
  // the servo's shaft, which lies a little behind it.
  const H = 0.043, T = 0.014, C = 0.0035, OFF = 0.018, ZP = -OFF, zf = OFF + T / 2, zb = OFF - T / 2, zc = zf - C;
  const tile = G.merge([faceted([
    [[-H + C, -H + C, zf], [H - C, -H + C, zf], [H - C, H - C, zf], [-H + C, H - C, zf]],
    [[-H, -H, zc], [H, -H, zc], [H - C, -H + C, zf], [-H + C, -H + C, zf]], [[H, -H, zc], [H, H, zc], [H - C, H - C, zf], [H - C, -H + C, zf]],
    [[H, H, zc], [-H, H, zc], [-H + C, H - C, zf], [H - C, H - C, zf]], [[-H, H, zc], [-H, -H, zc], [-H + C, -H + C, zf], [-H + C, H - C, zf]],
    [[-H, -H, zb], [H, -H, zb], [H, -H, zc], [-H, -H, zc]], [[H, -H, zb], [H, H, zb], [H, H, zc], [H, -H, zc]],
    [[H, H, zb], [-H, H, zb], [-H, H, zc], [H, H, zc]], [[-H, H, zb], [-H, -H, zb], [-H, -H, zc], [-H, H, zc]],
    [[-H, -H, zb], [-H, H, zb], [H, H, zb], [H, -H, zb]],
  ]), new THREE.CylinderGeometry(0.0085, 0.0085, zb + 0.004, 4, 1, true).rotateX(Math.PI / 2).translate(0, 0, (zb - 0.004) / 2)]);
  const tiles = new Swarm(tile, regrain(M.wood(0xc19460, 0), 'position + vec3(instanceMatrix[3].y * 17.3, instanceMatrix[3].x * 23.7 + instanceMatrix[3].y * 5.3, instanceMatrix[3].x * 7.1 + instanceMatrix[3].y * 3.3)', 'tile'), N);
  const horns = new Swarm(new THREE.CylinderGeometry(0.011, 0.011, 0.0035, 6).rotateZ(Math.PI / 2).translate(-0.00775, 0, 0), M.plastic(0xefeee6, 0.5), N);
  horns.mesh.instanceMatrix = tiles.mesh.instanceMatrix;
  const tilt = new Float32Array(N);
  // Behind every tile, its servo: a small blue case lying on its side, the shaft along the row, screwed by a flange
  // to a rail. Its three-wire lead drops into the loom that runs under the row.
  const BLUE = 0x1f3a63;
  const servo = G.merge([
    tinted(new THREE.BoxGeometry(0.03, 0.02, 0.044).translate(-0.0275, 0, -0.016), BLUE), tinted(new THREE.BoxGeometry(0.036, 0.032, 0.003).translate(-0.0275, 0, -0.0395), BLUE),
    tinted(new THREE.CylinderGeometry(0.0062, 0.0062, 0.003, 6, 1, true).rotateZ(Math.PI / 2).translate(-0.011, 0, 0), 0xefeee6),
    tinted(new THREE.BoxGeometry(0.013, 0.006, 0.009).translate(-0.028, -0.011, -0.03), 0x111722),
    ...[0x5a3a1c, 0xb3261e, 0xe08a1e].map((c, k) => tinted(new THREE.CylinderGeometry(0.0012, 0.0012, 0.038, 3, 1, true).translate(-0.031 + k * 0.0028, -0.028, -0.03), c)),
  ]);
  const servos = new Swarm(servo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }), N);
  for (let i = 0; i < N; i++) {
    const [x, y] = cells[i], h = Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1, q = Math.abs(Math.sin(i * 78.233 + 1.7) * 12543.21) % 1, v = 0.8 + 0.32 * h;
    servos.put(i, x, y, ZP);
    tiles.tint(i, v * (1 + 0.05 * q), v, v * (1 - 0.1 * q));
  }
  servos.done();
  root.add(tiles.mesh, horns.mesh, servos.mesh);
  // The rails the servos are screwed to, one to a row, on uprights between the top and bottom of the frame, and the
  // loom under each row. Rails and back board are black, so that the gaps between the tiles stay dark.
  const alu = M.steel(0); alu.color.set(0xb3b7bb); alu.roughness = 0.5;
  const black = M.black(), rubber = M.rubber(), rail = M.dark();
  for (let r = 0; r < KY; r++) {
    const y = ((KY - 1) / 2 - r) * P, n = cells.filter((c) => Math.abs(c[1] - y) < 0.001).length;
    root.add(G.box(n * P - 0.01, 0.03, 0.0125, rail, [0, y, ZP - 0.04725], 0), G.rod([-n * P / 2 + 0.01, y - 0.046, ZP - 0.03], [n * P / 2 - 0.01, y - 0.046, ZP - 0.03], 0.005, rubber, 4));
  }
  // Half the width, half the height and the reach of the corners, of the opening and of the outside of the frame.
  const FX = 1.46, FY = 1.76, DIA = 2.314, WIDE = 0.225, BACK = -0.34;
  const octagon = (x: number, y: number, d: number): P[] => [[y - d, -y], [d - y, -y], [x, x - d], [x, d - x], [d - y, y], [y - d, y], [-x, d - x], [-x, x - d]];
  for (const x of [-0.45, 0.45, -1.1, 1.1]) root.add(G.box(0.03, 2 * Math.min(FY, DIA - Math.abs(x)), 0.0135, rail, [x, 0, ZP - 0.06025], 0));
  const board = (d: number) => new THREE.Shape(octagon(FX + d, FY + d, DIA + d * Math.SQRT2).map(([x, y]) => new THREE.Vector2(x, y)));
  root.add(G.extruded(board(0.01), 0.02, black, [0, 0, -0.095], 0));
  // The frame: eight lengths of deep, dark moulding, mitred, with a paler bead along the inner and the outer edge.
  // The grain runs along each length, as it must.
  const DARK = 0x33231a, slant = (s: string) => regrain(M.wood(DARK, 0), `vec3((position.x ${s} position.y) * 0.7071, (position.y ${s === '+' ? '-' : '+'} position.x) * 0.7071, position.z)`, `slant${s}`);
  const woods = [M.wood(DARK, 0), slant('+'), M.wood(DARK, 1), slant('-')], bead = M.wood(0x7d5730, 0);
  const inner = octagon(FX, FY, DIA), outer = octagon(FX + WIDE, FY + WIDE, DIA + WIDE * Math.SQRT2);
  const moulding = (section: P[], mat: (k: number) => THREE.Material) => {
    for (let k = 0; k < 8; k++) {
      const a = inner[k], b = inner[(k + 1) % 8], a1 = outer[k], b1 = outer[(k + 1) % 8];
      const at = (p: P, q: P, [u, z]: P): V3 => [p[0] + (q[0] - p[0]) * (u / WIDE), p[1] + (q[1] - p[1]) * (u / WIDE), z];
      root.add(new THREE.Mesh(toCreasedNormals(faceted(section.map((s, j) => { const s1 = section[(j + 1) % section.length]; return [at(a, a1, s), at(b, b1, s), at(b, b1, s1), at(a, a1, s1)]; })), 0.7), mat(k)));
    }
  };
  moulding([[0.004, BACK], [WIDE - 0.004, BACK], [WIDE - 0.004, 0.06], [0.15, 0.06], [0.13, 0.05], [0.09, 0.05], [0.05, 0.066], [0.03, 0.074], [0.004, 0.074]], (k) => woods[k % 4]);
  moulding([[0.032, 0.03], [0.05, 0.03], [0.05, 0.074], [0.041, 0.08], [0.032, 0.074]], () => bead);
  moulding([[0.148, 0.02], [WIDE, 0.02], [WIDE, 0.085], [0.21, 0.118], [0.185, 0.134], [0.162, 0.126], [0.148, 0.1]], () => bead);
  // half tiles, which do not move, fill the steps along the slanted sides
  const half: V3[][] = [];
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (let n = 0; n < CUT; n++) {
    const x = sx * ((KX * P) / 2 - n * P - 0.007), y = sy * ((KY * P) / 2 - (CUT - 1 - n) * P - 0.007), e = P - 0.014, A: V3 = [x - sx * e, y - sy * e, 0.012], B: V3 = [x, y - sy * e, 0.012], C2: V3 = [x - sx * e, y, 0.012];
    half.push(sx * sy > 0 ? [A, B, C2] : [A, C2, B]);
  }
  // each is glued to a peg from the back board
  const fill = G.merge([faceted(half), ...half.map((f) => new THREE.CylinderGeometry(0.009, 0.009, 0.096, 4, 1, true).rotateX(Math.PI / 2).translate(f[0][0] * 0.6 + (f[1][0] + f[2][0]) * 0.2, f[0][1] * 0.6 + (f[1][1] + f[2][1]) * 0.2, -0.036)).map((c) => { const f = c.toNonIndexed(); blankUv(f); return f; })]); fill.translate(0, 0, -0.008); root.add(new THREE.Mesh(fill, M.wood(0xc19460, 0)));
  // the camera that watches the visitor is hidden: a lens no wider than the gap where the corners of four tiles meet
  const cam = G.group(G.rod([0, 0, -0.085], [0, 0, 0.004], 0.005, black, 8), new THREE.Mesh(new THREE.TorusGeometry(0.0042, 0.0012, 5, 14).translate(0, 0, 0.0045), alu));
  cam.position.set(P / 2, P / 2, 0); root.add(cam);
  // The back comes off to reach the works: a hardboard panel on screws, slots to let the heat of eight hundred
  // motors out, a plain plate, and the mains lead down to a plug on the stand.
  const hard = M.paper(0x5e4c3a), ZB = BACK + 0.03, bolt = (p: V3) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.006, 8).rotateX(Math.PI / 2), alu); m.position.set(p[0], p[1], p[2]); return m; };
  root.add(G.extruded(board(0.014), 0.012, hard, [0, 0, ZB], 0), G.box(0.3, 0.12, 0.004, alu, [-0.2, -1.15, ZB - 0.008], 0), G.box(0.14, 0.09, 0.02, black, [0.3, -1.15, ZB - 0.012], 0.004));
  for (const [x, y] of octagon(FX - 0.05, FY - 0.05, DIA - 0.07)) root.add(bolt([x, y, ZB - 0.008]));
  for (const s of [-1, 1]) { root.add(bolt([0, s * (FY - 0.05), ZB - 0.008]), bolt([s * (FX - 0.05), 0, ZB - 0.008])); for (let k = 0; k < 5; k++) root.add(G.box(0.4, 0.02, 0.004, black, [s * 0.22, 1.1 + k * 0.05, ZB - 0.007], 0)); }
  // It hung on a wall. Here two steel uprights carry it, screwed to the back of the frame above and below the panel,
  // each on a foot long enough from front to back to keep it from tipping.
  const FLOOR = -2.62, UX = 0.5;
  for (const s of [-1, 1]) {
    root.add(G.box(0.09, 4.5, 0.05, alu, [s * UX, FLOOR + 2.27, BACK - 0.025], 0.004), G.box(0.13, 0.04, 1.5, alu, [s * UX, FLOOR + 0.02, -0.12], 0.004));
    for (const y of [-1.87, 1.87]) { root.add(G.box(0.34, 0.1, 0.014, alu, [s * UX, y, BACK - 0.054], 0)); for (const q of [-0.13, 0.13]) root.add(G.box(0.07, 0.1, 0.05, alu, [s * UX + q, y, BACK - 0.024], 0), G.cyl(0.02, 0.012, black, [s * UX + q, y, BACK - 0.066], 6).rotateX(Math.PI / 2)); }
    // a gusset stiffens the foot of each upright
    root.add(G.profile([[BACK, 0], [BACK + 0.36, 0], [BACK, 0.36]], 0.03, alu, [s * UX, FLOOR + 0.038, 0], 0));
  }
  root.add(G.box(2 * UX, 0.06, 0.03, alu, [0, FLOOR + 0.3, BACK - 0.03], 0));
  root.add(G.wire([[0.3, -1.19, ZB - 0.015], [0.3, -1.4, ZB - 0.08], [0.26, -2.1, ZB - 0.08], [0.2, FLOOR + 0.05, ZB - 0.12], [0.02, FLOOR + 0.018, ZB - 0.3], [-0.14, FLOOR + 0.022, ZB - 0.3]], 0.016, rubber, false, 5), G.box(0.13, 0.05, 0.08, rubber, [-0.2, FLOOR + 0.025, ZB - 0.3], 0.006), blades(0.06, 0.024, 0.056, alu, [-0.29, FLOOR + 0.025, ZB - 0.3]));
  fuse(root);
  const put = (i: number) => tiles.put(i, cells[i][0], cells[i][1], ZP, tilt[i], 0, 0);
  for (let i = 0; i < N; i++) put(i);
  tiles.done();
  let first = true;
  const eye = new THREE.Vector3();
  const pc = pace();
  // the colour of each piece of wood, to be darkened as it tips down into the shade of its neighbours
  const own = (tiles.mesh.instanceColor!.array as Float32Array).slice();
  return {
    root, inDark: 'vanishes', view: [18, 6],
    views: {
      // level with the middle, as a mirror is met, and free to move the head a good way
      stand: { at: [0, 0.2, 6.3], to: [0, 0, 0], play: 0.3 },
      tiles: { at: [0.85, -0.6, 0.7], to: [0.2, -0.1, 0] },
    },
    update: (env) => { const { t, camera } = env; pc.at(env.t);
      // from across the room it shows a visitor passing. Stand close in front and the visitor is you
      root.worldToLocal(eye.copy(camera.position));
      const near = eye.z > 0 ? THREE.MathUtils.smoothstep(7.4 - Math.hypot(eye.x, eye.z), 0, 0.9) : 0;
      const cx = THREE.MathUtils.lerp(0.42 * Math.sin(t * 0.55), THREE.MathUtils.clamp(eye.x, -0.7, 0.7), near);
      for (let i = 0; i < N; i++) {
        const [x, y] = cells[i];
        // A figure lit from one side, as the camera sees it: each tile takes one of many angles between bright and dark.
        const u = x - cx, face = Math.hypot(u / 0.38, (y - 0.56) / 0.46), chest = Math.hypot(u / 0.92, (y + 1.12) / 1.0);
        const inside = face < 1 || chest < 1 || (Math.abs(u) < 0.2 && y < 0.3 && y > -0.4);
        // As in a photograph: hair and coat are darkest, the face is lit from one side, with the eyes and the mouth in shadow, and
        // the coat has a pale collar.
        const hair = face < 1 && y > 0.72 - 0.4 * u * u, eyes = face < 1 && Math.abs(y - 0.58) < 0.05 && Math.abs(Math.abs(u) - 0.16) < 0.07, mouth = Math.abs(y - 0.3) < 0.05 && Math.abs(u) < 0.1;
        const want = !inside ? -0.5 + 0.05 * Math.sin(x * 2.1 - y * 1.3) : hair ? 0.5 : eyes || mouth ? 0.4 : face < 1 ? -0.12 + 0.34 * (u / 0.38)
          : chest < 1 ? (Math.abs(u) < 0.16 - 0.5 * (-0.1 - y) && y < -0.1 ? -0.2 : 0.46 + 0.06 * (u / 0.92)) : 0.16;
        tilt[i] += (want - tilt[i]) * (first ? 1 : pc.k(0.14));
        put(i);
        // a tile that tips down is in the shade of the one above it, and one that tips up is in none
        const shade = 0.8 - 0.42 * (tilt[i] / 0.5);
        tiles.tint(i, own[i * 3] * shade, own[i * 3 + 1] * shade, own[i * 3 + 2] * shade);
      }
      tiles.mesh.instanceMatrix.needsUpdate = tiles.mesh.instanceColor!.needsUpdate = true;
      first = false;
    },
  };
}

/** Shape display: a table of motorised pins that rise into whatever form is asked for. */
export function shapeDisplay(): Built {
  const root = G.group();
  // Thirty pins by thirty, as on the table at MIT. A pin is a long square rod, 9.5 mm wide in a place of 12.7,
  // so there is a gap round every one. It does not grow: it slides up through the top, and what is not above the
  // table hangs below it.
  const N = 30, S = 1.68, P = S / N, LEN = 0.44, DECK = -0.72, HALF = 1.52, DEEP = 4.76, h = P * 0.375, C = 0.004;
  const pin = faceted([
    [[-h + C, 0, h - C], [h - C, 0, h - C], [h - C, 0, -h + C], [-h + C, 0, -h + C]], [[-h, -LEN, -h], [h, -LEN, -h], [h, -LEN, h], [-h, -LEN, h]],
    [[-h, -C, h], [h, -C, h], [h - C, 0, h - C], [-h + C, 0, h - C]], [[h, -C, h], [h, -C, -h], [h - C, 0, -h + C], [h - C, 0, h - C]],
    [[h, -C, -h], [-h, -C, -h], [-h + C, 0, -h + C], [h - C, 0, -h + C]], [[-h, -C, -h], [-h, -C, h], [-h + C, 0, h - C], [-h + C, 0, -h + C]],
    [[-h, -LEN, h], [h, -LEN, h], [h, -C, h], [-h, -C, h]], [[h, -LEN, h], [h, -LEN, -h], [h, -C, -h], [h, -C, h]],
    [[h, -LEN, -h], [-h, -LEN, -h], [-h, -C, -h], [h, -C, -h]], [[-h, -LEN, -h], [-h, -LEN, h], [-h, -C, h], [-h, -C, -h]],
  ]);
  const pins = new Swarm(pin, M.plastic(0xf4f4f1, 0.45), N * N);
  // Under each pin a nylon rod runs in a red sleeve to a motorised slider, the kind found on a mixing desk. Nine
  // hundred sliders need far more room than nine hundred pins, so the sleeves fan out on the way down, and the whole
  // machine stands 1100 mm high under a field of 381. All of it is laid out to figure 10 of the paper on inFORM.
  // The last hundred and twenty of them stand for the knobs of the sliders that can be seen from outside.
  const KNOBS = 120, rods = new Swarm(new THREE.CylinderGeometry(0.007, 0.007, 1, 3, 1, true).translate(0, 0.5, 0), M.plastic(0xe9e6da, 0.5), N * N + KNOBS);
  const at = new Float32Array(N * N * 2);
  for (let i = 0; i < N * N; i++) {
    const x = ((i % N) - (N - 1) / 2) * P, z = (Math.floor(i / N) - (N - 1) / 2) * P;
    at[i * 2] = x; at[i * 2 + 1] = z;
    pins.put(i, x, 0.03, z); rods.put(i, x, DECK, z, 0, 0, 0, 1, 0.04, 1);
  }
  root.add(pins.mesh, rods.mesh);
  const frame = M.enamel(0x3a3e42), steel = M.steel(), rubber = M.rubber(), cab = M.plastic(0x1f2225, 0.5), black = cab;
  const part = (geo: THREE.BufferGeometry, mat: THREE.Material, p: V3) => { const m = new THREE.Mesh(geo, mat); m.position.set(p[0], p[1], p[2]); return m; };
  // The sleeves: from a plate under the pins, straight down, out in a slow bend, and straight again into the banks.
  const LOW = -3.02, FAN = 1.6, SIDES = 3, FULL: [number, number][] = [[DECK, 0], [-1.25, 0.06], [-1.75, 0.36], [-2.25, 0.76], [-2.65, 0.95], [LOW, 1]];
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  for (let i = 0; i < N * N; i++) {
    // those in the thick of it are only glimpsed between the others, and need fewer bends
    const c0 = i % N, r0 = Math.floor(i / N), LEVELS = Math.min(c0, r0, N - 1 - c0, N - 1 - r0) < 1 ? FULL : [FULL[0], FULL[1], FULL[3], FULL[5]].filter((_, n) => n !== 1);
    const x = at[i * 2], z = at[i * 2 + 1], base = pos.length / 3;
    for (const [y, u] of LEVELS) for (let q = 0; q < SIDES; q++) { const w = (q / SIDES) * Math.PI * 2 + 0.5, c = Math.cos(w), e = Math.sin(w), g = 1 + (FAN - 1) * u; pos.push(x * g + c * 0.013, y, z * g + e * 0.013); nor.push(c, 0, e); }
    for (let l = 0; l < LEVELS.length - 1; l++) for (let q = 0; q < SIDES; q++) { const p = base + l * SIDES + q, o = base + l * SIDES + ((q + 1) % SIDES); idx.push(p, o, p + SIDES, o, o + SIDES, p + SIDES); }
  }
  const sleeves = new THREE.BufferGeometry();
  sleeves.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); sleeves.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); sleeves.setIndex(idx);
  const red = M.plastic(0xa81f1c, 0.45); red.side = THREE.DoubleSide;
  const fan = new THREE.Mesh(sleeves, red); fan.userData.loose = true; root.add(fan);
  // The frame: four posts of black section on levelling feet, and a ring of rails at every level where something is
  // held: the table top, the plate the sleeves start from, the top, the middle and the foot of the banks.
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(G.box(0.09, DEEP - 0.06, 0.09, frame, [sx * (HALF - 0.045), -0.06 - (DEEP - 0.06) / 2, sz * (HALF - 0.045)], 0.006), part(new THREE.CylinderGeometry(0.05, 0.06, 0.09, 12), rubber, [sx * (HALF - 0.045), -DEEP - 0.045, sz * (HALF - 0.045)]));
  for (const y of [-0.105, DECK - 0.03, LOW - 0.02, -3.9, -DEEP + 0.045]) for (const q of [-1, 1]) root.add(G.box(2 * HALF - 0.18, 0.08, 0.06, frame, [0, y, q * (HALF - 0.045)], 0), G.box(0.06, 0.08, 2 * HALF - 0.18, frame, [q * (HALF - 0.045), y, 0], 0));
  root.add(G.box(2 * HALF - 0.12, 0.02, 2 * HALF - 0.12, cab, [0, DECK - 0.01, 0], 0), G.box(2 * HALF - 0.12, 0.03, 2 * HALF - 0.12, cab, [0, LOW - 0.015, 0], 0), G.box(2 * HALF - 0.12, 0.03, 2 * HALF - 0.12, cab, [0, -DEEP + 0.075, 0], 0));
  // a board of pale wood round the field makes a table of it
  const top = new THREE.Shape([[-HALF, -HALF], [HALF, -HALF], [HALF, HALF], [-HALF, HALF]].map(([x, y]) => new THREE.Vector2(x, y)));
  const well = new THREE.Path(); [[-1, -1], [-1, 1], [1, 1], [1, -1]].forEach(([x, y], n) => { const e = S / 2 + 0.006; if (n) well.lineTo(x * e, y * e); else well.moveTo(x * e, y * e); }); well.closePath(); top.holes.push(well);
  root.add(G.extruded(top, 0.065, M.wood(0xb58a58, 0), [0, -0.0325, 0], 0.004).rotateX(-Math.PI / 2));
  // The pins run in a housing of smoked sheet, from the table down to the plate, which keeps them upright.
  const smoke = M.glass(0x4c5054, 0.5, 0.5), WALL = S / 2 + 0.03;
  root.add(part(G.merge([-1, 1].flatMap((q) => [new THREE.BoxGeometry(2 * WALL + 0.02, -DECK - 0.066, 0.02).translate(0, 0, q * WALL), new THREE.BoxGeometry(0.02, -DECK - 0.066, 2 * WALL - 0.02).translate(q * WALL, 0, 0)])), smoke, [0, (DECK - 0.066) / 2, 0]));
  // short braces stiffen the corners of the frame, under the second rail and at the foot
  for (const q of [-1, 1]) for (const [x, s] of [[-HALF + 0.08, 1], [HALF - 0.08, -1], [q * 0.2 - 0.02, -1], [q * 0.2 + 0.02, 1]]) root.add(
    G.rod([x, DECK - 0.47, q * (HALF - 0.04)], [x + s * 0.2, DECK - 0.255, q * (HALF - 0.04)], 0.018, frame, 4), ...(q < 0 && Math.abs(x) < 1 ? [] : [G.rod([x, -DEEP + 0.3, q * (HALF - 0.03)], [x + s * 0.2, -DEEP + 0.08, q * (HALF - 0.03)], 0.018, frame, 4)]));
  // five fans on each side, 120 mm across, drive air through the banks, for they get hot; a loom under them feeds them
  for (const q of [-1, 1]) {
    for (const z of [-1.1, -0.55, 0, 0.55, 1.1]) {
      const x = q * (HALF - 0.022);
      root.add(G.box(0.08, 0.52, 0.52, black, [q * (HALF - 0.09), -3.47, z], 0), part(new THREE.CylinderGeometry(0.25, 0.25, 0.05, 24, 1, true).rotateZ(Math.PI / 2), steel, [x, -3.47, z]), part(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 14).rotateZ(Math.PI / 2), frame, [x - q * 0.005, -3.47, z]));
      for (let k = 0; k < 7; k++) root.add(part(new THREE.PlaneGeometry(0.1, 0.15).rotateX(0.5).translate(0, 0.15, 0).rotateY(q * Math.PI / 2).rotateX((k / 7) * Math.PI * 2), frame, [x - q * 0.002, -3.47, z]));
      for (const a of [0.785, 2.356]) root.add(part(new THREE.BoxGeometry(0.008, 0.5, 0.016).rotateX(a), black, [x + q * 0.022, -3.47, z]));
      root.add(G.rod([x - q * 0.02, -3.7, z + 0.2], [x - q * 0.02, -3.79, z + 0.2], 0.008, rubber, 4));
    }
    root.add(G.rod([q * (HALF - 0.042), -3.79, -1.36], [q * (HALF - 0.042), -3.79, 1.36], 0.013, rubber, 5));
  }
  // an upright in the middle of the front and of the back, and a second rail under the plate of the pins
  for (const q of [-1, 1]) root.add(G.box(0.05, DEEP + DECK - 0.1, 0.05, frame, [q * 0.2, (DECK - DEEP) / 2, q * (HALF - 0.04)], 0), G.box(2 * HALF - 0.18, 0.05, 0.05, frame, [0, DECK - 0.24, q * (HALF - 0.04)], 0));
  for (const q of [-1, 1]) root.add(G.box(0.016, 0.8, 2 * HALF - 0.18, cab, [q * (HALF - 0.085), -3.46, 0], 0));
  // the power supplies on a shelf at the back, the mains lead, and the cable to the computer that sends the shapes
  root.add(G.box(1.2, 0.36, 0.16, steel, [0, -4.42, -HALF - 0.02], 0.008));
  for (let n = 0; n < 9; n++) root.add(G.box(0.7, 0.012, 0.006, black, [-0.15, -4.3 - n * 0.03, -HALF - 0.101], 0));
  root.add(G.box(0.12, 0.1, 0.02, black, [0.48, -4.46, -HALF - 0.105], 0), G.box(0.08, 0.06, 0.02, black, [0.32, -4.47, -HALF - 0.105], 0));
  // two straps bolted to the rail above and to the foot of the frame hold the supplies
  for (const x of [-0.52, 0.52]) {
    root.add(G.box(0.07, 0.94, 0.014, frame, [x, -4.33, -HALF + 0.008], 0));
    for (const y of [-3.9, -DEEP + 0.045]) root.add(part(new THREE.CylinderGeometry(0.018, 0.018, 0.014, 6).rotateX(Math.PI / 2), steel, [x, y, -HALF - 0.004]));
  }
  // A loom runs along the back rail between the two tiers, with a tail to each group of boards above and below it.
  root.add(G.rod([-1.25, -3.9, -HALF + 0.0], [1.25, -3.9, -HALF + 0.0], 0.02, rubber, 5));
  for (let n = 0; n < 5; n++) { const x = (n - 2) * 0.54 + 0.12; for (const [y, e] of [[-3.75, 0.05], [-4.05, -0.05]]) root.add(G.wire([[x, -3.9, -HALF], [x + 0.02, y, -HALF + 0.03], [x + 0.03, y + e, -1.352]], 0.011, rubber, false, 4)); }
  // two heavy cables take its current up into the banks
  for (const x of [-0.3, -0.42]) root.add(G.wire([[x, -4.26, -HALF - 0.02], [x, -4.16, -HALF - 0.03], [x, -4.1, -HALF + 0.06], [x, -4.1, -1.35]], 0.022, x < -0.35 ? rubber : red, false, 4));
  // the data cable goes on from the supply to a board at the foot of the banks
  root.add(G.wire([[0.32, -4.47, -HALF - 0.1], [0.2, -4.62, -HALF - 0.12], [0.1, -4.6, -HALF + 0.02], [0.1, -4.5, -1.37]], 0.013, rubber, false, 4));
  for (const [x, w] of [[0.48, 0.02], [0.32, 0.013]]) root.add(G.wire([[x, -4.47, -HALF - 0.1], [x, -4.5, -HALF - 0.2], [x, -4.7, -HALF - 0.23], [x - 0.1, -DEEP - 0.07, -HALF - 0.32], [x - 0.5, -DEEP - 0.07, -HALF - 0.36]], w, rubber, false, 5), G.box(0.12, 0.05, 0.08, rubber, [x - 0.55, -DEEP - 0.065, -HALF - 0.36], 0.005), x > 0.4 ? blades(0.06, 0.026, 0.056, steel, [x - 0.64, -DEEP - 0.065, -HALF - 0.36]) : G.box(0.045, 0.026, 0.05, steel, [x - 0.63, -DEEP - 0.065, -HALF - 0.36], 0));
  // the banks, seen from outside: two tiers of five boards to a side, six sliders on each, a small motor at the foot of every one
  const bank = screen(1024, 128), b = bank.ctx;
  b.fillStyle = '#0c0d0e'; b.fillRect(0, 0, 1024, 128);
  // From the front and the back a bank shows the faces of five boards, and from either side the edges of the fifteen rows.
  // Between them the red sleeves of the lower tier go by.
  for (let n = 0; n < 15; n++) {
    const x0 = 512 + n * 34.13 + 13;
    b.fillStyle = '#4a4a2c'; b.fillRect(x0, 3, 5, 122); b.fillStyle = '#c9cdd1'; b.fillRect(x0 + 5, 12, 5, 84); b.fillStyle = '#8f949a'; b.fillRect(x0 + 5, 98, 9, 22);
    b.fillStyle = '#a81f1c'; b.fillRect(x0 - 6, 0, 2, 128); b.fillRect(x0 - 3, 0, 2, 128);
  }
  for (let n = 0; n < 5; n++) {
    const x0 = n * 102.4 + 2;
    b.fillStyle = '#a81f1c'; for (let k = 0; k < 6; k++) b.fillRect(x0 + 1 + k * 15.4, 0, 2, 128);
    b.fillStyle = '#4a4a2c'; b.fillRect(x0 + 3, 3, 95, 122);
    for (let k = 0; k < 6; k++) {
      const x = x0 + 5 + k * 15.4;
      b.fillStyle = '#c8a64a'; b.fillRect(x + 2, 6, 5, 5);
      b.fillStyle = '#0d0e10'; b.fillRect(x, 14, 10, 82);
      b.fillStyle = '#34373c'; b.fillRect(x + 4, 18, 2, 74);
      b.fillStyle = '#8f949a'; b.fillRect(x - 1, 98, 12, 22);
      b.fillStyle = '#5c6066'; b.fillRect(x + 3, 120, 4, 3);
    }
  }
  bank.tex.needsUpdate = true;
  const boards = new THREE.MeshStandardMaterial({ map: bank.tex, roughness: 0.6, metalness: 0.1 });
  const REACH = 1.36;
  for (const [y, h] of [[-3.47, 0.74], [-4.3, 0.7]]) {
    root.add(G.box(2 * REACH - 0.02, h, 2 * REACH - 0.02, black, [0, y, 0], 0));
    for (const [x, z, ry] of [[0, REACH, 0], [REACH, 0, Math.PI / 2], [-REACH, 0, -Math.PI / 2], [0, -REACH, Math.PI]]) {
      const geo = new THREE.PlaneGeometry(2 * REACH, h), uv = geo.attributes.uv;
      for (let n = 0; n < uv.count; n++) uv.setX(n, uv.getX(n) * 0.5 + (x ? 0.5 : 0));
      const m = part(geo, boards, [x, y, z]); m.rotation.y = ry; root.add(m);
    }
    // the sleeves of the lower tier come out under the upper one
    if (y > -4) for (let i = 0; i < 30; i++) for (const q of [-1, 1]) root.add(G.rod([(i - 14.5) * 0.09, y - h / 2 + 0.01, q * (REACH - 0.02)], [(i - 14.5) * 0.09, -3.94, q * (REACH - 0.02)], 0.013, red, 3));
    // rails of the frame carry each tier
    for (const q of [-1, 1]) root.add(G.box(2 * HALF - 0.12, 0.05, 0.05, frame, [0, y - h / 2 - 0.02, q * (REACH - 0.1)], 0));
  }
  fuse(root);
  const BALL = 0.115, ball = G.sph(BALL, M.enamel(0xd1481f));
  root.add(ball);
  const height = (x: number, z: number, cx: number, cz: number, t: number) => {
    const d2 = (x - cx) ** 2 + (z - cz) ** 2;
    return 0.03 + 0.34 * Math.exp(-d2 / 0.06) * (1 - 0.72 * Math.exp(-d2 / 0.02)) + 0.035 * Math.sin(Math.sqrt(d2) * 16 - t * 4) * Math.exp(-d2 * 1.6);
  };
  const up = pins.mesh.instanceMatrix.array, reach = rods.mesh.instanceMatrix.array;
  const draw = (t: number) => {
    const cx = 0.42 * Math.sin(t * 0.7), cz = 0.42 * Math.sin(t * 0.47 + 1);
    // a pin only goes up and down and a rod only grows and shrinks: one number of each is all that changes
    // the ball lies on whichever pins under it reach it first
    let rest = 0;
    for (let i = 0; i < N * N; i++) {
      const x = at[i * 2], z = at[i * 2 + 1], y = height(x, z, cx, cz, t); up[i * 16 + 13] = y; reach[i * 16 + 5] = y - LEN - DECK;
      const d = Math.hypot(Math.max(0, Math.abs(x - cx) - h + C), Math.max(0, Math.abs(z - cz) - h + C));
      if (d < BALL) rest = Math.max(rest, y + Math.sqrt(BALL * BALL - d * d));
    }
    ball.position.set(cx, rest, cz);
    // every slider seen from outside moves with its own pin, in the outer rows of the field
    for (let k = 0; k < KNOBS; k++) {
      const n = k % 30, low = k >= 60, q = Math.floor(k / 30) % 2 ? -1 : 1, row = (q > 0 ? N - 1 : 0) - (low ? q : 0), j = N * N + k;
      const [y, h2] = low ? [-4.3, 0.7] : [-3.47, 0.74], px = Math.floor(n / 5 / 1.2) * 102.4 + 2 + 10 + (n % 6) * 15.4;
      const go = THREE.MathUtils.clamp((up[(row * N + (q > 0 ? n : N - 1 - n)) * 16 + 13] + 0.06) / 0.46, 0, 1);
      rods.put(j, q * (px / 512 - 0.5) * 2 * REACH, y + (0.5 - (90 - 68 * go) / 128) * h2 - 0.012, q * (REACH + 0.004), 0, 0, 0, 2.6, 0.03, 1);
    }
  };
  draw(0); pins.done(); rods.done();
  return {
    root, inDark: 'vanishes', view: [30, 26], zoom: 1.05,
    views: {
      table: { at: [0, 1, 2], to: [0, 0.1, 0], fov: 42 },
      // high enough that turning the view never takes it down among the pins
      pins: { at: [0.9, 0.62, 0.7], to: [0.15, 0.1, 0.05] },
    },
    update: ({ t }) => { draw(t); pins.mesh.instanceMatrix.needsUpdate = true; rods.mesh.instanceMatrix.needsUpdate = true; },
  };
}

const BRAILLE: Record<string, number[]> = {
  '#': [3, 4, 5, 6], ':': [2, 5], '1': [1], '2': [1, 2], '3': [1, 4], '4': [1, 4, 5], '5': [1, 5], '6': [1, 2, 4], '7': [1, 2, 4, 5], '8': [1, 2, 5], '9': [2, 4], '0': [2, 4, 5],
};

/** Refreshable braille: a line of cells whose pins rise and fall. It spells the time, numeric sign first. */
export function braille(): Built {
  const root = G.group();
  // Braille is tight: the dots of one cell are 2.5 mm apart and the next cell begins 6.4 mm on. The model keeps that
  // proportion, at about forty times the size, so that the eleven cells sit shoulder to shoulder as real ones do.
  const CELLS = 11, CP = 0.26, DP = 0.1, ROW = -0.1, TOP = 0.145, EXT = 3.0;
  const white = M.plastic(0xf5f3ec, 0.4), shell = M.plastic(0x2b2e33, 0.55), jet = M.plastic(0x101113, 0.36), key = M.plastic(0x4d535a, 0.5);
  const steel = M.steel(), rubber = M.rubber(), brass = M.brass(2);
  const alu = M.steel(0); alu.color.set(0xb9bdc1); alu.roughness = 0.46; alu.metalness = 0.82;
  const colOf = (d: number) => (d < 3 || d === 6 ? 0 : 1), rowOf = (d: number) => (d === 6 || d === 7 ? 3 : d % 3); // dots 1..3 and 7 down the left, 4..6 and 8 down the right
  const cx = (c: number) => (c - (CELLS - 1) / 2) * CP;

  // The housing is a length of aluminium extrusion, which is why its section is the same from end to end: a deck with
  // a channel for the cells and a slope for the thumbs. A moulded cap, a little proud of the metal, closes each end.
  const HULL: P[] = [[-0.6, -0.13], [0.62, -0.13], [0.62, 0.035], [0.24, 0.13], [-0.6, 0.13]], SOFT = [0.038, 0.038, 0.038, 0.068, 0.033];
  root.add(G.profile(eased([HULL[0], HULL[1], HULL[2], HULL[3], [0.2, 0.13], [0.2, -0.03], [-0.54, -0.03], [-0.54, 0.13], HULL[4]], [0.03, 0.03, 0.03, 0.06, 0, 0, 0, 0, 0.025]), EXT, alu, undefined, 0));
  for (const s of [-1, 1]) {
    const R = 0.07, rows = [{ x: s * (EXT / 2 - 0.03), pts: eased(inset(HULL, -0.008), SOFT) }];
    for (let k = 0; k <= 5; k++) { const a = (k / 5) * Math.PI / 2, d = R * (1 - Math.cos(a)); rows.push({ x: s * (EXT / 2 + 0.15 + R * Math.sin(a)), pts: eased(inset(HULL, d - 0.008), SOFT.map((r) => Math.max(0.006, r - d))) }); }
    root.add(new THREE.Mesh(loft(rows), shell), G.cyl(0.03, 0.012, steel, [s * (EXT / 2 + 0.218), -0.02, -0.3], 12).rotateZ(Math.PI / 2), G.cyl(0.03, 0.012, steel, [s * (EXT / 2 + 0.218), -0.03, 0.34], 12).rotateZ(Math.PI / 2));
  }
  // In the channel: a strip of routing keys, one behind every cell, then the cells themselves. Each cell is a module
  // of its own under its own cap, so a line is a row of caps with a seam between every two.
  const holes: P[] = Array.from({ length: 8 }, (_, d) => [(colOf(d) - 0.5) * DP, (rowOf(d) - 1.5) * DP]);
  const cap = holed(CP - 0.01, 0.56, 0.159, holes, 0.0325, 0.003, 20);
  const button = new THREE.LatheGeometry([[0.05, -0.02], [0.05, 0.006], [0.046, 0.016], [0.036, 0.022], [0.02, 0.025], [0, 0.026]].map(([r, y]) => new THREE.Vector2(r, y)), 24);
  const all = Array.from({ length: CELLS }, (_, c) => c);
  root.add(G.box(EXT, 0.016, 0.72, jet, [0, -0.022, -0.17], 0), G.box(EXT, 0.16, 0.15, shell, [0, 0.05, -0.463], 0.004));
  root.add(new THREE.Mesh(G.merge(all.map((c) => cap.clone().translate(cx(c), TOP, ROW))), jet), new THREE.Mesh(G.merge(all.map((c) => button.clone().translate(cx(c), 0.13, -0.463))), key));
  for (const s of [-1, 1]) root.add(G.box(0.066, 0.156, 0.56, shell, [s * (CELLS * CP / 2 + 0.035), 0.063, ROW], 0.004));
  // thumb keys on the slope, each in its own opening: a long bar to move along the text, and a key at either end
  const thumbs = G.group();
  for (const [x, w] of [[0, 1.1], [-1.2, 0.26], [1.2, 0.26]]) thumbs.add(G.rbox(w, 0.05, 0.15, 0.02, key, [x, 0.012, 0]), G.rbox(w + 0.04, 0.02, 0.19, 0.008, jet, [x, -0.006, 0]));
  // Tactile chevrons distinguish the two panning directions without looking down.
  for (const s of [-1, 1]) for (const z of [-1, 1]) thumbs.add(G.rod([1.25 * s, 0.038, 0], [1.18 * s, 0.038, 0.043 * z], 0.009, white, 8));
  for (let i = -2; i <= 2; i++) thumbs.add(G.box(0.012, 0.011, 0.082, shell, [i * 0.046, 0.038, 0], 0));
  thumbs.position.set(0, 0.0825, 0.43); thumbs.rotation.x = 0.245;
  root.add(thumbs);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(G.cyl(0.06, 0.03, rubber, [sx * 1.45, -0.145, 0.01 + sz * 0.5], 20, 0.051));
  // At the back: the power switch, and the lead, which at this scale is as thick as a thumb: out through its ribbed
  // sleeve to a plug that lies on the stand.
  const sleeve = G.lathe([[0.1, 0], [0.1, 0.04], [0.088, 0.046], [0.088, 0.09], [0.08, 0.096], [0.08, 0.14], [0.066, 0.15]], rubber, 16);
  sleeve.rotation.x = -Math.PI / 2; sleeve.position.set(-1.15, 0, -0.6);
  root.add(sleeve, G.wire([[-1.15, 0, -0.7], [-1.12, -0.02, -0.92], [-0.95, -0.09, -1.15], [-0.8, -0.098, -1.4], [-0.86, -0.07, -1.62], [-1.0, -0.03, -1.66]], 0.062, rubber, false, 8));
  root.add(G.rbox(0.62, 0.26, 0.62, 0.05, rubber, [-1.28, -0.03, -1.66]), G.box(0.48, 0.014, 0.48, steel, [-1.82, 0.053, -1.66], 0), G.box(0.48, 0.014, 0.48, steel, [-1.82, -0.113, -1.66], 0), G.box(0.48, 0.18, 0.014, steel, [-1.82, -0.03, -1.427], 0), G.box(0.48, 0.18, 0.014, steel, [-1.82, -0.03, -1.893], 0), G.box(0.46, 0.05, 0.42, jet, [-1.81, -0.07, -1.66], 0), ...[-0.14, -0.047, 0.047, 0.14].map((z) => G.box(0.32, 0.006, 0.045, brass, [-1.86, -0.043, -1.66 + z], 0)));
  root.add(G.box(0.2, 0.08, 0.012, jet, [-0.75, 0, -0.602], 0), G.box(0.07, 0.045, 0.024, key, [-0.78, 0, -0.608], 0.004));

  // the pins: round at the tip, and long enough that the foot never comes up through the cap
  const tip: THREE.Vector2[] = [new THREE.Vector2(0.03, -0.155)];
  for (let k = 0; k <= 6; k++) { const a = (k / 6) * Math.PI / 2; tip.push(new THREE.Vector2(0.03 * Math.cos(a), -0.03 + 0.03 * Math.sin(a))); }
  const pins = new Swarm(new THREE.LatheGeometry(tip, 24), white, CELLS * 8);
  // a dot is 1.5 mm across and rises 0.7 mm: down, its tip is just under the surface
  const DOWN = -0.004, UP = 0.028;
  const hgt = new Float32Array(CELLS * 8).fill(DOWN);
  const place = () => { for (let i = 0; i < CELLS * 8; i++) { const d = i % 8; pins.put(i, cx((i - d) / 8) + (colOf(d) - 0.5) * DP, TOP + hgt[i], ROW + (rowOf(d) - 1.5) * DP); } };
  place(); pins.done();
  root.add(pins.mesh);

  // Behind it, the last cell taken out, made twice the size and turned on its side. Eight strips of piezo crystal
  // lie in two stacks of four, one stack on each side of a small circuit board. Each strip is two plates of crystal
  // on a brass leaf. The leaf is soldered to the board at one end, where a spring clip and a steel pin also grip
  // the strip, and the other end is free. Charged, the strip curls and its free end lifts a pin through the cap.
  const REED = 1.2, PLATE = 0.1, CLAMP = 0.21, TRAVEL = 0.064, CAP = 0.96, PARTS = 8, LEN = (REED - PLATE) / PARTS;
  const cell = G.group();
  cell.add(G.rbox(0.62, 0.05, 2.34, 0.02, shell, [0, 0.025, -0.5]), new THREE.Mesh(holed(CP - 0.01, 0.56, 0.044, holes, 0.0325, 0.003, 20).scale(2, 2, 2).translate(0, CAP, 0), jet));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cell.add(G.cyl(0.015, CAP - 0.05, steel, [sx * 0.212, (CAP - 0.05) / 2 + 0.05, sz * 0.5], 10), G.cyl(0.027, 0.012, steel, [sx * 0.212, CAP + 0.005, sz * 0.5], 12));
  // a second plate on the same four rods guides the stems, so that a pin can only go up and down
  cell.add(new THREE.Mesh(holed(CP - 0.01, 0.56, 0.01, holes, 0.0175, 0.002, 10).scale(2, 2, 2).translate(0, 0.7, 0), jet));
  // the board stands in a socket, as a cell stands in the frame of the display, and carries a chip on each face that switches the four strips of that side
  const ZB = -1.07, fr = screen(512, 432), b = fr.ctx;
  const bu = (z: number) => (ZB + 0.5 - z) * 512, bv = (y: number) => ((0.86 - y) / 0.76) * 432;
  const track = (pts: P[], w: number) => { b.lineWidth = w; b.beginPath(); pts.forEach(([z, y], i) => { if (i) b.lineTo(bu(z), bv(y)); else b.moveTo(bu(z), bv(y)); }); b.stroke(); };
  b.fillStyle = '#1c5637'; b.fillRect(0, 0, 512, 432);
  b.lineCap = 'round'; b.lineJoin = 'round'; b.strokeStyle = '#2f7d52';
  // a track from the pad of each strip to its leg of the chip, and three from the chip round the edge to the socket
  for (let r = 0; r < 4; r++) { const y = 0.56 - r * 0.12, zp = (r - 1.5) * 0.2 + 0.09 - REED, run = 0.645 - r * 0.025, leg = -0.96 + r * 0.04; track([[zp, y], [zp, run], [leg, run], [leg, 0.68]], 5); }
  for (let i = 0; i < 3; i++) { const o = i * 0.016; track([[-0.96 + i * 0.04, 0.76], [-0.96 + i * 0.04, 0.8 + o], [-1.5 - o, 0.8 + o], [-1.5 - o, 0.19 - o], [-1.03 - i * 0.07, 0.19 - o], [-1.03 - i * 0.07, 0.14]], 4); }
  b.fillStyle = '#c8a64a';
  for (let r = 0; r < 4; r++) b.fillRect(bu((r - 1.5) * 0.2 + 0.09 - REED) - 34, bv(0.56 - r * 0.12) - 12, 68, 24);
  for (let i = 0; i < 10; i++) { b.beginPath(); b.arc(bu(-0.75 - i * 0.07), bv(0.135), 6, 0, 7); b.fill(); }
  b.fillStyle = '#c9ccce'; for (let i = 0; i < 6; i++) for (const y of [0.775, 0.665]) b.fillRect(bu(-0.96 + i * 0.04) - 4, bv(y) - 6, 8, 12);
  b.fillStyle = '#b39b6c'; b.fillRect(bu(-1.3) - 13, bv(0.72) - 7, 26, 14); b.fillRect(bu(-0.72) - 7, bv(0.42) - 13, 14, 26);
  b.strokeStyle = 'rgba(238,238,228,.7)'; b.lineWidth = 2; b.strokeRect(bu(-0.715), bv(0.785), bu(-1.005) - bu(-0.715), bv(0.655) - bv(0.785));
  fr.tex.needsUpdate = true;
  const boardGeo = new THREE.BoxGeometry(0.02, 0.76, 1), buv = boardGeo.attributes.uv;
  // the same layout on both faces, so that the pads on either side lie under their own strips
  for (let i = 4; i < 8; i++) buv.setX(i, 1 - buv.getX(i));
  const board = new THREE.Mesh(boardGeo, new THREE.MeshStandardMaterial({ map: fr.tex, roughness: 0.5, metalness: 0.1 }));
  board.position.set(0, 0.48, ZB);
  cell.add(board, G.box(0.09, 0.075, 0.84, jet, [0, 0.0875, ZB], 0.008), G.box(0.016, 0.1, 0.26, jet, [-0.018, 0.72, -0.86], 0.003), G.box(0.016, 0.1, 0.26, jet, [0.018, 0.72, -0.86], 0.003));
  // Form the gull-wing leads over the pads on both faces of the enlarged cell.
  for (const sign of [-1, 1]) for (let pin = 0; pin < 6; pin++) for (const row of [-1, 1]) {
    const z = -0.96 + pin * 0.04;
    cell.add(G.box(0.01, 0.012, 0.01, steel, [sign * 0.016, 0.72 + row * 0.055, z], 0));
  }
  const strip = G.merge([tinted(new THREE.BoxGeometry(0.12, 0.01, LEN * 1.02).translate(0, 0.008, 0), 0xe3dfd4), tinted(new THREE.BoxGeometry(0.12, 0.006, LEN * 1.02), 0xa8843f), tinted(new THREE.BoxGeometry(0.12, 0.01, LEN * 1.02).translate(0, -0.008, 0), 0xe3dfd4)]);
  const crystal = M.plastic(0xffffff, 0.42); crystal.vertexColors = true;
  const reeds = new Swarm(strip, crystal, 8 * PARTS);
  const head: THREE.Vector2[] = [[0.03, -0.19], [0.085, -0.19], [0.085, -0.19], [0.085, -0.162], [0.085, -0.162], [0.06, -0.162], [0.06, -0.162], [0.06, -0.06]].map(([r, y]) => new THREE.Vector2(r, y));
  for (let k = 1; k <= 5; k++) { const a = (k / 5) * Math.PI / 2; head.push(new THREE.Vector2(0.06 * Math.cos(a), -0.06 + 0.06 * Math.sin(a))); }
  // each pin has a collar that meets the underside of the cap when it is up, and a thin stem down to its own strip
  const heads = new Swarm(new THREE.LatheGeometry(head, 20), white, 8), stems = new Swarm(new THREE.CylinderGeometry(0.03, 0.03, 1, 12, 1, true).translate(0, -0.5, 0), white, 8);
  const at = Array.from({ length: 8 }, (_, d) => {
    // the strip for the row nearest the board is the top one, so that the pins of the rows beyond it can pass its end
    const x = (colOf(d) - 0.5) * 0.2, z = (rowOf(d) - 1.5) * 0.2, y = 0.56 - rowOf(d) * 0.12, zf = z + 0.04 - REED, s = Math.sign(x);
    cell.add(G.box(0.12, 0.006, PLATE + 0.02, brass, [x, y, zf + PLATE / 2 + 0.01], 0), G.box(0.15, 0.02, 0.07, brass, [s * 0.085, y - 0.023, zf + CLAMP - 0.03], 0.003));
    cell.add(G.rod([s * 0.01, y + 0.021, zf + CLAMP], [s * 0.172, y + 0.021, zf + CLAMP], 0.008, steel, 8), G.sph(0.021, steel, [s * 0.03, y, zf + 0.045], 10), G.sph(0.017, steel, [s * 0.014, y + 0.021, zf + CLAMP], 8));
    return { x, y, z, zf };
  });
  const work = () => {
    for (let d = 0; d < 8; d++) {
      const { x, y, z, zf } = at[d], lift = ((hgt[(CELLS - 1) * 8 + d] - DOWN) / (UP - DOWN)) * TRAVEL;
      heads.put(d, x, CAP - 0.008 + lift, z);
      stems.put(d, x, CAP - 0.19 + lift, z, 0, 0, 0, 1, CAP - 0.19 - y - 0.012, 1);
      // the strip is held at the clip and curls from there on: eight stiff lengths laid along the curve
      for (let k = 0; k < PARTS; k++) {
        const along = (k + 0.5) * LEN, s = Math.max(0, along - (CLAMP - PLATE)) / (REED - CLAMP);
        reeds.put(d * PARTS + k, x, y + lift * s * s, zf + PLATE + along, -Math.atan((2 * lift * s) / (REED - CLAMP)), 0, 0);
      }
    }
  };
  work(); heads.done(); stems.done(); reeds.done();
  cell.add(heads.mesh, stems.mesh, reeds.mesh);
  // its feed: from the socket to a connector at the edge of the base, and by a flat cable of three wires to the display
  cell.add(G.box(0.2, 0.03, 0.12, jet, [-0.14, 0.063, -1], 0), G.box(0.08, 0.06, 0.2, shell, [-0.25, 0.078, -1], 0.004));
  for (const q of [-1, 0, 1]) root.add(G.wire([[0.02 + q * 0.045, -0.082, -1.13], [0.02 + q * 0.045, -0.082, -1.0], [0.02 + q * 0.045, -0.1, -0.88], [0.02 + q * 0.045, -0.03, -0.7], [0.02 + q * 0.045, 0, -0.59]], 0.019, q ? rubber : white, false, 5));
  root.add(G.box(0.2, 0.07, 0.03, jet, [0.02, 0, -0.608], 0.004));
  cell.position.set(1.02, -0.16, -1.4); cell.rotation.y = Math.PI / 2;
  root.add(cell);
  fuse(root);
  let settled = false;
  const pc = pace();
  return {
    root, inDark: 'vanishes', view: [14, 32], zoom: 1.3,
    views: { dark: { at: [0.84, 0.4, 0.46], to: [1.17, 0.14, -0.1], play: 0.4 },
      // low over the cells that count seconds, where a reading finger would be
      touch: { at: [0.84, 0.4, 0.46], to: [1.17, 0.14, -0.1], play: 0.4 },
      cell: { at: [1.95, 1.1, 0.3], to: [0.5, 0.4, -1.4] },
    },
    update: (env) => { pc.at(env.t);
      const n = now();
      const text = `#${n.hhmm.slice(0, 2)}:#${n.hhmm.slice(3)}:#${n.hhmmss.slice(6)}`;
      for (let c = 0; c < CELLS; c++) {
        const up = BRAILLE[text[c]] ?? [];
        for (let d = 0; d < 8; d++) { const i = c * 8 + d; hgt[i] += ((up.includes(d + 1) ? UP : DOWN) - hgt[i]) * (settled ? pc.k(0.3) : 1); }
      }
      place(); pins.mesh.instanceMatrix.needsUpdate = true;
      work(); heads.mesh.instanceMatrix.needsUpdate = true; stems.mesh.instanceMatrix.needsUpdate = true; reeds.mesh.instanceMatrix.needsUpdate = true;
      settled = true;
    },
  };
}

/** Drone show: every pixel is an aircraft with a lamp. A diorama of a night field: they write the time, then regroup as a globe. */
export function droneShow(): Built {
  const root = G.group();
  const N = 300, R = 1.75;
  const rnd = (i: number, s: number) => Math.abs(Math.sin(i * s) * 43758.5453) % 1;
  const part = (geo: THREE.BufferGeometry, mat: THREE.Material, p: V3) => { const m = new THREE.Mesh(geo, mat); m.position.set(p[0], p[1], p[2]); return m; };
  const block = (w: number, h: number, d: number, mat: THREE.Material, p: V3) => part(new THREE.BoxGeometry(w, h, d), mat, p);
  // One quadcopter, far smaller than the light it carries: a pale pod on two crossed arms, a motor at the end of
  // each with its propeller a haze above it, four legs to stand on, a stub of an aerial for the satellites, and under
  // the belly the dome of the lamp. They are too small to throw a shadow worth working out.
  const SHELL = 0xd5d8da, DARK = 0x1b1d20, MOTOR = 0x474a50, Q = 0.0106, FOUR = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const can = (r: number, h: number, seg: number) => new THREE.CylinderGeometry(r, r, h, seg);
  const quad = G.merge([
    tinted(new THREE.BoxGeometry(0.03, 0.0013, 0.0019).rotateY(Math.PI / 4), DARK), tinted(new THREE.BoxGeometry(0.03, 0.0013, 0.0019).rotateY(-Math.PI / 4), DARK),
    tinted(new THREE.SphereGeometry(1, 8, 3).scale(0.0046, 0.0025, 0.0068).translate(0, 0.0006, 0), SHELL),
    tinted(can(0.0009, 0.0056, 5).translate(0, 0.0032, -0.0036), DARK),
    ...FOUR.flatMap(([a, b]) => [tinted(can(0.0021, 0.0028, 6).translate(a * Q, 0.002, b * Q), MOTOR), tinted(new THREE.CylinderGeometry(0.0005, 0.0005, 0.0052, 3, 1, true).translate(a * Q, -0.0032, b * Q), DARK)]),
  ]);
  const skin = M.plastic(0xffffff, 0.5); skin.vertexColors = true;
  const bodies = new Swarm(quad, skin, N);
  bodies.mesh.userData.noShadow = true;
  // the dome of the lamp is the brightest thing on it
  const domes = new Swarm(new THREE.SphereGeometry(0.0034, 6, 3, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).translate(0, -0.0012, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), N);
  for (let i = 0; i < N; i++) domes.tint(i, 1, 1, 1);
  domes.mesh.userData.noShadow = true;
  // a turning propeller is a pale haze, thickest at the hub and at the tips
  const blur = screen(64, 64), haze = blur.ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  haze.addColorStop(0, 'rgba(255,255,255,.8)'); haze.addColorStop(0.2, 'rgba(255,255,255,.5)'); haze.addColorStop(0.8, 'rgba(255,255,255,.26)'); haze.addColorStop(0.93, 'rgba(255,255,255,.45)'); haze.addColorStop(1, 'rgba(255,255,255,0)');
  blur.ctx.fillStyle = haze; blur.ctx.fillRect(0, 0, 64, 64); blur.tex.needsUpdate = true;
  const rotors = new Swarm(G.merge(FOUR.map(([a, b]) => new THREE.CircleGeometry(0.0092, 10).rotateX(-Math.PI / 2).translate(a * Q, 0.0038, b * Q))), new THREE.MeshStandardMaterial({ map: blur.tex, color: 0xc9cdd1, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 0.6 }), N);
  // the hazes go wherever the aircraft go
  rotors.mesh.instanceMatrix = domes.mesh.instanceMatrix = bodies.mesh.instanceMatrix;
  const lights = glows(N, 0.075);
  // Painted backdrop: dusk over a town. Stars thin out towards the glow on the horizon, a few bars of cloud catch
  // the last light, and in front of a far ridge stand the blocks of the town with some windows lit, and one mast.
  const sky = screen(1024, 512), c = sky.ctx;
  const grad = c.createLinearGradient(0, 0, 0, 512); grad.addColorStop(0, '#050816'); grad.addColorStop(0.6, '#141c3c'); grad.addColorStop(0.84, '#3b2a4a'); grad.addColorStop(0.95, '#6a4046'); grad.addColorStop(1, '#8a5540');
  c.fillStyle = grad; c.fillRect(0, 0, 1024, 512);
  c.fillStyle = '#dfe6ff';
  for (let i = 0; i < 220; i++) { const y = rnd(i, 12.9898) * 360, s = rnd(i, 3.31) < 0.12 ? 2.4 : 1.5; c.globalAlpha = (0.25 + 0.6 * rnd(i, 7.77)) * (1 - y / 420); c.fillRect(rnd(i, 78.233) * 1024, y, s, s); }
  c.globalAlpha = 1;
  for (let i = 0; i < 7; i++) {
    const x = rnd(i, 5.1) * 1024, y = 330 + rnd(i, 9.7) * 90, w = 120 + rnd(i, 2.3) * 200, bar = c.createLinearGradient(x, 0, x + w, 0);
    bar.addColorStop(0, 'rgba(150,96,110,0)'); bar.addColorStop(0.5, 'rgba(150,96,110,.3)'); bar.addColorStop(1, 'rgba(150,96,110,0)');
    c.fillStyle = bar; c.fillRect(x, y, w, 3 + rnd(i, 1.9) * 4);
  }
  c.fillStyle = '#0c1024'; c.beginPath(); c.moveTo(0, 512);
  for (let x = 0; x <= 1024; x += 32) c.lineTo(x, 452 - 16 * Math.sin(x * 0.011) - 9 * Math.sin(x * 0.037 + 2));
  c.lineTo(1024, 512); c.fill();
  for (let x = 0, k = 0; x < 1024; k++) {
    const w = 12 + rnd(k, 12.9898) * 26, h = 20 + rnd(k, 78.233) ** 2 * 62;
    c.fillStyle = '#05060c'; c.fillRect(x, 512 - h, w, h);
    if (rnd(k, 5.5) < 0.3) c.fillRect(x + w * 0.3, 512 - h - 5, w * 0.4, 5);
    for (let wy = 512 - h + 4; wy < 498; wy += 6) for (let wx = x + 2.5; wx < x + w - 3; wx += 5) { const r = rnd(wx * 7 + wy, 9.1); if (r < 0.2) { c.fillStyle = r < 0.04 ? '#cfe0ff' : '#ffd98a'; c.fillRect(wx, wy, 2, 2.6); } }
    x += w + (rnd(k, 3.7) < 0.35 ? 3 : 0);
  }
  c.fillStyle = '#05060c'; c.fillRect(473, 392, 5, 120); c.fillRect(466, 384, 19, 9); c.fillRect(474.5, 356, 2, 30);
  c.fillStyle = '#ff5a4a'; c.fillRect(474, 353, 3, 3);
  // a hedge along the far side of the field hides where the painting meets the ground
  c.fillStyle = '#0a120c'; c.beginPath(); c.moveTo(0, 512);
  for (let x = 0; x <= 1024; x += 8) c.lineTo(x, 503 - 4 * rnd(x, 1.7));
  c.lineTo(1024, 512); c.fill();
  sky.tex.needsUpdate = true;
  // The backdrop is a sheet of hardboard bent to a half round and held to four ribs behind. It is tall enough that
  // someone standing on the field sees the whole figure against it.
  const hard = M.paper(0x5e4c3a), ply = M.wood(0xb89868, 1), pole = M.steel(1);
  const wall = part(new THREE.CylinderGeometry(1.72, 1.72, 2.62, 64, 1, true, Math.PI * 0.5, Math.PI), new THREE.MeshStandardMaterial({ map: sky.tex, side: THREE.BackSide, roughness: 1 }), [0, 1.31, 0]);
  root.add(wall, part(new THREE.CylinderGeometry(1.745, 1.745, 2.62, 64, 1, true, Math.PI * 0.5, Math.PI), hard, [0, 1.31, 0]), part(new THREE.RingGeometry(1.72, 1.745, 64, 1, 0, Math.PI).rotateX(-Math.PI / 2), hard, [0, 2.62, 0]));
  for (const s of [-1, 1]) root.add(block(0.025, 2.62, 0.004, hard, [s * 1.7325, 1.31, 0.002]));
  for (const deg of [-65, -25, 25, 65]) { const a = (deg * Math.PI) / 180, rib = block(0.03, 2.65, 0.06, ply, [Math.sin(a) * 1.775, 1.275, -Math.cos(a) * 1.775]); rib.rotation.y = Math.PI - a; root.add(rib);
    // each stands on the mat and is screwed to the edge of the base and to the sheet
    for (const y of [-0.025, 0.6, 1.3, 2, 2.5]) { const m = part(new THREE.CylinderGeometry(0.009, 0.009, 0.006, 8).rotateX(Math.PI / 2), pole, [Math.sin(a) * 1.807, y, -Math.cos(a) * 1.807]); m.rotation.y = Math.PI - a; root.add(m); }
  }
  // The field, on a black base: grass mown in stripes, and on it the take-off grid, a marked square for every
  // aircraft inside a sprayed line. The ground is trodden round the tent, and a lead runs to it from the base station.
  const padAt = (i: number): V3 => [((i % 25) - 12) * 0.07, 0.002, 0.55 + Math.floor(i / 25) * 0.07];
  const turf = screen(1024, 1024), g = turf.ctx, px = (v: number) => (v / (2 * R) + 0.5) * 1024;
  g.fillStyle = '#1c281b'; g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = 'rgba(70,96,58,.2)'; for (let s = 0; s < 1024; s += 82) g.fillRect(s, 0, 41, 1024);
  for (let i = 0; i < 1400; i++) { const r = rnd(i, 3.7); g.fillStyle = r < 0.5 ? 'rgba(8,14,8,.1)' : 'rgba(96,120,70,.07)'; g.beginPath(); g.ellipse(rnd(i, 12.9898) * 1024, rnd(i, 78.233) * 1024, 3 + r * 12, 2 + r * 6, r * 6, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(88,82,60,.28)'; g.beginPath(); g.ellipse(px(-1.12), px(1.0), 48, 36, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(214,211,196,.5)'; g.lineWidth = 2; g.strokeRect(px(-0.9), px(0.49), px(0.9) - px(-0.9), px(1.38) - px(0.49));
  // Each launch pad has a heading stripe. Break the grid into banks of five.
  for (let i = 0; i < N; i++) {
    const p = padAt(i), x = px(p[0]), y = px(p[2]);
    g.fillStyle = '#a8a79e'; g.fillRect(x - 7, y - 7, 14, 14);
    g.fillStyle = '#292c31'; g.fillRect(x - 5, y - 5, 10, 10);
    g.fillStyle = i % 5 ? '#dddcd4' : '#ffad31'; g.fillRect(x - 2, y - 8, 4, 7);
  }
  g.strokeStyle = '#0b0c0d'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(px(-0.93), px(0.82)); g.quadraticCurveTo(px(-1.0), px(0.93), px(-1.1), px(0.98)); g.stroke();
  g.strokeStyle = '#111213'; g.lineWidth = 9; g.beginPath(); g.arc(512, 512, 508, 0, 7); g.stroke();
  turf.tex.needsUpdate = true;
  root.add(part(new THREE.CircleGeometry(R, 72).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: turf.tex, roughness: 1 }), [0, 0, 0]), part(G.merge([
    new THREE.CylinderGeometry(R, R, 0.05, 72, 1, true),
    new THREE.CircleGeometry(R, 72).rotateX(Math.PI / 2).translate(0, -0.025, 0),
  ]), M.plastic(0x141516, 0.6), [0, -0.025, 0]));
  // The control point at the edge of the field: an open tent over the pilot's table and laptop, two flight cases and
  // a generator beside it, and on a tripod the base station. It listens to the same satellites as the aircraft from a
  // place that is known, and sends them the difference: that is the correction from the ground.
  const TX = -1.15, TZ = 1.0, cloth = M.cloth(0xe9e6dc), dark = M.plastic(0x1d1f22, 0.6), white = M.plastic(0xecebe4, 0.5), cone = M.plastic(0xe0601c, 0.6);
  for (const [sx, sz] of FOUR) root.add(block(0.006, 0.1, 0.006, pole, [TX + sx * 0.094, 0.05, TZ + sz * 0.074]));
  root.add(part(new THREE.ConeGeometry(Math.SQRT1_2, 0.05, 4, 1, true).rotateY(Math.PI / 4).scale(0.2, 1, 0.16), cloth, [TX, 0.125, TZ]), part(new THREE.CylinderGeometry(Math.SQRT1_2, Math.SQRT1_2, 0.016, 4, 1, true).rotateY(Math.PI / 4).scale(0.2, 1, 0.16), cloth, [TX, 0.093, TZ]));
  root.add(block(0.05, 0.004, 0.12, white, [TX - 0.02, 0.042, TZ]), block(0.044, 0.04, 0.004, pole, [TX - 0.02, 0.02, TZ - 0.05]), block(0.044, 0.04, 0.004, pole, [TX - 0.02, 0.02, TZ + 0.05]));
  root.add(block(0.016, 0.0016, 0.022, dark, [TX - 0.02, 0.0448, TZ]), part(new THREE.BoxGeometry(0.0012, 0.015, 0.022).translate(0, 0.0075, 0).rotateZ(-0.25), dark, [TX - 0.012, 0.0456, TZ]));
  root.add(G.rod([TX + 0.094, 0.1, TZ - 0.074], [TX + 0.094, 0.21, TZ - 0.074], 0.0018, pole, 4), part(new THREE.CylinderGeometry(0.004, 0.004, 0.028, 5), white, [TX + 0.094, 0.224, TZ - 0.074]));
  root.add(block(0.055, 0.03, 0.035, dark, [-0.97, 0.015, 1.13]), block(0.056, 0.003, 0.036, pole, [-0.97, 0.021, 1.13]), block(0.05, 0.028, 0.035, dark, [-0.974, 0.044, 1.132]), block(0.051, 0.003, 0.036, pole, [-0.974, 0.05, 1.132]));
  root.add(block(0.06, 0.03, 0.03, M.plastic(0x8a1f16, 0.5), [-0.98, 0.017, 1.05]), block(0.064, 0.004, 0.034, dark, [-0.98, 0.002, 1.05]), block(0.05, 0.003, 0.006, dark, [-0.98, 0.036, 1.05]));
  for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.4; root.add(G.rod([-0.93, 0.085, 0.82], [-0.93 + Math.cos(a) * 0.032, 0, 0.82 + Math.sin(a) * 0.032], 0.0022, pole, 4)); }
  root.add(part(new THREE.CylinderGeometry(0.015, 0.015, 0.007, 10), white, [-0.93, 0.0905, 0.82]));
  // The antenna tripod and power case share the desk under the awning.
  root.add(G.wire([[-0.93, 0.088, 0.82], [-0.94, 0.009, 0.83], [-1.02, 0.003, 0.88],
    [TX, 0.003, TZ - 0.07], [TX, 0.044, TZ - 0.04], [TX - 0.02, 0.045, TZ]], 0.0016, dark, false, 6));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    root.add(G.rod([TX + sx * 0.094, 0.065, TZ + sz * 0.074],
      [TX + sx * 0.06, 0.1, TZ + sz * 0.074], 0.002, pole, 6));
  }
  // two of the crew, as plain figures for scale
  const figure = G.merge([new THREE.LatheGeometry([[0.0055, 0], [0.007, 0.03], [0.0095, 0.054], [0.004, 0.061]].map(([r, y]) => new THREE.Vector2(r, y)), 6), new THREE.SphereGeometry(0.0065, 6, 4).translate(0, 0.069, 0)]);
  const grey = M.plastic(0x8f9498, 0.8);
  root.add(part(figure, grey, [TX - 0.062, 0, TZ + 0.01]), part(figure.clone(), grey, [-0.99, 0, 0.9]));
  for (const x of [-0.9, 0.9]) for (const z of [0.49, 1.38]) root.add(part(new THREE.ConeGeometry(0.009, 0.024, 6, 1, true), cone, [x, 0.014, z]), block(0.022, 0.002, 0.022, cone, [x, 0.001, z]));
  fuse(root);
  root.add(bodies.mesh, domes.mesh, rotors.mesh, lights.points);

  const globe = new Float32Array(N * 3), cur = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; globe.set([Math.cos(a) * r * 0.66, 1.25 + y * 0.66, Math.sin(a) * r * 0.66], i * 3); cur.set(padAt(i), i * 3); }
  // The ring is an ellipse. Its angles are worked out so that every aircraft is as far from the next all the way round,
  // and they fly in two rows, one just outside the other, to leave room between them.
  const RX = 1.34, RY = 0.47, way = [0];
  for (let i = 1; i <= 360; i++) { const p = ((i - 0.5) / 360) * Math.PI * 2; way.push(way[i - 1] + Math.hypot(RX * Math.sin(p), RY * Math.cos(p))); }
  const evenly = (part: number): number => {
    const want = (((part % 1) + 1) % 1) * way[360];
    let a = 0, b = 360; while (b - a > 1) { const m = (a + b) >> 1; if (way[m] <= want) a = m; else b = m; }
    return ((a + (want - way[a]) / (way[b] - way[a])) / 360) * Math.PI * 2;
  };
  let stamp = '', word: V3[] = [];
  const col = new THREE.Color();
  // One step of every aircraft towards where it should be at this moment, or as far as `steps` of them would bring it.
  const fly = (t: number, steps = 1) => {
    const n = now();
    if (n.hhmm !== stamp) {
      stamp = n.hhmm; word = [];
      const d = figures(stamp);
      // two aircraft to every dot of the figure, so the strokes read as lines of light
      for (let y = 0; y < 7; y++) for (let x = 0; x < d.w; x++) if (d.on(x, y)) for (const o of [-0.25, 0.25]) word.push([(x - (d.w - 1) / 2) * 0.069, 1.545 - (y + o) * 0.077, 0]);
      word.length = Math.min(word.length, N - 60);
    }
    const phase = (t % 18) / 18, asGlobe = phase > 0.6, spin = t * 0.45;
    const ringN = N - word.length;
    for (let i = 0; i < N; i++) {
      const j = i * 3;
      let tx: number, ty: number, tz: number, hue: number, sat = 1, lum = 0.56;
      if (asGlobe) {
        const x = globe[j], z = globe[j + 2];
        tx = x * Math.cos(spin) - z * Math.sin(spin); ty = globe[j + 1]; tz = x * Math.sin(spin) + z * Math.cos(spin);
        hue = 0.52 + 0.3 * ((ty - 0.6) / 1.3);
      } else if (i < word.length) { const w = word[i]; tx = w[0]; ty = w[1]; tz = w[2]; hue = 0.1; sat = 0.55; lum = 0.7; }
      else { const a = evenly((i - word.length) / ringN + t * 0.019); const wide = 1 + (i % 2 ? 0.024 : -0.024); tx = Math.cos(a) * RX * wide; ty = 1.31 + Math.sin(a) * (RY + (i % 2 ? 0.033 : -0.033)); tz = 0; hue = 0.55 + 0.08 * Math.sin(a * 3); }
      const k = 1 - (1 - 0.042) ** steps;
      cur[j] += (tx - cur[j]) * k; cur[j + 1] += (ty - cur[j + 1]) * k; cur[j + 2] += (tz - cur[j + 2]) * k;
      // no aircraft holds perfectly still
      const x = cur[j] + Math.sin(t * 1.7 + i * 1.3) * 0.004, y = cur[j + 1] + Math.sin(t * 2.1 + i) * 0.005;
      bodies.put(i, x, y, cur[j + 2], 0, 0.06 * Math.sin(i * 1.7), 0); // they all face the same way
      lights.pos[j] = x; lights.pos[j + 1] = y - 0.004; lights.pos[j + 2] = cur[j + 2];
      col.setHSL(hue, sat, lum);
      lights.col[j] = col.r; lights.col[j + 1] = col.g; lights.col[j + 2] = col.b;
      domes.tint(i, 0.55 + 0.45 * col.r, 0.55 + 0.45 * col.g, 0.55 + 0.45 * col.b);
    }
    bodies.mesh.instanceMatrix.needsUpdate = true; domes.mesh.instanceColor!.needsUpdate = true; lights.flush(true);
  };
  // the show is already under way when the visitor arrives, with the aircraft on station
  fly(0, 400);
  let last = 0;
  bodies.done();
  return {
    root, inDark: 'better', glow: 0x8fb4ff, view: [10, 5],
    views: { night: { at: [0, 0.12, 3.5], to: [0, 1.2, 0], fov: 56 },
      // at the edge of the field, a little above the grass
      field: { at: [0, 0.12, 3.5], to: [0, 1.2, 0], fov: 56 },
      // the colon of the time: there are always aircraft here while the figures are up
      close: { at: [0.2, 1.25, 0.35], to: [0, 1.31, 0] },
    },
    // as fast on a slow machine as on a quick one
    update: ({ t }) => { const dt = t - last; last = t; fly(t, THREE.MathUtils.clamp(dt * 60, 0, 6)); },
  };
}

/** Five by seven dots for the digits and the colon, row by row from the top: the time is spelled in falling water. */
const DROP_FONT: Record<string, string[]> = {
  '0': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'], '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'], '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'], '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'], '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ':': ['0', '1', '1', '0', '1', '1', '0'],
};

/**
 * Water curtain display: a bar of valves over a basin. Each valve lets a drop fall when its dot of the picture is
 * dark, row after row from the bottom of the picture up, so the drops fall in the shape of the picture and it lasts
 * as long as the fall. Here the picture is the time, released every two and a half seconds, and the fall is slowed
 * to about a second, as long as the words of Julius Popp's bit.fall last.
 */
export function waterCurtain(): Built {
  const root = G.group();
  const COLS = 32, PITCH = 0.05, W = COLS * PITCH, TOP = 2.05, FLOOR = 0.17, ROWS = 7, PX = W / 2 + 0.16, T = Math.PI / 2;
  const metal = M.steel(1), steel = M.steel(), dark = M.dark(), black = M.black(), rubber = M.rubber();
  // the frame: two square posts on base plates with levelling feet, a beam across, and a gusset in each top corner
  for (const sx of [-1, 1]) {
    const x = sx * PX;
    root.add(G.box(0.07, TOP + 0.1, 0.07, metal, [x, 0.05 + (TOP + 0.1) / 2, 0]), G.box(0.19, 0.02, 0.62, steel, [x + sx * 0.05, 0.04, 0], 0));
    for (const sz of [-1, 1]) root.add(G.cyl(0.022, 0.03, rubber, [x + sx * 0.09, 0.015, sz * 0.27], 16), G.cyl(0.006, 0.03, steel, [x + sx * 0.09, 0.05, sz * 0.27], 8));
    const gusset = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.13, 0), new THREE.Vector2(0, -0.13)]);
    const gm = G.extruded(gusset, 0.012, metal, [x - sx * 0.035, TOP + 0.12, 0], 0.002);
    if (sx > 0) gm.scale.x = -1;
    root.add(gm);
  }
  root.add(G.box(2 * PX + 0.07, 0.08, 0.1, metal, [0, TOP + 0.16, 0]));
  // under the beam, the manifold: a pipe that feeds every valve, held in clamps, with the valve bar below it
  root.add(G.rod([-W / 2 - 0.04, TOP + 0.09, -0.035], [W / 2 + 0.06, TOP + 0.09, -0.035], 0.022, M.steel(0), 20));
  for (const cx of [-0.6, 0, 0.6]) root.add(G.box(0.03, 0.06, 0.06, dark, [cx, TOP + 0.1, -0.035]));
  for (const sx of [-1, 1]) root.add(G.cyl(0.026, 0.02, steel, [sx * (W / 2 + 0.05), TOP + 0.09, -0.035], 20).rotateZ(T));
  root.add(G.rbox(W + 0.06, 0.05, 0.07, 0.012, dark, [0, TOP + 0.045, 0]));
  // a solenoid valve on every nozzle: a black body with a copper coil band, a lead going up to the bus, and a brass tip
  const valves = new Swarm(G.merge([
    new THREE.CylinderGeometry(0.014, 0.014, 0.05, 16),
    new THREE.CylinderGeometry(0.017, 0.017, 0.009, 6).translate(0, -0.021, 0),
  ]), black, COLS);
  // the two wires of every coil go up to the cable on the front of the bar
  const coils = new Swarm(G.merge([new THREE.CylinderGeometry(0.0155, 0.0155, 0.016, 10), ...[-1, 1].map((q) => new THREE.BoxGeometry(0.003, 0.044, 0.003).rotateX(0.5).translate(q * 0.006, 0.02, 0.026))]), M.copper(), COLS);
  // brass: the nozzle, and the branch that brings water from the pipe down through the bar to its own valve
  const tips = new Swarm(G.merge([new THREE.LatheGeometry([[0.0017, -0.003], [0.0017, -0.011], [0.004, -0.011],
    [0.004, -0.006], [0.007, 0.003], [0.007, 0.011]].map(([r, y]) => new THREE.Vector2(r, y)), 12),
  new THREE.CylinderGeometry(0.0095, 0.0095, 0.052, 8).rotateX(-0.72).translate(0, 0.108, -0.019)]), M.brass(), COLS);
  for (let i = 0; i < COLS; i++) { const x = (i - (COLS - 1) / 2) * PITCH; valves.put(i, x, TOP + 0.0, 0.0); coils.put(i, x, TOP + 0.004, 0); tips.put(i, x, TOP - 0.036, 0); }
  valves.done(); coils.done(); tips.done();
  for (const s of [valves.mesh, coils.mesh, tips.mesh]) s.userData.noShadow = true;
  root.add(valves.mesh, coils.mesh, tips.mesh);
  // the flat cable that switches the valves runs along the front of the bar to the controller on the right post
  root.add(G.box(W, 0.03, 0.003, M.plastic(0x8a8f94, 0.6), [0, TOP + 0.047, 0.0365], 0));
  const CY = 1.35;
  root.add(G.rbox(0.2, 0.3, 0.106, 0.014, M.plastic(0x2a2d31, 0.5), [PX + 0.04, CY, 0.087]), vents(0.12, 0.08, 6, [PX + 0.04, CY - 0.07, 0.1405]));
  root.add(jewel(0x40d070, 0.009, [PX + 0.0, CY + 0.09, 0.141]), jewel(0x3fa9ff, 0.009, [PX + 0.08, CY + 0.09, 0.141]), toggle([PX + 0.04, CY + 0.02, 0.14], true));
  root.add(screws([[PX - 0.04, CY + 0.13, 0.141], [PX + 0.12, CY + 0.13, 0.141], [PX - 0.04, CY - 0.13, 0.141], [PX + 0.12, CY - 0.13, 0.141]], 0.007));
  root.add(G.wire([[W / 2 - 0.01, TOP + 0.05, 0.036], [PX - 0.02, TOP + 0.02, 0.06], [PX + 0.0, CY + 0.6, 0.06], [PX + 0.02, CY + 0.145, 0.08]], 0.008, rubber, false, 5));
  // The pump stands on feet of its own behind the post. It draws from the basin, its hose climbs the post to the
  // manifold and its lead goes to the controller, which has a mains lead that lies on the stand.
  const pumpX = PX + 0.08, pumpZ = -0.33;
  root.add(G.rbox(0.2, 0.2, 0.22, 0.016, M.enamel(0x2f4858), [pumpX, 0.13, pumpZ]), G.cyl(0.05, 0.04, steel, [pumpX, 0.245, pumpZ], 24));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(G.cyl(0.016, 0.036, rubber, [pumpX + sx * 0.07, 0.016, pumpZ + sz * 0.08], 6));
  root.add(G.wire([[pumpX, 0.26, pumpZ], [pumpX, 0.4, pumpZ + 0.02], [PX + 0.02, 0.62, -0.09], [PX + 0.01, 0.8, -0.055], [PX + 0.01, TOP - 0.1, -0.055], [PX - 0.02, TOP + 0.07, -0.05], [W / 2 + 0.06, TOP + 0.09, -0.035]], 0.017, rubber, false, 5));
  root.add(G.wire([[W / 2, 0.1, -0.24], [W / 2, 0.1, -0.3], [W / 2 + 0.05, 0.1, pumpZ], [pumpX - 0.09, 0.1, pumpZ]], 0.017, rubber, false, 5), G.cyl(0.026, 0.02, steel, [W / 2, 0.1, -0.256], 16).rotateX(T));
  for (const hy of [0.8, 1.6]) root.add(G.box(0.056, 0.025, 0.044, steel, [PX + 0.007, hy, -0.057]));
  // a clip closes each end of the hose: on the outlet of the pump and on the end of the pipe
  root.add(G.cyl(0.023, 0.02, steel, [W / 2 + 0.076, TOP + 0.088, -0.037], 12).rotateZ(T), G.cyl(0.023, 0.022, steel, [pumpX, 0.285, pumpZ], 12));
  root.add(G.box(0.02, 0.07, 0.07, black, [pumpX + 0.105, 0.16, pumpZ + 0.03], 0), G.cyl(0.026, 0.02, steel, [pumpX - 0.105, 0.1, pumpZ], 10).rotateZ(T), G.box(0.03, 0.03, 0.03, black, [W / 2 + 0.085, FLOOR + 0.018, 0.13], 0));
  root.add(G.wire([[pumpX + 0.095, 0.16, pumpZ + 0.03], [pumpX + 0.13, 0.3, -0.2], [PX + 0.1, 0.7, 0.03], [PX + 0.08, CY - 0.3, 0.09], [PX + 0.08, CY - 0.145, 0.09]], 0.007, rubber, false, 4));
  root.add(G.wire([[PX + 0.12, CY - 0.145, 0.1], [PX + 0.13, 0.6, 0.11], [PX + 0.14, 0.12, 0.16], [PX + 0.13, 0.012, 0.3], [PX - 0.02, 0.012, 0.4]], 0.009, rubber, false, 4), G.box(0.07, 0.03, 0.045, rubber, [PX - 0.05, 0.016, 0.4], 0.006), blades(0.034, 0.014, 0.032, steel, [PX - 0.1, 0.016, 0.4]));
  // the lamps under the water have a lead too, over the end of the trough and up the post
  root.add(G.wire([[W / 2 + 0.05, FLOOR - 0.036, 0.14], [W / 2 + 0.07, FLOOR + 0.012, 0.13], [PX - 0.01, FLOOR + 0.03, 0.11], [PX - 0.01, 0.5, 0.05], [PX - 0.01, CY - 0.3, 0.05], [PX - 0.02, CY - 0.145, 0.07]], 0.006, rubber, false, 4));
  // the basin: a stainless trough with a rolled rim, water in it, a grating to break the fall, and lamps under the water
  const BW = W + 0.19, BD = 0.5;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(G.cyl(0.03, 0.042, rubber, [sx * (BW / 2 - 0.1), 0.021, sz * 0.18], 8));
  // Leave the trough open above the submerged lamps.
  root.add(G.box(BW, 0.018, BD, dark, [0, 0.049, 0], 0));
  for (const s of [-1, 1]) root.add(G.box(BW, 0.112, 0.02, dark, [0, 0.114, s * (BD - 0.02) / 2], 0),
    G.box(0.02, 0.112, BD - 0.04, dark, [s * (BW - 0.02) / 2, 0.114, 0], 0));
  root.add(G.box(BW + 0.02, 0.02, 0.025, steel, [0, FLOOR + 0.005, BD / 2]), G.box(BW + 0.02, 0.02, 0.025, steel, [0, FLOOR + 0.005, -BD / 2]));
  for (const sx of [-1, 1]) root.add(G.box(0.025, 0.02, BD, steel, [sx * BW / 2, FLOOR + 0.005, 0]));
  const pool = new THREE.MeshPhysicalMaterial({ color: 0x1f4152, roughness: 0.04, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.55, emissive: 0x3f93b8, emissiveIntensity: 0.1 });
  root.add(G.plane(BW - 0.04, BD - 0.04, pool, [0, FLOOR - 0.012, 0]).rotateX(-T));
  const bars = new Swarm(new THREE.BoxGeometry(0.006, 0.012, BD - 0.06), steel, 60);
  for (let i = 0; i < 60; i++) bars.put(i, -BW / 2 + 0.05 + i * ((BW - 0.1) / 59), FLOOR - 0.004, 0);
  bars.done(); bars.mesh.userData.noShadow = true; root.add(bars.mesh);
  root.add(G.box(BW - 0.03, 0.008, 0.03, steel, [0, FLOOR - 0.037, 0.14], 0));
  const glow = M.glow(0xbfe6ff, 1.4);
  for (let i = 0; i < 8; i++) root.add(G.box(0.1, 0.008, 0.05, glow, [(i - 3.5) * (W / 8), FLOOR - 0.03, 0.14], 0));
  fuse(root);

  // two pictures can be in the air at once: one falling, the next just leaving the valves
  const MAX = COLS * ROWS * 2;
  const water = new THREE.MeshPhysicalMaterial({ color: 0xa9cddf, emissive: 0x4a93bd, emissiveIntensity: 0.3, roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.8 });
  const drops = new Swarm(new THREE.SphereGeometry(0.0138, 10, 7), water, MAX);
  drops.mesh.userData.noShadow = true;
  root.add(drops.mesh);
  // where a drop lands on the water it leaves a ring that spreads and is gone
  const RINGS = MAX;
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xcfeaff, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending });
  const rings = new Swarm(new THREE.RingGeometry(0.8, 1, 24).rotateX(-T), ringMat, RINGS);
  rings.mesh.userData.noShadow = true;
  root.add(rings.mesh);
  /** The dots of the time, as columns and rows, centred on the bar. */
  const bitmap = (text: string): [number, number][] => {
    const glyphs = [...text].map((ch) => DROP_FONT[ch] ?? DROP_FONT['0']);
    const wide = glyphs.reduce((n, g) => n + g[0].length + 1, -1);
    let x0 = Math.floor((COLS - wide) / 2);
    const dots: [number, number][] = [];
    for (const g of glyphs) { g.forEach((row, r) => [...row].forEach((b, c) => { if (b === '1') dots.push([x0 + c, r]); })); x0 += g[0].length + 1; }
    return dots;
  };
  const EVERY = 2.5, FALL = 1.05, G2 = (2 * (TOP - FLOOR)) / (FALL * FALL), LAND = Math.sqrt((2 * (TOP - 0.04 - FLOOR)) / G2), SPREAD = 0.7;
  let shownTime = '', pattern: [number, number][] = [];
  return {
    root, views: {
      across: { at: [0, 1.35, 4.2], to: [0, 1.15, 0], fov: 36, play: 0.25 },
      under: { at: [0.3, 1.6, 0.9], to: [0, 2.0, 0], fov: 42, play: 0.15 },
    },
    inDark: 'glows', glow: 0xbfe6ff, view: [-14, 4],
    update: (env) => {
      // after dark the lamps light the water from below
      pool.emissiveIntensity = 0.1 + 0.55 * (1 - env.lights);
      // and the falling drops catch it
      water.emissive.setHex(env.lights > 0.5 ? 0x4a93bd : 0xbfe6ff); water.emissiveIntensity = 0.3 + 0.6 * (1 - env.lights);
      const time = now().hhmm;
      if (time !== shownTime) { shownTime = time; pattern = bitmap(time); }
      let k = 0, n = 0;
      for (const back of [0, 1]) {
        // shifted so that a still, which is taken at 2.8 seconds, catches a picture halfway down
        const t = env.t + 0.55, start = (Math.floor(t / EVERY) - back) * EVERY, age = t - start;
        if (age < 0 || age > LAND + SPREAD + ROWS * 0.06) continue;
        for (const [c, r] of pattern) {
          // the bottom row leaves first; each row above leaves a moment later, so the gaps grow as the drops accelerate
          const tau = age - (ROWS - 1 - r) * 0.06, x = (c - (COLS - 1) / 2) * PITCH;
          if (tau < 0) continue;
          if (tau < LAND && k < MAX) drops.put(k++, x, TOP - 0.04 - 0.5 * G2 * tau * tau, 0, 0, 0, 0, 0.95, 1 + Math.min(0.45, tau * 0.8), 0.95);
          else if (tau < LAND + SPREAD && n < RINGS) {
            const f = (tau - LAND) / SPREAD, fade = (1 - f) * (1 - f);
            rings.put(n, x, FLOOR - 0.008, 0, 0, 0, 0, 0.015 + 0.09 * f);
            rings.tint(n++, fade, fade, fade);
          }
        }
      }
      // Only submit the drops and ripples alive in this frame.
      drops.mesh.count = k; rings.mesh.count = n;
      drops.done(); rings.done();
    },
  };
}

/** Enlarged droplet shift register after US3972595A. The edge reservoir and
 * orthogonal copper field coils are illustrative laboratory hardware; the
 * displayed droplets move one cell per rotating-field cycle. */
export function ferrofluidDisplay(): Built {
  const root = G.group();
  // Laid out to figures 1 and 2 of US patent 3,972,595, turned a quarter so that the registers run from left to right.
  // Round the edge of a flat cell of clear liquid goes a reservoir, walled off by a rib with two openings. Inside it lie
  // the registers, one to a row. The clock stands on two lines, so that the cell can be nearly square, as it is drawn there.
  const C = 15, R = 16, P = 0.0768, W = (C + 9.4) * P, H = 22.4 * P, Y = 1.32, X0 = 0.1 * P;
  // The reservoir's own track: how large it is, the round of its corners, and how far its teeth reach on either side.
  const RW = W - 0.297, RH = 1.43, RC = 0.19, REACH = 0.052, CORNER = 0.3;
  const caseMat = M.dark(), steelMat = M.steel(), brassMat = M.brass(), Q = Math.PI / 2;
  const xAt = (c: number) => X0 + (c - (C - 1) / 2) * P, yAt = (r: number) => Y + ((R - 1) / 2 - r) * P;
  /** The way round the reservoir, from the middle of the right side and over the top. `u` runs from 0 to 1. */
  const loop = (u: number): { x: number; y: number; nx: number; ny: number } => {
    const a = RH / 2 - RC, b = RW - 2 * RC, arc = Q * RC, whole = 2 * (2 * a + b + 2 * arc);
    const back = (((u % 1) + 1) % 1) >= 0.5, s0 = ((((u % 1) + 1) % 1) % 0.5) * whole;
    let s = s0, x: number, y: number, t: number;
    if (s < a) { x = RW / 2; y = s; t = 0; }
    else if ((s -= a) < arc) { t = s / RC; x = RW / 2 - RC + RC * Math.cos(t); y = a + RC * Math.sin(t); }
    else if ((s -= arc) < b) { x = b / 2 - s; y = RH / 2; t = Q; }
    else if ((s -= b) < arc) { t = Q + s / RC; x = -b / 2 + RC * Math.cos(t); y = a + RC * Math.sin(t); }
    else { s -= arc; x = -RW / 2; y = a - s; t = 2 * Q; }
    const q = back ? -1 : 1;
    return { x: q * x, y: Y + q * y, nx: q * Math.cos(t), ny: q * Math.sin(t) };
  };

  // The backing is a pale sheet behind the rear plate. The room lights it, and the drops stand dark against it.
  const backC = screen(128, 128), bg = backC.ctx;
  bg.fillStyle = '#dad4c6'; bg.fillRect(0, 0, 128, 128);
  const vig = bg.createRadialGradient(64, 64, 24, 64, 64, 90);
  vig.addColorStop(0, 'rgba(244,240,230,0.55)'); vig.addColorStop(0.78, 'rgba(222,216,202,0.18)'); vig.addColorStop(1, 'rgba(164,158,144,0.42)');
  bg.fillStyle = vig; bg.fillRect(0, 0, 128, 128); backC.tex.needsUpdate = true;
  const pale = new THREE.MeshStandardMaterial({ map: backC.tex, roughness: 0.78, metalness: 0.02 });
  const sheet = G.slab(W, H, CORNER, 0.02, pale, [0, Y, 0.0145], 0), suv = sheet.geometry.attributes.uv, sp = sheet.geometry.attributes.position;
  for (let i = 0; i < suv.count; i++) suv.setXY(i, sp.getX(i) / W + 0.5, sp.getY(i) / H + 0.5);
  root.add(sheet);

  const frame = G.group();
  // the base, and the two legs that carry the cell by its frame, in front of the magnet
  frame.add(G.rbox(2.2, 0.085, 0.86, 0.024, caseMat, [0, 0.0425, -0.12]));
  frame.add(G.bezel(W + 0.07, H + 0.07, W - 0.05, H - 0.05, CORNER - 0.025, 0.02, steelMat, [0, Y, 0.127], CORNER + 0.035, 0.004), G.bezel(W + 0.07, H + 0.07, W - 0.02, H - 0.02, CORNER - 0.01, 0.018, steelMat, [0, Y, -0.0045], CORNER + 0.035, 0.004));
  for (const x of [-0.5, 0.5]) {
    frame.add(G.box(0.05, Y - H / 2 - 0.095, 0.05, steelMat, [x, (Y - H / 2 + 0.075) / 2, 0.03], 0), G.box(0.14, 0.02, 0.16, steelMat, [x, 0.095, 0.06], 0));
    // a plate at the head of each leg takes the bolts of the frame
    frame.add(G.box(0.12, 0.07, 0.014, steelMat, [x, Y - H / 2 - 0.03, 0.002], 0));
    for (const s of [-1, 1]) frame.add(G.cyl(0.013, 0.012, caseMat, [x + s * 0.045, 0.11, 0.1], 6), G.cyl(0.013, 0.012, caseMat, [x + s * 0.045, 0.11, 0.015], 6));
  }
  // twelve pillars between the two halves of the frame clamp the plates on their gasket
  const fixings: V3[] = [];
  const hold = (x: number, y: number) => { fixings.push([x, Y + y, 0.1365]); frame.add(G.rod([x, Y + y, 0.0], [x, Y + y, 0.12], 0.009, steelMat, 6)); };
  for (const s of [-1, 1]) for (const f of [-0.42, 0, 0.42]) { hold(f * 1.3, s * (H / 2 + 0.0195)); hold(s * (W / 2 + 0.0195), f * 1.08); }

  // THE MAGNET. A disc wider than the cell turns behind it, and its field lies across the whole of the picture. One turn
  // takes every droplet one place on. To hold a picture still, the disc stands still.
  const RM = 0.64 * W, mz = -0.085;
  const disc = new THREE.CylinderGeometry(RM, RM, 0.05, 64).rotateX(Q), collar = new THREE.CylinderGeometry(0.11, 0.11, 0.04, 24).rotateX(Q).translate(0, 0, -0.045);
  const mark = (at: number, colour: number, wide: number, z: number) => tinted(new THREE.RingGeometry(RM - 0.13, RM - 0.012, 10, 1, at - wide / 2, wide).rotateX(z < 0 ? Math.PI : 0).translate(0, 0, z).toNonIndexed(), colour);
  const bare = (g: THREE.BufferGeometry, colour: number) => tinted(g.index ? g.toNonIndexed() : g, colour);
  // painted at its two poles, on both faces, so that its turning can be followed
  const magnet = new THREE.Mesh(G.merge([bare(disc, 0x34373b), bare(collar, 0x9aa0a6), mark(Q, 0xb5281e, 0.34, 0.0258), mark(-Q, 0xe9e7df, 0.34, 0.0258), mark(Q, 0xe9e7df, 0.34, -0.0258), mark(-Q, 0xb5281e, 0.34, -0.0258)]),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.25 }));
  magnet.position.set(0, Y, mz); magnet.name = 'Rotating magnet'; magnet.userData.loose = true; root.add(magnet);
  // the stepping motor that turns it, on its own pillar
  frame.add(G.rod([0, Y, -0.13], [0, Y, -0.2], 0.022, steelMat, 12), G.box(0.3, 0.3, 0.2, caseMat, [0, Y, -0.29], 0.01), G.box(0.32, 0.32, 0.016, steelMat, [0, Y, -0.196], 0));
  frame.add(G.box(0.2, Y - 0.24, 0.05, steelMat, [0, (Y - 0.15 + 0.085) / 2, -0.36], 0), G.box(0.05, Y - 0.24, 0.12, steelMat, [0, (Y - 0.15 + 0.085) / 2, -0.29], 0), G.box(0.34, 0.02, 0.3, steelMat, [0, 0.095, -0.32], 0));
  // a shelf at the head of the pillar takes the motor, bolted through its foot
  frame.add(G.box(0.4, 0.016, 0.22, steelMat, [0, Y - 0.158, -0.29], 0), ...[-1, 1].flatMap((x) => [G.box(0.05, 0.05, 0.2, steelMat, [x * 0.17, Y - 0.127, -0.29], 0), G.cyl(0.013, 0.012, brassMat, [x * 0.183, Y - 0.096, -0.24], 6), G.cyl(0.013, 0.012, brassMat, [x * 0.183, Y - 0.096, -0.34], 6)]));
  for (const x of [-1, 1]) for (const z of [-0.21, -0.43]) frame.add(G.cyl(0.016, 0.014, caseMat, [x * 0.14, 0.112, z], 6));
  for (const x of [-1, 1]) for (const y of [-1, 1]) frame.add(G.cyl(0.012, 0.01, brassMat, [x * 0.125, Y + y * 0.125, -0.392], 8).rotateX(Q));
  // The driver, which turns the magnet and works the switches, with its lead to the wall.
  frame.add(G.box(0.4, 0.17, 0.2, caseMat, [-0.78, 0.17, -0.38], 0.006), G.box(0.34, 0.11, 0.006, steelMat, [-0.78, 0.17, -0.483], 0));
  frame.add(G.wire([[-0.1, Y - 0.13, -0.38], [-0.13, Y - 0.24, -0.4], [-0.125, 0.5, -0.4], [-0.2, 0.2, -0.42], [-0.45, 0.15, -0.4], [-0.57, 0.16, -0.38]], 0.013, caseMat, false, 5));
  frame.add(G.wire([[-0.7, 0.15, -0.48], [-0.71, 0.12, -0.54], [-0.71, 0.05, -0.6], [-0.66, 0.014, -0.66], [-0.45, 0.014, -0.7]], 0.013, caseMat, false, 5), G.box(0.09, 0.036, 0.055, caseMat, [-0.4, 0.018, -0.7], 0), blades(0.045, 0.018, 0.04, steelMat, [-0.334, 0.018, -0.7]));
  // A flat cable takes the conductors of the switches from the edge of the rear plate, past the rim of the magnet.
  const CX = -W / 2 - 0.075;
  frame.add(G.box(0.06, R * P + 0.03, 0.02, caseMat, [CX + 0.012, Y, 0.026], 0), G.box(0.045, 0.1, 0.024, caseMat, [CX, Y - R * P / 2 - 0.05, 0.022], 0));
  const low = Y - R * P / 2 - 0.1;
  frame.add(G.box(0.04, low - 0.26, 0.004, brassMat, [CX, (low + 0.26) / 2, 0.022], 0), G.box(0.04, 0.004, 0.254, brassMat, [CX, 0.2, -0.163], 0));
  const bend = G.box(0.04, 0.004, 0.086, brassMat, [CX, 0.23, -0.007], 0); bend.rotation.x = -Q / 2;
  // a clip on a post holds the cable where it turns
  frame.add(bend, G.box(0.07, 0.03, 0.05, steelMat, [CX + 0.02, 0.2, -0.3], 0), G.box(0.03, 0.115, 0.03, steelMat, [CX, 0.1405, -0.1], 0), G.box(0.06, 0.008, 0.03, steelMat, [CX, 0.2055, -0.1], 0));
  fuse(frame); root.add(frame);

  // THE TRACKS, of thin magnetic metal laid on the rear plate. Along every row goes a rib with a tooth on either side at
  // each place. As the field turns, the drops are drawn from tooth to tooth.
  const trackMat = new THREE.MeshStandardMaterial({ color: 0xb6b9ae, roughness: 0.4, metalness: 0.55 });
  const point = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-P * 0.42, 0), new THREE.Vector2(P * 0.42, 0), new THREE.Vector2(0, P * 0.42)]));
  const tracks = new Swarm(point, trackMat, C * R * 2), stems = new Swarm(new THREE.BoxGeometry(P, 0.008, 0.004), trackMat, R * C);
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const i = r * C + c;
    tracks.put(i * 2, xAt(c), yAt(r), 0.031); tracks.put(i * 2 + 1, xAt(c), yAt(r), 0.031, 0, 0, Math.PI);
    stems.put(i, xAt(c), yAt(r), 0.0305);
  }
  tracks.done(); stems.done(); tracks.mesh.name = 'Propagation bars'; stems.mesh.name = 'Propagation stems'; root.add(tracks.mesh, stems.mesh);
  const returns = G.group(), returnMat = new THREE.MeshStandardMaterial({ color: 0x6e7874, roughness: 0.32, metalness: 0.78 });
  returns.name = 'Peripheral magnetic return structures';
  const spike = (x: number, y: number, long: number, half: number, turn: number, mat = returnMat) => returns.add(new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, -half), new THREE.Vector2(long, 0), new THREE.Vector2(0, half)])).rotateZ(turn).translate(x, y, 0.031), mat));
  // the reservoir's sawtooth track, all the way round, but for its two openings
  const TEETH = 100, open = (u: number) => Math.min(Math.abs(((u + 0.25) % 0.5) - 0.25), 1) < 0.008;
  for (let i = 0; i < TEETH; i++) {
    const u = (i + 0.5) / TEETH; if (open(u)) continue;
    const { x, y, nx, ny } = loop(u), turn = Math.atan2(ny, nx);
    spike(x, y, REACH, 0.021, turn); spike(x, y, REACH, 0.021, turn + Math.PI);
  }
  // small discs of the same metal hold a stock of liquid beside it, along the top and the bottom, outside the rib and inside it
  for (const q of [-1, 1]) for (const [away, size] of [[0.083, 0.013], [-0.07, 0.01]]) for (let i = 0; i < 11; i++) returns.add(new THREE.Mesh(new THREE.CircleGeometry(size, 10).translate((i - 5) * 0.1, Y + q * (RH / 2 + away), 0.0295), returnMat));
  // At the left of each row stand its generator, which pinches a drop off the stock at every turn, and its switch: a
  // loop in a conductor, which lets the drop into the row or sends it back. At the right the row gives its drops back.
  const wireMat = M.copper(0);
  const GX = xAt(0) - 1.3 * P, SX = xAt(0) - P, EX = xAt(C - 1) + 0.95 * P;
  for (let r = 0; r < R; r++) {
    const y = yAt(r);
    returns.add(G.box(0.01, P * 0.84, 0.004, returnMat, [GX, y, 0.0305], 0));
    for (const e of [-1, 1]) for (const q of [-1, 1]) spike(GX, y + e * P * 0.21, P * 0.4, P * 0.2, q > 0 ? 0 : Math.PI);
    for (const e of [-1, 1]) returns.add(G.box(SX + 0.55 * P + W / 2 + 0.03, 0.009, 0.0024, wireMat, [(SX + 0.55 * P - W / 2 - 0.03) / 2, y + e * P * 0.26, 0.0297], 0));
    returns.add(G.box(0.009, P * 0.52 + 0.009, 0.0024, wireMat, [SX + 0.55 * P, y, 0.0297], 0));
    spike(xAt(C - 1) + P * 0.5, y, P * 0.4, P * 0.2, 0, trackMat); returns.add(G.box(0.008, P * 0.6, 0.004, trackMat, [EX + P * 0.14, y, 0.0305], 0));
  }
  fuse(returns); root.add(returns);

  // soft shadows on the rear plate behind the drops
  const shC = screen(64, 64), sg = shC.ctx.createRadialGradient(32, 32, 6, 32, 32, 30);
  sg.addColorStop(0, 'rgba(10,12,14,0.34)'); sg.addColorStop(0.6, 'rgba(14,16,18,0.16)'); sg.addColorStop(1, 'rgba(14,16,18,0)');
  shC.ctx.fillStyle = sg; shC.ctx.fillRect(0, 0, 64, 64); shC.tex.needsUpdate = true;
  const dropShadows = new Swarm(new THREE.PlaneGeometry(P * 0.96, P * 0.96), new THREE.MeshBasicMaterial({ map: shC.tex, transparent: true, depthWrite: false }), R * (C + 1));
  dropShadows.mesh.userData.noShadow = true; root.add(dropShadows.mesh);

  // black liquid with a wet shine
  const liquid = new THREE.MeshPhysicalMaterial({ color: 0x010203, roughness: 0.03, metalness: 0.04, clearcoat: 1.0, clearcoatRoughness: 0.02, envMapIntensity: 1.38 });
  // A confined drop has broad faces and a curved meniscus rim.
  const radius = P * 0.43, drop = new THREE.SphereGeometry(radius, 12, 7);
  const vertices = drop.getAttribute('position'), normals = drop.getAttribute('normal'), normal = new THREE.Vector3();
  for (let i = 0; i < vertices.count; i++) {
    const z = vertices.getZ(i) / radius;
    vertices.setZ(i, radius * z * (1.35 - 0.35 * z * z));
    normal.set(normals.getX(i), normals.getY(i), normals.getZ(i) / (1.35 - 1.05 * z * z)).normalize();
    normals.setXYZ(i, normal.x, normal.y, normal.z);
  }
  // the stock: drops drawn out between the teeth of the reservoir, outside the rib and inside it
  const STORE = 44, BACKS = 14, drops = new Swarm(drop, liquid, R * (C + 1) + BACKS + STORE);
  drops.mesh.name = 'Magnetic droplets'; drops.mesh.userData.noShadow = true; root.add(drops.mesh);

  // The cell: two plates of glass on a rubber gasket. The rib of the reservoir and the two bars that shut the picture off
  // from it stand between the plates as well.
  const rear = G.slab(W, H, CORNER, 0.003, M.glass(0xebeae4, 0.03), [0, Y, 0.027], 0);
  rear.name = 'Liquid cell rear glass';
  const front = G.slab(W, H, CORNER, 0.018, M.glass(0xf2f0ea, 0.04, 0.58), [0, Y, 0.107], 0);
  front.name = 'Liquid cell front glass';
  const seal = G.group(), gasket = M.rubber(), MID = 0.06325, DEEP = 0.0695;
  seal.name = 'Liquid cell perimeter seal';
  seal.add(G.bezel(W - 0.002, H - 0.002, W - 0.06, H - 0.06, CORNER - 0.03, DEEP, gasket, [0, Y, MID], CORNER, 0));
  for (const half of [0, 0.5]) {
    const line = Array.from({ length: 41 }, (_, i) => loop(half + 0.009 + (i / 40) * 0.482)), T = 0.005;
    const band = new THREE.Shape([...line.map((p) => new THREE.Vector2(p.x + p.nx * T, p.y + p.ny * T)), ...line.reverse().map((p) => new THREE.Vector2(p.x - p.nx * T, p.y - p.ny * T))]);
    seal.add(new THREE.Mesh(new THREE.ExtrudeGeometry(band, { depth: DEEP, bevelEnabled: false }).translate(0, 0, MID - DEEP / 2), gasket));
  }
  for (const q of [-1, 1]) seal.add(G.box((C + 1.6) * P, 0.008, DEEP, gasket, [X0, Y + q * (R * P / 2 + 0.012), MID], 0));
  fuse(seal);
  root.add(rear, front, seal, screws(fixings, 0.012, 'z', M.dark()));

  // hours over minutes
  const read = (text: string) => { const over = figures(text.slice(0, 2)), under = figures(text.slice(3)); return (c: number, r: number) => (r < 7 ? over.on(c - 2, r) : r > 8 && under.on(c - 2, r - 9)); };
  let cycle = -1, a = read(now().hhmm), b = a;
  return {
    root, inDark: 'vanishes', view: [18, 8],
    views: { drops: { at: [0.66, Y + 0.62, 1.2], to: [0.14, Y + 0.3, 0.05], fov: 40 } },
    update: ({ t }) => {
      const k = Math.floor(t / 12), phase = t % 12;
      if (k !== cycle) { a = b; b = read(now().hhmm); if (cycle < 0) a = b; cycle = k; }
      const n = Math.min(C, Math.max(0, (phase - 4) * C / 5)), shift = Math.floor(n), f = n - shift;
      // one turn of the magnet to each place, clockwise as the patent has it
      magnet.rotation.z = -2 * Math.PI * f;
      // The field lies from pole to pole. Every drop is drawn out along it and turns with it, most while it crosses from
      // one tooth to the next, and a drop at rest still stands a little long.
      const field = magnet.rotation.z, pull = Math.sin(f * Math.PI), tall = 1.1 + 0.42 * pull, slim = 1 / Math.sqrt(tall), dip = -0.008 * Math.sin(f * Math.PI * 2);
      let j = 0;
      for (let r = 0; r < R; r++) for (let c = -1; c < C; c++) {
        if (c < 0 && (shift >= C || f === 0)) continue;
        const from = c - shift, on = from >= 0 ? a(from, r) : b(C + from, r);
        if (!on) continue;
        const x = xAt(c + f), y = yAt(r) + dip;
        drops.put(j, x, y, 0.066, 0, 0, field, slim, tall, 0.49);
        dropShadows.put(j, x + 0.005, y - 0.008, 0.036, 0, 0, field, slim, tall, 1);
        j++;
      }
      const shown = j;
      // those that have left a row go home round the edge, half of them over the top and half below
      for (let i = 0; i < BACKS; i++) {
        const u = ((i + (i % 2) * 0.5) / BACKS + (k + n / C) * 0.75) % 1, p = loop(i % 2 ? 0.02 + u * 0.46 : 0.98 - u * 0.46);
        drops.put(j++, p.x + p.nx * 0.03, p.y + p.ny * 0.03, 0.064, 0, 0, field, 0.6, 1, 0.5);
      }
      for (let i = 0; i < STORE; i++) {
        const p = loop((i + 0.5) / STORE), q = i % 2 ? 0.032 : -0.032;
        drops.put(j++, p.x + p.nx * q, p.y + p.ny * q, 0.064, 0, 0, field, 0.5, 0.9, 0.5);
      }
      drops.mesh.count = j; drops.done();
      dropShadows.mesh.count = shown; dropShadows.done();
    },
  };
}
