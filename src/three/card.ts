import type { THREE } from './kit';

/**
 * The graphics card works through what it is sent, in order, while the page goes on. A question it has to answer, and a canvas that
 * changes size, are in that same queue: the page then stands still until everything before them is done. So whoever has sent it
 * something long lets it finish first, and the page meanwhile answers the visitor.
 *
 * On an iPhone even the question whether it is done waits like that. What takes it long is to draw a surface for the first time, some
 * tens of milliseconds for each, so it is known how long to leave it alone: `dear` is what one such surface has cost so far. It is
 * learned from how long an answer took. Where the card answers at once whether it is done or not, it soon goes down to nothing.
 */
let dear = 0, due = 0;
/** The card has been sent this many surfaces that it has never drawn. */
export function owe(surfaces: number): void { due = Math.min(performance.now() + 1500, Math.max(performance.now(), due) + surfaces * dear); }
/** It is still at work on them, as far as can be known without asking. */
export const atWork = (): boolean => performance.now() < due;

/** How many of them it can be given at a time, so that it is free again after a tenth of a second at most. */
export const atOnce = (): number => (dear > 8 ? Math.max(2, Math.round(80 / dear)) : 16);

export interface Sent { done: () => boolean }
/** Something has been sent. `surfaces` in it are drawn for the first time. */
export function sent(renderer: THREE.WebGLRenderer, surfaces = 0): Sent {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  let mark: WebGLSync | null = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const began = Math.max(performance.now(), due), until = began + 2000;
  let asked = !surfaces;
  owe(surfaces);
  return { done: () => {
    const t = performance.now();
    if (mark && t < due && t < until) return false;
    // a card that was taken away and came back knows nothing of it, and one that never answers is not waited for
    const on = !!mark && !gl.isContextLost() && t < until && gl.getSyncParameter(mark, gl.SYNC_STATUS) === gl.UNSIGNALED;
    if (!asked) { asked = true; const now = performance.now(), each = (now - began) / surfaces; dear = now - t > 4 ? Math.min(80, each) : Math.min(dear * 0.8, each); }
    if (on) return false;
    if (mark) gl.deleteSync(mark);
    mark = null;
    return true;
  } };
}
/** Resolves when the card has done all that it was sent up to now, or after `most` milliseconds, and always after a breath in which the page can answer. */
export async function caughtUp(renderer: THREE.WebGLRenderer, most = 3000, surfaces = 0): Promise<void> {
  const work = sent(renderer, surfaces), until = performance.now() + most;
  do await new Promise((r) => setTimeout(r, 0)); while (!work.done() && performance.now() < until);
}

/** The code of a kind of surface, as three.js has it. */
interface Code { program?: unknown; isReady: () => boolean; getUniforms: () => unknown; getAttributes: () => unknown }
/**
 * Have the code of all surfaces under `root` built beside the page, and resolve when the last of it is done. three.js by itself waits
 * for one program of each material, and a material that is on single things and on swarms of them has two.
 */
export async function compiled(renderer: THREE.WebGLRenderer, root: THREE.Object3D, camera: THREE.Camera, scene: THREE.Scene): Promise<void> {
  renderer.compile(root, camera, scene);
  const mine: Code[] = [], until = performance.now() + 10000;
  root.traverse((o) => { for (const p of codes(renderer, o)) if (!told.has(p)) { mine.push(p); left.add(p); } });
  while (mine.some((p) => waits(renderer, p)) && performance.now() < until) await new Promise((r) => setTimeout(r, 6));
}
/** The codes of what a thing is made of: one for each way in which its surfaces are used. */
const codes = (renderer: THREE.WebGLRenderer, o: THREE.Object3D): Code[] =>
  [(o as THREE.Mesh).material ?? []].flat().flatMap((m) => [...((renderer.properties.get(m) as { programs?: Map<string, Code> }).programs?.values() ?? [])]);
/** Whether this can be drawn without the page having to wait for its code. */
export const ready = (renderer: THREE.WebGLRenderer, o: THREE.Object3D): boolean => codes(renderer, o).every((p) => !waits(renderer, p));
/** The codes that have not said yet what they want to be told, and those that have. */
const left = new Set<Code>(), told = new WeakSet<Code>();
let asking = false;
const waits = (renderer: THREE.WebGLRenderer, p: Code): boolean => { if (left.has(p) && !asking) void askAll(renderer); return left.has(p); };
/** three.js would ask each code in the middle of drawing, and then wait for the surface before it. So all are asked here, one after another, as they are done. */
async function askAll(renderer: THREE.WebGLRenderer): Promise<void> {
  const gl = renderer.getContext();
  asking = true;
  try {
    let pause = 6;
    for (let idle = performance.now() + 10000; left.size && performance.now() < idle && !gl.isContextLost(); ) {
      await new Promise((r) => setTimeout(r, pause));
      if (atWork()) continue;
      const t = performance.now();
      for (const p of left) {
        if (p.program) { if (!p.isReady()) continue; p.getUniforms(); p.getAttributes(); told.add(p); }
        left.delete(p); idle = performance.now() + 10000;
        if (performance.now() - t > 8) break;
      }
      // where the browser cannot tell whether a code is done, the question waits for that. The next is then put off for as long. And such a browser waits for surfaces as well
      const held = performance.now() - t; pause = 6;
      if (held > 14) { pause = Math.min(60, held); dear = Math.max(dear, 20); }
    }
  } finally { left.clear(); asking = false; }
}
