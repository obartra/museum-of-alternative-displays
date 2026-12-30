import { halls } from './data/halls';
import { pieces } from './data/pieces';
import { said } from './i18n';
import { still } from './power';
import { inkOf, makersOf } from './still';
import { shared } from './three/shared';
import type { Gallery } from './three/walk/gallery';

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
/** Whether the hall is standing already, as the visitor left it: then there is nothing to wait for. */
export const hallStands = (): boolean => !!shared.engine?.gallery;

/** The first second of the hall, before anyone sees it: a lens turns to whoever stands in front of it. The pictures are taken after the same four steps (scripts/stands.mjs). */
const firstSecond = (hall: Gallery): void => { for (let i = 0; i < 4; i++) hall.step(0.25); };
/** The ring and the posts of the magnifying lenses, if there is one to be seen: they come in a file of their own. A line that hangs is not waited for. */
const lens = async (): Promise<unknown> => Promise.race([(await import('./three/lens')).lensReady(), new Promise((done) => setTimeout(done, 5000))]);

/**
 * Bring the hall up in `into`, and answer once nothing in it will come up late. Where it is no longer `wanted` by
 * then, nothing is left there. Fails where 3D cannot start.
 */
export async function openHall(into: HTMLElement, v: Visitor, wanted: () => boolean): Promise<Gallery | undefined> {
  const [{ openGallery }] = await Promise.all([import('./three/walk/gallery'), document.fonts.load('16px "PT Mono"').catch(() => undefined)]);
  if (!wanted()) return;
  const was = shared.engine?.gallery;
  const hall = openGallery({
    lights: v.day, start: v.start, calm: still(), fixed: false,
    // a phone or a tablet has a lighter hall. A computer has the whole of it, however small its window
    lite: matchMedia('(pointer: coarse)').matches,
    display: css('--display'), text: css('--text') || undefined,
    signs: halls.map((h) => ({ no: h.id, name: said.hall(h).name, ground: css(`--h${h.id}`), ink: inkOf(h.id) })),
    names: Object.fromEntries(pieces.map((p) => [p.id, said.piece(p).name])), makers: Object.fromEntries(pieces.map((p) => [p.id, makersOf(p.id)])),
    onWhere: (w) => v.onWhere(w.piece), onOpen: v.onTouched, onLook: v.onTouched,
    onRelease: () => undefined, onTouch: () => undefined,
  });
  hall.attach(into);
  // nothing moves before it can be seen, so that the hall comes up just as it is in the picture before it
  hall.setPaused(true);
  if (hall !== was) { await hall.warm(); if (!wanted()) return; }
  if (!document.hidden) hall.start();
  if (hall !== was) { await hall.whole(); await lens(); }
  if (!wanted()) return;
  hall.setPaused(false); firstSecond(hall); hall.setPaused(still());
  return hall;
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
