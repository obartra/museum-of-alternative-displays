import { halls } from './data/halls';
import { pieces } from './data/pieces';
import { pending } from './hush';
import { said } from './i18n';
import { still } from './power';
import { inkOf, makersOf } from './still';
import { shared } from './three/shared';
import { sendEarly } from './three/walk/early';
import type { Gallery } from './three/walk/gallery';

/**
 * The one place where the page opens the 3D hall. Everything else of the page asks for it here, so that another way
 * of opening it, such as getting it ready behind the picture of the door, changes this file and no other.
 */
export interface Visitor {
  /** The object the visitor is in front of at this moment. They may go on to the next while the hall is still on its way. */
  at: () => string;
  day: boolean;
  /** The hall is in the page, behind the still picture, and is being got ready. Whoever leaves now puts it to rest. */
  onComing: (hall: Gallery) => void;
  /** The visitor stands in front of another object, or of none. */
  onWhere: (piece: string | undefined) => void;
  /** The object the visitor stands in front of was touched. */
  onTouched: (piece: string) => void;
}

const css = (name: string): string => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
/** Whether the visitor has been in the hall already, and it stands as they left it: then there is next to nothing to wait for. */
export const hallStands = (): boolean => !!shared.engine?.gallery?.seen;
const after = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
/** The graphics card gives itself back: call `then`, once. */
export const cardBack = (then: () => void): void => { shared.engine?.canvas.addEventListener('webglcontextrestored', then, { once: true }); };

/**
 * Bring the hall up in `into`, behind the still picture there, and answer once nothing in it will come up late. Where it is no
 * longer `wanted` by then, nothing is left there. Fails where 3D cannot start. See "How the hall gets ready" in docs/handbook.md.
 */
export async function openHall(into: HTMLElement, v: Visitor, wanted: () => boolean): Promise<Gallery | undefined> {
  const there = pending();
  let hall: Gallery | undefined, inside = false;
  try {
    // the picture first: on a slow line all the rest would hold up the one thing there is to look at
    const pic = into.querySelector<HTMLImageElement>('.view__still img');
    if (pic && !shared.engine?.gallery) await Promise.race([pic.decode().catch(() => undefined), after(2500)]);
    if (!wanted()) return;
    sendEarly(v.at(), v.day);
    const [{ prepareHall }] = await Promise.all([import('./three/walk/ahead'), document.fonts.load('16px "PT Mono"').catch(() => undefined)]);
    if (!wanted()) return;
    hall = await prepareHall({
      lights: v.day, start: v.at(), calm: still(), fixed: false,
      display: css('--display'), text: css('--text') || undefined,
      signs: halls.map((h) => ({ no: h.id, name: said.hall(h).name, ground: css(`--h${h.id}`), ink: inkOf(h.id) })),
      names: Object.fromEntries(pieces.map((p) => [p.id, said.piece(p).name])), makers: Object.fromEntries(pieces.map((p) => [p.id, makersOf(p.id)])),
      onWhere: (w) => { if (inside) v.onWhere(w.piece); }, onOpen: v.onTouched, onLook: v.onTouched,
      onRelease: () => undefined, onTouch: () => undefined,
    }, into, wanted);
    if (!hall) { if (wanted()) throw new Error('the hall did not come up'); return; }
    v.onComing(hall);
    for (let id: string | undefined; wanted() && id !== v.at(); ) {
      id = v.at();
      if (id && hall.where.piece !== id) hall.goPiece(id, true);
      await hall.whole(id);
    }
    if (!wanted()) return;
    if (hall.lost) throw new Error('the webgl context is away');
    inside = true;
    hall.enter();
    return hall;
  } catch (err) {
    if (hall && into.contains(hall.canvas)) hall.rest();
    throw err;
  } finally { there(); }
}

/**
 * How a visitor is carried from one object to the next: the next view fades in over the one before (`LEAN` in gallery.ts).
 * Os has not chosen among the seven ways on the branch demo/next-movement: another one goes here.
 */
