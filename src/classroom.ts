import { trialNotes, lessons, noteFields, noteKey, subjects, type Note } from './data/class';
import { pieceById } from './data/pieces';
import type { Tour } from './data/tours';
import { views, type ViewInfo } from './data/views';
import { renderSVG } from 'uqr';
import { AUTHOR, SITE } from './site';
import { address } from './clock/edition';
import { esc } from './html';
import { classUi } from './i18n/class-ui';
import type { UiKey } from './i18n/en';
import type { Piece } from './data/schema';

export { classUi };
export { classSources } from './data/class';

export interface Words {
  trial: boolean;
  ui: (key: UiKey, vars?: Record<string, string | number>) => string;
  classroom: (key: string) => string | undefined;
  pre: string;
  piece: (p: Piece) => { name: string; lead: string };
  tour: (t: Tour) => { title: string } | undefined;
  view: (id: string, v: ViewInfo) => { label: string };
}

// The normal UI falls back to English. A classroom link promises a complete activity.
export function notesFor(w: Words, id: string): Note[] {
  if (!w.trial) return [];
  const notes = trialNotes(id);
  if (!w.pre) return notes;
  return notes.filter(n =>
    ['title', 'teacher', 'time', n.kind].every(k => w.classroom('ui.class.' + k)) &&
    w.classroom('subject.' + n.subject) &&
    noteFields.every(k => !n[k] || w.classroom(noteKey(id, n) + k)));
}

export function hasNotes(w: Words): boolean {
  return Object.keys(lessons).some(id => notesFor(w, id).length);
}

export function hasTeaching(w: Words): boolean {
  return (!w.pre || Object.keys(classUi).every(k => w.classroom('ui.' + k))) &&
    hasNotes(w);
}

export const field = (w: Words, id: string, n: Note, k: typeof noteFields[number]) =>
  esc(w.classroom(noteKey(id, n) + k) ?? n[k]!);
export const subject = (w: Words, s: Note['subject']) => esc(w.classroom('subject.' + s) ?? subjects[s]);
const time = (w: Words, n: Note) => esc(w.ui('class.time', { min: n.ages[0], max: n.ages[1], minutes: n.minutes }));
export const meta = (w: Words, n: Note) => `<b>${esc(w.ui(`class.${n.kind}`))}</b> · ${time(w, n)}`;
export const target = (w: Words, id: string, n: Note) => `${w.pre}piece/${id}/#in-class-${n.kind}`;

export function classLine(w: Words, id: string, notes: Note[]): string {
  if (!notes.length) return '';
  if (notes.length > 1) return `<div class="class-line small"><a href="${target(w, id, notes[0])}"><b>${esc(w.ui('class.title'))}</b> · ${notes.map(n => esc(w.ui(`class.${n.kind}`))).join(' · ')}</a></div>`;
  return `<div class="class-line small">${notes.map(n =>
    `<a href="${target(w, id, n)}">${meta(w, n)} · ${field(w, id, n, 'hook')}</a>`).join('')}</div>`;
}

// A parallel pair for the card divider. The dots are slightly closer than the frames.
const pair = `<svg class="stereo-pair" viewBox="0 0 80 25" width="80mm" height="25mm" aria-hidden="true">
  <g stroke="currentColor" fill="none"><rect x="5" y="2" width="20" height="20"/><rect x="55" y="2" width="20" height="20"/></g>
  <g fill="currentColor"><circle cx="15.75" cy="12" r="1.5"/><circle cx="64.25" cy="12" r="1.5"/></g>
</svg>`;

