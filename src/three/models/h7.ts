import { G, M, Swarm, beam, halo, opening, portal, screen, spline, THREE, type Built, type Env, type P2, type V3 } from '../kit';
import { underItself } from '../lens';
import { jewel, post, screws, toggle, vents } from '../parts';
import { bigTime, now } from '../../sims/draw';

/**
 * Bakes the still, solid parts of a model into one mesh for each kind of material, so that a hundred small parts
 * cost a handful of draw calls. Glass, light, instanced parts and what is seen through a window stay as they are.
 * So does anything that moves: name it in `keep`, or mark it with `userData.moves`.
 */
function fuse(root: THREE.Object3D, keep: THREE.Object3D[] = []): void {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(), turn = new THREE.Matrix3(), grain = new THREE.Vector3();
  const lots = new Map<string, { mat: THREE.Material; geos: THREE.BufferGeometry[]; from: THREE.Mesh[]; quiet: boolean }>();
  const walk = (o: THREE.Object3D): void => {
    if (keep.includes(o) || o.userData.moves || o.userData.noFit) return;
    const m = o as THREE.Mesh, mat = m.material as THREE.MeshStandardMaterial;
    if (m.isMesh && !(o as THREE.InstancedMesh).isInstancedMesh && !Array.isArray(mat) && mat.isMeshStandardMaterial && !mat.transparent && !o.children.length && !o.renderOrder) {
      const at = inv.clone().multiply(m.matrixWorld), kind = mat.defines?.FINISH as number | undefined, own = (mat.defines?.GRAIN ?? 0) as number;
      let axis = own;
      if (kind === 2) {
        // wood keeps its grain along the part, so find which way the part now lies. One that lies askew is left alone
        grain.set(own === 0 ? 1 : 0, own === 1 ? 1 : 0, own === 2 ? 1 : 0).applyMatrix3(turn.setFromMatrix4(at)).normalize();
        axis = [Math.abs(grain.x), Math.abs(grain.y), Math.abs(grain.z)].findIndex((c) => c > 0.96);
        if (axis < 0) return;
      }
      // two materials that were made alike are one kind. A lamp or a picture is only ever itself
      const plain = kind !== undefined || (!mat.map && !mat.emissiveMap && mat.emissive.getHex() === 0);
      const quiet = !!o.userData.noShadow, key = (plain ? [mat.color.getHex(), mat.roughness, mat.metalness, kind, axis, mat.side].join() : mat.uuid) + (quiet ? 'q' : '');
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(g.attributes.position.count * 2, 2));
      g.applyMatrix4(at);
      // a mirrored part comes out inside out: turn every triangle over
      if (at.determinant() < 0) for (const a of Object.values(g.attributes)) {
        const v = a.array, n = a.itemSize;
        for (let i = 0; i < v.length; i += 3 * n) for (let k = 0; k < n; k++) { const t = v[i + n + k]; v[i + n + k] = v[i + 2 * n + k]; v[i + 2 * n + k] = t; }
      }
      let lot = lots.get(key);
      if (!lot) lots.set(key, lot = { mat: kind === 2 && axis !== own ? M.wood(mat.color.getHex(), axis) : mat, geos: [], from: [], quiet });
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

/** Every mesh under a group as one shape, in the group's own coordinates: for a figure that is all of one material. */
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

/** A plain cylinder for a small part: a tenth of the triangles of a turned one with eased edges. */
const stub = (r: number, h: number, mat: THREE.Material, p?: V3, seg = 12, rTop = r): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, r, h, seg), mat);
  if (p) m.position.set(p[0], p[1], p[2]);
  return m;
};

/** For a part too small for its shadow to be missed: it is drawn once, not twice. */
const hush = <T extends THREE.Object3D>(o: T): T => { o.traverse((k) => { k.userData.noShadow = true; }); return o; };
/** A pilot lamp seen from across a room: a lit lens in a dark bezel, its top along +y. */
const pilot = (color: number, r: number, p: V3): THREE.Group => { const g = hush(G.group(stub(r * 1.5, r * 0.5, M.black(), undefined, 10), stub(r, r * 0.8, M.glow(color, 1.6), undefined, 10))); g.position.set(p[0], p[1], p[2]); return g; };
/** Screw heads on the back of something: the same as `screws`, turned to face -z. */
const backScrews = (at: V3[], r: number): THREE.InstancedMesh => { const m = screws(at.map(([x, y, z]) => [-x, y, -z] as V3), r); m.rotation.y = Math.PI; m.userData.noShadow = true; return m; };

/** A flat plate with round holes sawn through it, facing +z: toy work, with square edges. */
function sawn(w: number, h: number, holes: [number, number, number][], t: number, mat: THREE.Material): THREE.Mesh {
  const shape = new THREE.Shape([new THREE.Vector2(-w / 2, -h / 2), new THREE.Vector2(w / 2, -h / 2), new THREE.Vector2(w / 2, h / 2), new THREE.Vector2(-w / 2, h / 2)]);
  for (const [x, y, r] of holes) { const path = new THREE.Path(); path.absarc(x, y, r, 0, Math.PI * 2, true); shape.holes.push(path); }
  return new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false, curveSegments: 14 }).translate(0, 0, -t / 2), mat);
}

/** Project three virtual layers onto the lens sheet through a sampled eye.
 * Positive z is in front of the sheet, towards the observer. */
function depthScene(c: CanvasRenderingContext2D, W: number, H: number, dx: number, dy: number, distance: number): void {
  const layers: [number, (x: number, y: number) => void][] = [
    [-0.55, (x, y) => { c.strokeStyle = '#6f8cff'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x, y, 60 + i * 34, 0, 7); c.stroke(); } }],
    [-0.2, (x, y) => { c.strokeStyle = '#ffd166'; c.lineWidth = 5; c.strokeRect(x - 70, y - 70, 140, 140); c.beginPath(); c.moveTo(x - 70, y - 70); c.lineTo(x + 70, y + 70); c.moveTo(x + 70, y - 70); c.lineTo(x - 70, y + 70); c.stroke(); }],
    [0.3, (x, y) => { c.fillStyle = '#ff5d5d'; c.beginPath(); c.arc(x - 60, y + 30, 26, 0, 7); c.fill(); c.beginPath(); c.arc(x + 74, y - 44, 16, 0, 7); c.fill(); }],
  ];
  for (const [depth, draw] of layers) {
    const z = depth * 0.55, scale = distance / (distance - z);
    c.save();
    c.translate(W / 2 - dx * z * scale * W, H / 2 + dy * z * scale * W);
    c.scale(scale, scale);
    draw(0, 0);
    c.restore();
  }
}

// ---------- the view on the stereo card: the works, as cut-out layers at five distances ----------

/** How many times further than the card each layer lies. */
const DEPTH = [7, 3.2, 2.0, 1.55, 1.2];
const LAYER = 640, FRAME = 512, EDGE = (LAYER - FRAME) / 2;

function stereoLayers(): HTMLCanvasElement[] {
  const ink = ['#efe3c8', '#bfa27c', '#7a563c', '#553726', '#2c1b12'];
  return DEPTH.map((_, k) => {
    const cv = document.createElement('canvas'); cv.width = cv.height = LAYER;
    const c = cv.getContext('2d')!;
    c.translate(EDGE, EDGE);
    if (k === 0) { // sky and sun
      const g = c.createLinearGradient(0, -EDGE, 0, FRAME); g.addColorStop(0, '#cdbb94'); g.addColorStop(1, '#f1e6cd');
      c.fillStyle = g; c.fillRect(-EDGE, -EDGE, LAYER, LAYER);
      c.fillStyle = '#fbf5e4'; c.beginPath(); c.arc(372, 118, 36, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,250,235,.55)'; for (const [x, y, w] of [[60, 90, 150], [250, 190, 210], [-20, 230, 120]]) { c.beginPath(); c.ellipse(x + w / 2, y, w / 2, 9, 0, 0, 7); c.fill(); }
    } else if (k === 1) { // far hills, a town on the horizon
      c.fillStyle = ink[1]; c.beginPath(); c.moveTo(-EDGE, 330);
      for (let x = -EDGE; x <= FRAME + EDGE; x += 16) c.lineTo(x, 318 - 16 * Math.sin(x / 90) - 9 * Math.sin(x / 37 + 1));
      c.lineTo(FRAME + EDGE, FRAME + EDGE); c.lineTo(-EDGE, FRAME + EDGE); c.fill();
      for (const [x, h] of [[90, 26], [118, 40], [300, 30], [430, 44]]) c.fillRect(x, 318 - h, 5, h);
    } else if (k === 2) { // the works: saw-tooth sheds and the tower
      c.fillStyle = ink[2];
      c.fillRect(40, 286, 360, 150);
      for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(40 + i * 60, 286); c.lineTo(40 + i * 60, 248); c.lineTo(100 + i * 60, 286); c.fill(); }
      c.fillRect(386, 176, 74, 260);
      c.fillStyle = '#d2bb92'; for (let i = 0; i < 9; i++) c.fillRect(58 + i * 38, 318, 20, 34);
      for (let j = 0; j < 5; j++) c.fillRect(402, 196 + j * 44, 42, 20);
      c.fillStyle = ink[1]; c.fillRect(-EDGE, 430, LAYER, 6);
    } else if (k === 3) { // the chimney, nearer, and the gatehouse
      c.fillStyle = ink[3];
      c.beginPath(); c.moveTo(196, 60); c.lineTo(224, 60); c.lineTo(234, 440); c.lineTo(186, 440); c.fill();
      c.fillRect(190, 54, 40, 12);
      c.fillRect(20, 356, 120, 86); c.beginPath(); c.moveTo(10, 356); c.lineTo(80, 318); c.lineTo(150, 356); c.fill();
      c.fillStyle = 'rgba(74,56,38,.34)'; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(232 + i * 34, 44 - i * 9, 26 + i * 7, 13 + i * 2, -0.2, 0, 7); c.fill(); }
      c.fillStyle = '#c8b68e'; c.fillRect(62, 386, 34, 56);
    } else { // foreground: railings, a lamp, someone on the way to work
      c.fillStyle = ink[4];
      c.fillRect(-EDGE, 470, LAYER, 110);
      for (let x = -EDGE; x < FRAME + EDGE; x += 26) c.fillRect(x, 420, 5, 56);
      c.fillRect(-EDGE, 430, LAYER, 5);
      c.fillRect(436, 250, 7, 226); c.beginPath(); c.arc(439, 246, 13, 0, 7); c.fill();
      c.beginPath(); c.arc(128, 350, 14, 0, 7); c.fill(); c.fillRect(112, 340, 32, 6);
      c.beginPath(); c.moveTo(112, 366); c.lineTo(146, 366); c.lineTo(152, 476); c.lineTo(104, 476); c.fill();
    }
    return cv;
  });
}

const arch = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number): void => {
  c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w * 0.32); c.quadraticCurveTo(x, y, x + w / 2, y); c.quadraticCurveTo(x + w, y, x + w, y + w * 0.32); c.lineTo(x + w, y + h); c.closePath();
};

/** Stereoscope: two photographs taken a few centimetres apart, one for each eye, and a pair of lenses to fuse them. */
export function stereoscope(): Built {
  const root = G.group();
  const walnut = M.wood(0x5d3a20, 2), walnutX = M.wood(0x5d3a20, 0);
  const layers = stereoLayers();
  const CZ = -0.55, LZ = 0.5, PW = 0.52, PH = 0.5;
  // the card: one mount, two prints that differ only in how far each thing has shifted
  const card = screen(1024, 530), c = card.ctx;
  c.fillStyle = '#e6dcc4'; c.fillRect(0, 0, 1024, 530);
  const px = PW / 1.2 * 1024, py = PH / 0.62 * 530;
  for (const side of [-1, 1]) {
    const x0 = 512 + side * (0.3 / 1.2) * 1024 - px / 2, y0 = (530 - py) / 2;
    c.save(); arch(c, x0, y0, px, py); c.clip();
    layers.forEach((cv, k) => c.drawImage(cv, x0 + (-EDGE + side * 15 * (1 - 1 / DEPTH[k])) * (px / FRAME), y0 - EDGE * (py / FRAME), LAYER * (px / FRAME), LAYER * (py / FRAME)));
    c.restore();
    c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 2; arch(c, x0, y0, px, py); c.stroke();
  }
  c.fillStyle = '#6b573c'; c.font = '500 17px "PT Mono", monospace'; c.textAlign = 'center';
  c.fillText('The works from the east gate', 512, 520);
  card.tex.needsUpdate = true;

  const v = G.group(), brass = M.brass(), T = Math.PI / 2;
  // the tongue: a slat that carries everything. A brass screw at the far end stops the slide from coming off
  v.add(G.box(0.07, 0.045, 1.5, walnut, [0, -0.36, -0.08]), stub(0.014, 0.012, brass, [0, -0.334, -0.8], 10));
  // the lens board stands on the end of the tongue, with the two lenses in its upper half
  v.add(G.cut(0.9, 0.54, 0.05, [[-0.2, 0.08, 0.115], [0.2, 0.08, 0.115]], 0.045, walnutX, [0, -0.08, LZ]));
  // the hood that shuts the room out: thin sheet bent over the board, wider towards the face, scooped for the brow,
  // cut away below for the cheeks, and bound in velvet along the edge that touches the skin
  const NU = 28, NV = 5, bent: number[] = [], tri: number[] = [], rim: V3[] = [];
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
    const t = j / NV, w = 0.46 + 0.06 * t ** 1.5, r = 0.12 + 0.03 * t, top = 0.21 + 0.012 * t, low = -0.34 + 0.2 * t;
    const z = LZ + 0.022 + t * (0.34 - 0.045 * Math.max(0, 1 - ((i - 14) / 5) ** 2));
    let x = w, y = top - r - (top - r - low) * ((i - 21) / 7);
    if (i <= 7) { x = -w; y = low + (top - r - low) * (i / 7); }
    else if (i <= 11) { const a = Math.PI - ((i - 7) / 4) * T; x = -w + r + r * Math.cos(a); y = top - r + r * Math.sin(a); }
    else if (i <= 17) { x = -w + r + 2 * (w - r) * ((i - 11) / 6); y = top; }
    else if (i <= 21) { const a = T - ((i - 17) / 4) * T; x = w - r + r * Math.cos(a); y = top - r + r * Math.sin(a); }
    bent.push(x, y, z);
    if (j === NV && i % 2 === 0) rim.push([x, y, z]);
    if (j < NV && i < NU) { const k = j * (NU + 1) + i; tri.push(k, k + NU + 1, k + 1, k + 1, k + NU + 1, k + NU + 2); }
  }
  const sheet = new THREE.BufferGeometry(), tin = M.plastic(0x2a211b, 0.7);
  sheet.setAttribute('position', new THREE.Float32BufferAttribute(bent, 3)); sheet.setIndex(tri); sheet.computeVertexNormals();
  tin.side = THREE.DoubleSide;
  v.add(new THREE.Mesh(sheet, tin), G.wire(rim, 0.009, M.cloth(0x4a1218), false, 5), G.box(0.012, 0.49, 0.42, walnut, [0, -0.0925, LZ - 0.23], 0.003));
  for (const x of [-0.2, 0.2]) {
    const glass = G.sph(0.115, M.glass(0x9fb6b8, 0.07, 0.75), [x, 0, LZ], 24), ring = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.0127, 8, 28), brass);
    glass.scale.z = 0.26; ring.position.set(x, 0, LZ);
    v.add(glass, ring);
  }
  // the card slides along the tongue until the picture is sharp. Its back is plain board
  const pulp = M.paper(0xe6dcc4);
  v.add(G.box(1.26, 0.04, 0.06, walnutX, [0, -0.325, CZ]), G.box(0.12, 0.07, 0.1, walnut, [0, -0.36, CZ]), G.box(1.2, 0.62, 0.008, [pulp, pulp, pulp, pulp, M.printed(card, 0.85), pulp], [0, 0, CZ], 0));
  for (const x of [-0.5, 0.5]) v.add(G.wire([[x, -0.33, CZ + 0.02], [x, -0.24, CZ + 0.026], [x + 0.03, -0.2, CZ + 0.026], [x + 0.06, -0.24, CZ + 0.026], [x + 0.06, -0.33, CZ + 0.02]], 0.006, brass, false, 6));
  // The septum keeps the opposite photograph out of each lens without fouling the slide.
  v.add(G.box(0.012, 0.45, 0.87, M.black(), [0, -0.055, 0.041], 0));
  for (const x of [-0.606, 0.606]) {
    v.add(G.box(0.012, 0.16, 0.042, brass, [x, -0.25, CZ], 0),
      G.box(0.041, 0.16, 0.006, brass, [x * 0.976, -0.25, CZ - 0.018], 0));
  }
  // the handle folds on a brass plate under the tongue
  const turned: P2[] = [[0, -0.47], [0.04, -0.465], [0.046, -0.43], [0.04, -0.4], [0.052, -0.3], [0.05, -0.16], [0.034, -0.06], [0.03, 0, 1], [0, 0]];
  const handle = G.lathe(turned, M.wood(0x5d3a20, 1), 24, true);
  handle.position.set(0, -0.385, 0.22);
  v.add(handle, stub(0.036, 0.03, brass, [0, -0.4, 0.22], 16, 0.033), G.box(0.06, 0.008, 0.13, brass, [0, -0.3865, 0.22], 0));
  // The handle pivots across the tongue, captured by the two cheeks of the hinge.
  for (const side of [-1, 1]) {
    v.add(G.box(0.009, 0.043, 0.048, brass, [side * 0.04, -0.407, 0.22], 0),
      stub(0.014, 0.006, brass, [side * 0.047, -0.41, 0.22], 14).rotateZ(T),
      G.box(0.002, 0.018, 0.003, walnut, [side * 0.05, -0.41, 0.22], 0));
  }
  v.add(stub(0.009, 0.094, brass, [0, -0.41, 0.22], 12).rotateZ(T),
    G.box(0.09, 0.008, 0.07, brass, [0, -0.387, 0.22], 0));
  // where the viewer rests on the post: a brass saddle that grips the tongue, with a thumbscrew
  v.add(G.box(0.13, 0.014, 0.2, brass, [0, -0.39, 0], 0), G.box(0.014, 0.07, 0.2, brass, [-0.049, -0.362, 0], 0), G.box(0.014, 0.07, 0.2, brass, [0.049, -0.362, 0], 0), stub(0.02, 0.03, brass, [0.07, -0.362, 0]).rotateZ(T));
  // wood keeps its grain along the part: the parts are joined while the viewer still lies square
  fuse(v);
  v.position.set(0, 1.26, 0); v.rotation.set(-0.06, 0.78, 0);

  // through each lens: the same view with real depth, the way the two prints fuse in the head
  const mount = screen(1024, 1024), m = mount.ctx;
  const build = (side: number, ref: number) => {
    const E = new THREE.Vector3(side * 0.2, 0, LZ), C = new THREE.Vector3(side * 0.3, 0, CZ);
    const g = G.group();
    layers.forEach((cv, k) => {
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const pl = G.plane(PW * (LAYER / FRAME) * DEPTH[k], PH * (LAYER / FRAME) * DEPTH[k], new THREE.MeshStandardMaterial({ map: tex, color: 0xb9b2a8, alphaTest: k ? 0.5 : 0, roughness: 1 }));
      pl.position.copy(E).addScaledVector(C.clone().sub(E), DEPTH[k]);
      g.add(pl);
    });
    const mask = G.plane(2.4, 2.4, new THREE.MeshStandardMaterial({ map: mount.tex, color: 0xb9b2a8, alphaTest: 0.5, roughness: 1 }), [side * 0.3, 0, CZ + 0.002]);
    g.add(mask);
    const hole = opening(new THREE.CircleGeometry(0.11, 28), [side * 0.2, 0, LZ + 0.03]);
    v.add(hole, g);
    portal([hole], g, { ref });
  };
  m.fillStyle = '#0c0a08'; m.fillRect(0, 0, 1024, 1024);
  m.fillStyle = '#e6dcc4'; m.fillRect(512 - 256 - 20, 512 - 132, 552, 264);
  m.globalCompositeOperation = 'destination-out';
  arch(m, 512 - (PW / 2.4) * 512, 512 - (PH / 2.4) * 512, (PW / 2.4) * 1024, (PH / 2.4) * 1024); m.fill();
  mount.tex.needsUpdate = true;
  build(-1, 1); build(1, 2);

  // red and cyan spectacles of card, standing on their arms: the same idea, with colour doing the job of the lenses.
  // They face the visitor, so the red filter of the left eye is on the right
  const face = new THREE.Shape(), paper = M.paper();
  face.moveTo(-0.39, -0.14); face.lineTo(-0.085, -0.14); face.quadraticCurveTo(-0.07, -0.06, 0, -0.055); face.quadraticCurveTo(0.07, -0.06, 0.085, -0.14); face.lineTo(0.39, -0.14);
  face.absarc(0.39, -0.11, 0.03, -T, 0, false); face.lineTo(0.42, 0.11); face.absarc(0.39, 0.11, 0.03, 0, T, false); face.lineTo(-0.39, 0.14); face.absarc(-0.39, 0.11, 0.03, T, Math.PI, false); face.lineTo(-0.42, -0.11); face.absarc(-0.39, -0.11, 0.03, Math.PI, 3 * T, false);
  for (const x of [-0.21, 0.21]) {
    const win = new THREE.Path(), w = 0.13, h = 0.085, r = 0.04;
    win.moveTo(x - w + r, -h); win.absarc(x - w + r, -h + r, r, -T, -Math.PI, true); win.lineTo(x - w, h - r); win.absarc(x - w + r, h - r, r, Math.PI, T, true);
    win.lineTo(x + w - r, h); win.absarc(x + w - r, h - r, r, T, 0, true); win.lineTo(x + w, -h + r); win.absarc(x + w - r, -h + r, r, 0, -T, true);
    face.holes.push(win);
  }
  const arm: [number, number][] = [[0, 0.06], [-0.26, 0.055], [-0.36, 0.03], [-0.42, -0.04], [-0.43, -0.14], [-0.395, -0.14], [-0.385, -0.05], [-0.33, -0.01], [-0.24, 0], [0, -0.04]];
  const specs = G.group(
    new THREE.Mesh(new THREE.ExtrudeGeometry(face, { depth: 0.008, bevelEnabled: false, curveSegments: 8 }), paper), G.profile(arm, 0.006, paper, [-0.417, 0, 0], 0), G.profile(arm, 0.006, paper, [0.417, 0, 0], 0),
    G.box(0.28, 0.19, 0.003, M.glass(0xd62a1a, 0.6, 0.1), [0.21, 0, -0.002], 0), G.box(0.28, 0.19, 0.003, M.glass(0x12b6c6, 0.6, 0.1), [-0.21, 0, -0.002], 0),
  );
  specs.position.set(-0.16, 0.2, 0.62); specs.rotation.y = -0.15;
  // the stand: a post turned from brass bar with a cup for the saddle, on a turned wooden foot
  const post: P2[] = [[0.17, 0.058], [0.17, 0.072], [0.15, 0.084], [0.1, 0.096], [0.06, 0.13], [0.042, 0.2], [0.036, 0.27], [0.046, 0.285], [0.046, 0.3], [0.035, 0.315], [0.035, 0.74], [0.046, 0.755], [0.046, 0.77], [0.04, 0.785], [0.066, 0.82], [0.074, 0.9], [0.06, 0.912], [0, 0.912]];
  const foot: P2[] = [[0, 0], [0.9, 0], [0.9, 0.022], [0.885, 0.034], [0.868, 0.04], [0.852, 0.052], [0.836, 0.06], [0, 0.06]];
  const base = G.lathe(foot, M.wood(0x3b2616), 48); base.position.z = 0.1;
  root.add(v, specs, G.lathe(post, brass, 24), base);
  fuse(root);
  v.updateMatrixWorld(true);
  const at = v.localToWorld(new THREE.Vector3(0.212, 0, LZ + 0.17)), to = v.localToWorld(new THREE.Vector3(0.3, 0, CZ));
  // the holder of the card is 182 mm wide
  return underItself({ root, inDark: 'vanishes', view: [-8, 14], views: { card: { at: [-0.3, 1.6, 1.4], to: [-0.6, 1.25, 0], fov: 34, play: 0.1 }, eyepiece: { at: [at.x, at.y, at.z], to: [to.x, to.y, to.z], fov: 33, play: 0.045 } } }, { unit: 0.182 / 1.26, times: 4, centre: [0.04, 0.8, 0], reach: [0.95, 1], clear: true });
}

