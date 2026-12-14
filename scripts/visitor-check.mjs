// Run after npm run build, with Playwright installed, like scripts/posters.mjs.
// Serve the production pages (including nested addresses and the no-script labels) on a temporary port.
import assert from 'node:assert/strict';
import { preview } from 'vite';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const server = await preview({ preview: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
const home = server.resolvedUrls.local[0];
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const errors = [];
try {
  for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1440, 900]]) {
    const mobile = width < 900;
    const page = await browser.newPage({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile,
      locale: 'en', reducedMotion: 'reduce', serviceWorkers: 'block' });
    await page.clock.setFixedTime(new Date('2026-12-14T12:00:00Z'));
    page.setDefaultTimeout(8000);
    page.on('pageerror', (e) => errors.push(e.message));
    const scripts = [], images = [];
    page.on('request', (r) => {
      if (r.resourceType() === 'script') scripts.push(r.url());
      if (r.resourceType() === 'image') images.push(r.url());
    });
    const open = async (path) => {
      await page.goto(home + path);
      await page.waitForSelector('body[data-ready]');
    };
    const focus = () => page.evaluate(() => document.activeElement.id);
    const fits = async () => assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth), page.url() + ' overflows at ' + width);
    await open('');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    assert.equal(await focus(), 'main');
    await page.locator('#lang').press('ArrowDown');
    await page.waitForSelector('[data-lang="en"]:focus');
    await page.keyboard.press('Escape');
    assert.equal(await focus(), 'lang');
    const feature = page.locator('.showcase__link'), keys = page.locator('.showcase__keys button');
    assert.equal(await feature.getAttribute('href'), 'piece/nixie-tube/');
    for (const button of [keys.last(), page.locator('.hero .ways a').last()]) {
      const rect = await button.boundingBox();
      assert.ok(rect.y + rect.height <= height, 'Entrance action below first screen at ' + width);
    }
    assert.equal(images.filter((url) => url.includes('/room-')).length, 1);
    assert.equal(images.some((url) => url.includes('/posters/')), false);
    const halls = new Set(), exhibits = new Set(), facts = new Set();
    const reset = page.locator('.showcase__back');
    let previous;
    for (let i = 0; i < 65; i++) {
      const hall = await feature.getAttribute('data-hall');
      assert.notEqual(hall, previous);
      previous = hall;
      halls.add(hall);
      exhibits.add(await feature.getAttribute('href'));
      const fact = (await feature.locator('.showcase__fact').innerText()).trim();
      assert.ok(fact);
      facts.add(fact);
      assert.equal(await feature.locator('.showcase__badge').isVisible(), i === 0);
      assert.equal(await reset.isVisible(), i !== 0);
      await keys.last().press('Enter');
      assert.ok(await keys.last().evaluate((button) => button === document.activeElement));
      await fits();
    }
    assert.equal(halls.size, 7);
    assert.equal(exhibits.size, 65);
    assert.equal(facts.size, exhibits.size);
    assert.notEqual(await feature.getAttribute('data-hall'), previous);
    assert.equal(await feature.getAttribute('href'), 'piece/nixie-tube/');
    await keys.last().press('Enter');
    await reset.press('Enter');
    assert.ok(await feature.evaluate((el) => el === document.activeElement));
    assert.equal(await feature.getAttribute('href'), 'piece/nixie-tube/');
    await keys.first().click();
    assert.equal(await feature.getAttribute('href'), 'piece/split-flap/');
    await page.locator('.top [role=switch]').click();
    await page.waitForFunction(() => document.querySelector('.showcase img').currentSrc.includes('split-flap-night'));
    assert.ok(!images.some((url) => url.includes('/room-night-')), 'Stale exhibit behind the new one');
    await feature.click();
    await page.waitForSelector('.stage__start');
    await page.goBack();
    await page.waitForSelector('.showcase__link:focus');
    assert.equal(await feature.getAttribute('href'), 'piece/split-flap/');
    await page.locator('.top [role=switch]').click();
    await page.locator('.hero .ways a').first().click();
    await page.waitForSelector('.hallhead h1:focus');
    assert.equal(await page.locator('.skip').evaluate((a) => a.href), home + 'hall/1/#main');
    await page.locator('.tabs a[href="index/"]').click();
    const search = page.getByRole('searchbox'), rows = page.locator('.row:visible');
    await search.waitFor();
    assert.ok((await rows.first().boundingBox()).y < height);
    const all = await rows.count();
    await search.fill('no');
    assert.ok(await rows.count() < all);
    for (const text of ['splitflap', 'Pepper’s ghost', 'No. 2.06']) {
      await search.fill(text);
      assert.equal(await rows.count(), 1, text);
    }
    await search.fill('solari 1956');
    assert.equal(await rows.count(), 1);
    await page.click('#filter-toggle');
    await page.locator('label:has([value="depth"])').click();
    assert.equal(await rows.count(), 0);
    await fits();
    await page.click('#reset');
    assert.equal(await rows.count(), all);
    assert.ok(await search.evaluate((el) => el === document.activeElement));
    await page.selectOption('[name=sort]', 'year');
    await search.fill('nixie');
    await search.press('Enter');
    await page.waitForSelector('.row:focus');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.stage__start');
    assert.equal(await focus(), 'main');
    if (width < 400) {
      const title = await page.locator('.piece h1').boundingBox();
      assert.ok(title.y + title.height <= (await page.locator('#stage').boundingBox()).y);
      assert.ok(await page.locator('.stage__views').evaluate((el) => el.scrollWidth <= el.clientWidth));
      const start = await page.locator('.stage__start').boundingBox();
      assert.ok(start.y + start.height <= (await page.locator('.pager').boundingBox()).y);
    }
    await page.keyboard.press('Tab');
    assert.ok(await page.locator('.stage__tools :focus').count());
    await page.keyboard.press('f');
    await page.waitForSelector('.stage.is-full');
    assert.ok(await page.locator('.top').evaluate((el) => el.inert));
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !history.state?.full);
    assert.ok(await page.locator('.stage__tools :focus').count());
    if (width < 400) {
      const prints = page.locator('.mount__open');
      await prints.first().focus();
      for (let step = 0; step < 8 && !await prints.nth(1).evaluate((el) => el.matches(':focus')); step++) {
        await page.keyboard.press('Tab');
      }
      await prints.nth(1).evaluate((el) => {
        const box = el.getBoundingClientRect();
        if (!el.matches(':focus') || box.left < 0 || box.right > innerWidth) throw Error('Focused print is clipped');
      });
    }
    // Editing a second index entry must leave the first one intact.
    await page.locator('.tabs a[href="index/"]').press('Enter');
    await search.fill('flexible');
    await page.goBack();
    await page.waitForSelector('.stage__start');
    await page.goBack();
    await search.waitFor();
    await page.waitForSelector('.row:focus');
    assert.equal(await search.inputValue(), 'nixie');
    assert.equal(await page.inputValue('[name=sort]'), 'year');
    await page.click('#reset');
    assert.equal(await rows.count(), all);
    assert.equal(await page.inputValue('[name=sort]'), 'hall');
    assert.equal(scripts.some((s) => /\/(profiles|models)-/.test(s)), false);
    await open('people/');
    await page.click('[data-jump="2"]');
    await page.waitForSelector('[data-hall="2"] .who__hall:focus');
    await page.keyboard.press('Tab');
    await page.waitForSelector('[data-hall="2"] .who__piece a:focus');
    await page.locator('.person__bio').first().click();
    await page.waitForSelector('.pers .pers__lead');
    assert.ok(scripts.some((s) => s.includes('/profiles-')));
    await fits();
    await page.goBack();
    await page.waitForSelector('.person__bio:focus');
    if (width === 320) {
      await open('index/');
      await page.selectOption('[name=sort]', 'name');
      await page.locator('.row[href$="piece/oled/"]').press('Enter');
      await page.waitForSelector('.stage__start');
      await page.locator('#lang').press('Enter');
      await page.keyboard.type('english');
      assert.equal(await page.locator('.stage.is-bare').count(), 0);
      await page.waitForSelector('[data-lang="en"]:focus');
      await page.locator('[data-lang="ja"]').press('Enter');
      await page.waitForSelector('html[lang=ja] #lang:focus');
      await page.goBack();
      await page.waitForSelector('.row[href$="piece/oled/"]:focus');
      await page.waitForFunction(() => {
        const box = document.activeElement.getBoundingClientRect();
        return box.top >= -1 && box.bottom <= innerHeight + 1;
      });
    }
    await open('ja/');
    await fits();
    await open('de/index/');
    await page.click('#filter-toggle');
    await fits();
    await page.close();
    console.log('Passed at', width, 'x', height);
  }

  // Sunday night in California is already Monday UTC. A restored tab and a fresh
  // visit in another language should show the same picture, even without a rebuild.
  const late = await browser.newPage({ timezoneId: 'America/Los_Angeles', serviceWorkers: 'block' });
  await late.clock.setFixedTime(new Date('2026-12-20T23:59:59.999Z'));
  await late.goto(home + 'es/');
  const chosen = late.locator('.showcase__link');
  assert.equal(await chosen.getAttribute('href'), 'es/piece/nixie-tube/');
  await chosen.focus();
  await late.context().setOffline(true);
  await late.clock.setFixedTime(new Date('2026-12-21T00:00:00Z'));
  await late.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  assert.equal(await chosen.getAttribute('href'), 'es/piece/flexible-display/');
  assert.ok(await chosen.evaluate((el) => el === document.activeElement));
  const spanish = await chosen.locator('.showcase__fact').innerText();
  await chosen.locator('img[hidden]').waitFor({ state: 'attached' });
  assert.ok(spanish);
  await late.context().setOffline(false);
  await chosen.locator('img').waitFor();
  await chosen.locator('img').evaluate((el) => el.decode());
  assert.equal(await chosen.locator('.showcase__fact').innerText(), spanish);
  await late.close();

  const fresh = await browser.newPage({ timezoneId: 'Asia/Tokyo', serviceWorkers: 'block' });
  await fresh.clock.setFixedTime(new Date('2026-12-21T00:00:00Z'));
  const photos = [];
  fresh.on('request', (r) => {
    if (/\/(posters\/|room-)/.test(r.url())) photos.push(r.url());
  });
  await fresh.goto(home + 'ca/');
  const featureLink = fresh.locator('.showcase__link');
  assert.equal(await featureLink.getAttribute('href'), 'ca/piece/flexible-display/');
  assert.notEqual(await featureLink.locator('.showcase__fact').innerText(), spanish);
  await featureLink.locator('img').evaluate((el) => el.decode());
  assert.equal(photos.length, 1, photos.join(', '));
  assert.match(photos[0], /posters\/flexible-display-/);

  // Changing languages while browsing keeps the selected exhibit and translates
  // both the caption and the way back to this week's piece.
  await fresh.locator('.showcase__keys button').last().click();
  const next = await featureLink.getAttribute('href');
  const back = fresh.locator('.showcase__back');
  const otherCaption = await featureLink.locator('.showcase__fact').innerText();
  const otherLabel = await back.innerText();
  await fresh.locator('#lang').click();
  await fresh.locator('[data-lang="es"]').click();
  await fresh.waitForSelector('html[lang="es"] .showcase__back:visible');
  assert.equal(await featureLink.getAttribute('href'), next.replace(/^ca\//, 'es/'));
  assert.notEqual(await back.innerText(), otherLabel);
  assert.notEqual(await featureLink.locator('.showcase__fact').innerText(), otherCaption);
  await back.press('Enter');
  assert.equal(await featureLink.locator('.showcase__fact').innerText(), spanish);
  await fresh.close();

  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(home + 'person/kenyon-taylor/');
  assert.equal(await plain.locator('link[rel="modulepreload"][href*="/profiles-"]').count(), 1);
  await plain.goto(home + 'es/piece/nixie-tube/');
  const skip = new URL(await plain.locator('.skip').evaluate((a) => a.href));
  assert.equal(skip.href, home + 'es/piece/nixie-tube/#main');
  const skipToMain = async (page) => {
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForSelector('#main:focus');
  };
  await skipToMain(plain);
  await plain.close();

  const blocked = await browser.newPage({ serviceWorkers: 'block' });
  await blocked.route('**/profiles-*.js', (route) => route.abort());
  await blocked.goto(home + 'es/person/kenyon-taylor/');
  await blocked.waitForSelector('html:not(.js) main[data-plain]');
  await skipToMain(blocked);
  await blocked.close();

  // Follow the server-rendered skip link before the router has loaded.
  const slow = await browser.newPage({ serviceWorkers: 'block', reducedMotion: 'reduce' });
  let release;
  const ready = new Promise((resolve) => { release = resolve; });
  await slow.route('**/assets/index-*.js', async (route) => { await ready; await route.continue(); });
  await slow.goto(home + 'fr/', { waitUntil: 'commit' });
  await slow.waitForSelector('a.skip', { state: 'attached' });
  await skipToMain(slow);
  release();
  await slow.waitForSelector('body[data-ready] #main:focus .showcase');
  assert.equal(slow.url(), home + 'fr/');
  await slow.close();

  // A slow language choice must not interrupt typing or override a newer choice.
  for (const typing of [true, false]) {
    const page = await browser.newPage({ locale: 'en', serviceWorkers: 'block', reducedMotion: 'reduce',
      viewport: { width: 320, height: 568 } });
    const gate = new Promise((resolve) => { release = resolve; });
    await page.route('**/assets/fr-*.js', async (route) => { await gate; await route.continue(); });
    await page.goto(home + 'index/');
    const request = page.waitForRequest('**/assets/fr-*.js');
    await page.click('#lang');
    await page.click('[data-lang=fr]');
    await request;
    const input = page.getByRole('searchbox');
    if (typing) {
      await input.fill('Nix');
      release();
      await page.waitForSelector('html[lang=fr] input[type=search]:focus');
      await page.keyboard.type('ie');
      assert.equal(await input.inputValue(), 'Nixie');
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await page.selectOption('[name=sort]', 'year');
      const option = page.locator('.order__value');
      assert.ok(await option.isVisible());
      assert.equal(await option.innerText(), await page.locator('option:checked').textContent());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    } else {
      await page.click('#lang');
      await page.click('[data-lang=es]');
      await page.waitForSelector('html[lang=es] #lang:focus');
      release();
      await page.waitForLoadState('networkidle');
      assert.equal(await page.evaluate(() => localStorage.getItem('lang')), 'es');
      assert.equal(page.url(), home + 'es/index/');
    }
    await page.close();
  }

  const traditional = await browser.newPage({ locale: 'zh-TW', serviceWorkers: 'block' });
  const languages = [];
  traditional.on('request', (r) => { if (/\/assets\/zh-.*\.js$/.test(r.url())) languages.push(r.url()); });
  await traditional.goto(home);
  await traditional.waitForSelector('body[data-ready]');
  assert.equal(languages.length, 1);
  assert.match(languages[0], /\/zh-hant-/);
  await traditional.close();

  // A saved copy can appear after the opening words have begun over the network.
  // Hold that lookup back until the first caption, then check the next caption
  // and pause control still belong to the playing track.
  const guide = await browser.newPage({ locale: 'eo', reducedMotion: 'reduce', serviceWorkers: 'block' });
  await guide.goto(home + 'eo/tour/women/');
  const opening = guide.locator('audio.tour__audio').first();
  await opening.evaluate(async audio => {
    const cache = await caches.open('museum ' + new URL('./', document.baseURI).pathname + ' sound');
    await cache.add(audio.src);
    localStorage.setItem('guide-captions', 'on');
  });
  await guide.addInitScript(() => {
    const delayed = new Promise(resolve => { window.releaseSound = resolve; });
    const match = Cache.prototype.match;
    Cache.prototype.match = async function (...args) {
      await delayed;
      const result = await match.apply(this, args);
      window.soundFound = !!result;
      return result;
    };
  });
  await guide.reload();
  await guide.locator('a.btn--go[href*="#tour-women"]').first().click();
  const caption = guide.locator('#walk-cc:not([hidden])');
  await caption.waitFor();
  const first = await caption.innerText();
  await guide.evaluate(() => window.releaseSound());
  await guide.waitForFunction(() => window.soundFound);
  await guide.waitForFunction(previous => {
    const line = document.getElementById('walk-cc');
    return line && !line.hidden && line.textContent && line.textContent !== previous;
  }, first);
  await guide.locator('[data-guide="play"]').click();
  assert.ok(await caption.isVisible());
  assert.ok(await guide.locator('.guide__time').innerText());
  await guide.close();

  // First visits to a deep link must cache root-level assets for offline reloads.
  const saved = await browser.newPage({ reducedMotion: 'reduce' });
  await saved.goto(home + 'es/person/kenyon-taylor/');
  await saved.waitForSelector('.pers__lead');
  await saved.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated');
  await saved.evaluate(async () => {
    const assets = new Set(performance.getEntriesByType('resource').map((r) => r.name)
      .filter((name) => /\/assets\/(profiles|es)-/.test(name)));
    if (assets.size !== 2) throw Error('Expected Spanish and biography modules');
    for (let i = 0; i < 100; i++) {
      if ((await Promise.all([...assets].map((url) => caches.match(url)))).every(Boolean)) return;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    throw Error('Initial biography assets missing from offline cache');
  });
  await saved.context().setOffline(true);
  await saved.reload();
  await saved.waitForSelector('html[lang=es] body[data-ready] .pers__lead');
  await saved.close();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
