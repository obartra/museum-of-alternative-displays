import { named as keyed } from './near';
import { tourStops, type Stand, type Tour } from './data/tours';
import { trailById } from './data/trails';
import { esc } from './html';
import { said, t } from './i18n';
import { clipOf, hush, keepVoice, ready, speak, voice, wantsVoice } from './tour';

/**
 * The guided tour in the hall: where the tour is, and the words the guide says there, under the picture. The keys of
 * the tour are the keys at the foot of the screen (walk.ts): out of the tour, the guide's voice, and the next stop.
 *
 * The visitor moves the tour on. Asking for a stop carries them to it, and the guide begins when they are there:
 * she does not tell them what to look at while they are still on the way. The guide is never cut off by walking:
 * a visitor who strolls to another stop while she speaks hears her out, and she takes up that stop when she has
 * finished. Her words always stand on the page, so that the tour is whole for whoever does not hear her: with her
 * voice paused, or where a language has no recording. Paused, she stays quiet at the next stops as well, until the
 * visitor asks to hear her.
 */
export interface GuideHooks {
  /**
   * Carry the visitor to a stop, to the place the tour stands them at. Says when they will be there: `soon`, at
   * the end of a short walk, `later`, once the hall has opened, or `never`, where there is no hall to stand in.
   */
  goTo(piece: string, stand?: Stand): 'soon' | 'later' | 'never';
  /** The visitor is being carried somewhere at this moment. */
  moving(): boolean;
  /** The tour is at another part, or there is no tour any more. */
  onPart(): void;
  /** A key of the band was pressed: the walk starts if it had not. */
  onKey(): void;
  /** The guide has begun or stopped, or can no longer be heard: the keys may have to say something else. */
  onState(): void;
}
export interface Guide {
  /** The tour being taken, if one is, and the part it is at. */
  readonly tour: Tour | undefined;
  readonly part: string;
  /** Whether there is a recording to hear, whether she is speaking or about to, and whether this is the last part. */
  readonly heard: boolean;
  readonly speaking: boolean;
  readonly last: boolean;
  /** The key of her voice: pause her, or hear her. */
  toggle(): void;
  /**
   * Take up a tour at one of its parts, or put the tour down. `say` has the guide speak, which the first time only
   * a click may let her do. At a stop she waits until the visitor stands there.
   */
  take(tour: Tour | undefined, part?: string, say?: boolean): void;
  /** The visitor is in front of another piece, or of none. */
  arrive(piece?: string): void;
  /** One stop on or back, from a key of the keyboard. Says whether a tour took the step. */
  step(by: 1 | -1): boolean;
  /** The button that starts the walk was pressed in a tour: the guide speaks the part the tour is at, once the visitor stands at its stop. */
  begin(): void;
  /** No hall will open: whatever the guide was waiting to say, she says. */
  stranded(): void;
  close(): void;
}

/** How long the guide waits for a visitor on the way to a stop before she begins anyway, in milliseconds. */
const WAIT = { soon: 4500, later: 20000 };
/** The breath between arriving and her first word. */
const BREATH = 400;