/** Parallax barrier: a mask of slits in front of the pixels. Each eye sees through the slits to a different set of columns. */
export function parallaxBarrier(): Built {
  const root = G.group();
  const s = screen(512, 320);
  const c = s.ctx;
  // two pictures cut into strips and interleaved: an L for the left eye, an R for the right
  const strip = (letter: string, bg: string, fg: string, odd: number) => {
    const t = document.createElement('canvas'); t.width = 512; t.height = 320;
    const g = t.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, 512, 320);
    g.fillStyle = fg; g.font = '900 300px "Sofia Sans Extra Condensed Variable", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(letter, 256, 172);
    for (let x = odd * 8; x < 512; x += 16) c.drawImage(t, x, 0, 8, 320, x, 0, 8, 320);
  };
  strip('L', '#3a0a06', '#ff5a44', 0); strip('R', '#04303a', '#4fe6f5', 1);
  s.tex.needsUpdate = true;
  // Project column boundaries towards the midpoint of the eyes at the 3 m viewing spot.
  // With equal pitches only the centre works. A left eye sees the strip right of a slit.
  const gap = 0.085, distance = 3, mask = screen(2048, 4);
  const pitch = 64 * (1 - gap / distance);
  mask.ctx.fillStyle = '#050505';
  for (let i = -17; i <= 16; i++) mask.ctx.fillRect(1024 + (i + 0.21) * pitch, 0, 0.58 * pitch, 4);
  mask.tex.magFilter = THREE.NearestFilter; mask.tex.needsUpdate = true;
  const maskMat = new THREE.MeshStandardMaterial({ map: mask.tex, alphaTest: 0.5, transparent: false, roughness: 0.8, side: THREE.DoubleSide });
  const W = 1.8, H = 1.12, y = 0.9;
  const dark = M.dark(), black = M.black(), steel = M.steel(), shell = M.plastic(0x1d1f22, 0.5), T = Math.PI / 2;
  root.add(G.rbox(W + 0.14, H + 0.14, 0.07, 0.02, dark, [0, y, -0.04]), G.plane(W, H, M.lit(s, 1.3, 0.2), [0, y, 0]), G.plane(W, H, maskMat, [0, y, gap]), G.pane(W + 0.06, H + 0.06, 0.012, [0, y, 0.093]));
  // The mask and its glass stand off the screen on four pillars.
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = sx * (W / 2 + 0.01), yy = y + sy * (H / 2 + 0.01);
    root.add(G.rod([x, yy, -0.01], [x, yy, 0.112], 0.014, M.steel(2), 10), hush(stub(0.024, 0.08, steel, [x, yy, 0.044], 10).rotateX(T)), hush(stub(0.03, 0.016, steel, [x, yy, 0.108], 10).rotateX(T)));
    // Insulating seats keep the mask glass off the metal shoulders.
    for (const z of [0.085, 0.099]) root.add(hush(stub(0.028, 0.003, black, [x, yy, z], 16).rotateX(T)));
    root.add(hush(stub(0.012, 0.005, black, [x, yy, 0.117], 6).rotateX(T)),
      hush(G.box(0.012, 0.002, 0.002, steel, [x, yy, 0.12], 0)));
  }
  // behind the panel: a cover over the electronics, with louvres, a screw at each corner and a plain plate
  const louvres = vents(0.8, 0.3, 8, [0, y + 0.12, -0.1065]); louvres.userData.noShadow = true;
  root.add(G.rbox(1.3, 0.78, 0.03, 0.012, shell, [0, y, -0.09]), louvres, backScrews([[-0.6, y + 0.34, -0.105], [0.6, y + 0.34, -0.105], [-0.6, y - 0.34, -0.105], [0.6, y - 0.34, -0.105]], 0.014), hush(G.box(0.22, 0.08, 0.004, steel, [0.36, y - 0.26, -0.106], 0)));
  // its lead leaves through a bush and runs down the back of one upright
  root.add(hush(stub(0.024, 0.02, black, [-0.5, y - 0.3, -0.113], 10).rotateX(T)), hush(G.wire([[-0.5, y - 0.3, -0.12], [-0.52, y - 0.36, -0.15], [-0.76, 0.3, -0.1], [-0.8, 0.2, -0.085], [-0.8, 0.06, -0.085], [-0.86, 0.06, -0.24], [-0.9, 0.06, -0.3]], 0.011, M.rubber(), false, 5)));
  // the stand: a slab on four feet, two uprights bolted to it and to the back of the panel
  root.add(G.rbox(W + 0.3, 0.05, 0.6, 0.02, dark, [0, 0.025, 0]), G.box(0.06, 0.32, 0.06, M.steel(1), [-0.8, 0.19, -0.04]), G.box(0.06, 0.32, 0.06, M.steel(1), [0.8, 0.19, -0.04]));
  for (const sx of [-1, 1]) {
    root.add(G.box(0.16, 0.012, 0.16, steel, [sx * 0.8, 0.056, -0.04], 0), hush(screws([[sx * 0.8 - 0.055, 0.062, 0.015], [sx * 0.8 + 0.055, 0.062, 0.015], [sx * 0.8 - 0.055, 0.062, -0.095], [sx * 0.8 + 0.055, 0.062, -0.095]], 0.011, 'y')));
    for (const sz of [-1, 1]) root.add(hush(stub(0.04, 0.012, M.rubber(), [sx * 0.95, -0.006, sz * 0.22], 10)));
  }
  // a lamp in the frame shows that it is on
  root.add(pilot(0x40d070, 0.008, [W / 2 + 0.035, y - H / 2 - 0.02, -0.004]).rotateX(T));
  fuse(root);
  // the best-known screen of this kind is 76.8 mm wide
  return underItself({ root, views: { slits: { at: [0.4, 1.05, 1.4], to: [0, 0.9, 0], fov: 30, play: 0.1 }, spot: { at: [-(W / 128) * (distance / gap - 1), 0.95, distance], to: [0, 0.9, 0], fov: 34, play: 0.2 } }, inDark: 'glows', glow: 0xff8fb0, view: [9, 4] }, { unit: 0.0768 / W, times: 14, centre: [0, 0.76, 0], reach: [1.05, 0.31] });
}

/** Lenticular sheet: ribs of plastic lens over a striped print. Which stripe each rib shows depends on where you stand. */
export function lenticular(): Built {
  const root = G.group();
  const s = screen(512, 340);
  const W = 1.8, H = 1.2, y = 0.92, RIBS = 60;
  const ribs = new Swarm(new THREE.CylinderGeometry(W / RIBS / 2, W / RIBS / 2, H, 12, 1, false, -Math.PI / 2, Math.PI), M.bulb(0xb9c6c4, 0.22), RIBS);
  for (let i = 0; i < RIBS; i++) ribs.put(i, (i - (RIBS - 1) / 2) * (W / RIBS), y, 0.001);
  ribs.done();
  // the print is mounted on card with rounded corners. The ribbed sheet covers the picture and leaves a white border
  const tilt = G.group(G.slab(W + 0.1, H + 0.1, 0.035, 0.03, M.paper(0xf4f2ea), [0, y, -0.0144], 0.006), G.plane(W, H, M.printed(s, 0.6), [0, y, 0.001]), ribs.mesh);
  tilt.rotation.x = -0.16;
  // a small easel, as a print would stand on a shop counter: a ledge with a lip, two legs joined by a rail,
  // and a back leg on a brass hinge, held from sliding out by a cord
  const easel = M.wood(0x8a5a30, 1), rail = M.wood(0x8a5a30), brass = M.brass(), T = Math.PI / 2;
  // Set the ledge from the lower edge of the inclined card. Both stiles
  // follow the plane of its back and bear against the same cross rail.
  const bottom = (y - (H + 0.1) / 2) * Math.cos(tilt.rotation.x);
  const stileZ = (h: number) => h * Math.tan(tilt.rotation.x) - 0.054 / Math.cos(tilt.rotation.x);
  root.add(tilt, G.box(1.3, 0.04, 0.15, rail, [0, bottom - 0.02, -0.096]),
    G.box(1.3, 0.03, 0.014, rail, [0, bottom + 0.015, -0.033], 0.002),
    G.box(1.1, 0.04, 0.05, rail, [0, 1, stileZ(1) - 0.048]),
    G.box(0.05, 1.13, 0.05, easel, [0, 0.538, -0.493]).rotateX(0.36));
  for (const x of [-0.5, 0.5]) root.add(G.box(0.05, 1.3, 0.05, easel, [x, 0.646, stileZ(0.646)]).rotateX(tilt.rotation.x));
  root.add(hush(G.box(0.07, 0.05, 0.006, brass, [0, 1, -0.292], 0)),
    hush(G.box(0.05, 0.043, 0.006, brass, [0, 1.04, -0.281], 0).rotateX(0.36)),
    hush(stub(0.007, 0.08, brass, [0, 1.024, -0.289], 12).rotateZ(T)),
    hush(screws([[-0.5, 1, -0.239], [0.5, 1, -0.239], [-0.5, bottom - 0.02, -0.02], [0.5, bottom - 0.02, -0.02]], 0.011, 'z', brass)));
  // Screw eyes anchor the spreader cord to the ledge and rear leg.
  for (const [cy, cz, side] of [[bottom - 0.02, -0.19, 1], [0.33, -0.516, -1]]) {
    root.add(hush(new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.003, 6, 18).rotateY(T).translate(0, cy, cz), brass)),
      hush(G.rod([0, cy, cz + side * 0.012], [0, cy, cz + side * 0.043], 0.004, brass, 8)));
  }
  root.add(hush(G.wire([[0, bottom - 0.033, -0.19], [0, 0.21, -0.3], [0, 0.2, -0.4], [0, 0.255, -0.49], [0, 0.317, -0.516]], 0.005, M.plastic(0xd8cfb8, 0.9), false, 4)));
  fuse(root);
  let shown = -99;
  // a postcard is 148 mm wide
  return underItself({
    root, views: { ribs: { at: [0.4, 1, 1.4], to: [0, 0.92, -0.12], fov: 30, play: 0.1 }, pass: { at: [0, 1.05, 3.0], to: [0, 0.92, 0], fov: 34, play: 0.45, sway: { rate: 4.2, reach: 0.28 } } }, inDark: 'vanishes', view: [-20, 8], surface: s.canvas,
    update: (env) => {
      const eye = tilt.worldToLocal(env.camera.position.clone());
      const az = Math.atan2(eye.x, eye.z - 0.001);
      const frame = Math.round(Math.max(-1, Math.min(1, az / 0.7)) * 4); // nine views behind every rib
      if (frame === shown) return; shown = frame;
      const c = s.ctx;
      c.fillStyle = '#f4f2ea'; c.fillRect(0, 0, 512, 340);
      // A registration strip at the foot of the print shows the pitch of the cylinders.
      for (let i = 0; i < RIBS; i++) {
        c.fillStyle = i % 2 ? '#b03d26' : '#285495';
        c.fillRect(i * 512 / RIBS, 332, 512 / RIBS, 8);
      }
      // an eye that follows you round the room
      c.fillStyle = '#ffffff'; c.strokeStyle = '#14171a'; c.lineWidth = 8;
      c.beginPath(); c.ellipse(256, 170, 190, 112, 0, 0, 7); c.fill(); c.stroke();
      const px = 256 + frame * 26;
      c.fillStyle = '#1f3fa6'; c.beginPath(); c.arc(px, 170, 74, 0, 7); c.fill();
      c.save(); c.translate(px, 170);
      c.strokeStyle = '#75b6f2'; c.lineWidth = 2; c.beginPath();
      for (let k = 0; k < 64; k++) {
        const a = k * Math.PI / 32, r = 54 + 12 * Math.sin(k * 3.7);
        c.moveTo(38 * Math.cos(a), 38 * Math.sin(a)); c.lineTo(r * Math.cos(a), r * Math.sin(a));
      }
      c.stroke(); c.restore();
      c.fillStyle = '#0b0c0d'; c.beginPath(); c.arc(px + frame * 4, 170, 34, 0, 7); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(px + frame * 4 - 14, 152, 10, 0, 7); c.fill();
      c.fillStyle = '#14171a'; c.font = '20px "PT Mono", monospace'; c.textAlign = 'center'; c.fillText(`view ${frame + 5} of 9`, 256, 322);
      s.tex.needsUpdate = true;
    },
  }, { unit: 0.148 / (W + 0.1), times: 8, centre: [0, 0.8, -0.32], reach: [0.95, 0.4] });
}

/** Integral imaging: a sheet of tiny round lenses, each showing a slightly different view. Depth works up and down as well as sideways. */
export function integral(): Built {
  const root = G.group();
  // The lens close-up spans only a small patch of the panel. Sample the
  // artwork at twice the design resolution, still only on a view change.
  const s = screen(1024, 768);
  s.ctx.scale(2, 2);
  const W = 1.7, H = 1.27, y = 0.9, NX = 26, NY = 19;
  const lensMat = M.bulb(0xb9c6c4, 0.2), lensR = (W / NX - 0.002) / 2;
  const lenslets = new Swarm(new THREE.SphereGeometry(lensR, 20, 9, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2), lensMat, NX * NY);
  for (let i = 0; i < NX * NY; i++) lenslets.put(i, ((i % NX) - (NX - 1) / 2) * (W / NX), y + (Math.floor(i / NX) - (NY - 1) / 2) * (H / NY), 0);
  lenslets.done();
  const lensletsLo = new THREE.InstancedMesh(new THREE.SphereGeometry(lensR, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2), lensMat, NX * NY);
  lensletsLo.instanceMatrix = lenslets.mesh.instanceMatrix;
  if (lenslets.mesh.boundingBox) lensletsLo.boundingBox = lenslets.mesh.boundingBox.clone();
  if (lenslets.mesh.boundingSphere) lensletsLo.boundingSphere = lenslets.mesh.boundingSphere.clone();
  lensletsLo.frustumCulled = true; lensletsLo.userData.noShadow = true;
  const lensLod = new THREE.LOD(); lensLod.addLevel(lenslets.mesh, 0); lensLod.addLevel(lensletsLo, 2.0);
  const dark = M.dark(), black = M.black(), steel = M.steel(), shell = M.plastic(0x1d1f22, 0.5), T = Math.PI / 2;
  // Fill the rebate behind the display. Each lens fits between the black
  // dividers, whose front edges rise just above the picture plane.
  root.add(G.box(W + 0.025, H + 0.025, 0.006, black, [0, y, -0.0035], 0));
  for (let i = 1; i < NX; i++) root.add(G.box(0.002, H, 0.003, black, [(i / NX - 0.5) * W, y, 0.0005], 0));
  for (let j = 1; j < NY; j++) root.add(G.box(W, 0.002, 0.0025, black, [0, y + (j / NY - 0.5) * H, 0.00025], 0));
  // the lens sheet lies in a rebate: a low rim round it, so that the lenses can still be seen from the side
  root.add(G.rbox(W + 0.14, H + 0.14, 0.1, 0.025, dark, [0, y, -0.055]), G.plane(W, H, M.lit(s, 1.3, 0), [0, y, 0]), lensLod, G.bezel(W + 0.14, H + 0.14, W + 0.012, H + 0.012, 0.012, 0.022, dark, [0, y, 0.004], 0.025, 0.005), pilot(0x40d070, 0.008, [W / 2 + 0.035, y - H / 2 - 0.035, 0.016]).rotateX(T));
  // behind, the electronics that draw a small picture under every lens: a deeper cover with louvres, screws and a plain plate
  const louvres = vents(1.0, 0.44, 8, [0, y + 0.08, -0.1515]); louvres.userData.noShadow = true;
  root.add(G.rbox(1.3, 0.9, 0.05, 0.02, shell, [0, y, -0.125]), louvres, backScrews([[-0.6, y + 0.4, -0.15], [0.6, y + 0.4, -0.15], [-0.6, y - 0.4, -0.15], [0.6, y - 0.4, -0.15]], 0.014), hush(G.box(0.22, 0.08, 0.004, steel, [0.38, y - 0.33, -0.151], 0)));
  root.add(hush(G.box(0.1, 0.035, 0.02, black, [-0.4, y - 0.34, -0.155], 0)), hush(stub(0.022, 0.02, black, [-0.22, y - 0.34, -0.158], 10).rotateX(T)), hush(G.wire([[-0.22, y - 0.34, -0.165], [-0.22, y - 0.4, -0.2], [-0.12, 0.3, -0.16], [-0.06, 0.1, -0.13], [-0.1, 0.06, -0.2], [-0.3, 0.06, -0.28]], 0.011, M.rubber(), false, 5)));
  // the stand: a slab on four feet, a column, and a bracket with a pivot that takes the back of the panel
  root.add(G.rbox(1.2, 0.05, 0.6, 0.02, dark, [0, 0.025, 0]), G.cyl(0.045, 0.34, M.steel(1), [0, 0.19, -0.13], 20), stub(0.09, 0.02, dark, [0, 0.06, -0.13], 20), G.box(0.2, 0.12, 0.05, dark, [0, 0.34, -0.128], 0.008), stub(0.03, 0.26, steel, [0, 0.34, -0.13], 12).rotateZ(T), hush(stub(0.04, 0.03, black, [0.14, 0.34, -0.13], 10).rotateZ(T)));
  // Clevis cheeks carry the two exposed ends of the tilt axle.
  for (const sign of [-1, 1]) {
    root.add(G.box(0.02, 0.108, 0.052, dark, [sign * 0.114, 0.362, -0.13], 0.004),
      hush(stub(0.036, 0.008, steel, [sign * 0.124, 0.34, -0.13], 16).rotateZ(T)));
  }
  root.add(hush(stub(0.022, 0.012, black, [-0.136, 0.34, -0.13], 6).rotateZ(T)));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(hush(stub(0.04, 0.012, M.rubber(), [sx * 0.5, -0.006, sz * 0.22], 10)));
  fuse(root);
  let key = '';
  return {
    root, views: { lenses: { at: [0.3, 1, 0.55], to: [0, 0.9, 0], fov: 30, play: 0.1 }, round: { at: [0, 0.98, 2.8], to: [0, 0.9, 0], fov: 34, play: 0.35, sway: { rate: 1.6, reach: 0.12, up: 0.8 } } }, inDark: 'glows', glow: 0xffd9a0, view: [-16, 10], surface: s.canvas,
    update: (env) => {
      const eye = root.worldToLocal(env.camera.position.clone());
      if (eye.z <= 0) return;
      // Horizontal and vertical rays have the same denominator. Quantise
      // their slopes independently, with distance in panel widths. Keep
      // the nearest sample beyond the front layer even on a macro view.
      const qa = Math.round(THREE.MathUtils.clamp(Math.atan2(eye.x, eye.z), -0.7, 0.7) / 0.09);
      const qe = Math.round(THREE.MathUtils.clamp(Math.atan2(eye.y - y, eye.z), -0.5, 0.5) / 0.09);
      const qd = Math.max(12, Math.round(eye.z / W * 32));
      if (`${qa},${qe},${qd}` === key) return; key = `${qa},${qe},${qd}`;
      s.ctx.fillStyle = '#090a10'; s.ctx.fillRect(0, 0, 512, 384);
      depthScene(s.ctx, 512, 384, Math.tan(qa * 0.09), Math.tan(qe * 0.09), qd / 32);
      s.tex.needsUpdate = true;
    },
  };
}

