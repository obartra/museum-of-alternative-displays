// Run with the dev server up and Playwright installed, as for posters.mjs.
// Use the same cameras on both revisions, even when the model's own views move.
// Output goes to .shots so it never ships with the museum.
import { mkdirSync, writeFileSync } from 'node:fs';
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const base = process.env.SITE ?? 'http://localhost:5173/';
const shots = {
  'nixie-tube': { at: [2.24, 1.16, 1.6], to: [1.78, 0.99, 0], fov: 39 },
  numitron: { at: [1.56, 1.14, 1.15], to: [1.14, 0.97, 0.02], fov: 35 },
  'vacuum-fluorescent': { at: [-1.82, 1.08, 0.88], to: [-1, 0.84, 0], fov: 36 },
  eggcrate: { at: [0.89, 0.22, 0.64], to: [0.62, 0.1, 0], fov: 36 },
  'field-emission': { at: [1.32, 0.62, 0.88], to: [0.63, 0.18, 0.26], fov: 32 },
};

mkdirSync('.shots', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, timezoneId: 'UTC' });
  await page.clock.setFixedTime(new Date('2026-01-02T12:38:56Z'));
  // An empty document at the dev server's origin, with no other render loop running.
  await page.route(base, route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><canvas></canvas>' }));
  await page.goto(base);
  const studio = await page.evaluateHandle(async () => {
    const { Stage } = await import('/src/three/stage.ts');
    const { builders } = await import('/src/three/models/index.ts');
    const canvas = document.querySelector('canvas');
    const stage = new Stage(canvas, false);
    stage.resize(740, 650);
    await stage.ready;
    stage.settle();
    return { stage, canvas, builders };
  });
  for (const [id, view] of Object.entries(shots)) {
    const result = await studio.evaluate(({ stage, canvas, builders }, { id, view }) => {
      const piece = builders[id]();
      stage.setPiece(piece, '#586067', 2);
      for (let i = 0; i < 50; i++) piece.update({ t: i / 30, lights: 1, camera: stage.camera });
      stage.step(2);
      // Isolate the model's home view from the room, mirror and shadow passes.
      stage.renderer.render(piece.root, stage.camera);
      const { calls, triangles } = stage.renderer.info.render;
      piece.views = { comparison: view };
      stage.goView('comparison', true);
      stage.step(2.2);
      return { image: canvas.toDataURL('image/webp', 0.96), calls, triangles };
    }, { id, view });
    console.log(id, result.calls, 'calls', result.triangles, 'triangles');
    writeFileSync(`.shots/${id}.webp`, Buffer.from(result.image.split(',')[1], 'base64'));
  }
} finally {
  await browser.close();
}
