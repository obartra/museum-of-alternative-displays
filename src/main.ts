import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import { wireApp } from './app';
import { benchmarkPage, wantsBenchmark } from './benchmark';
import { building, door, getReady, inHallNow } from './building';
import { pieceById } from './data/pieces';
import { acts, app, leaveScreen, titled } from './frame';
import { esc } from './html';
import { langNow, t, useLang, wanted, type Lang } from './i18n';
import { wireKeep } from './keep';
import './lights';
import { findPage, forget, hallsPage, languagePage, peoplePage } from './lists';
import { goBack, goTo, langOfAddress, leaveAsSent, link, nameNow, settle, stepNow, stepTo, wirePlaces } from './place';
import { aboutPage, creditsPage, haveProfiles, loadProfiles, lostPage, morePage, personPage, settingsPage, tourPage, visitEnd } from './reading';
import { classroom, loadClassroom, noSchool, school, trial } from './school';
import { findKept, greet } from './tour';
import { workshop } from './workshop';

/**
 * The museum is one page. This is its router: it reads the place from the address and has it drawn. The building is
 * in building.ts, the lists in lists.ts and the pages to read in reading.ts.
 */
const root = document.documentElement;
root.dataset.lights ||= 'on';

// The still pictures show no hours and minutes of their own: src/clock/face.ts puts the visitor's time on those of the clocks, whichever page they are on.
document.addEventListener('load', (e) => {
  const img = e.target;
  if (img instanceof HTMLImageElement && /\/(?:posters\/|stands\/|door-)|^blob:/.test(img.currentSrc)) void import('./clock/face').then(({ meet }) => meet(img), () => undefined);
}, true);

/** Where each entry of the browser's history was scrolled to, kept while the page stays open. */
let seat = 0, newest = Date.now();
const places = new Map<number, number>();
try { history.scrollRestoration = 'manual'; } catch { /* the browser keeps its own way */ }
window.addEventListener('scroll', () => { places.set(seat, window.scrollY); }, { passive: true });
window.addEventListener('pagehide', () => { try { sessionStorage.setItem(`y ${seat}`, String(Math.round(window.scrollY))); } catch { /* the place is not kept */ } });
const keptY = (n: number): number | undefined => { try { const v = sessionStorage.getItem(`y ${n}`); return v === null ? undefined : Number(v); } catch { return undefined; } };

/** The way back from a list or a page to read, where the visitor came to it from outside: these lead to About, the others to the door. */
const parent = (name: string): string => /^(?:settings|credits|people|teach|words-|visit-end)/.test(name) ? 'about' : /^person-/.test(name) ? 'people' : /^more-/.test(name) ? name.replace('more-', 'piece-') : '';

let teaching: typeof import('./teaching') | undefined, shown: string | null = null;
/** Draw the page of a place that is not in the building. Says whether there is one. */
function page(name: string): boolean {
  const rest = (kind: string) => (name.startsWith(`${kind}-`) ? name.slice(kind.length + 1) : '');
  if (!name) door();
  else if (name === 'index' || name === 'depot') { findPage(); getReady(); }
  else if (name === 'halls') { hallsPage(); getReady(); }
  else if (name === 'language') languagePage(pickLanguage);
  else if (name === 'people') peoplePage();
  else if (name === 'about') aboutPage();
  else if (name === 'settings') settingsPage();
  else if (name === 'credits') creditsPage();
  else if (name === 'visit-end') visitEnd();
  else if (rest('more')) return morePage(rest('more'));
  else if (rest('person')) return personPage(rest('person'));
  else if (rest('words')) return tourPage(rest('words'));
  else if (trial && classroom?.hasTeaching(school()) && (name === 'teach' || name.startsWith('pupil-'))) return schoolPage(name);
  else return false;
  return true;
}
/** The teachers' page and the page of one activity: they have a stylesheet of their own. */
function schoolPage(name: string): boolean {
  const words = school();
  if (name === 'teach') {
    document.title = titled(t('teach.title'));
    app.innerHTML = `<main id="main" class="school" tabindex="-1">${teaching!.teach(words)}<nav class="dock" data-rows="1" data-keys="2"><button type="button" class="key" data-act="goback"><span>${esc(t('key.goback'))}</span></button><button type="button" class="key" data-act="language"><span>${esc(t('lang.label'))}</span></button></nav></main>`;
    acts({ language: () => stepTo('language') });
    teaching!.wireTeach(words);
    return true;
  }
  const [, id, kind] = /^pupil-([a-z0-9-]+)-(try|work|guess|argue)$/.exec(name) ?? [];
  const n = id && classroom!.notesFor(words, id).find((x) => x.kind === kind);
  if (!n) return false;
  document.title = titled(`${words.piece(pieceById(id)!).name} · ${t(`class.${n.kind}`)}`);
  app.innerHTML = `<main id="main" class="school" tabindex="-1">${classroom!.pupilPage(words, id, n)}</main>`;
  const screen = app.querySelector<HTMLButtonElement>('[data-screen]')!, paper = app.querySelector<HTMLButtonElement>('[data-paper]')!;
  screen.hidden = !document.fullscreenEnabled;
  screen.onclick = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void root.requestFullscreen().catch(() => { screen.hidden = true; }); };
  paper.hidden = false;
  paper.onclick = () => window.print();
  return true;
}