/** Something lit by one colour of laser light: a single hue, bright where it faces the beam, and grainy with speckle. */
function laserLit(color: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { uGain: { value: 1 }, uTint: { value: new THREE.Color(color) } },
    vertexShader: /* glsl */ `varying vec3 vN; void main() { vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `uniform float uGain; uniform vec3 uTint; varying vec3 vN;
      float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main() {
        float d = max(dot(normalize(vN), normalize(vec3(-0.45, 0.6, 0.65))), 0.0);
        float speckle = 0.55 + 0.9 * h21(floor(gl_FragCoord.xy / 2.0));
        gl_FragColor = vec4(uTint * (0.14 + 0.86 * d) * speckle * uGain, 1.0);
        #include <colorspace_fragment>
      }`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  });
}

/** A wooden toy engine on a length of track, about one unit long, its wheels on the rails at the origin and its front towards +x. */
function toyEngine(mat: THREE.Material): THREE.BufferGeometry {
  const T = Math.PI / 2, g = G.group();
  const lie = <O extends THREE.Object3D>(o: O, p: V3): O => { o.rotation.z = -T; o.position.set(p[0], p[1], p[2]); return o; };
  const block = (w: number, h: number, d: number, p: V3) => G.box(w, h, d, mat, p, 0);
  // the boiler, turned in one piece: three bands, a wider smokebox and its domed door
  g.add(lie(G.lathe([[0, 0], [0.126, 0], [0.126, 0.1], [0.132, 0.104], [0.132, 0.116], [0.126, 0.12], [0.126, 0.22], [0.132, 0.224], [0.132, 0.236], [0.126, 0.24], [0.126, 0.36], [0.138, 0.365], [0.138, 0.5], [0.13, 0.512], [0.09, 0.535], [0, 0.545]], mat, 24), [-0.2, 0.2, 0]), G.sph(0.016, mat, [0.35, 0.2, 0], 8));
  // chimney with a lip, steam dome, sand dome and a headlamp
  const stack = G.lathe([[0.064, 0.325], [0.05, 0.345], [0.042, 0.36], [0.046, 0.47], [0.062, 0.485], [0.062, 0.5], [0.05, 0.505], [0.04, 0.5], [0.04, 0.47]], mat, 18); stack.position.x = 0.235;
  const dome = G.lathe([[0.06, 0.315], [0.06, 0.36], [0.05, 0.385], [0.03, 0.398], [0, 0.402]], mat, 16); dome.position.x = 0.02;
  const sand = G.lathe([[0.04, 0.315], [0.04, 0.35], [0.03, 0.366], [0, 0.372]], mat, 12); sand.position.x = -0.1;
  g.add(stack, dome, sand, lie(stub(0.028, 0.06, mat), [0.315, 0.362, 0]));
  // the cab: sawn boards with drilled windows, open at the back, under a bowed roof
  for (const sz of [-1, 1]) { const side = sawn(0.27, 0.32, [[0.02, 0.05, 0.055]], 0.02, mat); side.position.set(-0.325, 0.25, sz * 0.115); g.add(side); }
  const front = sawn(0.25, 0.32, [[-0.085, 0.085, 0.034], [0.085, 0.085, 0.034]], 0.02, mat); front.rotation.y = T; front.position.set(-0.2, 0.25, 0);
  const bow: [number, number][] = [];
  for (let i = 0; i <= 8; i++) { const z = -0.17 + i * 0.0425; bow.push([z, 0.425 + 0.04 * (1 - (z / 0.17) ** 2)]); }
  for (let i = 8; i >= 0; i--) bow.push([bow[i][0], bow[i][1] - 0.02]);
  g.add(front, block(0.02, 0.14, 0.25, [-0.455, 0.17, 0]), G.profile(bow, 0.34, mat, [-0.325, 0, 0], 0));
  // footplate on a frame, a beam at each end and a wedge in front to clear the line
  g.add(block(0.9, 0.025, 0.25, [-0.06, 0.0875, 0]), block(0.8, 0.05, 0.2, [-0.06, 0.055, 0]), block(0.025, 0.06, 0.32, [0.385, 0.07, 0]), block(0.025, 0.06, 0.32, [-0.505, 0.07, 0]));
  g.add(G.profile([[0, 0.02], [0.15, 0.02], [0, 0.105]], 0.3, mat, [0.395, 0, 0], 0).rotateY(T));
  // wheels with a tyre, a flange and a hub: two coupled pairs under the cab and the boiler, a small pair in front
  for (const [x, R] of [[-0.3, 0.1], [-0.07, 0.1], [0.24, 0.062]]) for (const sz of [-1, 1]) {
    const wheel = G.lathe([[0, -0.012], [1.1 * R, -0.012], [1.1 * R, -0.004], [R, 0], [R, 0.014], [0.78 * R, 0.014], [0.72 * R, 0.008], [0.26 * R, 0.008], [0.22 * R, 0.016], [0, 0.016]], mat, 18);
    wheel.rotation.x = sz * T; wheel.position.set(x, R + 0.012, sz * 0.143);
    g.add(wheel);
    if (R > 0.07) g.add(stub(0.012, 0.014, mat, [x, R + 0.012 - 0.045, sz * 0.166], 8).rotateX(T));
  }
  // a cylinder each side, and the rod that turns both driving wheels
  for (const sz of [-1, 1]) g.add(lie(stub(0.034, 0.1, mat), [0.1, 0.085, sz * 0.15]), block(0.4, 0.014, 0.008, [-0.14, 0.067, sz * 0.174]));
  // the track: two rails spiked to sleepers
  g.add(block(1.5, 0.012, 0.03, [0, 0.006, 0.15]), block(1.5, 0.012, 0.03, [0, 0.006, -0.15]));
  for (let i = 0; i < 13; i++) g.add(block(0.05, 0.01, 0.42, [-0.72 + i * 0.12, 0.001, 0]));
  return weld(g);
}

/** Hologram: a glass plate that bends laser light back into the wavefront of the object, so the view changes smoothly as you move. */
export function hologram(): Built {
  const root = G.group();
  const y = 1.05, RED = 0xff2412, T = Math.PI / 2;
  const dark = M.dark(), black = M.black(), steel = M.steel(), brass = M.brass(), rubber = M.rubber();
  const plate = G.pane(1.3, 1.1, 0.02, [0, y, 0], 0x9aa89a, 0.1);
  const hole = opening(new THREE.PlaneGeometry(1.26, 1.06), [0, y, 0.012]);
  // plate holder: a channelled frame that the plate drops into, pinched at each side by two thumbscrews
  root.add(plate, hole, G.box(1.5, 0.07, 0.14, dark, [0, y - 0.58, 0]), G.box(0.07, 1.21, 0.1, dark, [-0.68, y - 0.01, 0]), G.box(0.07, 1.21, 0.1, dark, [0.68, y - 0.01, 0]), G.box(1.5, 0.045, 0.1, dark, [0, y + 0.5725, 0]));
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) root.add(stub(0.022, 0.03, brass, [sx * 0.73, y + sy * 0.34, 0]).rotateZ(T));
  const pan = screws([[-0.68, y - 0.58, 0.07], [0.68, y - 0.58, 0.07], [-0.68, y + 0.5725, 0.05], [0.68, y + 0.5725, 0.05]], 0.014); pan.userData.noShadow = true;
  // Spring plates take the pressure of the side screws outside the clear aperture.
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const cy = y + sy * 0.34;
    root.add(G.box(0.022, 0.12, 0.048, brass, [sx * 0.639, cy, 0.035], 0),
      G.box(0.053, 0.12, 0.012, brass, [sx * 0.66, cy, 0.056], 0),
      stub(0.013, 0.008, black, [sx * 0.675, cy, 0.064], 6).rotateX(T));
  }
  // an optical bench: laser, lens and plate stand in one line on a dovetail rail, each on a saddle that slides and clamps
  const A = 0.864, on = (s: number): [number, number] => [s * Math.cos(A), s * Math.sin(A)];
  const rail = G.profile([[-0.11, 0], [0.11, 0], [0.11, 0.018], [0.058, 0.03], [0.085, 0.075], [-0.085, 0.075], [-0.058, 0.03], [-0.11, 0.018]], 2.22, steel, [on(-0.89)[0], 0, on(-0.89)[1]], 0.004);
  rail.rotation.y = -A;
  // a scale is engraved along the rail, so that a set-up can be written down and put back
  const ticks = screen(1024, 16);
  ticks.ctx.fillStyle = '#c4c8cc'; ticks.ctx.fillRect(0, 0, 1024, 16);
  ticks.ctx.fillStyle = '#16181a';
  for (let i = 1; i < 110; i++) ticks.ctx.fillRect(Math.round((i / 110) * 1024), 0, i % 5 ? 1 : 2, i % 10 ? (i % 5 ? 6 : 9) : 13);
  ticks.tex.needsUpdate = true;
  const rule = G.plane(2.2, 0.024, M.printed(ticks, 0.5), [on(-0.89)[0] - 0.068 * Math.sin(A), 0.0756, on(-0.89)[1] + 0.068 * Math.cos(A)]);
  rule.rotation.set(-T, -A, 0, 'YXZ'); rule.userData.noShadow = true;
  const saddle = (s: number, top: number, r = 0.022): THREE.Group => {
    const g = G.group(
      G.box(0.14, 0.08, 0.26, dark, [0, 0.085, 0]), stub(0.03, 0.035, black, [0, 0.085, 0.147]).rotateX(T),
      stub(0.042, 0.13, dark, [0, 0.19, 0], 16), stub(0.012, 0.035, brass, [0, 0.22, 0.055]).rotateX(T), G.rod([0, 0.14, 0], [0, top, 0], r, steel, 12),
    );
    // A narrow pointer over the scale gives the saddle a repeatable reading edge.
    g.add(G.box(0.008, 0.006, 0.085, brass, [0.074, 0.082, 0.063], 0),
      G.box(0.032, 0.006, 0.009, brass, [0.062, 0.082, 0.106], 0),
      stub(0.012, 0.005, steel, [0, 0.085, 0.166], 6).rotateX(T));
    for (let i = 0; i < 14; i++) {
      const a = i * Math.PI / 7;
      g.add(G.box(0.005, 0.005, 0.029, black, [0.03 * Math.cos(a), 0.085 + 0.03 * Math.sin(a), 0.147], 0).rotateZ(a));
    }
    g.position.set(on(s)[0], 0, on(s)[1]); g.rotation.y = -A;
    return g;
  };
  root.add(pan, rail, rule, saddle(0, y - 0.61, 0.032));
  // the scene the plate remembers: a toy engine, standing where it stood when the plate was exposed
  const mat = laserLit(RED);
  const train = new THREE.Mesh(toyEngine(mat), mat);
  train.position.set(0.05, y - 0.42, -0.62); train.rotation.y = 0.55;
  const image = G.group(train);
  portal([hole], image, { additive: true, solid: true });
  root.add(image);
  // a transmission hologram is lit from behind, at the angle the reference beam came from
  const src: V3 = [-0.86, y + 0.12, -1.02], head: V3 = [src[0] - 0.33, src[1] + 0.02, src[2] - 0.36];
  // the laser: a gas tube in an aluminium housing, strapped into a cradle. The beam leaves through a small hole in the front
  const tube = G.group(
    G.cyl(0.07, 0.7, M.steel(1), undefined, 20), stub(0.075, 0.05, dark, [0, -0.33, 0], 20), stub(0.022, 0.04, black, [0, -0.375, 0], 10),
    G.lathe([[0.075, 0.3], [0.075, 0.352], [0.066, 0.36], [0.034, 0.36], [0.03, 0.347], [0, 0.347]], dark, 20), stub(0.03, 0.004, M.glow(RED, 2.6), [0, 0.348, 0], 16),
    stub(0.08, 0.035, dark, [0, 0.19, 0], 20), stub(0.08, 0.035, dark, [0, -0.19, 0], 20), G.box(0.06, 0.46, 0.02, dark, [0, 0, 0.088], 0),
  );
  tube.position.set(head[0], head[1], head[2]); tube.lookAt(src[0], src[1], src[2]); tube.rotateX(T);
  // the lens that spreads the beam over the whole plate
  const spread = G.group(new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12).scale(1, 1, 0.4), M.glass(0x9fb6b8, 0.07, 0.75)), new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 8, 24), dark));
  spread.position.set(src[0], src[1], src[2]); spread.lookAt(0, y, 0);
  root.add(tube, spread, saddle(-1.822, head[1] - 0.098, 0.028), saddle(-1.334, src[1] - 0.066, 0.016), halo(RED, 0.2, src, 0.5));
  // its power supply stands apart, with the switch and a lamp that burns while the laser does
  const supply = G.group(G.rbox(0.34, 0.14, 0.26, 0.016, M.plastic(0x2a2c30, 0.5), [0, 0.085, 0]), G.slab(0.31, 0.11, 0.01, 0.008, steel, [0, 0.085, 0.131], 0.002), jewel(0xff3020, 0.014, [0.09, 0.085, 0.135]));
  const key = toggle([-0.08, 0.085, 0.135]); key.scale.setScalar(0.5);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) supply.add(stub(0.022, 0.016, rubber, [sx * 0.13, 0.008, sz * 0.09], 10));
  supply.add(key, stub(0.02, 0.03, black, [-0.182, 0.1, 0], 10).rotateZ(T));
  supply.position.set(-0.79, 0, -1.49); supply.rotation.y = -0.35;
  // the lead from the back of the tube hangs down, passes the end of the rail and goes into the side of the supply
  const lead = G.wire([[-1.452, 1.206, -1.666], [-1.462, 1.17, -1.674], [-1.455, 0.7, -1.66], [-1.43, 0.13, -1.64], [-1.3, 0.014, -1.6], [-1.1, 0.03, -1.585], [-0.978, 0.1, -1.558]], 0.012, rubber, false, 6);
  root.add(supply, lead);
  for (const [tx, ty] of [[-0.6, 0.5], [0.6, 0.5], [-0.6, -0.5], [0.6, -0.5]]) { const b = beam(RED, 0.2); b.aim(src, [tx, y + ty, -0.012]); root.add(b.line); }
  fuse(root);
  return {
    root, views: { bench: { at: [-2, 1.7, 1.2], to: [-0.4, 0.7, -0.5], fov: 40, play: 0.1 }, plate: { at: [0.2, 1.12, 2.3], to: [0, 1.0, -0.3], fov: 34, play: 0.3, sway: { rate: 1.4, reach: 0.12, up: 0.7 } } }, inDark: 'better', glow: 0x7a140c, view: [-18, 8],
    update: ({ lights }) => { mat.uniforms.uGain.value = 1 - 0.5 * lights; },
  };
}

/**
 * What a reflection hologram sends to the eye, worked out and not acted. At every point of the picture the shader finds
 * where the line of sight crosses the plate, and there it has the layers that were recorded: they stand for the
 * difference between the light that came from the object and the light of the lamp in its first place (`uHome`).
 * The lamp where it is now (`uLamp`) finds one wavelength that all the layers return in step. That gives the colour,
 * and the direction in which the picture leaves, so what lies deep behind the plate slips further than what lies near it.
 * All of it happens in the frame of the plate: z is 0 at the emulsion, and the viewer is at positive z.
 */
interface Replay { [name: string]: THREE.IUniform; uFrame: THREE.IUniform<THREE.Matrix4>; uHome: THREE.IUniform<THREE.Vector3>; uLamp: THREE.IUniform<THREE.Vector3>; uGain: THREE.IUniform<number> }
const REPLAY_VERTEX = /* glsl */ `
  uniform mat4 uFrame, uWorld; uniform vec3 uHome, uLamp;
  varying vec3 vX, vE, vN, vS; varying vec2 vUv; varying float vWave;
  const float INDEX = 1.52, SHRINK = 0.012;
  vec3 inside(vec3 d) { return vec3(d.xy, sign(d.z) * sqrt(INDEX * INDEX - dot(d.xy, d.xy))); }
  void main() {
    vUv = uv; vN = mat3(uFrame) * mat3(modelMatrix) * normal;
    vX = (uFrame * modelMatrix * vec4(position, 1.0)).xyz; vE = (uFrame * vec4(cameraPosition, 1.0)).xyz;
    vec3 sight = vE - vX, vP = vX + sight * (-vX.z / max(sight.z, 1e-4));
    // the layers of the plate, in units of the wave they were made with. A little of their depth is lost in the drying.
    // The place that sends this point to the eye is found in five steps, because it moves as the picture slips
    vec3 seen = vX;
    for (int i = 0; i < 5; i++) {
      vec3 layers = inside(normalize(vP - vX)) - inside(normalize(vP - uHome)); layers.z /= 1.0 - SHRINK;
      vec3 lit = inside(normalize(vP - uLamp));
      float k = -dot(layers, layers) / (2.0 * dot(lit, layers));
      vWave = 546.0 / k;
      vec2 t = lit.xy + layers.xy / k; vec3 leaves = vec3(t, sqrt(max(1.0 - dot(t, t), 0.02)));
      seen = vP - normalize(leaves) * distance(vP, vX);
      vec3 to = vE - seen, next = seen + to * (-seen.z / max(to.z, 1e-4));
      if (i < 4) vP.xy = clamp(next.xy, vec2(-0.75, 0.4), vec2(0.75, 1.7));
    }
    vS = seen;
    gl_Position = projectionMatrix * viewMatrix * uWorld * vec4(seen, 1.0);
  }`;
function replay(u: Replay, part: 'doll' | 'stage' | 'veil', map?: THREE.Texture, dolls: THREE.Vector4[] = []): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { ...u, uMap: { value: map ?? null }, uDolls: { value: dolls } }, defines: { [part.toUpperCase()]: 1, DOLLS: Math.max(1, dolls.length) },
    vertexShader: REPLAY_VERTEX,
    fragmentShader: /* glsl */ `
      uniform vec3 uHome, uLamp; uniform float uGain, uRoom; uniform sampler2D uMap; uniform vec4 uDolls[DOLLS];
      varying vec3 vX, vE, vN, vS; varying vec2 vUv; varying float vWave;
      // the colour of one wavelength as a screen can show it, already weaker where the eye is weaker
      vec3 colour(float w) {
        vec3 c = mix(vec3(0.0, 0.05, 0.16), vec3(0.008, 0.31, 0.19), smoothstep(478.0, 502.0, w));
        c = mix(c, vec3(0.03, 0.6, 0.09), smoothstep(502.0, 526.0, w));
        c = mix(c, vec3(0.1, 0.76, 0.022), smoothstep(526.0, 546.0, w));
        c = mix(c, vec3(0.34, 0.72, 0.01), smoothstep(546.0, 572.0, w));
        // a filament gives less light toward the blue
        return c * mix(0.6, 1.0, smoothstep(485.0, 546.0, w));
      }
      // the light of a small shaded lamp aimed at the middle of the plate, on the plate at p. It is 1 there when the lamp is at home
      float lampOn(vec3 lamp, vec3 p) {
        vec3 d = p - lamp; float r2 = dot(d, d); d /= sqrt(r2);
        float off = 1.0 - dot(d, normalize(vec3(0.0, CENTRE, 0.0) - lamp));
        // the top rail of the holder throws its shadow down the plate when the lamp is steep
        float rail = smoothstep(0.035, 0.065, lamp.z * (CENTRE + 0.55 - p.y) / max(lamp.y - p.y, 1e-3));
        return rail * max(-d.z, 0.0) / 0.7071 * (dot(uHome - vec3(0.0, CENTRE, 0.0), uHome - vec3(0.0, CENTRE, 0.0)) / r2) * exp(-off * 7.0);
      }
      void main() {
        // the plate has a clear margin where the holder kept the light away, with an edge that is not quite straight
        vec3 vP = vS + (vE - vS) * (-vS.z / max(vE.z - vS.z, 1e-4));
        vec2 e = vec2(0.606, 0.506) - abs(vP.xy - vec2(0.0, CENTRE));
        float edge = smoothstep(0.0, 0.016, min(e.x + 0.0014 * sin(vP.y * 13.0), e.y + 0.0011 * sin(vP.x * 11.0 + 1.0)));
        // The rail penumbra broadens as the bulb approaches grazing incidence.
        float grazing = 1.0 - smoothstep(0.12, 0.55, uLamp.z);
        float now = pow(lampOn(uLamp, vP), 1.6) * edge * smoothstep(0.0, 0.016 + 0.25 * grazing, CENTRE + 0.506 - vP.y);
      #ifdef VEIL
        // the emulsion itself scatters a little of the lamp over the whole plate, and still does when the picture has gone
        vec3 c = (colour(vWave) * 0.022 * now + vec3(0.0042, 0.0046, 0.0042) * edge * sqrt(lampOn(uLamp, vP))) * uGain;
        // A faint room reflection survives extinction. Only the uncoated
        // border and a broad glancing highlight catch it strongly.
        vec3 eye = normalize(vE - vP);
        float sky = smoothstep(0.06, 0.24, eye.x - 0.55 * eye.y + 0.49);
        c += vec3(0.67, 0.8, 0.9) * uRoom * (0.001 + 0.003 * sky + 0.006 * (1.0 - edge));
        gl_FragColor = vec4(c, 1.0);
      #else
        vec3 n = normalize(vN), toLamp = uHome - vX, toEye = normalize(vP - vX); float far = length(toLamp); toLamp /= far;
        // when the plate was made its light reached the object through the plate, and nothing outside that window was lit
        vec3 q = vX + toLamp * (-vX.z / toLamp.z); vec2 g = vec2(0.63, 0.53) - abs(q.xy - vec2(0.0, CENTRE));
        float reach = smoothstep(-0.03, 0.05, min(g.x, g.y)) * 1.27 / (far * far);
        float d = max(dot(n, toLamp), 0.0);
        // in white light depth costs sharpness: the lamp is not a point, and the colour is not a single one
        float blur = 0.022 * -vX.z * (1.0 + 4.5 * smoothstep(4.0, 40.0, abs(546.0 - vWave)));
      #ifdef STAGE
        // the sweep of cloth behind the dolls, with the shadows they threw on it
        float shade = 1.0;
        for (int i = 0; i < DOLLS; i++) {
          vec4 b = uDolls[i]; vec3 squash = vec3(1.0, b.w > 0.0 ? 0.8 : 1.0, 1.0); float r = abs(b.w);
          vec3 o = (vX - b.xyz) * squash, l = normalize(toLamp * squash); float along = -dot(o, l);
          if (along > 0.0) shade = min(shade, smoothstep(0.82, 1.12, length(o + l * along) / r));
        }
        // a table of narrow boards that run away from the eye. Behind it the cloth goes up into the dark
        float soft = 0.05 + blur * 5.0, seam = abs(fract(vX.x / 0.105 + 0.5) - 0.5), table = smoothstep(0.75, 0.98, n.y);
        float board = 1.0 - table * 0.6 * (1.0 - smoothstep(0.0, soft, seam)) / (1.0 + blur * 30.0);
        float dim = mix(0.34 * exp(-max(vX.y - CENTRE + 0.46, 0.0) * 4.2), 1.0, table) * smoothstep(0.98, 0.5, abs(vX.x));
        float light = 0.24 * dim * board * (0.04 + d * reach * (0.08 + 0.92 * shade));
      #else
        vec2 texel = vUv * vec2(1024.0); float lod = 0.5 * log2(max(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel))), 1e-4));
        float paint = textureLod(uMap, vUv, max(lod, log2(max(blur * 620.0, 1.0)))).r;
        // the varnish shone where the lamp stood then, and the glint still moves with the eye
        float shine = pow(max(dot(n, normalize(toLamp + toEye)), 0.0), 90.0);
        float rim = smoothstep(0.0, sqrt(blur * 9.0), dot(n, toEye));
        float gloss = pow(max(dot(n, normalize(toLamp + toEye)), 0.0), 12.0);
        // Diffuse fill from the table keeps the lower, painted halves readable.
        float fill = 0.09 + 0.095 * (1.0 - vUv.y);
        float litPaint = paint * (fill + 0.81 * d) + 0.4 * shine + 0.045 * gloss;
        // A soft shoulder keeps varnish highlights from washing out the brushwork.
        float light = litPaint * rim * (1.45 * reach / (1.0 + 0.58 * reach * now));
      #endif
        gl_FragColor = vec4(colour(vWave) * light * now * uGain, 1.0);
      #endif
        #include <colorspace_fragment>
      }`.replaceAll('CENTRE', PLATE_Y.toFixed(3)),
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  });
}
/** How high the middle of the plate stands above the block. */
const PLATE_Y = 1.05;

/** A turned nesting doll, one unit tall, standing on the origin and facing +z. The paint is mapped by height. */
function nestingDoll(): THREE.BufferGeometry {
  const pts = [[0, 0], [0.205, 0, 1], [0.22, 0.02], [0.262, 0.16], [0.28, 0.32], [0.268, 0.442, 1], [0.262, 0.446, 1], [0.262, 0.452, 1], [0.267, 0.456, 1], [0.215, 0.6], [0.19, 0.67], [0.2, 0.77], [0.19, 0.88], [0.13, 0.965], [0.05, 0.998], [0, 1]] as P2[];
  const geo = new THREE.LatheGeometry(spline(pts, 5).map(([r, y]) => new THREE.Vector2(r, y)), 56).rotateY(Math.PI);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setY(i, pos.getY(i));
  // At each pole one half of every lathe quad has two coincident corners.
  const indices = geo.index!.array, onAxis = (i: number) => pos.getX(i) === 0 && pos.getZ(i) === 0;
  let end = 0;
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i], b = indices[i + 1], c = indices[i + 2];
    if (+onAxis(a) + +onAxis(b) + +onAxis(c) >= 2) continue;
    indices[end++] = a; indices[end++] = b; indices[end++] = c;
  }
  geo.setDrawRange(0, end);
  return geo;
}

/** The paint of the doll in greys: a scarf round the face, a shawl, and an apron with one flower. */
function dollPaint(small = false): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const c = canvas.getContext('2d', { willReadFrequently: true })!, X = 256, Y = (v: number) => 512 * (1 - v);
  c.scale(2, 2);
  const grey = (v: number) => `rgb(${v},${v},${v})`;
  const oval = (x: number, y: number, rx: number, ry: number, v: number) => { c.fillStyle = grey(v); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
  c.fillStyle = grey(120); c.fillRect(0, 0, 512, 512);
  // the skirt is dark, the shawl over the shoulders lighter, with a hem of dots
  c.fillStyle = grey(small ? 165 : 104); c.fillRect(0, Y(0.44), 512, 512);
  for (let i = 0; i < 32; i++) oval(8 + i * 16, Y(0.465), 3.2, 4, small ? 60 : 235);
  c.fillStyle = grey(200); c.fillRect(0, Y(0.055), 512, 8);
  // Scalloped shawl as in Denisyuk's sketch. The two dolls have different repeats.
  const repeat = small ? 32 : 40;
  c.lineWidth = 5; c.strokeStyle = grey(small ? 55 : 225);
  for (let x = X - repeat * 7; x <= 512; x += repeat) {
    c.beginPath(); c.moveTo(x - repeat / 2, Y(0.54));
    c.quadraticCurveTo(x, Y(0.46), x + repeat / 2, Y(0.54)); c.stroke();
    oval(x, Y(0.55), 4, 6, small ? 80 : 240);
  }
  // the apron, with one flower and two leaves
  oval(X, Y(0.255), 71, 97, small ? 235 : 65);
  oval(X, Y(0.255), 66, 91, small ? 80 : 225);
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) {
    const x = X + side * (82 + 7 * Math.sin(i * 1.8));
    oval(x, Y(0.125 + 0.061 * i), 6, 12, i % 2 ? 210 : 55);
  }
  const petals = small ? 9 : 6, ink = small ? 235 : 95;
  for (let i = 0; i < petals; i++) { const a = i * 2 * Math.PI / petals; oval(X + 19 * Math.cos(a), Y(0.29) + 21 * Math.sin(a), small ? 8 : 13, small ? 9 : 14, ink); }
  oval(X, Y(0.29), 9, 10, small ? 120 : 245);
  c.strokeStyle = grey(ink); c.lineWidth = 4; c.beginPath(); c.moveTo(X, Y(0.245)); c.lineTo(X, Y(0.13)); c.stroke();
  oval(X - 16, Y(0.18), 15, 7, ink); oval(X + 16, Y(0.165), 15, 7, ink);
  // the knot of the scarf under the chin
  oval(X - 17, Y(0.605), 17, 9, 215); oval(X + 17, Y(0.605), 17, 9, 215); oval(X, Y(0.612), 8, 9, 150);
  // the face: hair parted in the middle, eyes, brows, cheeks and mouth
  oval(X, Y(0.775), 60, 57, 170); oval(X, Y(0.775), 52, 50, 214);
  c.fillStyle = grey(60); c.beginPath(); c.moveTo(X - 52, Y(0.8)); c.quadraticCurveTo(X - 40, Y(0.88), X, Y(0.872)); c.quadraticCurveTo(X + 40, Y(0.88), X + 52, Y(0.8)); c.quadraticCurveTo(X + 34, Y(0.835), X, Y(0.848)); c.quadraticCurveTo(X - 34, Y(0.835), X - 52, Y(0.8)); c.fill();
  for (const k of [-1, 1]) {
    oval(X + k * 20, Y(0.783), 9, 8, 20); oval(X + k * 20 - 2, Y(0.788), 2.2, 2, 250); oval(X + k * 31, Y(0.742), 12, 10, 158);
    c.strokeStyle = grey(70); c.lineWidth = 3; c.beginPath(); c.arc(X + k * 20, Y(0.783) + 6, 17, -Math.PI * 0.75, -Math.PI * 0.25); c.stroke();
  }
  c.strokeStyle = grey(60); c.lineWidth = 4; c.beginPath(); c.arc(X, Y(0.745), 11, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
  // the wood was turned, and the paint put on with a brush: fine rings, and strokes that are not quite even
  for (let i = 0; i < 900; i++) {
    const h = (i * 0.6180339) % 1, v = (i * 0.7548777) % 1, w = 20 + 60 * ((i * 0.5698403) % 1);
    c.fillStyle = i % 2 ? 'rgba(255,255,255,.052)' : 'rgba(0,0,0,.065)'; c.fillRect(h * 540 - 30, v * 512, w, 0.6 + (i % 5) * 0.35);
  }
  // Mip filtering must still happen in linear light. Decode the grey once, before
  // upload, and retain a single byte per texel instead of the two RGBA canvases.
  const pixels = c.getImageData(0, 0, 1024, 1024).data;
  const red = new Uint8Array(1024 * 1024);
  const sample = new THREE.Color();
  const greyToLinear = Uint8Array.from({ length: 256 }, (_, i) => Math.round(255 * sample.setScalar(i / 255).convertSRGBToLinear().r));
  for (let i = 0; i < red.length; i++) red[i] = greyToLinear[pixels[4 * i]];
  const tex = new THREE.DataTexture(red, 1024, 1024, THREE.RedFormat);
  tex.flipY = true;
  tex.anisotropy = 4;
  tex.generateMipmaps = true;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Reflection hologram: a glass plate whose emulsion holds layers through its depth. A plain lamp in front and above
 * shows the picture on the viewer's own side, in one colour, and only near the angle the plate was made with.
 */
export function reflectionHologram(): Built {
  const root = G.group(), T = Math.PI / 2;
  // the plate is made with the 546 nm green of the mercury line that Denisyuk used, and with its lamp at 45 degrees.
  // Away, the lamp is almost in the plane of the plate, and its light only grazes the glass
  const y = PLATE_Y, R = 1.04, HOME = Math.PI / 4, AWAY = 1.52;
  const dark = M.dark(), black = M.black(), steel = M.steel(), brass = M.brass(), rubber = M.rubber();
  const plate = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.1, 0.02), M.glass(0x141516, 0.08, 0.15)); plate.position.set(0, y, 0);
  const hole = opening(new THREE.PlaneGeometry(1.26, 1.06), [0, y, 0.012]);
  // the holder: a channelled frame between two posts, on a heavy base with feet
  root.add(plate, hole, G.box(1.5, 0.07, 0.14, dark, [0, y - 0.58, 0]), G.box(0.07, 1.21, 0.1, dark, [-0.68, y - 0.01, 0]), G.box(0.07, 1.21, 0.1, dark, [0.68, y - 0.01, 0]), G.box(1.5, 0.045, 0.1, dark, [0, y + 0.5725, 0]));
  const pan = screws([[-0.68, y - 0.58, 0.07], [0.68, y - 0.58, 0.07], [-0.68, y + 0.5725, 0.05], [0.68, y + 0.5725, 0.05]], 0.014); pan.userData.noShadow = true;
  root.add(pan, G.rbox(1.96, 0.06, 1.24, 0.02, dark, [0, 0.03, 0.26]));
  for (const sx of [-1, 1]) {
    root.add(G.box(0.05, y + 0.02, 0.09, steel, [sx * 0.795, (y + 0.02) / 2 + 0.05, 0]), G.box(0.1, 0.03, 0.2, black, [sx * 0.795, 0.075, 0]), stub(0.018, 0.09, steel, [sx * 0.76, y - 0.45, 0]).rotateZ(T), stub(0.018, 0.09, steel, [sx * 0.76, y + 0.02, 0]).rotateZ(T));
    for (const z of [-0.28, 0.8]) root.add(stub(0.045, 0.014, rubber, [sx * 0.86, -0.005, z], 12));
  }
  // Captive bushes close the gap between the turning arms and the uprights.
  for (const side of [-1, 1]) {
    root.add(stub(0.045, 0.048, brass, [side * 0.83, y, 0], 20).rotateZ(T));
    root.add(G.box(0.105, 0.16, 0.012, brass, [side * 0.795, y, 0.05], 0));
    for (const offset of [-0.055, 0.055]) root.add(stub(0.012, 0.009, steel, [side * 0.795, y + offset, 0.06]).rotateX(T));
  }
  // a black card lies against the back of the glass. No light needs to come through, and there is no room for a doll behind it.
  // One corner is a part of its own: for a visitor who stands behind the plate it peels back and shows that the glass is clear
  const fold = 0.66, outline = new THREE.Shape([[-0.6475, -0.55], [0.6475, -0.55], [0.6475, 0.55 - fold], [0.6475 - fold, 0.55], [-0.6475, 0.55]].map(([px, py]) => new THREE.Vector2(px, py)));
  const paper = M.paper(0x323234), card = new THREE.Mesh(new THREE.ExtrudeGeometry(outline, { depth: 0.012, bevelEnabled: false }), paper);
  // The lips of the frame shade the card. Let the existing paper finish carry
  // that falloff and the raking light on the crease, without a shadow pass.
  const finishPaper = paper.onBeforeCompile;
  paper.onBeforeCompile = (sh, renderer) => {
    finishPaper.call(paper, sh, renderer);
    sh.uniforms.uPeel = opening_;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uPeel;')
      .replace('#include <emissivemap_fragment>', /* glsl */ `
        vec2 gap = vec2(0.6475, 0.55) - abs(vObj.xy);
        float margin = smoothstep(0.0, 0.055, min(gap.x, gap.y));
        float crease = 1.1975 - ${fold.toFixed(3)} - vObj.x - vObj.y;
        float rake = smoothstep(-0.55, 0.55, vObj.y) * (0.61 + 0.22 * vnoise(vObj * 8.0));
        totalEmissiveRadiance = margin * (totalEmissiveRadiance + vec3(0.028, 0.029, 0.033) * rake);
        totalEmissiveRadiance *= 1.0 - 0.72 * uPeel * (1.0 - smoothstep(0.0, 0.13, crease));`);
  };
  paper.customProgramCacheKey = () => 'card-back';
  card.position.set(0, y, -0.026); root.add(card);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(1.295, 1.1), new THREE.MeshBasicMaterial({ color: 0x010101 })); front.position.set(0, y, -0.0125); root.add(hush(front));
  plate.material.specularIntensity = 0.05;
  // the corner is a triangle that curls away from the glass about its bend
  const flap = new THREE.PlaneGeometry(1, 1, 4, 36), fp = flap.attributes.position, flat = Float32Array.from(fp.array), half = fold / Math.SQRT2;
  // Reuse scratch vectors while the sheet moves. BufferGeometry.computeVertexNormals
  // creates new vectors on every call. Keep the same area weighting and index order.
  const facing = new THREE.Vector3(), edgeA = new THREE.Vector3(), edgeB = new THREE.Vector3(), pivot = new THREE.Vector3();
  const normals = flap.attributes.normal, order = flap.index!.array, row = flap.parameters.widthSegments + 1;
  const accumulate = (i: number) => {
    facing.fromBufferAttribute(normals, i).add(edgeA);
    normals.setXYZ(i, facing.x, facing.y, facing.z);
  };
  let peeled = -1;
  const opening_ = { value: 0 };
  const peel = (open: number) => {
    if (open === peeled) return;
    peeled = open; opening_.value = open;
    for (let k = 0; k < fp.count; k += row) {
      const far = (flat[3 * k + 1] + 0.5) * half, r = 0.117, turn = Math.min(far / r, 2.64 * open), rest = far - turn * r;
      const along = r * Math.sin(turn) + rest * Math.cos(turn), off = r * (1 - Math.cos(turn)) + rest * Math.sin(turn), q = Math.SQRT1_2;
      for (let i = k; i < k + row; i++) {
        const across = flat[3 * i] * 2 * (half - far);
        fp.setXYZ(i, 0.6475 - fold / 2 + (along - across) * q, 0.55 - fold / 2 + (across + along) * q, -0.0261 - off);
      }
    }
    fp.needsUpdate = true;
    normals.array.fill(0);
    for (let j = 0; j < order.length; j += 3) {
      const a = order[j], b = order[j + 1], c = order[j + 2];
      pivot.fromBufferAttribute(fp, b);
      edgeA.fromBufferAttribute(fp, c).sub(pivot).cross(edgeB.fromBufferAttribute(fp, a).sub(pivot));
      accumulate(a); accumulate(b); accumulate(c);
    }
    flap.normalizeNormals();
    normals.needsUpdate = true;
  };
  const grey = new THREE.MeshStandardMaterial({ color: 0x2c2c2e, roughness: 0.95, side: THREE.DoubleSide }), uLit = { value: new THREE.Color(0) }, turned = new THREE.Mesh(flap, grey);
  grey.onBeforeCompile = (sh) => { 
    // the cut edge of the card is paler than its faces
    sh.uniforms.uOpen = opening_; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vSheet; varying vec3 vBulb;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvSheet = uv; vBulb = (modelViewMatrix * vec4(0.0, ${(Math.sin(HOME) * (R - 0.14)).toFixed(4)}, ${(Math.cos(HOME) * (R - 0.14)).toFixed(4)}, 1.0)).xyz;`);
    sh.uniforms.uLit = uLit; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vSheet; varying vec3 vBulb; uniform float uOpen; uniform vec3 uLit;')
      .replace('#include <emissivemap_fragment>', `// it is black card on both faces. The one that looks through the clear glass at the lamp catches its light, and the one turned away stays black
        float toward = dot(normal, normalize(vBulb + vViewPosition)), sheen = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
        totalEmissiveRadiance += uLit * uOpen * (smoothstep(-0.75, 0.9, toward) * 1.25 + 0.16 * sheen); float cut = (0.5 - abs(vSheet.x - 0.5)) * 2.0 * ${half.toFixed(4)} * (1.0 - vSheet.y);
        float edge = uOpen * smoothstep(0.0055, 0.004, cut); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.49, 0.46), edge); totalEmissiveRadiance *= 1.0 + 2.5 * edge;`); }; grey.customProgramCacheKey = () => 'loose-corner'; turned.position.y = y; turned.userData.moves = true; root.add(turned);
  // the glass where the corner has been turned back
  const makePane = () => {
    const pane = new THREE.ShaderMaterial({
      uniforms: { uDay: { value: 1 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vAt, vE; void main() { vAt = position; vE = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz - position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      // nearly nothing, and one soft streak that moves with whoever is looking
      fragmentShader: 'uniform float uDay; varying vec3 vAt, vE; void main() { vec3 e = normalize(vE); float s = vAt.x + vAt.y * 0.8 - e.x * 0.9 - e.y * 0.6; float streak = smoothstep(0.045, 0.03, abs(fract(s * 1.6) - 0.5)); float rim = max(smoothstep(0.626, 0.63, vAt.x), smoothstep(0.516, 0.52, vAt.y)); vec4 c = vec4(mix(vec3(0.05, 0.055, 0.065), vec3(0.62, 0.64, 0.64), uDay), mix(0.13, 0.08, uDay)); c = mix(c, vec4(mix(vec3(0.42), vec3(0.95), uDay), mix(0.6, 0.55, uDay)), streak * 0.45); gl_FragColor = mix(c, vec4(mix(vec3(0.12, 0.17, 0.15), vec3(0.3, 0.45, 0.39), uDay), 0.9), rim); }',
    });
    const bare = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[0.6475, 0.55], [0.6475 - fold, 0.55], [0.6475, 0.55 - fold]].map(([px, py]) => new THREE.Vector2(px, py)))), pane);
    bare.position.set(0, y, -0.0112); bare.visible = false; root.add(hush(bare));
    return bare;
  };
  let corner: ReturnType<typeof makePane> | undefined;
  peel(0);
  // A narrow sprung tongue bears on the card, with the screw on the upright.
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const h = y + (sx > 0 && sy > 0 ? -0.16 : sy * 0.3), x = sx * 0.678;
    const tongue = G.box(0.086, 0.047, 0.008, brass, [sx * 0.606, h, -0.042], 0);
    tongue.rotation.y = sx * 0.28;
    root.add(hush(tongue), hush(G.box(0.06, 0.047, 0.008, brass, [x, h, -0.054], 0)),
      hush(stub(0.016, 0.01, steel, [x, h, -0.06], 14).rotateX(T)));
  }
  // what the plate holds: a nesting doll, as in Denisyuk's own diagrams, and the smaller one from inside it
  const lampAt = (a: number, out = new THREE.Vector3()) => out.set(0, y + Math.sin(a) * (R - 0.14), Math.cos(a) * (R - 0.14));
  const u: Replay = { uFrame: { value: new THREE.Matrix4() }, uWorld: { value: root.matrixWorld }, uHome: { value: lampAt(HOME) }, uLamp: { value: lampAt(HOME) }, uGain: { value: 1 }, uRoom: { value: 1 } };
  const stand = [{ s: 0.86, at: [-0.17, y - 0.46, -0.44] as V3, turn: 0.12 }, { s: 0.5, at: [0.2, y - 0.46, -0.15] as V3, turn: -0.12 }];
  const doll = nestingDoll(), paint = [replay(u, 'doll', dollPaint()), replay(u, 'doll', dollPaint(true))];
  const dolls = stand.map((d, i) => { const m = new THREE.Mesh(doll, paint[i]); m.scale.setScalar(d.s); m.position.set(...d.at); m.rotation.y = d.turn; return m; });
  // for their shadows each is a body, longer than it is wide, and a round head
  const shadows = stand.flatMap((d) => [new THREE.Vector4(d.at[0], d.at[1] + 0.31 * d.s, d.at[2], 0.275 * d.s), new THREE.Vector4(d.at[0], d.at[1] + 0.79 * d.s, d.at[2], -0.2 * d.s)]);
  // they stood on a sweep of cloth that runs along the table and up behind them, without a corner
  const sweep = new THREE.PlaneGeometry(2.2, 1, 14, 36), bend = sweep.attributes.position;
  for (let i = 0; i < bend.count; i++) {
    // it hangs over the front edge of the table a little, too
    const v = (bend.getY(i) + 0.5) * 1.95 - 0.2, turn = 0.2 * T, flat = 0.44, drop = Math.min(v, 0);
    const a = Math.min(1, Math.max(0, (v - flat) / turn)) * T, up = Math.max(0, v - flat - turn);
    bend.setXYZ(i, bend.getX(i), y - 0.462 + drop + 0.2 * (1 - Math.cos(a)) + up, -0.03 - Math.max(0, Math.min(v, flat)) - 0.2 * Math.sin(a));
  }
  sweep.computeVertexNormals();
  const cloth = new THREE.Mesh(sweep, replay(u, 'stage', undefined, shadows));
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 1.06), replay(u, 'veil')); veil.position.set(0, y, -0.001);
  const image = G.group(...dolls, cloth, veil);
  portal([hole], image, { additive: true, solid: true });
  // The opening only locates the stencil mask. Its own colourless, depthless plane does no work.
  (hole.material as THREE.Material).visible = false;
  // The additive image needs a prepass for self-occlusion. All three surfaces use the same
  // displacement, but the prepass needs neither paint, shadows nor the lighting calculation.
  const depth = new THREE.ShaderMaterial({
    uniforms: u, vertexShader: REPLAY_VERTEX, fragmentShader: 'void main() { gl_FragColor = vec4(0.0); }',
    transparent: true, colorWrite: false, blending: THREE.NoBlending,
    stencilWrite: true, stencilRef: cloth.material.stencilRef, stencilFunc: THREE.EqualStencilFunc,
  });
  const previous = new THREE.Matrix4();
  const syncFrame = () => {
    if (previous.equals(root.matrixWorld)) return;
    previous.copy(root.matrixWorld);
    u.uFrame.value.copy(previous).invert();
  };
  for (const m of [...dolls, cloth, veil]) {
    const twin = m.children[0] as THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
    twin.material.dispose();
    if (m === veil) m.remove(twin);
    else twin.material = depth;
    m.frustumCulled = twin.frustumCulled = false;
    m.onBeforeRender = twin.onBeforeRender = syncFrame;
  }
  // The stage and walk dispose material properties, but these textures live inside uniforms.
  for (const mat of paint) mat.addEventListener('dispose', () => mat.uniforms.uMap.value.dispose());
  veil.renderOrder = 904;
  root.add(image);
  // the lamp rides on a bail that turns about the middle of the plate, so it always points there and only its angle changes
  const bail = G.group();
  for (const sx of [-1, 1]) bail.add(G.box(0.022, 0.034, R + 0.06, steel, [sx * 0.86, 0, R / 2 - 0.01]), stub(0.05, 0.03, black, [sx * 0.885, 0, 0], 20).rotateZ(T), stub(0.02, 0.05, brass, [sx * 0.905, 0, 0], 12).rotateZ(T));
  bail.add(G.box(1.76, 0.034, 0.022, steel, [0, 0, R + 0.02]));
  // an open shade with a clear bulb in it, looking at the plate
  const enamel = M.enamel(0xd6d0be);
  const shade = G.lathe([[0.03, 0.13], [0.045, 0.13, 1], [0.05, 0.09], [0.1, 0.02], [0.125, -0.05], [0.13, -0.052], [0.105, 0.018], [0.045, 0.085], [0.03, 0.09]], enamel, 32);
  const lamp = G.group(shade, stub(0.03, 0.07, brass, [0, 0.075, 0], 16), G.sph(0.027, M.glow(0xfff1d6, 3.4), [0, 0.0, 0], 16), stub(0.04, 0.03, black, [0, 0.145, 0], 16));
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.006, 6, 32), brass);
  lip.rotation.x = T; lip.position.y = -0.051; lamp.add(lip);
  lamp.rotation.x = T; lamp.position.set(0, 0, R - 0.12);
  const bloom = halo(0xffe9c4, 0.36, [0, 0, R - 0.13], 0.8);
  bail.add(lamp, bloom, G.wire([[0, 0, R + 0.035], [0.12, 0.03, R + 0.04], [0.5, 0.022, R + 0.025], [0.84, 0.022, R + 0.005], [0.862, 0.024, R * 0.6], [0.862, 0.024, 0.12]], 0.008, rubber, false, 6));
  bail.position.set(0, y, 0); bail.rotation.x = -HOME;
  fuse(bail, [lamp]);
  bail.userData.moves = true;
  root.add(bail);
  // the light that leaves the shade, drawn only near the lamp, so that nothing lies over the picture
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.62, 0.84, 48, 1, true).translate(0, -0.42, 0).rotateX(T), new THREE.ShaderMaterial({
    uniforms: { uGlow: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vN, vE; varying float vFar; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vE = -p.xyz; vFar = uv.y; gl_Position = projectionMatrix * p; }',
    fragmentShader: 'uniform float uGlow; varying vec3 vN, vE; varying float vFar; void main() { float face = abs(dot(normalize(vN), normalize(vE))); gl_FragColor = vec4(vec3(1.0, 0.9, 0.72) * uGlow * face * face * (0.9 * pow(vFar, 3.0) + 0.1 * vFar), 1.0); }',
  }));
  shaft.position.z = R - 0.14; hush(shaft); shaft.userData.noFit = true; bail.add(shaft);
  // what the lamp throws past the plate lies on the stand, as far back as the lower rail lets it, and shows when the hall is dark
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.16).rotateX(-T), new THREE.ShaderMaterial({
    uniforms: { uGlow: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uGlow; varying vec3 vAt; void main() { vec2 p = (vAt.xz - vec2(0.0, 0.1)) / vec2(0.95, 0.56); float r = dot(p, p); gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * uGlow * smoothstep(1.2, 0.0, r) * smoothstep(-0.49, -0.44, vAt.z) * (0.25 + 0.75 * smoothstep(-0.3, -0.16, vAt.z)), 1.0); }',
  }));
  pool.position.set(0, 0.0615, 0.26); root.add(hush(pool)); pool.userData.noFit = true;
  fuse(root, [bail]);
  let layers: ReturnType<typeof reflectionLayers> | undefined;
  const ease = (x: number) => THREE.MathUtils.smoothstep(x, 0, 1);
  let last = HOME, before = Number.NaN, behindFor = 0;
  return {
    root, views: {
      round: { at: [0.58, 1.18, 2.4], to: [0.025, 1.025, -0.2], keepWidth: true, fov: 30, play: 0.3, sway: { rate: 1.4, reach: 0.135, up: 0.4 } },
      behind: { at: [1.67, 0.67, -1.85], to: [0.13, 1.11, 0], keepWidth: true, fov: 36, play: 0.18, sway: { rate: 0.85, reach: 0.065 } },
      layers: { at: [-0.86, 1.2, 2.5], to: [0.26, 1.08, 0.5], keepWidth: true, fov: 41.5, play: 0.35 },
    }, inDark: 'better', glow: 0xffe2b4, view: [-20, 2], zoom: 1.52, aimLift: 0.56,
    update: ({ t, lights, view }) => {
      const drawn = view === 'layers', dt = t - before; before = t;
      // the corner of the card peels back a moment after the visitor has come round, and is whole again when they leave
      const back = view === 'behind'; behindFor = !back ? 0 : dt > 0 && dt < 0.5 ? behindFor + dt : 9;
      const open = THREE.MathUtils.smoothstep(behindFor, 0.7, 2.3); peel(open);
      if (open > 0 && !corner) corner = makePane();
      if (corner) {
        corner.visible = open > 0;
        corner.material.uniforms.uDay.value = lights;
      }
      // the lamp keeps its angle for ten seconds, swings up and away, and soon comes back. It waits while a visitor looks round the dolls or stands behind
      const at = view && !drawn ? 0 : t % 19;
      const angle = HOME + (AWAY - HOME) * (ease((at - 10) / 3.5) - ease((at - 14.7) / 3.5));
      if (angle !== last) {
        last = angle;
        bail.rotation.x = -angle;
        lampAt(angle, u.uLamp.value);
      }
      const night = 1 - lights;
      if (drawn && !layers) layers = reflectionLayers(root, black, HOME);
      layers?.(drawn, t, dt, angle, night);
      u.uRoom.value = 0.18 + 0.82 * lights;
      u.uGain.value = (1.34 - 0.05 * lights) * (drawn ? 0.95 : 1);
      shaft.material.uniforms.uGlow.value = 0.1 + 0.16 * (1 - lights);
      pool.visible = night > 0;
      pool.material.uniforms.uGlow.value = 0.1 * night;
      // in the dark the metal keeps a trace of the light of the hall, so that the stand can be told from the card
      brass.emissive.setRGB(0.13 * night, 0.069 * night, 0.018 * night);
      enamel.emissive.setRGB(0.18 * night, 0.15 * night, 0.1 * night);
      dark.emissive.setRGB(0.013 * night, 0.0125 * night, 0.0125 * night); steel.emissive.setRGB(0.026 * night, 0.027 * night, 0.029 * night);
      grey.emissive.setRGB(0.026 * night, 0.0262 * night, 0.027 * night); uLit.value.setRGB(0.05 + 0.05 * night, 0.048 + 0.044 * night, 0.045 + 0.036 * night); paper.emissive.setRGB(0.026 * night, 0.0262 * night, 0.027 * night);
    },
  };
}

