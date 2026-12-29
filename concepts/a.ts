// Concept A, one object. The museum opens on an object. There is no home page: the first screen is the first object, with
// one sentence over it. Everything that is not the object is behind one key, Menu, which is in the same place everywhere.
import * as k from './core';
const { w } = k, FIRST = 'split-flap';
let last = '';
const back = () => { if (last) k.go(last); else k.go(''); };
const close: k.Key = { act: 'close', icon: 'close', word: '' };
const shut = () => ({ ...close, word: w('close') });
const menuKey = (): k.Key => ({ act: 'menu', icon: 'menu', word: w('menu') });
function object(id: string, first: boolean) {
  last = first ? '' : `object/${id}`;
  const p = k.pieceById(id)!;
  k.screen('object', `${first ? `<div class="hello"><h1>${k.esc(k.t('site.name'))}</h1><p>${k.esc(w('hello'))}</p></div>` : k.plateHtml(id)}${k.objectHtml(id)}${first ? k.plateHtml(id).replaceAll('h1', 'h2') : ''}${k.wordsHtml(id)}`,
    [menuKey(), { act: 'closer', icon: 'closer', word: w('closer') }, k.lightKey(), { act: 'next', icon: 'next', word: w('next'), go: true }], p.hall);
  k.app.style.setProperty('--top', first ? '15.5rem' : '11.5rem');
  const h = k.runObject(id, false, (near) => k.setKey('closer', w(near ? 'away' : 'closer'), near ? 'away' : 'closer'));
  k.onLight((on) => k.setKey('light', w(on ? 'dark' : 'light'), on ? 'dark' : 'light'));
  k.acts({ menu: () => k.go('menu'), closer: () => h.closer(), light: () => k.setDay(!k.isDay()), next: () => k.go(`object/${k.nextOf(id)}`), more: () => k.go(`more/${id}`) });
}
function menu() {
  const rows: k.Key[] = [{ act: 'start', icon: 'start', word: w('start') }, { act: 'find', icon: 'find', word: w('find') }, { act: 'walk', icon: 'walk', word: w('walk') }, { act: 'lang', icon: 'lang', word: w('lang') }, { act: 'about', icon: 'about', word: w('about') }];
  k.screen('list', `<h1 class="head">${k.esc(w('menu'))}</h1><div class="menu">${rows.map((r) => `<button type="button" class="key key--row" data-act="${r.act}">${k.icon(r.icon!)}<span>${k.esc(r.word)}</span></button>`).join('')}</div>`, [shut()]);
  k.acts({ close: back, start: () => k.go(''), find: () => k.go('find'), walk: () => k.go(`walk/${last.startsWith('object/') ? last.split('/')[1] : FIRST}`), lang: () => k.go('lang'), about: () => k.go('about') });
}
function walk(id: string) {
  k.screen('object', `<p class="where"></p>${k.hallHtml()}<div class="words"><p class="lead"></p></div>`, [{ act: 'leave', icon: 'close', word: w('leave') }, { act: 'look', icon: 'closer', word: w('look') }, k.lightKey(), { act: 'next', icon: 'next', word: w('next'), go: true }]);
  k.app.style.setProperty('--top', '10rem');
  const b = k.runHall(id, { chip: 'walkto', touched: (x) => k.go(`object/${x}`), where: (x, hall) => {
    if (hall) { k.app.dataset.hall = String(hall); k.app.querySelector('.where')!.innerHTML = `<b>${hall}</b><span>${k.esc(k.said.hall(k.hallById(hall)).name)}</span>`; }
    k.app.querySelector('.lead')!.textContent = x ? k.said.piece(k.pieceById(x)!).name : '';
  } });
  k.onLight((on) => k.setKey('light', w(on ? 'dark' : 'light'), on ? 'dark' : 'light'));
  k.acts({ leave: () => k.go(''), look: () => k.go(`object/${b.here()}`), light: () => k.setDay(!k.isDay()), next: () => b.next('walk') });
}
void k.begin(([page, id]) => {
  if (page === 'object' && k.pieceById(id)) object(id, false);
  else if (page === 'menu') menu();
  else if (page === 'find') k.findPage(shut(), back, (x) => k.go(`object/${x}`));
  else if (page === 'lang') k.langPage(shut(), back);
  else if (page === 'about') k.aboutPage(shut(), back);
  else if (page === 'more' && k.pieceById(id)) k.morePage(id, shut(), () => k.go(`object/${id}`));
  else if (page === 'walk') walk(k.pieceById(id) ? id : FIRST);
  else object(FIRST, true);
});
