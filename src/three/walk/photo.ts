import { words } from '../../words';
import { restSky } from '../../daylight';
import { halls } from '../../data/halls';
import { pieces } from '../../data/pieces';
import { viewsOf } from '../../data/views';
import { Engine } from '../engine';
import { THREE } from '../kit';
import { makerOf } from '../roster';
import { Gallery, type GalleryOptions } from './gallery';
import { bulge, lensReady } from '../lens';
import * as plan from './plan';
import { seat, shed } from '../pool';
import { pretend } from '../../sims/draw';
import { COLS, DRUM, ROWS } from '../../clock/board';
import { SMALL, strips } from './clocks';
import { figures } from './figures';
import { beginsAt, momentOf } from './moments';
import { thumb, type Shot } from '../thumbs';
import { cardOf, SHEET, VIEWS } from './stands';

/**
 * The workshop behind the walk, not a part of the museum: `scripts/cutouts.mjs` opens it and saves what it makes.
 *
 * It photographs the pictures that stand in for the pieces a visitor is not near. Each piece is set on its own
 * block in the hall, lit as it is lit there, and photographed alone from the three sides it is seen from:
 * once against black, which gives its colour, and once against grey, which shows how much of the grey it hides.
 * It also takes the still picture of the hall that the page shows before the hall itself has started.
 */

/** One side of a piece, in the piece's own file: this many dots wide and high, with the cover the same size beside it. */
const W = 512, H = 384;
/** Each side is drawn this many times larger and reduced, which is smoother than drawing it small. */
const OVER = 2;
/** The same in the sheet of small pictures. */
const SW = 128, SH = 96;
/** How bright the grey is, of 255. */
const GREY = 128;

const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const options = (lights: boolean): GalleryOptions => ({
  lights, lite: false, calm: true, fixed: true,
  signs: halls.map((h) => ({ no: h.id, name: h.name, ground: css(`--h${h.id}`), ink: h.id === 4 || h.id === 5 ? '#14171a' : '#ffffff' })),
  names: Object.fromEntries(pieces.map((p) => [p.id, p.name])),
  display: css('--display'),
  onWhere: () => undefined, onOpen: () => undefined, onRelease: () => undefined, onTouch: () => undefined,
});
const pad = (w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  return [c, g];
};

let studio: Gallery | undefined;
/** The hall the pieces are photographed in. It is never shown: only its lights, its shadows and its blocks are wanted. */
function hall(): Gallery {
  if (studio) return studio;
  studio = new Gallery(new Engine(), options(true));
  return studio;
}

/** Put these figures on every clock, eight characters as in `12:38:56`. A `_` leaves its place empty, and `--` takes that hand off a clock with hands, as `bare` does with the two of the hours and minutes. With `only`, a time that is set in type shows that one character, where it stands in the whole. `noted` then says how it was set: the weight, the width it may take in heights of the type, and how many characters. */
let noted: [number, number, number] | undefined;
function stage(said: string, only?: number, bare = false): () => void {
  const [say, sign] = said.split('#');
  // with nothing at all to say, a clock with hands has none
  const none = say === '__:__:__', at = (i: number) => (none || bare && i < 6 ? NaN : Number(say.slice(i, i + 2).replace(/_/g, '0'))), digits = [0, 1, 3, 4, 6, 7].map((i) => (say[i] === '_' ? NaN : Number(say[i])));
  pretend({ h: at(0), m: at(3), s: at(6), ms: 0, hhmm: say.slice(0, 5), hhmmss: say, digits });
  const P = CanvasRenderingContext2D.prototype, write = P.fillText;
  noted = undefined;
  P.fillText = function (this: CanvasRenderingContext2D, text: string, x: number, y: number, most?: number) {
    if (text !== say && text !== say.slice(0, 5) || !/Sofia/.test(this.font)) return most === undefined ? write.call(this, text, x, y) : write.call(this, text, x, y, most);
    const px = parseFloat(/([\d.]+)px/.exec(this.font)![1]);
    noted = [Number(/^\d+/.exec(this.font)?.[0] ?? 400), most ? most / px : 0, text.length];
    if (only === undefined) return most === undefined ? write.call(this, text, x, y) : write.call(this, text, x, y, most);
    if (only >= text.length) return;
    const all = this.measureText(text).width, k = most ? Math.min(1, most / all) : 1, from = this.measureText(text.slice(0, only)).width;
    // nothing is moved or scaled, or a colour that runs across the line would run along with it
    const own = this.measureText(text[only]).width; this.save(); this.textAlign = 'left'; write.call(this, text[only], x + (from - all / 2) * k, y, own * k); this.restore();
  };
  // the board of the split-flap has rows of its own, which follow from the time. After a `#` stands what is on it instead: one sign on every flap, or on those that are counted after it
  const find = String.prototype.indexOf, on = sign?.slice(1) ? new Set(sign.slice(1).split(',').map(Number)) : undefined; let flap = 0;
  if (sign) String.prototype.indexOf = function (this: string, what: string, from?: number) { if (String(this) !== DRUM) return find.call(this, what, from); const n = flap++ % (COLS * ROWS); return !on || on.has(n) ? find.call(this, sign[0]) : 0; };
  return () => { pretend(); P.fillText = write; String.prototype.indexOf = find; };
}

