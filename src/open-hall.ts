import { halls } from './data/halls';
import { pieces } from './data/pieces';
import { said } from './i18n';
import { still } from './power';
import { inkOf, makersOf } from './still';
import { shared } from './three/shared';
import type { Gallery, GalleryOptions } from './three/walk/gallery';

/**
 * The one place where the page opens the 3D hall. Everything else of the page asks for it here, so that another way
 * of opening it, such as getting it ready behind the picture of the door, changes this file and no other.
 */
export interface Visitor {
  /** The object to begin in front of. */
  start: string;
  day: boolean;
  /** The visitor stands in front of another object, or of none. */
  onWhere: (piece: string | undefined) => void;
  /** The object the visitor stands in front of was touched. */
  onTouched: (piece: string) => void;
}

const css = (name: string): string => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
/** Whether the hall is standing already, got ready in time or as the visitor left it: then there is nothing to wait for. */
export const hallStands = (): boolean => !!shared.engine?.gallery;

const code = () => import('./three/walk/gallery');
const hallFor = (v: Visitor): GalleryOptions => ({
  lights: v.day, start: v.start, calm: still(), fixed: false,
  // a phone or a tablet has a lighter hall. A computer has the whole of it, however small its window
  lite: matchMedia('(pointer: coarse)').matches,
  display: css('--display'), text: css('--text') || undefined,
  signs: halls.map((h) => ({ no: h.id, name: said.hall(h).name, ground: css(`--h${h.id}`), ink: inkOf(h.id) })),
  names: Object.fromEntries(pieces.map((p) => [p.id, said.piece(p).name])), makers: Object.fromEntries(pieces.map((p) => [p.id, makersOf(p.id)])),
  onWhere: (w) => v.onWhere(w.piece), onOpen: v.onTouched, onLook: v.onTouched,
  onRelease: () => undefined, onTouch: () => undefined,
});
/** The shaders of a hall are built once, whoever asked for it first. */
const warming = new WeakMap<Gallery, Promise<void>>();
const warm = (hall: Gallery): Promise<void> => { const w = warming.get(hall) ?? hall.warm(); warming.set(hall, w); return w; };

/** Counts the visitors who have asked to come in. Whoever gets the hall ready lets go of it as soon as somebody does. */
let entries = 0, preparing = false;
/**
 * Get the hall ready while the visitor is still somewhere else, such as at the door, so that they walk straight into it. It comes up
 * in a box that nobody sees or touches, and stands still there once it is whole. Whoever comes in earlier takes it over as far as it is.
 * The branch perf/hall has a `prepareHall` that does this in smaller pieces: once it is merged, it takes the place of the lines in `try`.
 */
export async function prepareHall(start: string, day: () => boolean): Promise<void> {
  if (preparing || hallStands()) return;
  preparing = true;
  const mine = entries, free = () => mine === entries && !document.hidden;
  const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));
  try {
    const [{ openGallery }] = await Promise.all([code(), document.fonts.load('16px "PT Mono"').catch(() => undefined)]);
    await pause(100);
    if (!free() || hallStands()) return;
    const box = document.createElement('div');
    box.className = 'hall-ahead'; box.inert = true; box.setAttribute('aria-hidden', 'true');
    document.body.append(box);
    const hall = openGallery(hallFor({ start, day: day(), onWhere: () => undefined, onTouched: () => undefined }));
    hall.attach(box);
    await warm(hall);
    if (!free()) return;
    hall.start();
    await hall.whole();
    if (mine === entries) hall.stop();
  } catch (err) { console.warn('the hall could not be got ready early', err); } finally { preparing = false; }
}

/**
 * Bring the hall up in `into`, and answer once nothing in it will come up late. Where it is no longer `wanted` by
 * then, nothing is left there. Fails where 3D cannot start.
 */
export async function openHall(into: HTMLElement, v: Visitor, wanted: () => boolean): Promise<Gallery | undefined> {
  entries++;
  const [{ openGallery }] = await Promise.all([code(), document.fonts.load('16px "PT Mono"').catch(() => undefined)]);
  if (!wanted()) return;
  const hall = openGallery(hallFor(v));
  hall.attach(into);
  document.querySelector('.hall-ahead')?.remove();
  await warm(hall);
  if (!wanted()) return;
  if (!document.hidden) hall.start();
  // the model of the object the visitor begins in front of, and the pictures of the others
  await hall.whole();
  return wanted() ? hall : undefined;
}

/**
 * How a visitor is carried from one object to the next: the next view fades in over the one before (`LEAN` in gallery.ts).
 * Os has not chosen among the seven ways on the branch demo/next-movement: another one goes here.
 */
export const carry = (hall: Gallery, to: string, o: { cut?: boolean; stand?: { wide?: number; aim?: number } } = {}): void => hall.goPiece(to, o.cut, o.stand);

/** What the hall keeps to itself and the page needs to go from close up to close up. Asked for in docs/interface.md. */
type Inside = { letClose(): void; close?: { t: number }; stands: { tick: number; stands: { place: { id: string }; state: string }[] } };
/**
 * Step up to an object. On a phone only a few models run at once, and those nearest the visitor keep their place: someone who
 * looks at an object stands back from it, and so nearer to the ones behind them, and it could be left without a model for good.
 * So the others are asked to make room first. The branch perf/hall puts that right in `choose` of stands.ts. Then this is only `stepUp`.
 */
export async function stepUpTo(hall: Gallery, id: string, wanted: () => boolean = () => true): Promise<void> {
  const { stands } = hall as unknown as Inside;
  for (let tries = 0; ; tries++) {
    if (!stands.stands.some((s) => s.place.id === id && s.state === 'live')) {
      for (const s of stands.stands) if (s.place.id !== id && s.state === 'live') s.state = 'leaving';
      stands.tick = 0;
    }
    try { return await hall.stepUp(id); } catch (err) { if (tries > 4) throw err; if (!wanted()) return; }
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
  await stepUpTo(hall, to, o.wanted);
  if (!o.wanted()) return false;
  if (inside.close) inside.close.t = 1;
  o.there();
  hall.step(0, true);
  letGo(left, o.back ? 1 : -1);
  return true;
}
