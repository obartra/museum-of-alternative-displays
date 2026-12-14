// With Vite running, capture the catalogue in a mobile viewport. Point SITE at the
// other checkout and change OUT to repeat with the same cameras on a second revision.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const base = process.env.SITE ?? 'http://localhost:5173/';
const out = process.env.OUT ?? '.shots/models';
const selected = process.env.IDS?.split(',');
// Named view or [eye x, y, z, target x, y, z, field of view] in model coordinates.
// The five filament and tube studies use a longer warmup for the glow to settle.
const shots = {
  'split-flap': { hall: 1, view: [1.2, 1.35, -0.7, 1.25, 0.34, -0.23, 40] },
  'flip-disc': { hall: 1, view: [1.8, 0.8, 1.4, 1.05, 0.25, 0, 44] },
  'water-curtain': { hall: 1, view: [0.55, 1, 1.2, 0, 0.14, 0, 44] },
  'mechanical-television': { hall: 1, view: [-0.5, 0.85, 0.78, -0.82, 0.18, 0.2, 32] },
  'kinetic-mirror': { hall: 1, view: [0.1, 0.12, 0.46, 0, 0, 0, 29] },
  'shape-display': { hall: 1, view: [1.3, 1.1, 1.25, 0.51, 0, 0.49, 43] },
  'braille-display': { hall: 1, view: [0.4, 1.65, 1.5, 0.1, 0.1, 0.26, 66] },
  'drone-show': { hall: 1, view: [0.65, 1.3, 1.7, 0, 0, 0.95, 60] },
  'cathode-ray-tube': { hall: 2, view: [0.34, 1.23, 4.13, 0, 1.14, 1.55, 39] },
  'colour-wheel-television': { hall: 2, view: [0.46, 1.03, 1.36, 0, 0.74, 0.36, 41] },
  'vector-display': { hall: 2, view: [-0.15, 1.2, 2.6, -0.3, 0.98, 0.52, 36] },
  'storage-tube': { hall: 2, view: [0, 2.25, 2.45, 0, 2, 0.65, 39] },
  'nixie-tube': { hall: 2, view: [2.24, 1.16, 1.6, 1.78, 0.99, 0, 39], warmup: true },
  'vacuum-fluorescent': { hall: 2, view: [-1.82, 1.08, 0.88, -1, 0.84, 0, 36], warmup: true },
  'numitron': { hall: 2, view: [1.56, 1.14, 1.15, 1.14, 0.97, 0.02, 35], warmup: true },
  'plasma-panel': { hall: 2, view: [-0.94, 1.84, 1.21, -0.54, 1.75, 0.3, 36] },
  'field-emission': { hall: 2, view: [1.32, 0.62, 0.88, 0.63, 0.18, 0.26, 32], warmup: true },
  'neon-sign': { hall: 2, view: [0.25, 0.74, 0.88, 0, 0.61, 0.06, 40] },
  'news-zipper': { hall: 2, view: 'square' },
  'eggcrate': { hall: 2, view: [0.89, 0.22, 0.64, 0.62, 0.1, 0, 36], warmup: true },
  'led-display': { hall: 3, view: 'lamps' },
  'oled': { hall: 3, view: 'seat' },
  'microled': { hall: 3, view: [0.86, 1.48, 0.6, 0.74, 1.4, -0.05, 40] },
  'quantum-dot': { hall: 3, view: [1.33, 0.9, 1.25, 0.8, 0.51, 0.25, 44] },
  'thin-film-el': { hall: 3, view: [0.76, 0.71, 1.43, 0.36, 0.44, 0.23, 44] },
  'transparent-display': { hall: 3, view: [0, 0.85, 2.9, 0, 1.1, 0.1, 36] },
  'flexible-display': { hall: 3, view: [1.54, 1.31, 1.06, 0.6, 1.04, -0.1, 57] },
  'camera-obscura': { hall: 4, view: [-0.21, 0.68, -1.51, 0, 0.51, -0.89, 44] },
  'shadow-play': { hall: 4, view: [0.58, 1.52, 0.96, 0.41, 1.26, 0, 36] },
  'magic-lantern': { hall: 4, view: [0.46, 0.62, -0.04, 0, 0.49, 0.31, 36] },
  'liquid-crystal': { hall: 4, view: [0.25, 1.82, -0.62, 0.1, 1.48, -0.06, 40] },
  'hidden-lcd': { hall: 4, view: 'close' },
  'switchable-glass': { hall: 4, view: 'close' },
  'micromirror': { hall: 4, view: [1.05, 1.42, 0.56, 0.76, 1.08, 0.05, 42] },
  'lcos': { hall: 4, view: [0.25, 0.46, 0.68, -0.08, 0.16, 0.2, 39] },
  'eidophor': { hall: 4, view: [0.68, 1.38, 1.24, 0, 1.2, 0, 33] },
  'scanned-laser': { hall: 4, view: [-1.25, 1.03, 1.45, -0.79, 0.4, 0.25, 39] },
  'scanning-fiber': { hall: 4, view: [-0.11, 1.07, 1.19, -0.35, 0.6, 0.21, 44] },
  'projection-mapping': { hall: 4, view: [0.48, 1.29, 1.18, 0.1, 1, 1.82, 30] },
  'gyricon': { hall: 5, view: [1.49, 1.13, 1.12, 0.88, 0.64, 0, 43] },
  'electrophoretic-ink': { hall: 5, view: [0.2, 1.54, 2.75, 0, 1.1, 0, 46] },
  'cholesteric-lcd': { hall: 5, view: [1.33, 1.07, 0.87, 0.92, 0.68, 0, 42] },
  'electrowetting': { hall: 5, view: 'cells' },
  'interferometric-modulator': { hall: 5, view: 'gaps' },
  'electrochromic': { hall: 5, view: [-0.72, 1.11, -0.66, -0.14, 0.66, 0.28, 43] },
  'peppers-ghost': { hall: 6, view: [0.26, 1.45, 1.17, 0.83, 0.84, 0.03, 58] },
  'lancework': { hall: 6, view: [1.17, 1.4, 0.87, 0.86, 1.1, 0, 53] },
  'fog-screen': { hall: 6, view: [0.67, 1.47, 0.43, 0.27, 2.01, 0, 39] },
  'illusion-transmitter': { hall: 6, view: [0.07, 1.19, 2.05, -0.79, 1.02, 0.21, 44] },
  'persistence-of-vision': { hall: 6, view: [0.12, 1.31, 1.2, 0.27, 1.42, 0, 32], night: true },
  'swept-volume': { hall: 6, view: [0.55, 0.91, 1.08, 0.06, 0.49, -0.01, 31] },
  'static-volume': { hall: 6, view: [1.4, 0.81, 0.65, 0.58, 0.4, 0, 47] },
  'optical-trap': { hall: 6, view: [0.69, 1.1, 1.35, 0.15, 0.64, 0, 39] },
  'acoustic-levitation': { hall: 6, view: [0.34, 0.88, 0.62, 0.09, 0.33, 0.18, 36] },
  'laser-plasma': { hall: 6, view: [0.9, 1.22, 0.88, 0.33, 0.46, 0, 39] },
  'stereoscope': { hall: 7, view: [0.36, 1.85, 0.43, -0.25, 1.24, -0.25, 54] },
  'parallax-barrier': { hall: 7, view: [-0.482, 0.95, 3, 0, 0.9, 0, 28] },
  'stereo-glasses': { hall: 7, view: [-0.44, 0.55, 1.36, -0.5, 0.45, 0.96, 26] },
  'lenticular': { hall: 7, view: [0.42, 1.05, 1.67, 0, 0.88, -0.16, 45] },
  'integral-imaging': { hall: 7, view: 'lenses' },
  'holography': { hall: 7, view: [0.95, 1.54, 0.76, 0.6, 1.37, 0, 36] },
  'head-mounted': { hall: 7, view: [1.18, 0.35, -0.2, 0.91, 0.32, 0.4, 34] },
  'cave': { hall: 7, view: [0.22, 3.05, -0.24, 0.96, 3.13, -1.48, 32] },
  'retinal-display': { hall: 7, view: [1.21, 1.14, 0.55, 0, 1.05, 0.46, 40] },
  'head-up': { hall: 7, view: 'seat', night: true },
};

