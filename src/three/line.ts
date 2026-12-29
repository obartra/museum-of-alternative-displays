/**
 * For what did not come: when to ask for it again. First after eight seconds, then at longer and longer intervals. It is asked whenever
 * the thing would be shown, and so nothing is asked for once nobody looks.
 */
export class Again {
  private wait = 8000; private due = 0;
  failed(): void { if (this.due) return; this.due = performance.now() + this.wait; this.wait = Math.min(120_000, this.wait * 2); }
  came(): void { this.wait = 8000; }
  get now(): boolean { if (!this.due || performance.now() < this.due) return false; this.due = 0; return true; }
}

/** What has been asked for before the part of the page that needs it was there. */
const sent = new Map<string, Promise<Response>>();
export function early(url: string): Promise<unknown> {
  let r = sent.get(url);
  if (!r) { sent.set(url, r = fetch(url)); r.catch(() => sent.delete(url)); }
  // the whole of it, and not only its first word
  return r.then((x) => x.clone().arrayBuffer());
}
/** The same as `fetch`, or what `early` has under way. That serves once. */
export function get(url: string): Promise<Response> { const r = sent.get(url); sent.delete(url); return r ? r.catch(() => fetch(url)) : fetch(url); }
