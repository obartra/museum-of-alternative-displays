import type { Gallery } from './three/walk/gallery';

/** The red and cyan 3D glasses, as the page sees them: whether the visitor wears them. They are for the picture on the whole screen, and come off with it. */
let worn = false;
export const wearing = (): boolean => worn;
export const wear = (on: boolean): void => { worn = on; };

/** The code that draws for them. It is fetched when somebody wears them, and not before. */
let pair: typeof import('./three/walk/glasses').Glasses | undefined;
const fetched = async () => (pair ??= (await import('./three/walk/glasses')).Glasses);
/** Have the hall drawn as the visitor wants it now. Fails where the code cannot be fetched. */
export async function putOn(hall: Gallery): Promise<void> {
  if (!worn) return hall.wear();
  if (hall.wears) return;
  const Glasses = await fetched();
  // they may have come off again meanwhile
  if (worn && !hall.wears && !hall.gone) hall.wear(Glasses);
}
