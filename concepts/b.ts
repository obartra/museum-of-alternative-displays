// Concept B, the building. There is one place, the hall, and one thing to do in it: step up to an object, and step back.
// An object is never a page of its own. The way in and the way out are the door of the building.
import * as k from './core';
const { w } = k, FIRST = 'split-flap';
const backKey = (): k.Key => ({ act: 'back', icon: 'back', word: w('out') });
const home = () => k.go('');
function door() {
  if (!k.isDay()) k.setDay(true); // the door has no key to light it, so it is always lit
  k.screen('object', `<div class="hello"><h1>${k.esc(k.t('site.name'))}</h1><p>${k.esc(w('hello'))}</p></div><div class="view view--hall view--door" data-act="in"><img class="view__still" src="${k.hallPic()}" alt=""><button type="button" class="chip" data-act="in">${k.icon('halls')}<span>${k.esc(w('in'))}</span></button></div>`,
    [{ act: 'find', icon: 'find', word: w('find') }, { act: 'halls', icon: 'halls', word: w('halls') }, { act: 'lang', icon: 'lang', word: w('lang') }, { act: 'about', icon: 'about', word: w('about') }]);
  k.app.style.setProperty('--top', '11rem');
  k.acts({ in: () => k.go(`hall/${FIRST}`), find: () => k.go('find'), halls: () => k.go('halls'), lang: () => k.go('lang'), about: () => k.go('about') });
}
function hall(id: string, straight: boolean) {
  k.screen('object', `<h1 class="plate"><span class="plate__name"></span><span class="plate__sub"></span></h1>${k.hallHtml()}<div class="hold"></div>`, [backKey(), { act: 'closer', icon: 'closer', word: w('closer') }, k.lightKey(), { act: 'next', icon: 'next', word: w('next'), go: true }], k.pieceById(id)!.hall);
  k.app.style.setProperty('--top', '11.5rem');
  let h: k.Handle | undefined, near = false, wanting = straight, shown = '';
  const g = () => b.gallery();
  const name = (x: string) => {
    if (x === shown) return;
    shown = x;
    const p = k.pieceById(x)!, d = k.said.piece(p);
    k.app.dataset.hall = String(p.hall);
    k.app.querySelector('.plate__name')!.textContent = d.name; k.app.querySelector('.plate__sub')!.textContent = d.yearText ?? String(p.year);
    k.app.querySelector('.hold')!.innerHTML = k.wordsHtml(x);
  };
  const keys = () => {
    k.setKey('back', w(near ? 'away' : 'out'), 'back');
    if (!near) { b.chip(w('up')); b.say(''); }
  };
  // stepping up and going closer are two steps in, and the same key, Step back, undoes them one at a time
  const step = async (x: string, closer = false) => {
    if (!g() || near) return;
    near = true; k.toTop(); k.step(off);
    await g()!.stepUp(x);
    h = k.handle(x, () => g()?.look, false, (s) => { b.chip(s.chip); b.say(s.say); });
    k.app.querySelector('.view')!.classList.add('is-up');
    keys();
    if (closer) h.further();
  };
  const off = () => { if (!near) return; near = false; h = undefined; g()?.stepBack(); k.app.querySelector('.view')!.classList.remove('is-up'); keys(); };
  const b = k.runHall(id, { chip: 'up', touched: (x) => { if (near) h?.touch(); else void step(x); }, where: (x) => { if (x) name(x); }, onReady: () => { if (wanting) { wanting = false; void step(id); } } });
  name(id);
  const box = k.app.querySelector<HTMLElement>('.view')!;
  // up close the hall no longer hears a tap: it is the object's
  let x0 = 0, y0 = 0;
  box.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; }, true);
  box.addEventListener('pointerup', (e) => { if (near && h && !(e.target as Element).closest('button') && Math.hypot(e.clientX - x0, e.clientY - y0) < 8) h.touch(); }, true);
  box.querySelector('.chip')!.addEventListener('keydown', (e) => { if (near) h?.key(e as KeyboardEvent); });
  k.onLight((on) => k.setKey('light', w(on ? 'dark' : 'light'), on ? 'dark' : 'light'));
  k.acts({ back: () => { if (near) k.unstep(); else home(); }, closer: () => { if (near) h?.further(); else void step(b.here(), true); }, light: () => k.setDay(!k.isDay()), next: () => b.next('hall', off), more: () => k.go(`more/${b.here()}`) });
}
const away = () => ({ ...backKey(), word: w('close'), icon: 'close' });
void k.begin(([page, id, up]) => {
  if (page === 'hall') hall(k.pieceById(id) ? id : FIRST, up === 'up');
  else if (page === 'find') k.findPage(away(), home, (x) => k.go(`hall/${x}/up`));
  else if (page === 'halls') k.hallsPage(away(), home, (n) => k.go(`hall/${k.inHall(n)[0].id}`));
  else if (page === 'lang') k.langPage(away(), home);
  else if (page === 'about') k.aboutPage(away(), home);
  else if (page === 'more' && k.pieceById(id)) k.morePage(id, away(), () => k.go(`hall/${id}/up`));
  else door();
});
