import { THREE } from './kit';
import { get } from './line';

/** Unpacked beside the page, and the way up a graphics card has it. Not every browser can: there the picture is handed over as it is. */
async function unpacked(from: Blob): Promise<ImageBitmap | undefined> {
  try {
    const b = await createImageBitmap(from, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
    return b.width ? b : undefined;
  } catch { return undefined; }
}
/** `spare` is what stays in its place once the graphics card has it: an unpacked picture is some hundred times as large as its file. */
const seen = (image: ImageBitmap | HTMLImageElement, spare?: HTMLImageElement): THREE.Texture => {
  const t = new THREE.Texture(image as HTMLImageElement), b = image as ImageBitmap;
  t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
  if (b.close as unknown) { t.flipY = false; t.onUpdate = () => { b.close(); if (spare) { t.source.data = spare; t.flipY = true; } t.onUpdate = null; }; }
  return t;
};

/** The same picture for another surface, which may lay it differently. The graphics card holds it once, and is not handed it again: three.js would, for every copy that is taken. */
export function shared(t: THREE.Texture): THREE.Texture {
  const { version } = t.source, copy = t.clone();
  t.source.version = version; copy.version = Math.max(1, t.version);
  return copy;
}

/** A picture that is on the page as well, as a surface can carry it. It is taken from the page once more if the graphics card loses its own. */
export async function surfaceOf({ file, image }: { file: Blob; image: HTMLImageElement }): Promise<THREE.Texture> { const b = await unpacked(file); return seen(b ?? image, image); }

/**
 * A picture from the line as a surface can carry it. An image that is handed to the graphics card as it came is unpacked at that
 * moment, while the page and the hall stand still: here that is done before, and not by the page. Only the graphics card keeps it:
 * if that loses it, it has to be asked for again.
 */
export async function surface(url: string): Promise<THREE.Texture> {
  const r = await get(url);
  if (!r.ok) throw new Error(url);
  const file = await r.blob(), b = await unpacked(file);
  if (b) return seen(b);
  const image = new Image(), at = URL.createObjectURL(file); image.src = at;
  try { await image.decode(); } finally { URL.revokeObjectURL(at); }
  return seen(image);
}