/** Only the layers view needs this illustration. Keep it attached for normal stage and walk cleanup. */
function reflectionLayers(root: THREE.Group, black: THREE.Material, HOME: number) {
  const y = PLATE_Y, T = Math.PI / 2;
  // A slice of the plate comes out of a marked place on it, enlarged and cut as in figure 2b of Hartman's patent:
  // the emulsion on the lamp's side of a clear base that is really far thicker, with the black card behind. The layers run up
  // through it. They lie halfway between the way the lamp shines and the way the picture leaves, as mirrors would
  const slice = G.group(), W = 0.42, H = 0.6, D = 0.4, B = 0.16, N = 9, slope = 0.25, gap = D / N, entry = 0.234, face = -W / 2;
  // cut clean on the side that is looked at, and broken off on the other
  const slab = (d: number, z: number) => {
    const geo = new THREE.BoxGeometry(W, H, d, 1, 14, 6), p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const h = p.getY(k), zz = p.getZ(k) + z; p.setZ(k, zz); if (p.getX(k) > 0) p.setX(k, W / 2 - 0.02 + 0.02 * Math.sin(h * 9 + zz * 5) + 0.006 * Math.sin(h * 26 - zz * 17)); }
    geo.computeVertexNormals(); return geo;
  };
  // the layers are worked out inside the solid block, so that they show on every side of it and never break into dots
  const cut = { uWhere: { value: new THREE.Vector4(entry, 0.53, 0, 0) }, uBack: { value: new THREE.Color() } };
  const gelatin = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.16, emissive: 0xffffff, emissiveIntensity: 1, transparent: true });
  gelatin.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, cut);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform vec4 uWhere; uniform vec3 uBack; float leaf;')
      .replace('#include <color_fragment>', /* glsl */ `
        // no layer is quite straight or quite like the next, because the light from the object was not
        float lay = (HALF - vAt.z - SLOPE * vAt.y + 0.0035 * sin(vAt.x * 9.0 + vAt.y * 9.0) + 0.003 * sin(vAt.y * 23.0 + vAt.z * 14.0)) / GAP;
        float wide = fwidth(lay), off = abs(fract(lay) - 0.5);
        leaf = mix(smoothstep(0.17 + wide, 0.17 - wide, off), 0.34, smoothstep(0.35, 0.9, wide));
        // near the beam they are drawn paler, so that the light can be followed
        float beside = uWhere.x - uWhere.y * (HALF - vAt.z) - vAt.y; leaf *= 1.0 - 0.45 * exp(-beside * beside * 900.0) * step(vAt.x, CUT);
        // the face of the emulsion is smooth: from there the layers are only a shade deeper down
        float front = smoothstep(HALF - 0.004, HALF - 0.001, vAt.z); leaf *= 1.0 - front;
        // light runs about inside the gelatine and comes out along its edges
        vec2 rim = vec2(WIDE, TALL) - abs(vAt.xy); float glowing = exp(-max(min(rim.x, rim.y), 0.0) * 26.0);
        diffuseColor.rgb = mix(mix(vec3(0.7, 0.66, 0.46), mix(vec3(0.4, 0.375, 0.235), vec3(0.68, 0.64, 0.44), glowing), front), vec3(0.045, 0.085, 0.085), leaf);
        vec3 own = diffuseColor.rgb; diffuseColor.rgb *= 0.25;`)
      .replace('#include <emissivemap_fragment>', /* glsl */ `
        // the drawing has its own light, the same by day and by night. A layer shines where the beam meets it
        float line = uWhere.x - uWhere.y * (HALF - vAt.z) - vAt.y;
        // Subdue the stripes under the bundle so each returning ray reads against dark ink.
        float under = smoothstep(-0.02, 0.04, line) * smoothstep(-0.015, 0.045, vAt.y) * step(vAt.x, CUT);
        own = mix(own, vec3(0.012, 0.035, 0.034), under * 0.96);
        diffuseColor.rgb *= 1.0 - 0.83 * under;
        totalEmissiveRadiance = own * (0.62 + 0.3 * vAt.y) + uBack * leaf * exp(-line * line * 4200.0) * step(vAt.x, CUT);
        // seen through the face, the shining layers are a soft patch of the same colour
        vec2 seen = vec2(vAt.x - CUT, (vAt.y - uWhere.x + uWhere.y * HALF) * 1.3); totalEmissiveRadiance += uBack * 0.3 * front * exp(-dot(seen, seen) * 60.0);`);
    for (const [k, w] of Object.entries({ HALF: D / 2, SLOPE: slope, GAP: gap, CUT: face + 0.002, WIDE: W / 2, TALL: H / 2 })) sh.fragmentShader = sh.fragmentShader.replaceAll(k, w.toFixed(4));
  };
  gelatin.customProgramCacheKey = () => 'gelatin';
  const base = new THREE.Mesh(slab(B, -D / 2 - B / 2), new THREE.MeshStandardMaterial({ color: 0x14302a, emissive: 0x25564a, roughness: 0.12, transparent: true, opacity: 0.7 })); base.renderOrder = 5;
  const cardBehind = G.box(W + 0.025, H + 0.05, 0.075, new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.95, emissive: 0x0c0c0e, transparent: true }), [0.0125, 0, -D / 2 - B - 0.0385], 0), emulsion = new THREE.Mesh(slab(D, 0), gelatin);
  cardBehind.renderOrder = 905; emulsion.renderOrder = 906;
  slice.add(emulsion, base, cardBehind);
  // the cut edges catch the light
  const edges = [[face, H / 2, D / 2, face, H / 2, -D / 2 - B], [face, H / 2, -D / 2, face, -H / 2, -D / 2], [face, H / 2, D / 2, face, -H / 2, D / 2], [face, H / 2, -D / 2 - B + 0.003, face, -H / 2, -D / 2 - B + 0.003], [face, H / 2, D / 2, W / 2 - 0.03, H / 2, D / 2], [face, H / 2, -D / 2, W / 2 - 0.03, H / 2, -D / 2]];
  // the outline of the card
  const cz = [-D / 2 - B - 0.002, -D / 2 - B - 0.076], ch = (H + 0.05) / 2, cx = face - 0.001;
  edges.push([cx, ch, cz[0], cx, ch, cz[1]], [cx, ch, cz[1], cx, -ch, cz[1]], [cx, -ch, cz[1], cx, -ch, cz[0]], [cx, -ch, cz[0], cx, ch, cz[0]]);
  // the glass is really hundreds of times thicker. The zigzag is the draughtsman's sign that a piece of it is left out
  for (const z of [-0.012, 0.012]) for (let i = 0; i < 9; i++) { const m = -D / 2 - B / 2 + z, h = (k: number) => H / 2 - k * H / 9; edges.push([face - 0.002, h(i), m + (i % 2 ? 0.016 : -0.016), face - 0.002, h(i + 1), m + (i % 2 ? -0.016 : 0.016)]); }
  const bright = G.group(...edges.map(([ax, ay, az, bx, by, bz]) => G.rod([ax, ay, az], [bx, by, bz], 0.0022, black, 6)));
  const rims = new THREE.Mesh(weld(bright), new THREE.MeshBasicMaterial({ color: 0xaebfac, transparent: true })); rims.renderOrder = 908; slice.add(rims);
  // the light is drawn flat, as bands that move the way it travels. White comes in, and among the layers it is drawn as
  // the colours in it. The green goes back from layer after layer, to an eye. The red and the blue go on to the black card
  const clock = { value: 0 }, lampWhite = new THREE.Color(1, 0.97, 0.9), tint = new THREE.Color(), x0 = face - 0.004;
  const band = (wide: number, from: THREE.Color, to: THREE.Color, o: { head?: number; pitch?: number; many?: number; split?: number } = {}) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: clock, uLong: { value: 1 }, uWide: { value: wide }, uHead: { value: o.head ?? 0 }, uSplit: { value: o.split ?? 0 }, uPitch: { value: o.pitch ?? 0.085 }, uFrom: { value: from }, uTo: { value: to }, uAlpha: { value: 1 } },
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: /* glsl */ `
        uniform float uLong; varying float vX, vS, vLong;
        void main() {
          vec4 p = vec4(position, 1.0); vLong = uLong;
          #ifdef USE_INSTANCING
            p = instanceMatrix * p; vLong = length(instanceMatrix[1].xyz);
          #endif
          vX = uv.x * 2.0 - 1.0; vS = uv.y * vLong; gl_Position = projectionMatrix * modelViewMatrix * p;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime, uWide, uHead, uSplit, uPitch, uAlpha; uniform vec3 uFrom, uTo; varying float vX, vS, vLong;
        void main() {
          float x = abs(vX), half_ = uHead > 0.0 ? (vS > vLong - uHead ? (vLong - vS) / uHead : 0.46) : 1.0, soft = fwidth(vX);
          float at = (vS + x * uWide * 0.45) / uPitch - uTime * 1.1, f = fract(at), lit = smoothstep(0.0, 0.14, f) * (1.0 - smoothstep(0.52, 0.68, f));
          if (uHead > 0.0) lit = max(lit, smoothstep(vLong - uHead - 0.006, vLong - uHead, vS));
          vec3 c = mix(uFrom, uTo, vS / vLong) * mix(0.42, 1.0, lit); float a = (1.0 - smoothstep(half_ - soft, half_ + soft, x)) * mix(0.62, 1.0, lit) * uAlpha;
          #ifdef USE_INSTANCING
            // A steady core makes the four paths readable even with motion paused.
            a = (1.0 - smoothstep(1.0 - soft, 1.0 + soft, x)) * uAlpha;
            c = uTo * (0.91 + 0.65 * lit);
          #endif
          if (uSplit > 0.0) {
            // side by side a red lane, a blue one and a green one. The green is taken in steps, one for each ray that goes back, whatever the lamp does
            float share = vS / vLong / uSplit, kept = 1.0 - (smoothstep(0.16, 0.2, share) + smoothstep(0.35, 0.39, share) + smoothstep(0.55, 0.59, share) + smoothstep(0.75, 0.79, share)) / 4.0;
            float lane = (vX + 1.0) * 1.5, inLane = abs(fract(lane) - 0.5) * 2.0; bool green = lane > 2.0;
            c = (lane < 1.0 ? vec3(1.0, 0.07, 0.05) : green ? uTo : vec3(0.07, 0.2, 1.0)) * mix(0.4, 1.0, lit);
            a = (1.0 - smoothstep(0.9, 1.02, inLane)) * mix(0.72, 1.0, lit) * (green ? kept : 1.0);
            // it ends in the card, which takes it in
            float tip = (vLong - vS) / 0.041;
            a *= smoothstep(inLane - 0.15, inLane + 0.15, tip) * uAlpha;
          }
          gl_FragColor = vec4(c, a);
          #include <colorspace_fragment>
        }`,
    });
    const flat = new THREE.PlaneGeometry(wide, 1).translate(0, 0.5, 0).rotateY(T), m = o.many ? new THREE.InstancedMesh(flat, mat, o.many) : new THREE.Mesh(flat, mat);
    m.frustumCulled = false; m.renderOrder = 910;
    // from one point to another, in the plane of the cut
    const lay = (h0: number, z0: number, h1: number, z1: number) => { m.position.set(x0, h0, z0); m.rotation.x = Math.atan2(z1 - z0, h1 - h0); m.scale.y = mat.uniforms.uLong.value = Math.hypot(h1 - h0, z1 - z0); };
    slice.add(m);
    return { m, mat, lay };
  };
  const HITS = 4;
  const pass = band(0.061, tint, tint, { pitch: 0.06, split: D / (D + B + 0.075) }), returns = band(0.016, tint, tint, { many: HITS, pitch: 0.07 }), arrive = band(0.105, lampWhite, lampWhite, { head: 0.1 }), arrow = band(0.1, tint, tint, { head: 0.095 });
  // The walk and stage release geometry and material, but the instance buffer belongs to the mesh.
  const rays = returns.m as THREE.InstancedMesh;
  returns.mat.addEventListener('dispose', () => rays.dispose());
  arrive.m.renderOrder = arrow.m.renderOrder = 911;
  // the slice stands in front of the plate. Lines lead to it from a small square: this much of the plate, enlarged
  const spot: V3 = [-0.265, y - 0.11, 0.02], stands: V3 = [0.245, y - 0.135, 0.68], TURN = 0.72;
  slice.position.set(...stands); slice.rotation.y = TURN;
  const pale = new THREE.MeshBasicMaterial({ color: 0xffe9b8, transparent: true, opacity: 0.9, depthWrite: false, depthTest: false }), grown = G.group(slice), mark = G.group();
  const E = 0.052, square: V3[] = [[-E, -E, 0], [E, -E, 0], [E, E, 0], [-E, E, 0]].map(([a, b]) => [spot[0] + a, spot[1] + b, spot[2]] as V3);
  square.forEach((p, i) => mark.add(G.rod(p, square[(i + 1) % 4], 0.009, pale, 6)));
  const lines = G.group(), corners: number[] = [];
  for (const k of [-1, 1]) {
    const p = new THREE.Vector3(face, k * ch, cz[1]).applyAxisAngle(new THREE.Vector3(0, 1, 0), TURN);
    const start: V3 = [spot[0] + E, spot[1] + k * E, spot[2]], end: V3 = [stands[0] + p.x, stands[1] + p.y, stands[2] + p.z];
    lines.add(G.rod(start, end, 0.005, pale, 6)); corners.push(...start, ...end);
  }
  const fan = new THREE.BufferGeometry();
  fan.setAttribute('position', new THREE.Float32BufferAttribute(corners, 3)); fan.setIndex([0, 1, 2, 2, 1, 3]);
  const wash = new THREE.Mesh(fan, new THREE.MeshBasicMaterial({ color: 0xffb64a, transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false, depthTest: false }));
  wash.material.forceSinglePass = true; wash.renderOrder = 908; grown.add(wash);
  // a lamp and an eye, in line: where the white light comes from and where the green goes
  const lampLines = G.group(), outline2: V3[] = [[0, 0.0, 0.062], [0, 0.07, 0.024], [0, 0.092, 0.02], [0, 0.092, -0.02], [0, 0.07, -0.024], [0, 0.0, -0.062]];
  outline2.slice(1).forEach((p, i) => lampLines.add(G.rod(outline2[i], p, 0.0042, pale, 6)));
  for (let i = 0; i < 10; i++) lampLines.add(G.rod([0, 0.004 - 0.021 * Math.sin(i * Math.PI / 10), 0.021 * Math.cos(i * Math.PI / 10)], [0, 0.004 - 0.021 * Math.sin((i + 1) * Math.PI / 10), 0.021 * Math.cos((i + 1) * Math.PI / 10)], 0.0042, pale, 6));
  lampLines.add(G.rod([0, 0, 0.062], [0, 0, 0.02], 0.0042, pale, 6), G.rod([0, 0, -0.062], [0, 0, -0.02], 0.0042, pale, 6));
  const source = new THREE.Mesh(weld(lampLines), pale); source.renderOrder = 911; slice.add(source);
  const eyeLines = G.group(), lid = (k: number, n: number): V3 => [0, k * 0.034 * Math.sin(Math.PI * n), 0.066 * (2 * n - 1)], circle = (r: number, n: number): V3 => [0, r * Math.sin(n), r * Math.cos(n)];
  for (let i = 0; i < 12; i++) { for (const k of [-1, 1.15]) eyeLines.add(G.rod(lid(k, i / 12), lid(k, (i + 1) / 12), 0.0042, pale, 6)); eyeLines.add(G.rod(circle(0.022, i * Math.PI / 6), circle(0.022, (i + 1) * Math.PI / 6), 0.0038, pale, 6)); }
  eyeLines.add(stub(0.011, 0.002, pale, undefined, 16).rotateZ(T));
  const eye = new THREE.Mesh(weld(eyeLines), pale); eye.renderOrder = 911; slice.add(eye);
  // One wash of amber joins the sampled area to the cut edge. Keep the eye and lamp in ivory.
  const amber = new THREE.MeshBasicMaterial({ color: 0xffb64a, transparent: true, depthTest: false, depthWrite: false });
  const marks = new THREE.Mesh(weld(mark), amber), leads = new THREE.Mesh(weld(lines), amber); marks.renderOrder = leads.renderOrder = 909; grown.add(leads);
  const drawing = hush(G.group(marks, grown)); drawing.userData.noFit = true; drawing.visible = false; base.renderOrder = 907;
  root.add(drawing);
  // while the drawing is open the hall and the device step back into the dark behind it
  const dusk = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { uDusk: { value: 0 }, uSpot: { value: new THREE.Vector3(...spot) } }, transparent: true, depthTest: false, depthWrite: false,
    // Leave a pool of light over the sample. Project its centre and radius per vertex
    // so it stays on the glass when the visitor circles the drawing or switches eyes.
    vertexShader: /* glsl */ `
      uniform vec3 uSpot;
      varying vec2 vSample;
      void main() {
        vec4 centre = projectionMatrix * modelViewMatrix * vec4(uSpot, 1.0);
        vec2 scale = vec2(projectionMatrix[0][0], projectionMatrix[1][1]) * length(modelViewMatrix[0].xyz);
        vSample = (position.xy * centre.w - centre.xy) / scale;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uDusk; varying vec2 vSample;
      void main() {
        float dim = mix(0.29, 1.0, smoothstep(0.05, 0.49, length(vSample)));
        gl_FragColor = vec4(0.004, 0.006, 0.009, uDusk * dim);
      }`,
  }));
  dusk.frustumCulled = false; dusk.renderOrder = 904; drawing.add(hush(dusk));
  // the slice grows out of the square
  const grow = (k: number) => { grown.scale.setScalar(k); grown.position.set(spot[0] * (1 - k), spot[1] * (1 - k), spot[2] * (1 - k)); };

  const UP = new THREE.Vector3(0, 1, 0), way = new THREE.Vector3(), spin = new THREE.Quaternion(), put = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1), from = new THREE.Vector3();
  const inside = (sine: number) => { const q = sine / 1.52; return q / Math.sqrt(1 - q * q); };
  // the hue of one wavelength at full strength, by the same steps as in the shader
  const steps: [number, number[]][] = [[478, [0, 0.05, 0.16]], [502, [0.008, 0.31, 0.19]], [526, [0.03, 0.6, 0.09]], [546, [0.1, 0.76, 0.022]], [572, [0.34, 0.72, 0.01]]];
  const shown = (w: number, c: THREE.Color) => {
    let i = 0; while (i < steps.length - 2 && w > steps[i + 1][0]) i++;
    const q = THREE.MathUtils.smoothstep(w, steps[i][0], steps[i + 1][0]);
    c.fromArray(steps[i][1]).lerp(warm.fromArray(steps[i + 1][1]), q);
    return c.multiplyScalar(0.8 / Math.max(c.r, c.g, c.b));
  };
  let last = -1, size = 1;
  const warm = new THREE.Color();
  const deep = (q: number) => Math.sqrt(1.52 * 1.52 - q * q);
  const home = Math.sin(HOME), kz = (deep(0) + deep(home)) / 0.988;
  const settle = (a: number) => {
    if (a === last) return;
    last = a;
    // in the slice: the same sum as in the plate, for a lamp and an eye far away and an object straight behind
    const sun = Math.sin(a), k0 = (home * home + kz * kz) / (2 * (sun * home + deep(sun) * kz));
    const out = -sun + home / k0, down = inside(sun), rise = inside(out), wave = 546 / k0;
    // as the lamp grazes the plate less of its light gets in, and the eye sees the bluer colour less well
    const strength = Math.pow(Math.max(0, Math.cos(a)) / Math.cos(HOME), 1.6);
    shown(wave, tint); returns.mat.uniforms.uAlpha.value = arrow.mat.uniforms.uAlpha.value = Math.min(1, 1.25 * strength);
    pass.mat.uniforms.uAlpha.value = Math.min(1, 0.25 + strength);
    cut.uWhere.value.set(entry, down, 0, 0); cut.uBack.value.copy(tint).multiplyScalar(1.6 * strength);
    arrive.lay(entry + 0.37 * sun, D / 2 + 0.37 * Math.cos(a), entry, D / 2);
    source.position.set(x0, entry + 0.4 * sun, D / 2 + 0.4 * Math.cos(a)); source.rotation.x = T - a;
    pass.lay(entry, D / 2, entry - down * (D + B + 0.075), -D / 2 - B - 0.075);
    way.set(0, rise, 1).normalize(); spin.setFromUnitVectors(UP, way);
    let mean = 0, count = 0;
    for (let i = 0; i < HITS; i++) {
      // the beam meets the middle of a layer here
      const run = ((i * 2 + 0.5) * gap + slope * entry) / (1 + slope * down), z = D / 2 - run, h = entry - down * run - 0.019 * Math.hypot(1, down), hit = run > 0.004 && run < D ? 1 : 0;
      count += hit; mean += hit * (h + rise * run);
      rays.setMatrixAt(i, put.compose(from.set(x0 - 0.001, h, z), spin, one.set(1, Math.max(1e-4, hit * run * Math.hypot(1, rise)), hit)));
    }
    rays.instanceMatrix.needsUpdate = true; mean /= count;
    const flat = Math.sqrt(1 - out * out); arrow.lay(mean + 0.012 * out, D / 2 + 0.012 * flat, mean + 0.3 * out, D / 2 + 0.3 * flat);
    // the eye stays where the picture is seen with the lamp at home
    if (a === HOME) eye.position.set(x0, mean + 0.385 * out, D / 2 + 0.385 * flat);
  };
  settle(HOME);
  return (drawn: boolean, t: number, dt: number, a: number, night: number) => {
    if (!drawn) { drawing.visible = false; return; }
    // Grow from the sample on entry. A stopped clock shows the complete diagram.
    if (!drawing.visible) size = dt > 0 ? 0.02 : 1;
    drawing.visible = true;
    size = dt > 0 && dt < 0.5 ? size + (1 - size) * (1 - Math.exp(-dt * 3.2)) : 1;
    grow(size);
    clock.value = t;
    dusk.material.uniforms.uDusk.value = (0.93 - 0.035 * night) * size;
    settle(a);
  };
}

