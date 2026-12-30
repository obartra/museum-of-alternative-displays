import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { tsImport } from 'tsx/esm/api';
import { edition, timed } from './src/clock/edition';
import { old } from './scripts/old-pictures';
import { defineConfig, type Plugin } from 'vite';
import { halls } from './src/data/halls';
import recorded from './src/data/tour-audio.json';
import { staticPages } from './scripts/static-pages';
import { inHall } from './src/data/pieces';
import { en } from './src/i18n/en';
import type { Locale } from './src/i18n/types';

const tongues = fileURLToPath(new URL('./src/i18n/locales/', import.meta.url));
async function loadLocale(file: string): Promise<Locale> {
  const loaded = (await tsImport(file, import.meta.url)) as { default: Locale | { default: Locale } };
  return 'ui' in loaded.default ? loaded.default : loaded.default.default;
}

// Static generation and validation need complete catalogues. Browsers load
// classroom controls and translations on demand.
function publicMuseum(): Plugin {
  const museumUi = (ui: Record<string, string>) =>
    Object.fromEntries(Object.entries(ui).filter(([key]) => !/^(class|teach)\./.test(key) || key === 'teach.nav' || key === 'teach.about'));
  return {
    name: 'public-museum',
    enforce: 'pre',
    async load(id) {
      if (id.endsWith('/src/i18n/en.ts')) return `export const en = ${JSON.stringify(museumUi(en))};`;
      if (id.startsWith(tongues) && /^[a-z-]+\.ts$/.test(id.slice(tongues.length))) {
        const { classroom, ui, ...rest } = await loadLocale(id);
        return `export default ${JSON.stringify({ ui: museumUi(ui), ...rest })};`;
      }
    },
  };
}

/**
 * The build takes the comments out of the code, but not out of the shaders, which are text to it. Whoever visits would
 * download them. Here every line that is only a comment goes, and what lines are set in by, in the 3D part alone.
 */
function quietShaders(): Plugin {
  return {
    name: 'quiet-shaders',
    apply: 'build',
    enforce: 'pre',
    transform(code, id) {
      if (!/\/src\/three\/.*\.ts$/.test(id)) return;
      return { code: code.replace(/^[ \t]*\/\/.*$/gm, '').replace(/\n\s+/g, '\n'), map: null };
    },
  };
}

/**
 * The makers of the models, each to be fetched with the rest of its file and not all at once: `virtual:models`, which
 * `src/three/roster.ts` reads. It is made from the list in `src/three/models/index.ts`, which stays the one place where a piece is entered.
 */
function apart(): Plugin {
  const list = fileURLToPath(new URL('./src/three/models/index.ts', import.meta.url)), name = 'virtual:models';
  return {
    name: 'models-apart',
    resolveId: (id) => (id === name ? `\0${name}` : undefined),
    load(id) {
      if (id !== `\0${name}`) return;
      this.addWatchFile(list);
      const src = readFileSync(list, 'utf8'), from = new Map([...src.matchAll(/import \* as (\w+) from '\.\/(\w+)'/g)].map((m) => [m[1], m[2]]));
      const body = src.slice(src.indexOf('export const builders')), makers = [...body.matchAll(/^\s*'?([\w-]+)'?: (\w+)\.(\w+),/gm)];
      // a line written in another way would be a piece without a model: better no build than that
      const lines = body.split('\n').slice(1).filter((line) => line.trim() && !/^\s*(\/\/|\};?\s*$)/.test(line));
      if (!makers.length || makers.length !== lines.length || makers.some((m) => !from.has(m[2]))) return this.error('src/three/models/index.ts has a line that is not read here');
      const used = [...new Set(makers.map((m) => m[2]))], at = (file: string) => JSON.stringify(fileURLToPath(new URL(`./src/three/models/${from.get(file)}.ts`, import.meta.url)));
      return `${used.map((file) => `const ${file} = () => import(${at(file)});`).join('\n')}\nexport const halls = [${used.join(', ')}];\nexport const files = {${makers.map((m) => `${JSON.stringify(m[1])}: () => ${m[2]}().then((m) => m.${m[3]})`).join(',\n')}};`;
    },
  };
}

/**
 * The stylesheet is small, and every page needs all of it before it can paint anything.
 * Put it in the HTML so that a first visit costs one request less. Font files stay as files.
 */
function inlineCss(): Plugin {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = bundle['index.html'];
      if (!html || html.type !== 'asset') return;
      let page = String(html.source);
      for (const [name, file] of Object.entries(bundle)) {
        if (file.type !== 'asset' || !name.endsWith('.css')) continue;
        const link = new RegExp(`<link rel="stylesheet"[^>]*${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`);
        if (!link.test(page)) continue;
        // inside the stylesheet, fonts are addressed from the assets folder. From the page they are one level down
        const css = String(file.source).replace(/url\(\.\//g, 'url(./assets/').trim();
        page = page.replace(link, () => `<style>${css}</style>`);
        // The file stays in the build although no page links to it, for a page kept from before that still asks for it.
      }
      html.source = page;
    },
  };
}

