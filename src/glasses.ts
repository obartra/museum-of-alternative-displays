import type { Gallery } from './three/walk/gallery';

/** The red and cyan 3D glasses, as the page sees them: whether the visitor wears them, in every hall and on the next visit too. */
const KEY = 'glasses';
let worn = false;
try { worn = localStorage.getItem(KEY) === 'on'; } catch { /* it holds for this visit */ }
export const wearing = (): boolean => worn;
export function wear(on: boolean): void {
  worn = on;
  try { if (on) localStorage.setItem(KEY, 'on'); else localStorage.removeItem(KEY); } catch { /* it holds for this visit */ }
}

/** The code that draws for them. It is fetched when somebody wears them, and not before. */
let pair: typeof import('./three/walk/glasses').Glasses | undefined;
const fetched = async () => (pair ??= (await import('./three/walk/glasses')).Glasses);
/** Somebody who had them on the last time will need them again: they come down the line beside the hall. */
export const glassesAhead = (): void => { if (worn) void fetched().catch(() => undefined); };
/** Have the hall drawn as the visitor wants it now. Fails where the code cannot be fetched. */
export async function putOn(hall: Gallery): Promise<void> {
  if (!worn) return hall.wear();
  if (hall.wears) return;
  const Glasses = await fetched();
  // they may have come off again meanwhile
  if (worn && !hall.wears && !hall.gone) hall.wear(Glasses);
}
