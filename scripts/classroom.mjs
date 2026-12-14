// Against a production preview, with Playwright and pdftotext installed:
//   node --import tsx scripts/classroom.mjs
// SITE, PLAYWRIGHT and CHROME work as in posters.mjs.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { lessons } from '../src/data/class.ts';

const { default: { chromium } } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const site = process.env.SITE ?? 'http://localhost:4173/';
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const phone = { viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce', locale: 'en-GB' };
const normal = s => s.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, '');

async function checkPrint(page, notes, pupilOnly = false) {
  const pdf = await page.pdf({ format: 'A4' });
  const sheets = execFileSync('pdftotext', ['-', '-'], { input: pdf }).toString().trim().split('\f').map(normal);
  const where = page.url() + ' ' + notes[0].kind;
  assert.equal(sheets.length, pupilOnly ? 1 : 2, where);
  const [first, second] = sheets;
  assert(first.includes('ccbysa40') && first.includes('museumofalternativedisplays') && first.includes('githubio'), where);
  for (const n of notes) {
    assert(first.includes(normal(n.pupil)), where);
    assert(!first.includes(normal(n.teacher).slice(0, 35)), where);
    if (!pupilOnly) assert(second.includes(normal(n.teacher)), where);
  }
}

try {
  const page = await browser.newPage(phone);
  const plain = await browser.newPage({ ...phone, javaScriptEnabled: false });
  // Keep the print layout until the PDF has been captured.
  await page.addInitScript(() => { window.print = () => { window.printReady = true; }; });
  await page.goto(site + 'teach/?gl=off');
  await page.waitForSelector('.teach-filter:visible');
  const filter = (name, value) => page.selectOption('select[name=' + name + ']', value);
  await filter('age', '12');
  await filter('oldest', '14');
  await filter('kind', 'try');
  await filter('minutes', '6');
  const results = page.locator('.activities > li:visible');
  const count = await results.count();
  assert(count > 0);
  for (const row of await results.all()) {
    const d = await row.evaluate(el => el.dataset);
    assert(+d.min <= 12 && +d.max >= 14 && d.kind === 'try' && +d.minutes <= 6);
  }
  const search = page.url();
  await page.locator('.starters a').first().click();
  const open = page.locator('.activities > li:has(.preview[open])');
  await open.locator('.add-kit input').check();
  await open.locator(':scope > a').click();
  await page.waitForSelector('.lesson');
  assert(!page.url().includes('class.'));
  await page.goBack();
  await page.waitForSelector('.teach-filter:visible');
  assert.equal(page.url(), search);
  assert.equal(await results.count(), count);
  assert(await open.locator('.add-kit input').isChecked());
  assert(await open.locator(':scope > a').evaluate(a => a === document.activeElement));
  await page.goto(site + 'teach/?gl=off');
  await page.waitForSelector('.teach-filter:visible');
  const shadows = page.locator('.activities > [data-id="shadow-play"]');
  await shadows.locator('.preview > summary').click();
  await shadows.locator('.add-kit input').check();
  await shadows.locator('[data-jump=materials]').click();
  await page.fill('[name=count]', '31');
  assert((await page.innerText('.shopping')).includes('32 × Battery torch'));
  await page.check('[name=demo]');
  assert((await page.innerText('.shopping')).includes('2 × Battery torch'));

  let checked = 0;
  for (const [id, { notes }] of Object.entries(lessons)) {
    for (const n of notes) {
      const row = page.locator(`.activities > [data-id="${id}"][data-kind="${n.kind}"]`);
      const href = await row.locator('.class-actions a').evaluate(a => a.href);
      await row.evaluate(el => {
        window.printReady = false;
        el.querySelector('.preview').open = true;
        el.querySelector('[data-print]').click();
      });
      await page.waitForFunction(() => window.printReady);
      assert.equal(await page.locator('.teacher-print .prompt').count(), 1);
      await checkPrint(page, [n]);
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));

      assert((await plain.goto(href)).ok(), href);
      const text = normal(await plain.textContent('body'));
      assert(text.includes(normal(n.pupil)) && !text.includes(normal(n.teacher).slice(0, 35)), href);
      assert(await plain.evaluate(() => document.body.scrollWidth <= innerWidth), href);
      await checkPrint(plain, [n], true);
      checked++;
    }
  }
  for (const [id, { notes }] of Object.entries(lessons)) {
    await page.goto(site + 'piece/' + id + '/?gl=off');
    await page.waitForSelector('body[data-ready]');
    await page.evaluate(() => Promise.all([document.fonts.ready, document.querySelector('.print-picture').decode()]));
    await checkPrint(page, notes);
  }
  console.log(`Checked ${checked} pupil pages, ${checked} activity prints and ${Object.keys(lessons).length} labels.`);
} finally {
  await browser.close();
}