/**
 * A part of the site that loads later has the stylesheet of the opening script among what must be there before it. It is there already,
 * in the page itself. The opening script is named in its place, so that nobody waits for a second copy.
 */
function noSecondStyles(): Plugin {
  return {
    name: 'no-second-styles',
    apply: 'build',
    generateBundle: { order: 'post', handler(_, bundle) {
      const chunks = Object.values(bundle).filter((f) => f.type === 'chunk'), short = (name: string) => name.replace('assets/', './') + '"';
      const opening = chunks.find((f) => f.isEntry && f.name === 'index'), css = Object.keys(bundle).filter((n) => /^assets\/index-[^/]+\.css$/.test(n));
      if (opening && css.length === 1) for (const f of chunks) f.code = f.code.replaceAll(short(css[0]), short(opening.fileName));
    } },
  };
}

/** The clocks that go by their ordinary picture for now. The pages for search engines are made here as well, and ask the same question as the site. */
const OLD = old();
Object.assign(globalThis, { __OLD__: OLD });

/**
 * The page's opening script asks early for the picture it opens with. For a hall that is its first object, and it needs to know which that is.
 * While the site is being written, one page answers for every address, at whatever depth: its `base` then names
 * the top of the server, where the build writes the way back out of each folder.
 */
function firstInHall(): Plugin {
  const first = Object.fromEntries(halls.map((h) => [h.id, inHall(h.id)[0]?.id ?? '']));
  return {
    name: 'first-in-hall',
    transformIndexHtml: (html, ctx) => html
      .replace('__FIRST_IN_HALL__', JSON.stringify(first)).replace('__TIMED_STANDS__', timed.stands.split(' ').filter((id) => !OLD.includes(` stands/${id} `)).join(' ')).replaceAll('__EDITION__', edition)
      .replaceAll('__DOOR__', OLD.includes(' door ') ? './door' : './timed/door').replaceAll('__MARK__', OLD.includes(' door ') ? '' : `?${edition}`)
      .replace('<base href="./">', ctx.server ? '<base href="/">' : '<base href="./">'),
  };
}

/**
 * The page's opening script asks early for the words of the visitor's language, so it needs the name the build gave
 * to each language's file, and for the scripts of the hall where the page is the hall's. While the site is being written there are no such files, and it asks for nothing.
 */
function langFiles(): Plugin {
  return {
    name: 'lang-files',
    enforce: 'post',
    transformIndexHtml: (html, ctx) => (ctx.server ? html.replace('__LANG_FILES__', '{}').replace('__HALL_FILES__', '[]') : html),
    generateBundle(_, bundle) {
      const html = bundle['index.html'];
      if (!html || html.type !== 'asset') return;
      const files: Record<string, string> = {};
      for (const [name, file] of Object.entries(bundle)) {
        const code = file.type === 'chunk' ? /\/src\/i18n\/locales\/([a-z-]+)\.ts$/.exec(file.facadeModuleId ?? '')?.[1] : undefined;
        if (code) files[code] = name;
      }
      // and by the same way, on the page that opens the hall, for the hall: its scripts, with all that they stand on and the page has not
      const hall = new Set<string>(), had = new Set<string>();
      const take = (name: string, into: Set<string>) => { const f = bundle[name]; if (f?.type !== 'chunk' || into.has(name)) return; into.add(name); f.imports.forEach((n) => take(n, into)); };
      for (const f of Object.values(bundle)) if (f.type === 'chunk' && f.isEntry && f.name === 'index') take(f.fileName, had);
      for (const f of Object.values(bundle)) if (f.type === 'chunk' && /\/src\/(walk|three\/walk\/ahead)\.ts$/.test(f.facadeModuleId ?? '')) take(f.fileName, hall);
      html.source = String(html.source).replace('__LANG_FILES__', () => JSON.stringify(files)).replace('__HALL_FILES__', () => JSON.stringify([...hall].filter((n) => !had.has(n))));
    },
  };
}

/**
 * The worker that keeps the museum on a visitor's device (`src/sw.ts`) is built into `sw.js`, beside the page: a
 * worker serves the folder it lies in. It has to name the files of the build, and their names change with their
 * contents, so the names are written into it here, once they are known. With them goes a mark for the build, made
 * from the page and those names, and the same mark is written into the page. By it a page and a worker tell
 * whether they are of one build. A build that changes nothing keeps its mark.
 * It comes last in the list of plugins, to read the page as it leaves the build.
 */
