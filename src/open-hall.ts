import { halls } from './data/halls';
import { people } from './data/people';
import { pieces } from './data/pieces';
import { comma, said } from './i18n';
import { still } from './power';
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
/** The ink that reads on each hall's enamel, as the stylesheet has it. */
const DARK_INK = [4, 5];
/** The second line of each plate: the first people named for the object as its makers, and its year. */
const makers = (): Record<string, string> => Object.fromEntries(pieces.map((p) => {
  const who = people[p.id]?.people.find((e) => !e.aside)?.who ?? [], year = said.piece(p).yearText ?? String(p.year);
  return [p.id, [who.length > 3 ? `${who.slice(0, 2).join(comma())} +${who.length - 2}` : who.join(comma()), year].filter(Boolean).join(comma())];
}));

/** Whether the hall is standing already, as the visitor left it: then there is nothing to wait for. */
export const hallStands = (): boolean => !!shared.engine?.gallery;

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
    signs: halls.map((h) => ({ no: h.id, name: said.hall(h).name, ground: css(`--h${h.id}`), ink: DARK_INK.includes(h.id) ? '#14171a' : '#ffffff' })),
    names: Object.fromEntries(pieces.map((p) => [p.id, said.piece(p).name])), makers: makers(),
    onWhere: (w) => v.onWhere(w.piece), onOpen: v.onTouched, onLook: v.onTouched,
    onRelease: () => undefined, onTouch: () => undefined,
  });
  hall.attach(into);
  if (hall !== was) { await hall.warm(); if (!wanted()) return; }
  if (!document.hidden) hall.start();
  if (hall !== was) await hall.whole();
  return wanted() ? hall : undefined;
}

/**
 * How a visitor is carried from one object to the next. Os has not chosen among the seven ways on the branch
 * demo/next-movement: another one goes here.
 */
export const carry = (hall: Gallery, to: string, o: { cut?: boolean; stand?: { wide?: number; aim?: number } } = {}): void => hall.goPiece(to, o.cut, o.stand);