/** What was in the last photograph: each piece, with the way from the room into the picture for each of its sides, and how large that is. */
let last: { id: string; root: THREE.Object3D; eyes: THREE.Matrix4[]; w: number; h: number }[] = [];
const eyeOf = (c: THREE.Camera): THREE.Matrix4 => new THREE.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
type Box = [number, number, number, number];
/**
 * Where things are in the last photograph, from the model and the camera: for each side the box round each piece, and with `lamps` where each light of a swarm is
 * whose lights spell the time, sorted by their colour. A piece that has a screen for the time needs no such help: what a figure changes there says where it is.
 */
export function where(lamps = false): Record<string, { piece: Box | null; lamps: Record<string, [number, number][]> }[]> {
  const v = new THREE.Vector3(), out: ReturnType<typeof where> = {};
  for (const { id, root, eyes, w, h } of last) out[id] = eyes.map((eye) => {
    const b: Box = [Infinity, Infinity, -Infinity, -Infinity], all: Record<string, [number, number][]> = {};
    const put = (): [number, number] => { v.applyMatrix4(eye); return [Math.round((v.x + 1) * 5 * w) / 10, Math.round((1 - v.y) * 5 * h) / 10]; };
    const look = (o: THREE.Object3D): void => {
      if (!o.visible) return;
      const m = o as THREE.InstancedMesh, g = m.geometry as THREE.InstancedBufferGeometry | undefined;
      if (m.isMesh && g && !o.userData.noFit) {
        if (m.isInstancedMesh) m.computeBoundingBox(); else if (!g.boundingBox) g.computeBoundingBox();
        const box = m.isInstancedMesh ? m.boundingBox! : g.boundingBox!;
        if (!box.isEmpty()) for (let i = 0; i < 8; i++) { const [x, y] = (v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).applyMatrix4(m.matrixWorld), put()); b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
      }
      if (lamps && m.isMesh && g) {
        const hue = m.isInstancedMesh ? m.instanceColor : g.attributes.aHue, at = g.attributes.aTip, n = m.isInstancedMesh ? m.count : g.instanceCount;
        if (hue && (m.isInstancedMesh || at)) for (let i = 0; i < n; i++) {
          if (m.isInstancedMesh) v.fromArray(m.instanceMatrix.array, i * 16 + 12); else v.fromBufferAttribute(at, i);
          v.applyMatrix4(m.matrixWorld);
          (all[`${o.id - root.id} ${[hue.getX(i), hue.getY(i), hue.getZ(i)].map((c) => c.toFixed(3)).join(' ')}`] ??= []).push(put());
        }
      }
      if (!o.userData.noFit || lamps) for (const c of o.children) look(c);
    };
    look(root);
    return { piece: b[0] < b[2] ? b : null, lamps: Object.fromEntries(Object.entries(all).filter(([, l]) => l.length > 15)) };
  });
  return out;
}

/**
 * One piece, by day or by night: its three sides one under another, each with its cover beside it, as a WebP in a data address.
 * With it, the colour the piece throws round it in the dark, if it glows.
 */
export async function shoot(id: string, day: boolean, say?: string, only?: number, bare?: boolean): Promise<[string, number | null, unknown?]> {
  const free = say === undefined ? () => undefined : stage(say, only, bare);
  try { return [...(await take(id, day, say !== undefined)), noted]; } finally { free(); }
}
/**
 * One of the still pictures with these figures on every clock, not packed: a piece on its stand (its id), the view in front of it in the hall
 * (its id with `.tall` or `.wide` behind it), or the hall from its door (`door`). `parts` are the places in a picture of the hall where there are clocks.
 */
