/** On a page with a 3D picture, a key pressed anywhere goes to the picture unless something else on the page has a use for it. */

/** Where keys have work of their own. `data-own-keys` marks a part of the page that reads them itself, as the list of languages reads letters. */
const WANTS_KEYS = 'input, select, textarea, audio, video, [contenteditable]:not([contenteditable="false"]), [role="menu"], [role="listbox"], [role="slider"], [role="radiogroup"], [role="tablist"], [data-own-keys]';

/**
 * Whether a key already has work to do where it was pressed: with a modifier, in a field or a list, under an open
 * dialog, or, for Shift and an arrow, on words the visitor has marked, which that key marks further.
 */
export function keyTaken(e: KeyboardEvent): boolean {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return true;
  if (e.shiftKey && e.key.startsWith('Arrow') && getSelection()?.isCollapsed === false) return true;
  const el = e.target instanceof Element ? e.target : null;
  return !!el?.closest(WANTS_KEYS) || !!document.querySelector('dialog[open]');
}
