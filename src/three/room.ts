import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { THREE } from './kit';
import { glassy, skylight, underSky, type Opening as Light } from './skylight';
import { MOON_AT, SUN_AT, type Sky } from '../daylight';
import { shared } from './picture';
import { toward, vista } from './vista';

/**
 * The room a piece is shown in: walls, floor, the stand it sits on and the light that falls on it.
 * A polished concrete floor, white walls, tall windows onto Montserrat, and no light but what
 * comes through them: the sun by day, the moon and the town by night.
 */
export interface Room {
  group: THREE.Group;
  /** Light the room for this sky. `dt` is the seconds since the last picture, for what moves outside. */
  light: (sky: Sky, scene: THREE.Scene, dt?: number) => void;
  /** Whatever in the room carries the hall's colour and number. */
  hall: (colour: string, no?: number) => void;
  /** Make the stand as wide and as high as this. Its top is always where the pieces are set down: a lower one stands on a floor that much nearer. */
  stand: (w: number, h: number, d?: number) => void;
  /** Height the camera looks at, and how far back it stands compared with the original hall. */
  targetY: number;
  reach: number;
  /** Told where the camera is, so that what hangs on a wall can go when the wall is looked through from behind. */
  seenFrom?: (camera: THREE.Camera) => void;
  /** Whatever the room has to draw for itself before each picture: here, what a polished floor mirrors. */
  prepare?: (renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, spare?: boolean) => void;
  /** What shiny things in this room reflect, where the stock studio would be wrong. */
  surroundings?: THREE.Scene;
  /** Where the light a piece gives off in the dark seems to come from, and how much of it this room shows. */
  glow?: { at: [number, number, number]; gain: number };
  /** As high as the camera may go. Past it you would be looking down through the roof. */
  headroom?: number;
  /** Kept when everything the room shows has arrived. Still pictures wait for it, then `settle` skips any fade. */
  ready?: Promise<void>;
  settle?: () => void;
  dispose?: () => void;
}

/** Top of every stand. Pieces are set down here. */
export const TOP = 0.22;
export const FLOOR = -0.95, BACK = -1.5;
/** How high a low plinth is, for a thing as large as a person that is met standing in front of it. */
export const PLINTH = 0.12;

// ---------- surfaces, drawn rather than photographed ----------

type Ctx = CanvasRenderingContext2D;
export const rng = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const sheet = (w: number, h: number): [HTMLCanvasElement, Ctx] => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!]; };
const grey = (v: number, a = 1) => `rgba(${v},${v},${v},${a})`;

/** Random greys at a given coarseness, blown up smooth and laid over what is there: cloud, mottle, grain. */
function mottle(c: Ctx, w: number, h: number, r: () => number, cells: number[], alpha: number, amp = 44, mode: GlobalCompositeOperation = 'overlay', stretch = 1): void {
  for (const n of cells) {
    const cw = Math.max(2, Math.round(n / stretch)), ch = Math.max(2, Math.round((n * h) / w));
    const [s, sc] = sheet(cw, ch), img = sc.createImageData(cw, ch);
    for (let i = 0; i < cw * ch; i++) { const v = 128 + (r() - 0.5) * 2 * amp; img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; }
    sc.putImageData(img, 0, 0);
    c.save(); c.globalAlpha = alpha; c.globalCompositeOperation = mode; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(s, 0, 0, w, h); c.restore();
  }
}

export function tex(canvas: HTMLCanvasElement, colour = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas);
  if (colour) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
  t.anisotropy = 8;
  return t;
}

export interface Skin { map: HTMLCanvasElement; bump: HTMLCanvasElement; rough?: HTMLCanvasElement }

/** Wear the surface with the skin. `across` and `up` are how many metres of wall one copy of the picture covers. */
export function wear(skin: Skin, size: [number, number], covers: [number, number], o: { bump?: number; rough?: number; metal?: number; tint?: number; fromFloor?: boolean } = {}): THREE.MeshStandardMaterial {
  const rep: [number, number] = [size[0] / covers[0], size[1] / covers[1]];
  const fit = (canvas: HTMLCanvasElement, colour: boolean) => { const t = tex(canvas, colour); t.repeat.set(rep[0], rep[1]); t.offset.set(0.5 * (1 - rep[0]), o.fromFloor ? 0 : 0.5 * (1 - rep[1])); return t; };
  return new THREE.MeshStandardMaterial({
    map: fit(skin.map, true), bumpMap: o.bump === 0 ? null : fit(skin.bump, false), bumpScale: o.bump ?? 2.4, roughness: o.rough ?? 0.93, metalness: o.metal ?? 0,
    roughnessMap: skin.rough ? fit(skin.rough, false) : null, color: o.tint ?? 0xffffff,
  });
}

/** Where the number of the hall is cast into the front of a block, and where its name plate is: beside each other on a wide one, one under the other on a narrow one. `y` is above the floor, `k` how large against those of the widest. On a plinth too low for either there is no number, and the plate stands on its edge, and where that comes far towards the visitor not so far out that a phone would cut it off. */
export function lettering(w: number, h: number, d = w): { number: { x: number; y: number; k: number }; plate: { x: number; y: number; z: number; k: number } } {
  const high = 0.94 * (152 / 512), top = h - 0.07;
  if (h < 0.6) { const k = w > 1.9 ? 1 : 0.72; return { number: { x: 0, y: 0, k: 0 }, plate: { x: Math.min(w / 2 - 0.1 - 0.47 * k, d > 2.4 ? 0.8 : Infinity), y: h + 0.01 + (high * k) / 2, z: d / 2 - 0.076, k } }; }
  const beside = w > 1.4, k = w > 1.9 ? 1 : beside ? 0.78 : (w * 0.82) / 0.94;
  return { number: beside ? { x: -w / 4, y: h - 0.03 - 0.51 * (h - 0.03), k: w > 1.9 ? 1 : 0.86 } : w > 0.8 ? { x: 0, y: (top - high * k) * 0.56, k: 0.8 } : { x: -w * 0.32, y: top - high * k - 0.058, k: 0.17 }, plate: { x: beside ? w > 1.9 ? 0.506 : w * 0.236 : 0, y: top - (high * k) / 2, z: w / 2 + 0.0048, k } };
}
/**
 * A box with its edges taken off, `r` wide, and light that runs round them as round a rounded one: a face in one piece, an edge in
 * one strip. That is less than half of what a rounded box is made of, and there are as many blocks as pieces. What no one sees is left out: the
 * underside, and with `lid` the edge round it too. `lay` says where on the picture a point of a face lies, by the axis the face looks along.
 */