// Exercise the animation and view code without rasterising every frame. Include
// pauses, changes of light, erasures, and returns to the start of long cycles.
async function checkModels(ids) {
  const { builders } = await import('/src/three/models/index.ts');
  const { THREE } = await import('/src/three/kit.ts');
  const camera = new THREE.PerspectiveCamera(40, 390 / 844, 0.01, 100);
  camera.position.set(0.1, 1.3, 3);
  camera.lookAt(0, 1, 0);
  camera.updateMatrixWorld();
  let views = 0, updates = 0;
  for (const id of ids) {
    const piece = builders[id]();
    const geometries = new Set();
    const check = (ok, detail) => {
      if (!ok) throw new Error(id + ' has invalid ' + detail);
    };
    const step = (t, lights, view) => {
      piece.update?.({ t, lights, camera, view });
      piece.root.updateMatrixWorld(true);
      updates++;
      piece.root.traverse(o => {
        check(o.matrixWorld.elements.every(Number.isFinite), 'transform at ' + t);
        if (o.geometry) geometries.add(o.geometry);
        if (!o.isInstancedMesh) return;
        check(o.count >= 0 && o.count <= o.instanceMatrix.count, 'instance count');
        for (const attr of [o.instanceMatrix, o.instanceColor]) {
          if (attr) check(attr.array.subarray(0, o.count * attr.itemSize).every(Number.isFinite), 'instance data at ' + t);
        }
      });
    };
    for (const t of [0, 0.01, 1.6, 2.8, 4.75, 7.9, 13.99, 14, 20, 28, 39.99, 40, 41]) step(t, t < 10 ? 1 : 0);
    for (const view of Object.keys(piece.views ?? {})) step(42 + views++ / 100, 1, view);
    for (const g of geometries) {
      for (const attr of Object.values(g.attributes)) check(attr.array.every(Number.isFinite), 'vertex data');
      if (g.index) check(g.index.array.every(i => i < g.attributes.position.count), 'triangle indices');
    }
  }
  return { models: ids.length, views, updates };
}

