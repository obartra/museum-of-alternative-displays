import { beforePlace, link, nameNow, setAddress } from './place';

/**
 * Steps that stay on the screen: going up to an object, a close-up of it, a page of words over it, the next object
 * of the hall. Each takes a place in the browser's history, so that the back key of a phone undoes it, one at a time.
 * A step with an address of its own names it. A step without one is soft: when the visitor goes on from it to
 * somewhere else its place is given back first, so that no press of the back key does nothing.
 */
const stack: { undo: () => void; soft: boolean; from: string }[] = [];
let after: (() => void) | undefined, back = false;
// the router asks about every change of address. Only the back key undoes a step, and a link never does
window.addEventListener('popstate', () => { back = true; setTimeout(() => { back = false; }, 0); }, true);

export function step(undo: () => void, name?: string): void {
  stack.push({ undo, soft: name === undefined, from: nameNow() });
  try { history.pushState({}, '', name === undefined ? location.href : new URL(link(name), document.baseURI).pathname + location.search + new URL(link(name), document.baseURI).hash); } catch { stack.pop(); return; }
  if (name !== undefined) setAddress(name);
}
/** Undo the last step, as the back key does. Says whether there was one. */
export function unstep(): boolean {
  if (!stack.length) return false;
  history.back();
  return true;
}
/** Whether the last step was one without an address. */
export const inside = (): boolean => !!stack.at(-1)?.soft;
/** Go on from here: first the soft steps are given back, then `then` runs. */
export function settled(then: () => void): void {
  let n = 0;
  while (stack.at(-1)?.soft) { stack.pop(); n++; }
  if (!n) return then();
  after = then;
  history.go(-n);
}
/** The screen is gone, and its steps with it. */
export const forget = (): void => { stack.length = 0; };

// a step with an address: the router asks before it draws the place that the back key led to
beforePlace(() => {
  const top = stack.at(-1);
  if (!back || after || !top || top.soft) return false;
  // forward again, or several steps at once: the place is drawn afresh
  if (nameNow() !== top.from) { forget(); return false; }
  stack.pop();
  top.undo();
  setAddress(nameNow());
  return true;
});
// a step without one: the address is as it was, and the router has nothing to say. This listens before the router does,
// which begins to when the first page is drawn
window.addEventListener('popstate', () => {
  if (after) { const then = after; after = undefined; then(); return; }
  if (stack.at(-1)?.soft) stack.pop()!.undo();
});
