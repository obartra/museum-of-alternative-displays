import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import museum from '../../vite.config';

/**
 * The demo is built by itself, into the folder `dist` beside this file. The museum's own build knows nothing of it.
 * From the museum's build it takes one part: the one that lets each model be fetched by itself.
 */
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url)), pub = at('../../public/'), out = at('./dist/');
const apart = (museum.plugins as Plugin[]).find((p) => p.name === 'models-apart')!;

export default defineConfig({
  root: at('./'),
  base: './',
  publicDir: pub,
  define: { __CHANGED__: JSON.stringify('') },
  build: { target: 'es2022', outDir: out, emptyOutDir: true, copyPublicDir: false, chunkSizeWarningLimit: 900 },
  plugins: [apart, {
    // of the museum's 250 MB of pictures the hall needs only those of the pieces and the portraits
    name: 'pictures-of-the-hall', apply: 'build',
    closeBundle() { mkdirSync(out, { recursive: true }); for (const dir of ['cutouts', 'people']) cpSync(pub + dir, out + dir, { recursive: true }); writeFileSync(`${out}_headers`, '/*\n  X-Robots-Tag: noindex, nofollow\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n'); },
  }],
});
