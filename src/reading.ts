import { archiveCount, creditsList, wireArchive } from './archive';
import { appHtml } from './app';
import { brief } from './brief';
import { helped } from './data/helped';
import { facts } from './data/facts';
import { people } from './data/people';
import { personBySlug, persons } from './data/persons';
import { pieceById, pieces } from './data/pieces';
import { portraits } from './data/portraits';
import type { SourceKind } from './data/schema';
import { trails } from './data/trails';
import { tourById, type Tour } from './data/tours';
import { exhibitAt, weekAt } from './data/week';
import { acts, app, onLeave, rowKey, screen, titled } from './frame';
import { esc } from './html';
import { comma, langNow, rich, said, standIn, t, tx } from './i18n';
import { keepHtml, showKeep } from './keep';
import { moreHtml, personNameHtml, plateHtml } from './label';
import { isDay, onLights, poster, setDay } from './lights';
import { backKey } from './lists';
import { link, typedPath } from './place';
import { lowPower, setLowPower } from './power';
import { elsewhereItem, lifeOf, portraitCredit, portraitEmail, sourceItems } from './profile';
import { classroom, school, trial } from './school';
import { AUTHOR, LICENCE, REPO } from './site';
import { wireSounds } from './sound';
import { preview, spokenMinutes, tourName, tourPageHtml, toursNow } from './tour';

/** The pages to read: who made an object, a person, the words of a tour, the museum itself and its settings. */

// ---------- who made it, and sources ----------
export function morePage(id: string): boolean {
  const p = pieceById(id);
  if (!p) return false;
  const name = said.piece(p).name;
  screen({ kind: 'text', title: titled(`${name}: ${t('key.more')}`), hall: p.hall, top: `<div class="scr__top">${plateHtml(id)}</div>`, keys: [backKey()], rest: `<div class="words">${moreHtml(id)}</div>` });
  onLeave(wireArchive(app, id, name));
  onLeave(wireSounds(app));
  const ar = app.querySelector<HTMLButtonElement>('[data-act="ar"]')!, says = app.querySelector<HTMLElement>('[data-ar-says]')!;
  void canShowInRoom().then((yes) => { ar.hidden = !yes; });
  acts({
    ar: () => {
      // the object is built a second time, table sized, and stands in the visitor's own room for as long as they look
      ar.disabled = true; says.textContent = t('stage.ar.preparing');
      void import('./three/ar').then(({ showInRoom }) => showInRoom(id, { hint: t('stage.ar.hint'), placed: t('stage.ar.placed'), close: t('stage.close') }))
        .then(() => { says.textContent = ''; }, () => { says.textContent = t('stage.ar.fail'); })
        .finally(() => { ar.disabled = false; });
    },
  });
  return true;
}
/** Whether this browser can put an object in the visitor's own room. It asks the browser only: the code that does the work is fetched when the key is pressed. */
let roomReady: Promise<boolean> | undefined;
const canShowInRoom = (): Promise<boolean> => (roomReady ??= (async () => {
  const xr = (navigator as Navigator & { xr?: { isSessionSupported(mode: string): Promise<boolean> } }).xr;
  try { return !!xr && (await xr.isSessionSupported('immersive-ar')); } catch { return false; }
})());

// ---------- a person ----------
let profiles: typeof import('./data/profiles') | undefined;
export async function loadProfiles(): Promise<void> {
  try { profiles ??= await import('./data/profiles'); } catch { /* the lines on the labels are still available */ }
}
export const haveProfiles = (): boolean => !!profiles;
/**
 * The page of one person: who they were, where an account has been written (data/person-bios.ts), every line the
 * museum has on them with its object, the sources those rest on, and where to read more outside the museum.
 */
