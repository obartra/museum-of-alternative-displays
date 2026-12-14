import { lessons, topics, type Note } from './data/class';
import { pieceById } from './data/pieces';
import { tours, type Tour } from './data/tours';
import { views, type ViewInfo } from './data/views';
import { esc } from './html';
import type { UiKey } from './i18n/en';
import type { Piece } from './data/schema';

interface Words {
  ui: (key: UiKey, vars?: Record<string, number>) => string;
  classroom: (key: string) => string | undefined;
  pre: string;
  piece: (p: Piece) => { name: string };
  tour: (t: Tour) => { title: string } | undefined;
  view: (id: string, v: ViewInfo) => { label: string };
}

function text(w: Words, key: string, english: string) {
  const own = w.classroom(key);
  return own ? esc(own) : `<span lang="en">${esc(english)}</span>`;
}

const topic = (w: Words, key: keyof typeof topics) => text(w, 'topic.' + key, topics[key]);
const time = (w: Words, n: Note) => esc(w.ui('class.time', { min: n.ages[0], max: n.ages[1], minutes: n.minutes }));
const kit = (w: Words, id: string, n: Note) => text(w, `piece.${id}.class.${n.kind}.kit`, n.kit!);

export function inClass(w: Words, p: Piece): string {
  const lesson = lessons[p.id];
  if (!lesson) return '';
  const base = `piece.${p.id}.class.`;
  const prompts = lesson.notes.map(n => {
    const v = views[p.id]?.find(v => v.id === n.view);
    const href = `${w.pre}piece/${p.id}/?view=${v?.id}&amp;lights=${n.night ? 'off' : 'on'}`;
    return `<div class="prompt">
      <h3>${esc(w.ui(`class.${n.kind}`))} <span class="muted small">${time(w, n)}</span></h3>
      ${n.kit ? `<p><b>${kit(w, p.id, n)}</b></p>` : ''}
      <p>${text(w, base + n.kind + '.pupil', n.pupil)}</p>
      ${v ? `<a href="${href}">${esc(w.view(p.id, v).label)}</a>` : ''}
    </div>`;
  });
  const answers = lesson.notes.map(n => `<p><b>${esc(w.ui(`class.${n.kind}`))}</b> ${text(w, base + n.kind + '.teacher', n.teacher)}</p>`).join('');
  return `<section class="lesson">
    <h2 class="h-sec">${esc(w.ui('class.title'))}</h2>
    <p><strong>${topic(w, lesson.topic)}</strong> · ${text(w, base + 'link', lesson.link)}</p>
    ${prompts.join('')}
    <div class="answers"><h3>${esc(w.ui('class.teacher'))}<span class="on-paper"> · ${esc(w.piece(p).name)}</span></h3>${answers}</div>
  </section>`;
}

export function teach(w: Words): string {
  const link = (id: string) => `<a href="${w.pre}piece/${id}/">${esc(w.piece(pieceById(id)!).name)}</a>`;
  const all = Object.entries(lessons);
  const rows = (Object.keys(topics) as (keyof typeof topics)[]).map(key => {
    const matches = all.filter(([, l]) => l.topic === key);
    if (!matches.length) return '';
    const options = matches.map(([id, lesson]) => {
      const details = lesson.notes.map(n =>
        `<span class="small muted">${esc(w.ui(`class.${n.kind}`))} · ${time(w, n)}</span>`);
      return `<dd>${link(id)}${details.join('')}</dd>`;
    });
    return `<div><dt>${topic(w, key)}</dt>${options.join('')}</div>`;
  });
  const tries = all.flatMap(([id, l]) => l.notes.filter(n => n.kind === 'try').map(n =>
    `<div><dt>${link(id)}</dt><dd>${kit(w, id, n)}<br>${time(w, n)}</dd></div>`));
  const guides = tours.filter(t => !t.draft).map(t => {
    const own = w.tour(t);
    const title = esc(own?.title ?? t.title);
    if (!own) return `<p><a href="tour/${t.id}/" hreflang="en" lang="en">${title}</a></p>`;
    return `<p><a href="${w.pre || './'}#tour-${t.id}">${title}</a> · <a href="${w.pre}tour/${t.id}/">${esc(w.ui('tour.words'))}</a></p>`;
  });
  return `<div class="teach stack">
    <h1>${esc(w.ui('teach.title'))}</h1><p class="lead">${esc(w.ui('teach.intro'))}</p>
    <h2 class="h-sec">${esc(w.ui('teach.topics'))}</h2><dl>${rows.join('')}</dl>
    <h2 class="h-sec">${esc(w.ui('class.try'))}</h2><dl>${tries.join('')}</dl>
    <h2 class="h-sec">${esc(w.ui('teach.tours'))}</h2><p>${esc(w.ui('teach.credit'))}</p>${guides.join('')}
    <p><a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · ${esc(w.ui('teach.reuse'))}</p>
  </div>`;
}
