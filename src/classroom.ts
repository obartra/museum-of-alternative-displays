import { lessons, noteFields, noteKey, subjects, type Note } from './data/class';
import { pieceById } from './data/pieces';
import { tours, type Tour } from './data/tours';
import { views, type ViewInfo } from './data/views';
import { AUTHOR, LICENCE } from './site';
import { esc } from './html';
import { en, type UiKey } from './i18n/en';
import type { Piece } from './data/schema';

interface Words {
  ui: (key: UiKey, vars?: Record<string, number>) => string;
  classroom: (key: string) => string | undefined;
  pre: string;
  piece: (p: Piece) => { name: string };
  tour: (t: Tour) => { title: string } | undefined;
  view: (id: string, v: ViewInfo) => { label: string };
}

// The normal UI falls back to English. A classroom link promises a complete activity.
export function notesFor(w: Words, id: string): Note[] {
  const notes = lessons[id]?.notes ?? [];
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
  return (!w.pre || Object.keys(en).filter(k => k.startsWith('teach.')).every(k => w.classroom('ui.' + k))) &&
    hasNotes(w);
}

const field = (w: Words, id: string, n: Note, k: typeof noteFields[number]) =>
  esc(w.classroom(noteKey(id, n) + k) ?? n[k]!);
const subject = (w: Words, s: Note['subject']) => esc(w.classroom('subject.' + s) ?? subjects[s]);
const time = (w: Words, n: Note) => esc(w.ui('class.time', { min: n.ages[0], max: n.ages[1], minutes: n.minutes }));
const meta = (w: Words, n: Note) => `<b>${esc(w.ui(`class.${n.kind}`))}</b> · ${time(w, n)}`;
const target = (w: Words, id: string, n: Note) => `${w.pre}piece/${id}/#in-class-${n.kind}`;

export function classLine(w: Words, id: string, notes: Note[]): string {
  if (!notes.length) return '';
  return `<div class="class-line small">${notes.map(n =>
    `<a href="${target(w, id, n)}">${meta(w, n)} · ${field(w, id, n, 'hook')}</a>`).join('')}</div>`;
}

// A parallel pair for the card divider. The dots are slightly closer than the frames.
const pair = `<svg class="stereo-pair" viewBox="0 0 80 25" width="80mm" height="25mm" aria-hidden="true">
  <g stroke="currentColor" fill="none"><rect x="5" y="2" width="20" height="20"/><rect x="55" y="2" width="20" height="20"/></g>
  <g fill="currentColor"><circle cx="15.75" cy="12" r="1.5"/><circle cx="64.25" cy="12" r="1.5"/></g>
</svg>`;

export function inClass(w: Words, p: Piece, notes: Note[]): string {
  if (!notes.length) return '';
  const prompts = notes.map(n => {
    const v = views[p.id]?.find(v => v.id === n.view);
    const href = `${w.pre}piece/${p.id}/?view=${v?.id}&amp;lights=${n.night ? 'off' : 'on'}`;
    return `<div class="prompt" id="in-class-${n.kind}" tabindex="-1">
      <h3>${field(w, p.id, n, 'practice')}</h3>
      <div class="small muted">${meta(w, n)}</div>
      ${n.kit ? `<p><b>${field(w, p.id, n, 'kit')}</b></p>` : ''}
      <p>${field(w, p.id, n, 'pupil')}</p>
      ${p.id === 'stereoscope' && n.kind === 'try' ? pair : ''}
      ${v ? `<a href="${href}">${esc(w.view(p.id, v).label)}</a>` : ''}
    </div>`;
  });
  const credit = `<p class="on-paper imprint">${AUTHOR} · ${esc(w.ui('site.name'))} · CC BY-SA 4.0<br>https://obartra.github.io/museum-of-alternative-displays/${w.pre}piece/${p.id}/</p>`;
  const answers = notes.map(n => `<p><b>${esc(w.ui(`class.${n.kind}`))}</b> ${field(w, p.id, n, 'teacher')}</p>`).join('');
  return `<section class="lesson">
    <h2 class="h-sec">${esc(w.ui('class.title'))}</h2>
    ${prompts.join('')}${credit}
    <details class="answers"><summary>${esc(w.ui('class.teacher'))}<span class="on-paper"> · ${esc(w.piece(p).name)}</span></summary>${answers}${credit}</details>
  </section>`;
}

const starts = ['peppers-ghost', 'camera-obscura', 'stereoscope', 'flip-disc', 'colour-wheel-television', 'split-flap'];