/** Head-mounted display: one small screen and one lens for each eye, and nothing else in view. */
export function hmd(): Built {
  const root = G.group();
  const EY = 1.04;
  const head = G.lathe([[0.5, 0], [0.5, 0.05, 1], [0.36, 0.2], [0.2, 0.3], [0.17, 0.44], [0.21, 0.56], [0.36, 0.72], [0.425, 0.95], [0.4, 1.2], [0.28, 1.4], [0.1, 1.5], [0, 1.52]], M.ceramic(), 48, true);
  head.scale.z = 1.06;
  root.add(head);
  const shell = M.plastic(0x1b1d20, 0.4), gloss = M.plastic(0x050506, 0.1), dark = M.dark(), black = M.black(), steel = M.steel(), webbing = M.cloth(0x34363a);
  const FZ = 0.44, T = Math.PI / 2;
  // visor and face gasket. The front is a glossy plate with a tracking camera looking out of each corner
  root.add(G.rbox(0.84, 0.4, 0.32, 0.1, shell, [0, EY, FZ + 0.2]), G.bezel(0.78, 0.36, 0.62, 0.24, 0.1, 0.1, M.rubber(), [0, EY, FZ + 0.02], 0.12, 0.02), G.slab(0.62, 0.2, 0.05, 0.012, gloss, [0, EY, FZ + 0.361], 0.003));
  for (const [x, yy] of [[-0.33, 0.13], [0.33, 0.13], [-0.33, -0.13], [0.33, -0.13]]) {
    const ring = G.lathe([[0.038, 0], [0.038, 0.006], [0.031, 0.011], [0.027, 0.005]], shell, 16); ring.rotation.x = T; ring.position.set(x, EY + yy, FZ + 0.357);
    root.add(ring, stub(0.028, 0.012, gloss, [x, EY + yy, FZ + 0.358], 16).rotateX(T));
  }
  // on top: slots that let the heat of the electronics out, the volume rocker and the power button. At the side, the charging socket
  const slots = vents(0.32, 0.05, 10, [0, EY + 0.1995, FZ + 0.22], true); slots.rotation.x = -T; slots.userData.noShadow = true;
  root.add(slots, G.rbox(0.11, 0.012, 0.028, 0.006, M.plastic(0x2e3136, 0.4), [0.25, EY + 0.202, FZ + 0.22]), stub(0.016, 0.008, M.plastic(0x2e3136, 0.4), [-0.25, EY + 0.202, FZ + 0.22]), G.box(0.004, 0.014, 0.034, black, [-0.42, EY - 0.06, FZ + 0.24], 0));
  // a strip of a ring seen from above, given some height: a strap that lies round the back of the head
  const band = (rx: number, rz: number, t: number, hgt: number, a0: number, a1: number, n: number, mat: THREE.Material) => {
    const sh = new THREE.Shape();
    for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; if (i) sh.lineTo(rx * Math.cos(a), -rz * Math.sin(a)); else sh.moveTo(rx * Math.cos(a), -rz * Math.sin(a)); }
    for (let i = n; i >= 0; i--) { const a = a0 + ((a1 - a0) * i) / n; sh.lineTo((rx - t) * Math.cos(a), -(rz - t) * Math.sin(a)); }
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: hgt, bevelEnabled: false }).rotateX(T).translate(0, hgt / 2, 0), mat);
    m.position.y = EY + 0.02;
    return m;
  };
  // a stiff arm on a pivot at each side of the visor, webbing from arm to arm, and at the back a padded cradle with the wheel that tightens it
  for (const sx of [-1, 1]) root.add(G.rbox(0.022, 0.075, 0.6, 0.01, shell, [sx * 0.452, EY + 0.02, 0.24]), stub(0.05, 0.036, shell, [sx * 0.437, EY + 0.02, FZ + 0.1], 20).rotateZ(T), stub(0.02, 0.04, steel, [sx * 0.437, EY + 0.02, FZ + 0.1], 12).rotateZ(T));
  root.add(band(0.45, 0.475, 0.012, 0.07, 0.1, Math.PI - 0.1, 28, webbing), band(0.468, 0.497, 0.022, 0.16, 1.0, Math.PI - 1.0, 14, shell), band(0.446, 0.475, 0.016, 0.14, 1.05, Math.PI - 1.05, 14, M.rubber()));
  root.add(G.cyl(0.062, 0.034, shell, [0, EY + 0.02, -0.512], 24).rotateX(T), stub(0.03, 0.006, steel, [0, EY + 0.02, -0.531], 16).rotateX(T));
  // Give the rear tension wheel a grip and an index on its face.
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12;
    root.add(hush(G.box(0.007, 0.009, 0.029, shell, [0.062 * Math.cos(a), EY + 0.02 + 0.062 * Math.sin(a), -0.513], 0).rotateZ(a)));
  }
  root.add(hush(G.box(0.005, 0.021, 0.003, steel, [0, EY + 0.064, -0.53], 0)),
    hush(stub(0.012, 0.005, dark, [0, EY + 0.02, -0.536], 6).rotateX(T)));
  // the strap over the top of the head takes the weight off the face
  const arc = new THREE.Shape();
  arc.absarc(0, 0, 0.474, 0.2, Math.PI, false); arc.absarc(0, 0, 0.464, Math.PI, 0.2, true);
  const over = new THREE.Mesh(new THREE.ExtrudeGeometry(arc, { depth: 0.06, bevelEnabled: false, curveSegments: 20 }).rotateY(-T).translate(0.03, 0, 0), webbing);
  over.position.y = EY + 0.04;
  root.add(over, G.box(0.08, 0.04, 0.05, shell, [0, EY + 0.135, FZ + 0.05], 0.006), G.box(0.07, 0.03, 0.03, shell, [0, EY + 0.06, -0.482], 0.006));
  // the world inside: it exists only for an eye behind the lens
  const world = G.group();
  const flat = (c: number) => new THREE.MeshBasicMaterial({ color: c });
  const sky = screen(8, 256), sg = sky.ctx.createLinearGradient(0, 0, 0, 256);
  sg.addColorStop(0, '#070b24'); sg.addColorStop(0.5, '#2a1b5e'); sg.addColorStop(0.62, '#ff7a59'); sg.addColorStop(0.66, '#12142e'); sg.addColorStop(1, '#070818');
  sky.ctx.fillStyle = sg; sky.ctx.fillRect(0, 0, 8, 256); sky.tex.needsUpdate = true;
  world.add(new THREE.Mesh(new THREE.SphereGeometry(60, 24, 16), new THREE.MeshBasicMaterial({ map: sky.tex, side: THREE.BackSide })));
  const grid = screen(256, 256), gc = grid.ctx;
  gc.fillStyle = '#0a0c22'; gc.fillRect(0, 0, 256, 256); gc.strokeStyle = '#49e0ff'; gc.lineWidth = 5; gc.strokeRect(0, 0, 256, 256);
  grid.tex.wrapS = grid.tex.wrapT = THREE.RepeatWrapping; grid.tex.repeat.set(60, 60); grid.tex.needsUpdate = true;
  const floor = G.plane(120, 120, new THREE.MeshBasicMaterial({ map: grid.tex }), [0, EY - 1.2, 0]); floor.rotation.x = -Math.PI / 2;
  const sign = screen(512, 160);
  const board = G.plane(3.2, 1.0, new THREE.MeshBasicMaterial({ map: sign.tex, transparent: true }), [0, EY + 0.25, 5.2]); board.rotation.y = Math.PI;
  world.add(floor, board);
  const things: THREE.Mesh[] = [];
  [[-1.3, 0.1, 3.2, 0xff5d5d], [1.5, -0.3, 4.2, 0xffd166], [0.5, 0.9, 7, 0x6f8cff], [-2.6, 0.6, 8, 0x7dffa2], [2.8, 0.4, 10, 0xff8fd0]].forEach(([x, dy, z, hue], i) => {
    const mesh = new THREE.Mesh(i % 2 ? new THREE.IcosahedronGeometry(0.42, 0) : new THREE.TorusKnotGeometry(0.3, 0.09, 56, 8), new THREE.MeshNormalMaterial());
    mesh.position.set(x, EY + dy, z); world.add(mesh, new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.4, 0.1), flat(hue)).translateX(x).translateY(EY + dy - 1.5).translateZ(z));
    things.push(mesh);
  });
  const holes = [-1, 1].map((sx) => { const hole = opening(new THREE.CircleGeometry(0.1, 28), [sx * 0.09, EY, FZ + 0.03]); hole.rotation.y = Math.PI; return hole; });
  portal(holes, world, { ref: 3 });
  root.add(...holes, world);
  // beside it, the works of one eye taken out: a lens, and the little screen it looks at
  const s = screen(256, 256);
  const glass = G.sph(0.13, M.glass(0x9fb6b8, 0.07, 0.75), [0, 0, 0.16], 24); glass.scale.z = 0.34;
  // the lens sits in a cell with four lugs, the panel on a backing plate, and four rods hold the two at the right distance
  const cell = G.lathe([[0.128, -0.014], [0.15, -0.014], [0.15, 0.014], [0.128, 0.014], [0.128, -0.014]], dark, 24); cell.rotation.x = T; cell.position.z = 0.16;
  const kit = G.group(glass, cell, G.rbox(0.34, 0.34, 0.03, 0.02, shell, [0, 0, -0.07]), G.plane(0.29, 0.29, M.lit(s, 1.5, 0.6), [0, 0, -0.054]));
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    kit.add(G.rod([sx * 0.15, sy * 0.15, -0.085], [sx * 0.15, sy * 0.15, 0.176], 0.008, steel, 8), G.box(0.08, 0.03, 0.012, dark, [sx * 0.13, sy * 0.13, 0.16], 0).rotateZ(Math.atan2(sy, sx)), stub(0.015, 0.01, steel, [sx * 0.15, sy * 0.15, 0.171], 6).rotateX(T));
    kit.add(stub(0.008, 0.016, steel, [sx * 0.11, sy * 0.08 + 0.02, -0.093], 6).rotateX(T));
  }
  // behind the panel, the board that drives it, and the flat cable that folds round from the panel's lower edge
  const amber = M.plastic(0xc47a1e, 0.5);
  kit.add(G.box(0.26, 0.2, 0.01, M.pcb(), [0, 0.02, -0.106], 0), G.box(0.07, 0.07, 0.012, black, [-0.05, 0.045, -0.117], 0), G.box(0.04, 0.05, 0.01, black, [0.07, 0.05, -0.116], 0), G.box(0.13, 0.022, 0.014, M.ceramic(), [0, -0.055, -0.118], 0));
  kit.add(G.box(0.12, 0.003, 0.056, amber, [0, -0.173, -0.098], 0), G.box(0.12, 0.11, 0.003, amber, [0, -0.118, -0.1245], 0), G.box(0.33, 0.03, 0.05, dark, [0, -0.165, 0.04], 0));
  // The connector grips the ribbon at its top. Conductors continue around the lower fold.
  for (let i = 0; i < 16; i++) {
    const x = (i - 7.5) * 0.007;
    kit.add(G.box(0.003, 0.112, 0.001, steel, [x, -0.118, -0.1262], 0),
      G.box(0.003, 0.001, 0.056, steel, [x, -0.1748, -0.098], 0));
  }
  for (let i = -4; i <= 4; i++) for (const sign of [-1, 1]) {
    kit.add(G.box(0.004, 0.014, 0.004, steel, [i * 0.007 - 0.05, 0.045 + sign * 0.04, -0.114], 0));
  }
  kit.position.set(0.86, 0.34, 0.5); kit.rotation.y = -0.5;
  root.add(kit, G.rod([0.86, 0.02, 0.5], [0.86, 0.165, 0.5], 0.02, steel, 12), G.cyl(0.1, 0.022, dark, [0.86, 0.011, 0.5], 24));
  fuse(root);
  let stamp = -1;
  // the headset is 184 mm wide
  return underItself({
    root, inDark: 'glows', glow: 0x9fc0ff, view: [28, 8],
    views: { kit: { at: [1.35, 0.75, 1.3], to: [0.86, 0.36, 0.5], fov: 32, play: 0.1 }, worn: { at: [0.09, EY, FZ - 0.09], to: [0.09, EY, FZ + 0.5], fov: 62, play: 0.1 } },
    update: ({ t }) => {
      things.forEach((mesh, i) => { mesh.rotation.set(t * 0.4 + i, t * 0.3, 0); });
      const n = now();
      if (n.s === stamp) return; stamp = n.s;
      sign.ctx.clearRect(0, 0, 512, 160); bigTime(sign.ctx, 512, 160, n.hhmmss, '#ffffff', 800, 0.8); sign.tex.needsUpdate = true;
      // the picture on the panel is drawn bulging, so that the lens, which pinches, shows it straight
      const c = s.ctx; c.fillStyle = '#070912'; c.fillRect(0, 0, 256, 256);
      c.strokeStyle = '#49e0ff'; c.lineWidth = 1.5;
      const warp = (x: number, yy: number): [number, number] => { const r2 = x * x + yy * yy, k = 1 - 0.2 * r2; return [128 + x * k * 122, 128 + yy * k * 122]; };
      for (let i = -4; i <= 4; i++) for (const flip of [0, 1]) { c.beginPath(); for (let j = -20; j <= 20; j++) { const a = i / 4, b = j / 20, [X, Y] = flip ? warp(a, b) : warp(b, a); if (j === -20) c.moveTo(X, Y); else c.lineTo(X, Y); } c.stroke(); }
      c.fillStyle = '#fff'; c.font = '700 34px "Sofia Sans Extra Condensed Variable", sans-serif'; c.textAlign = 'center'; c.fillText(n.hhmmss, 128, 140);
      s.tex.needsUpdate = true;
    },
  }, { unit: 0.184 / 0.904, times: 3, centre: [0.18, 0.8, 0.15], reach: [0.85, 0.75] });
}