function keeper(): Plugin {
  return {
    name: 'keeper',
    apply: 'build',
    enforce: 'post',
    buildStart() { this.emitFile({ type: 'chunk', id: fileURLToPath(new URL('./src/sw.ts', import.meta.url)), fileName: 'sw.js' }); },
    async generateBundle(_, bundle) {
      const page = bundle['index.html'], worker = bundle['sw.js'];
      if (page?.type !== 'asset' || worker?.type !== 'chunk') return this.error('the page or its worker is missing from the build');
      const built = Object.values(bundle).filter((file) => file.fileName.startsWith('assets/') && !file.fileName.endsWith('.map'));
      // A language or classroom visit is a choice. Neither should be fetched
      // in the background when a visitor opens an ordinary museum label.
      const optional = (file: (typeof built)[number]) =>
        (file.type === 'chunk' && !!file.facadeModuleId?.includes('/src/i18n/locales/')) ||
        /^assets\/(classroom|teaching|class)-/.test(file.fileName);
      const names = (list: typeof built) => list.map((file) => file.fileName).sort();
      const shell = names(built.filter((file) => !optional(file))), onDemand = names(built.filter(optional));
      // what a page needs before anything is asked of it: its opening script, whatever that brings along, and the stylesheet
      const opening = built.find((file) => file.type === 'chunk' && file.isEntry);
      const core = shell.filter((name) => name.endsWith('.css') || (opening?.type === 'chunk' && (name === opening.fileName || opening.imports.includes(name))));
      const build = createHash('sha256').update(String(page.source)).update([...shell, ...onDemand].join()).digest('hex').slice(0, 12);
      page.source = String(page.source).replace('__BUILD__', build);
      // What a visitor can ask to keep on the device (`src/keep.ts`): every picture, and the recordings of each tour
      // in each language, with what they weigh. Only the recordings the list of them names: an older one may still lie in the folder.
      const pub = fileURLToPath(new URL('./public/', import.meta.url));
      const under = (dir: string): string[] => readdirSync(pub + dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? under(`${dir}${f.name}/`) : [`${dir}${f.name}`]));
      const weight = (paths: string[]) => paths.reduce((sum, path) => sum + statSync(pub + path).size, 0);
      // (the clocks have pictures without a time in `timed`, and those with one are for other sites)
      const every = under(''), timed = new Set(every.filter((path) => path.startsWith('timed/') && !OLD.trim()).map((path) => path.slice(6)));
      const pictures = every.filter((path) => !timed.has(path) && /\.(?:webp|png|jpe?g|svg|avif|bin)$/i.test(path) && !path.startsWith('icons/') && !path.startsWith('og/') && path !== 'og.jpg' && path !== 'apple-touch-icon.png').concat(under('sounds/').filter((path) => path.endsWith('.mp3'))).sort();
      // the name of a picture does not change with its contents, so the worker is told what each one now is
      const marks = Object.fromEntries(under('').filter((path) => /\.(?:webp|png|jpe?g|gif|svg|avif|ico|bin)$/i.test(path)).sort().map((path) => [path, createHash('sha256').update(readFileSync(pub + path)).digest('hex').slice(0, 10)]));
      const write: Record<string, unknown> = { __BUILD__: build, __SHELL__: shell, __CORE__: core, __OPTIONAL__: onDemand, __PICTURES__: marks };
      worker.code = worker.code.replace(/__(?:BUILD|SHELL|CORE|OPTIONAL|PICTURES)__/g, (name) => JSON.stringify(write[name]));
      const sound: Record<string, Record<string, { files: string[]; bytes: number }>> = {};
      for (const [tour, langs] of Object.entries(recorded as Record<string, Record<string, Record<string, { file: string }>>>)) {
        for (const [lang, parts] of Object.entries(langs)) {
          const files = Object.values(parts).map((part) => `tour/${tour}/${lang}/${part.file}`).sort();
          ((sound[tour] ??= {})[lang] = { files, bytes: weight(files) });
        }
      }
      this.emitFile({ type: 'asset', fileName: 'offline.json', source: JSON.stringify({ pictures: pictures.map((path) => (path.startsWith('timed/') ? `${path}?${edition}` : path)), bytes: weight(pictures), sound }) });
      // A page for every place that has words, in every language, made from the page as it now is, and the sitemap.
      // The languages are the files `scripts/i18n.ts` has written from the translations.
      const locales: Record<string, Locale> = {};
      for (const file of readdirSync(tongues).filter((f) => f.endsWith('.ts')).sort()) {
        locales[file.slice(0, -3)] = await loadLocale(tongues + file);
      }
      const profiles = built.find((file) => file.type === 'chunk' && file.moduleIds.some((id) => id.endsWith('/src/data/person-bios.ts')));
      const classCss = onDemand.find(name => /^assets\/class-[^/]+\.css$/.test(name));
      if (!classCss) return this.error('missing classroom stylesheet');
      const pages = staticPages(String(page.source), locales, changed, profiles?.fileName, classCss);
      page.source = pages.root;
      for (const file of pages.files) this.emitFile({ type: 'asset', ...file });
    },
  };
}

/** Keep the commit time and its UTC offset for structured data. Empty where the files are not in a repository. */
const changed = ((): string => {
  try { return execSync('git log -1 --format=%cI', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; }
})();

// Relative base so the same build works at any GitHub Pages path.
export default defineConfig({
  base: './',
  define: { __CHANGED__: JSON.stringify(changed.slice(0, 10)), __OLD__: JSON.stringify(OLD) },
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
  plugins: [quietShaders(), publicMuseum(), apart(), firstInHall(), inlineCss(), langFiles(), keeper(), noSecondStyles()],
});