export async function pose(id: string, day: boolean, say: string, only?: number, bare?: boolean, parts: [number, number, number, number][] = []): Promise<[string, null, unknown?]> {
  const free = stage(say, only, bare), [piece, shape] = id.split('.');
  try {
    if (id === 'door' || shape) return [(await inHall(piece, shape as 'tall' | 'wide' | undefined, day, parts)).toDataURL('image/png'), null, noted];
    const img = new Image(), hall = plan.placeOf(id)!.hall;
    img.src = await thumb(id, css(`--h${hall}`), day, 760, { no: hall, raw: true, seen: (root, eye) => { last = [{ id, root, eyes: [eyeOf(eye)], w: 760, h: 760 }]; } }); await img.decode();
    const [out, ox] = pad(img.naturalWidth, img.naturalHeight); ox.drawImage(img, 0, 0);
    return [out.toDataURL('image/png'), null, noted];
  } finally { free(); }
}
type Open = { of?: string; whole?: HTMLCanvasElement; w: number; h: number } & Awaited<ReturnType<typeof opened>>;
/** The halls that are kept open, by day and by night: each takes minutes to settle in software. */
const open = new Map<string, Open>();
/** The same sizes as scripts/door.mjs and scripts/stands.mjs have. */
const SIZE = { door: [1600, 900], tall: [640, 964], wide: [1520, 760] } as const;
/** The hall is slow to draw in software: after the first time only what is round the clocks is drawn again. */
async function inHall(piece: string, shape: 'tall' | 'wide' | undefined, day: boolean, parts: [number, number, number, number][]): Promise<HTMLCanvasElement> {
  const key = `${shape ?? 'door'} ${day}`, [w, h] = SIZE[shape ?? 'door'];
  // the page letters the signs and the plates, in the visitor's language
  const blank = Object.fromEntries(plan.places.map((p) => [p.id, ' '])), o = options(day);
  const it: Open = open.get(key) ?? { w, h, ...(await opened(day, w, h, false, { names: blank, makers: blank, signs: o.signs.map((x) => ({ ...x, name: ' ' })), lite: shape === 'tall', text: css('--text'), ...(shape && { start: piece, cap: 1 }) })) };
  // as scripts/stands.mjs takes them: a tall window is cut afterwards, so there nobody bends towards a small thing
  it.g.heedless = shape === 'tall';
  open.set(key, it);
  const { g, on, canvas } = it, { renderer: r, camera } = g;
  // the neighbours are photographs here: a view in front of a piece is taken whole by scripts/stands.mjs, and of this one only the piece is kept
  if (shape && it.of !== piece) { r.setSize(80, 60, false); g.goPiece(piece, true); await g.stands.ready(piece); await settled(g, piece); r.setSize(w, h, false); it.whole = undefined; it.of = piece; }
  // a model that has shown another time would be on its way from that to this one: these are made anew
  const old: THREE.Object3D[] = [], made: [string, THREE.Object3D][] = [];
  for (const p of plan.places.filter((x) => (shape ? x.id === piece : figures[x.id] && x.x < 12) && g.stands.holds(x.id))) {
    const m = g.stands.give(p.id), b = (await makerOf(p.id))(), at = beginsAt(p.id);
    await lensReady();
    if (m) old.push(m.built.root);
    made.push([p.id, b.root]); seat(b); b.update?.({ t: at, lights: day ? 1 : 0, camera: g.camera }); on.pool.put(p.id, b, at); g.stands.greet(p.id);
  }
  // the view in front of a piece is that of its first second in the hall: a lens turns to whoever stands there. See scripts/stands.mjs
  if (shape) { r.setSize(80, 60, false); g.setPaused(false); for (let i = 0; i < 4; i++) g.step(0.25); g.setPaused(true); r.setSize(w, h, false); }
  if (!it.whole) { g.step(0, true); const [whole, wx] = pad(w, h); wx.drawImage(canvas, 0, 0); it.whole = whole; }
  const [out, ox] = pad(w, h); ox.drawImage(it.whole, 0, 0);
  for (const [x0, y0, x1, y1] of parts) {
    r.setSize(x1 - x0, y1 - y0, false); camera.setViewOffset(w, h, x0, y0, x1 - x0, y1 - y0);
    g.step(0, true); ox.drawImage(canvas, x0, y0);
  }
  r.setSize(w, h, false); camera.clearViewOffset();
  last = made.map(([id, root]) => ({ id, root, eyes: [eyeOf(camera)], w, h }));
  // only now, or their shaders would go with them and have to be built again
  for (const o of old) shed(o);
  return out;
}

