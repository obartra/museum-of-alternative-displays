import { halls, hallById } from './data/halls';
import { inHall, inv, pieceById, pieces } from './data/pieces';
import { people } from './data/people';
import { persons, type Person } from './data/persons';
import { portraits } from './data/portraits';
import { trailById, type Trail } from './data/trails';
import { objectsHtml, onPhone } from './film';
import { acts, app, onLeave, screen, titled, type Key } from './frame';
import { esc } from './html';
import { icon } from './icons';
import { byName, langNow, offered, said, t, tx } from './i18n';
import { poster } from './lights';
import { link, stepTo } from './place';

/** The lists: finding an object, choosing a hall, a language or a person. Each is one column of large rows. */
export const backKey = (): Key => ({ act: 'goback', icon: 'back', word: t('key.goback') });
/** A name can be typed without its accents, spaces or hyphens. */
const plain = (s: string): string => s.toLowerCase().normalize('NFKD').replace(/\p{M}+/gu, '').replace(/ł/g, 'l').replace(/[^\p{L}\p{N}]+/gu, '');

/** What was typed, kept while the visitor looks at what they found and comes back. */
const typed = new Map<string, string>();
interface Row { href: string; text: string; html: string; attrs?: string }
/** A list with a box to type in. Typing only hides rows: nothing is drawn again under the visitor's hand. */
function searched(o: { name: string; title: string; says?: string; label: string; rows: Row[]; none: string; foot?: string; lead?: string; /** What is there instead of the rows until something is typed. The way back then stands beside the box. */ shelves?: string }): void {
  screen({
    kind: 'list', title: titled(o.title), says: o.says,
    top: o.shelves ? `<h1 class="vh">${esc(o.title)}</h1><div class="seek"><label class="seek__box find">${icon('find')}<input type="search" aria-label="${esc(t('key.find'))}" placeholder="${esc(t('key.find'))}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></label><button type="button" class="seek__shut" data-act="goback">${tx('stage.close')}</button></div>` : `<div class="scr__top"><h1 class="head">${esc(o.title)}</h1>${o.lead ?? ''}</div>
<label class="find"><span class="find__word">${esc(o.label)}</span><input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></label>`, keys: o.shelves ? [] : [backKey()],
    rest: `${o.shelves ?? ''}<p class="none" role="status"></p><div class="rows">${o.rows.map((r) => `<a class="row" href="${r.href}"${r.attrs ?? ''}>${r.html}</a>`).join('')}</div>${o.foot ?? ''}`,
  });
  const box = app.querySelector<HTMLInputElement>('.find input')!, none = app.querySelector('.none')!, rows = [...app.querySelectorAll<HTMLElement>('.row')];
  const texts = o.rows.map((r) => r.text.split('\n').map(plain));
  const list = app.querySelector('.rows')!, dock = app.querySelector('.dock')!;
  const show = () => {
    const q = plain(box.value), hits: HTMLElement[] = [], later: HTMLElement[] = [];
    // what a name begins with comes before what only holds the letters somewhere
    rows.forEach((row, i) => { const hit = !q || texts[i].some((s) => s.includes(q)); row.hidden = !hit; (q && !texts[i].slice(0, 5).some((s) => s.startsWith(q)) ? later : hits).push(row); });
    const shelves = app.querySelector<HTMLElement>('.shelves'); if (shelves) { shelves.hidden = !!q; (list as HTMLElement).hidden = !q; }
    list.append(...hits, ...later);
    // the keyboard goes from the box to what was found. The whole list it comes to after the way back
    if (q) list.after(dock); else none.before(dock);
    none.textContent = rows.some((r) => !r.hidden) ? '' : o.none;
  };
  box.value = typed.get(o.name) ?? '';
  box.addEventListener('input', () => { typed.set(o.name, box.value); show(); });
  box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); list.querySelector<HTMLElement>('.row:not([hidden])')?.focus(); } });
  show();
  // with a keyboard the visitor can type at once. On a phone the letters would come up over the list: there only a press on Find an object brings them (main.ts)
  if (matchMedia('(hover: hover)').matches && !box.value) { const id = window.setTimeout(() => box.focus({ preventScroll: true }), 60); onLeave(() => window.clearTimeout(id)); }
}
/** What was typed into a list is forgotten once the visitor has left it by its own key. */
export const forget = (): void => { typed.clear(); };

/** Every hall as a strip of its objects, on one page with the box to search in, and below them the ways to what is not in a hall. For a phone. */
const shelvesHtml = (): string => `<div class="shelves">${halls.map((h) => `<section class="shelf" data-hall="${h.id}"><a class="shelf__name" href="${link(`hall-${h.id}`)}"><b aria-hidden="true">${h.id}</b><span><span class="vh">${tx('board.hall')} ${h.id}, </span>${esc(said.hall(h).name)}</span></a><div class="shelf__row">${objectsHtml(h.id)}</div></section>`).join('')}
<nav class="shelves__foot"><a class="inline" href="${link('about')}">${tx('key.about')}</a><a class="inline" href="${link('language')}">${tx('lang.label')}</a></nav></div>`;