function eased(w: number, h: number, d: number, r: number, lid: boolean, lay: (p: number[], axis: number, sign: number) => [number, number]): THREE.BufferGeometry {
  const H = [w / 2, h / 2, d / 2], pos: number[] = [], nor: number[] = [], uv: number[] = [], index: number[] = [];
  type Side = [axis: number, sign: number];
  // the corner of one face, on the side of the box that `signs` says
  const corner = ([a]: Side, signs: number[]) => signs.map((s, i) => s * (i === a ? H[i] : H[i] - (lid && i === 1 && s < 0 ? 0 : r)));
  const put = (points: { of: Side; signs: number[] }[], like: Side) => {
    const P = points.map((q) => corner(q.of, q.signs)), [a, b, c] = P, u = [0, 1, 2].map((i) => b[i] - a[i]), v = [0, 1, 2].map((i) => c[i] - a[i]);
    const out = [0, 1, 2].reduce((t, i) => t + (u[(i + 1) % 3] * v[(i + 2) % 3] - u[(i + 2) % 3] * v[(i + 1) % 3]) * points.reduce((k, q) => k + (q.of[0] === i ? q.of[1] : 0), 0), 0);
    const at = pos.length / 3, turn = out < 0;
    points.forEach((q, n) => { pos.push(...P[n]); nor.push(...[0, 1, 2].map((i) => (i === q.of[0] ? q.of[1] : 0))); uv.push(...lay(P[n], ...like)); });
    for (let n = 2; n < points.length; n++) index.push(at, at + (turn ? n : n - 1), at + (turn ? n - 1 : n));
  };
  const at = (...s: [number, number][]) => { const q = [0, 0, 0]; for (const [i, k] of s) q[i] = k; return q; };
  for (const a of [0, 1, 2]) for (const s of [1, -1]) {
    if (a === 1 && s < 0) continue;
    const b = (a + 1) % 3, c = (a + 2) % 3, f: Side = [a, s];
    put([[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([p, q]) => ({ of: f, signs: at([a, s], [b, p], [c, q]) })), f);
  }
  // the edges: along x, y and z. An edge between two sides takes the picture of the upright one
  for (const c of [0, 1, 2]) for (const p of [1, -1]) for (const q of [1, -1]) {
    const a = (c + 1) % 3, b = (c + 2) % 3, A: Side = [a, p], B: Side = [b, q];
    if (lid && ((a === 1 && p < 0) || (b === 1 && q < 0))) continue;
    const sg = (k: number) => at([a, p], [b, q], [c, k]);
    put([{ of: A, signs: sg(-1) }, { of: A, signs: sg(1) }, { of: B, signs: sg(1) }, { of: B, signs: sg(-1) }], a === 1 ? B : A);
  }
  for (const x of [1, -1]) for (const y of lid ? [1] : [1, -1]) for (const z of [1, -1]) put([[0, x], [1, y], [2, z]].map((of) => ({ of: of as Side, signs: [x, y, z] })), [0, x]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index);
  return g;
}
/** Where a block stands, which way it is turned, and how wide and high it is. */
export interface Stone { x: number; z: number; turn: number; w: number; h: number; d?: number }
/**
 * All the blocks there are, as three shapes: the concrete, the dark gap over it, and the steel plate that floats a finger's width
 * above. The picture of the concrete is laid on at its true size, so that a small block shows a smaller piece of it, and not
 * all of it made small.
 */
export function stones(list: Stone[]): { cast: THREE.BufferGeometry; gap: THREE.BufferGeometry; steel: THREE.BufferGeometry } {
  const WIDE = 2.2, HIGH = TOP - 0.03 - FLOOR, m = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0), lots: [THREE.BufferGeometry[], THREE.BufferGeometry[], THREE.BufferGeometry[]] = [[], [], []];
  const put = (g: THREE.BufferGeometry, s: Stone, y: number, into: THREE.BufferGeometry[]) => into.push(g.applyMatrix4(m.makeRotationAxis(up, s.turn).setPosition(s.x, FLOOR + y, s.z)));
  list.forEach((s, n) => {
    const tall = s.h - 0.03, d = s.d ?? s.w, wide = Math.max(WIDE, s.w);
    // the piece of the picture: the joint in the middle of a wide face, and on a narrow one a place with a hole or two
    const from = s.w > 1.9 ? 0 : s.w > 1.4 ? 0.114 : s.w > 0.8 ? (n % 2) / 2 : 0.27;
    const cast = eased(s.w, tall, d, 0.014, false, ([x, y, z], axis, sign) => [from + ((axis === 0 ? -sign * z : (axis === 2 ? sign : 1) * x) + (axis === 0 ? d : s.w) / 2) / wide, axis === 1 ? 0.5 + z / wide : (y + tall / 2) / HIGH]);
    put(cast, s, tall / 2, lots[0]);
    put(new THREE.BoxGeometry(s.w - 0.2, 0.014, d - 0.2), s, s.h - 0.023, lots[1]);
    put(eased(s.w - 0.1, 0.016, d - 0.1, 0.004, true, () => [0, 0]), s, s.h - 0.008, lots[2]);
    // what holds up the name plate on the edge of a low one. There is none behind: past a thing that one sees through, the back of it would be a black board
    if (s.h < 0.6) { const { plate: q } = lettering(s.w, s.h, d); put(new THREE.BoxGeometry(0.96 * q.k, 0.3 * q.k, 0.008).translate(q.x, 0, q.z - 0.005), s, s.h + 0.15 * q.k, lots[2]); }
  });
  const [cast, gap, steel] = lots.map((l) => mergeGeometries(l, false)!);
  return { cast, gap, steel };
}

/** The darkening where two surfaces meet, which a rendered room otherwise lacks: a soft-edged patch laid on the floor. */
export function contact(w: number, d: number, x: number, z: number, strength: number, edge = 0.3): THREE.Mesh {
  // two shadows in one: a thin dark line where the two touch, which no light gets under, and the wide soft one round it
  const N = 128, [big, bc] = sheet(N, N), im = bc.createImageData(N, N), ex = (edge * w) / 2, ez = (edge * d) / 2;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const px = Math.abs((i + 0.5) / N - 0.5) * w, pz = Math.abs((j + 0.5) / N - 0.5) * d, dx = Math.max(0, px - (w / 2 - ex)), dz = Math.max(0, pz - (d / 2 - ez)), out = Math.hypot(dx / ex, dz / ez), far = Math.hypot(dx, dz);
    const soft = out < 1 ? (1 - out) * (1 - out) * (1 + 0.6 * out) : 0;
    im.data[(j * N + i) * 4 + 3] = Math.round(255 * Math.min(1, 0.42 * soft + 0.58 * Math.exp(-far / 0.035) * (soft ? 1 : 0)));
  }
  bc.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(big);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: Math.min(1, strength * 1.7), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  p.rotation.x = -Math.PI / 2; p.position.set(x, FLOOR + 0.0015, z);
  return p;
}

