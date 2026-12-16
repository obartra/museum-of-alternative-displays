import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { captions } from '../src/data/captions';
import { mark, spoken } from '../src/data/tours';
import { readableCues, listText } from './tour/cues';
const file = 'src/data/tour-audio.json';
const audio = JSON.parse(readFileSync(file, 'utf8'));
for (const [lang, part, expected] of [
  ['it', 'illusion-transmitter', '13-illusion-transmitter.becf5d.mp3'],
  ['nl', 'cathode-ray-tube', '03-cathode-ray-tube.633903.mp3'],
]) {
  const loc = (await import(`../src/i18n/locales/${lang}.ts`)).default;
  const text: string[] = loc.tours.women.parts[part].text;
  const rec = audio.women[lang][part];
  assert.equal(rec.file, expected);
  assert.equal(rec.mark, mark(spoken(text)));
  const prior = rec.cues;
  rec.cues = readableCues(captions(text), rec.cues, rec.rests, rec.seconds);
  assert.notDeepEqual(rec.cues, prior);
  assert.deepEqual(readableCues(captions(text), rec.cues, rec.rests, rec.seconds), rec.cues);
  console.log(lang, part, prior.map((t: number, i: number) => t !== rec.cues[i] ? [i+1,t,rec.cues[i]] : null).filter(Boolean));
}
writeFileSync(file, listText(audio));