function route(): void {
  const [name, query] = nameNow().split('?');
  // equipment, checklists and filtering are only needed on the teachers' page
  if (trial && name === 'teach' && !teaching) {
    void import('./teaching').then((module) => { teaching = module; if (nameNow() === 'teach') route(); }, () => {
      if (nameNow() === 'teach' && document.querySelector('[data-plain]')) { root.classList.remove('js'); leaveAsSent(); }
    });
    return;
  }
  if (workshop(name, query)) { leaveScreen(); return; }
  const step = stepNow(), back = typeof step.seat === 'number', was = shown, stayed = inHallNow();
  seat = back ? step.seat! : ++newest;
  let lost = false, inside = false;
  if (wantsBenchmark(name)) { leaveScreen(); benchmarkPage(); }
  else {
    inside = building(name);
    if (!inside) { leaveScreen(); if (!page(name)) { lost = true; lostPage(); } }
  }
  root.classList.toggle('embedded', name.startsWith('embed-'));
  // The address bar is brought to the address this place is written with: an old address with a # becomes the
  // folder of the place, and the language in use stands in front. An address with nothing behind it is left alone.
  const place = name === 'depot' ? 'index' : name;
  if (shown?.startsWith('pupil-') && !name.startsWith('pupil-')) document.querySelector('meta[name="robots"][content="noindex"]')?.remove();
  settle(lost ? null : place);
  // A place with words of its own has a page of its own on the server. That is the address a search engine should
  // take for it. The hall in front of an object, a tour under way and the lists behind a # are states of the entrance.
  const own = !lost && !link(place).includes('#'), canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canon) canon.href = new URL(link(own ? place : ''), document.baseURI).href;
  // what the page as the server sent it says of itself to a search engine is true of that place only
  for (const data of document.querySelectorAll<HTMLElement>('script[type="application/ld+json"]')) if (data.dataset.place !== `${langOfAddress()} ${place}`) data.remove();
  if (!back) try { history.replaceState({ ...step, seat }, ''); } catch { /* the place is not kept */ }
  document.body.dataset.ready = '1';
  shown = name;
  // a step inside the hall keeps the page and the keyboard where they are. The building sees to its own top
  if (inside && stayed) return;
  // a new place opens at its top. One the visitor comes back to opens where they left it
  if (!location.hash.startsWith('#in-class-')) window.scrollTo({ top: back ? places.get(seat) ?? keptY(seat) ?? 0 : 0, behavior: 'instant' });
  // Whoever has pressed Find an object can type at once: a phone brings up its letters only while the press lasts.
  // Whoever comes back to the list sees the list, and no letters over it
  const box = name === 'index' && !back && was !== null ? app.querySelector<HTMLInputElement>('.find input') : null;
  if (box && !box.value) box.focus({ preventScroll: true });
  const active = document.activeElement;
  if (was !== null && (!active || active === document.body || !active.isConnected)) {
    // A screen reader or a keyboard starts at the new heading, or back on the row the visitor had chosen.
    const row = back ? [...app.querySelectorAll<HTMLElement>('a:not([hidden])')].find((el) => el.getAttribute('href') === link(was)) : undefined;
    const target = row ?? app.querySelector<HTMLElement>('h1') ?? document.getElementById('main')!;
    if (!row) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    if (row) requestAnimationFrame(() => { if (document.activeElement === row) row.scrollIntoView({ block: 'nearest', behavior: 'instant' }); });
  }
}

async function go(): Promise<void> {
  const to = nameNow();
  if (to.startsWith('person-') && !haveProfiles()) {
    await loadProfiles();
    // Back or another link may have won the race with the download
    if (nameNow() !== to) return;
  }
  route();
}

