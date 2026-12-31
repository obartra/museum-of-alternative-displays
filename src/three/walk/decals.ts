import { people } from '../../data/people';
import { portraits } from '../../data/portraits';
import { THREE } from '../kit';
import { Again } from '../line';
import { FLOOR, HALF, PITCH, places, rooms } from './plan';

/** One portrait on the wall: whose piece it belongs to, and the rectangle it fills, in metres along and up the wall. */
export interface Hung { piece: string; x: number; y: number; w: number; h: number }

export interface DecalOptions {
  /** A phone: the sheet of portraits is drawn at half the size. */
  lite: boolean;
  /** The name of each piece, in the language in use. */
  names: Record<string, string>;
  /** The face for running text, as the page names it. */
  text: string;
}

/**
 * The portraits, put straight on the blind wall as ink on plaster. Each person with a portrait hangs by the
 * piece they worked on, in the stretch of wall between its block and the next: far enough along it that the
 * model on the block does not stand in front of them for someone looking at the piece. The people of a piece by
 * that wall hang to one side of its block and the people of the piece across the aisle to the other. They read
 * from left to right in the order the piece credits them. Under each is the name, and under that the piece.
 *
 * Only the ink of each drawing is put on the wall: the sheet below holds how much ink there is at every point,
 * and the wall shows through where there is none. The ink is lit as the wall is, so it darkens with it at night.
 * Nothing hangs for a person without a portrait, nor a portrait that may only be shown at the size of a label.
 */
