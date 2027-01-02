// Goes through the museum as a visitor with a phone does, and checks that every key does what it says and that the back
// button undoes one step at a time. Then the pages without 3D, without scripts, on paper and without a connection.
//   npm run preview -- --port 4173     (in one terminal, after a build)
//   node scripts/visitor-check.mjs     (in another; SITE, CHROME and PLAYWRIGHT work as in scripts/cutouts.mjs)
import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const home = process.env.SITE ?? 'http://localhost:4173/';
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'en-GB', serviceWorkers: 'block' };
const errors = [];
const open = async (context, path) => {
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`${path}: ${e.stack ?? e}`));
  await page.goto(home + path);
  await page.waitForSelector('body[data-ready]', { state: 'attached' });
  return page;
};
const state = (page) => page.evaluate(() => ({
  at: location.pathname + location.search.replace(/[?&]gl=\w+/, '').replace(/^&/, '?') + location.hash, h1: document.querySelector('h1')?.innerText.replace(/\s+/g, ' ') ?? '',
  keys: [...document.querySelectorAll('.dock .key')].filter((k) => k.checkVisibility()).map((k) => k.innerText.trim()), chip: document.querySelector('.chip:not([hidden])')?.innerText.trim() ?? '',
  say: document.querySelector('.view__say')?.textContent ?? '', up: document.querySelector('.view')?.dataset.up, night: document.documentElement.dataset.lights === 'off', y: scrollY,
}));
const rest = async (page, ms = 1200) => {
  await page.waitForTimeout(ms);
  await page.waitForFunction(() => !document.documentElement.hasAttribute('data-busy') && !('turning' in document.documentElement.dataset), null, { timeout: 90000 });
  await page.waitForTimeout(300);
};
const key = (page, act) => page.locator(`.dock [data-act="${act}"]`).click();
const is = async (page, what, test) => { const s = await state(page); assert(test(s), `${what}: ${JSON.stringify(s)}`); console.log('  ' + what); };

