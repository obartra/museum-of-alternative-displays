import type { MediaCredit } from './data/media';
import { esc } from './html';

export const usPatent = (c: MediaCredit) => c.archive === 'Google Patents';
export const usPublicDomain = (c: MediaCredit) => c.licence === 'Public domain' && (usPatent(c) || c.usOnly);

// Reuse of a published drawing and the right to use an invention are different questions.
export const terms = (c: MediaCredit) => c.licenceUrl ?? (usPatent(c)
  ? 'https://www.uspto.gov/terms-use-uspto-websites'
  : c.source);

export function licenceLink(c: MediaCredit, words: (s: string) => string): string {
  const label = words(c.licence) + (usPublicDomain(c) ? ' (US)' : '');
  return `<a href="${esc(terms(c))}" rel="noopener license">${esc(label)}</a>`;
}

/** Preserve a required credit line verbatim, including a working link on the licence name. */
export function creditLine(c: MediaCredit, words: (s: string) => string, by: string, separator: string): string {
  const link = licenceLink(c, words);
  if (!c.attribution) return by + separator + link;
  return esc(c.attribution).replace(esc(c.licence), () => link);
}
