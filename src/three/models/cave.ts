import { G, M, NOISE, THREE, screen, type Built, type V3 } from '../kit';
import { walkIn } from '../scale';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { roomLit, type Block, type Lights, type Sheet } from '../roomlight';
import { chamber, type Finish } from '../walk/chamber';
import { ROOMS } from '../walk/plan';
import { Worlds, type Pane } from './worlds';

/**
 * The CAVE, as it was shown in Chicago in July 1992: three walls and a floor for screens, and round them, in the dark,
 * what makes the pictures. The layout is that of the laboratory's own animation (Milana Huang, in the film of 1993) and of
 * its papers. Three projectors stand on the floor and shoot at mirrors, which fold the light onto the backs of the walls.
 * The fourth rides on top of the frame and shoots up at a mirror, which sends it down onto the floor from the front, so
 * that whoever stands inside throws a shadow behind them. docs/references/cave.md has what was looked at.
 *
 * What the screens show is in worlds.ts.
 */

/**
 * Bakes the still, solid parts of a model into one mesh for each kind of material, so that many small parts cost a
 * handful of draw calls. The same as the one in h7.ts. Anything that moves, glows or is seen through is left alone.
 */
function fuse(root: THREE.Object3D, keep: THREE.Object3D[] = []): void {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert();
  const lots = new Map<string, { mat: THREE.Material; geos: THREE.BufferGeometry[]; from: THREE.Mesh[]; quiet: boolean }>();
  const walk = (o: THREE.Object3D): void => {
    if (keep.includes(o) || o.userData.moves || o.userData.noFit) return;
    const m = o as THREE.Mesh, mat = m.material as THREE.MeshStandardMaterial;
    if (m.isMesh && !(o as THREE.InstancedMesh).isInstancedMesh && !Array.isArray(mat) && mat.isMeshStandardMaterial && !mat.transparent && !o.children.length && !o.renderOrder && mat.defines?.FINISH !== 2) {
      const at = inv.clone().multiply(m.matrixWorld), kind = mat.defines?.FINISH as number | undefined;
      const plain = kind !== undefined || (!mat.map && !mat.emissiveMap && mat.emissive.getHex() === 0);
      const quiet = !!o.userData.noShadow, key = (plain ? [mat.color.getHex(), mat.roughness, mat.metalness, kind, mat.defines?.GRAIN, mat.side].join() : mat.uuid) + (quiet ? 'q' : '');
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(g.attributes.position.count * 2, 2));
      g.applyMatrix4(at);
      let lot = lots.get(key);
      if (!lot) lots.set(key, lot = { mat, geos: [], from: [], quiet });
      lot.geos.push(g); lot.from.push(m);
    }
    for (const kid of [...o.children]) walk(kid);
  };
  walk(root);
  for (const lot of lots.values()) {
    if (lot.geos.length < 2) { for (const g of lot.geos) g.dispose(); continue; }
    const all = new THREE.Mesh(G.merge(lot.geos), lot.mat);
    for (const g of lot.geos) g.dispose();
    all.userData.noShadow = lot.quiet;
    root.add(all);
    for (const m of lot.from) { m.removeFromParent(); m.geometry.dispose(); }
  }
}

/** Every mesh under a group as one shape, in the group's own coordinates. */
function weld(g: THREE.Object3D): THREE.BufferGeometry {
  g.updateMatrixWorld(true);
  const inv = g.matrixWorld.clone().invert(), geos: THREE.BufferGeometry[] = [];
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    for (const name of Object.keys(geo.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') geo.deleteAttribute(name);
    geos.push(geo.applyMatrix4(inv.clone().multiply(m.matrixWorld)));
  });
  const out = G.merge(geos);
  for (const geo of geos) geo.dispose();
  return out;
}

/** A plain cylinder for a small part. */
const stub = (r: number, h: number, mat: THREE.Material, p?: V3, seg = 12, rTop = r): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, r, h, seg), mat);
  if (p) m.position.set(p[0], p[1], p[2]);
  return m;
};
const ball = (r: number, mat: THREE.Material, p: V3, sx = 1, sy = 1, sz = 1): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
  m.position.set(p[0], p[1], p[2]); m.scale.set(sx, sy, sz);
  return m;
};

// the room, in metres. Ten feet a side, as the room shown at conferences was
const S = 3.05, H = S / 2, Y0 = 0.1, TOP = Y0 + S;

/** The screens as windows, seen from inside: left, back, right and floor. */
const PANES: Pane[] = [
  { a: [-H, Y0, H], b: [-H, Y0, -H], c: [-H, TOP, H] },
  { a: [-H, Y0, -H], b: [H, Y0, -H], c: [-H, TOP, -H] },
  { a: [H, Y0, -H], b: [H, Y0, H], c: [H, TOP, -H] },
  { a: [-H, Y0, H], b: [H, Y0, H], c: [-H, Y0, -H] },
];
/** For each screen where its projector stands, and the middle of its mirror. The mirror is turned so that the one is seen in it from the middle of the screen. */
const LIGHT: { from: V3; by: V3 }[] = [
  { from: [-2.7, 0.68, -1.6], by: [-4, 1.55, 0.25] },
  { from: [1.55, 0.68, -4.25], by: [-0.45, 1.55, -5.15] },
  { from: [2.7, 0.68, -1.6], by: [4, 1.55, 0.25] },
  { from: [0, TOP + 0.52, -1.75], by: [0, TOP + 0.98, 0.72] },
];

/**
 * The picture as it is seen on a screen. The projector behind it shines through more or less straight on, so there is
 * a brighter patch where the screen, the eye and the lens stand in one line, and it goes along when one walks. Those who
 * are not tracked wear no glasses either, and see the pictures for both eyes at once.
 */
