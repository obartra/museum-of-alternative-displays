// A real-time browser regression, not a physical-phone performance measurement.
// The browser and WebGL implementation are intentionally recorded in the artifacts.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const { default: { chromium, devices } } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const site = process.env.SITE ?? 'http://127.0.0.1:4173/';
const output = process.env.WALK_ARTIFACTS ?? 'walk-diagnostic-artifacts';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'],
});
const { defaultBrowserType, ...mobile } = devices['iPhone 13'];
const context = await browser.newContext({ ...mobile, serviceWorkers: 'block', reducedMotion: 'no-preference' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(String(error)));
const diagnostic = new URL('?benchmark=walk#walk', site).href;
const start = async () => {
  // A hash-only navigation on the same document does not restart the diagnostic.
  // Leave the document so each run starts with a fresh gallery and WebGL context.
  await page.goto('about:blank');
  await page.goto(diagnostic, { waitUntil: 'domcontentloaded' });
  await page.locator('#walk-start').waitFor({ state: 'visible', timeout: 60000 });
  await page.locator('#walk-start').tap();
  await page.locator('#walk-view + progress').waitFor({ state: 'visible', timeout: 60000 });
  await page.locator('#walk-view canvas').waitFor({ state: 'visible', timeout: 60000 });
};
const readReport = async (name, timeout) => {
  const field = page.locator('#walk-view + section textarea[aria-label="JSON"]');
  await field.waitFor({ state: 'visible', timeout });
  const report = JSON.parse(await field.inputValue());
  await writeFile(join(output, name + '.json'), JSON.stringify({
    environment: 'Chromium, iPhone 13 mobile emulation, software WebGL; not physical device data',
    browser: browser.version(), report,
  }, null, 2));
  await page.screenshot({ path: join(output, name + '.png') });
  return report;
};
try {
  await start();
  const full = await readReport('full-route', 180000);
  console.log('Full route:', JSON.stringify(full));
  assert.equal(full.version, 3);
  assert.equal(full.status, 'complete', JSON.stringify(full));
  assert.equal(full.reason, 'complete');
  assert.equal(full.route_ms, 90000);
  assert.equal(full.warmup_ms, 5000);
  assert.equal(full.metric, 'render_loop_interval_ms');
  assert.deepEqual(full.halls, [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(full.mobile_quality, true);
  assert.ok(full.elapsed_ms >= full.route_ms);
  assert.ok(full.warmup_elapsed_ms >= full.warmup_ms);
  assert.ok(Math.abs(full.overall?.sampled_ms - full.elapsed_ms) <= 1, JSON.stringify(full));
  assert.ok(Number.isFinite(full.overall.fps) && full.overall.fps > 0);
  assert.ok(full.render_pixel_ratios.length > 0);
  assert.equal(full.live_model_cap, full.live_model_target + 1);
  assert.ok(full.max_live_models > 0 && full.max_live_models <= full.live_model_cap, JSON.stringify(full));
  assert.equal(await page.locator('#walk-view + progress').count(), 0);

  // An actual touch after the second diagnostic has begun must invalidate it.
  await start();
  await page.locator('#walk-view canvas').tap({ position: { x: 20, y: 20 } });
  const interrupted = await readReport('interrupted-route', 30000);
  console.log('Interrupted route:', JSON.stringify(interrupted));
  assert.equal(interrupted.status, 'invalid');
  assert.equal(interrupted.reason, 'interrupted');
  assert.equal(await page.locator('#walk-view + progress').count(), 0);
  assert.deepEqual(errors, []);
  console.log('Full-route and interruption browser regressions passed; no physical-device claim.');
} finally {
  await writeFile(join(output, 'page-errors.json'), JSON.stringify(errors, null, 2));
  await page.screenshot({ path: join(output, 'last-page.png') }).catch(() => {});
  await browser.close();
}