try {
  console.log('In the hall');
  const touch = await browser.newContext(phone), page = await open(touch, '?gl=force');
  await rest(page);
  await is(page, 'the door has its four keys', (s) => s.keys.length === 4 && s.chip === 'Come in');
  await page.locator('.chip:not(.chip--guide)').click(); await rest(page);
  await is(page, 'Come in leads to the first object', (s) => s.at === '/#walk-split-flap' && s.keys[0] === 'Way out' && s.chip === 'Step up to it');
  // the whole screen, and there the 3D glasses: two pictures in one, a red and a cyan, until they come off
  const round = (act) => page.locator(`.corner [data-act="${act}"]`), pair = () => round('glasses').getAttribute('aria-pressed');
  /** How much of the picture has a red or a cyan edge, in thousandths. */
  const edged = async () => { const shot = (await page.locator('.view').screenshot()).toString('base64'); return page.evaluate(async (b) => { const im = new Image(); im.src = `data:image/png;base64,${b}`; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - d[i + 1]) > 60 && Math.abs(d[i + 1] - d[i + 2]) < 50) n++; return (1000 * n) / (c.width * c.height); }, shot); };
  assert(!(await round('glasses').isVisible()), 'the glasses are only for the large picture'); const usual = await edged();
  await round('full').click(); await rest(page, 1500);
  await is(page, 'the picture takes the whole window, without the keys', (s) => s.keys.length === 0);
  assert.equal(await page.evaluate(() => { const r = document.querySelector('.view').getBoundingClientRect(); return r.width === innerWidth && r.height === innerHeight; }), true);
  assert.equal(await pair(), 'false', 'the glasses are off at first'); const wide = await edged();
  await round('glasses').click(); await rest(page, 2500);
  await is(page, 'the 3D glasses go on, and the line says which ones', (s) => s.say === 'Put on red and cyan glasses, with red over the left eye.');
  assert.equal(await pair(), 'true'); assert((await edged()) > wide + 4, 'the picture is drawn for two eyes');
  await page.keyboard.press('n'); await rest(page, 3000); assert.equal(await pair(), 'true'); assert((await edged()) > wide + 4, 'and so is the next object');
  await page.goBack(); await rest(page, 2500); await round('full').click(); await rest(page, 1500);
  await is(page, 'and come off with the large picture', (s) => s.say === '' && s.keys.length === 2); assert(!(await round('glasses').isVisible())); assert(Math.abs((await edged()) - usual) < 3, 'the picture is as it was');
  await page.locator('.chip:not(.chip--guide)').click(); await rest(page);
  await is(page, 'the key on the picture steps up to it', (s) => s.at === '/piece/split-flap/' && s.up === '1' && s.keys[0] === 'Step back');
  await key(page, 'back'); await rest(page); await key(page, 'closer'); await rest(page, 3000);
  await is(page, 'Look closer steps up and goes on to the close-up where something happens', (s) => s.at === '/piece/split-flap/?view=change' && s.up === '2');
  await key(page, 'closer'); await rest(page);
  await is(page, 'the next press goes on to the next one', (s) => s.at === '/piece/split-flap/?view=flaps' && s.up === '3');
  assert.equal(await page.locator('.dock [data-act="closer"]').getAttribute('aria-disabled'), 'true', 'it is the last one there is');
  await page.evaluate(() => document.querySelector('.dock [data-act="closer"]').click()); await rest(page);
  await is(page, 'and after the last one it stays there', (s) => s.up === '3');
  await key(page, 'back'); await rest(page);
  await is(page, 'Step back goes one step', (s) => s.up === '2');
  await page.locator('.chip:not(.chip--guide)').click(); await rest(page, 5000);
  await is(page, 'a press on the picture up close shows the whole object, from behind', (s) => s.up === '1' && s.say === 'You are looking at the back.' && s.chip === 'Touch it to turn it');
  await key(page, 'closer'); await rest(page, 2500);
  await page.goBack(); await rest(page);
  await is(page, 'and so does the back button', (s) => s.up === '1');
  await key(page, 'closer'); await rest(page);
  await page.evaluate(() => scrollTo(0, 1500));
  await page.locator('.step--next').click(); await rest(page, 2500);
  await is(page, 'the arrow from up close shows the next one up close, from the top', (s) => s.at === '/piece/flip-disc/' && s.y === 0 && s.h1.includes('FLIP-DISC') && s.up === '1');
  await page.evaluate(() => { const k = document.querySelector('.step--next'); k.click(); k.click(); k.click(); }); await rest(page, 5000);
  await is(page, 'three quick presses go three objects on, and the visitor is still up close', (s) => s.at === '/piece/kinetic-mirror/' && s.up === '1');
  await page.goBack(); await rest(page, 2500);
  await is(page, 'one press of the back button undoes one press', (s) => s.at === '/piece/mechanical-television/' && s.up === '1');
  for (let i = 0; i < 3; i++) { await page.goBack(); await rest(page, 2500); }
  await is(page, 'and leads back to what was seen before the first of them', (s) => s.at.startsWith('/piece/split-flap/') && s.up === '2');
  await page.goBack(); await rest(page, 2500); await page.goBack(); await rest(page, 2500);
  await is(page, 'and to the hall', (s) => s.at === '/#walk-split-flap' && s.up === '0' && s.h1.includes('SPLIT-FLAP'));
  await key(page, 'closer'); await rest(page, 3000); await page.goBack(); await rest(page, 2500);
  await is(page, 'one press took the visitor to the close-up, and one press takes them back', (s) => s.at === '/#walk-split-flap' && s.up === '0');
  await page.goBack(); await rest(page);
  await is(page, 'and then to the door', (s) => s.at === '/' && s.keys.length === 4);
  await page.locator('.chip:not(.chip--guide)').click(); await rest(page); await page.locator('.lamp:visible').click(); await rest(page, 2000); await key(page, 'back'); await rest(page);
  await is(page, 'it is still night at the door', (s) => s.night && s.at === '/');
  await key(page, 'halls'); await page.locator('.row').nth(2).click(); await rest(page, 2500);
  await is(page, 'a hall opens at its first object and says which hall it is', (s) => s.at === '/hall/3/' && s.h1.includes('Hall 3') && s.up === '0');
  await key(page, 'back'); await rest(page); await key(page, 'find');
  // no press on the box is needed: the one on the key is enough
  await page.waitForTimeout(300); await page.keyboard.type('nixie');
  assert.equal(await page.locator('.row:visible').count(), 1);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement === document.querySelector('.row:not([hidden])')), true, 'Tab goes from the search box to what was found');
  await page.locator('.row:visible').click(); await rest(page, 3000);
  await is(page, 'an object found by name is stepped up to', (s) => s.at === '/piece/nixie-tube/' && s.up === '1' && s.chip === 'Touch it to turn it');
  await page.locator('.chip:not(.chip--guide)').click(); await rest(page, 2600);
  await is(page, 'one press shows its back', (s) => s.say === 'You are looking at the back.');
  await page.locator('.chip:not(.chip--guide)').click(); await rest(page, 2600);
  await is(page, 'and one more its front', (s) => s.say === '');
  const finger = await page.context().newCDPSession(page), swipe = (type, x) => finger.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: 400 }] });
  await swipe('touchStart', 120); for (let x = 135; x <= 255; x += 15) await swipe('touchMove', x); await swipe('touchEnd');
  await rest(page, 3000);
  await is(page, 'a quick swipe shows its back too', (s) => s.say === 'You are looking at the back.');
  await page.locator('.chip:not(.chip--guide)').click(); await rest(page, 2600);
  await page.locator('[data-more]').click();
  await is(page, 'who made it is behind the words', (s) => s.at === '/#more-nixie-tube');
  await key(page, 'goback'); await rest(page, 2500);
  await is(page, 'and leads back to the object', (s) => s.at === '/piece/nixie-tube/' && s.up === '1');
  await key(page, 'back'); await rest(page); await page.goBack(); await rest(page);
  assert.equal(await page.locator('.row:visible').count(), 1, 'the list is as the visitor left it');
  await page.close();

  console.log('A phone held upright, in the layout with the strip');
  const film = await browser.newContext(phone); await film.addInitScript(() => localStorage.setItem('phone', 'new'));
  const f = await open(film, '?gl=force'), at = (what, path, more = () => true) => f.evaluate(() => ({ path: location.pathname + location.hash, title: document.querySelector('.plate__title')?.textContent, up: document.querySelector('.view')?.dataset.up, on: document.querySelector('.film [aria-current]')?.getAttribute('href') ?? '', reading: !!document.querySelector('[data-reading]'), closer: !!document.querySelector('.over [data-act="closer"]')?.checkVisibility(), back: !!document.querySelector('.over [data-act="back"]')?.checkVisibility(), tags: [...document.querySelectorAll('.tag')].filter((e) => e.checkVisibility()).length, y: scrollY })).then((s) => { assert(s.path === path && more(s), `${what}: ${JSON.stringify(s)}`); console.log('  ' + what); });
  await rest(f); await f.locator('.chip--go').click(); await rest(f, 2500);
  await at('Come in shows the whole first hall, with names over its objects', '/hall/1/', (s) => s.title === 'Mechanics' && s.tags > 1 && s.on.includes('hall/1'));
  await f.locator('.tag:visible').first().click(); await rest(f, 4000);
  await at('a name leads up to its object', '/piece/split-flap/', (s) => s.up === '1' && s.closer && !s.back);
  await f.locator('.over [data-act="closer"]').click(); await rest(f, 2500); await f.locator('.over [data-act="closer"]').click(); await rest(f, 2500);
  await at('the key of the next close-up leads from one to the other, and is gone after the last one', '/piece/split-flap/', (s) => s.up === '3' && !s.closer && s.back);
  await f.locator('.over [data-act="back"]').click(); await rest(f, 1500); await f.locator('.over [data-act="back"]').click(); await rest(f, 2500);
  await f.locator('.read').click(); await rest(f, 1500); await at('Read brings the words up', '/piece/split-flap/', (s) => s.reading && s.y > 100);
  await f.locator('.read').click(); await rest(f, 1500); await at('and Close puts them away', '/piece/split-flap/', (s) => !s.reading && s.y === 0);
  await f.locator('.film__pic').nth(1).click(); await rest(f, 4000); await at('the strip leads to another object', '/piece/flip-disc/', (s) => s.up === '1');
  await f.locator('.film__hall').click(); await rest(f, 3000); await at('and back to the whole hall', '/hall/1/', (s) => s.up === '0');
  await f.goBack(); await rest(f, 3000); await at('the back button undoes one press', '/piece/flip-disc/', (s) => s.up === '1');
  await f.locator('.over [data-act="place"]').click(); await rest(f); assert.equal(await f.locator('.shelf').count(), 7);
  await f.locator('.shelf').nth(5).locator('.film__pic').first().click(); await rest(f, 5000); await at('from there the fireworks are one press away', '/piece/lancework/');
  await film.close();

  console.log('Addresses of before');
  const old = await browser.newContext(phone);
  for (const [from, to, near] of [['?gl=off#piece-nixie-tube', '/piece/nixie-tube/', '1'], ['?gl=off#hall-2', '/hall/2/', '0'], ['?gl=off#walk', '/#walk', '0'], ['?gl=off#walk-oled', '/#walk-oled', '0'], ['ca/piece/oled/?gl=off', '/ca/piece/oled/', '1'], ['piece/eggcrate/?gl=off&view=lamps&lights=off', '/piece/eggcrate/?view=lamps', '2'],
    ['?gl=off#tour-women', '/#tour-women', '0'], ['?gl=off#tour-women-microled', '/#tour-women-microled', '0'], ['?gl=off#visit', '/#visit', '0'], ['?gl=off#index', '/index/'], ['people/?gl=off&who=women', '/people/?who=women'], ['person/kenyon-taylor/?gl=off', '/person/kenyon-taylor/'], ['tour/women/?gl=off', '/tour/women/'], ['about/?gl=off', '/about/']]) {
    const p = await open(old, from), s = await state(p);
    assert(s.at.replace('&lights=off', '') === to && (near === undefined || s.up === near) && s.keys.length > 0, `${from}: ${JSON.stringify(s)}`);
    await p.close();
  }
  const embed = await open(old, '?embed&gl=off#embed-nixie-tube');
  await is(embed, 'a piece in another page has its picture and its keys', (s) => s.keys.length === 1 && s.up === '1' && !s.keys.includes('3D glasses'));
  assert.equal(await embed.locator('.embed__name').count(), 1);

  console.log('A keyboard');
  const desk = await browser.newContext({ viewport: { width: 1000, height: 640 }, locale: 'en-GB', serviceWorkers: 'block', reducedMotion: 'reduce' }), k = await open(desk, '?gl=force');
  const tabTo = async (word) => { for (let i = 0; i < 30; i++) { await k.keyboard.press('Tab'); if ((await k.evaluate(() => document.activeElement?.textContent ?? '')).includes(word)) return; } assert.fail(`Tab does not reach ${word}`); };
  await tabTo('Come in'); await k.keyboard.press('Enter'); await rest(k);
  await tabTo('Step up to it'); await k.keyboard.press('Enter'); await rest(k);
  await k.keyboard.press('Enter'); await rest(k);
  await is(k, 'Enter on the key on the picture turns the object, with no movement for whoever asked for none', (s) => s.say === 'You are looking at the back.');
  await k.keyboard.press('Escape'); await rest(k);
  await is(k, 'Escape steps back', (s) => s.up === '0');
  await k.keyboard.press('ArrowRight'); await rest(k);
  await is(k, 'an arrow goes to the next object', (s) => s.at === '/#walk-flip-disc');
  await k.keyboard.press('ArrowLeft'); await rest(k);
  await is(k, 'and the other one back to the one before', (s) => s.at === '/#walk-split-flap');
  await k.keyboard.press('Enter'); await rest(k); await k.keyboard.press('d'); await rest(k, 4000);
  await is(k, 'up close D shows the back', (s) => s.up === '1' && s.say === 'You are looking at the back.');

  console.log('Languages, paper, no scripts, no connection');
  const l = await open(old, '?gl=off');
  await key(l, 'language'); await l.locator('[data-language="de"]').click(); await l.waitForURL('**/de/**');
  assert.equal(await l.locator('.chip:not(.chip--guide)').innerText(), 'Eintreten');
  assert((await l.locator('.door__sign').first().textContent()).includes('GLAS'), 'the signs on the door are in the language of the visitor');
  const paper = await open(old, 'piece/nixie-tube/?gl=off');
  await paper.emulateMedia({ media: 'print' });
  assert(!await paper.locator('.dock').isVisible() && await paper.locator('.print-picture').isVisible());
  const plain = await (await browser.newContext({ ...phone, javaScriptEnabled: false })).newPage();
  await plain.goto(home + 'es/piece/nixie-tube/');
  assert(await plain.locator('h1').isVisible() && await plain.locator('main p').count() > 6, 'the words are there without scripts');
  const kept = await browser.newContext({ ...phone, serviceWorkers: 'allow' }), first = await open(kept, '?gl=off');
  await first.waitForFunction(() => navigator.serviceWorker?.controller, null, { timeout: 60000 });
  await first.waitForTimeout(4000);
  await kept.setOffline(true);
  const off = await open(kept, 'piece/oled/?gl=off');
  await is(off, 'an object opens without a connection', (s) => s.h1.includes('OLED'));
  assert.deepEqual(errors, []);
  console.log('Everything a visitor does works.');
} finally {
  await browser.close();
}
