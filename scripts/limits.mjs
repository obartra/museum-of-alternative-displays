// Measures every screen against the limits of the interface, in every language, at five window sizes and with text at 200%:
// how many controls are in view, that each is at least 48 by 48 px and has a word, that text is at least 16 px with a
// contrast of 4.5 to 1, and that nothing is cut off, lies under something else or widens the page.
//   npm run preview        (in one terminal, after a build)
//   npm run limits         (in another; SITE, CHROME and PLAYWRIGHT work as in scripts/cutouts.mjs)
// LANGS=en,de measures some languages. The 3D is left out: `?gl=off`. The button for the whole screen, which is only there with 3D, is shown all the same.
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const site = process.env.SITE ?? 'http://localhost:4173/';
const all = ['en', 'ca', 'es', 'de', 'pt', 'fr', 'ja', 'zh', 'zh-hant', 'ko', 'eo', 'nl', 'it', 'pl', 'ru'], langs = process.env.LANGS?.split(',') ?? all;
const SCREENS = [['door', '', 9], ['hall', '#walk-holography', 7], ['object', 'piece/holography/', 7], ['long name', 'piece/colour-wheel-television/', 7], ['find', 'index/', 9], ['halls', '#halls', 9], ['language', '#language', 9], ['about', 'about/', 9], ['tour', '#tour-women-braille-display', 7], ['more', '#more-cathode-ray-tube', 99], ['settings', '#settings', 99], ['credits', '#credits', 99], ['people', 'people/', 99], ['teach', 'teach/', 99], ['person', 'person/kenyon-taylor/', 99], ['lost', '#missing', 99]];
const SIZES = [['390', 390, 844], ['320', 320, 640], ['side', 844, 390], ['desk', 1440, 900], ['laptop', 1280, 720], ['small window', 900, 620], ['390 200%', 390, 844, '200%'], ['320 200%', 320, 640, '200%'], ['side 200%', 844, 390, '200%']];
const look = (across) => {
  const dock = document.querySelector('.dock')?.getBoundingClientRect(), out = { over: [] };
  const seen = (e) => {
    if (!e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = e.getBoundingClientRect(), own = e.closest('.dock'), foot = !own && dock && r.left < dock.right - 4 && r.right > dock.left + 4 ? dock.top : innerHeight;
    return Math.min(r.right, innerWidth) - Math.max(r.left, 0) > 3 && Math.min(r.bottom, foot) - Math.max(r.top, 0) > 3;
  };
  const cs = [...document.querySelectorAll('a,button,select,input,textarea,summary,audio,[tabindex="0"]')].filter(seen), name = (e) => (e.innerText || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 32);
  // a link inside a sentence is as tall as its line, as the guidelines allow
  const inText = (e) => e.tagName === 'A' && getComputedStyle(e).display.startsWith('inline') && !e.matches('.person__bio, .credits__piece');
  const size = (e) => { const r = e.getBoundingClientRect(); return [r.width, r.height]; };
  const pad = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = (s) => { pad.clearRect(0, 0, 1, 1); pad.fillStyle = '#000'; pad.fillStyle = s; pad.fillRect(0, 0, 1, 1); return [...pad.getImageData(0, 0, 1, 1).data]; };
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const low = [], tiny = [];
  for (const e of document.querySelectorAll('#app *')) {
    if (e.closest('svg') || !seen(e) || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || e.closest('.vh')) continue;
    const s = getComputedStyle(e), px = parseFloat(s.fontSize);
    if (px < 16) tiny.push(`${name(e)} ${px}`);
    let b = e, bg;
    while (b && !bg) { const c = rgb(getComputedStyle(b).backgroundColor); if (c[3] > 240) bg = c; b = b.parentElement; }
    const x = lum(rgb(s.color)), y = lum(bg ?? rgb(getComputedStyle(document.body).backgroundColor)), k = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    if (k < 4.5) low.push(`${name(e)} ${k.toFixed(1)}`);
  }
  const cut = [...cs, ...document.querySelectorAll('.plate, .plate__title, .head, .hello h1, .key span, .row span')].filter((e) => seen(e) && (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && !['INPUT', 'TEXTAREA'].includes(e.tagName)));
  // the keys of the row must not lie outside the window, and what is on the picture must not lie under them
  const chip = document.querySelector('.chip:not([hidden])')?.getBoundingClientRect(), view = document.querySelector('.view')?.getBoundingClientRect();
  if (chip && scrollY < 2 && dock && chip.bottom > dock.top && chip.right > dock.left) out.over.push('the key on the picture lies under the row');
  if (chip && view && (chip.top < view.top - 1 || chip.bottom > view.bottom + 1)) out.over.push('the key on the picture leaves the picture');
  const specs = document.querySelector('.corner')?.getBoundingClientRect(), apart = (a, b) => a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
  if (specs?.width && chip && !apart(specs, chip)) out.over.push('the corner lies on the key on the picture');
  if (specs?.width && view && (specs.bottom > view.bottom || specs.right > view.right)) out.over.push('the corner leaves the picture');
  if (dock && (dock.bottom > innerHeight + 1 || dock.top < 0)) out.over.push('the row leaves the window');
  if (dock && view && dock.height > innerHeight * 0.42) out.over.push(`the row takes ${Math.round(dock.height / innerHeight * 100)}%`);
  if (view && scrollY < 2 && view.height < innerHeight * 0.3) out.over.push(`the picture is ${Math.round(view.height)} px`);
  return { ...out, n: cs.length, small: cs.filter((e) => { const [w, h] = size(e); return !inText(e) && (w < 47.5 || h < 47.5); }).map(name), wordless: cs.filter((e) => !(e.innerText || '').trim() && !e.matches('.corner [aria-label]') && !['INPUT', 'TEXTAREA', 'AUDIO'].includes(e.tagName)).map((e) => e.className), tiny, low, cut: cut.map(name), wide: document.documentElement.scrollWidth > across + 1, tall: document.documentElement.scrollHeight, rows: document.querySelector('.dock')?.dataset.rows };
};
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] }), bad = new Map(), rows = {};
const fault = (kind, where, what) => { const k = `${kind}`; if (!bad.has(k)) bad.set(k, []); bad.get(k).push(`${where}: ${what}`); };
let views = 0;
for (const [size, width, height, text] of SIZES) for (const lang of langs) {
  const context = await browser.newContext({ viewport: { width, height }, isMobile: width < 900, hasTouch: width < 900, serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.addInitScript(() => { try { localStorage.setItem('guide-voice', 'off'); } catch { /* fine */ } });
  if (text) await page.addInitScript((v) => { document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.fontSize = v; }); }, text);
  for (const [name, path, most] of SCREENS) {
    const pre = lang === 'en' ? '' : `${lang}/`, at = path.startsWith('#') ? `${pre}?gl=off${path}` : `${pre}${path}?gl=off`;
    await page.goto('about:blank');
    await page.goto(site + at);
    await page.waitForSelector('body[data-ready="1"]', { state: 'attached' });
    await page.evaluate(() => { const k = document.querySelector('.corner [data-act="full"]'); if (k) k.hidden = false; });
    await page.evaluate(() => dispatchEvent(new Event('resize')));
    await page.waitForTimeout(120);
    for (const night of size === '390' && lang === 'en' ? [false, true] : [false]) {
      if (night) { await page.evaluate(() => { document.documentElement.dataset.lights = 'off'; }); await page.waitForTimeout(700); }
      for (let y = 0, tall = 1; y < Math.min(tall, 5200); y += Math.round(height * 0.5)) {
        await page.evaluate((v) => scrollTo(0, v), y);
        const o = await page.evaluate(look, width), where = `${size} ${lang} ${name} ${y}${night ? ' night' : ''}`;
        tall = o.tall - height; views++;
        if (y === 0) (rows[size] ??= {})[o.rows] = (rows[size][o.rows] ?? 0) + 1;
        if (o.n > most) fault('too many controls', where, o.n);
        for (const k of ['small', 'wordless', 'tiny', 'low', 'cut', 'over']) if (o[k].length) fault(k, where, o[k].slice(0, 3).join(' | '));
        if (o.wide) fault('wider than the window', where, '');
      }
    }
  }
  await context.close();
}
await browser.close();
console.log(`${views} views measured. Rows of keys:`, JSON.stringify(rows));
for (const [kind, list] of bad) { console.log(`\n${kind}: ${list.length}`); for (const line of list.slice(0, Number(process.env.SHOW ?? 12))) console.log('  ' + line); }
process.exit(bad.size ? 1 : 0);