/** How bright a screen is as a whole: the smallest copy of its picture that is still its own. The pictures are kept as the eye sees them, so they are bent towards light. */
const SHINE = /* glsl */ `uniform sampler2D tL; uniform float uAvg, uPower; uniform vec3 uView; vec3 shine(int i) { vec3 c = textureLod(tL, vec2(i == 1 || i == 3 ? 0.75 : 0.25, i > 1 ? 0.75 : 0.25), uAvg).rgb; c = mix(vec3(dot(c, vec3(0.333))), c, 0.75); return c * (0.25 + 0.75 * c) * uPower; }`;
const PICTURE = /* glsl */ `
  ${SHINE}
  uniform sampler2D tR; uniform vec3 uFig, uProj, uLens[4]; uniform float uL, uBoth, uFigOn; varying vec3 vObj, vUv, vOther; varying float vKind;
  vec3 at(sampler2D t, vec2 uv, float k) { return texture2D(t, (clamp(uv, 0.002, 0.998) + vec2(mod(k, 2.0), floor(k * 0.5 + 0.01))) * 0.5).rgb; }
  void main() {
    float k = floor(vUv.z + 0.5);
    vec3 c = at(tL, vUv.xy, k); if (uBoth > 0.0) c = mix(c, max(c, at(tR, vUv.xy, k)) * 0.62 + (c + at(tR, vUv.xy, k)) * 0.19, uBoth);
    // the screens light one another too, which takes a little off the depth of the black
    c += vOther;
    if (vKind > 0.5) { gl_FragColor = vec4(c * 0.6, 1.0); return; }
    vec3 src = k < 0.5 ? uLens[0] : k < 1.5 ? uLens[1] : k < 2.5 ? uLens[2] : uLens[3], to = normalize(uView - vObj);
    if (k < 2.5) { float line = max(0.0, dot(normalize(vObj - src), to)); c *= (gl_FrontFacing ? 0.74 : 0.34) + (gl_FrontFacing ? 0.5 : 0.1) * pow(line, 3.5); }
    else {
      // the floor is painted board, lit from the front and above: whoever stands in the room throws a shadow on it, mostly behind them
      c *= 0.8;
      if (uFigOn > 0.5) {
        vec3 ray = normalize(uProj - vObj); float t = (uFig.z - vObj.z) / ray.z; vec3 q = vObj + ray * max(t, 0.0); float y = clamp(q.y, ${(Y0 + 0.05).toFixed(3)}, ${(Y0 + 1.6).toFixed(3)});
        float d = length(q.xz - uFig.xz), r = y > ${(Y0 + 1.45).toFixed(3)} ? 0.1 : y < ${(Y0 + 0.85).toFixed(3)} ? 0.14 : 0.2;
        c *= 1.0 - 0.9 * (1.0 - smoothstep(r - 0.04, r + 0.06, d)) * step(0.0, t) * step(q.y, ${(Y0 + 1.76).toFixed(3)});
      }
    }
    // the sheet goes round a thin cable at the two back corners, and ends a hair above the floor
    float e = min(min(length(vObj.xz - vec2(-${H.toFixed(4)}, -${H.toFixed(4)})), length(vObj.xz - vec2(${H.toFixed(4)}, -${H.toFixed(4)}))), max(vObj.y - ${Y0.toFixed(3)}, min(${H.toFixed(4)} - abs(vObj.x), vObj.z + ${H.toFixed(4)})));
    c *= 1.0 - 0.45 * (1.0 - smoothstep(0.003, 0.006 + length(fwidth(vObj)), e));
    // black is not quite black, and by day the light of the hall washes over all of it
    c += vec3(0.008, 0.008, 0.013) * (gl_FrontFacing ? 1.0 : 0.6);
    c = c * (1.0 - 0.2 * uL) + vec3(0.36, 0.37, 0.39) * uL * (gl_FrontFacing ? 0.5 : 0.75);
    gl_FragColor = vec4(c, 1.0);
  }`;

/** Plain ways to make boxes and cables: hardly anything here is looked at from closer than an arm's length, and there is a lot of it. */
const soft = (w: number, h: number, d: number, r: number, mat: THREE.Material, p: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 1, r), mat); m.position.set(...p); return m; };
const flex = (pts: V3[], r: number, mat: THREE.Material) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), pts.length * 3, r, 4), mat);

/** The lay figure: a jointed dummy of turned wood, with no face. Each limb is its own part, so that it can walk. */
function layFigure(wood: THREE.Material, steel: THREE.Material) {
  const limb = (r0: number, r1: number, len: number) => stub(r0, len, wood, [0, -len / 2, 0], 14, r1);
  const body = G.group(
    ball(0.15, wood, [0, 0.95, 0], 1, 0.72, 0.7), ball(0.085, wood, [0, 1.08, 0]), ball(0.17, wood, [0, 1.3, 0], 1, 1.12, 0.66),
    stub(0.045, 0.1, wood, [0, 1.52, 0]), ball(0.1, wood, [0, 1.64, 0.005], 0.92, 1.2, 1.05),
    ball(0.055, wood, [-0.19, 1.42, 0]), ball(0.055, wood, [0.19, 1.42, 0]), ball(0.062, wood, [-0.09, 0.87, 0]), ball(0.062, wood, [0.09, 0.87, 0]),
  );
  // the shutter glasses, with the sensor that reports where the head is on the bridge, and its cable leaving at the back.
  // Frame, lenses and sensor are each one shape
  const pale = M.plastic(0xe4e2dc, 0.45), lens = new THREE.MeshStandardMaterial({ color: 0x14161b, roughness: 0.1, metalness: 0.4 });
  const one = (mat: THREE.Material, quiet: boolean, ...parts: THREE.Object3D[]) => { const m = new THREE.Mesh(weld(G.group(...parts)), mat); m.userData.noShadow = quiet; return m; };
  // white, with the works in thick temples. The sensor stands off from them on a stalk, five and a half inches above the eyes, away from their metal
  const specs = G.group(
    one(pale, false, soft(0.196, 0.066, 0.034, 0.012, pale, [0, 1.655, 0.108]), soft(0.026, 0.044, 0.19, 0.009, pale, [-0.1, 1.66, 0.02]), soft(0.026, 0.044, 0.19, 0.009, pale, [0.1, 1.66, 0.02]), soft(0.04, 0.03, 0.045, 0.006, pale, [0.03, 1.8, 0.075]), G.box(0.03, 0.02, 0.03, pale, [0.1, 1.688, -0.01], 0)),
    one(steel, true, flex([[0.1, 1.69, -0.01], [0.105, 1.75, -0.02], [0.09, 1.79, 0.02], [0.05, 1.8, 0.07]], 0.004, steel)),
    one(lens, true, ...[-1, 1].map((sx) => G.box(0.078, 0.046, 0.006, lens, [sx * 0.046, 1.655, 0.126], 0))),
  );
  body.add(specs);
  /** A leg: the thigh turns at the hip, the shin at the knee. */
  const leg = (sx: number) => {
    const shin = G.group(limb(0.048, 0.036, 0.4), ball(0.04, wood, [0, -0.41, 0]), G.box(0.075, 0.05, 0.21, wood, [0, -0.425, 0.05], 0.02));
    shin.position.y = -0.42;
    const thigh = G.group(limb(0.07, 0.052, 0.42), ball(0.05, wood, [0, -0.42, 0]), shin);
    thigh.position.set(sx * 0.09, 0.87, 0);
    return { thigh, shin };
  };
  /** An arm: the upper arm turns at the shoulder, the forearm at the elbow. */
  const arm = (sx: number) => {
    const hand = ball(0.045, wood, [0, -0.3, 0.01], 0.7, 1.3, 1);
    const fore = G.group(limb(0.036, 0.028, 0.25), ball(0.03, wood, [0, -0.255, 0]), hand);
    fore.position.y = -0.29;
    const upper = G.group(limb(0.048, 0.04, 0.28), ball(0.04, wood, [0, -0.29, 0]), fore);
    upper.position.set(sx * 0.2, 1.42, 0);
    return { upper, fore };
  };
  const L = leg(-1), R = leg(1), LA = arm(-1), RA = arm(1);
  // the wand, held in the right hand along the line of the forearm: a long white bar with three buttons, and its cable out of the end
  const grey = M.plastic(0x2a2c30, 0.45), wand = G.group(one(pale, false, soft(0.045, 0.27, 0.036, 0.012, pale, [0, -0.4, 0])), one(grey, true, ...[0, 1, 2].map((i) => stub(0.008, 0.008, grey, [0, -0.43 - i * 0.026, 0.02], 8).rotateX(Math.PI / 2))));
  RA.fore.add(wand);
  // each limb, like the body, becomes one shape, so the figure costs a few draw calls
  const solid = (g: THREE.Group, keep: THREE.Object3D[] = []) => {
    const kids = g.children.filter((k) => !keep.includes(k));
    const tmp = G.group(); for (const k of kids) tmp.add(k.clone());
    const one = new THREE.Mesh(weld(tmp), wood);
    for (const k of kids) g.remove(k);
    g.add(one);
    return g;
  };
  solid(L.shin); solid(R.shin); solid(L.thigh, [L.shin]); solid(R.thigh, [R.shin]);
  solid(LA.fore); solid(LA.upper, [LA.fore]); solid(RA.fore, [wand]); solid(RA.upper, [RA.fore]);
  const frame = body.children.filter((k) => k !== specs && (k as THREE.Mesh).material === wood);
  const torso = new THREE.Mesh(weld(G.group(...frame.map((k) => k.clone()))), wood);
  for (const k of frame) body.remove(k);
  body.add(torso, L.thigh, R.thigh, LA.upper, RA.upper);
  const fig = G.group(body);
  fig.traverse((o) => { o.userData.moves = true; });
  return { fig, body, L, R, LA, RA, wand };
}

