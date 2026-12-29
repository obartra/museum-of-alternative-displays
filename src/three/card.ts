import type { THREE } from './kit';

/**
 * The graphics card works through what it is sent, in order, while the page goes on. A question it has to answer, and a canvas that
 * changes size, are in that same queue: the page then stands still until everything before them is done. So whoever has sent it
 * something long lets it finish first, and the page meanwhile answers the visitor.
 */
export interface Sent { done: () => boolean }
export function sent(renderer: THREE.WebGLRenderer): Sent {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  let mark: WebGLSync | null = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  return { done: () => {
    if (mark && !gl.isContextLost() && gl.getSyncParameter(mark, gl.SYNC_STATUS) !== gl.SIGNALED) return false;
    if (mark) gl.deleteSync(mark);
    mark = null;
    return true;
  } };
}
/** Resolves when the card has done all that it was sent up to now, or after `most` milliseconds, and always after a breath in which the page can answer. */
export async function caughtUp(renderer: THREE.WebGLRenderer, most = 3000): Promise<void> {
  const work = sent(renderer), until = performance.now() + most;
  do await new Promise((r) => setTimeout(r, 0)); while (!work.done() && performance.now() < until);
}
