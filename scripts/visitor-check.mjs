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
    page.setDefaultTimeout(8000);
    page.on('pageerror', (e) => errors.push(e.message));
    const scripts = [];
    page.on('request', (r) => { if (r.resourceType() === 'script') scripts.push(r.url()); });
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
    assert.equal(await page.evaluate(() => performance.getEntriesByType('resource')
      .some((entry) => entry.name.includes('/posters/'))), false);
    const halls = new Set();
    for (let i = 0; i < 7; i++) {
      halls.add(await feature.getAttribute('data-hall'));
      await keys.last().press('Enter');
      assert.ok(await keys.last().evaluate((button) => button === document.activeElement));
      await fits();
    }
    assert.equal(halls.size, 7);
    assert.equal(await feature.getAttribute('href'), 'piece/nixie-tube/');
    await keys.first().click();
    assert.equal(await feature.getAttribute('href'), 'piece/split-flap/');
    await page.locator('.top [role=switch]').click();
    await page.waitForFunction(() => document.querySelector('.showcase img').currentSrc.includes('split-flap-night'));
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
    await open('ja/');
    await fits();
    await open('de/index/');
    await page.click('#filter-toggle');
    await fits();
    await page.close();
    console.log('Passed at', width, 'x', height);
  }

  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(home + 'person/kenyon-taylor/');
  assert.equal(await plain.locator('link[rel="modulepreload"][href*="/profiles-"]').count(), 1);
  await plain.goto(home + 'es/piece/nixie-tube/');
  const skip = new URL(await plain.locator('.skip').evaluate((a) => a.href));
  assert.equal(skip.href, home + 'es/piece/nixie-tube/#main');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