/** One of the big projectors: three picture tubes behind three lenses, red, green and blue, in a pale cabinet with rounded shoulders. Its lenses face -z. */
function projector(): { body: THREE.Group; /** What shines on it: three lenses and a lamp. */ lit: THREE.BufferGeometry[] } {
  const shell = M.plastic(0xb9b3a6, 0.5), dark = M.dark(), black = M.black(), g = G.group(soft(0.68, 0.24, 0.9, 0.05, shell, [0, -0.03, 0.46]), soft(0.56, 0.12, 0.8, 0.05, shell, [0, 0.11, 0.47]), G.box(0.6, 0.17, 0.02, black, [0, -0.02, 0.006], 0));
  const lit: THREE.BufferGeometry[] = [], col = new THREE.Color();
  const tint = (geo: THREE.BufferGeometry, c: number) => { col.set(c); const n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) col.toArray(a, i * 3); geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo; };
  ([[-0.19, 0xff4a3a], [0, 0x4aff7a], [0.19, 0x5a8cff]] as [number, number][]).forEach(([x, c]) => { const barrel = stub(0.07, 0.11, dark, [x, -0.02, -0.045], 20, 0.066); barrel.rotation.x = Math.PI / 2; g.add(barrel); lit.push(tint(new THREE.CircleGeometry(0.056, 20).rotateY(Math.PI).translate(x, -0.02, -0.102), c)); });
  lit.push(tint(new THREE.SphereGeometry(0.01, 10, 6).translate(0.28, 0.02, 0.912), 0x58ff8a));
  for (let i = 0; i < 6; i++) g.add(G.box(0.42, 0.01, 0.006, black, [0, -0.09 + i * 0.03, 0.912], 0));
  return { body: g, lit };
}

/** A beam of light from one point to four corners: its four sides. */
function sides(apex: V3, quad: V3[], out: number[]): void { for (let i = 0; i < 4; i++) out.push(...apex, ...quad[i], ...quad[(i + 1) % 4]); }