export function openGuide(root: HTMLElement, hooks: GuideHooks): Guide {
  const a = voice();
  let tour: Tour | undefined, at = 'start', here = '', closed = false;
  /** The stop a key has just sent the visitor to. Until they are there, the pieces they pass are not arrivals. */
  let aiming = '', aimed = 0;
  /** The part whose words wait for the visitor to reach its stop, and the clocks that end the wait. */
  let waiting = '', held = 0, breath = 0;
  let sound = wantsVoice();
  const fetched = new Set<string>();

  const told = () => said.tour(tour!)!;
  const index = () => tour!.parts.findIndex((p) => p.id === at);
  // a recording that would not load (offline and not kept, or missing) counts as none: the stop is read, not heard
  const failed = new Set<string>();
  const clip = () => { const url = tour ? clipOf(tour, at) : ''; return url && !failed.has(url) ? url : ''; };
  /** The player holds the recording of the part the tour is at. */
  const mine = () => { const url = clip(); return !!url && a.src === url; };
  const onError = () => {
    const url = tour ? clipOf(tour, at) : '';
    if (!url || a.src !== url || failed.has(url)) return;
    failed.add(url); drop(); waiting = '';
    hooks.onState();
  };
  /** The guide is in the middle of this part: about to speak, speaking, or stopped part of the way through it. */
  const busy = () => sound && (!!waiting || (mine() && !a.ended && (!a.paused || a.currentTime > 0)));
  /** The stop at which a part is told: its own, and for the closing words the last one. */
  const stopOf = (part: string) => { const stops = tourStops(tour!); return stops.find((x) => x.id === part) ?? (part === 'end' ? stops[stops.length - 1] : undefined); };
  /** Stop waiting for the visitor: nothing is about to be said. */
  const drop = () => { waiting = ''; window.clearTimeout(held); window.clearTimeout(breath); };

  /** Show the part the tour is at. */
  const show = () => {
    root.hidden = !tour;
    if (!tour) { root.innerHTML = ''; return; }
    const stops = tourStops(tour), part = told().parts[at], n = stops.findIndex((s) => s.id === at) + 1;
    root.style.setProperty('--trail', trailById(tour.id)?.colour ?? '#1f9d55');
    root.innerHTML = `<p class="guide__no">${esc(n ? t('tour.stop', { n, total: stops.length }) : `${t('tour.label')}: ${told().title}`)}</p><h2 class="guide__title" aria-live="polite">${esc(part.title)}</h2>${part.text.map((p) => `<p>${esc(keyed(at, p))}</p>`).join('')}`;
    // the player is given the recording of this part, so that it begins at once
    const url = clip();
    if (sound && url && !mine() && a.paused) a.src = url;
    sync();
  };
  /** While she waits for the visitor to arrive she counts as speaking: the key that would stop her shows. */
  const speaking = () => !!waiting || (mine() && !a.paused && !a.ended);
  let was = '';
  const sync = () => {
    if (closed) return;
    const now = tour ? `${at} ${!!clip()} ${speaking()}` : '';
    if (now !== was) { was = now; hooks.onState(); }
  };

  const say = () => {
    drop();
    if (!tour || !sound || !clip()) return;
    const part = told().parts[at];
    void speak(tour, at).then(() => sync());
    sync();
    try {
      if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: part.title, album: told().title, artist: t('site.name') });
    } catch { /* the lock screen goes without */ }
  };

  /**
   * Have the guide ready for the part the tour is at, and hold her until the visitor stands at its stop. Where
   * this runs inside a click, it is what lets her begin by herself when the walk there is over. She does not wait
   * for ever: a visitor who turns off on the way hears her all the same.
   */
  const cue = (when: 'soon' | 'later') => {
    drop();
    ready(tour!, at);
    waiting = at;
    held = window.setTimeout(say, WAIT[when]);
    sync();
  };
  /** The visitor is at the stop: once they have come to a stand, and after a breath, she speaks. */
  const release = () => {
    const part = waiting;
    if (!part) return;
    window.clearTimeout(breath);
    const stood = () => {
      if (waiting !== part || closed) return;
      if (hooks.moving()) breath = window.setTimeout(stood, 100);
      else breath = window.setTimeout(() => { if (waiting === part && !closed) say(); }, BREATH);
    };
    stood();
  };
  /**
   * Have the guide say the part the tour is at: now, or once the visitor has been carried to its stop. A visitor
   * who is in front of the stop already has only to be stood in the tour's place.
   */
  const tell = (when: 'now' | 'soon' | 'later' | 'never') => {
    if (!sound || !clip()) { drop(); hush(); return; }
    if (when === 'now' || when === 'never') return say();
    cue(when);
    if (here && here === stopOf(at)?.id) release();
  };

  /** Go to a part because the visitor asked for it: the tour moves there, they are carried to its stop, and the guide begins when they arrive. */
  const go = (id: string) => {
    if (!tour || !tour.parts.some((p) => p.id === id)) return;
    drop();
    at = id;
    const stops = tourStops(tour), last = stops[stops.length - 1];
    // the closing words are said at the last stop, and leave alone a visitor who is looking round it
    const stop = stops.find((s) => s.id === id) ?? (id === 'end' && here !== last?.id ? last : undefined);
    let when: 'now' | 'soon' | 'later' | 'never' = 'now';
    if (stop) {
      aiming = stop.id; window.clearTimeout(aimed); aimed = window.setTimeout(() => { aiming = ''; }, WAIT.soon + 200);
      when = hooks.goTo(stop.id, stop.stand);
    }
    show();
    tell(when);
    hooks.onPart();
  };
  /** One part back. As on any player: well into a part, the key goes back to its beginning, and from its beginning to the part before. */
  const back = () => {
    if (!tour) return;
    const i = index();
    if (sound && !waiting && mine() && !a.ended && a.currentTime > 3) { a.currentTime = 0; say(); }
    else if (i > 0) go(tour.parts[i - 1].id);
  };

  /** The visitor has walked up to another stop: the tour goes with them, unless the guide is in the middle of a part. */
  const keepUp = () => {
    if (!tour || !here || here === at || aiming || busy()) return;
    const stops = tourStops(tour);
    if (!stops.some((s) => s.id === here) || (at === 'end' && here === stops[stops.length - 1].id)) return;
    at = here;
    show(); tell('soon');
    hooks.onPart();
  };

  const onEnded = () => { sync(); keepUp(); };
  /** Once she is speaking, the recording of the next part is fetched, so that it starts without a wait. */
  const onPlaying = () => {
    sync();
    if (!tour || !mine() || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const next = tour.parts[index() + 1], url = next ? clipOf(tour, next.id) : '';
    if (url && !fetched.has(url)) { fetched.add(url); void fetch(url).catch(() => undefined); }
  };

  for (const name of ['play', 'pause', 'timeupdate', 'loadedmetadata', 'durationchange', 'error', 'emptied'] as const) a.addEventListener(name, sync);
  a.addEventListener('ended', onEnded);
  a.addEventListener('error', onError);
  a.addEventListener('playing', onPlaying);
  try {
    navigator.mediaSession?.setActionHandler('previoustrack', () => { guide.step(-1); });
    navigator.mediaSession?.setActionHandler('nexttrack', () => { guide.step(1); });
  } catch { /* a headset's keys go without */ }

  const guide: Guide = {
    get tour() { return tour; },
    get part() { return at; },
    get heard() { return !!clip(); },
    get speaking() { return speaking(); },
    get last() { return !!tour && index() >= tour.parts.length - 1; },
    toggle() {
      if (!tour) return;
      if (speaking()) { sound = false; keepVoice(false); drop(); hush(); } else { sound = true; keepVoice(true); say(); }
      sync();
    },
    take(next, part = 'start', speakNow = false) {
      if (closed) return;
      if (!next || !said.tour(next)) {
        if (tour) hush();
        tour = undefined; aiming = ''; window.clearTimeout(aimed); drop();
        show(); sync();
        return;
      }
      drop();
      tour = next; at = next.parts.some((p) => p.id === part) ? part : 'start';
      const stops = tourStops(next), last = stops[stops.length - 1];
      const stop = stops.find((s) => s.id === at) ?? (at === 'end' ? last : undefined);
      // at a stop, the visitor is stood where the tour stands them
      let when: 'now' | 'soon' | 'later' | 'never' = 'now';
      if (stop && (stop.stand || here !== stop.id)) when = hooks.goTo(stop.id, stop.stand);
      show();
      if (speakNow) tell(when);
      hooks.onPart();
    },
    arrive(piece) {
      here = piece ?? '';
      if (aiming) { if (here !== aiming) return; aiming = ''; window.clearTimeout(aimed); }
      if (waiting) { if (tour && here === stopOf(waiting)?.id) release(); return; }
      keepUp();
    },
    step(by) {
      if (!tour) return false;
      hooks.onKey();
      if (by < 0) back(); else { const to = tour.parts[index() + 1]; if (to) go(to.id); }
      return true;
    },
    begin() {
      if (!tour || closed) return;
      const stop = stopOf(at);
      tell(stop && here !== stop.id ? hooks.goTo(stop.id, stop.stand) : 'now');
    },
    stranded() { if (waiting) say(); },
    close() {
      closed = true;
      drop(); hush();
      window.clearTimeout(aimed);
      for (const name of ['play', 'pause', 'timeupdate', 'loadedmetadata', 'durationchange', 'error', 'emptied'] as const) a.removeEventListener(name, sync);
      a.removeEventListener('error', onError);
      a.removeEventListener('ended', onEnded);
      a.removeEventListener('playing', onPlaying);
      try {
        navigator.mediaSession?.setActionHandler('previoustrack', null);
        navigator.mediaSession?.setActionHandler('nexttrack', null);
      } catch { /* nothing was set */ }
    },
  };
  show();
  return guide;
}