const solid = (m: THREE.Mesh): THREE.Mesh => { m.castShadow = m.receiveShadow = true; return m; };

// ---------- the house ----------

export const XL = -5.4, XR = 8.2, ZF = 8.5, TALL = 6;     // the east, west and north walls, and the height of the room
export const SILL = 0.34, HEAD = 4.2, REVEAL = 0.16;      // the windows: how high they start and stop, how deep they sit

const kept = new Map<string, Skin>();
/** A surface is drawn once, however many stages show the room. */
export const once = (key: string, make: () => Skin): Skin => { let k = kept.get(key); if (!k) { k = make(); kept.set(key, k); } return k; };

/** A concrete floor ground and sealed until it shines: fine cloud, the ghost of the trowel, stone showing as specks. */
export function polished(w: number, seed: number): Skin {
  const r = rng(seed), h = w / 2;
  const [map, c] = sheet(w, w), [bump, b] = sheet(8, 8), [rough, q] = sheet(h, h);
  c.fillStyle = 'rgb(134,137,131)'; c.fillRect(0, 0, w, w);
  b.fillStyle = grey(128); b.fillRect(0, 0, 8, 8);
  mottle(c, w, w, r, [3, 6], 0.5, 9); mottle(c, w, w, r, [13, 29, 64], 0.5, 11); mottle(c, w, w, r, [150, 400, w / 2], 0.5, 12);
  for (let i = 0; i < 70; i++) { c.strokeStyle = r() > 0.5 ? `rgba(255,255,255,${0.012 + r() * 0.02})` : `rgba(0,0,0,${0.012 + r() * 0.024})`; c.lineWidth = (0.03 + r() * 0.14) * w; c.beginPath(); c.arc(r() * w, r() * w, (0.1 + r() * 0.3) * w, r() * 6, r() * 6 + 0.8 + r() * 1.4); c.stroke(); }
  for (let i = 0; i < (w * w) / 240; i++) { const v = r(); c.fillStyle = v > 0.62 ? `rgba(236,236,228,${0.18 + r() * 0.3})` : v > 0.2 ? `rgba(62,66,66,${0.16 + r() * 0.3})` : `rgba(150,132,110,${0.2 + r() * 0.25})`; const d = 0.6 + r() * r() * 1.9; c.fillRect(r() * w, r() * w, d, d * (0.6 + r() * 0.8)); }
  for (let i = 0; i < 2; i++) { let x = r() * w, y = r() * w; c.strokeStyle = 'rgba(40,42,42,.22)'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(x, y); for (let n = 0; n < 50; n++) { x += (r() - 0.35) * 22; y += (r() - 0.5) * 20; c.lineTo(x, y); } c.stroke(); }
  // two long cuts of the saw, which run through the whole building: they lie on the edges of the picture, and it is laid
  // mirrored, so that two halves meet. The slab is ground a little hollow beside them
  const cut = Math.max(0.6, (0.003 * w) / 6.5), worn = (0.05 * w) / 6.5;
  for (const [x1, y1] of [[1, 0], [0, 1]]) { const g = c.createLinearGradient(0, 0, x1 * worn, y1 * worn); g.addColorStop(0, 'rgba(40,43,43,.2)'); g.addColorStop(1, 'rgba(40,43,43,0)'); c.fillStyle = g; c.fillRect(0, 0, x1 ? worn : w, y1 ? worn : w); c.fillStyle = 'rgba(26,28,28,.85)'; c.fillRect(0, 0, x1 ? cut : w, y1 ? cut : w); c.fillStyle = 'rgba(236,238,232,.16)'; c.fillRect(x1 * cut, y1 * cut, x1 ? cut : w, y1 ? cut : w); }
  // scuffs of crates and trolleys
  for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * w, a = r() * 6.3, l = (0.01 + r() * r() * 0.07) * w; c.strokeStyle = r() > 0.35 ? `rgba(38,40,40,${0.05 + r() * 0.09})` : `rgba(240,240,232,${0.05 + r() * 0.07})`; c.lineWidth = 0.6 + r() * 1.6; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (r() - 0.5) * l * 0.2, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
  // how well each part took the polish: dark is glassy
  q.fillStyle = grey(66); q.fillRect(0, 0, h, h);
  mottle(q, h, h, r, [4, 9, 21], 0.6, 30); mottle(q, h, h, r, [60, 200], 0.4, 14);
  q.fillStyle = grey(210); q.fillRect(0, 0, Math.max(1, cut / 2), h); q.fillRect(0, 0, h, Math.max(1, cut / 2));
  for (let i = 0; i < 16; i++) { q.strokeStyle = grey(140, 0.05 + r() * 0.08); q.lineWidth = 2 + r() * 12; const x = r() * h, y = r() * h; q.beginPath(); q.moveTo(x, y); q.lineTo(x + (r() - 0.5) * h * 0.3, y + (r() - 0.5) * h * 0.3); q.stroke(); }
  return { map, bump, rough };
}