/** Retinal display: no screen at all. A scanned beam goes in through the pupil and paints the picture on the retina. */
export function retinal(): Built {
  const root = G.group();
  const y = 1.05, R = 0.72;
  const s = screen(256, 256);
  s.ctx.fillStyle = '#2a0c08'; s.ctx.fillRect(0, 0, 256, 256);
  // a classroom eye, with a quarter cut away
  const cut: [number, number] = [Math.PI * 1.25, Math.PI * 1.5];
  const white = M.ceramic(), inside = M.plastic(0x9c3a2a, 0.6); inside.side = THREE.BackSide;
  const eye = G.group(
    new THREE.Mesh(new THREE.SphereGeometry(R, 48, 28, cut[0], cut[1], 0.42, Math.PI - 0.42).rotateX(Math.PI / 2), white),
    new THREE.Mesh(new THREE.SphereGeometry(R - 0.03, 48, 28, cut[0], cut[1], 0.42, Math.PI - 0.42).rotateX(Math.PI / 2), inside),
  );
  const T = Math.PI / 2, brass = M.brass(), dark = M.dark(), black = M.black(), shell = M.plastic(0x1d1f22, 0.5);
  // where the wall has been cut it shows its coats: the white one outside, and inside it the dark one that carries the blood
  const rim = M.ceramic(), coat = M.plastic(0x5a1f18, 0.6), flesh = M.plastic(0xb5584a, 0.6), muscle = M.plastic(0xa8402f, 0.55);
  rim.side = coat.side = flesh.side = muscle.side = THREE.DoubleSide;
  for (const a of [-Math.PI / 4, Math.PI / 4]) {
    const out = new THREE.Vector3(Math.cos(a), Math.sin(a), 0), Z = new THREE.Vector3(0, 0, 1), face = new THREE.Matrix4().makeBasis(Z, out, Z.clone().cross(out));
    eye.add(hush(new THREE.Mesh(new THREE.RingGeometry(R - 0.014, R, 28, 1, 0.42, Math.PI - 0.42).applyMatrix4(face), rim)), hush(new THREE.Mesh(new THREE.RingGeometry(R - 0.03, R - 0.014, 28, 1, 0.42, Math.PI - 0.42).applyMatrix4(face), coat)));
  }
  // two of the muscles that turn the eye, cut short as on every such model: the upper one and the one on the side of the nose
  const strap = (dx: number, dy: number): THREE.Mesh => {
    const N = 14, K = 6, at: number[] = [], tri: number[] = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, th = 0.72 + t * 1.75, r = R + 0.014 + 0.2 * Math.max(0, t - 0.72) ** 1.6, w = 0.05 + 0.06 * Math.sin(Math.PI * Math.min(1, t * 1.15));
      for (let k = 0; k < K; k++) {
        const a = (k / K) * Math.PI * 2, u = Math.cos(a) * w, v = Math.sin(a) * 0.014;
        at.push(dx * Math.sin(th) * (r + v) - dy * u, dy * Math.sin(th) * (r + v) + dx * u, Math.cos(th) * (r + v));
      }
    }
    for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { const p = i * K + k, q = i * K + ((k + 1) % K); tri.push(p, q, p + K, q, q + K, p + K); }
    for (let k = 1; k < K - 1; k++) tri.push(N * K, N * K + k, N * K + k + 1);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); geo.setIndex(tri); geo.computeVertexNormals();
    return hush(new THREE.Mesh(geo, muscle));
  };
  eye.add(strap(0, 1), strap(-1, 0));
  // cornea, iris and lens at the front
  const cornea = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 16, 0, Math.PI * 2, 0, 0.82).rotateX(T), M.bulb(0x9fb1ae, 0.6));
  cornea.position.z = R - 0.3;
  // the iris is a ring of fine muscle: fibres run from the pupil to a darker edge
  const fibres = screen(256, 256), ic = fibres.ctx;
  ic.fillStyle = '#3d6f8f'; ic.fillRect(0, 0, 256, 256); ic.translate(128, 128); ic.lineWidth = 1.6;
  for (let k = 0; k < 96; k++) {
    const a = (k / 96) * Math.PI * 2 + 0.03 * Math.sin(k * 7.1);
    ic.strokeStyle = k % 3 ? 'rgba(18,48,78,.5)' : 'rgba(176,210,228,.55)';
    ic.beginPath(); ic.moveTo(Math.cos(a) * 46, Math.sin(a) * 46); ic.lineTo(Math.cos(a) * 124, Math.sin(a) * 124); ic.stroke();
  }
  ic.strokeStyle = 'rgba(12,30,52,.8)'; ic.lineWidth = 9; ic.beginPath(); ic.arc(0, 0, 123, 0, 7); ic.stroke();
  ic.strokeStyle = 'rgba(205,228,238,.45)'; ic.lineWidth = 4; ic.beginPath(); ic.arc(0, 0, 66, 0, 7); ic.stroke();
  fibres.tex.needsUpdate = true;
  const iris = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.285, 32), new THREE.MeshStandardMaterial({ map: fibres.tex, roughness: 0.5, side: THREE.DoubleSide })); iris.position.z = R - 0.08;
  const crystalline = G.sph(0.2, M.glass(0xcfc49a, 0.25, 0.6), [0, 0, R - 0.2], 20); crystalline.scale.z = 0.5;
  // the ring of muscle that holds the lens and changes its shape, and the edge where the clear front joins the white
  const ciliary = hush(new THREE.Mesh(new THREE.RingGeometry(0.29, 0.455, 24, 1, Math.PI / 4, Math.PI * 1.5), flesh)); ciliary.position.z = R - 0.2;
  // The lens is suspended from the ciliary body by zonular fibres, leaving the pupil clear.
  for (let i = 0; i <= 36; i++) {
    const a = Math.PI / 4 + i * Math.PI / 24, x = Math.cos(a), yy = Math.sin(a);
    for (const side of [-1, 1]) eye.add(hush(G.rod([x * 0.30, yy * 0.30, R - 0.2],
      [x * 0.185, yy * 0.185, R - 0.2 + side * 0.036], 0.003, rim, 4)));
  }
  const limbus = hush(new THREE.Mesh(new THREE.TorusGeometry(R * Math.sin(0.42), 0.014, 6, 32), white)); limbus.position.z = R * Math.cos(0.42);
  // the picture lands on the back wall, upside down, as every image in an eye does
  const radius = 0.42, sag = -0.13, rimZ = -R + 0.17;
  const retina = G.dish(radius, sag, M.lit(s, 1.3, 0), [0, 0, rimZ]); retina.rotation.z = Math.PI;
  // the nerve leaves at the back, a little to one side. Its cut end shows the artery and the vein that run up its middle
  const nerve = G.group(G.cyl(0.1, 0.36, M.plastic(0xd9c47a, 0.6), undefined, 24), hush(stub(0.112, 0.05, M.plastic(0xcdb56a, 0.6), [0, 0.13, 0], 20)), hush(stub(0.02, 0.006, M.plastic(0xb8322a, 0.5), [-0.03, -0.181, 0], 10)), hush(stub(0.02, 0.006, M.plastic(0x3a5fa8, 0.5), [0.03, -0.181, 0], 10)));
  // The central retinal vessels emerge inside the pale sheath at the cut end.
  const sheath = M.plastic(0xf4dfa5, 0.65);
  nerve.add(hush(new THREE.Mesh(new THREE.TorusGeometry(0.093, 0.007, 6, 20)
    .rotateX(T).translate(0, -0.18, 0), sheath)));
  for (const sign of [-1, 1]) nerve.add(hush(stub(sign < 0 ? 0.011 : 0.015, 0.003,
    M.plastic(sign < 0 ? 0x671717 : 0x202445, 0.6), [sign * 0.03, -0.184, 0], 12)));
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    nerve.add(hush(stub(0.012, 0.003, sheath, [0.066 * Math.cos(a), -0.181, 0.066 * Math.sin(a)], 9)));
  }
  nerve.position.set(0.22, -0.04, -R - 0.1); nerve.rotation.x = T - 0.25;
  eye.add(cornea, iris, crystalline, ciliary, limbus, retina, nerve);
  eye.position.y = y;
  // the stand: a turned wooden foot, a brass rod, and a cup that takes the eye
  root.add(eye, G.cyl(0.035, y - R + 0.06, M.brass(1), [0, (y - R + 0.06) / 2, 0], 20), G.lathe([[0, 0], [0.42, 0], [0.42, 0.02], [0.405, 0.034], [0.385, 0.038], [0.37, 0.05], [0, 0.05]], M.wood(0x3b2616), 40), G.cyl(0.1, 0.04, brass, [0, 0.07, 0], 24));
  root.add(G.lathe([[0.036, y - R - 0.07], [0.05, y - R - 0.06], [0.09, y - R - 0.01], [0.13, y - R + 0.012], [0.12, y - R + 0.014]], brass, 24));
  // the projector: a laser and a mirror the size of a pinhead, worn at the temple. The mirror sits in a window in its face
  const bezel = G.lathe([[0.075, 0], [0.075, 0.012], [0.062, 0.02], [0.052, 0.006]], dark, 20); bezel.rotation.x = -T; bezel.position.set(-0.12, 0, -0.15);
  const mod = G.group(G.rbox(0.42, 0.24, 0.3, 0.035, shell), bezel, hush(stub(0.05, 0.004, M.chrome(), [-0.12, 0, -0.153], 20).rotateX(T)), hush(screws([[0.16, 0.08, 0.151], [0.16, -0.08, 0.151], [-0.16, 0.08, 0.151], [-0.16, -0.08, 0.151]], 0.014)), hush(G.box(0.34, 0.004, 0.22, black, [0, 0.121, 0], 0)), hush(stub(0.022, 0.03, black, [0.1, -0.04, 0.16], 10).rotateX(T)));
  // Aim the offset mirror through the pupil. Work out the two connections
  // in the projector's local coordinates before baking the case into the stand.
  const pupil: V3 = [0, y, iris.position.z];
  mod.position.set(-0.8, y - 0.12, 1.5); mod.scale.x = -1;
  const dz = mod.position.z - pupil[2], distance = Math.hypot(0.8, dz);
  mod.rotation.y = Math.asin(0.12 / distance) - Math.atan2(0.8, dz);
  const port = (x: number, y: number, z: number): V3 => mod.localToWorld(new THREE.Vector3(x, y, z)).toArray();
  const origin = port(-0.12, 0, -0.155);
  root.add(mod, post([-0.8, y - 0.25, 1.5], 0, 0.022), G.rbox(0.5, 0.04, 0.4, 0.015, dark, [-0.8, 0.02, 1.5]), stub(0.04, 0.05, dark, [-0.8, y - 0.25, 1.5], 12));
  root.add(hush(G.wire([port(0.1, -0.04, 0.17), port(0.1, -0.08, 0.23), [-0.82, 0.5, 1.6], [-0.83, 0.12, 1.56], [-0.75, 0.05, 1.62], [-0.62, 0.05, 1.65]], 0.011, M.rubber(), false, 5)));
  fuse(root);
  const b1 = beam(0xff4030, 0.9), b2 = beam(0xff4030, 0.7);
  root.add(b1.line, b2.line);
  b2.line.name = 'Retinal scan';
  let lastRow = -1;
  // an eye is 24 mm across
  return underItself({
    root, views: { retina: { at: [1.25, 1.35, 0.95], to: [0, 1.05, -0.5], fov: 30 } }, inDark: 'glows', glow: 0xff5040, view: [38, 10], zoom: 1.05, surface: s.canvas,
    update: ({ t }) => {
      const n = now(), c = s.ctx;
      const scan = t * 22, row = Math.floor(scan) % 32, u = scan % 1;
      if (row !== lastRow) {
        lastRow = row;
        // one line of the raster at a time; what was drawn a moment ago is still fading
        c.fillStyle = 'rgba(42,12,8,.12)'; c.fillRect(0, 0, 256, 256);
        c.save(); c.beginPath(); c.rect(48, 48 + row * 5, 160, 5); c.clip();
        c.fillStyle = '#3a1410'; c.fillRect(48, 48, 160, 160);
        bigTime(c, 256, 256, n.hhmm, '#ffd9c8', 800, 0.3);
        c.restore();
        s.tex.needsUpdate = true;
      }
      // Undo the half-turn of the retinal image and use the same parabolic
      // profile as G.dish. Aim at the middle of the current five-pixel row.
      const x = (80 - 160 * u) * radius / 128;
      const dy = ((row + 0.5) * 5 - 80) * radius / 128;
      const z = rimZ + sag * (1 - (x * x + dy * dy) / (radius * radius));
      b1.aim(origin, pupil); b2.aim(pupil, [x, y + dy, z]);
    },
  }, { unit: 0.024 / (2 * R), times: 32, centre: [-0.28, 0.92, 0.2], reach: [0.85, 1.3], clear: true });
}