/** A dedicated room is photographed from inside it, using the same view as its stand picture. */
export async function roomThumb(id: string, day: boolean, w: number, h: number, shot?: Shot): Promise<string> {
  const key = `wide ${day}`, previous = open.get(key);
  // Reset a named view, and redraw the whole room when a clock sample changes.
  if (previous) { previous.g.stepBack(); previous.of = undefined; previous.whole = undefined; }
  let source = await inHall(id, 'wide', day, []);
  const { g, canvas } = open.get(key)!;
  let eye = g.camera.clone();
  if (shot?.view || shot?.az !== undefined) {
    await g.stepUp(id);
    if (shot.view) g.look.goView(shot.view, viewsOf(id).find((v) => v.id === shot.view)?.kind === 'detail');
    else g.look.goTo(shot.az!, shot.el ?? 10, shot.zoom ?? 1);
    const before = g.scene.onBeforeRender;
    g.scene.onBeforeRender = (renderer, scene, camera, ...rest) => {
      before.call(g.scene, renderer, scene, camera, ...rest);
      if (camera instanceof THREE.PerspectiveCamera) eye = camera.clone();
    };
    try { g.step(0, true); source = canvas; } finally { g.scene.onBeforeRender = before; }
  }
  const [W, H] = SIZE.wide, ratio = w / h, sw = Math.min(W, H * ratio), sh = sw / ratio;
  const x = (W - sw) / 2, y = (H - sh) / 2, [out, ox] = pad(w, h);
  ox.drawImage(source, x, y, sw, sh, 0, 0, w, h);
  eye.setViewOffset(W, H, x, y, sw, sh);
  if (shot?.seen) shot.seen((await g.stands.ready(id)).root, eye);
  return out.toDataURL(shot?.raw ? 'image/png' : 'image/webp', 0.84);
}

async function take(id: string, day: boolean, exact: boolean): Promise<[string, number | null]> {
  const g = hall(), p = plan.placeOf(id), make = await makerOf(id);
  if (!p) throw new Error(`no such piece: ${id}`);
  // the land outside is painted over several frames: a piece that shows the view, like the camera obscura, waits for it
  await g.hall.ready;
  const L = day ? 1 : 0, r = g.renderer, anchor = g.stands.models.children[p.no];
  const b = make();
  seat(b);
  // by day smoke is no more than a grey breath, and in a picture that stands still it looks like dirt on the wall behind
  if (day) b.root.getObjectByName('Smoke')?.removeFromParent();
  await lensReady();
  anchor.add(b.root);
  anchor.updateMatrixWorld(true);

  // what is not the piece: the building, the land outside, the blocks. The lamps stay, so that no shader is built twice
  const rest = [...g.hall.group.children, ...g.stands.group.children].filter((o) => !(o as THREE.Light).isLight && o !== g.hall.sun.target);
  const show = (on: boolean) => { for (const o of rest) o.visible = on; };
  const was = rest.map((o) => o.visible);

  // the eye of someone standing in the hall, and a picture plane that stays upright: the card over the block, as seen from there
  const eyeY = plan.FLOOR + plan.EYE, near = 1, card = cardOf(p), k = near / card.back;
  const cam = new THREE.PerspectiveCamera();
  cam.projectionMatrix.makePerspective((-card.w / 2) * k, (card.w / 2) * k, (card.y0 + card.h - eyeY) * k, (card.y0 - eyeY) * k, near, 80);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();

  const ground = g.scene.background as THREE.Color;
  const [out, ox] = pad(2 * W, H * VIEWS.length), [, dx] = pad(W, H), [, px] = pad(W, H);
  g.hall.light(restSky(day), g.scene);
  const eyes: THREE.Matrix4[] = [];
  try {
    VIEWS.forEach((turn, view) => {
      cam.position.set(p.x + Math.sin(turn) * card.back * -p.side, eyeY, p.z + Math.cos(turn) * card.back * -p.side);
      cam.lookAt(p.x, eyeY, p.z);
      cam.updateMatrixWorld(true);
      b.update?.({ t: momentOf(id), lights: L, camera: cam }); eyes.push(eyeOf(cam));
      // the shadows as they fall in the hall, with everything in its place. The picture this draws is not kept, so it is drawn small
      show(true);
      r.setPixelRatio(1); r.setSize(32, 24, false);
      r.shadowMap.needsUpdate = true;
      r.render(g.scene, cam);
      // then the piece alone, against black and against grey
      show(false);
      r.setSize(W * OVER, H * OVER, false);
      ground.setRGB(0, 0, 0); r.render(g.scene, cam);
      dx.clearRect(0, 0, W, H); dx.drawImage(r.domElement, 0, 0, W, H);
      ground.setRGB(GREY / 255, GREY / 255, GREY / 255, THREE.SRGBColorSpace); r.render(g.scene, cam);
      px.clearRect(0, 0, W, H); px.drawImage(r.domElement, 0, 0, W, H);
      // where the grey still shows, nothing is hidden. Light that a piece adds to what is behind it hides nothing either
      const a = dx.getImageData(0, 0, W, H), c = px.getImageData(0, 0, W, H), cover = ox.createImageData(W, H);
      for (let i = 0; i < a.data.length; i += 4) {
        const through = Math.max(c.data[i] - a.data[i], c.data[i + 1] - a.data[i + 1], c.data[i + 2] - a.data[i + 2]);
        const hides = Math.round(255 * Math.min(1, Math.max(0, 1 - through / GREY)));
        cover.data[i] = cover.data[i + 1] = cover.data[i + 2] = hides; cover.data[i + 3] = 255;
      }
      ox.putImageData(a, 0, view * H);
      ox.putImageData(cover, W, view * H);
    });
    last = [{ id, root: b.root, eyes, w: W, h: H }];
  } finally {
    rest.forEach((o, i) => { o.visible = was[i]; });
    anchor.remove(b.root);
    shed(b.root);
  }
  // one turn of the page between pieces, so that the browser can let go of what the last one used
  await new Promise((done) => setTimeout(done, 0));
  return [exact ? out.toDataURL('image/png') : out.toDataURL('image/webp', 0.9), b.glow ?? null];
}

