import { now } from '../sims/draw';
import { COLS, ROWS, type Clock, type Side, board, places, turned } from './lay';
import { edition } from './edition';
import { stills } from './stills';

/**
 * The visitor's own time on the still pictures: of the pieces on their stands, of the view in front of each in the hall, and of the hall from its door.
 * The files show every clock without its hours and minutes, so that no page ever shows a wrong time, and beside each lies a file with the figures.
 * They are put together here as soon as a picture is on the page, and again when the minute changes. A picture that is not near the window waits until it is.
 */
interface Face {
  /** The file it was asked for, and its size as a share of the one the table is for. */
  url: string; k: number; wide?: number; day: boolean; clocks: Clock[];
  /** What the page had written in it, and what it has now. When that is another picture, the page has moved on. */
  src: string; set: string; now: string;
  /** How wide it was on the page, in dots of the screen, when its file was chosen. */
  broad: number;
  /** The time it shows. */
  said?: string; blob?: string; busy?: boolean;
}
const faces = new Map<HTMLImageElement, Face>();
const NAME = /\/(posters|stands|door)(?:\/([a-z0-9-]+))?-(day|night)-(\w+)\.webp\?(\w+)$/;

/** A picture has come to the page. */
export function meet(img: HTMLImageElement): void {
  const url = img.currentSrc || img.src, old = faces.get(img);
  if (old?.blob === url) return;
  if (old) forget(img, old);
  const m = NAME.exec(url);
  // one without the mark of these tables may be from before them, and shows the time it was taken at
  if (!m || m[5] !== edition) return;
  const [, kind, id, light, size] = m, clocks = stills[kind === 'door' ? kind : kind === 'stands' ? `${id}.${size}` : id];
  if (!clocks?.length) return;
  // two of them are kept at two sizes, and the table is for the larger one
  faces.set(img, { url, broad: img.getBoundingClientRect().width * devicePixelRatio, ...(kind === 'stands' ? { k: 1 } : { k: Number(size) / (kind === 'door' ? 1600 : 760), wide: Number(size) }), day: light === 'day', clocks, src: img.src, set: img.srcset, now: img.src });
  tend();
}
function forget(img: HTMLImageElement, face: Face): void {
  delete img.dataset.time;
  faces.delete(img);
  // it may still be the ground on which the picture in the other light comes up
  const { blob } = face; if (blob) setTimeout(() => URL.revokeObjectURL(blob), 60_000);
}

/** Put back what the page had written in it. When that has come, it is met again. */
function again(img: HTMLImageElement, face: Face): void { forget(img, face); if (face.set) img.srcset = face.set; img.src = face.src; }

/** How many are set at once: one that does not come may not hold up the others. */
const LANES = 3, LONG = 12_000;
let going = 0;
/** Set the clocks that are near the window and do not show this minute, those in sight first. */
function tend(): void {
  if (document.hidden) return;
  for (let next: [HTMLImageElement, Face] | undefined; going < LANES && (next = due()); ) {
    const [img, face] = next, time = now().hhmmss;
    going++; face.busy = true;
    void set(img, face, time).then(() => { face.busy = false; }, () => { /* the line may be back in a while: until then it shows no time */ setTimeout(() => { face.busy = false; }, 15_000); }).finally(() => { going--; tend(); });
  }
}
function due(): [HTMLImageElement, Face] | undefined {
  const time = now().hhmm; let near: [HTMLImageElement, Face] | undefined;
  for (const [img, face] of faces) {
    if (!img.isConnected) { forget(img, face); continue; }
    if (face.busy || face.said === time || img.src !== face.now) continue;
    const box = img.getBoundingClientRect();
    // one that is there for paper only has no place in the window, and keeps time as well. Any other without one is hidden behind the hall
    if (!box.width) { if (img.matches('.on-paper, .print-picture, .print-picture *')) return [img, face]; continue; }
    // the window has grown: the browser may want the larger file by now
    if (face.set && face.wide! < box.width * devicePixelRatio && face.broad * 1.2 < box.width * devicePixelRatio) { again(img, face); continue; }
    if (box.bottom > 0 && box.top < innerHeight) return [img, face];
    if (box.bottom > -innerHeight && box.top < 2 * innerHeight) near ??= [img, face];
    // further off it goes back to showing none, so that nobody comes upon an old one
    else if (face.blob) again(img, face);
  }
  return near;
}
setInterval(() => { if (faces.size) tend(); }, 1000);
document.addEventListener('visibilitychange', () => tend());
let moved = 0;
addEventListener('scroll', () => { if (faces.size) moved ||= requestAnimationFrame(() => { moved = 0; tend(); }); }, { passive: true, capture: true });

const read = async (url: string): Promise<HTMLImageElement> => {
  const img = new Image(); img.src = url;
  let late = 0;
  try { await Promise.race([img.decode(), new Promise((_, no) => { late = window.setTimeout(() => no(new Error(url)), LONG); })]); } catch (err) { img.src = ''; throw err; } finally { clearTimeout(late); }
  return img;
};
const flat = (img: HTMLImageElement): [HTMLCanvasElement, CanvasRenderingContext2D] => {
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
  const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(img, 0, 0);
  return [c, g];
};