export function inClass(w: Words, p: Piece, notes: Note[], preparation = ''): string {
  if (!notes.length) return '';
  const prompts = notes.map(n => `<div class="prompt" id="in-class-${n.kind}" tabindex="-1">
    <h3>${field(w, p.id, n, 'practice')}</h3>
    <div class="small muted">${meta(w, n)}</div>
    ${promptText(w, p.id, n)}${modelLink(w, p.id, n)}
  </div>`);
  const credit = `<p class="on-paper imprint">${AUTHOR} · ${esc(w.ui('site.name'))} · CC BY-SA 4.0<br>${SITE}${w.pre}piece/${p.id}/</p>`;
  const answers = notes.map(n => `<div class="answer-row">${pupilCode(w, p.id, n)}<p><b>${esc(w.ui(`class.${n.kind}`))}</b> ${field(w, p.id, n, 'teacher')}</p></div>`).join('');
  return `<section class="lesson">
    <h2 class="h-sec">${esc(w.ui('class.title'))}</h2>
    ${prompts.join('')}${credit}
    <details class="answers"><summary>${esc(w.ui('class.teacher'))}<span class="on-paper"> · ${esc(w.piece(p).name)}</span></summary>${answers}${preparation}${credit}</details>
  </section>`;
}

export function promptText(w: Words, id: string, n: Note): string {
  return `${n.kit ? `<p><b>${field(w, id, n, 'kit')}</b></p>` : ''}
    <p>${field(w, id, n, 'pupil')}</p>
    ${id === 'stereoscope' && n.kind === 'try' ? pair : ''}`;
}

function modelLink(w: Words, id: string, n: Note): string {
  const v = views[id]?.find(v => v.id === n.view);
  if (!v) return '';
  const href = `${w.pre}piece/${id}/?view=${v.id}&amp;lights=${n.night ? 'off' : 'on'}`;
  return `<a href="${href}">${esc(w.view(id, v).label)}</a>`;
}

export const pupilPath = (id: string, n: Note) => `teach/${id}/${n.kind}/`;

// Encode a stable, answer-free URL locally. Never send a school visit or
// a teacher's query parameters to an external QR service.
function pupilCode(w: Words, id: string, n: Note) {
  const url = SITE + w.pre + pupilPath(id, n);
  return `<figure class="pupil-code">
    <div aria-hidden="true">${renderSVG(url, { ecc: 'M', border: 4 })}</div>
    <figcaption>${esc(w.ui('teach.scan'))}<br>${url.slice('https://'.length).split('/').map(esc).join('/<wbr>')}</figcaption>
  </figure>`;
}

// Used both for phones and for projection. The answer never enters the page,
// including the HTML sent to a browser with scripting disabled.
export function pupilPage(w: Words, id: string, n: Note): string {
  const model = `${w.pre}piece/${id}/`;
  const piece = w.piece(pieceById(id)!);
  const title = esc(piece.name);
  const view = views[id]?.find(v => v.id === n.view);
  const query = view ? `&amp;view=${view.id}&amp;lights=${n.night ? 'off' : 'on'}` : '';
  const label = view ? w.view(id, view).label : w.ui('teach.model');
  return `<article class="pupil">
    <header><b>${esc(w.ui('site.name'))}</b>
      <button class="btn" type="button" hidden data-screen>${esc(w.ui('teach.full'))}</button></header>
    <div class="pupil-body">
      ${pupilCode(w, id, n)}
      <p class="small muted">${meta(w, n)}</p>
      <h1>${title}</h1>
      <p class="context">${esc(piece.lead)}</p>
      ${n.kind === 'guess' ? '' : `<img class="pupil-picture" src="${address('posters', id, 'day-380')}" width="380" height="380" alt="">`}
      ${promptText(w, id, n)}
    </div>
    <footer>
      ${view ? `<p>${esc(w.ui('teach.predict'))}</p>` : ''}
      <a href="${w.pre}?embed&amp;pupil${query}#embed-${id}" target="_blank" rel="noopener">${esc(label)}</a>
      <button class="btn" type="button" hidden data-paper>${esc(w.ui('teach.sheet'))}</button>
    </footer>
    <p class="on-paper">${AUTHOR} · CC BY-SA 4.0<br>${SITE}${model}</p>
  </article>`;
}
