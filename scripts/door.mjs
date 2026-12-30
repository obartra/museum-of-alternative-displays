// Photographs the hall from its door for the first screen: public/door-<day|night>-<800|1600>.webp.
// The signs over the doorways are left without their names, because the page letters them in the visitor's language
// (src/door-signs.ts). This also writes where each sign hangs in the picture, in src/data/door-signs.json.
//   npm run dev            (in one terminal)
//   npm run door           (in another; needs Playwright, as scripts/cutouts.mjs does. SITE, CHROME and PLAYWRIGHT work the same)
import { writeFileSync } from 'node:fs';
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const root = new URL('../', import.meta.url).pathname, base = process.env.SITE ?? 'http://localhost:5173/';
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const save = (name, url) => writeFileSync(`${root}public/${name}`, Buffer.from(url.split(',')[1], 'base64'));
for (const day of [true, false]) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  await page.clock.setFixedTime(new Date(2026, 0, 1, 12, 38, 56));
  await page.goto(`${base}#vista`, { waitUntil: 'load' });
  await page.waitForSelector('body[data-ready="1"]', { timeout: 120000 });
  const shot = await page.evaluate(async (day) => {
    const [{ Gallery }, { Engine }, plan, { halls }, THREE] = await Promise.all([import('/src/three/walk/gallery.ts'), import('/src/three/engine.ts'), import('/src/three/walk/plan.ts'), import('/src/data/halls.ts'), import('/src/three/kit.ts').then((m) => m.THREE)]);
    const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    await Promise.all([document.fonts.load('900 40px "Sofia Sans Extra Condensed Variable"'), document.fonts.load('500 16px "Sofia Sans Variable"')]);
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:0;top:0;width:1600px;height:900px;opacity:0';
    document.body.append(box);
    const on = new Engine();
    on.canvas.style.cssText = 'display:block;width:100%;height:100%';
    const none = () => undefined, blank = Object.fromEntries(plan.places.map((p) => [p.id, ' ']));
    const g = new Gallery(on, { lights: day, lite: false, calm: true, fixed: true, display: css('--display'), text: css('--text'), names: blank, makers: blank,
      signs: halls.map((h) => ({ no: h.id, name: ' ', ground: css(`--h${h.id}`), ink: h.id === 4 || h.id === 5 ? '#14171a' : '#ffffff' })), onWhere: none, onOpen: none, onRelease: none, onTouch: none });
    g.attach(box);
    await g.hall.ready;
    // while things get ready nobody looks, and a small picture is drawn much sooner
    on.renderer.setPixelRatio(0.15);
    let same = 0, last = '';
    for (let i = 0; i < 6000 && same < 50; i++) {
      g.step(0.05);
      const c = g.stands.count, now = `${c.live}/${c.making}/${c.pictured}`;
      same = now === last && !c.making && c.live > 0 && c.pictured === plan.places.length ? same + 1 : 0;
      last = now;
      await new Promise((done) => setTimeout(done, 25));
    }
    on.renderer.setPixelRatio(1); g.resize(); g.step(0.05, true); g.step(0.05, true);
    const big = on.canvas.toDataURL('image/webp', 0.86), half = document.createElement('canvas');
    half.width = 800; half.height = 450; half.getContext('2d').drawImage(on.canvas, 0, 0, 800, 450);
    // the signs over the doorways: flat plates of 1152 by 320. Each doorway has two, and the nearer one faces the door
    const signs = [];
    g.hall.group.updateMatrixWorld(true); g.camera.updateMatrixWorld(true);
    g.hall.group.traverse((o) => {
      const map = o.isMesh && !Array.isArray(o.material) && o.material.map, img = map && map.image;
      if (!img || img.width !== 1152 || img.height !== 320) return;
      const at = new THREE.Box3().setFromObject(o), size = at.getSize(new THREE.Vector3());
      if (size.x > size.z) return;
      const a = new THREE.Vector3(at.min.x, at.max.y, at.min.z).project(g.camera), b = new THREE.Vector3(at.min.x, at.min.y, at.max.z).project(g.camera);
      if (a.z > 1) return;
      signs.push([at.min.x, +((a.x + 1) * 50).toFixed(3), +((1 - a.y) * 50).toFixed(3), +((b.x - a.x) * 50).toFixed(3), +((a.y - b.y) * 50).toFixed(3)]);
    });
    return { pair: [big, half.toDataURL('image/webp', 0.84)], signs: signs.sort((x, y) => x[0] - y[0]).filter((_, i) => i % 2 === 0) };
  }, day);
  save(`door-${day ? 'day' : 'night'}-1600.webp`, shot.pair[0]);
  save(`door-${day ? 'day' : 'night'}-800.webp`, shot.pair[1]);
  if (day) console.log(JSON.stringify(shot.signs)), writeFileSync(`${root}src/data/door-signs.json`, JSON.stringify(shot.signs.map((s) => s.slice(1))) + '\n');
  await page.close();
}
await browser.close();
