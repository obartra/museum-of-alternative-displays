/** Shared mastering for the recorded guides, whatever the source of the voice. */
import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';

interface Delivery {
  /** Speak a part in one piece and cut it where its paragraphs meet. Without this, each paragraph is spoken by itself. */
  whole?: boolean;
  /** How fast the voice is asked to speak: 1 is its own pace. Left out for a model that will not be told. */
  speed?: number;
  /** The most words a minute for any part. A faster one is stretched to this, by a tenth at most. */
  pace: number;
  /** Seconds of silence: before the first word, after the paragraph that says what to look at, between the other paragraphs, after the last word. */
  lead: number; afterLook: number; between: number; tail: number;
  /** How loud every part is, in LUFS, and the level no peak passes, in dBFS. */
  loudness: number; peak: number;
}
export const config = JSON.parse(readFileSync(new URL('../../tour/voices.json', import.meta.url), 'utf8')) as { model: string; format: string; voices: Record<string, string>; waiting?: Record<string, string>; leaveOut?: string[]; delivery: Delivery };
export const D = config.delivery;
const served = /^mp3_(\d+)_(\d+)$/.exec(config.format);
if (!served) { console.error(`tour/voices.json: the format ${config.format} is not one this script writes. It writes mp3, named like mp3_44100_64.`); process.exit(1); }
/** Run ffmpeg or ffprobe, asynchronously. What ffmpeg reports is on the error stream. */
export const tool = (name: 'ffmpeg' | 'ffprobe', argv: string[]): Promise<string> => new Promise((done, fail) => {
  execFile(name, name === 'ffmpeg' ? ['-hide_banner', '-nostdin', '-y', ...argv] : argv, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }, (err, stdout, stderr) => {
    if (err) fail(new Error(`${name} failed: ${(stderr || err.message).trim().split('\n').slice(-3).join(' | ')}`)); else done(name === 'ffmpeg' ? stderr : stdout);
  });
});
export const seconds = async (file: string) => Number((await tool('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file])).trim());
/** How loud a recording is as a whole, in LUFS, and its highest peak, in dBFS. */
async function level(file: string): Promise<{ loud: number; peak: number }> {
  const said = await tool('ffmpeg', ['-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-']);
  const last = (re: RegExp) => { const all = [...said.matchAll(re)]; return all.length ? Number(all[all.length - 1][1]) : NaN; };
  return { loud: last(/\bI:\s+(-?[\d.]+) LUFS/g), peak: last(/\bPeak:\s+(-?[\d.]+) dBFS/g) };
}
const words = (text: string) => text.trim().split(/\s+/).length;
/** The silence that follows paragraph `i` of a part that has `of` paragraphs. */
const gap = (i: number, of: number, stop: boolean) => (i === of - 1 ? D.tail : i === 0 && stop ? D.afterLook : D.between);
/** Both ends cut back to the voice, leaving a breath of the stillness that was there. */
const TRIM = 'silenceremove=start_periods=1:start_duration=0:start_threshold=-50dB:start_silence=0.03';

/**
 * Put the paragraphs of one part together: each cut back to the voice, slowed if it ran, brought to the loudness
 * asked for, and set between the silences. Returns what was made, for the report.
 */
export async function assemble(raw: string[], texts: string[], stop: boolean, out: string, work: string, truePeak = false): Promise<{ long: number; spoken: number; pace: number; tempo: number; loud: number; peak: number; spans: [number, number][] }> {
  const cut: string[] = [], clean: string[] = [], gains: number[] = [];
  const count = texts.reduce((n, t) => n + words(t), 0);
  let before = 0, speech = 0;
  const lengths: number[] = [];
  for (const [i, file] of raw.entries()) {
    cut.push(`${work}/cut-${i}.wav`);
    await tool('ffmpeg', ['-i', file, '-af', `aformat=channel_layouts=mono,aresample=${served![1]},${TRIM},areverse,${TRIM},areverse,highpass=f=70`, cut[i]]);
    before += await seconds(cut[i]);
  }
  // a part spoken faster than the pace asked for is stretched to it, all of it alike, and its pitch stays where it was
  const spokenAt = (count / before) * 60, tempo = Math.max(0.9, Math.min(1, D.pace / spokenAt));
  for (const [i, file] of cut.entries()) {
    const done = `${work}/clean-${i}.wav`;
    if (tempo < 0.985) await tool('ffmpeg', ['-i', file, '-af', `atempo=${tempo.toFixed(4)}`, done]); else writeFileSync(done, readFileSync(file));
    const heard = (await level(done)).loud;
    if (!Number.isFinite(heard) || heard < -60) throw new Error(`paragraph ${i + 1} came back silent`);
    clean.push(done); gains.push(D.loudness - heard);
    lengths.push(await seconds(done));
    speech += lengths[i];
  }
  const build = async (more: number, peak = D.peak) => {
    const limit = (10 ** (peak / 20)).toFixed(4);
    const chains = clean.map((_, i) => `[${i}:a]volume=${(gains[i] + more).toFixed(2)}dB${i === 0 ? `,adelay=${Math.round(D.lead * 1000)}:all=1` : ''},apad=pad_dur=${gap(i, clean.length, stop)}[p${i}]`).join(';');
    await tool('ffmpeg', [...clean.flatMap((f) => ['-i', f]), '-filter_complex', `${chains};${clean.map((_, i) => `[p${i}]`).join('')}concat=n=${clean.length}:v=0:a=1,alimiter=limit=${limit}:level=false:attack=5:release=80[out]`,
      '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', `${served![2]}k`, '-ar', served![1], '-ac', '1', '-id3v2_version', '0', '-write_xing', '1', out]);
    return level(out);
  };
  // holding the peaks down takes a little loudness away: what is missing is put back, once
  let got = await build(0);
  const gain = Math.abs(got.loud - D.loudness) > 0.4 ? Math.max(-3, Math.min(3, D.loudness - got.loud)) : 0;
  if (gain) got = await build(gain);
  // Encoding can lift the true peak past the sample limiter. Leave room for that in a fresh encode from PCM.
  if (truePeak && got.peak > D.peak) got = await build(gain, D.peak - (got.peak - D.peak) - 0.6);
  // where each paragraph is spoken in what was made: the captions are timed from this
  const spans: [number, number][] = [];
  let at = D.lead;
  lengths.forEach((long, i) => { spans.push([at, at + long]); at += long + gap(i, lengths.length, stop); });
  return { long: await seconds(out), spoken: spokenAt, pace: (count / speech) * 60, tempo: tempo < 0.985 ? tempo : 1, loud: got.loud, peak: got.peak, spans };
}