export function cave(): Built {
  const root = G.group(), v = (p: V3) => new THREE.Vector3(...p), arr = (p: THREE.Vector3) => p.toArray() as V3;
  const tube = M.plastic(0xc4c8cc, 0.32), board = M.plastic(0x34363a, 0.75), steel = M.steel(), black = M.black(), pale = M.plastic(0xb9b3a6, 0.5), dark = M.dark(), wood = M.wood(0xd9b98c, 1), ply = M.plastic(0x8f8577, 0.8);

  // ---------- the pictures ----------
  const worlds = new Worlds(PANES, Y0, matchMedia('(pointer: coarse)').matches ? 512 : 1024);
  const u = {
    tL: { value: worlds.seen[1].texture }, tR: { value: worlds.seen[2].texture }, uAvg: { value: Math.log2(worlds.seen[1].width / 2) }, uPower: { value: 1 }, uView: { value: new THREE.Vector3(0, 1.6, 4) }, uFig: { value: new THREE.Vector3() }, uProj: { value: new THREE.Vector3() },
    uLens: { value: PANES.map(() => new THREE.Vector3()) }, uL: { value: 1 }, uBoth: { value: 1 }, uFigOn: { value: 1 },
  };
  const picture = new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, toneMapped: false, fragmentShader: PICTURE,
    vertexShader: SHINE + 'attribute vec3 at; attribute float kind; varying vec3 vObj, vUv, vOther; varying float vKind; void main() { vObj = position; vUv = at; vKind = kind; vOther = vec3(0.0); for (int i = 0; i < 4; i++) if (abs(float(i) - at.z) > 0.5) vOther += shine(i) * 0.0018; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }' });
  picture.addEventListener('dispose', () => worlds.dispose());
  const pos: number[] = [], at: number[] = [], kind: number[] = [], idx: number[] = [];
  /** A patch of picture: where the point (s, t) of screen k is seen. In squares, because on a slanted mirror the picture is slanted too. */
  const patch = (k: number, n: number, where: (s: number, t: number) => THREE.Vector3, on: number) => {
    const first = pos.length / 3;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { pos.push(...arr(where(i / n, j / n))); at.push(i / n, j / n, k); kind.push(on); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = first + j * (n + 1) + i; idx.push(q, q + 1, q + n + 2, q, q + n + 2, q + n + 1); }
  };

  // ---------- the way of the light ----------
  const rays: number[] = [], silver = new THREE.MeshStandardMaterial({ color: 0x8b8e96, roughness: 0.04, metalness: 1 });
  const lenses: THREE.BufferGeometry[] = [];
  LIGHT.forEach((l, k) => {
    const p = PANES[k], a = v(p.a), r = v(p.b).sub(a), up = v(p.c).sub(a), on = (s: number, t: number) => a.clone().addScaledVector(r, s).addScaledVector(up, t);
    patch(k, 1, on, 0);
    const F = v(l.from), B = v(l.by), way = B.clone().sub(F).normalize(), n = on(0.5, 0.5).sub(B).normalize().sub(way).normalize();
    // the projector as it is seen in the mirror: from there the light goes straight to the screen
    const ghost = F.clone().addScaledVector(n, -2 * F.clone().sub(B).dot(n)); u.uLens.value[k].copy(ghost);
    const onMirror = (s: number, t: number) => { const c = on(s, t), d = c.clone().sub(ghost); return ghost.clone().addScaledVector(d, B.clone().sub(ghost).dot(n) / d.dot(n)); };
    patch(k, 6, (s, t) => onMirror(s, t).addScaledVector(n, 0.012), 1);
    const corners = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => arr(onMirror(s, t))), wall = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => arr(on(s, t)));
    sides(arr(F), corners, rays);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; rays.push(...corners[i], ...wall[i], ...wall[j], ...corners[i], ...wall[j], ...corners[j]); }
    // the mirror is as large as the light needs, and a hand more
    const X = (k === 3 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0).cross(n)).normalize(), Y = n.clone().cross(X).normalize(), xs = corners.map((c) => v(c).sub(B).dot(X)), ys = corners.map((c) => v(c).sub(B).dot(Y));
    const x0 = Math.min(...xs) - 0.07, x1 = Math.max(...xs) + 0.07, y0 = Math.min(...ys) - 0.07, y1 = Math.max(...ys) + 0.07, w = x1 - x0, h = y1 - y0, mir = G.group(G.plane(w, h, silver, [0, 0, 0.004]), G.box(w, h, 0.012, ply, [0, 0, -0.006], 0), G.rod([-w / 2, -h / 2, -0.03], [w / 2, h / 2, -0.03], 0.012, tube, 6), G.rod([w / 2, -h / 2, -0.03], [-w / 2, h / 2, -0.03], 0.012, tube, 6));
    for (const s of [-1, 1]) mir.add(G.box(0.045, h + 0.09, 0.05, tube, [s * (w / 2 + 0.022), 0, -0.012], 0), G.box(w, 0.045, 0.05, tube, [0, s * (h / 2 + 0.022), -0.012], 0));
    const mid = B.clone().addScaledVector(X, (x0 + x1) / 2).addScaledVector(Y, (y0 + y1) / 2);
    mir.applyMatrix4(new THREE.Matrix4().makeBasis(X, Y, n).setPosition(mid)); root.add(mir);
    const foot = (s: number, t: number, back = 0.03) => mid.clone().addScaledVector(X, s * (w / 2 + 0.022)).addScaledVector(Y, t * (h / 2 + 0.03)).addScaledVector(n, -back);
    if (k < 3) for (const s of [-1, 1]) {
      // it stands on two legs, with a strut behind each and a sandbag on its foot
      const low = foot(s, -1), g = low.clone().setY(0.03), rear = low.clone().addScaledVector(n, -0.3).setY(0.03);
      root.add(G.rod(arr(low), arr(g), 0.02, tube, 6), G.rod(arr(foot(s, 0.35)), arr(rear), 0.014, tube, 6), G.rod(arr(g.clone().addScaledVector(n, 0.12)), arr(rear), 0.02, tube, 6), soft(0.16, 0.09, 0.26, 0.04, black, arr(rear.clone().setY(0.085))));
    } else for (const s of [-1, 1]) {
      // it hangs over the open side on four stays from the top of the frame
      root.add(G.rod(arr(foot(s, -1)), [s * (H + 0.07), TOP + 0.09, H + 0.07], 0.012, tube, 6), G.rod(arr(foot(s, 1)), [s * (H + 0.07), TOP + 0.09, -0.35], 0.012, tube, 6));
    }
    // the projector looks at it. Three stand on the floor on a low table, the fourth on a shelf on the frame
    const made = projector(), pr = made.body; pr.position.copy(F); pr.lookAt(B.clone().sub(F).multiplyScalar(-1).add(F)); root.add(pr);
    pr.updateMatrixWorld(true); for (const x of made.lit) lenses.push(x.applyMatrix4(pr.matrix));
    // it tips its nose up on a stand with four legs
    if (k < 3) for (const x of [-0.27, 0.27]) for (const z of [0.1, 0.84]) { const q = pr.localToWorld(new THREE.Vector3(x, -0.13, z)); root.add(G.rod(arr(q), [q.x, 0, q.z], 0.016, black, 6), G.box(0.09, 0.02, 0.09, black, [q.x, 0.01, q.z], 0)); }
  });
  u.uProj.value.copy(u.uLens.value[3]);
  const lamps = new THREE.Mesh(G.merge(lenses), new THREE.MeshBasicMaterial({ vertexColors: true })); lamps.userData.noShadow = true; root.add(lamps);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('at', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('kind', new THREE.Float32BufferAttribute(kind, 1)); g.setIndex(idx);
  const screens = new THREE.Mesh(g, picture); screens.userData.noShadow = true; root.add(screens);
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rays, 3));
  
  // each beam has the colour of its picture, and is densest at the lens, where all of it goes through a hand's breadth
  const per = rays.length / 3 / 4, dense = new Float32Array(rays.length / 3), whose = new Float32Array(rays.length / 3);
  for (let i = 0; i < dense.length; i++) { const k = Math.floor(i / per), q = i % per; whose[i] = k; dense[i] = q < 12 ? (q % 3 ? 0.2 : 1) : [0.2, 0.045, 0.045, 0.2, 0.045, 0.2][(q - 12) % 6]; }
  rg.setAttribute('dense', new THREE.BufferAttribute(dense, 1)); rg.setAttribute('whose', new THREE.BufferAttribute(whose, 1));
  const beamMat = new THREE.ShaderMaterial({ uniforms: { ...u, uHaze: { value: 0 }, uDrift: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `${SHINE} attribute float dense, whose; varying vec3 vC, vP; void main() { vP = position; vC = (shine(int(whose + 0.5)) + 0.02) * dense; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    // the air is never still: thin smoke drifts through the light
    fragmentShader: `uniform float uHaze, uDrift; varying vec3 vC, vP; ${NOISE}
      void main() {
        float s = vnoise(vP * 2.4 + vec3(uDrift * 0.1, -uDrift * 0.06, uDrift * 0.04));
        gl_FragColor = vec4(vC * uHaze * (0.35 + 1.1 * s * s), 1.0);
        #include <colorspace_fragment>
      }` }), beams = new THREE.Mesh(rg, beamMat); beams.userData.noShadow = true; root.add(beams);

  // ---------- the frame ----------
  // The floor is painted board on a low deck, with a lip on the open side and a strip of grey carpet before it
  root.add(G.box(S + 0.3, Y0 - 0.004, S + 0.42, board, [0, Y0 / 2, 0.06], 0), G.profile([[H + 0.27, 0], [H + 0.27, 0.025], [H + 0.42, 0]], S + 0.3, board, [0, 0, 0], 0.004), G.box(5, 0.012, 1, board, [0, 0.006, H + 0.98], 0));
  // stainless steel, because the trackers go by magnetism: a cage round the screens, and behind it a second pair of posts that helps to carry the projector
  const B = 0.06, O = H + 0.075, top = TOP + 0.06, REAR = -O - 0.55, bar = (a: V3, b: V3) => { const A = v(a), d = v(b).sub(A), m = G.box(Math.abs(d.x) + B, Math.abs(d.y) + B, Math.abs(d.z) + B, tube, arr(A.addScaledVector(d, 0.5)), 0); root.add(m); };
  for (const s of [-1, 1]) {
    for (const z of [O, -O, REAR]) bar([s * O, 0.03, z], [s * O, top, z]);
    bar([s * O, top, O], [s * O, top, REAR]); bar([s * O, Y0 - 0.03, O], [s * O, Y0 - 0.03, -O]);
  }
  for (const z of [O, -O, REAR]) bar([-O, top, z], [O, top, z]);
  bar([-O, Y0 - 0.03, -O], [O, Y0 - 0.03, -O]);
  // the shelf of the fourth projector
  root.add(G.box(1.1, 0.03, 1.15, black, [0, top + 0.05, -1.55], 0), G.box(0.06, 0.2, 0.06, tube, [-0.3, top + 0.16, -1.6], 0), G.box(0.06, 0.2, 0.06, tube, [0.3, top + 0.16, -1.6], 0));
  // the three walls are one long sheet round two cables of an eighth of an inch, laced to the rails above
  for (const s of [-1, 1]) root.add(G.rod([s * (H + 0.008), Y0, -H - 0.008], [s * (H + 0.008), top, -H - 0.008], 0.0032, steel, 6));
  for (let i = -9; i <= 9; i++) { const t = (i * S) / 19; root.add(G.box(0.012, 0.05, 0.004, steel, [t, TOP + 0.02, -H - 0.012], 0)); for (const s of [-1, 1]) root.add(G.box(0.004, 0.05, 0.012, steel, [s * (H + 0.012), TOP + 0.02, t], 0)); }
  const bolts: V3[] = []; for (const s of [-1, 1]) for (const y of [0.35, 1.2, 2.1, 2.95]) bolts.push([s * O, y, O + B / 2]); for (const q of bolts) root.add(G.box(0.02, 0.02, 0.012, steel, q, 0));
  // a loudspeaker in each upper corner, turned to the middle
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const box = G.group(soft(0.2, 0.32, 0.19, 0.012, black), stub(0.07, 0.012, dark, [0, -0.05, 0.096], 14).rotateX(Math.PI / 2), stub(0.026, 0.012, dark, [0, 0.09, 0.096], 10).rotateX(Math.PI / 2)); box.position.set(x * (O - 0.12), top + 0.2, z * (O - 0.12)); box.rotation.set(0.5, Math.atan2(-x, -z), 0, 'YXZ'); root.add(box); }
  // the source of the tracker: a pale cube of coils that hangs from threads in the middle, over everybody's head, on its own cable
  const TY = TOP - 0.2; root.add(soft(0.062, 0.062, 0.062, 0.006, pale, [0, TY, 0]));
  for (const x of [-1, 1]) for (const z of [-1, 1]) root.add(G.rod([x * 0.031, TY + 0.025, z * 0.031], [x * O, top - 0.03, z * O], 0.0016, tube, 4));
  root.add(flex([[0, TY + 0.03, 0], [0.03, TY + 0.16, -0.1], [0.02, TOP + 0.03, -0.7], [0.1, top + 0.04, -1.1]], 0.006, black));
  // the infrared emitters that keep the shutters of the glasses in step, on the rail over the back wall
  const eyes: THREE.BufferGeometry[] = [];
  for (const s of [-1, 1]) { root.add(G.box(0.12, 0.05, 0.05, black, [s * 0.9, top + 0.05, -O + 0.06], 0)); for (let i = -1; i <= 1; i++) for (const dy of [-0.01, 0.01]) eyes.push(new THREE.CircleGeometry(0.007, 8).translate(s * 0.9 + i * 0.031, top + 0.05 + dy, -O + 0.0865)); }
  // cables tied down one of the posts, as they are in every picture of it
  for (const [dx, dz, r] of [[0.045, 0, 0.009], [0.05, 0.02, 0.006], [0.043, -0.022, 0.007]] as V3[]) root.add(flex([[O + dx, top, REAR + dz], [O + dx + 0.01, 2, REAR + dz], [O + dx, 1, REAR + dz * 1.4], [O + dx + 0.05, 0.05, REAR + 0.1], [O + 0.6, 0.02, REAR + 0.5]], r, black));

  // ---------- what works the pictures ----------
  // four graphics workstations, one to a screen, in dark red, each the size of a small refrigerator, and a brown one that keeps them in step
  const red = M.plastic(0x64182a, 0.45), CX = -4.42;
  for (let i = 0; i < 5; i++) { const z = 2.02 + i * 0.44, c = i === 4 ? board : red, h = i === 4 ? 0.52 : 0.72; root.add(soft(0.6, h, 0.35, 0.025, c, [CX, h / 2 + 0.03, z]), G.box(0.012, h * 0.34, 0.3, black, [CX + 0.302, h * 0.3, z], 0), G.box(0.014, 0.05, 0.2, dark, [CX + 0.302, h * 0.8, z], 0)); for (let k = 0; k < 5; k++) root.add(G.box(0.006, 0.008, 0.28, c, [CX + 0.31, h * 0.18 + k * h * 0.06, z], 0)); eyes.push(new THREE.CircleGeometry(0.008, 8).rotateY(Math.PI / 2).translate(CX + 0.312, h * 0.8, z + 0.12)); if (i < 4) root.add(flex([[CX + 0.1, 0.05, z - 0.18], [-3.6, 0.015, 1.5 + i * 0.05], [-2.9, 0.015, 0.4 - i * 0.12], [-2.5, 0.015, -0.6 - i * 0.2]], 0.008, black)); }
  // the operator's table: two monitors, a keyboard, the synthesizer that makes the sounds, and its rack
  const DX = 4.4, table = board;
  root.add(G.box(0.74, 0.035, 2.05, table, [DX, 0.72, 2.75], 0)); for (const x of [-0.32, 0.32]) for (const z of [1.78, 3.72]) root.add(G.rod([DX + x, 0, z], [DX + x, 0.71, z], 0.018, black, 6));
  const view = screen(256, 128), c = view.ctx; c.fillStyle = '#3d1d86'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#c9b8ff'; for (let y = 10; y < 118; y += 7) c.fillRect(8, y, 18 + ((y * 37) % 84), 3); c.fillStyle = '#5a35b8'; c.fillRect(0, 0, 128, 6); c.fillStyle = '#050406'; c.fillRect(128, 0, 128, 128); c.strokeStyle = '#ff8a3c'; c.lineWidth = 3; for (const r of [14, 24, 34, 44]) { c.beginPath(); c.arc(192, 64, r, 0, 7); c.stroke(); } view.tex.needsUpdate = true;
  const faces: THREE.BufferGeometry[] = [];
  [[3.4, 0], [2.86, 1]].forEach(([z, k]) => { root.add(soft(0.36, 0.38, 0.44, 0.03, pale, [DX + 0.08, 0.98, z]), G.box(0.2, 0.05, 0.26, pale, [DX + 0.08, 0.765, z], 0), G.box(0.01, 0.31, 0.38, black, [DX - 0.102, 0.985, z], 0)); const f = new THREE.PlaneGeometry(0.34, 0.265).rotateY(-Math.PI / 2).translate(DX - 0.109, 0.988, z), uv = f.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, (uv.getX(i) + k) / 2); faces.push(f); });
  root.add(soft(0.17, 0.03, 0.44, 0.008, pale, [DX - 0.24, 0.75, 3.36]), soft(0.3, 0.08, 0.98, 0.012, black, [DX - 0.12, 0.78, 2.13]), G.box(0.13, 0.022, 0.86, pale, [DX - 0.2, 0.828, 2.13], 0));
  for (let i = 0; i < 35; i++) if (![2, 6].includes(i % 7)) root.add(G.box(0.08, 0.016, 0.013, black, [DX - 0.175, 0.846, 2.13 - 0.43 + ((i + 1) * 0.86) / 35], 0));
  root.add(G.box(0.46, 0.5, 0.5, black, [DX, 0.28, 2.2], 0)); for (let k = 0; k < 4; k++) { root.add(G.box(0.01, 0.09, 0.44, k % 2 ? pale : dark, [DX - 0.234, 0.12 + k * 0.11, 2.2], 0)); eyes.push(new THREE.CircleGeometry(0.006, 6).rotateY(-Math.PI / 2).translate(DX - 0.241, 0.12 + k * 0.11, 2.05)); }
  const lights = new THREE.Mesh(G.merge(eyes), M.glow(0x3a0808, 0.6)), panels = new THREE.Mesh(G.merge(faces), new THREE.MeshBasicMaterial({ map: view.tex })); lights.userData.noShadow = panels.userData.noShadow = true; root.add(lights, panels);

  // on a block the whole of it stands on a violet floor, as it did in the laboratory's animation
  const slab = G.box(9.9, 0.08, 10.2, M.paper(0x4a2f86), [0, -0.042, -1.05], 0); root.add(slab); slab.userData.moves = true;

  // the visitor inside: a lay figure in shutter glasses, with the wand
  const { fig, body, L, R, LA, RA, wand } = layFigure(wood, steel);
  root.add(fig);
  // the cables of the two sensors, thin and tethered: down the back of the figure, onto the floor, and out under the
  // back right corner of the screen to the electronics
  const exit = new THREE.Vector3(H - 0.04, Y0 + 0.006, -H + 0.04);
  const cables = [0, 1].map(() => {
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6 * 3), 3));
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x8d9096 })); line.frustumCulled = false; line.userData.noFit = true;
    root.add(line);
    return line;
  });

  fuse(root, [fig, screens, beams, panels, slab]);
  // ---------- the light in the hall ----------
  // each screen shines to both sides: most of it on through the cloth into the room, and some back at the projector
  const shining: Lights = { uniforms: u, head: SHINE, light: (i) => `shine(${i})` };
  const sheet = (of: number, out: V3): Sheet[] => { const p = PANES[of], du = v(p.b).sub(v(p.a)), dv = v(p.c).sub(v(p.a)), n = du.clone().cross(dv).normalize(), off = v(out).normalize().multiplyScalar(0.03), faces = n.dot(v(out)) > 0; return [{ of, a: arr(v(p.a).add(off)), u: arr(faces ? du : dv), v: arr(faces ? dv : du), gain: 1.1 }, { of, a: arr(v(p.a).sub(off)), u: arr(faces ? dv : du), v: arr(faces ? du : dv), gain: 1 }]; };
  const blocks: Block[] = [
    [-H - 0.012, -H + 0.012, Y0, TOP, -H, H], [H - 0.012, H + 0.012, Y0, TOP, -H, H], [-H, H, Y0, TOP, -H - 0.012, -H + 0.012], [-H - 0.15, H + 0.15, 0, Y0 - 0.02, -H - 0.15, H + 0.27],
    ...ROOMS.cave.solid.slice(3, 6).map(([a, b, c, d]): Block => [a + 0.12, b - 0.12, 0.35, 0.85, c + 0.12, d - 0.12]),
    // the mirrors lean a little and stand aslant: three slabs each come close enough
    ...ROOMS.cave.solid.slice(6, 12).map(([a, b, c, d]): Block => [a + 0.28, b - 0.28, 0.75, 2.35, c + 0.22, d - 0.22]), [-1.4, 0.45, 0.75, 2.35, -5.3, -5.0],
    [-4.75, -4.12, 0, 0.74, 1.85, 3.95], [4.03, 4.77, 0.7, 0.8, 1.73, 3.77],
  ];
  const light = { from: [...sheet(0, [-1, 0, 0]), ...sheet(1, [0, 0, -1]), ...sheet(2, [1, 0, 0]), { of: 3, a: [-H, Y0 + 0.01, H] as V3, u: [S, 0, 0] as V3, v: [0, 0, -S] as V3, gain: 0.8 }], blocks, back: 0.22 };
  const lit = roomLit(root, shining, light, [fig], [[-H, 1.6, 0], [0, 1.6, -H], [H, 1.6, 0], [0, 0.1, 0]]);

  // the figure's walk: from one place to the next, a pause at each to look at one thing
  const stops: { x: number; z: number; look: V3; rest: number }[] = [
    { x: -0.72, z: 0.2, look: [0.42, Y0 + 1.5, -0.8], rest: 4.0 },
    { x: 0.35, z: 0.35, look: [-1.04, Y0 + 0.5, -1.0], rest: 3.0 },
    { x: 0.05, z: -0.3, look: [0.0, Y0 + 2.2, -11], rest: 3.4 },
  ];
  const V = 0.5, TURN = 0.9;
  const legsOf = stops.map((a, i) => { const b = stops[(i + 1) % stops.length]; return Math.hypot(b.x - a.x, b.z - a.z) / V; });
  const cycle = stops.reduce((s, st, i) => s + st.rest + TURN + legsOf[i], 0);
  const eye = new THREE.Vector3(), cam = new THREE.Vector3(), head = new THREE.Vector3(), left = new THREE.Vector3(), right = new THREE.Vector3(), wtip = new THREE.Vector3();
  const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
  /** Where the figure is at a moment: position, which way it faces, and how far it has walked since the cycle began. */
  const now = { x: 0, z: 0, face: 0, walked: 0 };
  const pose = (t: number): typeof now => {
    let at = t % cycle, walked = 0;
    for (let i = 0; i < stops.length; i++) {
      const a = stops[i], b = stops[(i + 1) % stops.length], dir = Math.atan2(b.x - a.x, b.z - a.z);
      const face = Math.atan2(a.look[0] - a.x, a.look[2] - a.z);
      now.x = a.x; now.z = a.z; now.face = face; now.walked = walked;
      if (at < a.rest) return now;
      at -= a.rest;
      if (at < TURN) { const k = at / TURN; now.face = face + wrap(dir - face) * k * k * (3 - 2 * k); return now; }
      at -= TURN;
      if (at < legsOf[i]) { const k = at / legsOf[i]; now.x = a.x + (b.x - a.x) * k; now.z = a.z + (b.z - a.z) * k; now.face = dir; now.walked = walked + at * V; return now; }
      at -= legsOf[i]; walked += legsOf[i] * V;
    }
    return now;
  };
  const place = (t: number, lights: number, inside: boolean) => {
    const ahead = pose(t + 0.05).walked, { x, z, face: yaw, walked } = pose(t);
    // one stride, two steps, is 1.3 metres
    const ph = (walked / 1.3) * Math.PI * 2, moving = ahead !== walked ? 1 : 0;
    fig.position.set(x, Y0, z); fig.rotation.y = yaw;
    body.position.y = moving * 0.012 * Math.abs(Math.cos(ph));
    L.thigh.rotation.x = -0.34 * Math.sin(ph) * moving; R.thigh.rotation.x = 0.34 * Math.sin(ph) * moving;
    L.shin.rotation.x = Math.max(0, Math.sin(ph + 1.4)) * 0.6 * moving + 0.03; R.shin.rotation.x = Math.max(0, -Math.sin(ph + 1.4)) * 0.6 * moving + 0.03;
    LA.upper.rotation.x = 0.28 * Math.sin(ph) * moving + 0.06; LA.fore.rotation.x = -0.25;
    // the right arm holds the wand out in front
    RA.upper.rotation.set(-0.75 - 0.05 * Math.sin(t * 0.7), 0, 0.08); RA.fore.rotation.x = -0.55;
    // the eyes, behind the glasses, a little in front of the middle of the head
    head.set(x, Y0 + 1.65 + body.position.y, z);
    eye.set(Math.sin(yaw) * 0.08, 0, Math.cos(yaw) * 0.08).add(head);
    u.uFig.value.set(x, Y0, z);
    // inside, the visitor's own eye is the one that is tracked: the figure steps aside and the pictures are drawn for the camera
    fig.visible = !inside; u.uFigOn.value = inside ? 0 : 1; u.uL.value = lights;
    // two eyes, a little more than six centimetres apart, on the line across the head
    if (inside) { left.copy(cam); right.copy(cam); } else { left.set(-Math.cos(yaw) * 0.032, 0, Math.sin(yaw) * 0.032).add(eye); right.set(Math.cos(yaw) * 0.032, 0, -Math.sin(yaw) * 0.032).add(eye); }
    for (const line of cables) line.visible = !inside;
    if (inside) return;
    // the tethers: from the sensor on the glasses down the back, and from the end of the wand to the hip. Both reach the
    // floor behind the heels and lie on it to the corner
    fig.updateMatrixWorld(true);
    wand.localToWorld(wtip.set(0, -0.27, -0.025)); root.worldToLocal(wtip);
    const sy = Math.sin(yaw), cy = Math.cos(yaw);
    for (let k = 0; k < 2; k++) {
      const arr = (cables[k].geometry.attributes.position as THREE.BufferAttribute).array as Float32Array, side = k ? 0.12 : 0.02;
      if (k) { arr[0] = wtip.x; arr[1] = wtip.y; arr[2] = wtip.z; arr[3] = x + cy * side - sy * 0.02; arr[4] = Y0 + 0.95; arr[5] = z - sy * side - cy * 0.02; }
      else { arr[0] = head.x - sy * 0.1; arr[1] = head.y + 0.05; arr[2] = head.z - cy * 0.1; arr[3] = x - sy * 0.13; arr[4] = Y0 + 1.35; arr[5] = z - cy * 0.13; }
      arr[6] = x + cy * side - sy * 0.14; arr[7] = Y0 + 0.9; arr[8] = z - sy * side - cy * 0.14;
      arr[9] = x + cy * side - sy * 0.3; arr[10] = Y0 + 0.006; arr[11] = z - sy * side - cy * 0.3;
      arr[12] = (arr[9] + exit.x) / 2 + 0.05 * k; arr[13] = Y0 + 0.006; arr[14] = (arr[11] + exit.z) / 2 + 0.08;
      arr[15] = exit.x; arr[16] = exit.y; arr[17] = exit.z;
      cables[k].geometry.attributes.position.needsUpdate = true;
    }
  };
  place(0, 1, false);

  // ---------- the hall it stands in ----------
  // On a block it is a model. Whoever steps up to the screens from there is in the hall, dark, and everything has its real
  // size: nothing of the museum is left to measure it by. In the walk it has that hall to itself
  const look: Finish = { walls: 'cloth', wall: 0x68666f, floor: 0x47464d, ceiling: 0x36363a, laid: 'carpet', more: `if (k > 2.5) {
    // the carpet is worn smooth, and the backs of the screens stand mirrored in it, softer the higher one looks
    vec3 r = normalize(vAt - uView); float graze = pow(1.0 + r.y, 4.0); r.y = -r.y;
    for (int i = 0; i < 3; i++) { float t = i == 1 ? (${(-H).toFixed(4)} - vAt.z) / r.z : ((i == 0 ? ${(-H).toFixed(4)} : ${H.toFixed(4)}) - vAt.x) / r.x; if (t <= 0.0) continue;
      vec3 p = vAt + r * t; float s = i == 0 ? ${H.toFixed(4)} - p.z : i == 1 ? p.x + ${H.toFixed(4)} : p.z + ${H.toFixed(4)}; vec2 q = vec2(s, p.y - ${Y0.toFixed(3)}) / ${S.toFixed(3)}; float e = 0.02 + t * 0.07;
      vec2 w = smoothstep(-e, e, q) * (1.0 - smoothstep(1.0 - e, 1.0 + e, q)); vec3 m = textureLod(tL, (clamp(q, 0.05, 0.95) + vec2(i == 1 ? 1.0 : 0.0, i == 2 ? 1.0 : 0.0)) * 0.5, clamp(3.0 + t * 2.2, 3.0, uAvg - 1.0)).rgb; c += m * m * w.x * w.y * graze * 1.3; } }` };
  const hall = chamber(ROOMS.cave, look, shining, light);
  hall.visible = false; root.add(hall);
  let housed = false, inside = false, due = false, half: 1 | 2 = 1, drawn = false, beat = 0, wait = 0, slow = 0, last = 0;
  const ALL = [0, 1, 2, 3], boxes = PANES.map((p) => new THREE.Box3().setFromPoints([p.a, p.b, p.c, arr(v(p.b).add(v(p.c)).sub(v(p.a)))].map(v))), frustum = new THREE.Frustum(), sight = new THREE.Matrix4();
  // the pictures are drawn just before the screens are, and only then. For someone among them those that are in sight, and the
  // rest now and then, for their light. From outside one eye's four in each frame, turn about, as the projectors showed them.
  // Where the machine can not keep up, two at a time
  screens.onBeforeRender = (renderer, _scene, camera) => {
    if (!due) return;
    due = false; beat++;
    const share = (list: number[]) => (slow > 30 ? list.filter((i) => (i + beat) % 2) : list);
    if (inside) {
      frustum.setFromProjectionMatrix(sight.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(root.matrixWorld));
      worlds.draw(renderer, camera, left, 0, drawn || beat % 12 === 0 ? ALL : share(ALL.filter((i) => frustum.intersectsBox(boxes[i])))); drawn = false; return;
    }
    if (!drawn) { worlds.draw(renderer, camera, left, 1, ALL); worlds.draw(renderer, camera, right, 2, ALL); drawn = true; return; }
    worlds.draw(renderer, camera, half === 1 ? left : right, half, share(ALL)); if (slow <= 30 || beat % 2) half = half === 1 ? 2 : 1;
  };

  return walkIn({
    root, inDark: 'glows', glow: 0x8a7cff, view: [28, 20], zoom: 1.12,
    views: {
      // just inside the door of its hall, at the height of one's own eyes
      room: { at: [1.25, 1.62, 3.9], to: [-0.25, 1.72, -0.6], fov: 72, play: 0.12 },
      inside: { at: [0.05, Y0 + 1.62, 1.05], to: [0, Y0 + 1.45, -H], fov: 74, play: 0.1 },
      // behind the right wall, between the projector and its mirror
      behind: { at: [3.95, 1.95, -3.9], to: [2.75, 1.2, 0], fov: 70, play: 0.25 },
    },
    house: (on) => { housed = on; slab.visible = !on; hall.visible = on; hall.children[0].visible = !on; },
    update: ({ t, lights, camera, view }) => {
      root.updateWorldMatrix(true, false);
      root.worldToLocal(cam.copy(camera.position)); u.uView.value.copy(cam);
      const within = housed || view === 'room' || view === 'inside' || view === 'behind'; hall.visible = within; slab.visible = !within;
      // how long a picture takes, as a tally that goes up while they are slow and down again while they are not
      const dt = t - last; last = t; if (dt > 0 && dt < 0.4) slow = Math.max(0, Math.min(60, slow + (dt > 0.03 ? 1 : -0.5)));
      // only one person's eye is tracked. Inside the room that is the visitor's
      inside = Math.abs(cam.x) < H - 0.03 && Math.abs(cam.z) < H + 0.35 && cam.y > Y0 && cam.y < TOP;
      place(t, within ? 0 : lights, inside); worlds.at(t, inside ? cam : eye);
      u.uBoth.value = inside ? 0 : 1;
      const now = worlds.seen[inside ? 0 : 1]; u.tL.value = now.texture; u.uAvg.value = Math.log2(now.width / 2);
      lit.place(); lit.hall.value = within ? 0 : 1; lit.own.value = within ? 1 : 0.25;
      u.uPower.value = 20; root.userData.within = within && !housed;
      beamMat.uniforms.uDrift.value = t % 1000; beamMat.uniforms.uHaze.value = 0.004 + 0.022 * (within ? 1 : 1 - lights);
      // from the hall outside it is seen through the doorway or not at all, and from there a slower picture will do
      const far = housed && cam.z > ROOMS.cave.front, gate = ROOMS.cave.gate / 2;
      if (far && ![H, -H].some((z) => { const k = (cam.z - z) / (cam.z - ROOMS.cave.front); return cam.x + (gate - cam.x) * k > -H && cam.x - (gate + cam.x) * k < H; })) { due = false; return; }
      if (!far || ++wait % 3 === 0) due = true;
    },
  }, 5, [-0.62, 0.42, 0.5], [-0.62, 0.72]);
}