/** The figures of a clock, as small as the sheet. What is kept in them is a change, drawn out (see `keep` in scripts/clocks.py): it is taken back first, or the mean of some dots would be another change. */
function smaller(img: HTMLImageElement, rows: number, to: CanvasRenderingContext2D, x: number, y: number): void {
  const [, c] = pad(2 * W, rows), w = (2 * W) / SMALL, h = rows / SMALL;
  c.drawImage(img, 0, VIEWS.length * H, 2 * W, rows, 0, 0, 2 * W, rows);
  const a = c.getImageData(0, 0, 2 * W, rows).data, o = to.createImageData(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) for (let k = 0; k < 4; k++) {
    let sum = 0;
    for (let r = 0; r < SMALL; r++) for (let s = 0; s < SMALL; s++) { const e = a[((j * SMALL + r) * 2 * W + i * SMALL + s) * 4 + k] / 127.5 - 1; sum += e * Math.abs(e); }
    const d = sum / SMALL ** 2;
    o.data[(j * w + i) * 4 + k] = k === 3 ? 255 : Math.round(127.5 + 127.5 * Math.sign(d) * Math.sqrt(Math.abs(d)));
  }
  to.putImageData(o, x, y);
}

/** The sheet of small pictures for day or for night, made from the pieces' own files as they are now on disk: the ordinary one, or that of the clocks without their time, with the figures beside it. */
export async function sheet(day: boolean, timed = false): Promise<string> {
  const n = VIEWS.length, [out, ox] = pad((SHEET.cols + Number(timed)) * 2 * SW, SHEET.rows * n * SH);
  ox.fillStyle = '#000'; ox.fillRect(0, 0, out.width, out.height);
  await Promise.all(plan.places.map(async (p) => {
    const img = new Image();
    img.src = `./${timed && figures[p.id] ? 'timed/' : ''}cutouts/${p.id}-${day ? 'day' : 'night'}.webp?${Date.now()}`;
    await img.decode();
    const rows = timed ? figures[p.id]?.rows ?? 0 : 0;
    if (img.naturalWidth !== 2 * W || img.naturalHeight !== n * H + rows) throw new Error(`${p.id}: its picture is ${img.naturalWidth} by ${img.naturalHeight}`);
    for (let view = 0; view < n; view++) ox.drawImage(img, 0, view * H, 2 * W, H, (p.no % SHEET.cols) * 2 * SW, (view * SHEET.rows + Math.floor(p.no / SHEET.cols)) * SH, 2 * SW, SH);
    if (rows) smaller(img, rows, ox, SHEET.cols * 2 * SW, strips.get(p.id)!);
  }));
  // the hall cannot open without it, so it weighs no more than it did before the figures were in it
  return out.toDataURL('image/webp', timed ? 0.86 : 0.9);
}

// ---------- how deep the pictures are ----------

