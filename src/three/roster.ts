/// <reference types="vite/client" />
import type { Built } from './kit';
import { files, halls } from 'virtual:models';

/**
 * The makers of the models, fetched a hall at a time. All seventy together are the largest script of the site, and the page
 * of a piece needs one of them. The list itself is `models/index.ts`: the build reads it there and says which file holds
 * which piece (`apart` in vite.config.ts), so a new piece is entered in one place as before.
 */
export type Maker = () => Built;
export const makerOf = async (id: string): Promise<Maker> => {
  const get = files[id];
  if (!get) throw new Error(`no model of ${id}`);
  // a request can fail once on a phone's line and work a moment later
  let make: Maker | undefined;
  for (const wait of [300, 1200]) try { make = await get(); break; } catch { await new Promise((r) => setTimeout(r, wait)); }
  makers.set(id, make ??= await get());
  return make;
};
const makers = new Map<string, Maker>(), asking = new Set<string>();
/**
 * The maker of a model, if it is there. If not it is asked for, and `then` is called when it has come or could not be had. Nobody waits for it:
 * a line can leave one file hanging for good, and the models in the others are not to hang with it.
 */
export function makerNow(id: string, then: (came: boolean) => void): Maker | undefined {
  const make = makers.get(id);
  if (!make && !asking.has(id)) { asking.add(id); void makerOf(id).then(() => true, () => false).then((came) => { asking.delete(id); then(came); }); }
  return make;
}

let asked = false;
/**
 * Fetch the rest, as soon as what the visitor came for has come down the line: the graphics card is still busy with it then, and the
 * line is not. The next piece opens as fast as if all had come at once, also where the line has gone meanwhile. Not for a visitor who
 * saves data. What fails is asked for again when it is needed.
 */
export function fetchRest(): void {
  if (asked || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  asked = true;
  // one hall after the other: a phone needs a moment to read each, and the visitor is looking about by now
  void (async () => { for (const get of halls) { await get().catch(() => { asked = false; }); await new Promise((r) => setTimeout(r, 50)); } })();
}
