import at from './data/stand-plate.json';
import signs from './data/stand-signs.json';
import { roomText, signText } from './door-signs';
import { hallById } from './data/halls';
import { pieceById, pieces } from './data/pieces';
import { people } from './data/people';
import { esc } from './html';
import { comma, said } from './i18n';
import { standPic, type Shape } from './lights';
import { heed, placeOf } from './three/walk/plan';

/**
 * The picture that stands where the hall will be, until it is there. It was taken from where the visitor will stand,
 * with the same light (scripts/stands.mjs), and takes in more than any window shows. Here it is cut to what the lens
 * of the hall takes in, in a window of this shape, so that the hall can come up in its place unseen.
 */
const tan = (deg: number): number => Math.tan((deg * Math.PI) / 180);
/** Half of the height each picture takes in, at one metre, and its shape. */
const TAKEN: Record<Shape, { half: number; aspect: number }> = { tall: { half: tan(37), aspect: 640 / 964 }, wide: { half: tan(25), aspect: 2 } };
/** Half of the height that the hall shows in a window of this shape, at one metre: as `resize` in src/three/walk/gallery.ts has it. */
const shown = (aspect: number): number => Math.min(Math.max(tan(25), Math.min(tan(37), 0.5 / aspect)), 1.11 / aspect);
/** The same before this piece, which is looked at more closely where it is small, and how much of it the picture takes in. The tall one is taken without looking closer, since a narrow window shows more above and below. */
const before = (id: string, half: number, aspect: number): number => { const p = placeOf(id); return half / (p ? heed(p, half, aspect) : 1); };
/** A window taller than this shows more above and below than the wide picture has. */
export const shapeFor = (box: HTMLElement): Shape => (box.clientWidth / Math.max(1, box.clientHeight) < 1.07 ? 'tall' : 'wide');

/** The second line of a plate: the first people named for the object as its makers, and its year. */
export function makersOf(id: string): string {
  const p = pieceById(id)!, who = people[id]?.people.find((e) => !e.aside)?.who ?? [], year = said.piece(p).yearText ?? String(p.year);
  return [who.length > 3 ? `${who.slice(0, 2).join(comma())} +${who.length - 2}` : who.join(comma()), year].filter(Boolean).join(comma());
}
/** The ink that reads on each hall's enamel, as the stylesheet has it. */
export const inkOf = (hall: number): string => (hall === 4 || hall === 5 ? '#14171a' : '#ffffff');

const pad = document.createElement('canvas').getContext('2d')!;
/** The words on the plate of the block, as `label` in src/three/walk/stands.ts sets them. */
function plate(id: string, shape: Shape): string {
  const css = getComputedStyle(document.documentElement), display = css.getPropertyValue('--display').trim(), face = css.getPropertyValue('--text').trim() || display;
  const text = said.piece(pieceById(id)!).name.toLocaleUpperCase(), ink = inkOf(hallById(pieceById(id)!.hall).id), mid = 53;
  const fits = (line: string, size: number) => { pad.font = `800 ${size}px ${display}`; return pad.measureText(line).width <= 468; };
  let size = 70, lines = [text];
  while (size > 46 && !fits(text, size)) size -= 2;
  if (!fits(text, size)) {
    const words = text.split(' '), off = (i: number) => Math.abs(words.slice(0, i).join(' ').length - text.length / 2);
    let best = 1;
    for (let i = 1; i < words.length; i++) if (off(i) < off(best)) best = i;
    lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')].filter(Boolean);
    size = 44;
    while (size > 26 && !lines.every((l) => fits(l, size))) size -= 2;
  }
  let line = makersOf(id);
  pad.font = `700 30px ${face}`;
  while (line.length > 8 && pad.measureText(line).width > 460) line = `${line.slice(0, line.lastIndexOf(' ', line.length - 3)).replace(/[,.]$/, '')} …`;
  const [x0, y0, x1, y1] = (at[shape] as Record<string, number[]>)[id] ?? at[shape].usual;
  return `<svg class="stand__plate" viewBox="0 0 512 152" preserveAspectRatio="none" style="left:${x0}%;top:${y0}%;width:${x1 - x0}%;height:${y1 - y0}%" fill="${ink}" text-anchor="middle" aria-hidden="true">${lines.map((l, i) => `<text x="256" y="${mid + 3 + (i - (lines.length - 1) / 2) * size * 0.95}" dominant-baseline="central" font-size="${size}">${esc(l)}</text>`).join('')}<text class="stand__who" x="256" y="126" dominant-baseline="central" font-size="30">${esc(line)}</text></svg>`;
}

