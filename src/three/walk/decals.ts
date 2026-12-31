import { people } from '../../data/people';
import { portraits } from '../../data/portraits';
import { THREE } from '../kit';
import { Again } from '../line';
import { LENS } from '../plinths';
import { FLOOR, HALF, places } from './plan';

/** One portrait on the wall: whose piece it belongs to, and the rectangle it fills, in metres along and up the wall. */
export interface Hung { piece: string; /** 1 on the blind wall, -1 by the windows. */ side: number; x: number; y: number; w: number; h: number }

/** How high above the floor the top of a thing is and how far it goes to either side of its middle, in metres, where it is not as most are (1.6 and 0.45), or under a lens. */
const SIZES: Record<string, [number, number]> = {
  'water-curtain': [3.4, 1.88], 'drone-show': [1.2, 1.74], 'storage-tube': [1.3, 0.41], 'microled': [2.3, 0.79], 'magic-lantern': [2.4, 1.01], 'fog-screen': [2.7, 1.6], 'cholesteric-lcd': [1.4, 0.13], 'stereoscope': [1.4, 0.18],
  'cathode-ray-tube': [1.5, 0.33], 'plasma-panel': [1.45, 0.18], 'led-display': [1.4, 0.18], 'shape-display': [1.3, 0.52], 'eidophor': [2.07, 0.9], 'switchable-glass': [1.97, 1], 'projection-mapping': [1.62, 0.58], 'electrophoretic-ink': [1.45, 0.12],
  'stereo-glasses': [2.05, 0.72], 'swept-volume': [1.35, 0.18], 'lenticular': [1.4, 0.13], 'holography': [1.43, 0.17], 'head-mounted': [1.48, 0.18],
};

export interface DecalOptions {
  /** A phone: the sheet of portraits is drawn at half the size. */
  lite: boolean;
  /** The name of each piece, in the language in use. */
  names: Record<string, string>;
  /** The face for running text, as the page names it. */
  text: string;
}

/**
 * The portraits, put straight on the wall as ink on plaster. Each person with a portrait hangs by the piece they worked on,
 * and nobody else hangs there: whoever stands before a piece sees its own people and no others. On the blind wall they
 * frame it, half of them to its left and half to its right, at the height of the eyes. By the windows they hang above it, on the strip of
 * wall between two windows that it stands before. So do those of a piece one sees through, or they would read as a part of its picture. Those of a
 * piece with a room hang beside the way in. Under each is the name, and under that the piece.
 *
 * Only the ink of each drawing is put on the wall: the sheet below holds how much ink there is at every point,
 * and the wall shows through where there is none. The ink is lit as the wall is, so it darkens with it at night.
 * Nothing hangs for a person without a portrait, nor a portrait that may only be shown at the size of a label.
 */