export function teach(w: Words): string {
  const all = Object.keys(lessons).flatMap(id => notesFor(w, id).map(n => ({ id, n })))
    .sort((a, b) => Number(b.n.kind === 'try') - Number(a.n.kind === 'try'));
  const name = (id: string) => esc(w.piece(pieceById(id)!).name);
  const intro = (id: string, n: Note) => `<strong>${field(w, id, n, 'hook')}</strong><span class="small">${meta(w, n)}</span>`;
  const chosen = starts.flatMap(id => all.filter(row => row.id === id).slice(0, 1));
  const cards = [...new Set([...chosen, ...all])].slice(0, 6).map(({ id, n }) =>
    `<a href="${target(w, id, n)}"><img src="posters/${id}-${id === 'peppers-ghost' ? 'night' : 'day'}-380.webp" width="380" height="380" alt="">
    <span><span class="muted small">${name(id)}</span>${intro(id, n)}</span></a>`);
  const rows = all.map(({ id, n }) =>
    `<li data-subject="${n.subject}" data-kind="${n.kind}" data-min="${n.ages[0]}" data-max="${n.ages[1]}" data-minutes="${n.minutes}">
      <span class="small muted">${subject(w, n.subject)} · ${field(w, id, n, 'practice')} · ${name(id)}</span>
      <a href="${target(w, id, n)}">${intro(id, n)}</a>
      ${n.kit ? `<p>${field(w, id, n, 'kit')}</p>` : ''}
    </li>`);
  const option = (v: string | number, label: string) => `<option value="${v}">${label}</option>`;
  const select = (key: 'subject' | 'kind' | 'age' | 'minutes', options: string[]) =>
    `<label>${esc(w.ui(`teach.${key}`))}<select name="${key}">${option('', esc(w.ui('teach.any')))}${options.join('')}</select></label>`;
  const filters = `<form hidden class="teach-filter">
    ${select('subject', [...new Set(all.map(({ n }) => n.subject))].map(s => option(s, subject(w, s))))}
    ${select('kind', [...new Set(all.map(({ n }) => n.kind))].map(k => option(k, esc(w.ui(`class.${k}`)))))}
    ${select('age', Array.from({ length: 10 }, (_, i) => option(i + 9, String(i + 9))))}
    ${select('minutes', [...new Set(all.map(({ n }) => n.minutes))].sort((a, b) => a - b).map(minutes => option(minutes, esc(w.ui('teach.limit', { minutes })))))}
    <button class="btn" type="reset">${esc(w.ui('teach.clear'))}</button>
    <output>${esc(w.ui('teach.matches'))} <b>${rows.length}</b></output>
    <p role="status" hidden>${esc(w.ui('teach.none'))}</p>
  </form>`;
  const guides = tours.filter(t => !t.draft).map(t => {
    const own = w.tour(t);
    if (!own) return '';
    const title = esc(own.title);
    return `<p><a href="${w.pre || './'}#tour-${t.id}">${title}</a> · <a href="${w.pre}tour/${t.id}/">${esc(w.ui('tour.words'))}</a></p>`;
  });
  return `<div class="teach stack">
    <h1>${esc(w.ui('teach.title'))}</h1><p class="lead">${esc(w.ui('teach.intro'))}</p>
    <h2 class="h-sec">${esc(w.ui('teach.start'))}</h2><div class="starters">${cards.join('')}</div>
    <h2 class="h-sec">${esc(w.ui('teach.list'))}</h2>${filters}<ul class="activities">${rows.join('')}</ul>
    <h2 class="h-sec">${esc(w.ui('teach.tours'))}</h2><p>${esc(w.ui('teach.credit'))}</p>${guides.join('')}
    <p><a href="${LICENCE}">CC BY-SA 4.0</a> · ${esc(w.ui('teach.reuse'))}</p>
  </div>`;
}

export function wireTeach(): void {
  const form = document.querySelector<HTMLFormElement>('.teach-filter')!;
  const rows = document.querySelectorAll<HTMLElement>('.activities li');
  function filter() {
    const values = new FormData(form);
    const age = Number(values.get('age')), time = Number(values.get('minutes'));
    let count = 0;
    for (const row of rows) {
      const d = row.dataset;
      row.hidden = ['subject', 'kind'].some(k => values.get(k) && d[k] !== values.get(k)) ||
        (age > 0 && (age < Number(d.min) || age > Number(d.max))) || (time > 0 && Number(d.minutes) > time);
      if (!row.hidden) count++;
    }
    form.querySelector('output b')!.textContent = String(count);
    form.querySelector('p')!.hidden = count > 0;
  }
  form.hidden = false;
  form.addEventListener('change', filter);
  form.addEventListener('reset', () => setTimeout(filter, 0));
}