type Hung = [x: number, y: number, w: number, h: number, seen: number[][], room?: string];
/** The names on the signs behind the object, that of the hall and those over the doorways of rooms, as far as the object leaves them in view. */
const wallSigns = (id: string, shape: Shape): string => ((signs as unknown as Record<string, Partial<Record<Shape, Hung[]>>>)[id]?.[shape] ?? []).map(([x, y, w, h, seen, room], i) => (
  `<svg class="stand__sign" viewBox="0 0 1152 320" preserveAspectRatio="none" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-hidden="true"><clipPath id="stand-seen-${i}">${seen.map(([a, b, top, foot]) => `<rect x="${a * 19.2}" y="${top * 3.2}" width="${(b - a) * 19.2}" height="${(foot - top) * 3.2}"/>`).join('')}</clipPath><g clip-path="url(#stand-seen-${i})">${room ? roomText(room) : signText(pieceById(id)!.hall)}</g></svg>`)).join('');

/** Cut the picture to what the hall shows in this window. */
export function fitStand(frame: HTMLElement): void {
  const id = frame.querySelector('img')!.dataset.stand!, box = frame.parentElement!, W = box.clientWidth, H = Math.max(1, box.clientHeight), kind = TAKEN[frame.dataset.shape as Shape];
  const high = Math.max(((frame.dataset.shape === 'wide' ? before(id, kind.half, kind.aspect) : kind.half) / before(id, shown(W / H), W / H)) * H, W / kind.aspect, H);
  frame.style.height = `${high}px`; frame.style.width = `${high * kind.aspect}px`;
}
/** Put the picture of the place in front of this object into its frame. */
export function drawStand(frame: HTMLElement, id: string, alt: string): void {
  const shape = shapeFor(frame.parentElement!), img = frame.querySelector('img')!;
  frame.dataset.shape = shape;
  if (img.dataset.stand !== id || img.dataset.shape !== shape) { img.dataset.stand = id; img.dataset.shape = shape; img.src = standPic(id, shape); }
  img.alt = alt;
  // lettered again when the object, the shape or the language is another
  const mark = `${id} ${shape} ${document.documentElement.lang}`;
  if (frame.dataset.lettered !== mark) { frame.dataset.lettered = mark; frame.querySelectorAll('svg').forEach((e) => e.remove()); frame.insertAdjacentHTML('beforeend', wallSigns(id, shape) + (placeOf(id)?.room ? '' : plate(id, shape))); }
  fitStand(frame);
}
/**
 * The plate at the top of the screen has one height for every object, so that the picture under it never changes its own. A name too
 * long for one line is set smaller, and the height is that of the fullest plate there is then. `long` says which names those are.
 */
let evened = '';
const long = new Set<string>();
export function evenPlates(html: (id: string) => string, now: string): void {
  const root = document.documentElement, key = `${root.lang} ${innerWidth}x${innerHeight} ${getComputedStyle(root).fontSize}`, top = document.querySelector('.scr--hall .scr__top');
  if (!top) return;
  // on a phone held upright the sheet is as high as what stands on it, and only a name too long for one line is set smaller
  if (root.classList.contains('is-phone') && top.parentElement!.classList.contains('scr--film')) {
    const plate = top.querySelector<HTMLElement>('.plate')!, title = plate.querySelector<HTMLElement>('.plate__title')!;
    evened = ''; plate.classList.remove('plate--long');
    plate.classList.toggle('plate--long', title.offsetHeight > parseFloat(getComputedStyle(title).lineHeight) * 1.5);
    return;
  }
  if (evened !== key) {
    evened = key; long.clear();
    root.style.removeProperty('--plate-high');
    const pad = document.createElement('div');
    pad.className = 'scr__top plates'; pad.setAttribute('aria-hidden', 'true');
    pad.innerHTML = pieces.map((p) => html(p.id)).join('');
    top.after(pad);
    const all = [...pad.children].map((e) => e as HTMLElement), titles = all.map((e) => e.querySelector<HTMLElement>('.plate__title')!), line = Math.min(...titles.map((e) => e.offsetHeight));
    titles.map((e) => e.offsetHeight > line * 1.5).forEach((over, i) => { if (over) { long.add(pieces[i].id); all[i].classList.add('plate--long'); } });
    root.style.setProperty('--plate-high', `${Math.max(...all.map((e) => Math.ceil(e.getBoundingClientRect().height)))}px`);
    pad.remove();
  }
  top.querySelector('.plate')?.classList.toggle('plate--long', long.has(now));
}