/** What turns the depth of the graphics card into millimetres, 16 bits in two channels. */
let gauge: { scene: THREE.Scene; cam: THREE.Camera; mat: THREE.ShaderMaterial; from: THREE.WebGLRenderTarget; to: THREE.WebGLRenderTarget } | undefined;
const gaugeOf = () => (gauge ??= (() => {
  const from = new THREE.WebGLRenderTarget(W, H, { type: THREE.UnsignedByteType, stencilBuffer: true }), to = new THREE.WebGLRenderTarget(W, H, { type: THREE.UnsignedByteType, depthBuffer: false });
  // with a stencil: there are pieces with a scene inside that is drawn only where it can be seen
  from.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedInt248Type, undefined, undefined, undefined, undefined, undefined, undefined, THREE.DepthStencilFormat);
  const mat = new THREE.ShaderMaterial({ uniforms: { t: { value: from.depthTexture } }, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D t; varying vec2 v; void main() { float d = texture2D(t, v).r, far = 80.0, z = far / (far - d * (far - 1.0)), mm = floor(z * 1000.0 + 0.5); if (d >= 1.0) mm = 0.0; gl_FragColor = vec4(floor(mm / 256.0) / 255.0, mod(mm, 256.0) / 255.0, 0.0, 1.0); }' });
  const scene = new THREE.Scene(); scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
  return { scene, cam: new THREE.Camera(), mat, from, to };
})());
/**
 * Measure one piece from the three places its photographs are taken from: millimetres behind the picture plane, side after side, each row by row from the
 * bottom. In a lens it is the thing in the glass that counts, as far behind the glass as it is seen: there ten metres are added, and nineteen say that there is only what lies far behind it. Thirty stand for light alone.
 */
export async function measure(id: string): Promise<{ depth: string; w: number; h: number; card: { w: number; h: number; low: number; back: number }; glass?: { at: number[]; to: number[]; r: number } }> {
  const g = hall(), p = plan.placeOf(id)!, r = g.renderer, anchor = g.stands.models.children[p.no], b = (await makerOf(id))(), gg = gaugeOf(), n = W * H, out = new Float32Array(n * VIEWS.length).fill(NaN);
  await g.hall.ready; seat(b); await lensReady(); anchor.add(b.root); anchor.updateMatrixWorld(true);
  const rest = [...g.hall.group.children, ...g.stands.group.children].filter((o) => !(o as THREE.Light).isLight && o !== g.hall.sun.target), was = rest.map((o) => o.visible), ground = g.scene.background as THREE.Color;
  const eyeY = plan.FLOOR + plan.EYE, card = cardOf(p), k = 1 / card.back, cam = new THREE.PerspectiveCamera();
  cam.projectionMatrix.makePerspective((-card.w / 2) * k, (card.w / 2) * k, (card.y0 + card.h - eyeY) * k, (card.y0 - eyeY) * k, 1, 80); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const inGlass = b.root.getObjectByName('In the glass')?.parent, bytes = new Uint8Array(n * 4);
  /** Metres behind the picture plane, row by row from the bottom. */
  const depth = (): Float32Array => {
    r.setRenderTarget(gg.from); r.clear(); r.render(g.scene, cam); r.setRenderTarget(gg.to); r.render(gg.scene, gg.cam); r.readRenderTargetPixels(gg.to, 0, 0, W, H, bytes); r.setRenderTarget(null);
    return Float32Array.from({ length: n }, (_, i) => { const mm = bytes[i * 4] * 256 + bytes[i * 4 + 1]; return mm ? mm / 1000 - card.back : NaN; });
  };
  let round: { at: number[]; to: number[]; r: number } | undefined;
  try {
    g.hall.light(restSky(true), g.scene); for (const o of rest) o.visible = false; r.setPixelRatio(1);
    VIEWS.forEach((turn, view) => {
      cam.position.set(p.x + Math.sin(turn) * card.back * -p.side, eyeY, p.z + Math.cos(turn) * card.back * -p.side); cam.lookAt(p.x, eyeY, p.z); cam.updateMatrixWorld(true);
      b.update?.({ t: momentOf(id), lights: 1, camera: cam }); b.root.updateMatrixWorld(true);
      // what gives light and hides nothing has no depth of its own: it is taken to be where the middle of the piece is
      const seenAs = () => { const [, sx] = pad(W, H); r.setSize(W, H, false); ground.setRGB(0, 0, 0); r.render(g.scene, cam); sx.drawImage(r.domElement, 0, 0); return sx.getImageData(0, 0, W, H).data; }, lit = seenAs();
      // Light that is drawn as a line or a cloud has a place all the same, unless there is something behind it: then it lies on that
      const glow: [THREE.Object3D, THREE.Material][] = []; b.root.traverse((o) => { for (const m of [(o as THREE.Mesh).material ?? []].flat() as THREE.Material[]) if (m.transparent && !m.depthWrite && !(o as THREE.Sprite).isSprite && (m.blending === THREE.AdditiveBlending || (m.blending === THREE.CustomBlending && m.blendDst === THREE.OneFactor))) glow.push([o, m]); });
      const lights = (d: Float32Array) => {
        if (!glow.length) return d;
        const on = seenAs(); for (const [o] of glow) o.userData.was = o.visible, o.visible = false; const off = seenAs(); for (const [o, m] of glow) { o.visible = o.userData.was; m.depthWrite = true; }
        const near = depth(); for (const [, m] of glow) m.depthWrite = false;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, j = ((H - 1 - y) * W + x) * 4; if (!Number.isNaN(near[i]) && Number.isNaN(d[i]) && Math.max(on[j] - off[j], on[j + 1] - off[j + 1], on[j + 2] - off[j + 2]) > 60) d[i] = near[i]; }
        return d;
      };
      // what is written on a clear pane is where the pane is
      const written: THREE.Material[] = []; b.root.traverse((o) => { for (const m of [(o as THREE.Mesh).material ?? []].flat() as THREE.MeshBasicMaterial[]) if (m.transparent && !m.depthWrite && (m.map || m.userData.wall) && m.blending === THREE.NormalBlending && !m.alphaTest) { m.depthWrite = true; m.alphaTest = m.userData.wall ? 0 : 0.3; m.needsUpdate = true; written.push(m); } });
      // and what is seen only through an opening, as the scene in a hologram, lies in the opening
      const inside: THREE.Object3D[] = []; b.root.traverse((o) => { const m = [(o as THREE.Mesh).material ?? []].flat()[0] as THREE.Material | undefined; if (m?.stencilWrite && m.stencilFunc === THREE.EqualStencilFunc && o.visible) { o.visible = false; inside.push(o); } });
      const all = lights(depth()); for (const m of written) { m.depthWrite = false; m.alphaTest = 0; m.needsUpdate = true; }
      for (const o of inside) o.visible = true;
      if (inGlass) {
        const panes: THREE.Object3D[] = []; b.root.traverse((o) => { if (((o as THREE.Mesh).material as THREE.ShaderMaterial | undefined)?.uniforms?.tSeen && o.visible) panes.push(o); });
        { const m = panes[0].matrixWorld, c = new THREE.Vector3().setFromMatrixPosition(m), z = new THREE.Vector3().setFromMatrixColumn(m, 2).normalize(); round = { at: [c.x - p.x, c.y, c.z - p.z], to: z.toArray(), r: 0.64 * m.getMaxScaleOnAxis() }; }
        for (const o of panes) o.visible = false; const bare = depth(); for (const o of panes) o.visible = true;
        const shown = inGlass.visible; inGlass.visible = true; cam.layers.set(3); g.scene.traverse((q) => { if ((q as THREE.Light).isLight) q.layers.enable(3); }); const seen = lights(depth()); cam.layers.set(0); inGlass.visible = shown;
        // the glass bends its picture: what is seen at a place is what stands behind another one, on the same line from the middle
        const face = panes[0].matrixWorld, back = face.clone().invert(), o = cam.position.clone().applyMatrix4(back), q = new THREE.Vector3(), far = (x: number, y: number): number => {
          q.set(((x + 0.5) / W) * 2 - 1, ((y + 0.5) / H) * 2 - 1, 0).unproject(cam).applyMatrix4(back).sub(o); q.multiplyScalar(-o.z / q.z).add(o); q.z = 0;
          q.multiplyScalar(bulge(Math.min(1, Math.hypot(q.x, q.y) / 0.64))).applyMatrix4(face).project(cam);
          const u = Math.floor((q.x * 0.5 + 0.5) * W), v = Math.floor((q.y * 0.5 + 0.5) * H); return u < 0 || v < 0 || u >= W || v >= H ? NaN : seen[v * W + u];
        };
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (Number.isNaN(all[i]) || bare[i] <= all[i] + 0.004) continue; const s = far(x, y); all[i] = 10 + (Number.isNaN(s) ? 9 : Math.max(all[i], s)); }
      }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, j = ((H - 1 - y) * W + x) * 4; if (Number.isNaN(all[i]) && Math.max(lit[j], lit[j + 1], lit[j + 2]) > 10) all[i] = 30; }
      out.set(all, view * n);
    });
  } finally { rest.forEach((o, i) => { o.visible = was[i]; }); anchor.remove(b.root); shed(b.root); }
  await new Promise((done) => setTimeout(done, 0));
  // in tenths of a millimetre would be more than anyone sees: whole ones, and the lowest number for nothing at all
  const mm = Int16Array.from(out, (x) => (Number.isNaN(x) ? -32768 : Math.round(x * 1000))), raw = new Uint8Array(mm.buffer); let text = '';
  for (let i = 0; i < raw.length; i += 32768) text += String.fromCharCode(...raw.subarray(i, i + 32768));
  return { depth: btoa(text), w: W, h: H, card: { w: card.w, h: card.h, low: card.y0 - eyeY, back: card.back }, ...(round && { glass: round }) };
}

