import { get } from './line';

/** A picture of the land: the file, for whoever hands it to the graphics card, and the picture on the page, for whoever draws with it. */
export interface LandPicture { file: Blob; image: HTMLImageElement }
let fetched: Promise<LandPicture[]> | undefined;
/** The pictures of the land outside the windows, fetched once: by day, the lights of the night, and the maps. Apart from what draws them, so that they can be sent for before that is there. */
export function landPictures(): Promise<LandPicture[]> {
  const one = async (src: string): Promise<LandPicture> => {
    const r = await get(src);
    if (!r.ok) throw new Error(src);
    const file = await r.blob(), image = new Image();
    image.src = URL.createObjectURL(file); await image.decode();
    return { file, image };
  };
  fetched ??= Promise.all([new URL('./window/day.webp', import.meta.url), new URL('./window/night.webp', import.meta.url), new URL('./window/maps.webp', import.meta.url)].map((u) => one(u.href))).catch((e) => { fetched = undefined; throw e; });
  return fetched;
}
