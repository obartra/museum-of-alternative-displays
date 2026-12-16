// Compare the workshop's normal idle-aware warmup with the old forced-draw
// warmup, for both lighting states and both published image sizes. This is
// deliberately an explicit diagnostic rather than an expensive per-PR job.
// Start npm run dev first, then run: SITE=http://127.0.0.1:5173/ node scripts/verify-stills.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const base = process.env.SITE ?? 'http://localhost:5173/';
const out = process.env.OUT ?? '.shots/still-equivalence';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const results = [];
try {
  for (const day of [true, false]) {
    const light = day ? 'day' : 'night';
    const shots = {};
    for (const reference of [true, false]) {
      const name = reference ? 'reference' : 'optimized';
      const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
      try {
        await page.clock.setFixedTime(new Date('2026-01-01T12:00:00Z'));
        await page.goto(`${base}#cutouts`, { waitUntil: 'load' });
        await page.waitForSelector('body[data-ready="1"]', { timeout: 120000 });
        const t = performance.now();
        const capture = await page.evaluate(async ({ day, reference }) => {
          const { Gallery } = await import('/src/three/walk/gallery.ts');
          const old = Gallery.prototype.draw;
          let draws = 0;
          Gallery.prototype.draw = function (...args) { draws++; return old.apply(this, args); };
          try { return { images: await window.cutouts.still(day, 1600, 900, reference), draws }; }
          finally { Gallery.prototype.draw = old; }
        }, { day, reference });
        shots[name] = { ...capture, seconds: (performance.now() - t) / 1000 };
        if (capture.images[0].length <= 12000) throw Error(`Blank ${light} ${name} capture`);
        for (const [i, image] of capture.images.entries()) writeFileSync(join(out, `${light}-${name}-${i ? 800 : 1600}.webp`), Buffer.from(image.split(',')[1], 'base64'));
        console.log(light, name, shots[name].seconds.toFixed(2), 's,', capture.draws, 'draws');
      } finally { await page.close(); }
    }
    const page = await browser.newPage();
    try {
      const comparisons = await page.evaluate(async ({ reference, optimized }) => {
        const decode = async (url) => {
          const img = new Image(); img.src = url; await img.decode();
          const canvas = document.createElement('canvas'); canvas.width = img.width; canvas.height = img.height;
          const ctx = canvas.getContext('2d', { willReadFrequently: true }); ctx.drawImage(img, 0, 0);
          return { width: img.width, height: img.height, pixels: ctx.getImageData(0, 0, img.width, img.height).data };
        };
        return Promise.all(reference.map(async (url, i) => {
          const [a, b] = await Promise.all([decode(url), decode(optimized[i])]);
          if (a.width !== b.width || a.height !== b.height || a.width !== (i ? 800 : 1600) || a.height !== (i ? 450 : 900)) throw Error('Image dimensions differ');
          let sum = 0, changed = 0;
          for (let j = 0; j < a.pixels.length; j += 4) {
            const r = Math.abs(a.pixels[j] - b.pixels[j]), g = Math.abs(a.pixels[j+1] - b.pixels[j+1]), b0 = Math.abs(a.pixels[j+2] - b.pixels[j+2]);
            sum += r + g + b0;
            if (0.299*r + 0.587*g + 0.114*b0 > 16) changed++;
          }
          return { width: a.width, height: a.height, meanAbsoluteRGB: sum/(3*a.width*a.height), fractionLumaAbove16: changed/(a.width*a.height) };
        }));
      }, { reference: shots.reference.images, optimized: shots.optimized.images });
      const row = { light, referenceSeconds: shots.reference.seconds, optimizedSeconds: shots.optimized.seconds, referenceDraws: shots.reference.draws, optimizedDraws: shots.optimized.draws, comparisons };
      results.push(row); console.log(JSON.stringify(row));
      writeFileSync(join(out, 'equivalence.json'), JSON.stringify(results, null, 2) + '\n');
      if (comparisons.some(r => r.meanAbsoluteRGB > 2 || r.fractionLumaAbove16 > 0.015) || row.optimizedDraws >= row.referenceDraws) throw Error(`Still equivalence or draw reduction failed (${light})`);
    } finally { await page.close(); }
  }
} finally { await browser.close(); }
