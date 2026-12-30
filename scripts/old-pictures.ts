/**
 * The pictures of the clocks without a time (public/timed) are made from the ordinary ones by scripts/clocks.py, which writes down in
 * src/clock/taken.json what each of those was: the start of the SHA-256 of its contents. When an ordinary picture has been taken again since,
 * the one without a time shows an object as it no longer is.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
/** The ordinary pictures that have changed since, or are gone: `stands/oled-day-wide`. */
export const changed = (): string[] => {
  const taken = JSON.parse(readFileSync(`${root}src/clock/taken.json`, 'utf8')) as Record<string, string>;
  return Object.keys(taken).filter((name) => { const file = `${root}public/${name}.webp`; return !existsSync(file) || createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 10) !== taken[name]; });
};
/** For `address` in src/clock/edition.ts: the pieces that go by their ordinary picture until scripts/clocks.py has been run again, each as `stands/oled`. For the photographs of the hall, which share a sheet, it is all or none. */
export const old = (): string => ` ${[...new Set(changed().map((name) => (name.startsWith('cutouts/') ? 'cutouts' : name.replace(/-(?:day|night)-\w+$/, ''))))].join(' ')} `;