const checking = process.argv.includes('--check');
if (!checking) mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: checking ? ['--disable-gpu'] : [
  '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
] });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, timezoneId: 'UTC' });
  await page.clock.setFixedTime(new Date('2026-01-02T12:38:56Z'));
  await page.route(base, route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><canvas></canvas>' }));
  await page.goto(base);
  const ids = selected ?? await page.evaluate(async () => Object.keys((await import('/src/three/models/index.ts')).builders));
  for (const id of ids) if (!shots[id]) throw new Error('Missing comparison camera for ' + id);
  if (checking) console.log(await page.evaluate(checkModels, ids));
  else await capture(page, ids);
} finally {
  await browser.close();
}

async function capture(page, ids) {
  const studio = await page.evaluateHandle(async () => {
    const { Stage } = await import('/src/three/stage.ts');
    const { builders } = await import('/src/three/models/index.ts');
    const canvas = document.querySelector('canvas');
    const stage = new Stage(canvas, false);
    await stage.ready;
    stage.settle();
    return { stage, canvas, builders };
  });
  for (const id of ids) {
    const result = await studio.evaluate(({ stage, canvas, builders }, { id, hall, view, night, warmup }) => {
      const colours = ['', '#586067', '#d1481f', '#1f3fa6', '#dba51a', '#efe8d2', '#13827a', '#57409a'];
      let seed = 42;
      const random = Math.random;
      Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
      let piece;
      try { piece = builders[id](); } finally { Math.random = random; }
      if (warmup) stage.resize(740, 650);
      else stage.resize(760, 760);
      stage.setPiece(piece, warmup ? '#586067' : colours[hall], hall);
      stage.setLights(true, true);
      const update = t => piece.update?.({ t, lights: 1, camera: stage.camera });
      if (warmup) for (let i = 0; i < 50; i++) update(i / 30);
      else update(2.6);
      stage.step(warmup ? 2 : 2.8);

      // A separate pass excludes the room, reflections and shadow maps.
      stage.renderer.render(piece.root, stage.camera);
      const { calls, triangles, lines, points } = stage.renderer.info.render;
      if (!warmup) stage.resize(620, 460);
      stage.goHome();
      if (night) stage.setLights(false, true);
      if (typeof view === 'string') {
        if (!piece.views?.[view]) throw new Error('Unknown view ' + view + ' for ' + id);
        stage.goView(view, true);
      } else {
        const [x, y, z, tx, ty, tz, fov] = view;
        piece.views = { ...piece.views, comparison: { at: [x, y, z], to: [tx, ty, tz], fov } };
        stage.goView('comparison', true);
      }
      stage.step(warmup ? 2.2 : 2.8);
      if (!calls || stage.renderer.getContext().isContextLost()) throw new Error('Empty render for ' + id);
      return { image: canvas.toDataURL('image/webp', warmup ? 0.96 : 0.92), counts: { calls, triangles, lines, points } };
    }, { id, ...shots[id] });
    console.log(id, result.counts);
    writeFileSync(join(out, id + '.webp'), Buffer.from(result.image.split(',')[1], 'base64'));
    writeFileSync(join(out, id + '.json'), JSON.stringify(result.counts) + '\n');
  }
}
