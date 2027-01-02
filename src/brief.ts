/** What a search result or a link card shows of a page: whole sentences from the start, as many as fit in about
 * 160 characters, and at least one. A person is described by their line on the label, which says what they did.
 * "Artist." alone says nothing, so after a short start the next sentence comes too, even a long one: a search
 * result cuts it by itself. */
export const brief = (text: string, most = 160): string => {
  const parts = text.match(/[^.!?。！？]+[.!?。！？]+["”»」]?\s*|[^.!?。！？]+$/gu) ?? [text];
  // a Chinese, Japanese or Korean character is as wide as two letters, and says as much
  const wide = (s: string) => s.length + (s.match(/[\u3000-\u9fff\uac00-\ud7af]/gu)?.length ?? 0);
  let out = '';
  for (const part of parts) { if (out && (out + part).trim().length > (wide(out) < 90 ? 260 : most)) break; out += part; }
  return out.trim();
};