async function set(img: HTMLImageElement, face: Face, time: string): Promise<void> {
  const { url, clocks, k } = face, high = clocks.some((c) => c.rows > 0);
  const [under, over] = await Promise.all([read(url), high ? read(url.replace('.webp', '-time.webp')) : undefined]);
  const [canvas, g] = flat(under), strip = over && flat(over)[1].getImageData(0, 0, over.naturalWidth, over.naturalHeight);
  for (const c of clocks) {
    if (strip && c.sides[0]?.grid) signs(g, strip, c.sides[0], board(time), k);
    if (strip) for (const { cell, x, y, w, h } of places(c, 0, time)) change(g, strip, cell.map((v) => v * k), x * k, y * k, w * k, h * k, c.paint?.[face.day ? 'day' : 'night'][0]);
    turned(c, 0, time).forEach(({ from, to, wide }, i) => hand(g, from.map((v) => v * k), to.map((v) => v * k), wide * k, c.hands!.ink[face.day ? 'day' : 'night'][i]));
  }
  const file = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.93));
  // it may show something else by now, or be about to
  if (!file) throw new Error(url);
  if (faces.get(img) !== face || img.src !== face.now) return;
  const was = face.blob, next = URL.createObjectURL(file);
  // only when it can be painted at once does it take the place of the one before, or there would be nothing for a moment
  await read(next);
  if (faces.get(img) !== face || img.src !== face.now) return URL.revokeObjectURL(next);
  img.decoding = 'sync'; face.blob = next; face.said = img.dataset.time = time.slice(0, 5);
  // the words of the page about its width stay true
  if (img.srcset) img.srcset = `${face.blob} ${face.wide}w`;
  img.src = face.now = face.blob;
  if (was) setTimeout(() => URL.revokeObjectURL(was), 60_000);
}

/** The strip between its dots, as shares of the whole range. Grey is no change, and small changes are drawn out: see `keep` in scripts/clocks.py. */
const between = (strip: ImageData) => {
  const { data, width: W, height: H } = strip, at = (i: number, j: number, c: number) => { const e = data[(Math.min(H - 1, Math.max(0, j)) * W + Math.min(W - 1, Math.max(0, i))) * 4 + c] / 127.5 - 1; return e * Math.abs(e); };
  return (u: number, v: number, c: number) => { const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j; return (at(i, j, c) * (1 - fu) + at(i + 1, j, c) * fu) * (1 - fv) + (at(i, j + 1, c) * (1 - fu) + at(i + 1, j + 1, c) * fu) * fv; };
};
/** Lay the signs of a board on the picture. */
function signs(g: CanvasRenderingContext2D, strip: ImageData, side: Side, which: Uint8Array, k: number): void {
  const [a, b, c, d, e, f, p, q, r] = side.grid!, [sx, sy, sw, sh] = side.sign!.map((v) => v * k), W = g.canvas.width, H = g.canvas.height, img = g.getImageData(0, 0, W, H), to = img.data, from = between(strip);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = (i + 0.5) / k, y = (j + 0.5) / k, z = p * x + q * y + r, u = (a * x + b * y + c) / z, v = (d * x + e * y + f) / z;
    if (u <= 0 || v <= 0 || u >= COLS || v >= ROWS) continue;
    const s = which[Math.floor(v) * COLS + Math.floor(u)], n = (j * W + i) * 4;
    if (s) for (let o = 0; o < 3; o++) to[n + o] += 255 * from(sx + (s + (u % 1)) * sw - 0.5, sy + (v % 1) * sh - 0.5, o);
  }
  g.putImageData(img, 0, 0);
}
/** Lay one part of the strip on the picture. */
function change(g: CanvasRenderingContext2D, strip: ImageData, [sx, sy, sw, sh]: number[], x: number, y: number, w: number, h: number, paint?: number[] | null): void {
  const x0 = Math.max(0, Math.ceil(x - 0.5)), y0 = Math.max(0, Math.ceil(y - 0.5)), x1 = Math.min(g.canvas.width, Math.floor(x + w + 0.5)), y1 = Math.min(g.canvas.height, Math.floor(y + h + 0.5));
  if (x1 <= x0 || y1 <= y0) return;
  const part = g.getImageData(x0, y0, x1 - x0, y1 - y0), to = part.data, from = between(strip);
  for (let j = y0; j < y1; j++) {
    const v = sy + ((j + 0.5 - y) / h) * sh - 0.5;
    for (let i = x0; i < x1; i++) {
      const u = sx + ((i + 0.5 - x) / w) * sw - 0.5, n = ((j - y0) * (x1 - x0) + i - x0) * 4;
      for (let c = 0; c < 3; c++) to[n + c] += (paint ? 255 * paint[c] - to[n + c] : 255) * from(u, v, c);
    }
  }
  g.putImageData(part, x0, y0);
}
function hand(g: CanvasRenderingContext2D, [ax, ay]: number[], [bx, by]: number[], wide: number, ink: number[]): void {
  const x0 = Math.floor(Math.min(ax, bx) - wide - 1), y0 = Math.floor(Math.min(ay, by) - wide - 1), w = Math.ceil(Math.max(ax, bx) + wide + 1) - x0, h = Math.ceil(Math.max(ay, by) + wide + 1) - y0;
  const part = g.getImageData(x0, y0, w, h), dx = bx - ax, dy = by - ay, long = dx * dx + dy * dy;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const px = x0 + i + 0.5 - ax, py = y0 + j + 0.5 - ay, t = Math.min(1, Math.max(0, (px * dx + py * dy) / long)), much = Math.min(1, Math.max(0, wide / 2 + 0.5 - Math.hypot(px - dx * t, py - dy * t))) * Math.min(1, wide);
    for (let c = 0; c < 3; c++) part.data[(j * w + i) * 4 + c] += 255 * ink[c] * much;
  }
  g.putImageData(part, x0, y0);
}
