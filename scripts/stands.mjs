// Photographs what a visitor sees standing in front of each piece in the hall: public/stands/<id>-<day|night>-<tall|wide>.webp.
// The page shows this picture while the hall is on its way, and the hall comes up in its place without a jump: the same eye,
// the same lens, the same light. `tall` is the lighter hall of a phone, `wide` the whole one of a computer. Each takes in as
// much as any window of its kind can show, and src/still.ts cuts out of it what this window shows.
// The plates on the blocks are left without their names, because the page letters them in the visitor's language. This also writes
// where the plate of the piece hangs in each picture, in src/data/stand-plate.json: the same place for every piece. And it writes
// where the sign of the hall hangs on the wall behind, and how much of it the piece leaves in view, in src/data/stand-signs.json.
// Run it again after a change to a model, the hall or its light:
//   npm run dev            (in one terminal)
//   npm run stands         (in another; needs Playwright, as scripts/cutouts.mjs does. SITE, CHROME, PLAYWRIGHT and IDS work the same.
//                          MISSING=1 takes only those that are not there yet)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const root = new URL('../', import.meta.url).pathname, base = process.env.SITE ?? 'http://localhost:5173/', wanted = process.env.IDS?.split(',');
mkdirSync(`${root}public/stands`, { recursive: true });
const args = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'];
const table = `${root}src/data/stand-plate.json`, plates = existsSync(table) ? JSON.parse(readFileSync(table, 'utf8')) : {};
const hangs = `${root}src/data/stand-signs.json`, signs = existsSync(hangs) ? JSON.parse(readFileSync(hangs, 'utf8')) : {};
const SHAPES = { tall: [640, 964], wide: [1520, 760] };
for (const [shape, [w, h]] of Object.entries(SHAPES)) for (const day of [true, false]) {
  if (process.env.ONLY && process.env.ONLY !== `${shape}-${day ? 'day' : 'night'}`) continue;
  let browser, page, ids;
  const open = async () => {
  await browser?.close().catch(() => undefined);
  browser = await chromium.launch({ executablePath: process.env.CHROME, args });
  page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await page.clock.setFixedTime(new Date(2026, 0, 1, 12, 38, 56));
  await page.goto(`${base}?gl=off#settings`, { waitUntil: 'load' });
  await page.waitForSelector('body[data-ready]', { timeout: 120000 });
  ids = await page.evaluate(async ([day, lite, w, h]) => {
    const [{ Gallery }, { Engine }, plan, { halls }, THREE] = await Promise.all([import('/src/three/walk/gallery.ts'), import('/src/three/engine.ts'), import('/src/three/walk/plan.ts'), import('/src/data/halls.ts'), import('/src/three/kit.ts').then((m) => m.THREE)]);
    const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    await Promise.all([document.fonts.load('900 40px "Sofia Sans Extra Condensed Variable"'), document.fonts.load('500 16px "Sofia Sans Variable"')]);
    const box = document.createElement('div');
    box.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;opacity:0`;
    document.body.append(box);
    const on = new Engine();
    on.canvas.style.cssText = 'display:block;width:100%;height:100%';
    const none = () => undefined, blank = Object.fromEntries(plan.places.map((p) => [p.id, ' ']));
    const g = window.g = new Gallery(on, { lights: day, lite, calm: true, fixed: true, start: plan.places[0].id, display: css('--display'), text: css('--text'), names: blank, makers: blank,
      signs: halls.map((s) => ({ no: s.id, name: ' ', ground: css(`--h${s.id}`), ink: s.id === 4 || s.id === 5 ? '#14171a' : '#ffffff' })), onWhere: none, onOpen: none, onRelease: none, onTouch: none });
    g.attach(box);
    await g.hall.ready;
    /** The sign of the hall on the wall behind the piece: where it hangs in the picture, in percent, and the outline of what can be seen of it past the piece. */
    const signOf = (id) => {
      const loud = new THREE.MeshBasicMaterial({ color: 0xff00ff, toneMapped: false, fog: false }), pad = document.createElement('canvas');
      pad.width = w; pad.height = h;
      const c = pad.getContext('2d', { willReadFrequently: true });
      g.hall.group.updateMatrixWorld(true); g.camera.updateMatrixWorld(true);
      const found = [];
      g.hall.group.traverse((o) => {
        const img = o.isMesh && !Array.isArray(o.material) && o.material.map?.image;
        if (!img || img.width !== 1152 || img.height !== 320) return;
        const box = new THREE.Box3().setFromObject(o);
        if (box.max.x - box.min.x < 2) return;
        const away = new THREE.Vector3(0, 0, 1).transformDirection(o.matrixWorld), eye = g.camera.getWorldPosition(new THREE.Vector3());
        if (away.dot(eye.sub(o.getWorldPosition(new THREE.Vector3()))) < 0) return;
        const at = [[-1.8, 0.5], [1.8, -0.5]].map(([x, y]) => new THREE.Vector3(x, y, 0).applyMatrix4(o.matrixWorld).project(g.camera));
        if (at.some((v) => v.z > 1)) return;
        const x0 = (at[0].x + 1) / 2, y0 = (1 - at[0].y) / 2, x1 = (at[1].x + 1) / 2, y1 = (1 - at[1].y) / 2;
        if (x1 > 0.02 && x0 < 0.98 && y1 > 0 && y0 < 1) found.push([o, x0, y0, x1, y1]);
      });
      for (const [o, x0, y0, x1, y1] of found) {
        const own = o.material; o.material = loud; g.step(0, true); c.drawImage(on.canvas, 0, 0); o.material = own;
        const px = c.getImageData(0, 0, w, h).data, pink = (x, y) => { const i = (y * w + x) * 4; return px[i] > 200 && px[i + 1] < 90 && px[i + 2] > 200; };
        // the name begins at 264 of 1152. Down each of 60 columns, where the sign can be seen from and to
        const cols = [], X = (k) => x0 + ((x1 - x0) * k) / 60, T = Math.max(0, Math.round(y0 * h)), B = Math.min(h - 1, Math.round(y1 * h));
        for (let k = 0; k < 60; k++) {
          const x = Math.round((X(k) + X(k + 1)) / 2 * w); let a = -1, b = -1;
          if (x >= 0 && x < w) for (let y = T; y <= B; y++) if (pink(x, y)) { if (a < 0) a = y; b = y; }
          cols.push(a < 0 || b - a < 3 ? null : [Math.round(((a / h - y0) / (y1 - y0)) * 50) * 2, Math.round((((b + 1) / h - y0) / (y1 - y0)) * 50) * 2].map((v) => Math.max(0, Math.min(100, v))));
        }
        // columns alike stand for one stretch: [from, to, top, bottom], in sixtieths and in percent
        const runs = [];
        cols.forEach((v, k) => { const last = runs[runs.length - 1]; if (!v) return; if (last && last[1] === k && Math.abs(last[2] - v[0]) <= 2 && Math.abs(last[3] - v[1]) <= 2) last[1] = k + 1; else runs.push([k, k + 1, ...v]); });
        if (runs.length) return [...[x0, y0, x1 - x0, y1 - y0].map((v) => +(v * 100).toFixed(2)), runs];
      }
      return null;
    };
    window.shoot = async ([id, sign]) => {
      g.goPiece(id, true);
      await g.stands.ready(id);
      let same = 0, last = '';
      for (let i = 0; i < 1500 && same < 24; i++) {
        g.step(0.05);
        const c = g.stands.count, now = `${c.live}/${c.making}/${c.pictured}`;
        same = now === last && !c.making && g.stands.holds(id) && c.pictured === plan.places.length ? same + 1 : 0;
        last = now;
        await new Promise((done) => setTimeout(done, 15));
      }
      // some models are given a picture of their own a moment later: take the view once it has stopped changing
      let url = '';
      for (let i = 0, still = 0; i < 40 && still < 4; i++) {
        g.step(0.05, true);
        const now = on.canvas.toDataURL('image/webp', 0.8);
        still = now === url ? still + 1 : 0; url = now;
        await new Promise((done) => setTimeout(done, 250));
      }
      const hung = sign ? signOf(id) : undefined;
      // the plate on the block: 0.94 m wide, on the side of the aisle
      const p = plan.placeOf(id), t = p.side < 0 ? 1 : -1, H = 0.94 * (152 / 512), top = 0.0;
      let at;
      g.stands.group.updateMatrixWorld(true); g.camera.updateMatrixWorld(true);
      g.stands.group.traverse((o) => {
        const a = o.isMesh && o.geometry.attributes.position;
        if (!a || at || !o.material.alphaTest || o.material.roughness !== 0.36) return;
        const v = new THREE.Vector3(), near = [];
        for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); if (Math.abs(v.x - p.x) < 1.2 && Math.abs(v.z - p.z) < 1.3 && (v.z - p.z) * t > 0) near.push(v.clone().project(g.camera)); }
        const xs = near.map((n) => (n.x + 1) * 50), ys = near.map((n) => (1 - n.y) * 50);
        at = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map((n) => +n.toFixed(3));
      });
      return [url, at, hung];
    };
    return plan.places.map((p) => p.id);
  }, [day, shape === 'tall', w, h]);
  };
  await open();
  let n = 0;
  for (const id of ids.filter((x) => !wanted || wanted.includes(x))) {
    if (process.env.MISSING && plates[shape] && existsSync(`${root}public/stands/${id}-${day ? 'day' : 'night'}-${shape}.webp`)) continue;
    // a browser drawing in software tires: after a failure, start a fresh one and take the view once more
    const [url, at, hung] = await page.evaluate((x) => window.shoot(x), [id, day]).catch(async (err) => { console.log('again:', id, String(err).slice(0, 100)); await open(); return page.evaluate((x) => window.shoot(x), [id, day]); });
    if (day) { if (hung) (signs[id] ??= {})[shape] = hung; else if (signs[id]) { delete signs[id][shape]; if (!Object.keys(signs[id]).length) delete signs[id]; } writeFileSync(hangs, JSON.stringify(signs) + '\n'); }
    writeFileSync(`${root}public/stands/${id}-${day ? 'day' : 'night'}-${shape}.webp`, Buffer.from(url.split(',')[1], 'base64'));
    if (at) { if (plates[shape] && plates[shape].some((v, i) => Math.abs(v - at[i]) > 0.1)) console.log('another place for the plate of', id, at, plates[shape]); plates[shape] ??= at; }
    console.log(shape, day ? 'day' : 'night', ++n, id);
  }
  await browser.close();
}
writeFileSync(table, JSON.stringify(plates) + '\n');
