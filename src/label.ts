import { archiveOf, archiveSection } from './archive';
import { facts } from './data/facts';
import { hallById } from './data/halls';
import { people, type Entry } from './data/people';
import { personByName } from './data/persons';
import { inv, pieceById } from './data/pieces';
import { portraits } from './data/portraits';
import type { Source } from './data/schema';
import { sounds } from './data/sounds';
import { trails } from './data/trails';
import { viewsOf } from './data/views';
import { rowKey } from './frame';
import { esc } from './html';
import { icon } from './icons';
import { comma, said, standIn, t, tx } from './i18n';
import { link, shareAddress } from './place';
import { portraitCredit, sourceItems } from './profile';
import { classroom, school, trial } from './school';
import { soundSection } from './sound';
import { tourName, toursNow } from './tour';
import type { Note } from './data/class';
import { poster, posterSet } from './lights';

/** The words of an object: what stands below its picture, and the page behind them that says who made it and what the words rest on. */

/** The name plate of an object, with the number and the name of the hall it stands in. A year that needs a sentence is told in full in its facts. */
export const plateHtml = (id: string): string => {
  const p = pieceById(id)!, x = said.piece(p);
  return `<h1 class="plate"><b class="plate__no" aria-hidden="true">${p.hall}</b><span class="plate__title">${esc(x.name)}</span><span class="plate__sub">${tx('nav.hall', { n: p.hall, name: said.hall(hallById(p.hall)).name })} · <span class="plate__year">${esc(p.yearText && p.yearText.length > 14 ? String(p.year) : x.yearText ?? String(p.year))}</span></span></h1>`;
};

/** The label of an object sometimes names one of its places to look from: "Press the Look in button". There the name is the button. */
function withPlaces(id: string, text: string): string {
  let html = esc(text);
  for (const v of viewsOf(id)) {
    const word = esc(said.view(id, v).label);
    const at = word ? html.indexOf(word) : -1;
    if (at < 0) continue;
    // the quotation marks round a name stay with it, on the same line
    const open = /[«„“"「『‘][\s\u00a0\u202f]?$/.exec(html.slice(0, at))?.[0] ?? '', after = html.slice(at + word.length), shut = /^[\s\u00a0\u202f]?[»“”"」』’][.,。、]?/.exec(after)?.[0] ?? '';
    html = `${html.slice(0, at - open.length)}<span class="named">${open}<button type="button" class="inline" data-view="${v.id}">${word}</button>${shut}</span>${after.slice(shut.length)}`;
  }
  return html;
}

/** What can be made to happen with the object, and the places to stand that the label does not name, as buttons after it. */
function otherPlaces(id: string, text: string): string {
  const rest = viewsOf(id).filter((v) => !text.includes(said.view(id, v).label)), keys = (some: typeof rest) => some.map((v) => `<button type="button" class="inline" data-view="${v.id}">${esc(said.view(id, v).label)}</button>`).join(' ');
  const acts = rest.filter((v) => v.acts), stand = rest.filter((v) => v.kind === 'person' && !v.acts);
  return `${acts.length ? `<p class="places">${keys(acts)}</p>` : ''}${stand.length ? `<p class="places"><span>${tx('piece.places')}</span>${keys(stand)}</p>` : ''}`;
}

const notesOf = (id: string): Note[] => (trial && classroom ? classroom.notesFor(school(), id) : []);
/** Everything the words of an object rest on, each source once. */
export function sourcesOf(id: string): Source[] {
  const all = [...pieceById(id)!.sources];
  for (const extra of [...(facts[id] ? [facts[id].source] : []), ...(trial && classroom ? classroom.classSources(notesOf(id)) : []), ...(people[id]?.sources ?? [])]) if (!all.some((s) => s.url === extra.url)) all.push(extra);
  return all;
}

export function wordsHtml(id: string): string {
  const p = pieceById(id)!, x = said.piece(p), fact = facts[id], notes = notesOf(id), hall = hallById(p.hall);
  const list = (items: string[]) => `<ul>${items.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>`;
  return `<img class="on-paper print-picture" src="${poster(id, 760, true)}" srcset="${posterSet(id, true)}" sizes="400px" alt="" loading="${trial ? 'eager' : 'lazy'}">
<p class="lead">${esc(x.lead)}</p>
${trial && classroom ? classroom.classLine(school(), id, notes) : ''}
<section><h2>${tx('piece.look')}</h2><p>${withPlaces(id, x.look)}</p>${otherPlaces(id, x.look)}</section>
<section><h2>${tx('piece.how')}</h2>${x.how.map((par) => `<p>${esc(par)}</p>`).join('')}</section>
<section><h2>${tx('piece.good')}</h2>${list(x.good)}</section>
<section><h2>${tx('piece.bad')}</h2>${list(x.bad)}</section>
${fact ? `<section class="fact"><h2>${tx('piece.fact')}</h2><p${standIn.fact(id)}>${esc(said.fact(id, fact.text))}</p></section>` : ''}
${trial && classroom ? classroom.inClass(school(), p, notes) : ''}
${notes.length ? `<button class="key key--row" type="button" data-print-notes><span>${tx('teach.printAll')}</span></button>` : ''}
${rowKey(link(`more-${id}`), t('key.more'), ' data-more')}
<button type="button" class="key key--row key--specs" data-act="specs"><span>${tx('stage.stereo')}</span>${icon('glasses')}</button>
<button type="button" class="key key--row" data-act="vr" hidden><span>${tx('walk.vr')}</span></button>
<section class="about-hall"><h2>${tx('nav.hall', { n: hall.id, name: said.hall(hall).name })}</h2><p>${esc(said.hall(hall).intro)}</p></section>
<section class="on-paper"><h2>${tx('piece.sources')}</h2><ol class="sources">${sourceItems(sourcesOf(id))}</ol></section>`;
}

