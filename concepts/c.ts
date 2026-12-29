// Concept C, the shelf. The first page is every object in one list of pictures. An object has one way back, to the shelf,
// and each of its keys shows a picture of what it will do.
import * as k from './core';
import { viewsOf } from '../src/data/views';
const { w } = k;
let seat = 0;
/** The dark belongs to the objects and the halls. The shelf is always lit, since it has no key to light it. */
const lit = () => { if (!k.isDay()) k.setDay(true); };
const allKey = (word = w('all')): k.Key => ({ act: 'back', icon: 'back', word });
const home = () => k.go('');
function shelf() {
  lit();
  k.screen('list', `<div class="hello"><h1>${k.esc(k.t('site.name'))}</h1><p>${k.esc(w('hello'))}</p><p class="hint">${k.esc(w('touch'))}</p></div><div class="rows rows--shelf">${k.halls.map((h) => k.inHall(h.id).map((p) => k.rowHtml(p.id)).join('')).join('')}</div>`,
    [{ act: 'find', icon: 'find', word: w('find') }, { act: 'walk', icon: 'walk', word: w('walk') }, { act: 'lang', icon: 'lang', word: w('lang') }]);
  k.acts({ find: () => k.go('find'), walk: () => k.go('walk'), lang: () => k.go('lang') });
  k.onRows('piece', (id) => k.go(`object/${id}`));
  // the visitor comes back to where they left the shelf
  const y = seat; if (y) setTimeout(() => window.scrollTo(0, y), 0);
  const keep = () => { seat = window.scrollY; };
  setTimeout(() => window.addEventListener('scroll', keep, { passive: true }), 60);
  k.onLeave(() => window.removeEventListener('scroll', keep));
}
function object(id: string) {
  const p = k.pieceById(id)!, next = k.nextOf(id);
  const v = viewsOf(id).slice().sort((a, b) => Number(a.kind !== 'detail') - Number(b.kind !== 'detail'))[0];
  const close = `./close/${id}.webp`, dark = () => k.poster(id, 380, !k.isDay());
  k.screen('object', `${k.plateHtml(id)}${k.objectHtml(id)}${k.wordsHtml(id)}`,
    [allKey(), { act: 'closer', pic: v ? close : k.poster(id, 380), word: w('closer') }, { act: 'light', pic: dark(), word: w(k.isDay() ? 'dark' : 'light') }, { act: 'next', pic: k.poster(next, 380), word: w('next'), go: true }], p.hall);
  k.app.style.setProperty('--top', '13.5rem');
  const h = k.runObject(id, true, (near) => k.setKey('closer', w(near ? 'away' : 'closer'), undefined, near ? k.poster(id, 380) : close));
  k.onLight((on) => { k.setKey('light', w(on ? 'dark' : 'light'), undefined, dark()); if (h.near) k.setKey('closer', w('away'), undefined, k.poster(id, 380)); k.setKey('next', w('next'), undefined, k.poster(next, 380)); });
  k.acts({ back: home, closer: () => h.closer(), light: () => k.setDay(!k.isDay()), next: () => k.go(`object/${next}`), more: () => k.go(`more/${id}`) });
}
function walk(id: string) {
  k.screen('object', `<p class="where"></p>${k.hallHtml()}<div class="words"><p class="lead"></p></div>`, [allKey(w('leave')), { act: 'look', icon: 'closer', word: w('look') }, k.lightKey(), { act: 'next', icon: 'next', word: w('next'), go: true }]);
  k.app.style.setProperty('--top', '10rem');
  const b = k.runHall(id, { chip: 'walkto', touched: (x) => k.go(`object/${x}`), where: (x, hall) => {
    if (hall) { k.app.dataset.hall = String(hall); k.app.querySelector('.where')!.innerHTML = `<b>${hall}</b><span>${k.esc(k.said.hall(k.hallById(hall)).name)}</span>`; }
    k.app.querySelector('.lead')!.textContent = x ? k.said.piece(k.pieceById(x)!).name : '';
  } });
  k.onLight((on) => k.setKey('light', w(on ? 'dark' : 'light'), on ? 'dark' : 'light'));
  k.acts({ back: home, look: () => k.go(`object/${b.here()}`), light: () => k.setDay(!k.isDay()), next: () => b.next('walk') });
}
void k.begin(([page, id]) => {
  if (page === 'object' && k.pieceById(id)) object(id);
  else if (page === 'find') k.findPage(allKey(w('close')), home, (x) => k.go(`object/${x}`));
  else if (page === 'lang') k.langPage(allKey(w('close')), home);
  else if (page === 'more' && k.pieceById(id)) k.morePage(id, allKey(w('close')), () => k.go(`object/${id}`));
  else if (page === 'walk') walk(k.pieceById(id) ? id : 'split-flap');
  else shelf();
});