/** One face of a block cast in a smooth shutter: the joint between two panels, cone holes where the ties went, and little else. */
export function fairFaced(seed: number, wide: number, tall: number): Skin {
  const r = rng(seed), w = 1024, h = Math.round((1024 * tall) / wide), ppm = w / wide;
  const [map, c] = sheet(w, h), [bump, b] = sheet(w, h);
  c.fillStyle = 'rgb(176,178,174)'; c.fillRect(0, 0, w, h);
  b.fillStyle = grey(128); b.fillRect(0, 0, w, h);
  mottle(c, w, h, r, [2, 5], 0.5, 9); mottle(c, w, h, r, [14, 40, 110], 0.5, 10); mottle(c, w, h, r, [300, 800], 0.45, 11);
  mottle(b, w, h, r, [60, 240, 700], 0.5, 34);
  // two lifts: the second pour sat a shade lighter on the first
  const lift = h * (0.52 + r() * 0.06);
  c.fillStyle = 'rgba(255,255,255,.045)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); for (let x = w; x >= 0; x -= 16) c.lineTo(x, lift + Math.sin(x * 0.013 + seed) * 5 + (r() - 0.5) * 5); c.closePath(); c.fill();
  // no two panels take the same tone, and the step falls on the joint
  c.fillStyle = 'rgba(58,62,62,.075)'; c.fillRect(w / 2, 0, w / 2, h);
  // rain and mops: a darker foot, and a pale worn line along the edges
  const foot = c.createLinearGradient(0, h, 0, h - 0.13 * ppm); foot.addColorStop(0, 'rgba(48,50,48,.3)'); foot.addColorStop(0.35, 'rgba(48,50,48,.1)'); foot.addColorStop(1, 'rgba(48,50,48,0)'); c.fillStyle = foot; c.fillRect(0, h - 0.13 * ppm, w, 0.13 * ppm);
  for (const x of [0, w]) { const g = c.createLinearGradient(x, 0, x ? x - 0.035 * ppm : 0.035 * ppm, 0); g.addColorStop(0, 'rgba(236,238,232,.3)'); g.addColorStop(0.4, 'rgba(236,238,232,.07)'); g.addColorStop(1, 'rgba(236,238,232,0)'); c.fillStyle = g; c.fillRect(x ? x - 0.035 * ppm : 0, 0, 0.035 * ppm, h); }
  for (let i = 0; i < 18; i++) { const x = r() * w, y = r() * h * 0.5, l = (0.15 + r() * 0.4) * h, g = c.createLinearGradient(0, y, 0, y + l); g.addColorStop(0, `rgba(52,56,56,${0.03 + r() * 0.05})`); g.addColorStop(1, 'rgba(52,56,56,0)'); c.fillStyle = g; for (let k = 1, wide = 6 + r() * 18; k < 5; k++) { c.globalAlpha = 0.4; c.fillRect(x - (wide * k) / 8, y, (wide * k) / 4, l); } c.globalAlpha = 1; }
  // the seam between panels, with the fines that bled out of it
  for (const x of [w / 2]) {
    c.fillStyle = 'rgba(30,32,32,.2)'; c.fillRect(x - 0.7, 0, 1.4, h); c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(x + 0.8, 0, 1.2, h);
    b.fillStyle = grey(70, 0.8); b.fillRect(x - 1, 0, 2, h);
    for (let i = 0; i < 26; i++) { const y = r() * h, l = 6 + r() * 40; c.fillStyle = `rgba(60,62,62,${0.03 + r() * 0.05})`; c.fillRect(x - 2 - r() * 3, y, 3 + r() * 5, l); }
  }
  // cone holes, plugged a little short of the face
  const hr = 0.0125 * ppm;
  for (const fy of [0.26, 0.76]) for (const fx of [0.125, 0.375, 0.625, 0.875]) {
    const x = fx * w, y = fy * h;
    const g = c.createRadialGradient(x - hr * 0.25, y - hr * 0.3, hr * 0.1, x, y, hr);
    g.addColorStop(0, 'rgba(52,54,54,.95)'); g.addColorStop(0.7, 'rgba(84,86,84,.95)'); g.addColorStop(1, 'rgba(120,122,120,.9)');
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.arc(x, y, hr * 1.22, 0, 7); c.fill();
    c.fillStyle = g; c.beginPath(); c.arc(x, y, hr, 0, 7); c.fill();
    b.fillStyle = grey(12); b.beginPath(); b.arc(x, y, hr, 0, 7); b.fill();
    const drip = c.createLinearGradient(0, y, 0, y + hr * 9); drip.addColorStop(0, 'rgba(50,54,54,.06)'); drip.addColorStop(1, 'rgba(50,54,54,0)'); c.fillStyle = drip; c.fillRect(x - hr * 0.9, y, hr * 1.8, hr * 9);
  }
  // blowholes: air that never found its way up the shutter, thicker under the top of each lift
  for (let i = 0; i < 260; i++) {
    const top = r() > 0.5 ? 0 : lift, x = r() * w, y = top + Math.pow(r(), 2.2) * (top ? h - lift : lift), pr = 0.5 + r() * r() * 2.4;
    c.fillStyle = `rgba(56,58,58,${0.3 + r() * 0.45})`; c.beginPath(); c.ellipse(x, y, pr * (1 + r() * 0.6), pr, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x - pr, y + pr * 0.7, pr * 2, 0.8);
    b.fillStyle = grey(24, 0.9); b.beginPath(); b.arc(x, y, pr, 0, 7); b.fill();
  }
  return { map, bump };
}

/**
 * Lets a floor mirror the room. The scene is drawn once more from below the floor, into a small
 * picture, and the floor's own shading lays that picture over itself: sharper and stronger the
 * flatter you look across it and the better that part of the slab took its polish.
 */