// ---------- who made it, and sources ----------
/**
 * A portrait, where one has been added by hand, with its credit (profile.ts). `named` puts the sitter's name under
 * it: a line that credits several people needs it, or a picture could be taken for the wrong one of them.
 */
const portraitHtml = (name: string, named = false): string => {
  const pic = portraits[name];
  return !pic ? '' : `<figure class="person__pic"><img src="./people/small/${esc(pic.file)}" alt="${esc(name)}" width="84" height="105" loading="lazy" decoding="async"><figcaption>${named ? `<span class="person__name">${esc(name)}</span>` : ''}${portraitCredit(name)}</figcaption></figure>`;
};
/** A name, as a link to the person's own page in the museum. */
export const personNameHtml = (name: string): string => {
  const who = personByName(name);
  return who ? `<a class="person__bio" href="${link(`person-${who.slug}`)}">${esc(name)}</a>` : esc(name);
};
const entryHtml = (id: string, e: Entry, did: string): string => {
  const pics = e.who.map((n) => portraitHtml(n, e.who.length > 1)).join('');
  return `<li class="person"><div><p class="person__who">${e.who.map(personNameHtml).join(esc(comma()))}</p><p class="person__did"${standIn.people(id)}>${esc(did)}</p></div>${pics ? `<div class="person__pics">${pics}</div>` : ''}</li>`;
};

export function moreHtml(id: string): string {
  const p = pieceById(id)!, x = said.piece(p), credit = people[id], told = credit ? said.credit(id, credit) : undefined;
  const row = (k: string, v: string) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  // the guided tours that stop at this object
  const lines = trails.filter((tr) => tr.stops.includes(id)).map((tr) => toursNow().find((x) => x.id === tr.id)).filter((tour) => !!tour);
  return `${credit && told ? `<section><h2>${tx('piece.people')}</h2><ul class="people__list">${credit.people.map((e, k) => entryHtml(id, e, told.did[k])).join('')}</ul>${told.note ? `<p${standIn.people(id)}>${esc(told.note)}</p>` : ''}</section>` : ''}
<section><h2>${tx('about.record')}</h2>${x.aka ? `<p>${tx('piece.aka', { names: x.aka })}</p>` : ''}<dl class="card">
${row(tx('card.no'), inv(p))}${row(tx('card.year'), esc(x.yearText ?? String(p.year)))}${row(tx('card.origin'), esc(x.origin))}
${row(tx('card.status'), `${esc(said.status(p.status))}. ${esc(x.statusNote)}`)}${row(tx('card.principle'), esc(said.principle(p.principle)))}
${p.needs.length ? row(tx('card.properties'), esc(p.needs.map((n) => said.need(n)).join('. '))) : ''}</dl></section>
${soundSection(sounds[id])}
${archiveOf(id).length ? archiveSection(id) : ''}
<section><h2>${tx('piece.sources')}</h2><ol class="sources">${sourceItems(sourcesOf(id))}</ol></section>
<section class="keys"><h2>${tx('about.use')}</h2>
${lines.map((tour) => rowKey(link(tourName(tour, id)), said.tour(tour)!.title, ` data-trail="${tour.id}"`)).join('')}
<button type="button" class="key key--row" data-share="${esc(shareAddress(id))}" data-title="${esc(x.name)}"><span>${tx('piece.share')}</span></button>
<button type="button" class="key key--row" data-print><span>${tx('key.print')}</span></button>
<button type="button" class="key key--row" data-act="ar" hidden><span>${tx('stage.ar')}</span></button>
<p class="says" data-ar-says role="status"></p>
<button type="button" class="key key--row" data-embed="${id}" data-title="${esc(x.name)}" aria-expanded="false" aria-controls="embed-code"><span>${tx('embed.button')}</span></button>
<div class="embed-code" id="embed-code" hidden><p>${tx('embed.says')}</p><textarea readonly rows="4" aria-label="${tx('embed.button')}"></textarea><button type="button" class="key key--row" data-embed-copy><span>${tx('embed.copy')}</span></button></div></section>`;
}
