import { G, M, NOISE, Swarm, halo, mirror, opening, portal, THREE, type Built, type V3 } from '../kit';
import { plainLights, roomLit, type Bake, type Block } from '../roomlight';
import { walkIn } from '../scale';
import { chamber } from '../walk/chamber';
import { ROOMS } from '../walk/plan';
import { fuse } from '../craft';

/** The theatre is drawn to a measure of its own: this many metres to each of its units, and its front stands this far in from the middle of its room. */
const K = 1.72, OZ = -2.5;

/** A plain cylinder for a small part. */
const stub = (r: number, h: number, mat: THREE.Material, p?: V3, seg = 12, rTop = r): THREE.Mesh => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, r, h, seg), mat); if (p) m.position.set(...p); return m; };

/** A draped figure one unit tall with its feet at the origin, facing +z. A single mesh, so that it can be mirrored whole. */
function shroud(): THREE.BufferGeometry {
  const NU = 60, NV = 64;
  const key = (v: number, pts: [number, number][]): number => {
    for (let i = 1; i < pts.length; i++) if (v <= pts[i][0]) { const [v0, a] = pts[i - 1], [v1, b] = pts[i], t = (v - v0) / (v1 - v0); return a + (b - a) * t * t * (3 - 2 * t); }
    return pts[pts.length - 1][1];
  };
  const R: [number, number][] = [[0, 0.3], [0.12, 0.27], [0.34, 0.2], [0.55, 0.17], [0.68, 0.19], [0.75, 0.2], [0.81, 0.15], [0.86, 0.135], [0.92, 0.125], [0.97, 0.08], [1, 0]];
  const SX: [number, number][] = [[0, 1], [0.5, 1.05], [0.72, 1.32], [0.8, 1.05], [1, 1]];
  const SZ: [number, number][] = [[0, 1.08], [0.5, 0.9], [0.72, 0.72], [0.82, 0.95], [1, 1]];
  const pos: number[] = [], shade: number[] = [], idx: number[] = [];
  for (let j = 0; j <= NV; j++) {
    const v = j / NV;
    for (let i = 0; i <= NU; i++) {
      const u = (i / NU) * Math.PI * 2 - Math.PI / 2; // the seam runs down the back
      const fold = v < 0.62 ? 0.17 * Math.pow(1 - v / 0.62, 1.4) * Math.cos(9 * u + 2.2 * Math.sin(3 * u + 1)) : 0;
      const r = key(v, R) * (1 + fold);
      const x = Math.cos(u) * r * key(v, SX);
      let z = Math.sin(u) * r * key(v, SZ) + 0.03 * Math.sin(v * Math.PI);
      // the open front of the hood, with nothing in it
      const du = Math.atan2(Math.sin(u - Math.PI / 2), Math.cos(u - Math.PI / 2)) / 0.8, dv = (v - 0.885) / 0.06, f = du * du + dv * dv;
      let sh = 1;
      if (f < 1) { z -= 0.07 * (1 - f); sh = 1 - 0.97 * Math.min(1, (1 - f) * 2.4); }
      pos.push(x, v + (j === 0 ? 0.012 * Math.sin(7 * u) : 0), z); shade.push(sh);
    }
  }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1; idx.push(a, c, b, b, c, c + 1); }
  const body = new THREE.BufferGeometry();
  body.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  body.setAttribute('shade', new THREE.Float32BufferAttribute(shade, 1));
  body.setIndex(idx); body.computeVertexNormals();
  const plain = (g: THREE.BufferGeometry) => { g.deleteAttribute('uv'); g.setAttribute('shade', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(1), 1)); return g; };
  // a sleeve that widens to the cuff, and a hand
  const sleeve = (a: V3, b: V3, c: V3) => {
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3(...b), new THREE.Vector3(...c)), T = 22, RS = 16;
    const g = new THREE.TubeGeometry(curve, T, 1, RS, false), p = g.attributes.position, at = new THREE.Vector3();
    for (let i = 0; i <= T; i++) {
      curve.getPointAt(i / T, at);
      const rr = 0.07 + 0.045 * Math.pow(i / T, 1.6);
      for (let k = 0; k <= RS; k++) { const n = i * (RS + 1) + k; p.setXYZ(n, at.x + (p.getX(n) - at.x) * rr, at.y + (p.getY(n) - at.y) * rr - 0.03 * Math.pow(i / T, 2), at.z + (p.getZ(n) - at.z) * rr); }
    }
    g.computeVertexNormals();
    curve.getPointAt(0.93, at);
    const hand = new THREE.SphereGeometry(0.052, 16, 12).scale(0.8, 1.15, 0.7).translate(at.x, at.y - 0.03, at.z);
    return [plain(g), plain(hand)];
  };
  return G.merge([body, ...sleeve([0.21, 0.73, 0.02], [0.36, 0.6, 0.18], [0.3, 0.74, 0.5]), ...sleeve([-0.21, 0.73, 0.02], [-0.35, 0.52, 0.06], [-0.3, 0.36, 0.2])]);
}