export const carry = (hall: Gallery, to: string, o: { cut?: boolean; stand?: { wide?: number; aim?: number } } = {}): void => hall.goPiece(to, o.cut, o.stand);

/** What the hall keeps to itself and the page needs to go from close up to close up. Asked for in docs/interface.md. */
type Inside = { letClose(): void; close?: { t: number } };
/**
 * Step up to an object, as soon as its model is there. Its file may be held up by the line: then it is asked for again until it comes, for as
 * long as the visitor is still there and wants to.
 */
export async function stepUpTo(hall: Gallery, id: string, wanted: () => boolean = () => true): Promise<void> {
  while (wanted()) {
    try { return await hall.stepUp(id); } catch { /* it has not come */ }
    await Promise.race([after(5000), new Promise((done) => window.addEventListener('online', done, { once: true }))]);
  }
}
/** How long the view that is left can still be seen, in milliseconds, and how far it slides meanwhile, in widths of the picture: as `LEAN` in gallery.ts has it. */
const FADE = 450, SLIDE = 0.12;
const leftIn = (hall: Gallery) => hall.canvas.parentElement?.querySelector<HTMLCanvasElement>('.view__left') ?? undefined;
/** Let the view that was left go, on the way on, on the way back, or on the spot. */
function letGo(left: HTMLCanvasElement, way: number): void {
  left.dataset.going = 'yes';
  if (still()) return left.remove();
  void left.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${way * SLIDE * 100}%)` }], { duration: FADE, easing: 'cubic-bezier(.2, .7, .4, 1)', fill: 'forwards' }).finished.catch(() => undefined).then(() => left.remove());
}
/** The visitor has turned to something else while the next close view was on its way: nothing of the one before stays over it. */
export function clearLeft(hall: Gallery): void { const left = leftIn(hall); if (left && !left.dataset.going) letGo(left, 0); }
/**
 * From close up to one object to close up to another, in one movement: the close view of the next fades in over the view that is
 * left, which stays as it is until the model of the next is there. `wanted` says whether the visitor still wants to go there by then,
 * and `there` sets the eye before the first picture of it. Answers whether the visitor has arrived.
 */
export async function carryClose(hall: Gallery, to: string, o: { back: boolean; stand?: { wide?: number; aim?: number }; wanted: () => boolean; there: () => void }): Promise<boolean> {
  const inside = hall as unknown as Inside, live = hall.canvas;
  let left = leftIn(hall);
  // whoever presses again before the next one is there still sees the first one, and that stays
  if (!left || left.dataset.going) {
    const was = left;
    left = document.createElement('canvas'); left.className = 'view__left'; left.width = live.width; left.height = live.height;
    const c = left.getContext('2d')!;
    // the canvas holds a picture only until the page is next shown: so it is drawn again and copied in the same breath
    hall.step(0, true); c.drawImage(live, 0, 0);
    if (was) { c.globalAlpha = Number(getComputedStyle(was).opacity); c.drawImage(was, 0, 0, left.width, left.height); was.remove(); }
    live.after(left);
  }
  // behind it the visitor stands in front of the next one at once, so that its model is the first to be made
  inside.letClose(); hall.goPiece(to, true, o.stand);
  const seen = left;
  // on a bad line the view that was left does not stay for ever: the visitor sees the next one from in front of it, and steps up when it is there
  const late = setTimeout(() => { if (o.wanted() && !seen.dataset.going) letGo(seen, 0); }, 4000);
  await stepUpTo(hall, to, o.wanted).finally(() => clearTimeout(late));
  if (!o.wanted()) return false;
  if (seen.dataset.going) { o.there(); return true; }
  if (inside.close) inside.close.t = 1;
  o.there();
  hall.step(0, true);
  letGo(left, o.back ? 1 : -1);
  return true;
}
