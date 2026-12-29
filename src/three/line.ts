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