/**
 * A figure in limelight, or its image in the glass. The lamp stands near by, so one side of the figure is bright and
 * the light falls off along it. How much of it the glass sends to the eye goes by the angle it is seen at: a twelfth
 * straight on, and much more at a slant (Schlick). Everything is reckoned in the measures of the figure.
 */
function limelit(image: boolean): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { uLamp: { value: new THREE.Vector3(0, 1, 1) }, uPower: { value: 1 }, uShare: { value: 1 }, uWash: { value: 1 }, uEye: { value: new THREE.Vector3(0, 1, 4) }, uFace: { value: new THREE.Vector3(0, 0, 1) } },
    vertexShader: /* glsl */ `attribute float shade; varying vec3 vN, vP; varying float vS;
      void main() { vN = normal; vS = shade; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `uniform vec3 uLamp, uEye, uFace; uniform float uPower, uShare, uWash; varying vec3 vN, vP; varying float vS; ${NOISE}
      void main() {
        vec3 n = normalize(vN), l = uLamp - vP; float d2 = dot(l, l); l /= sqrt(d2);
        // thin white stuff: light comes round its edges and a little through it, and the weave takes it unevenly
        float d = max(0.0, dot(n, l) * 0.82 + 0.18), fold = 0.9 + 0.2 * vnoise(vec3(vP.x * 26.0, vP.y * 3.0, vP.z * 26.0));
        vec3 c = vec3(0.92, 0.97, 1.0) * (d * d * 0.6 + d * 0.4) * 1.05 / (0.3 + d2) * fold * vS * uPower + vec3(0.012, 0.009, 0.006) * vS;
        ${image ? `float a = abs(dot(normalize(vP - uEye), uFace)), f = 0.043 + 0.957 * pow(1.0 - a, 5.0); c *= 2.0 * f / (1.0 + f) * uShare * uWash * 5.0;` : ''}
        gl_FragColor = vec4(${image ? '1.0 - exp(-c * 0.85)' : 'c'}, 1.0);
        ${image ? '' : '#include <tonemapping_fragment>'}
        #include <colorspace_fragment>
      }`,
    ...(image ? { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false } : {}),
  });
}

/** Cloth hung in folds. */
function drape(w: number, h: number, folds: number, depth: number, scallop = 0): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(w, h, folds * 10, scallop ? 8 : 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), a = (x / w) * folds * Math.PI * 2;
    p.setZ(i, depth * Math.sin(a + 0.6 * Math.sin(a * 0.37)));
    if (scallop) { const low = 0.5 - p.getY(i) / h; p.setY(i, p.getY(i) - scallop * low * Math.abs(Math.sin(a * 0.25))); }
  }
  g.computeVertexNormals();
  return g;
}

/** Pepper's ghost: a sheet of glass leans out over a pit in front of the stage and mirrors a lit figure lying hidden in it. */
export function peppersGhost(): Built {
  const root = G.group();
  const set = G.group();
  const FLOOR = 0.6, FRONT = 0.1, BACK = -1.0, APRON = 1.3;
  const black = M.black(), pitch = M.cloth(0x0b0b0d), timber = M.wood(0x3a2a1c);
  // the stage: boards running up and down stage, black drops behind and at the sides
  set.add(G.box(2.44, FLOOR - 0.03, 1.1, timber, [0, (FLOOR - 0.03) / 2, -0.45], 0.01), G.box(2.4, 0.03, 1.1, M.wood(0x7a5632, 2), [0, FLOOR - 0.015, -0.45], 0.004));
  set.add(G.box(2.44, 1.5, 0.03, M.cloth(0x4d5669), [0, FLOOR + 0.75, BACK], 0), G.box(0.03, 1.5, 1.1, pitch, [-1.205, FLOOR + 0.75, -0.45], 0), G.box(0.03, 1.5, 1.1, pitch, [1.205, FLOOR + 0.75, -0.45], 0));
  // seen from behind, scenery is cloth on frames of bare deal: stiles, rails and toggles
  const deal = M.wood(0xa88a5c), dealUp = M.wood(0xa88a5c, 1), dealZ = M.wood(0xa88a5c, 2);
  for (const x of [-1.19, -0.4, 0.4, 1.19]) set.add(G.box(0.06, 1.5, 0.022, dealUp, [x, FLOOR + 0.75, BACK - 0.026], 0));
  for (const y of [0.03, 0.75, 1.47]) set.add(G.box(2.44, 0.06, 0.022, deal, [0, FLOOR + y, BACK - 0.026], 0));
  for (const sx of [-1, 1]) {
    for (const z of [-0.97, 0.07]) set.add(G.box(0.022, 1.5, 0.06, dealUp, [sx * 1.231, FLOOR + 0.75, z], 0));
    for (const y of [0.03, 0.75, 1.47]) set.add(G.box(0.022, 0.06, 1.1, dealZ, [sx * 1.231, FLOOR + y, -0.45], 0));
    for (const y of [0.4, 1.1, 1.89]) set.add(G.box(0.022, 0.06, 1.16, dealZ, [sx * 1.231, y, 0.72], 0));
    set.add(G.box(0.022, 1.55, 0.06, dealUp, [sx * 1.231, 1.145, 0.17], 0));
  }
  // Stage planks run from the sill to the backcloth. Stagger the end joints.
  for (let k = -7; k <= 7; k++) {
    const x = k * 0.15;
    set.add(G.box(0.004, 0.002, 1.08, timber, [x, FLOOR, -0.45], 0),
      G.box(0.15, 0.002, 0.004, timber, [x - 0.075, FLOOR, k % 2 ? -0.26 : -0.68], 0));
  }
  // real furniture, so the ghost has a room to walk into
  const oak = M.wood(0x8a5a30), oakY = M.wood(0x8a5a30, 1);
  const table = G.group(G.rbox(0.52, 0.035, 0.36, 0.012, oak, [0, 0.42, 0]));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) table.add(G.cyl(0.02, 0.4, oakY, [sx * 0.22, 0.2, sz * 0.14], 16, 0.014));
  table.add(G.cyl(0.05, 0.012, M.brass(), [0.1, 0.444, 0], 20), G.cyl(0.016, 0.16, M.ceramic(), [0.1, 0.53, 0], 14), );
  const candle = halo(0xffb060, 0.3, [0.1, 0.632, 0], 0.7), wick = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 8).scale(1, 2.6, 1).translate(0.1, 0.634, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.9, 0.8) })); table.add(candle, wick);
  table.position.set(0.7, FLOOR, -0.62);
  const chair = G.group(G.rbox(0.26, 0.03, 0.26, 0.01, oak, [0, 0.25, 0]));
  for (const sx of [-1, 1]) { chair.add(G.cyl(0.016, 0.25, oakY, [sx * 0.11, 0.125, 0.11], 12), G.cyl(0.016, 0.62, oakY, [sx * 0.11, 0.31, -0.11], 12)); }
  chair.add(G.rbox(0.26, 0.07, 0.022, 0.008, oak, [0, 0.56, -0.11]), G.rbox(0.26, 0.04, 0.02, 0.008, oak, [0, 0.43, -0.11]));
  fuse(chair); chair.position.set(0.5, FLOOR, -0.25); chair.rotation.y = 2.5;
  set.add(table, chair);
  // the pit: lined in black, open to the glass above, hidden from the house by the front wall
  set.add(G.box(2.44, 0.03, APRON - FRONT, black, [0, 0.015, (APRON + FRONT) / 2], 0), G.box(2.4, FLOOR - 0.04, 0.01, pitch, [0, FLOOR / 2, FRONT + 0.006], 0));
  // masking flats at the sides: from the house you must not see past the glass into the wings
  for (const sx of [-1, 1]) set.add(G.box(0.04, 1.92, APRON - FRONT + 0.1, black, [sx * 1.2, 0.96, (APRON + FRONT) / 2 + 0.05], 0));
  set.add(G.box(2.44, 0.78, 0.06, timber, [0, 0.39, APRON + 0.03]), G.box(0.66, 0.025, 1.14, black, [0, 0.045, 0.68], 0));
  // towards the house the pit wall is panelled, with a capping rail and a skirting
  for (let i = 0; i < 5; i++) set.add(G.box(0.4, 0.5, 0.012, timber, [(i - 2) * 0.46, 0.4, APRON + 0.066], 0), G.box(0.31, 0.41, 0.012, timber, [(i - 2) * 0.46, 0.4, APRON + 0.076], 0));
  set.add(G.box(2.44, 0.03, 0.1, timber, [0, 0.765, APRON + 0.045], 0.008), G.box(2.44, 0.09, 0.02, timber, [0, 0.045, APRON + 0.07], 0));
  // the limelight that makes the hidden figure bright enough to show in the glass: a lantern of blacked tin with a
  // chimney for the heat and a lens in a barrel, turned down at the figure. Two rubber tubes bring it its two gases
  const tin = M.plastic(0x101112, 0.35), steel = M.steel(), brass = M.brass(), T = Math.PI / 2;
  const barrel = G.lathe([[0.07, 0], [0.07, 0.05], [0.078, 0.054], [0.078, 0.075], [0.066, 0.075], [0.06, 0.056], [0, 0.05]], tin, 24); barrel.rotation.x = T; barrel.position.z = 0.085;
  const cowl = G.lathe([[0.04, 0.1], [0.04, 0.17], [0.062, 0.176], [0.05, 0.196], [0, 0.206]], tin, 16); cowl.position.z = -0.02;
  const lime = G.group(G.rbox(0.2, 0.22, 0.17, 0.012, tin), barrel, cowl, stub(0.012, 0.03, brass, [-0.04, -0.06, -0.1], 8).rotateX(T), stub(0.012, 0.03, brass, [0.04, -0.06, -0.1], 8).rotateX(T));
  // A fork cradles the tilted limelight on its vertical stand.
  lime.add(G.box(0.25, 0.016, 0.032, steel, [0, -0.136, 0], 0));
  for (const side of [-1, 1]) lime.add(G.box(0.016, 0.158, 0.032, steel, [side * 0.117, -0.065, 0], 0),
    stub(0.011, 0.034, steel, [side * 0.115, 0, 0], 10).rotateZ(T),
    stub(0.019, 0.012, brass, [side * 0.132, 0, 0], 8).rotateZ(T));
  lime.position.set(0.82, 0.5, APRON - 0.12); lime.lookAt(-0.2, 0.2, 0.55); lime.updateMatrixWorld(true);
  const from = (x: number, y: number, z: number): V3 => { const q = lime.localToWorld(new THREE.Vector3(x, y, z)); return [q.x, q.y, q.z]; };
  set.add(G.rod([0.82, 0.358, APRON - 0.12], from(0, -0.136, 0), 0.018, steel, 10));
  set.add(lime, G.rod(from(0, 0, 0), from(0, 0, 0.01), 0.004, steel, 6), G.rod([0.82, 0.04, APRON - 0.12], [0.82, 0.364, APRON - 0.12], 0.014, steel, 8), stub(0.09, 0.02, tin, [0.82, 0.04, APRON - 0.12], 16));
  for (const [sx, hue] of [[-1, 0x7a2a22], [1, 0x16181a]]) set.add(G.wire([from(sx * 0.04, -0.06, -0.115), from(sx * 0.04, -0.09, -0.16), [1.0 + sx * 0.02, 0.2, APRON - 0.06], [1.08 + sx * 0.02, 0.045, APRON - 0.16], [1.14, 0.045, 0.9 + sx * 0.03]], 0.011, M.plastic(hue, 0.8), false, 5));
  const geo = shroud();
  const actor = new THREE.Mesh(geo, limelit(false)); actor.userData.moves = true;
  actor.userData.noFit = true; // laid in the pit only once the piece runs
  const LIE = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2));
  set.add(actor);
  // the glass: bottom edge on the stage front, top edge leaning out towards the house
  const L = Math.hypot(APRON - FRONT, APRON - FRONT);
  const glass = G.pane(2.36, L, 0.014, [0, FLOOR + (APRON - FRONT) / 2, (APRON + FRONT) / 2], 0xb9c9c6, 0.05); glass.rotation.x = Math.PI / 4;
  const win = opening(new THREE.PlaneGeometry(2.36, L), [0, FLOOR + (APRON - FRONT) / 2 - 0.006, (APRON + FRONT) / 2 + 0.006]); win.rotation.x = Math.PI / 4;
  // what the house sees: the same figure, mirrored in the plane of the glass, and only where the glass is
  // glass has two faces, and both mirror. The second image stands a finger's breadth behind the first, and shows as a second edge
  const MIRROR = mirror([0, FLOOR, FRONT], [0, -1, 1]), SECOND = mirror([0, FLOOR - 0.0062, FRONT + 0.0062], [0, -1, 1]);
  const ghostMat = limelit(true), secondMat = limelit(true); ghostMat.uniforms.uShare.value = 0.5; secondMat.uniforms.uShare.value = 0.36;
  const ghosts = ([[ghostMat, 0], [secondMat, 1]] as const).map(([mat]) => { const m = new THREE.Mesh(geo, mat); m.matrixAutoUpdate = false; m.frustumCulled = false; return m; });
  const image = G.group(ghosts[0]), second = G.group(ghosts[1]);
  portal([win], image, { additive: true, solid: true }); portal([win], second, { additive: true });
  // it is light on light: the second is not hidden by the first
  secondMat.depthTest = false;
  set.add(glass, win, image, second);
  // the plate stands in a sill on the edge of the stage, and a beam between the flats carries its top edge
  const head = G.box(2.36, 0.07, 0.045, timber, [0, FLOOR + (APRON - FRONT) + 0.008, APRON + 0.008], 0.006); head.rotation.x = Math.PI / 4;
  set.add(head, G.box(2.36, 0.035, 0.06, timber, [0, FLOOR + 0.0175, FRONT - 0.012], 0.006));
  // The long unsupported edges of the plate sit in the side rebates.
  for (const sx of [-1, 1]) {
    set.add(G.box(0.038, L, 0.04, brass, [sx * 1.17, FLOOR + 0.6, 0.7], 0).rotateX(Math.PI / 4));
    for (const z of [0.18, 0.7, 1.22]) set.add(G.box(0.065, 0.075, 0.05, black,
      [sx * 1.164, FLOOR + z - FRONT, z], 0).rotateX(Math.PI / 4));
  }
  // proscenium, curtains and float
  const plaster = M.enamel(0xd8d2c0), velvet = M.cloth(0x6e1616);
  for (const sx of [-1, 1]) {
    const px = sx * 1.33, pz = APRON + 0.14;
    // a pilaster each side: plinth and base, a sunk panel up its face, necking, capital and abacus
    set.add(G.box(0.22, 2.12, 0.22, plaster, [px, 1.06, pz]), G.box(0.28, 0.2, 0.28, plaster, [px, 0.1, pz]), G.box(0.25, 0.035, 0.25, plaster, [px, 0.2175, pz], 0.012));
    for (const s of [-1, 1]) set.add(G.box(0.025, 1.44, 0.01, plaster, [px + s * 0.0675, 1.0, pz + 0.113], 0), G.box(0.11, 0.025, 0.01, plaster, [px, 1.0 + s * 0.7075, pz + 0.113], 0));
    set.add(G.box(0.25, 0.03, 0.25, plaster, [px, 1.78, pz], 0.012), G.box(0.28, 0.08, 0.28, plaster, [px, 1.86, pz]), G.box(0.3, 0.02, 0.3, plaster, [px, 1.91, pz], 0));
    const c = new THREE.Mesh(drape(0.34, 1.12, 3, 0.03), velvet); c.position.set(sx * 1.04, 1.34, APRON + 0.07); set.add(c);
  }
  const valance = new THREE.Mesh(drape(2.44, 0.2, 14, 0.022, 0.09), velvet); valance.position.set(0, 1.84, APRON + 0.09);
  // the beam across: a gilt bead along its foot, a row of dentils under the cornice
  set.add(valance, G.box(2.9, 0.22, 0.24, plaster, [0, 2.03, APRON + 0.14]), G.box(3.0, 0.05, 0.3, plaster, [0, 2.16, APRON + 0.14]), G.box(2.95, 0.025, 0.27, plaster, [0, 2.123, APRON + 0.14], 0), G.box(2.9, 0.02, 0.012, plaster, [0, 1.97, APRON + 0.262], 0), G.box(2.44, 0.014, 0.014, brass, [0, 1.94, APRON + 0.263], 0));
  const dentils = new Swarm(new THREE.BoxGeometry(0.032, 0.034, 0.02), plaster, 44);
  for (let i = 0; i < 44; i++) dentils.put(i, (i - 21.5) * 0.066, 2.093, APRON + 0.268);
  dentils.done(); dentils.mesh.userData.noShadow = true;
  set.add(dentils.mesh);
  const gas = new THREE.MeshBasicMaterial({ color: 0xffffff });
  // the float: a trough of lamps along the front of the stage, each behind a brass hood that keeps its glare off the house
  set.add(G.box(1.7, 0.05, 0.07, brass, [0, 0.805, APRON + 0.02], 0.01), G.box(1.66, 0.02, 0.006, gas, [0, 0.81, APRON - 0.018], 0));
  const shade = M.brass(); shade.side = THREE.DoubleSide;
  const hoods = new Swarm(new THREE.SphereGeometry(0.036, 10, 5, 0, Math.PI), shade, 11);
  for (let i = 0; i < 11; i++) hoods.put(i, (i - 5) * 0.155, 0.832, APRON + 0.02);
  hoods.done(); hoods.mesh.userData.noShadow = true;
  set.add(hoods.mesh);
  // ---------- the light of the theatre ----------
  // the lens of the limelight, its glare, and the cone of light in the smoke of the pit, which ends on the figure
  const LENS = from(0, 0, 0.145), AIM: V3 = [-0.22, 0.2, 0.62], uBeam = { uPower: { value: 1 }, uT: { value: 0 } };
  const lensGlow = stub(0.06, 0.004, new THREE.MeshBasicMaterial({ color: 0xffffff }), LENS, 20); lensGlow.quaternion.copy(lime.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), T)); lensGlow.userData.moves = true;
  const glare = halo(0xfff2d0, 0.42, from(0, 0, 0.17), 0.6), axis = new THREE.Vector3(...AIM).sub(new THREE.Vector3(...LENS)), long = axis.length() + 0.18;
  const smoke = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.055, long, 28, 6, true).translate(0, long / 2, 0), new THREE.ShaderMaterial({ uniforms: uBeam, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vP, vN, vE; void main() { vP = position; vN = normalMatrix * normal; vec4 e = modelViewMatrix * vec4(position, 1.0); vE = -e.xyz; gl_Position = projectionMatrix * e; }',
    fragmentShader: `uniform float uPower, uT; varying vec3 vP, vN, vE; ${NOISE}
      void main() {
        // a cone of light has no skin: it is brightest where one looks through the most of it, and thins out as it widens
        float edge = pow(abs(dot(normalize(vN), normalize(vE))), 1.6), k = vP.y / ${long.toFixed(3)}, s = vnoise(vP * 7.0 + vec3(uT * 0.12, -uT * 0.3, uT * 0.07));
        gl_FragColor = vec4(vec3(1.0, 0.96, 0.86) * uPower * edge * (0.25 + 0.9 * s) * 0.2 * pow(1.0 - 0.75 * k, 2.0) * (1.0 - smoothstep(0.8, 1.0, k)), 1.0);
        #include <colorspace_fragment>
      }` }));
  smoke.position.set(...LENS); smoke.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.normalize()); smoke.userData.moves = smoke.userData.noFit = true;
  set.add(lensGlow, glare, smoke);
  fuse(set, [actor, smoke, lensGlow]);
  set.scale.setScalar(K); set.position.z = OZ; root.add(set);
  // for the house, three benches
  const bench = G.group(); for (const z of [1.5, 2.45, 3.4]) { bench.add(G.box(3.4, 0.05, 0.32, M.wood(0x5a3b24), [0, 0.44, z], 0.008), G.box(3.4, 0.16, 0.03, M.wood(0x5a3b24), [0, 0.74, z + 0.17], 0.006)); for (const x of [-1.55, 0, 1.55]) bench.add(G.box(0.05, 0.82, 0.3, M.wood(0x3a2616, 1), [x, 0.41, z + 0.03], 0)); }
  // behind the stage a gas jet burns low on the back wall, for those who work there
  const WORK: V3 = [-1.5, 1.75, ROOMS['peppers-ghost'].back + 0.14];
  bench.add(G.rod([WORK[0], WORK[1], ROOMS['peppers-ghost'].back], WORK, 0.008, brass, 8), G.rod(WORK, [WORK[0], WORK[1] + 0.06, WORK[2]], 0.006, brass, 8), stub(0.03, 0.012, brass, [WORK[0], WORK[1], WORK[2] - 0.13], 14).rotateX(T), new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8).scale(0.7, 2.2, 0.7).translate(WORK[0], WORK[1] + 0.09, WORK[2]), gas));
  fuse(bench); root.add(bench);

  // four sources: the gas of the float and of the batten overhead, the limelight in the pit, the candle on the table, and by day the doorway
  const at = (x: number, y: number, z: number): V3 => [x * K, y * K, z * K + OZ], shining = plainLights();
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Block => [x0 * K, x1 * K, y0 * K, y1 * K, z0 * K + OZ, z1 * K + OZ];
  const blocks: Block[] = [
    box(-1.22, 1.22, 0, FLOOR - 0.012, -1.0, 0.095), box(-1.22, 1.22, FLOOR, 2.1, BACK - 0.02, BACK + 0.012), box(-1.225, -1.195, 0, 2.1, -1, APRON), box(1.195, 1.225, 0, 2.1, -1, APRON), box(-1.22, 1.22, 0, 0.77, APRON + 0.005, APRON + 0.06), box(-1.45, 1.45, 1.92, 2.18, APRON + 0.03, APRON + 0.26),
    box(-1.44, -1.22, 0, 2, APRON + 0.03, APRON + 0.25), box(1.22, 1.44, 0, 2, APRON + 0.03, APRON + 0.25), box(0.46, 0.94, FLOOR + 0.4, FLOOR + 0.43, -0.78, -0.46), box(0.38, 0.62, FLOOR + 0.24, FLOOR + 0.26, -0.37, -0.13), box(0.4, 0.62, FLOOR + 0.4, FLOOR + 0.59, -0.2, -0.17), box(0.72, 0.92, 0.39, 0.61, APRON - 0.22, APRON - 0.04),
    ...[1.5, 2.45, 3.4].map((z): Block => [-1.7, 1.7, 0.42, 0.8, z - 0.14, z + 0.16]),
  ];
  const over = new THREE.Vector3(0, 0.2, 0).addScaledVector(axis, -0.2 * axis.y), across = over.clone().cross(axis);
  const wide = 2.1 * K, P = ROOMS['peppers-ghost'], light: Bake = { blocks, fine: 5, back: 0.22, from: [
    // the float throws its light up and back at the stage, and the batten behind the top of the glass throws it down
    { of: 0, a: at(-1.05, 0.83, APRON - 0.01), u: [0, 0.05, 0.05], v: [wide, 0, 0], gain: 26 }, { of: 0, a: at(-1.05, 1.86, -0.12), u: [wide, 0, 0], v: [0, -0.14, 0.3], gain: 16 },
    // the lantern shines one way, down at the figure, which is white and throws half of it about
    { of: 1, a: LENS.map((q, i) => (q + axis.toArray()[i] * 0.03) * K + (i === 2 ? OZ : 0)) as V3, u: across.toArray() as V3, v: over.toArray() as V3, gain: 60 }, { of: 1, at: at(AIM[0], AIM[1] + 0.22, AIM[2]), gain: 0.32 }, { of: 2, at: at(table.position.x + 0.1, FLOOR + 0.66, table.position.z), gain: 1 }, { of: 0, at: [WORK[0], WORK[1] + 0.1, WORK[2] + 0.12], gain: 0.1 },
    { of: 3, a: [P.gate / 2, 0.02, P.front], u: [-P.gate, 0, 0], v: [0, P.gateHigh - 0.04, 0] },
  ] };
  const lit = roomLit(root, shining, light, [], [at(0, 0.9, APRON), at(0.8, 0.5, 1.1), at(0.8, 1.2, -0.6), [0, 1.2, P.front]]);
  const hall = chamber(P, { walls: 'plaster', wall: 0x7a3a36, floor: 0x4a3423, ceiling: 0x3b2c28, laid: 'boards' }, shining, light); hall.visible = false; root.add(hall);

  const turn = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), toFigure = new THREE.Matrix4(), lamp = new THREE.Vector3(), eye = new THREE.Vector3(), face = new THREE.Vector3(0, -Math.SQRT1_2, Math.SQRT1_2);
  let housed = false;
  return walkIn({
    root, inDark: 'better', view: [14, 6],
    views: { seat: { at: [0.1, 1.62, 3.5], to: [0, 1.98, OZ - 0.4], fov: 46, play: 0.11 }, pit: { at: at(0.42, 1.5, 1.72), to: at(-0.05, 0.12, 0.62), fov: 58, play: 0.1 } },
    house: (on) => { housed = on; hall.visible = on; hall.children[0].visible = !on; bench.visible = on; },
    update: ({ t, lights, day, camera, view }) => {
      const within = housed || view === 'seat' || view === 'pit'; hall.visible = bench.visible = second.visible = within; root.userData.within = within && !housed;
      // the limelight comes up, stays while the figure walks, and goes down again: that is how the ghost comes and goes
      const w = t % 26, on = Math.min(1, Math.max(0, w / 2.6), Math.max(0, (24.4 - w) / 2.2)), power = on * on * (3 - 2 * on) * (1 + 0.025 * Math.sin(t * 9.1) * Math.sin(t * 3.7));
      // gas burns a little unsteadily, a candle more so
      const flame = 1 + 0.05 * Math.sin(t * 11.3) * Math.sin(t * 4.1), tallow = 1 + 0.16 * Math.sin(t * 8.7) * Math.sin(t * 2.9 + 1) + 0.06 * Math.sin(t * 21);
      shining.now[0].setRGB(1, 0.66, 0.34).multiplyScalar(2.4 * flame * (1 - 0.35 * power)); shining.now[1].setRGB(1, 0.97, 0.88).multiplyScalar(9 * power); shining.now[2].setRGB(1, 0.6, 0.26).multiplyScalar(1.1 * tallow); shining.now[3].setRGB(0.95, 0.98, 1).multiplyScalar(housed ? 0.02 + 0.8 * (day ?? 0) : 0);
      gas.color.setRGB(1.7, 1.15, 0.62).multiplyScalar(flame); (lensGlow.material as THREE.MeshBasicMaterial).color.setRGB(3.2, 3.1, 2.8).multiplyScalar(0.06 + power); glare.material.opacity = 0.6 * power; candle.material.opacity = 0.55 * tallow; wick.scale.y = 1 + 0.12 * (tallow - 1) * 6;
      uBeam.uPower.value = power * (within ? 1 : 1 - 0.75 * lights); uBeam.uT.value = t % 1000;
      actor.position.set(-0.22 + Math.sin(t * 0.45) * 0.36, 0.2, FRONT + 0.025 + 0.012 * Math.sin(t * 1.3));
      actor.quaternion.copy(LIE).multiply(turn.setFromAxisAngle(UP, Math.sin(t * 0.6) * 0.45));
      actor.updateMatrix();
      ghosts[0].matrix.multiplyMatrices(MIRROR, actor.matrix); ghosts[1].matrix.multiplyMatrices(SECOND, actor.matrix); for (const g of ghosts) g.matrixWorldNeedsUpdate = true;
      // the lamp as the figure sees it, and the eye as it sees the image: how flat it looks on the glass says how much the glass mirrors
      lamp.set(...LENS).applyMatrix4(toFigure.copy(actor.matrix).invert());
      set.updateWorldMatrix(true, false); set.worldToLocal(eye.copy(camera.position));
      for (const m of [ghostMat, secondMat, actor.material as THREE.ShaderMaterial]) { m.uniforms.uLamp.value.copy(lamp); m.uniforms.uPower.value = power; }
      for (const [i, m] of [ghostMat, secondMat].entries()) { m.uniforms.uEye.value.copy(eye).applyMatrix4(toFigure.copy(ghosts[i].matrix).invert()); m.uniforms.uFace.value.copy(face).transformDirection(toFigure); m.uniforms.uWash.value = within ? 1 : 1 - 0.45 * lights; }
      lit.place(); lit.hall.value = within ? 0 : 1; lit.own.value = within ? 1 : 0.4 + 0.6 * (1 - lights);
    },
  }, 4, [0.82, 0.62], [-0.72, 0.72]);
}