// ---------- keys and links that are the same on every page ----------
document.addEventListener('click', (e) => {
  const el = e.target as HTMLElement;
  // a link into a guided tour, followed in this window: the guide may begin, since only a click lets a page start a voice
  const into = el.closest<HTMLAnchorElement>('a[href*="#tour-"]');
  if (into && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) greet(into.hash);
  const act = el.closest<HTMLElement>('[data-act]')?.dataset.act;
  if (act === 'goback') { if (shown === 'index' || shown === 'people') forget(); goBack(parent(shown ?? '')); }
  if (act === 'door') goTo(link(''));
  if (el.closest('[data-print]')) window.print();
  // Share: the address of an object's own page goes to the device's share sheet, or to the clipboard where there is none
  const share = el.closest<HTMLElement>('[data-share]');
  if (share) {
    const url = new URL(share.dataset.share ?? './', document.baseURI).href, title = share.dataset.title ?? document.title;
    if (typeof navigator.share === 'function') void navigator.share({ title, url }).catch(() => undefined);
    else void navigator.clipboard?.writeText(url).then(() => said_(share, t('piece.copied')), () => undefined);
  }
  const embed = el.closest<HTMLElement>('[data-embed]'), box = embed && document.getElementById('embed-code');
  if (embed && box) {
    box.hidden = !box.hidden;
    embed.setAttribute('aria-expanded', String(!box.hidden));
    const area = box.querySelector('textarea')!, at = new URL(`./${langNow().code === 'en' ? '' : `${langNow().code}/`}?embed#embed-${embed.dataset.embed}`, new URL('./', document.baseURI)).href;
    area.value = `<iframe src="${at}" title="${esc(embed.dataset.title ?? '')}" width="640" height="480" style="border:0;max-width:100%" allow="fullscreen; xr-spatial-tracking" loading="lazy"></iframe>`;
    if (!box.hidden) { area.focus(); area.select(); }
  }
  const copy = el.closest<HTMLElement>('[data-embed-copy]');
  if (copy) { const area = copy.parentElement!.querySelector('textarea')!; void navigator.clipboard?.writeText(area.value).then(() => said_(copy, t('embed.copied')), () => { area.select(); }); }
});
/** A key says for a moment what it has done. */
function said_(key: HTMLElement, text: string): void {
  const span = key.querySelector('span')!, was = span.textContent!;
  if (was === text) return;
  span.textContent = text;
  window.setTimeout(() => { if (key.isConnected) span.textContent = was; }, 2200);
}
/** A short word to the visitor at the top of the page, read out by a screen reader, gone after a few seconds. */
function note(text: string): void {
  const el = document.createElement('p');
  el.className = 'pagenote'; el.setAttribute('role', 'status');
  document.body.append(el);
  // a status said into a box that is already there is read; one that arrives with its words may not be
  requestAnimationFrame(() => { el.textContent = text; });
  window.setTimeout(() => el.remove(), 7000);
}

/** Put the museum into a language, and take the visitor back to where they chose it from. */
let choosing: AbortController | undefined;
function pickLanguage(code: string): void {
  choosing?.abort();
  choosing = new AbortController();
  const { signal } = choosing;
  void useLang(code as Lang, { keep: true, signal, classroom: trial }).then((got) => {
    if (signal.aborted) return;
    if (!got) note(t('lang.offline'));
    if (trial && !classroom!.hasTeaching(school())) return goTo(link('index'));
    goBack('');
  });
}

// ---------- the start ----------
// the museum as an app: wired before the router, so that a newer build can answer a change of page before the router does
wireApp();
wireKeep();
void findKept();
wirePlaces(() => void go());

/** The two faces every page is set in. The page that opens this one has already asked for them. */
const faces = () => Promise.all([document.fonts.load('800 40px "Sofia Sans Extra Condensed Variable"'), document.fonts.load('500 16px "Sofia Sans Variable"')]).catch(() => undefined);
// the language the address names, and for an address that names none the visitor's own
const named = langOfAddress(), sent = root.lang;
const stay = () => { root.lang = sent; root.classList.remove('js'); leaveAsSent(); };
void Promise.all([useLang(named || (trial ? 'en' : wanted()), { classroom: trial }), faces(), nameNow().startsWith('person-') ? loadProfiles() : undefined, loadClassroom()]).then(async ([got]) => {
  const place = nameNow();
  if (trial && !classroom) {
    // Offline the worker can only return the entrance on a first classroom visit. Draw the object asked for over it.
    if (place.startsWith('piece-') && !document.querySelector('[data-plain] .lesson')) noSchool(); else return stay();
  }
  // Keep the server's own translation or biography at its canonical address if its script failed.
  // Offline the worker sends the English entrance for every address. Draw the requested page over it.
  const missing = (!got && named) || (!haveProfiles() && place.startsWith('person-'));
  if (missing && document.querySelector('[data-plain]') && document.querySelector('script[data-place]')?.getAttribute('data-place') === `${named} ${place}`) return stay();
  // the first page is drawn in a turn of its own: two short pieces of work, where one long one would hold up a slow phone
  await new Promise<void>((done) => setTimeout(done, 0));
  route();
});
