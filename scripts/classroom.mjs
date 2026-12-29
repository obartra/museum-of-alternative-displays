// Against npm run preview, with Playwright and pdftotext installed:
//   node --import tsx scripts/classroom.mjs
// SITE, PLAYWRIGHT and CHROME work as in posters.mjs.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { LANGS } from '../src/i18n/types.ts';
import { lessons, trialNotes } from '../src/data/class.ts';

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
  assert(first.includes('ccbysa40') && first.includes('museumofalternativedisplays') && first.includes('altdisplayscompiece') && !first.includes('githubio'), where);
  for (const n of notes) {
    assert(first.includes(normal(n.pupil)), where);
    assert(!first.includes(normal(n.teacher).slice(0, 35)), where);
    if (!pupilOnly) assert(second.includes(normal(n.teacher)), where);
  }
}

try {
  const page = await browser.newPage(phone);
  const plain = await browser.newPage({ ...phone, javaScriptEnabled: false });
  // Both entry points use the same build. Check a fresh ordinary visit
  // before opting into the teacher tools.
  const label = site + 'piece/eggcrate/?gl=off';
  await page.goto(label);
  await page.waitForSelector('body[data-ready]');
  assert.equal(await page.locator('.lesson, .class-line, [data-print-notes]').count(), 0);
  assert(!await page.evaluate(() => performance.getEntriesByType('resource')
    .some(entry => /assets\/(classroom|teaching|class)-/.test(entry.name))));
  // The way to the teachers' page is on the page about the museum.
  assert.equal(await page.locator('a[href="teach/"]').count(), 0);
  await page.goto(site + 'about/?gl=off');
  await page.waitForSelector('body[data-ready]');
  await page.locator('main a[href="teach/"]').click();
  await page.waitForSelector('.teach-filter:visible');
  assert.equal(await page.locator('meta[name=robots][content=noindex]').count(), 0);
  await page.goto(site + 'about/?gl=off');
  await page.waitForSelector('body[data-ready]');
  assert.equal(await page.locator('main a[href="teach/"]').count(), 1);
  await page.goto(site + 'ca/about/?gl=off');
  await page.waitForSelector('body[data-ready]');
  assert.equal(await page.locator('main a[href="ca/teach/"]').count(), 1);
  await page.goto(site + 'ca/piece/eggcrate/?gl=off');
  await page.waitForSelector('body[data-ready]');
  assert.equal(await page.locator('.lesson').count(), 0);
  assert(!await page.evaluate(() => performance.getEntriesByType('resource')
    .some(entry => /assets\/(classroom|teaching|class)-/.test(entry.name))));
  await page.goto(label + '#in-class-guess');
  await page.waitForSelector('.lesson');
  const share = page.locator('[data-share]').first();
  const shared = new URL(await share.getAttribute('data-share'), site);
  assert(shared.searchParams.has('class') && !shared.searchParams.has('gl'));
  assert.equal(shared.hash, '#in-class-guess');
  await page.locator('.m-dock [data-key=on]').click();
  await page.waitForURL('**/piece/led-display/**');
  assert(new URL(page.url()).searchParams.has('class'));
  await page.reload();
  await page.waitForSelector('.lesson');
  assert(new URL(await share.getAttribute('data-share'), site).searchParams.has('class'));
  await plain.goto(label);
  assert(!await plain.locator('.lesson').isVisible());
  await plain.goto(label + '#in-class-guess');
  assert(await plain.locator('.lesson').isVisible());
  assert(!await plain.locator('.answers p').first().isVisible());

  // Keep the print layout until the PDF has been captured.
  await page.addInitScript(() => { window.print = () => { window.printReady = true; }; });
  await page.goto(site + 'teach/?gl=off');
  await page.waitForSelector('.teach-filter:visible');
  const filter = (name, value) => page.selectOption('select[name=' + name + ']', value);
  await filter('age', '9');
  await filter('oldest', '11');
  await filter('minutes', '5');
  await filter('equipment', 'none');
  assert(await page.locator('[data-id=parallax-barrier]').isVisible());
  assert.equal(await page.locator('[data-id=led-display][data-kind=try]').count(), 0);
  await filter('equipment', 'gather');
  assert(await page.locator('[data-id=parallax-barrier]').isVisible());
  assert(await page.locator('[data-id=drone-show]').isVisible());
  await filter('equipment', '');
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
  const camera = page.locator('.activities > [data-id="camera-obscura"]');
  await camera.locator('.preview > summary').click();
  await camera.locator('.add-kit input').check();
  await shadows.locator('[data-jump=materials]').click();
  await page.fill('[name=count]', '31');
  assert((await page.innerText('.shopping')).includes('32 × Battery torch'));
  await page.check('[name=demo]');
  assert((await page.innerText('.shopping')).includes('2 × Battery torch'));

  const shown = Object.keys(lessons).map(id => [id, trialNotes(id)]).filter(([, notes]) => notes.length);
  assert.equal(await page.locator('.activities > li').count(), shown.flatMap(([, notes]) => notes).length);
  let checked = 0;
  for (const [id, notes] of shown) {
    for (const n of notes) {
      const row = page.locator(`.activities > [data-id="${id}"][data-kind="${n.kind}"]`);
      if (n.kind === 'try') {
        assert(await row.locator('.desk-guide path').count() > 0, id);
      }
      const href = await row.locator('.class-actions a').evaluate(a => a.href);
      await row.evaluate(el => {
        window.printReady = false;
        el.querySelector('.preview').open = true;
        el.querySelector('[data-print]').click();
      });
      await page.waitForFunction(() => window.printReady);
      assert.equal(await page.locator('.teacher-print .prompt').count(), 1);
      const code = page.locator('.teacher-print .answers .pupil-code');
      assert.equal(await code.locator('svg').count(), 1);
      assert((await code.textContent()).includes(`altdisplays.com/teach/${id}/${n.kind}/`));
      await checkPrint(page, [n]);
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));

      assert((await plain.goto(href)).ok(), href);
      assert.equal(await plain.locator('.pupil-code svg').count(), 1);
      assert((await plain.locator('.pupil-code').textContent()).includes(`altdisplays.com/teach/${id}/${n.kind}/`));
      const text = normal(await plain.textContent('body'));
      assert(text.includes(normal(n.pupil)) && !text.includes(normal(n.teacher).slice(0, 35)), href);
      assert(await plain.evaluate(() => document.body.scrollWidth <= innerWidth), href);
      const model = await plain.locator('.pupil footer a').evaluate(a => new URL(a.href).search);
      const query = new URLSearchParams(model);
      assert(query.has('embed') && query.has('pupil'), href);
      if (n.view) assert.equal(query.get('view'), n.view, href);
      assert.equal(await plain.locator('.pupil-picture').count(), n.kind === 'guess' ? 0 : 1);
      await checkPrint(plain, [n], true);
      checked++;
    }
  }
  for (const [id, notes] of shown) {
    await page.goto(site + 'piece/' + id + '/?gl=off#in-class-' + notes[0].kind);
    await page.waitForSelector('body[data-ready]');
    await page.evaluate(() => Promise.all([document.fonts.ready, document.querySelector('.print-picture').decode()]));
    const raw = execFileSync('pdftotext', ['-', '-'], { input: await page.pdf({ format: 'A4' }) }).toString();
    assert(normal(raw).includes('howitworks') && normal(raw).includes('sources'), id);
    assert(!normal(raw).includes(normal(notes[0].teacher)), id);
    await page.click('[data-print-notes]');
    await checkPrint(page, notes);
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    assert.equal(await page.locator('.print-notes').count(), 0);
  }
  // The merged Index keeps its search and the trial filter together on Back.
  await page.goto(site + 'index/?gl=off&class');
  await page.waitForSelector('body[data-ready]');
  const filters = page.locator('#filters');
  await filters.locator('[name=query]').fill('eggcrate');
  await page.click('[data-key=ways]');
  await filters.locator('[name=class]').selectOption('1');
  await page.locator('a[href="piece/eggcrate/"]:visible').first().click();
  await page.waitForSelector('.lesson');
  await page.goBack();
  await page.waitForSelector('#filters');
  assert.equal(await filters.locator('[name=query]').inputValue(), 'eggcrate');
  assert.equal(await filters.locator('[name=class]').inputValue(), '1');

  await page.goto(site + 'teach/?gl=off');
  await page.waitForSelector('.teach-filter:visible');
  // Switching the teacher's language must keep the activities, preparation,
  // copied addresses and answer-free pupil links in the same language.
  for (const { code, tag } of LANGS.filter(l => l.code !== 'en')) {
    const { default: loc } = await import(`../src/i18n/locales/${code}.ts`);
    await page.click('[data-key=lang]');
    // the last languages of the list lie under the row of keys until they are scrolled to
    await page.locator(`[data-lang="${code}"]`).evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.click(`[data-lang="${code}"]`);
    await page.waitForURL(`**/${code}/teach/**`);
    assert.equal(await page.locator('html').getAttribute('lang'), tag);
    assert.equal(await page.locator('.teach h1').textContent(), loc.ui['teach.title']);
    const rows = await page.locator('.activities > li').evaluateAll(items => items.map(li => ({
      ...li.dataset, text: li.textContent, link: li.querySelector('.class-actions a').getAttribute('href'),
    })));
    assert.equal(rows.length, checked, code);
    for (const { id, kind, text, link } of rows) {
      const key = `piece.${id}.class.${kind}.`;
      assert.equal(link, `${code}/teach/${id}/${kind}/`);
      for (const field of ['pupil', 'teacher', 'hook', 'practice']) {
        assert(text.includes(loc.classroom[key + field]), code + ' ' + key + field);
      }
      if (kind === 'try') {
        for (const field of ['before', 'fallback']) {
          assert(text.includes(loc.classroom[`prep.${id}.${field}`]), code + ' ' + id + ' ' + field);
        }
      }
    }
    const diagrams = await page.locator('.desk-guide text').allTextContents();
    for (const [key, value] of Object.entries(loc.classroom)) {
      if (key.startsWith('ui.teach.diagram.')) assert(diagrams.includes(value), code + ' ' + key);
    }
    await page.locator('.add-kit input').evaluateAll(boxes => {
      for (const box of boxes) if (!box.checked) box.click();
    });
    const kit = await page.locator('.shopping input').evaluateAll(boxes =>
      boxes.map(box => [box.value, box.labels[0].textContent]));
    assert(kit.length > 0, code);
    for (const [item, text] of kit) {
      assert(text.includes(loc.classroom['prep.item.' + item]), code + ' ' + item);
    }
    const href = site + code + '/teach/eggcrate/guess/';
    await plain.goto(href);
    assert((await plain.locator('.pupil-code').textContent()).includes(`altdisplays.com/${code}/teach/eggcrate/guess/`));
    assert((await plain.locator('.pupil').textContent()).includes(loc.classroom['piece.eggcrate.class.guess.pupil']));
    assert(!(await plain.locator('.pupil').textContent()).includes(loc.classroom['piece.eggcrate.class.guess.teacher']));
    assert.equal(await plain.locator('.pupil footer a').textContent(), loc.views.eggcrate.lamps.label);
  }
  await page.goto(site + 'ca/piece/eggcrate/?gl=off#in-class-guess');
  await page.waitForSelector('.lesson');
  const translated = new URL(await share.getAttribute('data-share'), site);
  assert(translated.searchParams.has('class') && translated.pathname.endsWith('/ca/piece/eggcrate/'));
  await page.locator('.m-dock [data-key=on]').click();
  await page.waitForURL('**/ca/piece/led-display/**');
  assert(new URL(page.url()).searchParams.has('class'));
  await page.reload();
  await page.waitForSelector('.lesson');
  console.log(`Checked ${checked} pupil pages, ${checked} activity prints and ${shown.length} labels in English, plus activity lists and materials in ${LANGS.length - 1} translations.`);
} finally {
  await browser.close();
}