export function buildDecals(o: DecalOptions): { mesh?: THREE.Mesh; hung: Hung[]; hanging: (near?: number) => boolean; hang: () => Promise<void>; put: (renderer: THREE.WebGLRenderer, x: number) => void; /** Send for the drawings round this place along the hall. Without one, for all the others too. */ send: (at?: number) => void } {
  // a portrait is four wide to five tall, and its two lines of text take a third of its width more
  const GAP = 0.08, TALL = 1.25 + 0.33, COLS = 8;
  /** How far from the middle of its thing anyone may hang. Past it the next one begins, 4.4 m on. */
  const OUT = 2.02;
  /** How many times larger than the thing its shadow on the wall would be, with a lamp where the visitor's eye is. */
  const BEHIND = 1.94;
  const list: { name: string; piece: string; x: number; y: number; w: number; side: number }[] = [];
  for (const p of places) {
    const who = [...new Set((people[p.id]?.people ?? []).flatMap((e) => e.who))].filter((n) => portraits[n] && !portraits[n].small).slice(0, 4), n = who.length;
    if (!n) continue;
    // `left` is the way to the left for whoever faces the wall
    const left = p.side > 0 ? 1 : -1, [top, half] = SIZES[p.id] ?? (p.plinth === LENS ? [2.3, 0.6] : [1.6, 0.45]);
    /** Some of them in rows, the first at the top left. `x` is the middle, or with `from` the edge nearest to the thing, and they go on from there to that side. */
    const hang = (some: string[], cols: number, w: number, feet: number, x: number, from = 0) => {
      const rows = Math.ceil(some.length / cols), wide = Math.min(cols, some.length) * (w + GAP) - GAP, mid = from ? x + from * (wide / 2) : x;
      some.forEach((name, k) => { const r = Math.floor(k / cols), here = Math.min(cols, some.length - r * cols); list.push({ name, piece: p.id, w, side: p.side, y: FLOOR + feet + (rows - 1 - r) * w * (TALL + 0.05), x: mid + left * ((here - 1) / 2 - (k % cols)) * (w + GAP) }); });
    };
    const fits = (start: number, w: number) => Math.max(1, Math.floor((OUT - start + GAP) / (w + GAP)));
    // beside the way into a room, to the right of it. Its name is to the left
    if (p.room) { const start = p.room.gate / 2 + 0.3, w = Math.min(0.5, Math.max(0.42, OUT - start)), cols = Math.min(n, fits(start, w)); hang(who, cols, w, n > cols * 2 ? 0.95 : n > cols ? 1.05 : 1.32, p.x - left * start, -left); continue; }
    // what is seen past the thing by whoever stands before it: the wall is about as far again behind it
    const start = Math.max(0.78, half * BEHIND + 0.12);
    if (p.side < 0 || start > 1.62) { const w = 0.46; hang(who, p.side < 0 ? Math.min(n, 2) : n, w, Math.min(2.95, Math.max(1.26, 1.6 + (top - 1.6) * BEHIND + 0.1)), p.x); continue; }
    // half of them to its left and half to its right, at the height of the eyes: like that they frame it. Round a lens they are higher, where the hoop bends away and no post is before them
    if (p.plinth === LENS) { const a = Math.ceil(n / 2), w = 0.38; hang(who.slice(0, a), a, w, 2.44, p.x + left * 0.98, left); if (n > a) hang(who.slice(a), a, w, 2.44, p.x - left * 0.98, -left); continue; }
    const a = Math.ceil(n / 2), pair = (OUT - start - GAP) / 2, w = Math.min(0.5, a > 1 && pair > 0.36 ? pair : OUT - start), cols = Math.min(a, fits(start - 0.001, w)), feet = a > cols ? 1.02 : 1.32;
    hang(who.slice(0, a), cols, w, feet, p.x + left * start, left); if (n > a) hang(who.slice(a), cols, w, feet, p.x - left * start, -left);
  }
  if (!list.length) return { hung: [], hanging: () => false, hang: async () => undefined, put: () => undefined, send: () => undefined };
  // one sheet for all of them: each cell is a portrait with two lines of text under it. Two channels are enough: a surface
  // reads how much of it is there from the second
  const CW = o.lite ? 128 : 256, PH = CW * 1.25, CH = Math.round(CW * TALL), ROWS = Math.ceil(list.length / COLS), W = COLS * CW, H = ROWS * CH;
  const all = new Uint8Array(W * H * 2), tex = new THREE.DataTexture(all, W, H, THREE.RGFormat);
  tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 8; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.needsUpdate = true;
  const desk = document.createElement('canvas'); desk.width = CW; desk.height = PH;
  const c = desk.getContext('2d', { willReadFrequently: true })!;
  const fit = (text: string, font: (px: number) => string, px: number, least: number) => { do { c.font = font(px); px -= 1; } while (px > least && c.measureText(text).width > CW - 8); };
  /**
   * What is drawn and not yet on the sheet. Each piece of it is handed to the graphics card by itself, a few to a picture:
   * the whole sheet is tens of megabytes, and handing all of it over for each portrait that arrives holds up the page.
   */
  const waiting: { at: THREE.Vector2; along: number; make: () => THREE.DataTexture }[] = [];
  /** Where along the hall the visitor was last seen, and whether the wall near them has been up once. */
  let from = 0, open = false;
  /** Take what is on the desk, as ink, to its place on the sheet. A picture handed over as plain numbers starts at the bottom. */
  const lift = (x: number, y: number, h: number, ink: (v: number) => number): THREE.DataTexture => {
    const from = c.getImageData(0, 0, CW, h).data, part = new Uint8ClampedArray(CW * h * 2);
    for (let r = 0; r < h; r++) for (let n = 0, a = (h - 1 - r) * CW * 4, b = r * CW * 2; n < CW; n++, a += 4, b += 2) part[b] = part[b + 1] = ink(from[a]);
    // kept here as well, for a graphics card that has lost its own copy
    for (let r = 0; r < h; r++) all.set(part.subarray(r * CW * 2, (r + 1) * CW * 2), ((H - y - h + r) * W + x) * 2);
    return new THREE.DataTexture(part, CW, h, THREE.RGFormat);
  };
  const add = (along: number, x: number, y: number, h: number, draw: () => void, ink: (v: number) => number) => {
    waiting.push({ along, at: new THREE.Vector2(x, H - y - h), make: () => { c.fillStyle = '#000'; c.fillRect(0, 0, CW, PH); draw(); return lift(x, y, h, ink); } });
  };
  /** The drawings that have not been sent for, and how many are on their way. */
  let wanted: { along: number; ask: () => void }[] = [], under = 0;
  /** Those that did not come. */
  let missing: typeof wanted = [];
  const again = new Again();
  /** Where along the hall the visitor is or is going, and whether those further off may come as well. */
  let place = 0, rest = false;
  /** A few at a time, and always the nearest to where the visitor is by then: someone who jumps to the far end does not wait for the hundred between. */
  const send = () => {
    while (under < 8) {
      let next = -1, best = rest ? Infinity : 16;
      wanted.forEach((w, i) => { const d = Math.abs(w.along - place); if (d < best) { best = d; next = i; } });
      if (next < 0) return;
      under++; wanted.splice(next, 1)[0].ask();
    }
  };
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], hung: Hung[] = [];
  list.forEach((d, i) => {
    const cx = (i % COLS) * CW, cy = Math.floor(i / COLS) * CH, k = CW / 256;
    add(d.x, cx, cy + PH, CH - PH, () => {
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
      fit(d.name, (px) => `700 ${px}px ${o.text}`, 31 * k, 13 * k); c.fillText(d.name, CW / 2, 28 * k);
      c.fillStyle = '#b4b4b4';
      fit(o.names[d.piece] ?? d.piece, (px) => `500 ${px}px ${o.text}`, 22 * k, 11 * k); c.fillText(o.names[d.piece] ?? d.piece, CW / 2, 60 * k);
    }, (v) => v);
    const img = new Image();
    // the drawing's paper counts as no ink at all and its darkest line as full ink
    let sent = false, slow = 0;
    /** It is no longer on its way: another can go. Also when no answer comes for a long time, or a few that hang would hold up all the others. */
    const over = () => { clearTimeout(slow); if (sent) { sent = false; under--; send(); } };
    img.onload = () => { over(); add(d.x, cx, cy, PH, () => c.drawImage(img, 0, 0, CW, PH), (v) => 255 - Math.max(0, Math.min(255, ((v - 16) * 255) / 216))); };
    const ask = () => { sent = true; slow = window.setTimeout(over, 10_000); img.src = `./people/${o.lite ? 'small/' : ''}${portraits[d.name].file}`; };
    // the line may be back in a while
    const one = { along: d.x, ask };
    img.onerror = () => { missing.push(one); again.failed(); over(); };
    wanted.push(one);
    // the wall faces the hall, so left and right are turned about for whoever stands in front of it
    const t = d.side, x0 = d.x + (t * d.w) / 2, x1 = d.x - (t * d.w) / 2, y0 = d.y, y1 = y0 + d.w * TALL, z = t * (HALF - 0.012), n = pos.length / 3;
    pos.push(x0, y0, z, x1, y0, z, x1, y1, z, x0, y1, z);
    const u0 = cx / W, u1 = (cx + CW) / W, v1 = 1 - cy / H, v0 = 1 - (cy + CH) / H;
    uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    hung.push({ piece: d.piece, side: t, x: d.x - d.w / 2, y: y0, w: d.w, h: d.w * TALL });
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x14171a, alphaMap: tex, transparent: true, roughness: 0.9, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
  mesh.frustumCulled = false;
  // before all else that can be seen through: the photographs of the pieces stand in front of the wall
  mesh.renderOrder = -1;
  /** Whether the graphics card has the sheet. Until then what comes is only put on it, which costs the card nothing. */
  let handed = false; tex.onUpdate = () => { handed = true; tex.onUpdate = null; };
  /** Before a picture for someone at `x` is drawn: hang what has come. Not while it is drawn, since the graphics card then has to answer first. */
  const put = (renderer: THREE.WebGLRenderer, x: number) => {
    if (!open) from = x;
    if (missing.length && again.now) { wanted.push(...missing); missing = []; }
    send();
    if (!waiting.length) return;
    again.came();
    // what hangs nearest the visitor first, for a few milliseconds and no longer. Longer while the still picture is in front of the hall
    from = x;
    waiting.sort((a, b) => Math.abs(a.along - from) - Math.abs(b.along - from));
    const until = performance.now() + (open ? 4 : 12);
    do {
      const part = waiting.shift()!;
      // the smaller copies of the sheet are worked out once, after the last of them
      const made = part.make();
      tex.mipmapsAutoUpdate = !waiting.length || performance.now() >= until;
      if (handed) renderer.copyTextureToTexture(made, tex, null, part.at);
    } while (!tex.mipmapsAutoUpdate);
  };
  const hanging = (near = Infinity) => { const some = waiting.some((w) => Math.abs(w.along - from) < near); if (!some) open = true; return some; };
  /** The wall round the visitor, as good as done before the hall is drawn at all. It is worked on a few milliseconds at a time, while other things are waited for. */
  const hang = async () => {
    const near = (x: { along: number }) => Math.abs(x.along - place) < 16;
    for (const until = performance.now() + 2500; !handed && performance.now() < until && (under || waiting.some(near)); ) {
      const t = performance.now();
      while (!handed && performance.now() - t < 5) { const n = waiting.findIndex(near); if (n < 0) break; waiting.splice(n, 1)[0].make(); }
      await new Promise((r) => setTimeout(r, 8));
    }
  };
  return { mesh, hung, hanging, hang, put, send: (at) => { if (at === undefined) rest = true; else place = at; send(); } };
}

/** The portrait that a ray from `o` along `d` lands on, if it reaches either long wall inside one. */
export function decalAt(hung: Hung[], o: THREE.Vector3, d: THREE.Vector3): Hung | undefined {
  if (Math.abs(d.z) <= 1e-4) return undefined;
  const side = Math.sign(d.z), t = (side * HALF - o.z) / d.z, x = o.x + d.x * t, y = o.y + d.y * t;
  return t > 0 ? hung.find((h) => h.side === side && x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) : undefined;
}
