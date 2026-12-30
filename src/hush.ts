/**
 * What the visitor is waiting for comes before what they may want later. A page that is bringing up its model or the hall
 * says so here, and whatever fetches ahead, above all the worker that keeps the museum on the device, waits until it is there.
 */
let busy = 0;
const waiting: (() => void)[] = [];
/** Something the visitor is waiting for is on its way. Call what this returns once it is there, or has failed. */
export function pending(): () => void {
  let over = false;
  busy++;
  return () => { if (over) return; over = true; if (--busy === 0) waiting.splice(0).forEach((go) => go()); };
}
/** Resolves when nobody waits for anything, and after `most` milliseconds in any case. */
export const lull = (most: number): Promise<void> => new Promise((done) => { if (!busy) done(); else { waiting.push(done); setTimeout(done, most); } });
