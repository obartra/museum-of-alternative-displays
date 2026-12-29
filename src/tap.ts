/** Call `fn` on a tap or a click on `el` that did not move: a drag, a pinch or a long press is not one. */
export function onTap(el: HTMLElement, fn: (e: PointerEvent) => void): () => void {
  let x = 0, y = 0, t0 = 0, id = -1, many = false;
  const down = (e: PointerEvent) => { if (id !== -1) { many = true; return; } id = e.pointerId; x = e.clientX; y = e.clientY; t0 = performance.now(); many = false; };
  const up = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    id = -1;
    if (!many && Math.hypot(e.clientX - x, e.clientY - y) < 8 && performance.now() - t0 < 500) fn(e);
  };
  const cancel = (e: PointerEvent) => { if (e.pointerId === id) id = -1; };
  el.addEventListener('pointerdown', down, true);
  el.addEventListener('pointerup', up, true);
  el.addEventListener('pointercancel', cancel, true);
  return () => { el.removeEventListener('pointerdown', down, true); el.removeEventListener('pointerup', up, true); el.removeEventListener('pointercancel', cancel, true); };
}
