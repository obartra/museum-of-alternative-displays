// Makes every file that carries the museum's mark from the one drawing in src/mark.ts:
//   public/icons/icon.svg                 the icon of the museum as an app
//   public/icons/icon-192.png, -512.png   the same with rounded corners, for a desk
//   public/icons/icon-maskable-512.png    for an Android phone, which cuts it to a circle or a rounded square
//   public/icons/apple-touch-icon.png     for an iPhone, which rounds the corners itself
//   public/apple-touch-icon.png           the same file, where an iPhone looks when a page names no icon
//   public/icons/favicon.svg, -48.png     larger letters for browser tabs
//   public/favicon.ico                    the tab icon at 16, 32 and 48 pixels, where a program looks when a page names no icon
// public/manifest.webmanifest and index.html name the files in public/icons. The two at the top of public are named
// nowhere: they are asked for by their address alone, by a feed reader, a bookmark, or a tab that shows a file by itself.
// The picture shared with a link, public/og.jpg, is made by scripts/og.py.
// Run it again after changing the drawing:
//   npx tsx scripts/icons.ts        (needs Playwright: npm i -D playwright, or set PLAYWRIGHT to its path)
// CHROME points it at a browser to use.
import { writeFileSync } from 'node:fs';
import { iconSvg } from '../src/mark';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const root = new URL('../', import.meta.url).pathname;
const dir = `${root}public/icons/`;
const drawing = iconSvg();
writeFileSync(`${dir}icon.svg`, drawing);
const favicon = iconSvg('tab');
writeFileSync(`${dir}favicon.svg`, favicon);

const icons: { file: string; size: number; letters?: number }[] = [
  { file: 'icon-192.png', size: 192 },
  { file: 'icon-512.png', size: 512 },
  // an Android phone may show no more than the circle in the middle, four fifths of the width: the letters are
  // drawn smaller and nearer the middle to stay inside it, and the enamels run on to the edges
  { file: 'icon-maskable-512.png', size: 512, letters: 0.76 },
  // an iPhone rounds the corners itself, and paints black whatever is see-through
  { file: 'apple-touch-icon.png', size: 180, letters: 1 },
];
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--allow-file-access-from-files'] });
for (const { file, size, letters } of icons) {
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await page.setContent(`<body style="margin:0">${drawing}</body>`);
  await page.evaluate(([px, scale]: readonly [number, number]) => {
    const svg = document.querySelector('svg')!;
    svg.setAttribute('width', String(px)); svg.setAttribute('height', String(px)); svg.style.display = 'block';
    if (!scale) return;
    svg.getElementById('plate')!.setAttribute('rx', '0');
    svg.getElementById('letters')!.setAttribute('transform', `translate(256 256) scale(${scale}) translate(-256 -256)`);
  }, [size, letters ?? 0] as const);
  const picture = await page.locator('svg').screenshot({ omitBackground: true });
  writeFileSync(dir + file, picture);
  if (file === 'apple-touch-icon.png') writeFileSync(`${root}public/${file}`, picture);
  console.log(file, size);
  await page.close();
}

// the tab of a browser that does not draw an SVG there, and the file at the address every program knows
{
  const tab: { size: number; png: Buffer }[] = [];
  for (const size of [16, 32, 48]) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    await page.setContent(`<body style="margin:0">${favicon.replace('<svg ', `<svg width="${size}" height="${size}" style="display:block" `)}</body>`);
    tab.push({ size, png: await page.locator('svg').screenshot({ omitBackground: true }) });
    await page.close();
  }
  writeFileSync(`${dir}favicon-48.png`, tab[2].png);
  console.log('favicon-48.png', 48);
  // An ICO file is a list of pictures: six bytes that say how many, sixteen for each that say its size and where
  // it lies, then the pictures themselves, which may be PNG files as they are.
  const head = Buffer.alloc(6 + 16 * tab.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(tab.length, 4);
  let at = head.length;
  tab.forEach(({ size, png }, i) => {
    const entry = 6 + 16 * i;
    head.writeUInt8(size, entry);
    head.writeUInt8(size, entry + 1);
    head.writeUInt16LE(1, entry + 4);
    head.writeUInt16LE(32, entry + 6);
    head.writeUInt32LE(png.length, entry + 8);
    head.writeUInt32LE(at, entry + 12);
    at += png.length;
  });
  writeFileSync(`${root}public/favicon.ico`, Buffer.concat([head, ...tab.map((t) => t.png)]));
  console.log('favicon.ico', tab.map((t) => t.size).join(' '));
}
await browser.close();