export function personPage(slug: string): boolean {
  const who = personBySlug(slug);
  if (!who) return false;
  const bio = profiles?.bios[who.name], out = profiles?.personLinks[who.name], pic = portraits[who.name];
  const lines = who.on.map(({ piece, k }) => said.credit(piece, people[piece]).did[k]), first = pieceById(who.on[0].piece)!;
  // the account in the language in use or, where it is not translated yet, in English and marked as English
  const about = bio ? said.bio(who.slug, bio.about) : [], english = bio ? standIn.bio(who.slug, bio.about) : '', life = lifeOf(bio);
  const sources = profiles?.personSources(who) ?? who.on.flatMap(({ piece }) => people[piece].sources ?? []);
  // the guided tours that tell of this person
  const lanes = trails.filter((tr) => who.on.some(({ entry }) => tr.who(entry).includes(who.name))).map((tr) => toursNow().find((x) => x.id === tr.id)).filter((x): x is Tour => !!x);
  screen({
    kind: 'text', title: titled(who.name), says: brief(lines[0]), hall: first.hall,
    top: `<div class="scr__top"><h1 class="plate"><span class="plate__title">${esc(who.name)}</span>${life ? `<span class="plate__sub">${life}</span>` : ''}</h1></div>`, keys: [backKey()],
    rest: `<div class="words">${pic ? `<figure class="portrait"><img src="./people/${esc(pic.file)}" alt="${esc(who.name)}" decoding="async" fetchpriority="high"><figcaption>${portraitCredit(who.name)}</figcaption></figure>` : ''}
${about.map((line, i) => `<p${i ? '' : ' class="lead"'}${english}>${esc(line)}</p>`).join('')}
<section><h2>${tx('person.in')}</h2>${who.on.map(({ piece, entry }, n) => {
    const p = pieceById(piece)!, others = entry.who.filter((name) => name !== who.name);
    return `<div class="made"><p${standIn.people(piece)}>${esc(lines[n])}</p>${others.length ? `<p>${tx('person.with', { names: '\u0001' }).replace('\u0001', others.map(personNameHtml).join(esc(comma())))}</p>` : ''}<a class="row" href="${link(`piece-${p.id}`)}"><img src="${poster(p.id, 380, true)}" alt="" width="380" height="380" loading="lazy" decoding="async"><span>${esc(said.piece(p).name)}</span></a></div>`;
  }).join('')}</section>
${lanes.map((tour) => rowKey(link(tourName(tour)), said.tour(tour)!.title, ` data-trail="${tour.id}"`)).join('')}
${sources.length ? `<section><h2>${tx('piece.sources')}</h2><ol class="sources">${sourceItems(sources)}</ol></section>` : ''}
${out ? `<section><h2>${tx('person.elsewhere')}</h2><ol class="sources">${elsewhereItem(out)}</ol></section>` : ''}
${rowKey(link('people'), t('people.more'))}</div>`,
  });
  return true;
}

// ---------- the words of a guided tour ----------
export function tourPage(id: string): boolean {
  const tour = tourById(id), told = tour && said.tour(tour);
  if (!tour || !told) return false;
  if (tour.draft) preview();
  screen({ kind: 'text', title: titled(told.title), says: told.lead, top: `<div class="scr__top"><h1 class="head">${esc(told.title)}</h1></div>`, keys: [backKey()], rest: `<div class="words">${tourPageHtml(tour)}</div>` });
  return true;
}

// ---------- the end of the short visit ----------
export function visitEnd(): void {
  screen({
    kind: 'text', title: titled(t('visit.kind')), top: `<div class="scr__top"><h1 class="head">${tx('visit.end.title')}</h1></div>`, keys: [backKey()],
    rest: `<div class="words"><p>${tx('visit.end.1')}</p><p>${tx('visit.end.2')}</p>${rowKey(link('halls'), t('key.halls'))}${rowKey(link('index'), t('key.find'))}</div>`,
  });
}

// ---------- about ----------
/** The day of the last change to the museum, put in by the build. Empty when the build could not tell. */
declare const __CHANGED__: string;
/** That day in the visitor's language. */
function changedOn(): string {
  const day = typeof __CHANGED__ === 'string' && /^\d{4}-\d\d-\d\d$/.test(__CHANGED__) ? new Date(`${__CHANGED__}T12:00:00Z`) : null;
  if (!day) return '';
  const date = new Intl.DateTimeFormat(langNow().tag, { dateStyle: 'long', timeZone: 'UTC' }).format(day);
  return `<p><time datetime="${__CHANGED__}">${tx('about.changed', { date })}</time></p>`;
}