export function buildDecals(o: DecalOptions): { mesh?: THREE.Mesh; hung: Hung[]; hanging: (near?: number) => boolean; hang: () => Promise<void>; put: (renderer: THREE.WebGLRenderer, x: number) => void; /** Send for the drawings round this place along the hall. Without one, for all the others too. */ send: (at?: number) => void } {
  // a portrait is four wide to five tall, and its two lines of text take a third of its width more. Up to four hang
  // in the two metres of wall that a piece has, so three are a little smaller than one or two, and four smaller
  // again. Four with a stretch of wall to themselves spread over all of it that their own model leaves in view.
  // All stand on one line.
  const GAP = 0.1, FOOT = FLOOR + 1.32, TALL = 1.25 + 0.33, COLS = 8, CLEAR = 1.85, BESIDE = 1.05;
  // Three pieces are looked through, and whoever hung behind them read as a part of their picture. That wall stays empty, for so far to either side of
  // the block as it shows through the pane from in front and from where one steps up to. Those for whom no wall is left there hang one stretch further along
  const PANES: Record<string, [number, number]> = { 'transparent-display': [1.8, 2.35], 'switchable-glass': [3.2, 1.75], 'holography': [2.1, 1.25] }, ALONG: Record<string, number> = { 'liquid-crystal': 1, 'switchable-glass': 1, 'shadow-play': 1 };
  const panes = places.filter((p) => PANES[p.id]).map((p) => [p.x - PANES[p.id][0], p.x + PANES[p.id][1]]);
  /** How far from the middle of the block of this wall that stands here. */
  const beside = (x: number): number => { const p = places.find((q) => q.side > 0 && Math.abs(q.x - x) < 0.1); return p ? Math.min(BESIDE, p.plinth.w / 2 + 0.35) : 0; };
  const list: { name: string; piece: string; x: number; w: number; up?: number }[] = [];
  // the groups, by the stretch of wall each hangs in: a stretch is known by its middle, half way from one block to the next
  const groups = new Map<number, { piece: string; who: string[]; side: number }[]>();
  for (const p of places) {
    const who = [...new Set((people[p.id]?.people ?? []).flatMap((e) => e.who))].filter((n) => portraits[n] && !portraits[n].small).slice(0, 4);
    if (!who.length) continue;
    const mid = Math.round((p.x + (p.side > 0 ? -PITCH / 2 : PITCH / 2) + (ALONG[p.id] ?? 0) * PITCH) * 100) / 100;
    groups.set(mid, [...(groups.get(mid) ?? []), { piece: p.id, who, side: p.side }]);
  }
  for (const [mid, here] of groups) for (const g of here) {
    const n = g.who.length, room = here.length === 1 && n > 3 ? PITCH - CLEAR - GAP : 2.1;
    const w = Math.min(0.72, (room - (n - 1) * GAP) / n), span = n * w + (n - 1) * GAP;
    // which way its stretch lies from the piece's own block, and where along the hall that block stands
    const dir = g.side > 0 ? -1 : 1, own = mid - (dir * PITCH) / 2;
    // a group starts where the widest model no longer stands in front of it for someone looking at its piece. Two in
    // one stretch change sides at its middle, so that each is in plain view from its own piece
    const from = here.length === 1 ? CLEAR : PITCH / 2 + GAP / 2, top = dir > 0 ? own + from + span : own - from;
    // facing this wall, the hall runs from right to left: the first name hangs furthest along it, and so on the left
    // where the way into a room and its plate are, nobody hangs. Those who would are moved up on the wall that is left of the stretch, all of them together
    const near = ([a, b]: number[]) => a < mid + PITCH / 2 && b > mid - PITCH / 2, looked = panes.some(near), holes = [...rooms.map((c) => [c.x - c.gate / 2 - 0.22, c.x + c.gate / 2 + 1.34]), ...panes].filter(near);
    if (holes.length) {
      // and nobody hangs behind what stands on a block of this wall
      const west = holes.find(([a]) => a <= mid - PITCH / 2 + 0.01), east = holes.find(([, b]) => b >= mid + PITCH / 2 - 0.01), lo = west ? west[1] : mid - PITCH / 2 + (looked ? beside(mid - PITCH / 2) : BESIDE), hi = east ? east[0] : mid + PITCH / 2 - (looked ? beside(mid + PITCH / 2) : BESIDE);
      // in one line if they fit, or else in two: a line for each piece, or half of them all in each
      const order = [...here].sort((a, b) => b.side - a.side), one = order.flatMap((q) => q.who.map((name) => ({ name, piece: q.piece }))), half = Math.ceil(one.length / 2);
      const fits = (lines: (typeof one)[]) => { const most = Math.max(...lines.map((l) => l.length + (l.length - 1) * 0.18)); return Math.min(lines.length > 1 ? 0.5 : 0.72, (hi - lo - 0.1) / most); };
      const even = [one.slice(0, half), one.slice(half)], each = order.map((q) => one.filter((d) => d.piece === q.piece)), two = each.length === 2 && fits(each) > fits(even) - 0.02 ? each : even;
      const lines = one.length > 1 && fits([one]) < 0.42 && fits(two) > fits([one]) ? two : [one], size = fits(lines);
      if (g === here[0]) lines.forEach((l, k) => l.forEach((d, i) => list.push({ ...d, w: size, up: lines.length > 1 ? (1 - k) * size * (TALL + 0.1) - 0.2 : 0, x: (lo + hi) / 2 + ((l.length - 1) / 2 - i) * size * 1.18 })));
      continue;
    }
    g.who.forEach((name, i) => list.push({ name, piece: g.piece, w, x: top - w / 2 - i * (w + GAP) }));
  }
  if (!list.length) return { hung: [], hanging: () => false, hang: async () => undefined, put: () => undefined, send: () => undefined };
  // one sheet for all of them: each cell is a portrait with two lines of text under it. Two channels are enough: a surface
  // reads how much of it is there from the second
  const CW = o.lite ? 128 : 256, PH = CW * 1.25, CH = Math.round(CW * TALL), ROWS = Math.ceil(list.length / COLS), W = COLS * CW, H = ROWS * CH;
  const all = new Uint8Array(W * H * 2), tex = new THREE.DataTexture(all, W, H, THREE.RGFormat);
  tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 8; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.needsUpdate = true;
  const desk = document.createElement('canvas'); desk.width = CW; desk.height = PH;
  const c = desk.getContext('2d', { willReadFrequently: true })!;
  const fit = (text: string, font: (px: number) => string, px: number, least: number) => { do { c.font = font(px); px -= 1; } while (px > least && c.measureText(text).width > CW - 8); };
  /**
   * What is drawn and not yet on the sheet. Each piece of it is handed to the graphics card by itself, a few to a picture:
   * the whole sheet is tens of megabytes, and handing all of it over for each portrait that arrives holds up the page.
   */
  const waiting: { at: THREE.Vector2; along: number; make: () => THREE.DataTexture }[] = [];
  /** Where along the hall the visitor was last seen, and whether the wall near them has been up once. */
  let from = 0, open = false;
  /** Take what is on the desk, as ink, to its place on the sheet. A picture handed over as plain numbers starts at the bottom. */
  const lift = (x: number, y: number, h: number, ink: (v: number) => number): THREE.DataTexture => {
    const from = c.getImageData(0, 0, CW, h).data, part = new Uint8ClampedArray(CW * h * 2);
    for (let r = 0; r < h; r++) for (let n = 0, a = (h - 1 - r) * CW * 4, b = r * CW * 2; n < CW; n++, a += 4, b += 2) part[b] = part[b + 1] = ink(from[a]);
    // kept here as well, for a graphics card that has lost its own copy
    for (let r = 0; r < h; r++) all.set(part.subarray(r * CW * 2, (r + 1) * CW * 2), ((H - y - h + r) * W + x) * 2);
    return new THREE.DataTexture(part, CW, h, THREE.RGFormat);
  };
  const add = (along: number, x: number, y: number, h: number, draw: () => void, ink: (v: number) => number) => {
    waiting.push({ along, at: new THREE.Vector2(x, H - y - h), make: () => { c.fillStyle = '#000'; c.fillRect(0, 0, CW, PH); draw(); return lift(x, y, h, ink); } });
  };
  /** The drawings that have not been sent for, and how many are on their way. */
  let wanted: { along: number; ask: () => void }[] = [], under = 0;
  /** Those that did not come. */
  let missing: typeof wanted = [];
  const again = new Again();
  /** Where along the hall the visitor is or is going, and whether those further off may come as well. */
  let place = 0, rest = false;
  /** A few at a time, and always the nearest to where the visitor is by then: someone who jumps to the far end does not wait for the hundred between. */
  const send = () => {
    while (under < 8) {
      let next = -1, best = rest ? Infinity : 16;
      wanted.forEach((w, i) => { const d = Math.abs(w.along - place); if (d < best) { best = d; next = i; } });
      if (next < 0) return;
      under++; wanted.splice(next, 1)[0].ask();
    }
  };
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], hung: Hung[] = [];
  list.forEach((d, i) => {
    const cx = (i % COLS) * CW, cy = Math.floor(i / COLS) * CH, k = CW / 256;
    add(d.x, cx, cy + PH, CH - PH, () => {
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
      fit(d.name, (px) => `700 ${px}px ${o.text}`, 31 * k, 13 * k); c.fillText(d.name, CW / 2, 28 * k);
      c.fillStyle = '#b4b4b4';
      fit(o.names[d.piece] ?? d.piece, (px) => `500 ${px}px ${o.text}`, 22 * k, 11 * k); c.fillText(o.names[d.piece] ?? d.piece, CW / 2, 60 * k);
    }, (v) => v);
    const img = new Image();
    // the drawing's paper counts as no ink at all and its darkest line as full ink
    let sent = false, slow = 0;
    /** It is no longer on its way: another can go. Also when no answer comes for a long time, or a few that hang would hold up all the others. */
    const over = () => { clearTimeout(slow); if (sent) { sent = false; under--; send(); } };
    img.onload = () => { over(); add(d.x, cx, cy, PH, () => c.drawImage(img, 0, 0, CW, PH), (v) => 255 - Math.max(0, Math.min(255, ((v - 16) * 255) / 216))); };
    const ask = () => { sent = true; slow = window.setTimeout(over, 10_000); img.src = `./people/${o.lite ? 'small/' : ''}${portraits[d.name].file}`; };
    // the line may be back in a while
    const one = { along: d.x, ask };
    img.onerror = () => { missing.push(one); again.failed(); over(); };
    wanted.push(one);
    // the wall faces the hall, so left and right are turned about for whoever stands in front of it
    const x0 = d.x + d.w / 2, x1 = d.x - d.w / 2, y0 = FOOT + (d.up ?? 0), y1 = y0 + d.w * TALL, z = HALF - 0.012, n = pos.length / 3;
    pos.push(x0, y0, z, x1, y0, z, x1, y1, z, x0, y1, z);
    const u0 = cx / W, u1 = (cx + CW) / W, v1 = 1 - cy / H, v0 = 1 - (cy + CH) / H;
    uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    hung.push({ piece: d.piece, x: d.x - d.w / 2, y: y0, w: d.w, h: d.w * TALL });
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x14171a, alphaMap: tex, transparent: true, roughness: 0.9, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
  mesh.frustumCulled = false;
  // before all else that can be seen through: the photographs of the pieces stand in front of the wall
  mesh.renderOrder = -1;
  /** Whether the graphics card has the sheet. Until then what comes is only put on it, which costs the card nothing. */
  let handed = false; tex.onUpdate = () => { handed = true; tex.onUpdate = null; };
  /** Before a picture for someone at `x` is drawn: hang what has come. Not while it is drawn, since the graphics card then has to answer first. */
  const put = (renderer: THREE.WebGLRenderer, x: number) => {
    if (!open) from = x;
    if (missing.length && again.now) { wanted.push(...missing); missing = []; }
    send();
    if (!waiting.length) return;
    again.came();
    // what hangs nearest the visitor first, for a few milliseconds and no longer. Longer while the still picture is in front of the hall
    from = x;
    waiting.sort((a, b) => Math.abs(a.along - from) - Math.abs(b.along - from));
    const until = performance.now() + (open ? 4 : 12);
    do {
      const part = waiting.shift()!;
      // the smaller copies of the sheet are worked out once, after the last of them
      const made = part.make();
      tex.mipmapsAutoUpdate = !waiting.length || performance.now() >= until;
      if (handed) renderer.copyTextureToTexture(made, tex, null, part.at);
    } while (!tex.mipmapsAutoUpdate);
  };
  const hanging = (near = Infinity) => { const some = waiting.some((w) => Math.abs(w.along - from) < near); if (!some) open = true; return some; };
  /** The wall round the visitor, as good as done before the hall is drawn at all. It is worked on a few milliseconds at a time, while other things are waited for. */
  const hang = async () => {
    const near = (x: { along: number }) => Math.abs(x.along - place) < 16;
    for (const until = performance.now() + 2500; !handed && performance.now() < until && (under || waiting.some(near)); ) {
      const t = performance.now();
      while (!handed && performance.now() - t < 5) { const n = waiting.findIndex(near); if (n < 0) break; waiting.splice(n, 1)[0].make(); }
      await new Promise((r) => setTimeout(r, 8));
    }
  };
  return { mesh, hung, hanging, hang, put, send: (at) => { if (at === undefined) rest = true; else place = at; send(); } };
}

/** The portrait that a ray from `o` along `d` lands on, if it reaches the blind wall inside one. */
export function decalAt(hung: Hung[], o: THREE.Vector3, d: THREE.Vector3): Hung | undefined {
  if (d.z <= 1e-4) return undefined;
  const t = (HALF - o.z) / d.z, x = o.x + d.x * t, y = o.y + d.y * t;
  return t > 0 ? hung.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) : undefined;
}