export function findPage(title = t('key.find')): void {
  searched({
    name: 'find', title, shelves: onPhone() ? shelvesHtml() : undefined, says: t('depot.says'), label: t('find.type'), none: t('find.none'),
    rows: pieces.map((p) => {
      const x = said.piece(p), hall = said.hall(hallById(p.hall)).name;
      // names first. Then whatever else a visitor may know of it: its year, its maker, its hall, how it works
      const text = [x.name, x.aka ?? '', p.name, p.aka ?? '', p.id, inv(p), x.yearText ?? String(p.year), hall, said.principle(p.principle), said.status(p.status), ...p.needs.map((n) => said.need(n)), ...(people[p.id]?.people.flatMap((e) => e.who) ?? [])];
      return { href: link(`piece-${p.id}`), text: text.join('\n'), html: `<img src="${poster(p.id, 380, true)}" alt="" width="380" height="380" loading="lazy" decoding="async"><span>${esc(x.name)}</span>` };
    }),
  });
}

export function hallsPage(): void {
  if (onPhone()) return findPage(t('key.all'));
  screen({
    kind: 'list', title: titled(t('key.halls')), top: `<div class="scr__top"><h1 class="head">${tx('key.halls')}</h1></div>`, short: true,
    // whoever cannot tell which hall a thing is in can look for the thing itself
    keys: [backKey(), { act: 'find', icon: 'find', word: t('key.find') }],
    rest: `<div class="rows rows--halls">${halls.map((h) => `<a class="row row--hall" href="${link(`hall-${h.id}`)}" data-hall="${h.id}"><b aria-hidden="true">${h.id}</b><span><span class="vh">${tx('board.hall')} ${h.id}, </span>${esc(said.hall(h).name)}</span><img src="${poster(inHall(h.id)[0].id, 380, true)}" alt="" width="380" height="380" decoding="async"></a>`).join('')}</div>`,
  });
  acts({ find: () => stepTo('index') });
}

/** `pick` puts the museum into a language, and the visitor is then back where they came from. */
export function languagePage(pick: (code: string) => void): void {
  screen({
    kind: 'list', title: titled(t('lang.label')), top: `<div class="scr__top"><h1 class="head">${tx('lang.label')}</h1></div>`, keys: [backKey()], short: true,
    rest: `<div class="rows rows--language">${offered().map((l) => `<button type="button" class="row" data-language="${l.code}" lang="${l.tag}"${l.code === langNow().code ? ' aria-current="true"' : ''}><span>${esc(l.name)}</span></button>`).join('')}</div>`,
  });
  const fn = (e: MouseEvent) => { const el = (e.target as Element).closest<HTMLElement>('[data-language]'); if (el) pick(el.dataset.language!); };
  app.addEventListener('click', fn); onLeave(() => app.removeEventListener('click', fn));
}

/** Everyone named on a label. `?who=women` and `?who=black` show the people of a guided tour. */
export function peoplePage(): void {
  const trail: Trail | undefined = trailById(new URLSearchParams(location.search).get('who') ?? '');
  const on = (who: Person) => !trail || who.on.some(({ entry }) => trail.who(entry).includes(who.name));
  const list = persons.filter(on).sort((a, b) => byName(a.name.split(' ').pop()!, b.name.split(' ').pop()!));
  const sources = trail?.list?.filter((x) => list.some((p) => p.name === x.name)) ?? [];
  searched({
    name: 'people', title: t('nav.people'), says: t('people.lead'), label: t('find.type'), none: t('find.none'),
    lead: trail ? `<p class="lead">${tx(`trail.${trail.id}`)}</p>` : '',
    rows: list.map((who) => {
      const pic = portraits[who.name], on = who.on.map(({ piece }) => said.piece(pieceById(piece)!).name);
      return { href: link(`person-${who.slug}`), text: [who.name, ...on].join('\n'), html: `${pic ? `<img class="face" src="./people/small/${esc(pic.file)}" alt="" width="84" height="105" loading="lazy" decoding="async">` : ''}<span>${esc(who.name)}<small>${esc(on[0])}</small></span>` };
    }),
    foot: sources.length ? `<section class="words"><h2>${tx('trail.list')}</h2><p>${trail!.id === 'black' ? tx('trail.list.black') : ''}</p><ol class="sources">${sources.map((x) => `<li><span class="kind">${esc(x.name)}</span><a href="${esc(x.source.url)}" rel="noopener">${esc(x.source.label)}</a></li>`).join('')}</ol></section>` : '',
  });
}