export function aboutPage(): void {
  const kinds = new Map<SourceKind, number>();
  for (const p of pieces) {
    const own = facts[p.id]?.source, all = [...p.sources, ...(own ? [own] : []), ...(trial && classroom ? classroom.classSources(classroom.notesFor(school(), p.id)) : [])];
    for (const src of new Map(all.map((s) => [s.url, s])).values()) kinds.set(src.kind, (kinds.get(src.kind) ?? 0) + 1);
  }
  const total = [...kinds.values()].reduce((a, b) => a + b, 0), held = archiveCount();
  const byKind = [...kinds.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n} ${said.sourceKind(k)}`).join(comma());
  const week = pieceById(exhibitAt(weekAt(Date.now())))!;
  screen({
    kind: 'text', title: titled(t('nav.about')), says: t('about.says'),
    top: `<div class="scr__top"><h1 class="head">${tx('key.about')}</h1></div>`, keys: [backKey()],
    rest: `<div class="words">
<div class="keys">${toursNow().map((tour) => { const n = spokenMinutes(tour); return rowKey(link(tourName(tour)), `${t('tour.label')}: ${said.tour(tour)!.title}${n ? ` (${t('about.minutes', { n })})` : ''}`, ` data-trail="${tour.id}"`); }).join('')}
${rowKey(link('visit'), `${t('visit.kind')}: ${t('visit.title')}`)}
${rowKey(link(`piece-${week.id}`), `${t('entrance.week')}: ${said.piece(week).name}`)}
${rowKey(link('people'), t('about.people'))}
${rowKey(link('teach'), t('teach.nav'), ' data-reload')}
${rowKey(link('settings'), t('about.settings'))}</div>
<p class="lead">${tx('entrance.intro')}</p>
<section><h2>${tx('about.began')}</h2><p>${rich('about.began.1', { a: 'https://blair-neal.gitbook.io/survey-of-alternative-displays' })}</p></section>
<section><h2>${tx('about.piece')}</h2><p>${tx('about.piece.1')}</p></section>
<section><h2>${tx('about.view')}</h2><p>${tx('about.view.1')}</p>
<p>© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, <a href="https://overturemaps.org/">Overture Maps</a>, <a href="https://www.scne.es/">scne.es</a>, <a href="https://www.icgc.cat/">Institut Cartogràfic i Geològic de Catalunya</a></p></section>
<section><h2>${tx('about.sourced')}</h2><p>${tx('about.sourced.1')}</p><p>${tx('about.sourced.2', { links: total, kinds: byKind })}</p><p>${tx('about.sourced.3')}</p></section>
<section><h2>${tx('about.pictures')}</h2><p>${tx('about.pictures.1')}</p><p>${tx('about.pictures.2')}</p>${held ? `<p>${tx('about.pictures.archive')}</p>` : ''}<p>${tx('about.portraits')}</p>${toursNow().length ? `<p>${tx('about.tour')}</p>` : ''}</section>
<section><h2>${tx('about.corrections')}</h2><p>${rich('about.corrections.1', { a: `${REPO}/issues`, b: REPO })}</p></section>
<section><h2>${tx('about.helped')}</h2>${helped.map((x) => `<p>${rich(x.key, { a: x.url })}</p>`).join('')}</section>
<section><h2>${tx('about.licence')}</h2><p>${rich('about.licence.1', { a: LICENCE }, { name: AUTHOR })}</p><p>${tx('about.licence.2')}</p>
<p>${tx('about.removal.1', { email: portraitEmail }).replace(portraitEmail, `<a href="mailto:${portraitEmail}">${portraitEmail}</a>`)}</p>
<p>${tx('about.thanks')}</p><p>${tx('about.author', { name: AUTHOR })}</p><p>${tx('about.counted')}</p>${changedOn()}</section>
${held ? rowKey(link('credits'), t('about.credits')) : ''}
</div>`,
  });
}
/** Every archive picture with its full credit. */
export function creditsPage(): void {
  screen({ kind: 'text', title: titled(t('about.credits')), top: `<div class="scr__top"><h1 class="head">${tx('about.credits')}</h1></div>`, keys: [backKey()], rest: `<div class="words"><p>${tx('about.credits.1', { n: archiveCount() })}</p><p>${rich('about.credits.night', { a: 'https://commons.wikimedia.org/wiki/File:Manresa_-_52669940341.jpg', b: 'https://creativecommons.org/licenses/by/2.0/', c: 'https://github.com/microsoft/Microsoft-Rocketbox' })}</p>${creditsList()}</div>` });
}

// ---------- settings ----------
export function settingsPage(): void {
  const key = (keys: string[], what: string) => `<div><dt>${keys.map((k) => `<kbd>${esc(k)}</kbd>`).join(' ')}</dt><dd>${what}</dd></div>`;
  screen({
    kind: 'text', title: titled(t('about.settings')), top: `<div class="scr__top"><h1 class="head">${tx('about.settings')}</h1></div>`, keys: [backKey()],
    rest: `<div class="words"><section><button type="button" class="key key--row" data-act="light"><span></span></button></section><section><h2>${tx('foot.calm')}</h2><p>${tx('settings.power')}</p><button type="button" class="key key--row" data-act="power" aria-pressed="${lowPower()}"><span></span></button></section>
${appHtml()}${keepHtml()}
<section class="keylist"><h2>${tx('keys.title')}</h2><dl>${key(['Tab'], tx('keys.tab'))}${key(['Enter'], tx('keys.press'))}${key(['\u2190', '\u2192'], tx('keys.step'))}${key(['A', 'D'], tx('keys.sides'))}${key(['Esc'], t('key.back'))}${key(['1', '7'], tx('key.halls'))}${key(['L'], `${tx('key.dark')}, ${tx('key.light')}`)}${key(['F'], tx('key.full'))}${key(['G'], tx('stage.stereo'))}${key(['+', '-'], tx('keys.zoom'))}${key(['W', 'A', 'S', 'D'], tx('keys.walk'))}</dl></section></div>`,
  });
  const power = app.querySelector<HTMLElement>('[data-act="power"]')!;
  const draw = () => { const on = lowPower(); power.setAttribute('aria-pressed', String(on)); power.querySelector('span')!.textContent = t(on ? 'settings.power.off' : 'settings.power.on'); };
  const lit = app.querySelector<HTMLElement>('[data-act="light"] span')!, tellLight = () => { lit.textContent = t(isDay() ? 'key.dark' : 'key.light'); };
  draw(); tellLight(); onLeave(onLights(tellLight));
  acts({ power: () => { setLowPower(!lowPower()); draw(); }, light: () => setDay(!isDay()) });
  void showKeep();
}

// ---------- nothing here ----------
export function lostPage(): void {
  // one letter off a piece or a person, and the page names the place the visitor most likely meant
  const m = /^(piece|person)\/([a-z0-9-]+)$/.exec(typedPath());
  const near = m ? closest(m[2], m[1] === 'piece' ? pieces.map((p) => p.id) : persons.map((x) => x.slug)) : undefined;
  const meant = near ? rowKey(link(`${m![1]}-${near}`), t('missing.near', { a: '', '/a': '', name: m![1] === 'piece' ? said.piece(pieceById(near)!).name : personBySlug(near)!.name }).replace(/\{\/?a\}/g, '')) : '';
  screen({ kind: 'text', title: titled(t('missing.page')), top: `<div class="scr__top"><h1 class="head">${tx('missing.title')}</h1></div>`, keys: [{ act: 'door', icon: 'out', word: t('key.door') }], rest: `<div class="words"><p>${rich('missing.text', { a: link(''), b: link('index') })}</p>${meant}</div>` });
}
/** The word in `list` fewest edits away from `word`, if it is no more than two edits and a third of the word away. */
function closest(word: string, list: string[]): string | undefined {
  const far = (a: string, b: string) => {
    let row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  };
  let best: string | undefined, least = Math.min(2, Math.ceil(word.length / 3));
  for (const w of list) { const d = far(word, w); if (d <= least) { best = w; least = d - 1; } }
  return best;
}