/** Head-up display: symbols reflected in a sloping sheet of glass, focused far away so they sit on the world outside. */
export function hud(): Built {
  const root = G.group();
  const s = screen(512, 400);
  const dark = M.dark(), black = M.black(), steel = M.steel(), cover = M.plastic(0x191a1c, 0.85), GY = 1.42, GZ = -0.05, T = Math.PI / 2;
  // glareshield, and the projector let into the top of it. Its edge overhangs the instruments to keep the sky off them
  root.add(G.rbox(2.0, 0.34, 1.0, 0.07, cover, [0, 0.52, -0.2]), G.rbox(2.0, 0.07, 0.24, 0.032, cover, [0, 0.655, 0.3]), G.box(1.3, 0.36, 0.7, dark, [0, 0.18, -0.2]), G.rbox(0.56, 0.2, 0.46, 0.04, dark, [0, 0.77, -0.05]));
  // the lens that makes the light of each point parallel looks straight up out of the housing
  const glass = G.sph(0.17, M.glass(0x9fb6b8, 0.07, 0.75), [0, 0.875, -0.05], 24); glass.scale.y = 0.22;
  root.add(glass, G.lathe([[0.2, 0.845], [0.2, 0.872], [0.19, 0.884], [0.176, 0.884], [0.17, 0.872]], dark, 28).translateZ(-0.05), hush(screws([[-0.24, 0.87, 0.13], [0.24, 0.87, 0.13], [-0.24, 0.87, -0.23], [0.24, 0.87, -0.23]], 0.012, 'y')));
  // on the face towards the pilot, the brightness knob and three keys
  root.add(hush(G.box(0.42, 0.11, 0.006, steel, [0, 0.765, 0.182], 0)), stub(0.032, 0.03, black, [-0.13, 0.765, 0.198], 14).rotateX(T), hush(G.box(0.004, 0.024, 0.004, M.paper(), [-0.13, 0.782, 0.214], 0)));
  for (let i = 0; i < 3; i++) root.add(hush(G.box(0.05, 0.036, 0.012, M.plastic(0x2e3136, 0.4), [0.02 + i * 0.07, 0.765, 0.188], 0)));
  // Space the graduations around the knob, leaving the bottom sector blank.
  for (let i = -5; i <= 5; i++) {
    const a = i * Math.PI / 6, r = 0.044;
    root.add(hush(G.box(0.003, i % 5 ? 0.007 : 0.012, 0.002, black,
      [-0.13 + r * Math.sin(a), 0.765 + r * Math.cos(a), 0.186], 0).rotateZ(-a)));
  }
  for (let i = 0; i < 18; i++) {
    const a = i * Math.PI / 9;
    root.add(hush(G.box(0.004, 0.005, 0.025, black,
      [-0.13 + 0.032 * Math.sin(a), 0.765 + 0.032 * Math.cos(a), 0.199], 0).rotateZ(-a)));
  }
  // an instrument or two, for scale: a dial behind glass in a bezel, held by four screws
  const dial = screen(128, 128), dc = dial.ctx;
  dc.fillStyle = '#0b0c0d'; dc.fillRect(0, 0, 128, 128); dc.translate(64, 64); dc.strokeStyle = dc.fillStyle = '#e8e6dc';
  for (let k = 0; k < 36; k++) { const a = (k / 36) * Math.PI * 2; dc.lineWidth = k % 3 ? 1.5 : 3; dc.beginPath(); dc.moveTo(Math.cos(a) * (k % 3 ? 52 : 45), Math.sin(a) * (k % 3 ? 52 : 45)); dc.lineTo(Math.cos(a) * 58, Math.sin(a) * 58); dc.stroke(); }
  dc.lineWidth = 4; dc.lineCap = 'round'; dc.beginPath(); dc.moveTo(-8, 6); dc.lineTo(32, -28); dc.stroke(); dc.beginPath(); dc.arc(0, 0, 6, 0, 7); dc.fill();
  dial.tex.needsUpdate = true;
  const face = M.printed(dial, 0.25);
  root.add(G.box(1.84, 0.25, 0.01, M.plastic(0x2c2f33, 0.6), [0, 0.49, 0.302], 0));
  [-0.62, 0.62].forEach((x, i) => {
    const bezel = G.lathe([[0.155, 0], [0.155, 0.012], [0.146, 0.02], [0.132, 0.02], [0.126, 0.008]], black, 24); bezel.rotation.x = T; bezel.position.set(x, 0.49, 0.306);
    const hand = hush(new THREE.Mesh(new THREE.CircleGeometry(0.128, 24), face)); hand.position.set(x, 0.49, 0.315); hand.rotation.z = i * 2.2;
    root.add(bezel, hand, hush(screws([[x - 0.125, 0.595, 0.307], [x + 0.125, 0.595, 0.307], [x - 0.125, 0.385, 0.307], [x + 0.125, 0.385, 0.307]], 0.011)));
  });
  // the combiner: plain glass with a coating that mirrors only the green of the tube
  // it leans towards the pilot at the top, so that light coming up from below is turned back along the line of sight
  const slope = Math.PI / 4;
  const frame = G.group(G.pane(1.0, 1.1, 0.016, undefined, 0x86a892, 0.04));
  for (const sx of [-1, 1]) frame.add(G.box(0.02, 1.14, 0.03, M.steel(1), [sx * 0.51, 0, 0], 0.004));
  // a channel along its lower edge carries the glass
  frame.add(G.box(1.04, 0.02, 0.03, steel, [0, -0.56, 0], 0));
  const hole = opening(new THREE.PlaneGeometry(0.98, 1.08), [0, 0, 0.01]);
  frame.add(hole);
  frame.position.set(0, GY, GZ); frame.rotation.x = slope;
  root.add(frame);
  // two struts each side, pinned to the frame and bolted to the glareshield
  for (const x of [-0.52, 0.52]) {
    root.add(G.rod([x, 0.67, -0.52], [x, GY - 0.39, GZ - 0.39], 0.016, M.steel(1), 10), G.rod([x, 0.67, 0.2], [x, GY - 0.2, GZ - 0.2], 0.012, M.steel(1), 10));
    root.add(hush(stub(0.024, 0.036, dark, [x, GY - 0.39, GZ - 0.39], 10).rotateZ(T)), hush(stub(0.02, 0.032, dark, [x, GY - 0.2, GZ - 0.2], 10).rotateZ(T)), hush(G.box(0.06, 0.016, 0.1, steel, [x, 0.697, -0.52], 0)), hush(G.box(0.06, 0.016, 0.1, steel, [x, 0.697, 0.19], 0)));
  }
  // the symbols are focused at infinity: they stay put against the far wall however the head moves, and vanish outside the glass
  // the seat is near enough that the glass holds the whole of the symbols, down to the clock at their foot
  const eyeAt = new THREE.Vector3(0, GY + 0.04, 2.1), centre = new THREE.Vector3(0, GY, GZ), far = 36;
  const dir = centre.clone().sub(eyeAt).normalize();
  const symMat = M.add(s, 0xffffff, 1);
  const sym = G.plane(far * 0.44, far * 0.345, symMat);
  sym.position.copy(centre).addScaledVector(dir, far); sym.lookAt(eyeAt);
  const image = G.group(sym);
  portal([hole], image, { additive: true });
  root.add(image);
  for (const [tx, tz] of [[-0.3, 0.2], [0.3, 0.2], [0, -0.05]]) { const b = beam(0x40ff70, 0.16); b.aim([0, 0.89, -0.05], [tx, GY + tz * 0.7, GZ + tz * 0.7]); root.add(b.line); }
  fuse(root);
  return {
    root, inDark: 'glows', glow: 0x40ff70, view: [7, 4], surface: s.canvas,
    views: { lens: { at: [0.45, 1.45, 0.6], to: [0, 0.88, -0.05], fov: 34, play: 0.1 }, seat: { at: [eyeAt.x, eyeAt.y, eyeAt.z], to: [0, GY, GZ], fov: 30, play: 0.12 } },
    update: ({ t, lights }) => {
      const c = s.ctx, n = now();
      c.fillStyle = '#000'; c.fillRect(0, 0, 512, 400);
      c.strokeStyle = c.fillStyle = '#5dff86'; c.lineWidth = 3; c.shadowColor = '#30ff60'; c.shadowBlur = 8;
      const roll = Math.sin(t * 0.4) * 0.16, pitch = Math.sin(t * 0.27) * 26;
      c.save(); c.translate(256, 210); c.rotate(roll);
      c.beginPath(); c.moveTo(-230, pitch); c.lineTo(-50, pitch); c.moveTo(50, pitch); c.lineTo(230, pitch); c.stroke();
      c.font = '18px "PT Mono", monospace'; c.textAlign = 'center';
      for (const k of [-2, -1, 1, 2]) {
        const y = pitch - k * 52;
        c.setLineDash(k < 0 ? [8, 6] : []);
        for (const side of [-1, 1]) {
          c.beginPath(); c.moveTo(side * 24, y); c.lineTo(side * 74, y);
          c.lineTo(side * 74, y + Math.sign(k) * 9); c.stroke();
          c.fillText(String(k * 5), side * 98, y + 6);
        }
      }
      c.restore();
      c.beginPath(); c.arc(256, 210, 12, 0, 7); c.moveTo(232, 210); c.lineTo(244, 210); c.moveTo(268, 210); c.lineTo(280, 210); c.moveTo(256, 198); c.lineTo(256, 188); c.stroke();
      c.strokeRect(22, 180, 86, 40); c.strokeRect(404, 180, 86, 40);
      c.font = '26px "PT Mono", monospace'; c.textAlign = 'center';
      c.fillText(String(240 + Math.round(Math.sin(t * 0.3) * 6)), 65, 209); c.fillText(String(9500 + Math.round(Math.sin(t * 0.2) * 40)), 447, 209);
      c.fillText(n.hhmmss, 256, 380);
      for (let i = 0; i < 9; i++) { const x = 96 + i * 40; c.beginPath(); c.moveTo(x, 34); c.lineTo(x, i % 2 ? 44 : 52); c.stroke(); }
      c.shadowBlur = 0;
      s.tex.needsUpdate = true;
      symMat.opacity = 1 - 0.35 * lights;
    },
  };
}