/** The hall from the door, as it stands when a visitor arrives: the picture the page shows first. Two sizes. */
export async function still(day: boolean, w = 1600, h = 900, reference = false): Promise<[string, string]> {
  const { canvas, shut } = await opened(day, w, h, reference);
  try {
    const big = canvas.toDataURL('image/webp', 0.86);
    const [half, hx] = pad(w / 2, h / 2);
    hx.drawImage(canvas, 0, 0, w / 2, h / 2);
    return [big, half.toDataURL('image/webp', 0.84)];
  } finally { shut(); }
}
/** Wait for the models nearest the visitor, that of one piece among them, and for the pictures of everything else, to arrive and settle. */
async function settled(g: Gallery, id?: string, reference = false): Promise<void> {
  let same = 0, last = '';
  for (let i = 0; i < 6000 && same < 50; i++) {
    // With a fixed, paused camera, let Gallery's existing idle policy skip
    // redundant draws. Every update, readiness check and settling step still
    // runs; the final image is always drawn at full resolution.
    // The reference path forces every frame for a reproducible comparison.
    g.step(0.05, reference);
    const c = g.stands.count, now = `${c.live}/${c.making}/${c.pictured}`;
    same = now === last && !c.making && (id ? g.stands.holds(id) : c.live > 0) && c.pictured === plan.places.length ? same + 1 : 0;
    last = now;
    await new Promise((done) => setTimeout(done, 25));
  }
  if (same < 50) throw new Error('the hall did not settle');
}
async function opened(day: boolean, w: number, h: number, reference = false, other: Partial<GalleryOptions> = {}): Promise<{ g: Gallery; on: Engine; canvas: HTMLCanvasElement; shut: () => void }> {
  const box = document.createElement('div');
  box.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;opacity:0;pointer-events:none`;
  const on = new Engine(), canvas = on.canvas;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  document.body.append(box);
  const g = new Gallery(on, { ...options(day), ...other });
  g.attach(box);
  const shut = () => { g.dispose(); on.renderer.dispose(); box.remove(); };
  try {
    await g.hall.ready;
    // for one that stays open, all of this can go by in small pictures: only the last one counts
    const quick = Object.keys(other).length > 0;
    if (quick) g.renderer.setSize(80, 60, false);
    await settled(g, undefined, reference);
    if (quick) g.renderer.setSize(w, h, false);
    g.step(0.05, true);
    // a browser that draws in software sometimes drops the picture altogether: say so, and let the script try again
    if (g.renderer.getContext().isContextLost()) throw new Error('the graphics context was lost');
    return { g, on, canvas, shut };
  } catch (err) { shut(); throw err; }
}

/** For whoever works on the relief: one piece from some places in the hall, as a flat picture, as a picture with depth, and as the model. */
export async function compare(id: string, day: boolean): Promise<string[]> {
  const g = hall(), p = plan.placeOf(id)!, r = g.renderer, st = g.stands, cam = new THREE.PerspectiveCamera(38, 420 / 380, 0.1, 80), L = day ? 1 : 0; await g.hall.ready; g.hall.light(restSky(day), g.scene);
  const to = new THREE.Vector3(p.x, plan.FLOOR + (p.plinth.h > 0.6 ? 1.45 : 1.15), p.z), eyes = [[9, 0], [8, 22], [6.5, 40], [5, 56], [3.6, 12]].map(([far, deg]) => { const a = (deg * Math.PI) / 180; return new THREE.Vector3(p.x + Math.sin(a) * far, plan.FLOOR + plan.EYE, p.z - p.side * Math.cos(a) * far); });
  const look = (e: THREE.Vector3) => { cam.position.copy(e); cam.lookAt(to); cam.updateMatrixWorld(true); st.update(0.1, { eye: e, focus: { x: p.x, z: p.z }, first: [], hold: true, L, day, clock: 0, camera: cam }); };
  for (let i = 0; i < 400; i++) { look(eyes[0]); await new Promise((d) => setTimeout(d, 30)); if (i > 60 && st.furnished && st.sharp(id)) break; }
  const out: string[][] = [[], [], []], shot = () => { r.setSize(420, 380, false); r.shadowMap.needsUpdate = true; r.render(g.scene, cam); return r.domElement.toDataURL('image/png'); };
  for (const e of eyes) { look(e); st.shape(true); look(e); out[0].push(shot()); st.shape(); look(e); out[1].push(shot()); }
  await st.ready(id); st.show(id);
  for (const e of eyes) { look(e); look(e); out[2].push(shot()); }
  return out.flat();
}

/** The page of the workshop: it says what it can do and waits to be told. */
export function workshop(app: HTMLElement): void {
  words.parts = null;
  app.innerHTML = '<p style="padding:24px;font:16px/1.5 system-ui">The workshop of the walk. <code>scripts/cutouts.mjs</code> drives this page and saves the pictures it makes.</p>';
  Object.assign(window, { cutouts: { ids: plan.places.map((p) => p.id), shapes: plan.places.filter((p) => !p.room).map((p) => p.id), clocks: plan.places.map((p) => p.id).filter((id) => figures[id]), shoot, pose, where, sheet, still, measure } });
  document.body.dataset.ready = '1';
}