export function mirror(floor: THREE.Mesh, hide: THREE.Object3D[]): { prepare: NonNullable<Room['prepare']>; show: (on: boolean) => void; dispose: () => void } {
  const mat = floor.material as THREE.MeshStandardMaterial;
  let target: THREE.WebGLRenderTarget | undefined;
  const eye = new THREE.PerspectiveCamera(); eye.userData.mirror = true;
  const toPicture = new THREE.Matrix4();
  const u = { tMirror: { value: null as THREE.Texture | null }, uMirror: { value: toPicture }, uTexel: { value: 1 / 512 }, uMirrorOn: { value: 1 } };
  mat.envMapIntensity = 0;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform mat4 uMirror;\nvarying vec4 vMirror;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvMirror = uMirror * modelMatrix * vec4(transformed, 1.0);');
    sh.fragmentShader = sh.fragmentShader
      // what the floor reflects is in the mirror: the stock surroundings would only be laid under it
      .replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps.replace('getIBLRadiance( geometryViewDir, geometryNormal, material.roughness )', 'envMapIntensity * vec3( 0.47 )'))
      .replace('#include <common>', '#include <common>\nuniform sampler2D tMirror;\nuniform float uTexel;\nuniform float uMirrorOn;\nvarying vec4 vMirror;')
      .replace('#include <opaque_fragment>', /* glsl */ `
        vec2 mUv = vMirror.xy / vMirror.w;
        float mGraze = 1.0 - saturate(dot(normalize(vViewPosition), normal));
        float mFresnel = 0.06 + 0.94 * pow(mGraze, 5.0);
        float mLod = 0.3 + 4.4 * roughnessFactor;
        vec2 mStep = vec2(uTexel) * exp2(mLod);
        // a polished slab smears what it mirrors towards you more than across
        vec3 mSeen = sRGBTransferEOTF(textureLod(tMirror, mUv, mLod)).rgb * 0.34
          + (sRGBTransferEOTF(textureLod(tMirror, mUv + vec2(0.0, mStep.y * 1.5), mLod + 0.5)).rgb + sRGBTransferEOTF(textureLod(tMirror, mUv - vec2(0.0, mStep.y * 1.5), mLod + 0.5)).rgb) * 0.21
          + (sRGBTransferEOTF(textureLod(tMirror, mUv + vec2(mStep.x * 0.8, 0.0), mLod + 0.2)).rgb + sRGBTransferEOTF(textureLod(tMirror, mUv - vec2(mStep.x * 0.8, 0.0), mLod + 0.2)).rgb) * 0.12;
        float mShine = uMirrorOn * mFresnel * (1.0 - 0.5 * roughnessFactor);
        outgoingLight = outgoingLight * (1.0 - mShine * 0.7) + min(mSeen, vec3(6.0)) * mShine;
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'mirror';
  const size = new THREE.Vector2(), at = new THREE.Vector3(), to = new THREE.Vector3(), turn = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);
  let primed = false, skipped = false;
  const seen = new THREE.Matrix4(), corner = new THREE.Vector4(), next = new THREE.Vector4();
  floor.geometry.computeBoundingBox();
  const { min: lo, max: hi } = floor.geometry.boundingBox!, quad = [[lo.x, lo.y], [hi.x, lo.y], [hi.x, hi.y], [lo.x, hi.y]];
  return {
    // where nothing redraws the mirror, as in a headset, the floor is plain polished concrete
    show: (on) => { u.uMirrorOn.value = on ? 1 : 0; },
    prepare: (renderer, scene, camera, spare = false) => {
      const y = floor.position.y;
      camera.updateMatrixWorld();
      at.setFromMatrixPosition(camera.matrixWorld);
      if (at.y <= y + 0.01) return;
      // from where it was looked at last, what the floor shows moves so little, and so blurred, that every other picture will do
      if (spare && !skipped && primed && seen.equals(camera.matrixWorld)) { skipped = true; return; }
      skipped = false; seen.copy(camera.matrixWorld);
      renderer.getDrawingBufferSize(size);
      const want = Math.min(1024, Math.max(256, 2 ** Math.round(Math.log2(Math.max(size.x, size.y) * 0.62))));
      if (!target || target.width !== want) {
        target?.dispose();
        // the same kind of picture as the screen's, down to the samples at each point: a graphics card builds what it draws a
        // surface with once for each kind, so a mirror of another kind has all of it built twice. What is kept here has been
        // through the tone and the colours of the screen, and so has nothing above white to lose
        target = new THREE.WebGLRenderTarget(want, want, { internalFormat: 'RGBA8', colorSpace: THREE.SRGBColorSpace, samples: renderer.getContext().getContextAttributes()?.antialias ? 4 : 0, stencilBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
        u.tMirror.value = target.texture; u.uTexel.value = 1 / want;
        // drawn exactly as the screen is, tone and all, so that the mirror reuses the code already compiled for the room instead of a second copy of it
        (target as unknown as { isXRRenderTarget: boolean }).isXRRenderTarget = true;
      }
      // the same eye, as far below the floor as it is above, looking at the same things upside down
      turn.extractRotation(camera.matrixWorld);
      to.set(0, 0, -1).applyMatrix4(turn).add(at);
      eye.position.set(at.x, 2 * y - at.y, at.z);
      eye.up.set(0, 1, 0).applyMatrix4(turn).reflect(UP);
      eye.lookAt(to.x, 2 * y - to.y, to.z);
      eye.near = camera.near; eye.far = camera.far;
      eye.updateMatrixWorld();
      eye.projectionMatrix.copy(camera.projectionMatrix); eye.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
      toPicture.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
      // only the part of the picture that the floor will look up is drawn: the outline of the slab as this eye sees it, and a margin for the blur
      let x0 = 1, x1 = 0, y0 = 1, y1 = 0; turn.multiplyMatrices(toPicture, floor.matrixWorld);
      const take = (p: THREE.Vector4) => { const x = p.x / p.w, v = p.y / p.w; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, v); y1 = Math.max(y1, v); };
      quad.forEach(([a, b], i) => {
        const [c, d] = quad[(i + 1) % 4], NEAR = 0.05;
        corner.set(a, b, 0, 1).applyMatrix4(turn); next.set(c, d, 0, 1).applyMatrix4(turn);
        if (corner.w > NEAR) take(corner);
        if (corner.w > NEAR !== next.w > NEAR) take(corner.lerp(next, (NEAR - corner.w) / (next.w - corner.w)));
      });
      const px = (v: number, by: number) => Math.min(want, Math.max(0, Math.round((v + by) * want)));
      const left = px(x0, -0.06), low = px(y0, -0.06), wide = px(x1, 0.06) - left, high = px(y1, 0.06) - low;
      if (wide <= 0 || high <= 0) return;
      target.scissorTest = true; target.scissor.set(left, low, wide, high);
      const was = hide.map((o) => o.visible), before = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate;
      hide.forEach((o) => { o.visible = false; });
      // the shadows are already worked out for this moment: no need to do them twice
      if (primed) renderer.shadowMap.autoUpdate = false;
      renderer.setRenderTarget(target);
      renderer.render(scene, eye);
      renderer.setRenderTarget(before);
      renderer.shadowMap.autoUpdate = auto; primed = true;
      hide.forEach((o, i) => { o.visible = was[i]; });
    },
    dispose: () => { target?.dispose(); },
  };
}

export interface Opening { from: number; to: number; panes: number }
/** Where the cross bars of a window are, as shares of its height. */
const BARS = [0.36, 0.72];
/** A straight bar without the faces that nobody sees: the one towards the window, and the two short ends. */
export function trough(w: number, h: number, d: number): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d), i = g.index!.array, long = w >= h ? [2, 3, 4] : [0, 1, 4];
  g.setIndex(long.flatMap((f) => Array.from(i.slice(f * 6, f * 6 + 6)))); g.clearGroups();
  return g;
}

/**
 * A wall seen from inside, standing in the plane z = 0 and facing +z, with tall windows let into it.
 * `face` is the plaster. `fit` is everything that only makes sense from indoors (reveals, frames, glass)
 * and is put away when the wall is looked through from behind.
 */
export function glazed(from: number, to: number, openings: Opening[], plaster: THREE.Material, frame: THREE.Material, pane: THREE.Material): { wall: THREE.Group; fit: THREE.Group } {
  const wall = new THREE.Group(), fit = new THREE.Group();
  const y0 = FLOOR - 0.2, y1 = FLOOR + TALL, sill = FLOOR + SILL, head = FLOOR + HEAD;
  const rect = (a: number, b: number, lo: number, hi: number, mat = plaster) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(b - a, hi - lo), mat); m.position.set((a + b) / 2, (lo + hi) / 2, 0); m.castShadow = m.receiveShadow = true; wall.add(m); return m; };
  let x = from;
  for (const o of [...openings].sort((p, q) => p.from - q.from)) {
    if (o.from > x) rect(x, o.from, y0, y1);
    rect(o.from, o.to, y0, sill); rect(o.from, o.to, head, y1);
    x = o.to;
    const w = o.to - o.from, h = head - sill, mid = (o.from + o.to) / 2, ym = (sill + head) / 2;
    // the thickness of the wall, plastered round into the opening
    const side = (px: number, ry: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(REVEAL, h), plaster); m.position.set(px, ym, -REVEAL / 2); m.rotation.y = ry; m.receiveShadow = m.castShadow = true; fit.add(m); };
    side(o.from, Math.PI / 2); side(o.to, -Math.PI / 2);
    const ledge = (py: number, rx: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, REVEAL), plaster); m.position.set(mid, py, -REVEAL / 2); m.rotation.x = rx; m.receiveShadow = m.castShadow = true; fit.add(m); };
    ledge(sill, -Math.PI / 2); ledge(head, Math.PI / 2);
    // slim dark frames, one mullion between every two panes, and cross bars as steel windows have them: the panes above are
    // the ones that open. Of a bar only the front and the sides are ever seen
    const bar = (bw: number, bh: number, px: number, py: number, deep = 0.07) => {
      const m = new THREE.Mesh(trough(bw, bh, deep), frame); m.position.set(px, py, -REVEAL + 0.02 - 0.035 + deep / 2); m.castShadow = m.receiveShadow = true; fit.add(m);
    };
    bar(w, 0.05, mid, sill + 0.025); bar(w, 0.05, mid, head - 0.025);
    for (let i = 0; i <= o.panes; i++) bar(i === 0 || i === o.panes ? 0.05 : 0.044, h, o.from + (w * i) / o.panes + (i === 0 ? 0.025 : i === o.panes ? -0.025 : 0), ym);
    for (const y of BARS) bar(w, 0.034, mid, sill + h * y, 0.05);
    // a board on the sill, that stands a little out from the wall
    const board = new THREE.Mesh(trough(w + 0.06, 0.03, 0.05), plaster); board.position.set(mid, sill - 0.015, 0.025); board.castShadow = board.receiveShadow = true; fit.add(board);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, h), pane); glass.position.set(mid, ym, -REVEAL - 0.005); glass.renderOrder = -5; fit.add(glass);
  }
  if (x < to) rect(x, to, y0, y1);
  wall.add(fit);
  return { wall, fit };
}

/** A flush double socket, the earthed round kind used from Catalonia to Sweden. */
function socket(plastic: THREE.Material): THREE.Group {
  const g = new THREE.Group(), dark = new THREE.MeshStandardMaterial({ color: 0x8e9090, roughness: 0.6 });
  for (const dx of [-0.043, 0.043]) {
    const plate = new THREE.Mesh(new RoundedBoxGeometry(0.084, 0.084, 0.012, 2, 0.005), plastic); plate.position.set(dx, 0, 0.006); plate.castShadow = plate.receiveShadow = true;
    const well = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.002, 28), new THREE.MeshStandardMaterial({ color: 0xdedfdc, roughness: 0.5 })); well.rotation.x = Math.PI / 2; well.position.set(dx, 0, 0.0125);
    g.add(plate, well);
    for (const px of [-0.0095, 0.0095]) { const pin = new THREE.Mesh(new THREE.CircleGeometry(0.0026, 10), dark); pin.position.set(dx + px, 0, 0.0138); g.add(pin); }
  }
  return g;
}

/** A soft shadow along the line where two surfaces meet. Dark at one edge of the strip, gone at the other. */
export function crease(len: number, wide: number, strength: number, /** The shadow gap along the edge, as a share of the width: walls end a finger above the floor. */ gap = 0): THREE.Mesh {
  const [cv, c] = sheet(4, 64), g = c.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, 'rgba(22,24,28,1)'); g.addColorStop(0.12, 'rgba(22,24,28,.66)'); g.addColorStop(0.35, 'rgba(22,24,28,.3)'); g.addColorStop(0.65, 'rgba(22,24,28,.09)'); g.addColorStop(1, 'rgba(22,24,28,0)');
  c.fillStyle = g; if (gap) c.globalAlpha = strength; c.fillRect(0, 0, 4, 64);
  if (gap) { c.globalAlpha = 0.86; c.fillStyle = 'rgb(16,17,19)'; c.fillRect(0, 0, 4, 64 * gap); }
  return new THREE.Mesh(new THREE.PlaneGeometry(len, wide), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, opacity: gap ? 1 : strength, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
}

/**
 * A sealed concrete floor that mirrors the room, smooth white walls, tall windows with dark slim
 * frames. South, behind the stand, they look across a town to Montserrat. East they let in a low
 * sun that crosses the floor and climbs the wall, and at night the moon does the same.
 */
function house(): Room {
  const g = new THREE.Group();
  // plaster and ceiling have no shine to speak of, and between them they are most of the picture: the plainer material will do
  const plaster = new THREE.MeshLambertMaterial({ color: 0xf1f1ef });
  const frame = new THREE.MeshStandardMaterial({ color: 0x1d2023, roughness: 0.45, metalness: 0.4 });
  // from the glass behind the stand you see the east windows, and in the east glass the ones behind the stand
  const pane = glassy(new THREE.Box3(new THREE.Vector3(XL, FLOOR, BACK), new THREE.Vector3(XR, FLOOR + TALL, ZF)), { x: [-0.15, 4.05], z: [2.35, 6.55] });
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f1, roughness: 0.38 });

  // walls: south behind the stand, east for the sun, the other two blind
  const south = glazed(XL - 0.2, XR + 0.2, [{ from: XL + 0.42, to: -1.95, panes: 3 }, { from: 2.35, to: 6.55, panes: 4 }], plaster, frame, pane);
  south.wall.position.z = BACK;
  const east = glazed(-(ZF + 0.2), -(BACK - 0.2), [{ from: -4.05, to: 0.15, panes: 4 }], plaster, frame, pane);
  east.wall.position.x = XL; east.wall.rotation.y = Math.PI / 2;
  const west = glazed(BACK - 0.2, ZF + 0.2, [], plaster, frame, pane);
  west.wall.position.x = XR; west.wall.rotation.y = -Math.PI / 2;
  const north = glazed(-(XR + 0.2), -(XL - 0.2), [], plaster, frame, pane);
  north.wall.position.z = ZF; north.wall.rotation.y = Math.PI;
  const walls = [south, east, west, north];
  // how much of the sky each part of the room sees through those windows
  const wm = FLOOR + (SILL + HEAD) / 2, tall = (HEAD - SILL) / 2, inward = new THREE.Vector3(0, 0, 1), westward = new THREE.Vector3(1, 0, 0);
  const opens: Light[] = [[XL + 0.42, -1.95], [2.35, 6.55]].map(([a, b]) => ({ at: new THREE.Vector3((a + b) / 2, wm, BACK), half: new THREE.Vector3((b - a) / 2, 0, 0), tall, faces: inward }));
  opens.push({ at: new THREE.Vector3(XL, wm, 1.95), half: new THREE.Vector3(0, 0, 2.1), tall, faces: westward });
  const seen = skylight(new THREE.Box3(new THREE.Vector3(XL, FLOOR, BACK), new THREE.Vector3(XR, FLOOR + TALL, ZF)), [22, 11, 18], opens);
  underSky(plaster, seen); underSky(white, seen);
  const lid = new THREE.Mesh(new THREE.PlaneGeometry(XR - XL + 1.4, ZF - BACK + 1.4), underSky(new THREE.MeshLambertMaterial({ color: 0xf3f2ee }), seen));
  lid.rotation.x = Math.PI / 2; lid.position.set((XL + XR) / 2, FLOOR + TALL, (BACK + ZF) / 2); lid.castShadow = lid.receiveShadow = true;
  g.add(...walls.map((w) => w.wall), lid);

  // sockets where a builder would put them, and the soft shadow in every corner
  const s1 = socket(white); s1.position.set(1.42, FLOOR + 0.2, 0.001); south.fit.add(s1);
  const s2 = socket(white); s2.position.set(-3.5, FLOOR + 0.17, 0.001); south.fit.add(s2);
  const s3 = socket(white); s3.position.set(4.3, FLOOR + 0.17, 0.001); south.fit.add(s3);
  for (const [w, len] of [[south, XR - XL], [east, ZF - BACK], [west, ZF - BACK], [north, XR - XL]] as const) {
    const mid = w === south ? (XL + XR) / 2 : w === north ? -(XL + XR) / 2 : w === east ? -(BACK + ZF) / 2 : (BACK + ZF) / 2;
    const top = crease(len, 0.7, 0.2); top.position.set(mid, FLOOR + TALL - 0.35, 0.003); w.fit.add(top);
    const foot = crease(len, 0.3, 0.3, 0.07); foot.rotation.z = Math.PI; foot.position.set(mid, FLOOR + 0.15, 0.003); w.fit.add(foot);
    for (const end of [-1, 1]) { const up = crease(TALL, 0.6, 0.16); up.rotation.z = (-end * Math.PI) / 2; up.position.set(mid + end * (len / 2 - 0.3), FLOOR + TALL / 2, 0.003); w.fit.add(up); }
  }

  // the floor
  const ground = once('polished', () => polished(matchMedia('(pointer: coarse)').matches ? 1024 : 2048, 13));
  const fw = XR - XL + 0.3, fd = ZF - BACK + 0.3;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(fw, fd), wear(ground, [fw, fd], [6.5, 6.5], { bump: 0, rough: 1 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set((XL + XR) / 2, FLOOR, (BACK + ZF) / 2); floor.receiveShadow = true;
  g.add(floor, contact(XR - XL, 1.6, (XL + XR) / 2, BACK + 0.8, 0.2, 0.5));
  const mirrored = mirror(floor, [floor]);
  underSky(floor.material as THREE.MeshStandardMaterial, seen);
  // step back through a wall and the floor carries on under you as a terrace, so that its edge is never found.
  // From indoors the terraces are put away: they would lie across the view from the windows.
  const OUT = 16;
  const terraces = walls.map((w, i) => {
    const along = i === 1 || i === 2 ? ZF - BACK : XR - XL, slabs = new THREE.MeshStandardMaterial({ map: shared((floor.material as THREE.MeshStandardMaterial).map!), roughness: 0.5 });
    // the floor's own picture, laid at another length
    slabs.map!.offset.set(0, 0);
    slabs.map!.repeat.set((along + OUT * 2) / 6.5, OUT / 6.5);
    const t = new THREE.Mesh(new THREE.PlaneGeometry(along + OUT * 2, OUT), slabs);
    t.rotation.x = -Math.PI / 2; t.position.set(i === 0 ? (XL + XR) / 2 : i === 3 ? -(XL + XR) / 2 : i === 1 ? -(BACK + ZF) / 2 : (BACK + ZF) / 2, FLOOR - 0.002 - i * 0.001, -OUT / 2); t.receiveShadow = true; t.visible = false;
    w.wall.add(t);
    return t;
  });

  // the stand: one cast block, a steel plate floating a finger's width above it
  const cast = once('fair', () => fairFaced(21, 2.2, TOP - 0.03 - FLOOR));
  const first = stones([{ x: 0, z: 0, turn: 0, w: 2.2, h: TOP - FLOOR }]);
  const block = solid(new THREE.Mesh(first.cast, underSky(wear(cast, [1, 1], [1, 1], { bump: 0.9, rough: 0.82 }), seen)));
  const spacer = new THREE.Mesh(first.gap, new THREE.MeshStandardMaterial({ color: 0x060606, roughness: 1 }));
  const plate = solid(new THREE.Mesh(first.steel, new THREE.MeshStandardMaterial({ color: 0x2a2e32, roughness: 0.4, metalness: 0.55 })));
  // the hall number, cast into the block: a form liner fixed to the shutter before the pour
  const [nc, nx] = sheet(256, 320), cut = new THREE.CanvasTexture(nc); cut.colorSpace = THREE.SRGBColorSpace;
  const cutMat = new THREE.MeshStandardMaterial({ map: cut, transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  underSky(cutMat, seen);
  const numbers: THREE.Mesh[] = [];
  for (const [x, z, ry] of [[-0.55, 1.1004, 0], [0.55, -1.1004, Math.PI]] as const) {
    const n = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.45), cutMat); n.position.set(x, TOP - 0.03 - 0.51 * (TOP - 0.03 - FLOOR), z); n.rotation.y = ry; n.receiveShadow = true; numbers.push(n);
  }
  const under = contact(3.2, 3.2, 0, 0, 0.42);
  g.add(block, spacer, plate, under, ...numbers);

  // outside
  const out = vista();
  g.add(out.group);

  // light: the sun, low in the east-north-east, through the east windows. Nothing else but the sky.
  const sun = new THREE.DirectionalLight(0xffffff, 0);
  const middle = new THREE.Vector3(1.4, 0.5, 3.4); sun.target.position.copy(middle);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 2.2; sun.shadow.blurSamples = 12;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.035;
  const sc = sun.shadow.camera; sc.left = -10.2; sc.right = 10.2; sc.top = 8.6; sc.bottom = -6.2; sc.near = 8; sc.far = 72;
  const sky = new THREE.HemisphereLight(0xffffff, 0xffffff, 0);
  const fill = new THREE.DirectionalLight(0xeef2f8, 0); fill.position.set(4, 3, 8);                          // what the north of the room returns
  g.add(sun, sun.target, sky, fill);

  // what polished things on the stand see around them: bright openings south and east, pale walls, a grey floor
  const around = new THREE.Scene();
  const flat = (c: number, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide });
  const shellBox = new THREE.Mesh(new THREE.BoxGeometry(XR - XL, TALL, ZF - BACK), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xc9c8c3).multiplyScalar(0.62), side: THREE.BackSide }));
  shellBox.position.set((XL + XR) / 2, FLOOR + TALL / 2, (BACK + ZF) / 2);
  const underfoot = new THREE.Mesh(new THREE.PlaneGeometry(XR - XL, ZF - BACK), flat(0x8e918c, 0.4)); underfoot.rotation.x = -Math.PI / 2; underfoot.position.set((XL + XR) / 2, FLOOR + 0.01, (BACK + ZF) / 2);
  around.add(shellBox, underfoot);
  const bright = (w: number, h: number, x: number, y: number, z: number, ry: number, k: number, c = 0xe6edf2) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), flat(c, k)); m.position.set(x, y, z); m.rotation.y = ry; around.add(m); };
  const wy = FLOOR + (SILL + HEAD) / 2, wh = HEAD - SILL;
  bright(3.03, wh, (XL + 0.42 - 1.95) / 2, wy, BACK + 0.02, 0, 2.6); bright(4.2, wh, 4.45, wy, BACK + 0.02, 0, 2.6);
  bright(4.2, wh, XL + 0.02, wy, 1.95, Math.PI / 2, 3.4, 0xfff0dc);
  bright(0.7, 0.7, XL + 0.04, FLOOR + 2.9, 1.2, Math.PI / 2, 26, 0xffe6c0);

  const local = new THREE.Vector3();
  return {
    group: g, targetY: 0.42, reach: 1.3, surroundings: around, glow: { at: [0, 2.2, 1.5], gain: 0.11 },
    headroom: FLOOR + TALL - 0.32, ready: out.ready, settle: out.settle,
    prepare: mirrored.prepare, dispose: () => { mirrored.dispose(); seen.texture.dispose(); },
    seenFrom: (camera) => { out.walk(camera.position.x, camera.position.y - 1.2, camera.position.z - 3); walls.forEach((w, i) => { w.wall.updateMatrixWorld(); const indoors = w.wall.worldToLocal(local.copy(camera.position)).z > 0.02; w.fit.visible = indoors; terraces[i].visible = !indoors; }); },
    light: (now, scene, dt) => {
      const e = now.day;
      shine(sun, now, 3.4, 0.46); toward(lampAt(now), sun.position).multiplyScalar(40).add(middle);
      sky.color.copy(NIGHT.sky).lerp(DAY.sky, e).lerp(DUSK.sky, now.warm * 0.8); sky.groundColor.copy(NIGHT.ground).lerp(DAY.ground, e).lerp(DUSK.ground, now.warm * 0.6); sky.intensity = 0.78 + 1.14 * e;
      // what the far wall sends back: next to nothing by day, and at dusk the gold that has come in through the windows
      fill.color.copy(DAY.sky).lerp(DUSK.sun, now.warm); fill.intensity = 0.2 * e + 0.34 * now.warm * (0.25 + 0.75 * e);
      scene.environmentIntensity = 0.085 + 0.45 * e;
      out.set(now, dt); pane.hour(now);
    },
    stand: (w, h, d = w) => {
      const g = stones([{ x: 0, z: 0, turn: 0, w, d, h: TOP - FLOOR }]);
      [block, spacer, plate].forEach((m, i) => { m.geometry.dispose(); m.geometry = [g.cast, g.gap, g.steel][i]; });
      under.scale.set(w / 2.2, d / 2.2, 1);
      numbers.forEach((n, i) => { const s = i ? -1 : 1, at = lettering(w, TOP - FLOOR).number; n.position.set(s * at.x, FLOOR + at.y, s * (w / 2 + 0.0004)); n.scale.setScalar(h < 0.6 ? 0 : at.k); });
    },
    hall: (_colour, no) => {
      nx.clearRect(0, 0, 256, 320);
      if (no) {
        nx.font = '700 300px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif'; nx.textAlign = 'center'; nx.textBaseline = 'alphabetic';
        // the sun is to the left: the left wall of the cut is in shade, the right one catches the light
        nx.fillStyle = 'rgba(255,255,255,.5)'; nx.fillText(String(no), 130.5, 262);
        nx.fillStyle = 'rgba(40,42,44,.62)'; nx.fillText(String(no), 126, 260);
        nx.fillStyle = 'rgba(118,120,118,.9)'; nx.fillText(String(no), 128, 261);
      }
      cut.needsUpdate = true;
    },
  };
}

/** What each hour gives to the rooms: the light that falls through the windows, the sky over it, and what the ground sends back. */
export const DAY = { sun: new THREE.Color(1, 0.93, 0.82), sky: new THREE.Color(0.9, 0.95, 1), ground: new THREE.Color(0.76, 0.74, 0.7) };
// at night the eye has had its time to get used to the dark: it reads the plates and the large shapes, and hardly any colour
export const NIGHT = { sun: new THREE.Color(0.66, 0.77, 1), sky: new THREE.Color(0.33, 0.4, 0.55), ground: new THREE.Color(0.125, 0.14, 0.175) };
export const DUSK = { sun: new THREE.Color(1, 0.42, 0.13), sky: new THREE.Color(1.05, 0.62, 0.5), ground: new THREE.Color(0.72, 0.4, 0.27) };
/** One lamp stands for both: the sun until it has set, then the moon. They change over while neither gives any light. */
export const sunlit = (now: Sky): boolean => now.sun.up * Math.max(now.day, now.warm * 0.5) > now.moon.up * (1 - now.day) * 0.2;
/**
 * Where that lamp stands. The moon is seen over the mountain, but its light comes in where the morning sun does, from the
 * side: from behind the stand it would leave every piece a black shape. Nobody can see both ends of the lie at once.
 */
export const lampAt = (now: Sky): { az: number; el: number } => (sunlit(now) ? now.sun : { az: SUN_AT.az, el: (now.moon.el / MOON_AT.el) * SUN_AT.el });
export function shine(lamp: THREE.DirectionalLight, now: Sky, sun: number, moon: number): void {
  if (sunlit(now)) {
    const low = Math.min(1, now.warm * 1.6) * (1 - Math.min(1, Math.max(0, (now.sun.el - 2) / 16)));
    lamp.color.copy(DAY.sun).lerp(DUSK.sun, low); lamp.intensity = sun * now.sun.up * Math.max(now.day, now.warm * 0.5) * (1 + 0.5 * low);
  } else { lamp.color.copy(NIGHT.sun); lamp.intensity = moon * now.moon.up * (1 - now.day); }
}

export function buildRoom(): Room {
  return house();
}

/** The colour past everything, should a gap ever show it. */
export const OUTSIDE = '#c9d2da';
