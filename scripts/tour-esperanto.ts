/** Record both Esperanto guides locally. See docs/handbook.md for the voice and its licence. */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { captions, sentences } from '../src/data/captions';
import { mark, spoken, tours } from '../src/data/tours';
import type { Locale } from '../src/i18n/types';
import { cuesOf, listText } from './tour/cues';
import { assemble, config, D } from './tour/delivery';
import { pronounce } from './tour/eo-words';

const root = fileURLToPath(new URL('..', import.meta.url));
const eo = (await import(root + 'src/i18n/locales/eo.ts')).default as Locale;
const listFile = root + 'src/data/tour-audio.json';
type Recording = { file: string; mark: string; voice: string; model: string; recipe: string; seconds: number; cues: number[]; rests: number[] };
const list: Record<string, Record<string, Record<string, Recording>>> = JSON.parse(readFileSync(listFile, 'utf8'));
const voice = 'if_sara', model = 'Kokoro-82M-v1.0';
// Ordinary checks allow the guide to fall silent after a translation edit.
const currentOnly = process.argv.includes('--check-current');
const check = currentOnly || process.argv.includes('--check');
type Span = [number, number];
const fingerprint = (path: string) => createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 8);

function timingFault(entry: Recording, text: string[]): string | undefined {
  const { file, cues, rests, seconds } = entry;
  const caps = captions(text);
  if (!Array.isArray(rests) || !Array.isArray(cues) || rests.length !== text.length || cues.length !== caps.length)
    return 'Missing timings: ' + file;
  if (!Number.isFinite(seconds) || Math.abs(seconds - rests[rests.length - 1] - D.tail) > 0.15)
    return 'Wrong duration: ' + file;
  for (const [i, { p }] of caps.entries()) {
    if (!Number.isFinite(cues[i]) || !Number.isFinite(rests[p]) || cues[i] <= (cues[i - 1] ?? -1) ||
        cues[i] < (rests[p - 1] ?? 0) || cues[i] >= rests[p] || rests[p] >= seconds)
      return `Invalid timing for caption ${i} of ${file}`;
  }
}

async function record(work: string) {
  let made = 0, kept = 0;
  for (const tour of tours) {
    const guide = eo.tours?.[tour.id];
    if (!guide && currentOnly) continue;
    if (!guide) throw Error('Missing Esperanto guide: ' + tour.id);
    const files = (list[tour.id] ??= {}).eo ??= {};
    for (const id of Object.keys(files)) {
      if (!tour.parts.some(part => part.id === id)) throw Error(`Obsolete Esperanto recording: ${tour.id}/${id}`);
    }
    const dir = `${root}public/tour/${tour.id}/eo`;
    for (const [n, { id }] of tour.parts.entries()) {
      const { text } = guide.parts[id];
      const m = mark(spoken(text)), was = files[id];
      if (currentOnly && was?.mark !== m) continue;
      const original = text.map(sentences);
      const lines = original.map(group => group.map(pronounce));
      const recipe = mark(JSON.stringify([1, config.format, D, lines]));
      const current = was?.mark === m && was.voice === voice && was.model === model && was.recipe === recipe;
      const fault = !current ? `Missing or stale Esperanto recording for ${tour.id}/${id}`
        : !existsSync(dir + '/' + was.file) ? 'Missing recording: ' + was.file
        : !was.file.endsWith('.' + fingerprint(dir + '/' + was.file) + '.mp3') ? 'Changed recording: ' + was.file
        : timingFault(was, text);
      if (!fault) { kept++; continue; }
      if (check) throw Error(fault + '. Run npm run tour:eo.');
      const path = process.env.EO_MODEL;
      if (!path) throw Error('Set EO_MODEL to the directory containing the Kokoro files. See docs/handbook.md.');
      const args = [root + 'scripts/tour/speak-eo.py', path, work];
      if (process.env.EO_TAKES) args.push(process.env.EO_TAKES);
      writeFileSync(work + '/lines.json', JSON.stringify(lines));
      const frames: Span[][] = JSON.parse(execFileSync('python3', args, { encoding: 'utf8' }));
      const raw = lines.map((_, i) => `${work}/paragraph-${i}.wav`), out = work + '/guide.mp3';
      const got = await assemble(raw, lines.map(group => group.join(' ')), id !== 'start' && id !== 'end', out, work, true);
      // Mastering can stretch the voice. Map measured sentence boundaries into the finished paragraphs.
      const spans = frames.flatMap((group, i) => {
        const [start, end] = got.spans[i];
        const scale = (end - start) / group[group.length - 1][1];
        return group.map(([a, b]): Span => [start + a * scale, start + b * scale]);
      });
      const { cues } = await cuesOf(out, original.flat(), got.long, spans);
      const rests = got.spans.map(([, end]) => Math.round(end * 100) / 100);
      const hash = fingerprint(out);
      const file = `${String(n).padStart(2, '0')}-${id}.${hash}.mp3`;
      const entry = { file, mark: m, voice, model, recipe, seconds: Math.round(got.long * 10) / 10, cues, rests };
      const problem = timingFault(entry, text);
      if (problem) throw Error(problem);
      mkdirSync(dir, { recursive: true });
      copyFileSync(out, dir + '/' + file);
      files[id] = entry;
      writeFileSync(listFile, listText(list));
      if (was && was.file !== file) rmSync(dir + '/' + was.file, { force: true });
      console.log(tour.id, file, entry.seconds, 's', got.loud, 'LUFS', got.peak, 'dBTP', Math.round(got.pace), 'wpm');
      made++;
    }
  }
  console.log(`Esperanto: ${made} recorded, ${kept} current.`);
}

const work = mkdtempSync(tmpdir() + '/guide-eo-');
try { await record(work); } finally { rmSync(work, { force: true, recursive: true }); }