/**
 * Glasses that pick an eye: one picture on the screen for both eyes, and three ways for glasses to let each eye
 * see only its own half of it. The screen and the pair in use take turns: by colour (red and cyan filters, as
 * Rollmann described in 1853), by time (shutters that close in turn, as in Hammond's Teleview of 1922) and by
 * polarised light (filters at right angles, as Land showed in 1936). Each act lasts eight seconds.
 */
export function stereoGlasses(): Built {
  const root = G.group();
  const s = screen(512, 320);
  const W = 1.7, H = 1.06, y = 1.02, T = Math.PI / 2;
  const dark = M.dark(), black = M.black(), steel = M.steel(), shell = M.plastic(0x1d1f22, 0.5);
  // the screen in its bezel, with a cover over the electronics behind, a lead and a lamp, as the other screens here have
  root.add(G.rbox(W + 0.12, H + 0.12, 0.06, 0.02, dark, [0, y, -0.04]), G.plane(W, H, M.lit(s, 1.2, 0.25), [0, y, 0]));
  const louvres = vents(0.8, 0.28, 8, [0, y + 0.12, -0.1065]); louvres.userData.noShadow = true;
  root.add(G.rbox(1.24, 0.74, 0.03, 0.012, shell, [0, y, -0.09]), louvres, backScrews([[-0.57, y + 0.32, -0.105], [0.57, y + 0.32, -0.105], [-0.57, y - 0.32, -0.105], [0.57, y - 0.32, -0.105]], 0.014));
  root.add(hush(stub(0.024, 0.02, black, [0.48, y - 0.28, -0.113], 10).rotateX(T)), hush(G.wire([[0.48, y - 0.28, -0.12], [0.5, y - 0.34, -0.15], [0.74, 0.32, -0.1], [0.78, 0.2, -0.085], [0.78, 0.06, -0.085], [0.84, 0.06, -0.24], [0.88, 0.06, -0.3]], 0.011, M.rubber(), false, 5)));
  root.add(pilot(0x40d070, 0.008, [W / 2 + 0.03, y - H / 2 - 0.025, -0.004]).rotateX(T));
  // on top of the bezel, the box that tells the shutter glasses when to switch, its dark red window facing the room
  const sync = M.glow(0xff3040, 0.1);
  root.add(G.rbox(0.16, 0.05, 0.06, 0.01, shell, [0, y + H / 2 + 0.085, -0.03]), G.box(0.1, 0.026, 0.006, sync, [0, y + H / 2 + 0.085, 0.001], 0), G.box(0.05, 0.03, 0.04, dark, [0, y + H / 2 + 0.05, -0.04]));
  // A bank of infrared emitters behind a smoked red window synchronises the shutters.
  sync.transparent = true; sync.opacity = 0.5; sync.depthWrite = false;
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.018, cy = y + H / 2 + 0.085;
    root.add(hush(stub(0.008, 0.003, black, [x, cy, 0.001], 12).rotateX(T)),
      hush(stub(0.0055, 0.002, steel, [x, cy, 0.002], 12).rotateX(T)));
  }
  // the stand: a slab on rubber feet, two uprights bolted to it and to the back of the panel
  const up = y - H / 2 - 0.05;
  root.add(G.rbox(W + 0.2, 0.05, 0.56, 0.02, dark, [0, 0.025, -0.06]));
  for (const sx of [-1, 1]) {
    root.add(G.box(0.06, up - 0.04, 0.06, M.steel(1), [sx * 0.62, 0.05 + (up - 0.04) / 2, -0.08]), G.box(0.16, 0.012, 0.16, steel, [sx * 0.62, 0.056, -0.08], 0));
    root.add(hush(screws([[sx * 0.62 - 0.055, 0.062, -0.025], [sx * 0.62 + 0.055, 0.062, -0.025], [sx * 0.62 - 0.055, 0.062, -0.135], [sx * 0.62 + 0.055, 0.062, -0.135]], 0.011, 'y')));
    for (const sz of [-1, 1]) root.add(hush(stub(0.04, 0.012, M.rubber(), [sx * 0.88, -0.006, -0.06 + sz * 0.2], 10)));
  }

  // a low table in front: a top on an apron, four tapered legs, and a felt mat under each pair
  const top = 0.4, TZ = 0.9, oak = M.wood(0x7a5634), oakUp = M.wood(0x7a5634, 1);
  root.add(G.rbox(1.64, 0.035, 0.5, 0.012, oak, [0, top - 0.0175, TZ]));
  root.add(G.box(1.48, 0.07, 0.02, oak, [0, top - 0.07, TZ + 0.2]), G.box(1.48, 0.07, 0.02, oak, [0, top - 0.07, TZ - 0.2]));
  for (const sx of [-1, 1]) root.add(G.box(0.02, 0.07, 0.38, oak, [sx * 0.74, top - 0.07, TZ]));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) root.add(G.cyl(0.018, top - 0.035, oakUp, [sx * 0.74, (top - 0.035) / 2, TZ + sz * 0.2], 12, 0.026));
  const felt = M.cloth(0x2b3136);
  for (const x of [-0.5, 0, 0.5]) root.add(G.slab(0.42, 0.3, 0.02, 0.004, felt, [x, top + 0.002, TZ]).rotateX(-T));

  /** A rounded rectangle as a path, centred on (cx, cy). */
  const rr = <P extends THREE.Path>(p: P, cx: number, cy: number, w: number, h: number, r: number): P => {
    const x = cx - w / 2, yy = cy - h / 2;
    p.moveTo(x + r, yy); p.lineTo(x + w - r, yy); p.absarc(x + w - r, yy + r, r, -T, 0, false); p.lineTo(x + w, yy + h - r); p.absarc(x + w - r, yy + h - r, r, 0, T, false);
    p.lineTo(x + r, yy + h); p.absarc(x + r, yy + h - r, r, T, Math.PI, false); p.lineTo(x, yy + r); p.absarc(x + r, yy + r, r, Math.PI, 1.5 * Math.PI, false);
    return p;
  };
  // sizes of a real pair, in metres; each pair is shown at one and three quarter times life, so it reads from a seat
  const FW = 0.146, FH = 0.05, LW = 0.052, LH = 0.036, LX = 0.035, LR = 0.012, ARM = 0.135, BIG = 1.75;
  /**
   * One pair standing on its open arms on the table, facing the room: a front with two lens openings and a bridge,
   * hinges at the corners, arms running back with their ends bent down. Returns the two lens meshes.
   */
  const pair = (x: number, frame: THREE.Material, t: number, left: THREE.Material, right: THREE.Material, extra?: (g: THREE.Group) => void): [THREE.Mesh, THREE.Mesh] => {
    const g = G.group();
    // The bridge rises over the nose while the lower rims sit on the felt.
    const front = new THREE.Shape(), r0 = 0.016, cx = FW / 2 - r0, cy = FH / 2 - r0;
    front.moveTo(-cx, -FH / 2); front.lineTo(-0.012, -FH / 2);
    front.bezierCurveTo(-0.006, -0.023, -0.009, -0.006, 0, -0.006);
    front.bezierCurveTo(0.009, -0.006, 0.006, -0.023, 0.012, -FH / 2);
    front.absarc(cx, -cy, r0, -T, 0, false); front.absarc(cx, cy, r0, 0, T, false);
    front.absarc(-cx, cy, r0, T, Math.PI, false); front.absarc(-cx, -cy, r0, Math.PI, 3 * T, false);
    for (const sx of [-1, 1]) front.holes.push(rr(new THREE.Path(), sx * LX, 0.002, LW, LH, LR));
    g.add(G.extruded(front, t, frame, [0, 0, 0], Math.min(0.0012, t * 0.3)));
    const lensGeo = new THREE.ShapeGeometry(rr(new THREE.Shape(), 0, 0, LW + 0.002, LH + 0.002, LR), 8);
    const l = new THREE.Mesh(lensGeo, left), r = new THREE.Mesh(lensGeo, right);
    l.position.set(-LX, 0.002, 0); r.position.set(LX, 0.002, 0);
    g.add(l, r);
    for (const sx of [-1, 1]) {
      const hx = sx * (FW / 2 - 0.003);
      g.add(G.box(0.004, 0.009, ARM, frame, [hx, 0.012, -ARM / 2 - t / 2], 0), G.box(0.004, 0.009, 0.04, frame, [hx, -0.004, -ARM - t / 2 - 0.012], 0).rotateX(-0.9));
      g.add(hush(stub(0.0022, 0.012, M.steel(), [hx, 0.012, -t / 2 - 0.002], 8)));
    }
    extra?.(g);
    // the arms rest on the table and the lower rim of the front just touches it, so the pair leans back a little
    g.rotation.x = -0.08; g.scale.setScalar(BIG);
    g.position.set(x, top + 0.004 + (FH / 2) * BIG, TZ + 0.08);
    root.add(g);
    return [l, r];
  };
  const lens = (color: number, opacity = 0.75) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.25, transparent: true, opacity, roughness: 0.15, side: THREE.DoubleSide });
  // colour: red for the left eye, cyan for the right, in a frame of printed card
  // The glasses face the visitor. The wearer's left eye is on the visitor's right.
  const colour = pair(-0.5, M.paper(0xf1ede2), 0.0016, lens(0x22e2ff), lens(0xff2a2a));
  // time: dark lenses that clear and close in turn, in a heavier plastic frame with a receiver on the bridge and a battery in one arm
  const shutL = lens(0x111316, 0.92), shutR = lens(0x111316, 0.92);
  const shutter = pair(0, M.plastic(0x202326, 0.4), 0.007, shutR, shutL, (g) => {
    g.add(G.rbox(0.03, 0.012, 0.012, 0.004, M.plastic(0x202326, 0.4), [0, FH / 2 + 0.001, -0.002]), G.box(0.016, 0.006, 0.002, M.plastic(0x3a0a0e, 0.1), [0, FH / 2 + 0.002, 0.0045], 0));
    g.add(G.rbox(0.008, 0.016, 0.04, 0.003, M.plastic(0x202326, 0.4), [-(FW / 2 - 0.003), 0.012, -0.03]));
  });
  // polarised: grey lenses whose filters stand at right angles, drawn as fine lines that cross
  const lines = (deg: number) => {
    const p = screen(64, 64), c = p.ctx;
    c.fillStyle = '#7d8286'; c.fillRect(0, 0, 64, 64); c.strokeStyle = 'rgba(30,32,36,.55)'; c.lineWidth = 2;
    c.translate(32, 32); c.rotate((deg * Math.PI) / 180);
    for (let i = -64; i < 64; i += 6) { c.beginPath(); c.moveTo(i, -64); c.lineTo(i, 64); c.stroke(); }
    p.tex.needsUpdate = true;
    p.tex.repeat.set(1 / (LW + 0.002), 1 / (LH + 0.002));
    p.tex.offset.set(0.5, 0.5);
    return new THREE.MeshStandardMaterial({ map: p.tex, transparent: true, opacity: 0.8, roughness: 0.2, side: THREE.DoubleSide });
  };
  const polar = pair(0.5, M.plastic(0x2b2f33, 0.5), 0.004, lines(45), lines(-45));
  const pairs = [colour, shutter, polar];
  fuse(root, [...pairs.flat()]);

  /** A cube in perspective, as one eye sees it: shifted left or right. */
  const cube = (c: CanvasRenderingContext2D, dx: number, stroke: string) => {
    c.strokeStyle = stroke; c.lineWidth = 9; c.lineJoin = 'round';
    const x = 256 + dx, yy = 170, a = 70, d = 34;
    c.strokeRect(x - a, yy - a + d / 2, a * 2, a * 2);
    c.strokeRect(x - a + d, yy - a - d / 2, a * 2, a * 2);
    c.beginPath();
    for (const [px, py] of [[-a, -a + d / 2], [a, -a + d / 2], [-a, a + d / 2], [a, a + d / 2]]) { c.moveTo(x + px, yy + py); c.lineTo(x + px + d, yy + py - d); }
    c.stroke();
  };
  let shown = '';
  return {
    root, views: {
      front: { at: [0, 1.05, 3.2], to: [0, 0.95, 0], fov: 34, play: 0.2 },
      table: { at: [0, 1.05, 2.3], to: [0, 0.42, 0.9], fov: 52, play: 0.15 },
    },
    inDark: 'glows', glow: 0xbfe8ff, view: [12, 6], surface: s.canvas,
    update: (env: Env) => {
      const at = env.t % 24, act = Math.floor(at / 8), flip = Math.floor(env.t * 6) % 2;
      // the pair in use stands out, the others sit back
      pairs.forEach(([l, r], i) => { for (const m of [l, r]) ((m.material as THREE.MeshStandardMaterial).emissiveIntensity = i === act ? 0.6 : 0.05); });
      // the shutters close in turn while their act plays, and stay dark otherwise
      shutL.opacity = act === 1 && flip === 0 ? 0.2 : 0.92;
      shutR.opacity = act === 1 && flip === 1 ? 0.2 : 0.92;
      sync.emissiveIntensity = act === 1 ? 0.9 + 0.5 * flip : 0.08;
      const key = `${act}${act === 1 ? flip : ''}`;
      if (key === shown) return;
      shown = key;
      const c = s.ctx;
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = '#f2f0ea'; c.fillRect(0, 0, 512, 320);
      if (act === 0) {
        // both pictures at once, one in red, one in cyan: through the glasses each eye sees only its own
        c.globalCompositeOperation = 'multiply';
        cube(c, -14, '#ff3b30'); cube(c, 14, '#14d8ff');
      } else if (act === 1) {
        // one picture at a time, many times a second: first the left eye's, then the right eye's
        cube(c, flip === 0 ? -14 : 14, '#24282c');
      } else {
        // both pictures at once in grey, their light polarised at right angles: without glasses they look doubled
        c.globalAlpha = 0.6; cube(c, -14, '#24282c'); cube(c, 14, '#24282c'); c.globalAlpha = 1;
      }
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = '#24282c'; c.font = '22px "PT Mono", monospace'; c.textAlign = 'center';
      c.fillText(['red + cyan', 'left / right', '45° / 135°'][act], 256, 300);
      s.tex.needsUpdate = true;
    },
  };
}
