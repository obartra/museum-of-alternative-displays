import { MIDDLE } from '../plinths';
import { played, G, M, Swarm, pace, screen, THREE, type Built, type V3 } from '../kit';
import { crafted } from '../craft';
import { littlePanel, under, underItself } from '../lens';
import { inHand, realSize } from '../scale';
import { block, can, flatLead, fused, groundEdge, heads, lead, patch, put, roundedRect, sheetOfGlass } from './h3';
import { RoundedBoxGeometry } from '../swift';
import { SEG, SEG_LINES, bigTime, dots, now } from '../../sims/draw';
import { strokesOf } from './h2';

/** Gyricon, magnified: beads that are black on one half and white on the other, turning over in oil-filled pockets in a rubber sheet. */
export function gyricon(): Built {
  const root = G.group(), made = G.group();
  const COLS = 13, ROWS = 7, P = 0.16, N = COLS * ROWS, y = 0.78;
  const two = screen(8, 32);
  two.ctx.fillStyle = '#f4f2ea'; two.ctx.fillRect(0, 0, 8, 16); two.ctx.fillStyle = '#0e0f10'; two.ctx.fillRect(0, 16, 8, 16);
  two.tex.needsUpdate = true;
  const beads = new Swarm(new THREE.SphereGeometry(0.072, 30, 18), new THREE.MeshStandardMaterial({ map: two.tex, roughness: 0.78 }), N);
  // every bead in its own pocket of oil: a round hollow in the rubber, a little wider than the bead, seen by its rim
  const hollow = M.bulb(0xb6ad90, 0.6);
  // oil and rubber bend light almost alike: the wall of a pocket shows where it turns away, and does not glint
  hollow.specularIntensity = 0;
  const pockets = new THREE.InstancedMesh(new THREE.SphereGeometry(0.078, 30, 6, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2), hollow, N), place = new THREE.Matrix4();
  const ang = new Float32Array(N).fill(-Math.PI / 2);
  const xy = (i: number): [number, number] => [((i % COLS) - (COLS - 1) / 2) * P, y + ((ROWS - 1) / 2 - Math.floor(i / COLS)) * P];
  // The balls are stirred into the rubber and cured where they happen to lie: no two are of a size, in line, or turned quite alike.
  // For each: how far out of its place across, up and to the front, its size, and how far it is turned askew two ways
  const lies = new Float32Array(N * 6); let seed = 29;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
  for (let i = 0; i < N; i++) lies.set([rnd() * 0.01, rnd() * 0.01, rnd() * 0.03, 0.89 + rnd() * 0.15, rnd() * 0.5, rnd() * 0.5], i * 6);
  const lay = (i: number) => { const [x, yy] = xy(i), k = i * 6; beads.put(i, x + lies[k], yy + lies[k + 1], lies[k + 2], ang[i] + lies[k + 4], 0, lies[k + 5], lies[k + 3]); };
  for (let i = 0; i < N; i++) { const [x, yy] = xy(i), k = i * 6, r = lies[k + 3]; lay(i); pockets.setMatrixAt(i, place.makeScale(r, r, r).setPosition(x + lies[k], yy + lies[k + 1], lies[k + 2])); }
  beads.done();
  // The beads turn where they are, so they can be left out of any picture they are not in. They cast no shadows:
  // behind them is only the dark plate, where a shadow could not be seen.
  beads.mesh.frustumCulled = true; beads.mesh.userData.noShadow = beads.mesh.userData.airy = true;
  const W = COLS * P + 0.14, H = ROWS * P + 0.14, low = y - H / 2;
  const dark = M.dark(), steel = M.steel(1), brass = M.brass(), rubber = M.rubber(), red = M.plastic(0xb5281d, 0.5);
  // the sheet, between a clear electrode in front and a plain one of aluminium behind. Coated glass gives back little of the hall
  const clear = M.glass(0xb6ad90, 0.07, 0.5), cover = M.glass(0xb9c9c6, 0.05), plate = M.steel(0); clear.envMapIntensity = cover.envMapIntensity = 0.45; plate.color.set(0x8f9296); plate.roughness = 0.6;
  root.add(beads.mesh, pockets, G.rbox(W, H, 0.19, 0.03, clear, [0, y, 0]));
  made.add(sheetOfGlass(W + 0.04, H + 0.04, 0.014, cover, groundEdge(), [0, y, 0.104]), G.box(W + 0.08, H + 0.08, 0.03, plate, [0, y, -0.115], 0.008));
  // A continuous edge seal retains the oil, with contacts along opposite faces.
  made.add(G.bezel(W, H, W - 0.09, H - 0.09, 0.01, 0.018, rubber, [0, y, 0.09], 0.018, 0));
  for (const z of [0.098, -0.099]) made.add(G.box(0.021, H - 0.05, 0.003, brass, [W / 2 - 0.014, y, z], 0),
    G.box(0.059, 0.032, 0.004, brass, [W / 2 + 0.004, y - 0.3, z], 0));
  // two clamps hold the three layers together by their lower edge, each closed by a thumbscrew, each on a short foot
  made.add(G.rbox(W + 0.3, 0.06, 0.6, 0.02, dark, [0, 0.03, 0]));
  for (const x of [-0.8, 0.8]) {
    made.add(block(0.12, low - 0.08, 0.12, steel, [x, 0.06 + (low - 0.08) / 2, -0.01], 0.008), block(0.16, 0.03, 0.34, steel, [x, low - 0.035, -0.01], 0.006));
    made.add(block(0.16, 0.16, 0.028, steel, [x, low + 0.04, 0.13], 0.006), block(0.16, 0.16, 0.028, steel, [x, low + 0.04, -0.15], 0.006));
    // The two resilient pads take up the clearance between the clamp and the plates.
    made.add(G.box(0.13, 0.105, 0.006, rubber, [x, low + 0.055, 0.113], 0),
      G.box(0.13, 0.105, 0.007, rubber, [x, low + 0.055, -0.133], 0));
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8;
      made.add(G.box(0.004, 0.005, 0.024, dark, [x + 0.032 * Math.cos(a), low + 0.05 + 0.032 * Math.sin(a), 0.176], 0).rotateZ(a));
    }
    made.add(G.rod([x, low + 0.05, 0.14], [x, low + 0.05, 0.162], 0.012, brass, 8), G.rod([x, low + 0.05, 0.162], [x, low + 0.05, 0.19], 0.032, dark, 12));
  }
  // the two leads that set the field across the sheet, each from a terminal on the base to a clip on its electrode
  for (const [z, ze, lead0, cap] of [[0.2, 0.104, red, red], [-0.22, -0.115, rubber, dark]] as const) {
    made.add(can(0.012, 0.07, brass, [W / 2 - 0.02, 0.095, z], 8), can(0.03, 0.04, cap, [W / 2 - 0.02, 0.125, z], 12), can(0.036, 0.008, brass, [W / 2 - 0.02, 0.064, z], 12));
    made.add(block(0.05, 0.07, 0.04, brass, [W / 2 + 0.026, y - 0.3, ze], 0.006));
    made.add(lead([[W / 2 + 0.04, y - 0.31, ze], [W / 2 + 0.1, y - 0.42, ze + Math.sign(z) * 0.03], [W / 2 + 0.07, 0.3, z * 0.8], [W / 2 - 0.01, 0.15, z], [W / 2 - 0.02, 0.105, z]], 0.012, lead0, 22));
  }
  root.add(fused(made));
  let first = true, sec = -1, d = dots('00');
  const pc = pace();
  // the beads are a tenth of a millimetre across
  return under(crafted({
    root, views: { beads: { at: [0.6, 1.05, 1.0], to: [0.1, 0.8, 0], fov: 28 } }, inDark: 'vanishes', view: [20, 6],
    update: (env) => { pc.at(env.t);
      const n = now();
      if (n.s !== sec) { sec = n.s; d = dots(n.hhmmss.slice(6)); }
      let turned = false;
      for (let i = 0; i < N; i++) {
        const want = d.on((i % COLS) - 1, Math.floor(i / COLS)) ? Math.PI / 2 : -Math.PI / 2;
        if (Math.abs(want - ang[i]) < 0.001) continue;
        ang[i] = first ? want : ang[i] + (want - ang[i]) * pc.k(0.14);
        lay(i);
        turned = true;
      }
      first = false;
      if (turned) beads.mesh.instanceMatrix.needsUpdate = true;
    },
  }), { unit: 0.0001 / 0.144, times: 700, real: sheetOfBeads(), centre: [0, 0.72, 0] });
}

/** The label moulded and printed on the back of the reader. */
function readerLabel(): THREE.CanvasTexture {
  const s = screen(128, 64), c = s.ctx;
  c.fillStyle = '#1f1f20'; c.fillRect(0, 0, 128, 64);
  c.fillStyle = '#6c6d6f'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.font = '700 17px "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif'; c.fillText('ELECTRONIC READER', 64, 20);
  c.font = '9px "PT Mono", monospace'; c.fillText('5 V =  1 A', 64, 33);
  for (let i = 0; i < 3; i++) c.fillRect(14 + i * 6, 42 + i * 6, 100 - i * 12, 2);
  s.tex.needsUpdate = true;
  return s.tex;
}

/** Electrophoretic ink: a reader that looks printed, flashes when the page changes, and is unreadable in the dark. */
export function eink(): Built {
  const root = G.group(), made = G.group();
  // drawn at twice the size it is laid out in: sharp letters are what this kind of screen is known for
  const s = screen(768, 1024);
  s.ctx.setTransform(2, 0, 0, 2, 0, 0);
  const TILT = 0.2, cs = Math.cos(TILT), sn = Math.sin(TILT);
  // the case is black, and so the light grey of the pigment reads as paper white
  const shell = M.plastic(0x1b1b1c, 0.62), soft = M.plastic(0x1f1f20, 0.8), key = M.plastic(0x2b2c2e, 0.45), dark = M.dark(), black = M.black();
  // the case is two mouldings: a front in one pane with the page, on a back of soft dark plastic
  const frame = roundedRect(new THREE.Shape(), 1.5, 2.0, 0.11);
  frame.holes.push(roundedRect(new THREE.Path(), 1.27, 1.69, 0.012, 0, 0.06));
  const dev = G.group(
    G.slab(1.5, 2.0, 0.11, 0.05, soft, [0, 0, -0.01], 0.016), G.extruded(frame, 0.022, shell, [0, 0, 0.026], 0.005),
    // border and page lie in one plane, with a hair of a joint between them
    G.plane(1.266, 1.686, M.printed(s, 0.96), [0, 0.06, 0.0368]),
  );
  // in the lower edge the button that wakes it, its lamp, and the socket for the charger. On the back only the printed label
  dev.add(block(0.13, 0.008, 0.026, key, [0.3, -1.0, -0.006], 0.003), G.box(0.012, 0.004, 0.012, M.plastic(0xd9d6cb, 0.4), [0.19, -1.0, -0.006], 0), G.rbox(0.1, 0.006, 0.034, 0.0028, black, [0, -1.0, -0.006]));
  const label = patch(0.5, 0.25, new THREE.MeshStandardMaterial({ map: readerLabel(), roughness: 0.85 }), [0, -0.5, -0.0353], 0, 0, 1, 1);
  label.rotation.y = Math.PI;
  dev.add(label);
  dev.position.set(0, 1.1, 0); dev.rotation.x = -TILT;
  // a point of the reader as it stands in the room, from its own height and depth
  const at = (y: number, z: number): [number, number] => [-y * sn + z * cs, 1.1 + y * cs + z * sn];
  // the easel: a rest cut to the reader's lower edge with a low lip in front, and an arm with a rubber pad behind
  const heel = at(-1, -0.035), toe = at(-1, 0.041), lip = at(-0.953, 0.041);
  made.add(dev, G.rbox(1.0, 0.05, 0.75, 0.02, dark, [0, 0.025, -0.08]));
  made.add(G.profile([[heel[0] - 0.04, 0.05], [toe[0] + 0.045, 0.05], [lip[0] + 0.034, lip[1] + 0.004], [lip[0], lip[1]], [toe[0] + 0.002, toe[1] - 0.002], [heel[0] - 0.008, heel[1] - 0.004]], 0.9, dark, undefined, 0.006));
  const a = new THREE.Vector3(0, 0.05, -0.34), rest = at(0.3, -0.035), b = new THREE.Vector3(0, rest[1], rest[0] - 0.02);
  const arm = block(0.09, a.distanceTo(b), 0.014, dark, undefined, 0.004);
  arm.position.copy(a).lerp(b, 0.5); arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  made.add(arm, block(0.16, 0.03, 0.1, dark, [0, 0.064, -0.34], 0.006), block(0.09, 0.07, 0.014, M.rubber(), [0, rest[1] - 0.01, rest[0] - 0.008], 0.004));
  root.add(fused(made));
  // A typeset time table lets the reader show fine print and rules as well as large figures.
  const page = (c: CanvasRenderingContext2D, stamp: string, ink: string, paper: string) => {
    c.fillStyle = paper; c.fillRect(0, 0, 384, 512);
    c.save(); c.translate(0, -150); bigTime(c, 384, 512, stamp.slice(0, 5), ink, 800, 0.3); c.restore();
    c.fillStyle = ink; c.fillRect(40, 200, 304, 3);
    const [hour, minute, second] = stamp.split(':').map(Number);
    const elapsed = hour * 3600 + minute * 60 + second;
    c.font = 'italic 22px serif'; c.textAlign = 'left'; c.fillText('Seconds in the day', 40, 238);
    c.font = '18px monospace';
    for (const [i, label] of ['Elapsed', 'Remaining', 'Total'].entries()) {
      const y = 280 + 41 * i;
      c.textAlign = 'left'; c.fillText(label, 40, y);
      c.textAlign = 'right'; c.fillText(String([elapsed, 86400 - elapsed, 86400][i]), 344, y);
      c.fillRect(40, y + 10, 304, 1);
    }
    for (let i = 0; i < 24; i++) {
      c.fillRect(40 + i * 12.7, 408, 10, i < hour ? 24 : i === hour ? 24 * minute / 60 : 1);
    }
    c.font = '16px "PT Mono", monospace'; c.textAlign = 'left'; c.fillText(`page set at ${stamp}`, 40, 484);
  };
  // the other page is the beginning of a book
  const BOOK = 'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, “and what is the use of a book,” thought Alice, “without pictures or conversations?”';
  const book = (c: CanvasRenderingContext2D, ink: string, paper: string) => {
    c.fillStyle = paper; c.fillRect(0, 0, 384, 512); c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.font = '700 15px Georgia, serif'; c.fillText('CHAPTER I', 192, 62); c.font = 'italic 700 23px Georgia, serif'; c.fillText('Down the Rabbit-Hole', 192, 92); c.fillRect(162, 108, 60, 2);
    c.font = '700 20px Georgia, serif'; c.textAlign = 'left';
    let line = '', y = 142; for (const w of BOOK.split(' ')) { if (c.measureText(`${line} ${w}`).width > 304) { c.fillText(line, 40, y); y += 27; line = w; } else line = line ? `${line} ${w}` : w; } c.fillText(line, 40, y);
    c.font = '700 13px Georgia, serif'; c.textAlign = 'center'; c.fillText('1', 192, 486);
  };
  const turnPage = played('turn', 6.5);
  /** The change of a page slowed down: every capsule black, then white, and then the page to come. What was there before is still faintly there until the white has gone over it. */
  let pages = 0, turned = -1;
  const slowly = (p: number) => {
    if (p < turned) pages += 1;
    turned = p;
    const c = s.ctx, mix = (a: number, b: number) => THREE.MathUtils.smoothstep(p, a, b), one = (k: number, ink = '#1b1b1a', paper = '#d8d7cc') => { if (k % 2) book(c, ink, paper); else page(c, stamp, ink, paper); };
    c.globalAlpha = 1;
    if (p < 2.1) { one(pages); c.globalAlpha = mix(1.1, 1.5); if (c.globalAlpha) one(pages + 1, '#d8d7cc', '#1b1b1a'); }
    else if (p < 3) { one(pages + 1, '#d8d7cc', '#1b1b1a'); c.globalAlpha = mix(2.1, 2.5); c.fillStyle = '#dedbd0'; c.fillRect(0, 0, 384, 512); }
    else { c.fillStyle = '#dedbd0'; c.fillRect(0, 0, 384, 512); c.globalAlpha = mix(3, 3.5); one(pages + 1); }
    c.globalAlpha = 1;
  };
  let slot = -1, stamp = '', flashAt = -9, shown = -1;
  // a reader with a page of 7 inches is 127.6 mm wide
  return inHand(crafted({
    root, views: { turn: { at: [0.5, 1.45, 3.3], to: [0, 1.12, 0], fov: 34, play: 0.2 }, page: { at: [0.15, 1.3, 1.7], to: [0, 1.15, 0], fov: 32, play: 0.1 }, }, inDark: 'vanishes', view: [22, 8], surface: s.canvas,
    update: (env) => {
      const { t } = env, p = turnPage(env), n = now(), q = Math.floor((n.h * 3600 + n.m * 60 + n.s) / 15);
      if (q !== slot) { if (slot >= 0) flashAt = t; slot = q; stamp = `${n.hhmm}:${String(Math.floor(n.s / 15) * 15).padStart(2, '0')}`; shown = -1; }
      // the full refresh: drive every capsule black, then white, then to the new page. The page is drawn once and then
      // left alone, as the real one is: it costs nothing to keep
      if (p >= 0) { if (p < 3.7 || turned < 3.7) { slowly(p); s.tex.needsUpdate = true; } turned = p; shown = -1; return; }
      turned = -1; pages = 0;
      const dt = t - flashAt, phase = dt < 0.2 ? 0 : dt < 0.4 ? 1 : 2;
      if (phase === shown) return;
      shown = phase;
      if (phase === 0) page(s.ctx, stamp, '#d8d7cc', '#1b1b1a');
      else if (phase === 1) { s.ctx.fillStyle = '#dedbd0'; s.ctx.fillRect(0, 0, 384, 512); }
      else page(s.ctx, stamp, '#1b1b1a', '#d8d7cc');
      s.tex.needsUpdate = true;
    },
  }), 0.1276 / 1.5);
}

/** Cholesteric writing tablet: pressure flips the crystal to its reflecting state and the stroke stays, unpowered. */
export function chlcd(): Built {
  const root = G.group(), made = G.group();
  // the writing field is higher than wide, as the tablet is
  const FW = 1.0, FH = 1.44, FY = 0.045, PX = 512, PY = Math.round((PX * FH) / FW), s = screen(PX, PY);
  const TILT = 0.6, cs = Math.cos(TILT), sn = Math.sin(TILT);
  const shell = M.plastic(0x1f56a8, 0.42), front = M.plastic(0x303335, 0.42), ink = M.plastic(0x141516, 0.5), dark = M.dark(), disc = M.steel(0), ring = M.plastic(0x2f7fd8, 0.35), felt = M.rubber(), pale = M.plastic(0xd8d9d6, 0.5);
  // the outline: 146 by 227 mm, drawn in at a waist, its lower end the wider, all corners round. `d` draws it smaller by so much
  const outline = (d: number): [number, number][] => {
    const right: [number, number][] = [], R = 0.085 - d * 0.6;
    const half = (y: number) => 0.548 + 0.031 * (y < 0.1 ? ((y - 0.1) / 1) ** 2 : 0.55 * ((y - 0.1) / 0.8) ** 2) - d;
    const Y = 0.9 - d;
    for (let i = 0; i <= 5; i++) { const q = -Math.PI / 2 + (i / 5) * (Math.PI / 2); right.push([half(-Y + R) - R + Math.cos(q) * R, -Y + R + Math.sin(q) * R]); }
    for (let i = 1; i < 12; i++) { const y = -Y + R + (i / 12) * 2 * (Y - R); right.push([half(y), y]); }
    for (let i = 0; i <= 5; i++) { const q = (i / 5) * (Math.PI / 2); right.push([half(Y - R) - R + Math.cos(q) * R, Y - R + Math.sin(q) * R]); }
    return [...right, ...right.map(([x, y]): [number, number] => [-x, y]).reverse()];
  };
  const shape = (d: number) => new THREE.Shape(outline(d).map(([x, y]) => new THREE.Vector2(x, y)));
  // a slot for the stylus right through the lower edge, wider at its ends
  const slot = () => { const h = new THREE.Path(), y = -0.795; h.moveTo(-0.4, y - 0.03); h.lineTo(0.4, y - 0.03); h.absarc(0.4, y, 0.03, -Math.PI / 2, Math.PI / 2, false); h.lineTo(-0.4, y + 0.03); h.absarc(-0.4, y, 0.03, Math.PI / 2, 1.5 * Math.PI, false); return h; };
  const back = shape(0), face = shape(0.012); back.holes.push(slot()); face.holes.push(slot());
  // in one satin moulding of colour lies the dark front, and in that the writing field, a shade darker, behind a hair of a joint
  const tab = G.group(
    G.extruded(back, 0.03, shell, [0, 0, 0.007], 0.01), G.extruded(face, 0.006, front, [0, 0, 0.0215], 0.002),
    G.box(FW + 0.008, FH + 0.008, 0.001, ink, [0, FY, 0.0246], 0), G.plane(FW, FH, M.printed(s, 0.3), [0, FY, 0.0254]),
    // the key at the top: it sends the pulse that wipes the sheet
    can(0.036, 0.006, disc, [0, 0.832, 0.027], 28).rotateX(Math.PI / 2), put(new THREE.Mesh(new THREE.TorusGeometry(0.039, 0.0024, 5, 32), ring), [0, 0.832, 0.0252]),
  );
  // on the back two strips of magnet, a raised rim round them, and the small white label
  for (const y of [0.72, -0.62]) tab.add(block(0.36, 0.075, 0.008, felt, [0, y, -0.0105], 0.003));
  tab.add(G.box(0.12, 0.05, 0.001, M.paper(), [0.4, -0.68, -0.0086], 0));
  // the rest holds it by two hooks under its lower edge
  for (const x of [-0.36, 0.36]) tab.add(block(0.14, 0.024, 0.09, dark, [x, -0.914, 0.006], 0.004), block(0.14, 0.05, 0.014, dark, [x, -0.9, 0.04], 0.004));
  tab.position.set(0, 0.86, 0); tab.rotation.x = -TILT;
  // the stylus: a pen without ink, with a hard point. It is built point down, at the point
  const pen = fused(G.group(
    can(0.004, 0.03, pale, [0, 0.015, 0], 10, 0.01), G.lathe([[0.01, 0.028], [0.02, 0.07], [0.027, 0.16], [0.025, 0.3], [0.021, 0.62], [0.023, 0.74], [0.019, 0.775], [0, 0.78]], ink, 18, true),
    put(new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.005, 6, 16), ink), [0, 0.792, 0]),
  ));
  // it is moved in the tablet's own plane: a holder that leans as the tablet does
  const hand = G.group(pen);
  hand.position.copy(tab.position); hand.rotation.copy(tab.rotation);
  // at rest it lies in the slot, its point to the left
  const park = () => { pen.position.set(-0.4, -0.795, 0.014); pen.rotation.set(0, 0, -Math.PI / 2); };
  park();
  // a point of the tablet as it lies in the room, from its own height and depth
  const at = (y: number, z: number): [number, number] => [-y * sn + z * cs, 0.86 + y * cs + z * sn];
  // an easel of bent sheet steel: a foot, a rest for the lower edge, and one arm up the middle of the back
  const low = at(-0.93, -0.03), pad = at(0.28, -0.02), foot: [number, number] = [-0.42, 0.055];
  made.add(tab, G.rbox(1.0, 0.04, 1.15, 0.018, dark, [0, 0.02, 0]));
  made.add(G.profile([[low[0] - 0.02, 0.04], [low[0] + 0.1, 0.04], [low[0] + 0.1, low[1] - 0.01], [low[0] - 0.02, low[1] + 0.03]], 0.8, dark, undefined, 0.006));
  const from = new THREE.Vector3(0, foot[1], foot[0]), to = new THREE.Vector3(0, pad[1], pad[0] - 0.02), arm = block(0.12, from.distanceTo(to), 0.016, dark, undefined, 0.005);
  arm.position.copy(from).lerp(to, 0.5); arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
  made.add(arm, block(0.2, 0.03, 0.12, dark, [0, 0.052, foot[0]], 0.006), block(0.12, 0.09, 0.014, felt, [0, pad[1], pad[0] - 0.008], 0.004).rotateX(-TILT));
  root.add(fused(made), hand);
  // every stroke as a list of points in screen pixels, and the length of them all with the lifts of the pen between
  let path: [number, number][][] = [], total = 0, cycle = -1, shown = 0;
  /** A line as a hand draws it: bends are rounded off, and only a sharp turn stays a corner. */
  const byHand = (line: [number, number][]): [number, number][] => {
    for (let k = 0; k < 3; k++) line = line.flatMap((p, i): [number, number][] => {
      const a = line[i - 1], b = line[i + 1]; if (!a || !b) return [p];
      const u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]], turn = (u[0] * v[0] + u[1] * v[1]) / ((Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1])) || 1);
      return k === 0 && turn < 0.15 ? [p, p, p] : [[p[0] - u[0] / 4, p[1] - u[1] / 4], [p[0] + v[0] / 4, p[1] + v[1] / 4]];
    });
    return line;
  };
  const plan = (text: string) => {
    path = []; total = 0;
    [...text].forEach((ch, i) => {
      if (ch === ':') { path.push([[258, 290], [258, 294]], [[254, 376], [254, 380]]); return; }
      const x0 = [52, 142, 0, 292, 382][i];
      for (const st of strokesOf(Number(ch))) path.push(byHand(st.map(([x, y]) => [x0 + x * 76, 416 - y * 108])));
    });
    for (const p of path) { for (let i = 1; i < p.length; i++) total += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); total += 30; }
  };
  // a writing slate of 8.5 inches is 227 mm wide
  return inHand(crafted({
    root, views: { stroke: { at: [0.3, 1.4, 0.75], to: [-0.02, 1.0, -0.1], fov: 34, play: 0.1 }, }, inDark: 'vanishes', view: [18, 18], surface: s.canvas,
    update: ({ t }) => {
      const T = 13, u = t % T, k = Math.floor(t / T);
      if (k !== cycle || !path.length) { cycle = k; plan(now().hhmm); shown = 0; }
      // what the sheet has to show now: 1 the blink that wipes it, 2 blank, 3 being written, 4 written and left alone
      const budget = Math.max(0, (u - 0.5) / 7) * total, state = u < 0.25 ? 1 : u < 0.5 ? 2 : budget < total ? 3 : 4;
      const writing = u > 0.5 && u < 7.6;
      if (state === shown && state !== 3) { if (!writing && pen.position.y > -0.79) park(); return; }
      shown = state;
      const c = s.ctx;
      c.fillStyle = state === 1 ? '#5d7f5e' : '#2a2f2d'; c.fillRect(0, 0, PX, PY); // erase is one blink of the whole sheet
      let left = budget, tx = path[0][0][0], ty = path[0][0][1];
      c.strokeStyle = '#9be3ab'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round';
      for (let j = 0; j < path.length && left > 0; j++) {
        const p = path[j];
        c.beginPath(); c.moveTo(p[0][0], p[0][1]); tx = p[0][0]; ty = p[0][1];
        for (let i = 1; i < p.length && left > 0; i++) {
          const seg = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]), f = Math.min(1, left / Math.max(seg, 0.001));
          tx = p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f; ty = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f;
          c.lineTo(tx, ty); left -= seg;
        }
        c.stroke(); left -= 30;
      }
      s.tex.needsUpdate = true;
      if (writing) { pen.position.set((tx / PX - 0.5) * FW, FY + (0.5 - ty / PY) * FH, 0.027); pen.rotation.set(0.5, 0, -0.45); } else park();
    },
  }), 0.227 / 1.8);
}

/** The floor of the cells: white, with the faint outline of the clear electrode that lies under each one. */
function cellFloor(cols: number, rows: number): THREE.CanvasTexture {
  const s = screen(cols * 256, rows * 256), c = s.ctx;
  c.fillStyle = '#f7f6f1'; c.fillRect(0, 0, s.canvas.width, s.canvas.height);
  c.fillStyle = 'rgba(190,210,224,.2)'; c.strokeStyle = 'rgba(108,132,150,.36)'; c.lineWidth = 2;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = i * 256, y = j * 256;
    c.fillRect(x + 22, y + 22, 212, 212); c.strokeRect(x + 22, y + 22, 212, 212);
  }
  s.tex.needsUpdate = true;
  return s.tex;
}

/**
 * The oil of one cell as a skin with two shapes: a film from wall to wall, and the same oil drawn up into a drop in
 * one corner. Every copy carries a number that says how far it has gathered, and the two shapes are blended by it.
 */
function oilSkin(span: number, film: number, drop: number, tall: number) {
  // Cosine spacing concentrates the samples along the curved contact line.
  const n = 29, T = Array.from({ length: n }, (_, i) => (1 - Math.cos(Math.PI * i / (n - 1))) / 2);
  const flat = new Float32Array(n * n * 3), heap = new Float32Array(n * n * 3), index: number[] = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = T[i], v = T[j], p = j * n + i;
    // the film: level, and rounded over where it meets the walls
    const rim = Math.min(1, Math.min(u, 1 - u, v, 1 - v) / 0.04);
    flat.set([u * span, film * Math.sqrt(1 - (1 - rim) ** 2), v * span], p * 3);
    // Gather into the corner: two straight contact edges and a curved
    // outer edge. Height closes to the floor along the perimeter.
    const a = 2 * u - 1, b = 2 * v - 1;
    const x = u * Math.sqrt(1 - v * v / 2), z = v * Math.sqrt(1 - u * u / 2);
    heap.set([drop * x, tall * Math.sqrt(Math.sqrt((1 - a * a) * (1 - b * b))), drop * z], p * 3);
    if (i < n - 1 && j < n - 1) index.push(p, p + n, p + 1, p + n, p + n + 1, p + 1);
  }
  const shaped = (at: Float32Array) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(at, 3)); g.setIndex(index); g.computeVertexNormals(); return g; };
  // Integrate height over the projected triangles. Match the two volumes instead of
  // losing oil on every contraction. The sides close at y = 0 in both poses.
  const volume = (a: Float32Array) => {
    let sum = 0;
    for (let k = 0; k < index.length; k += 3) {
      const i = 3 * index[k], j = 3 * index[k + 1], l = 3 * index[k + 2];
      const twiceArea = (a[j + 2] - a[i + 2]) * (a[l] - a[i]) - (a[l + 2] - a[i + 2]) * (a[j] - a[i]);
      sum += twiceArea * (a[i + 1] + a[j + 1] + a[l + 1]) / 6;
    }
    return sum;
  };
  const target = volume(flat), gain = target / volume(heap);
  for (let i = 1; i < heap.length; i += 3) heap[i] *= gain;
  const geo = shaped(flat), gathered = shaped(heap);
  geo.setAttribute('aDrop', gathered.attributes.position); geo.setAttribute('aDropN', gathered.attributes.normal);
  // Triangle area is quadratic in the blend and mean height is linear.
  // The excess volume is therefore cubic with roots at 0 and 1. Two
  // intermediate samples determine the remaining linear factor exactly.
  const excess = (t: number) => {
    const mixed = flat.map((v, i) => v + t * (heap[i] - v));
    return (volume(mixed) / target - 1) / (t * (1 - t));
  };
  const a = excess(1 / 3), b = excess(2 / 3);
  const heightScale = (t: number) => 1 / (1 + t * (1 - t) * (a + (3 * t - 1) * (b - a)));
  geo.computeBoundingBox();
  gathered.computeBoundingBox();
  geo.boundingBox!.union(gathered.boundingBox!);
  geo.boundingSphere = geo.boundingBox!.getBoundingSphere(new THREE.Sphere());
  return { geo, heightScale };
}

/** Electrowetting, magnified: a film of dyed oil covers each cell until a voltage makes the water push it into a corner. */
export function electrowetting(): Built {
  const root = G.group(), made = G.group(), tray = G.group();
  const COLS = 4, ROWS = 3, C = 0.5, N = COLS * ROWS, TW = COLS * C, TD = ROWS * C;
  // how far the tray leans toward the visitor, where its middle is, and how high the water stands over the floor
  const TILT = 0.62, CY = 0.66, DEEP = 0.2, cs = Math.cos(TILT), sn = Math.sin(TILT), half = TD / 2 + 0.07;
  const dark = M.dark(), wall = M.plastic(0xe4e1d7, 0.6), steel = M.steel(0), rubber = M.rubber();
  // the floor: a white sheet on its carrier, coated so that water will not wet it
  const floor = G.plane(TW, TD, new THREE.MeshStandardMaterial({ map: cellFloor(COLS, ROWS), roughness: 0.45 }), [0, 0.0304, 0]);
  floor.rotation.x = -Math.PI / 2;
  tray.add(block(TW + 0.14, 0.06, TD + 0.14, M.plastic(0xf4f3ee, 0.5), [0, 0, 0], 0.008), floor);
  // low walls part the cells: no higher than the film of oil is thick, so a gathered drop stands well clear of them
  for (let i = 0; i <= COLS; i++) tray.add(G.box(0.03, 0.022, TD + 0.03, wall, [(i - COLS / 2) * C, 0.041, 0], 0));
  for (let j = 0; j <= ROWS; j++) tray.add(G.box(TW + 0.03, 0.022, 0.03, wall, [0, 0.041, (j - ROWS / 2) * C], 0));
  // the oil
  const state = new Float32Array(2 * N), gathered = new THREE.InstancedBufferAttribute(state, 2);
  const { geo: skin, heightScale } = oilSkin(C - 0.034, 0.016, 0.24, 0.105);
  skin.setAttribute('aState', gathered);
  const blend = (sh: { vertexShader: string }) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aState;\nattribute vec3 aDrop;\nattribute vec3 aDropN;')
      // dye in a heap looks darker than the same dye spread thin
      .replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\n  vColor.rgb *= 1.0 - 0.65 * aState.x;\n#endif')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = normalize(mix(objectNormal, aDropN, aState.x) / vec3(1., aState.y, 1.));')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = mix(transformed, aDrop, aState.x); transformed.y *= aState.y;');
  };
  const dyed = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.16, clearcoat: 0.5, clearcoatRoughness: 0.08, shadowSide: THREE.FrontSide });
  dyed.onBeforeCompile = blend; dyed.customProgramCacheKey = () => 'oil';
  // the shadow has to follow the oil as it gathers, so the shadow pass is given the same two shapes
  const shade = new THREE.MeshDepthMaterial();
  shade.onBeforeCompile = blend; shade.customProgramCacheKey = () => 'oil';
  dyed.addEventListener('dispose', () => shade.dispose());
  const oil = new THREE.InstancedMesh(skin, dyed, N), at = new THREE.Matrix4(), dye = new THREE.Color();
  oil.customDepthMaterial = shade;
  const hue = [[0.0, 0.42, 0.6], [0.62, 0.03, 0.36], [0.74, 0.56, 0.0], [0.05, 0.05, 0.06]];
  for (let i = 0; i < N; i++) {
    const c = i % COLS, r = Math.floor(i / COLS);
    state[2 * i + 1] = 1;
    oil.setMatrixAt(i, at.makeTranslation((c - COLS / 2) * C + 0.017, 0.031, (r - ROWS / 2) * C + 0.017));
    oil.setColorAt(i, dye.setRGB(hue[c][0], hue[c][1], hue[c][2]));
  }
  tray.add(oil);
  // sealed under water: glass all round on a black seal, and a cover plate that carries the second electrode,
  // clamped down by a steel frame on ten studs
  const glass = M.glass(0xb9c9c6, 0.08), ground = groundEdge();
  // Keep the studs outside the sealed cavity. The glass ends 0.038 past
  // the active area, leaving clearance to the inner edge of each stud at 0.039.
  const lid = sheetOfGlass(TW + 0.076, TD + 0.076, 0.024, glass, ground, [0, 0.03 + DEEP + 0.012, 0]); lid.rotation.x = -Math.PI / 2;
  tray.add(lid);
  for (const s of [-1, 1]) {
    const pane = sheetOfGlass(TD + 0.042, DEEP, 0.014, glass, ground, [s * (TW / 2 + 0.028), 0.03 + DEEP / 2, 0]); pane.rotation.y = Math.PI / 2;
    tray.add(pane, sheetOfGlass(TW + 0.07, DEEP, 0.014, glass, ground, [0, 0.03 + DEEP / 2, s * (TD / 2 + 0.028)]));
  }
  const water = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.04, DEEP - 0.004, TD + 0.04), new THREE.MeshLambertMaterial({ color: 0x8fd0de, transparent: true, opacity: 0.07, depthWrite: false }));
  water.position.y = 0.03 + DEEP / 2;
  tray.add(water);
  const seal = G.bezel(TW + 0.076, TD + 0.076, TW + 0.034, TD + 0.034, 0.004, 0.012, rubber, [0, 0.036, 0], 0.006, 0.003); seal.rotation.x = -Math.PI / 2;
  const clamp = G.bezel(TW + 0.15, TD + 0.15, TW + 0.03, TD + 0.03, 0.008, 0.014, steel, [0, 0.03 + DEEP + 0.031, 0], 0.012, 0.004); clamp.rotation.x = -Math.PI / 2;
  tray.add(seal, clamp);
  const yTop = 0.03 + DEEP + 0.038;
  const bolts: V3[] = [];
  for (const s of [-1, 1]) { for (const k of [-1, 0, 1]) bolts.push([s * (TW / 2 + 0.048), yTop, k * (TD / 2 + 0.048)]); for (const x of [-0.5, 0.5]) bolts.push([x, yTop, s * (TD / 2 + 0.048)]); }
  // Every clamp screw needs a load path down to the tray, including the six along the sides.
  for (const [x, y, z] of bolts) tray.add(G.rod([x, 0.03, z], [x, y, z], 0.009, steel, 10),
    can(0.019, 0.005, steel, [x, y + 0.002, z], 16));
  tray.add(heads(bolts.map(([x, y, z]): V3 => [x, y + 0.004, z]), 0.013, dark, [0, 1, 0]));
  tray.position.set(0, CY, 0); tray.rotation.x = TILT;
  // a point of the tray's side view, as [z, y] in the room: the console is cut to carry the tray at its lean
  const side = (z: number, y: number): [number, number] => [y * sn + z * cs, CY + y * cs - z * sn];
  const back = side(-half - 0.02, -0.032);
  made.add(tray, G.rbox(2.3, 0.05, 1.6, 0.02, dark, [0, 0.025, 0]));
  // the console: folded sheet steel with a lip along the front that the tray rests against
  made.add(G.profile([[0.74, 0.05], [0.74, 0.12], side(half + 0.05, 0.035), side(half + 0.004, 0.035), side(half + 0.004, -0.032), back, [-0.74, back[1] - 0.05], [-0.74, 0.05]], 2.2, dark, undefined, 0.012));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) made.add(can(0.055, 0.02, rubber, [sx * 1.0, -0.01, sz * 0.66], 14, 0.048));
  made.add(heads([[-1.0, 0.16, -0.74], [1.0, 0.16, -0.74], [-1.0, back[1] - 0.16, -0.74], [1.0, back[1] - 0.16, -0.74], [0, 0.16, -0.74]], 0.014, steel, [0, 0, -1]));
  // out of the back edge of the floor comes the flat lead with a track for every cell, and from the clamp the one
  // lead of the cover. Both go into the back of the console, where the voltages are made.
  made.add(flatLead([side(-half + 0.01, -0.012), side(-half - 0.03, -0.03), [-0.778, back[1] - 0.17], [-0.774, 0.88], [-0.742, 0.8]], 0.7));
  made.add(G.box(0.78, 0.036, 0.012, wall, [0, 0.8, -0.742], 0), can(0.026, 0.014, rubber, [0.92, 0.8, -0.742], 10).rotateX(Math.PI / 2));
  const tag: V3 = [TW / 2 + 0.048, CY + yTop * cs + (TD / 2 + 0.048) * sn, yTop * sn - (TD / 2 + 0.048) * cs];
  made.add(lead([tag, [tag[0] + 0.03, tag[1] + 0.03, tag[2] - 0.05], [0.98, back[1] - 0.1, -0.8], [0.93, 0.9, -0.79], [0.92, 0.8, -0.745]], 0.011, M.plastic(0xb5281d, 0.5), 18));
  root.add(fused(made));
  let first = true;
  const pc = pace();
  // the cells of the test sample are 0.2 mm wide
  return under(crafted({
    root, views: { oil: { at: [1.8, 0.95, 0.6], to: [0, 0.75, 0.1], fov: 32, play: 0.1 }, cells: { at: [0.5, 1.6, 1.2], to: [0, 0.85, 0.15], fov: 30 } }, inDark: 'vanishes', view: [22, 16],
    update: (env) => { const { t } = env; pc.at(env.t);
      for (let i = 0; i < N; i++) {
        const want = Math.sin(t * 1.3 + (i % COLS) * 1.1 + Math.floor(i / COLS) * 2.3) > 0.1 ? 1 : 0;
        const j = 2 * i;
        state[j] += (want - state[j]) * (first ? 1 : pc.k(0.25));
        state[j + 1] = heightScale(state[j]);
      }
      first = false;
      gathered.needsUpdate = true;
    },
  }), { unit: 0.0002 / C, times: 1300, real: testSlide(), centre: [0, 0.66, 0] });
}

/** Interferometric modulator, magnified: a mirror on springs behind glass. The gap picks the colour, collapsing it gives black. */
export function imod(): Built {
  const root = G.group(), made = G.group();
  const COLS = 6, ROWS = 3, C = 0.32, N = COLS * ROWS, TILT = 0.12, cs = Math.cos(TILT), sn = Math.sin(TILT);
  const AW = COLS * C, AH = ROWS * C;
  const gaps = [0.2, 0.14, 0.09];
  const rgb = [[0.72, 0.06, 0.04], [0.05, 0.56, 0.14], [0.05, 0.14, 0.72]];
  const xy = (i: number): [number, number] => [((i % COLS) - (COLS - 1) / 2) * C, ((ROWS - 1) / 2 - Math.floor(i / COLS)) * C];
  const dark = M.dark(), steel = M.steel(1), rubber = M.rubber();
  // what the eye sees from the front: structural colour, like a soap film or a beetle's back
  const colour = new Swarm(new THREE.BoxGeometry(C - 0.02, C - 0.02, 0.004), new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.5, roughness: 0.2, iridescence: 0.6, iridescenceIOR: 1.8 }), N);
  // The mirrors and their springs are one mesh, built with every mirror standing off at its full gap. Each mirror hangs
  // by four flat arms, one from each post along a side of its cell. A number for each cell says how far it is pulled
  // toward the glass: the mirror goes all the way, an arm by as much as its distance from its post.
  const pull = { value: new Float32Array(N) }, works: THREE.BufferGeometry[] = [];
  const tagged = (geo: THREE.BufferGeometry, cell: number, moves: (x: number) => number, to: THREE.Matrix4) => {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count, where = new Float32Array(n).fill(cell), far = new Float32Array(n);
    for (let v = 0; v < n; v++) far[v] = moves(g.attributes.position.getX(v));
    g.setAttribute('aCell', new THREE.BufferAttribute(where, 1)); g.setAttribute('aMove', new THREE.BufferAttribute(far, 1));
    works.push(g.applyMatrix4(to));
  };
  const half = C / 2, mirror = 0.135, lane = 0.1475, to = new THREE.Matrix4(), turn = new THREE.Matrix4();
  for (let i = 0; i < N; i++) {
    const [x, y] = xy(i), z = -0.012 - gaps[i % 3];
    colour.put(i, x, y, 0);
    tagged(new RoundedBoxGeometry(mirror * 2, mirror * 2, 0.012, 1, 0.003), i, () => 1, to.makeTranslation(x, y, z));
    for (let k = 0; k < 4; k++) {
      to.makeTranslation(x, y, z).multiply(turn.makeRotationZ((k * Math.PI) / 2));
      // an arm from its post to the middle of the side, and the tab that joins its end to the mirror
      // Both ends are clamped. Distribute the bend along the spring
      // and keep the short overlaps at the collar and tab horizontal.
      const arm = new THREE.BoxGeometry(half + 0.004, 0.011, 0.004, 8)
        .translate(-half / 2, -lane, 0);
      tagged(arm, i, px => THREE.MathUtils.smoothstep(px, -half + 0.016, -0.012), to);
      tagged(new THREE.BoxGeometry(0.014, lane - mirror + 0.012, 0.004).translate(-0.004, -(lane + mirror) / 2 + 0.002, 0), i, () => 1, to);
    }
  }
  colour.done();
  // the tiles of colour stay where they are and only change their tint
  colour.mesh.frustumCulled = true;
  const drawn = (sh: { uniforms: Record<string, unknown>; vertexShader: string }) => {
    sh.uniforms.uPull = pull;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nuniform float uPull[${N}];\nattribute float aCell;\nattribute float aMove;`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.z += aMove * uPull[int(aCell + 0.5)];');
  };
  // aluminium, bright but not a perfect mirror: a perfect one would show only the dark plate behind it
  const silver = new THREE.MeshStandardMaterial({ color: 0xe4e8ec, roughness: 0.3, metalness: 0.7 }), shade = new THREE.MeshDepthMaterial();
  silver.onBeforeCompile = drawn; silver.customProgramCacheKey = () => 'imod';
  shade.onBeforeCompile = drawn; shade.customProgramCacheKey = () => 'imod';
  silver.addEventListener('dispose', () => shade.dispose());
  const sprung = new THREE.Mesh(G.merge(works), silver);
  sprung.customDepthMaterial = shade;
  // the glass in front, the posts that set the gaps, and the plate behind
  const arr = G.group(sheetOfGlass(AW + 0.08, AH + 0.08, 0.04, M.glass(0xb9c9c6, 0.08), groundEdge(), [0, 0, 0.024]), G.box(AW + 0.12, AH + 0.12, 0.03, M.plastic(0x5b6066, 0.45), [0, 0, -0.3], 0.008));
  for (let c = 0; c <= COLS; c++) for (let r = 0; r <= ROWS; r++) arr.add(G.rod([(c - COLS / 2) * C, (r - ROWS / 2) * C, 0.004], [(c - COLS / 2) * C, (r - ROWS / 2) * C, -0.285], 0.012, dark, 10));
  // A collar on each support picks up the spring at its rest depth. The three
  // different rest gaps are easiest to compare across the top of the array.
  const brass = M.brass();
  // Adjacent rows share their collars. Include the lower ends of the
  // bottom row too, so every spring is attached at its own rest depth.
  for (let c = 0; c < COLS; c++) for (let r = 0; r <= ROWS; r++) {
    const x = xy(c)[0], yy = (ROWS / 2 - r) * C;
    for (const sign of [-1, 1]) arr.add(G.box(0.032, 0.032, 0.009, brass,
      [x + sign * half, yy, -0.012 - gaps[c % 3]], 0));
  }
  // two saddles hold glass and plate by their lower edges
  for (const x of [-0.75, 0.75]) arr.add(block(0.14, 0.03, 0.42, steel, [x, -AH / 2 - 0.078, -0.135], 0.006), block(0.14, 0.09, 0.016, steel, [x, -AH / 2 - 0.02, 0.054], 0.005), block(0.14, 0.09, 0.016, steel, [x, -AH / 2 - 0.02, -0.325], 0.005), block(0.14, 0.023, 0.05, rubber, [x, -AH / 2 - 0.0515, 0.024], 0.004));
  for (const x of [-0.75, 0.75]) {
    // Seat the rear plate and isolate the front glass from the steel jaws.
    arr.add(G.box(0.132, 0.004, 0.033, rubber, [x, -AH / 2 - 0.0615, -0.3], 0),
      G.box(0.132, 0.061, 0.003, rubber, [x, -AH / 2 - 0.01, 0.045], 0));
    for (const dx of [-0.04, 0.04]) arr.add(G.rod([x + dx, -AH / 2 - 0.012, 0.061],
      [x + dx, -AH / 2 - 0.012, 0.073], 0.013, dark, 6));
  }
  const hold = G.group(sprung, colour.mesh);
  for (const g of [arr, hold]) { g.position.set(0, 0.74, 0); g.rotation.x = -TILT; }
  // a point of the array as it stands in the room, from its own height and depth
  const at = (y: number, z: number): [number, number] => [-y * sn + z * cs, 0.74 + y * cs + z * sn];
  const seat = at(-AH / 2 - 0.093, -0.135), edge = at(-AH / 2 - 0.04, 0.0);
  made.add(arr, G.rbox(2.3, 0.05, 0.75, 0.02, dark, [0, 0.025, -0.1]));
  for (const x of [-0.75, 0.75]) made.add(block(0.1, seat[1] - 0.045, 0.2, steel, [x, 0.05 + (seat[1] - 0.05) / 2, seat[0]], 0.008));
  for (const x of [-1.0, 1.0]) for (const z of [-0.36, 0.16]) made.add(can(0.05, 0.03, rubber, [x, -0.015, z], 14, 0.044));
  // the flat lead that carries a voltage to every row and column, from the edge of the glass to a socket on the base
  made.add(flatLead([edge, [edge[0] + 0.05, edge[1] - 0.05], [0.17, 0.12], [0.16, 0.06]], 0.5, 0, 9), G.box(0.56, 0.03, 0.05, M.black(), [0, 0.065, 0.16], 0));
  root.add(fused(made), hold);
  const palette = [[1, 1, 1], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1], [1, 0, 1], [0, 0, 0]], open = new Float32Array(N).fill(1);
  let first = true;
  const pc = pace();
  // the mirrors are too small to see. What one sees of the thing is a small screen, as on a watch
  return under(crafted({
    // from above the top row: the eye goes in behind the glass and finds a mirror at a different depth behind each colour
    root, views: { gaps: { at: [1.08, 2.07, 0.59], to: [0.56, 1.12, -0.08], fov: 30 } }, inDark: 'vanishes', view: [40, 10],
    update: (env) => { const { t } = env; pc.at(env.t);
      for (let i = 0; i < N; i++) {
        const k = i % 3, pixel = Math.floor((i % COLS) / 3) + Math.floor(i / COLS) * 2;
        const want = palette[(Math.floor(t * 0.7) + pixel) % palette.length][k];
        open[i] += (want - open[i]) * (first ? 1 : pc.k(0.3));
        const v = open[i];
        pull.value[i] = gaps[k] * (1 - v);
        colour.tint(i, 0.02 + rgb[k][0] * v, 0.02 + rgb[k][1] * v, 0.02 + rgb[k][2] * v);
      }
      first = false;
      if (colour.mesh.instanceColor) colour.mesh.instanceColor.needsUpdate = true;
    },
  }), { part: { name: 'mirror', times: 5500 }, unit: 0.508, times: 1, real: littlePanel(0.036, 0.03, 'cells'), centre: [0, 0.61, -0.1] });
}

/** Electrochromic: ions soak into a printed film and darken it. Slow, cheap, and it keeps its state. */
export function electrochromic(): Built {
  const root = G.group(), made = G.group();
  // the label is drawn at twice the size it is laid out in, so that its bars keep clean edges from close to
  const s = screen(768, 512);
  s.ctx.setTransform(2, 0, 0, 2, 0, 0);
  const TILT = 0.35, cs = Math.cos(TILT), sn = Math.sin(TILT), CX = -0.38;
  const frame = M.dark(), sash = M.enamel(0xe9e6dc), black = M.black(), zinc = M.steel(0), print = M.printed(s, 0.72);
  // What is printed once and never changes: a silver track from every bar to the top edge, and the words.
  const blank = document.createElement('canvas');
  blank.width = 768; blank.height = 512;
  const printBlank = () => {
    const b = blank.getContext('2d')!;
    b.setTransform(2, 0, 0, 2, 0, 0);
    b.fillStyle = '#b9d3e0'; b.fillRect(0, 0, 384, 256);
    b.fillStyle = '#eef3f4'; b.fillRect(0, 0, 384, 9);
    b.strokeStyle = '#9c9c94'; b.lineWidth = 1.6; b.lineJoin = 'round';
    const track = (...at: number[]) => { b.beginPath(); b.moveTo(at[0], at[1]); for (let i = 2; i < at.length; i += 2) b.lineTo(at[i], at[i + 1]); b.stroke(); };
    for (const x of [70, 200]) {
      // top bar straight up, the three on the left out to the left, the bottom one round underneath, the two on the right out to the right
      track(x + 48, 40, x + 48, 0); track(x + 8, 81, x - 4, 81, x - 4, 0); track(x + 12, 119, x - 9, 119, x - 9, 0); track(x + 8, 157, x - 14, 157, x - 14, 0);
      track(x + 48, 198, x + 48, 211, x - 19, 211, x - 19, 0); track(x + 88, 81, x + 100, 81, x + 100, 0); track(x + 88, 157, x + 104.5, 157, x + 104.5, 0);
    }
    // Contact fingers go over the fold at the end of each printed trace.
    b.fillStyle = '#888f95';
    for (const x of [70, 200]) for (const dx of [-19, -14, -9, -4, 48, 100, 104.5]) b.fillRect(x + dx - 1.6, 0, 3.2, 10);
    // the printer's register marks in the corners
    for (const x of [16, 368]) for (const y of [18, 240]) { track(x - 6, y, x + 6, y); track(x, y - 6, x, y + 6); b.beginPath(); b.arc(x, y, 3.2, 0, 7); b.stroke(); }
    b.fillStyle = '#16305f'; b.font = '600 22px "Sofia Sans Variable", sans-serif'; b.textAlign = 'left'; b.fillText('minutes past the hour', 70, 236);
  };
  printBlank();
  // a printed label: plastic film on a card, a coin cell, nothing else. The film goes over the top of the card and
  // takes its tracks to the back, where a strip of driver chips and the cell are stuck to it.
  const over: [number, number][] = [[0.46, 0.0087], [0.498, 0.0087], [0.511, 0.004], [0.5135, -0.002], [0.511, -0.0085], [0.498, -0.0125], [0.12, -0.0125]];
  const film = new THREE.PlaneGeometry(1.4, 1, 1, over.length - 1);
  over.forEach(([y, z], k) => { for (const e of [0, 1]) { film.attributes.position.setXYZ(k * 2 + e, e ? -0.7 : 0.7, y, z); film.attributes.uv.setXY(k * 2 + e, e ? 0 : 1, 0.994 - k * 0.003); } });
  film.computeVertexNormals();
  const card = G.group(G.slab(1.5, 1.0, 0.04, 0.016, M.paper(0xf4f2ea)), G.plane(1.4, 0.92, print, [0, 0, 0.0087]), new THREE.Mesh(film, print));
  card.add(G.box(1.3, 0.04, 0.012, black, [0, 0.1, -0.0185], 0), G.rod([0.45, -0.1, -0.0125], [0.45, -0.1, -0.034], 0.085, zinc, 24), G.box(0.24, 0.03, 0.005, zinc, [0.45, -0.1, -0.0365], 0));
  for (const x of [0.39, 0.51]) card.add(G.box(0.014, 0.2, 0.002, zinc, [x, -0.01, -0.009], 0), G.box(0.03, 0.03, 0.03, black, [x + (x < 0.45 ? -0.075 : 0.075), -0.1, -0.022], 0));
  // One trace reaches the underside of the cell. The other goes to the strap.
  card.add(G.box(0.074, 0.014, 0.002, zinc, [0.352, -0.1, -0.009], 0),
    G.box(0.04, 0.04, 0.004, zinc, [0.51, -0.1, -0.011], 0));
  for (const sign of [-1, 1]) {
    const x = 0.45 + sign * 0.135;
    card.add(G.box(0.016, 0.03, 0.01, zinc, [x - sign * 0.008, -0.1, -0.034], 0),
      G.box(0.014, 0.014, 0.003, zinc, [x, -0.1, -0.01], 0),
      G.rod([x, -0.1, -0.032], [x, -0.1, -0.041], 0.008, zinc, 10));
  }
  // A crimped rim and a stamped polarity mark on the exposed face of the cell.
  card.add(put(new THREE.Mesh(new THREE.TorusGeometry(0.077, 0.004, 5, 24), zinc), [0.45, -0.1, -0.034]),
    G.box(0.032, 0.005, 0.001, black, [0.45, -0.056, -0.0345], 0),
    G.box(0.005, 0.032, 0.001, black, [0.45, -0.056, -0.0345], 0));
  card.position.set(CX, 0.58, 0.32); card.rotation.x = -TILT;
  // a point of the card as it stands in the room, from its own height and depth
  const at = (y: number, z: number): [number, number] => [0.32 - y * sn + z * cs, 0.58 + y * cs + z * sn];
  // its rest: a block cut to the lean of the card, with a low lip in front of its lower edge
  const heel = at(-0.5, -0.008), toe = at(-0.5, 0.012), lip = at(-0.46, 0.012), top = at(0, -0.01);
  made.add(card, G.rbox(2.3, 0.05, 1.35, 0.02, frame, [0, 0.025, 0]));
  made.add(G.profile([[heel[0] - 0.25, 0.05], [toe[0] + 0.04, 0.05], [lip[0] + 0.03, lip[1] + 0.003], [lip[0], lip[1]], [toe[0] + 0.002, toe[1] - 0.002], [heel[0] - 0.004, heel[1] - 0.003], [top[0], top[1]], [top[0] - 0.035, top[1] - 0.012]], 0.5, frame, [CX, 0, 0], 0.006));
  // and at the other end of the scale: a window that tints itself. Two panes with a spacer bar between them and the
  // film on one of them, in a painted sash with its handle. Below the glass, the two keys that darken and clear it.
  const tint = new THREE.MeshStandardMaterial({ color: 0x0f5a73, transparent: true, opacity: 0.1, roughness: 0.05, depthWrite: false, side: THREE.DoubleSide });
  const glass = M.glass(0xb9c9c6, 0.08), ground = groundEdge(), WX = 0.62, WY = 0.84, WZ = -0.35;
  root.add(G.box(0.93, 1.38, 0.004, tint, [WX, WY, WZ], 0));
  made.add(sheetOfGlass(0.95, 1.4, 0.012, glass, ground, [WX, WY, WZ + 0.02]), sheetOfGlass(0.95, 1.4, 0.012, glass, ground, [WX, WY, WZ - 0.02]));
  for (const k of [-1, 1]) made.add(G.box(0.93, 0.014, 0.026, zinc, [WX, WY + k * 0.683, WZ], 0), G.box(0.014, 1.38, 0.026, zinc, [WX + k * 0.458, WY, WZ], 0));
  made.add(G.bezel(1.13, 1.58, 0.93, 1.38, 0.01, 0.09, sash, [WX, WY, WZ], 0.02, 0.012), G.box(1.25, 0.05, 0.2, sash, [WX, 0.035, WZ + 0.02]));
  made.add(block(0.036, 0.14, 0.012, zinc, [WX + 0.515, WY, WZ + 0.051], 0.004), G.rod([WX + 0.515, WY, WZ + 0.05], [WX + 0.515, WY, WZ + 0.08], 0.012, zinc, 10), block(0.026, 0.2, 0.018, zinc, [WX + 0.515, WY - 0.085, WZ + 0.08], 0.006));
  made.add(G.box(0.16, 0.05, 0.008, black, [WX, 0.1, WZ + 0.049], 0), G.rod([WX - 0.04, 0.1, WZ + 0.05], [WX - 0.04, 0.1, WZ + 0.058], 0.016, zinc, 12), G.rod([WX + 0.04, 0.1, WZ + 0.05], [WX + 0.04, 0.1, WZ + 0.058], 0.016, zinc, 12));
  root.add(fused(made));
  const level = new Float32Array(14).fill(-1), BARS = 'abcdefg';
  let minute = -1, settled = false;
  // the words are printed again once their typeface has arrived
  void document.fonts?.ready.then(() => { printBlank(); settled = false; });
  const pc = pace();
  // the label is as wide as one with two figures that its maker sells: 46 mm
  return underItself(crafted({
    root, views: { label: { at: [-0.1, 1.15, 1.75], to: [-0.38, 0.62, 0.32], fov: 30 } }, inDark: 'vanishes', view: [20, 12], surface: s.canvas,
    update: (env) => { const { t } = env; pc.at(env.t);
      tint.opacity = 0.42 + 0.36 * Math.sin(t * 0.5);
      const n = now();
      // nothing is drawn while no bar is changing: the label keeps its picture, as the real one does
      if (settled && n.m === minute) return;
      minute = n.m; settled = true;
      const c = s.ctx;
      c.drawImage(blank, 0, 0, 384, 256);
      for (let k = 0; k < 2; k++) {
        const digit = k ? n.m % 10 : Math.floor(n.m / 10);
        for (let j = 0; j < 7; j++) {
          const i = k * 7 + j, want = SEG[digit].includes(BARS[j]) ? 1 : 0;
          // the film takes seconds to colour and to bleach, not milliseconds
          level[i] = level[i] < 0 || Math.abs(want - level[i]) < 0.004 ? want : level[i] + (want - level[i]) * pc.k(0.012);
          if (level[i] !== want) settled = false;
          c.globalAlpha = 0.07 + 0.93 * level[i];
          segment(c, 70 + k * 130, 34, 96, 170, BARS[j]);
        }
      }
      c.globalAlpha = 1;
      s.tex.needsUpdate = true;
    },
  }), { unit: 0.046 / 1.5, times: 15, centre: [0.05, 0.8, 0] });
}

function segment(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, seg: string): void {
  const t = 0.15 * w, [x0, y0, x1, y1] = SEG_LINES[seg];
  c.strokeStyle = '#16305f'; c.lineCap = 'round'; c.lineWidth = t;
  c.beginPath(); c.moveTo(x + t / 2 + x0 * (w - t), y + t / 2 + (1 - y0 / 2) * (h - t)); c.lineTo(x + t / 2 + x1 * (w - t), y + t / 2 + (1 - y1 / 2) * (h - t)); c.stroke();
}

/** A painted wall sample and a light writer. The canvas is a reflective
 * pigment texture, never an emissive screen. Time constants are illustrative. */
export function photochromicPaint(): Built {
  const root = G.group(), Y = 0.91, W = 2.12, H = 1.16;
  const s = screen(512, 280), c = s.ctx;
  // Pre-bake a deterministic matte roller-stippled plaster/paint substrate + matching bump map
  // so every blank and hold frame is bit-for-bit identical while catching gallery light like real painted drywall.
  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = 512; baseCanvas.height = 280;
  const bc = baseCanvas.getContext('2d')!;
  bc.fillStyle = '#efe8db';
  bc.fillRect(0, 0, 512, 280);
  const bumpC = screen(256, 140), bmc = bumpC.ctx;
  bmc.fillStyle = '#808080'; bmc.fillRect(0, 0, 256, 140);
  // Subtle seeded roller-stipple micro-grain (deterministic LCG)
  let rng = 1337;
  const rand = () => ((rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 4200; i++) {
    const gx = rand() * 512, gy = rand() * 280, gr = 0.7 + rand() * 1.9;
    const hi = rand() > 0.5;
    bc.fillStyle = hi ? 'rgba(255,252,245,0.17)' : 'rgba(182,171,152,0.14)';
    bc.fillRect(gx, gy, gr, gr);
    bmc.fillStyle = hi ? 'rgba(210,210,210,0.35)' : 'rgba(65,65,65,0.35)';
    bmc.fillRect(gx * 0.5, gy * 0.5, gr * 0.65, gr * 0.65);
  }
  bumpC.tex.colorSpace = THREE.NoColorSpace; bumpC.tex.format = THREE.RedFormat; // only one of its colours is read
  bumpC.tex.needsUpdate = true;
  // Narrow uncoated gypsum/primer swatch strip along the bottom edge showing the photochromic topcoat boundary.
  bc.fillStyle = '#dfd8ca';
  bc.fillRect(0, 260, 512, 20);
  bc.fillStyle = 'rgba(120,112,100,0.24)';
  bc.fillRect(0, 259, 512, 1.5);

  // Reuse a single feathered pigment stamp so fading stays continuous.
  const makeDotStamp = (c0: string, c1: string, c2: string, c3: string) => {
    const cv = document.createElement('canvas');
    cv.width = 48; cv.height = 48;
    const dc = cv.getContext('2d')!;
    const dg = dc.createRadialGradient(24, 24, 3, 24, 24, 22);
    dg.addColorStop(0, c0); dg.addColorStop(0.56, c1); dg.addColorStop(0.84, c2); dg.addColorStop(1, c3);
    dc.fillStyle = dg; dc.fillRect(0, 0, 48, 48);
    return cv;
  };
  const dotStampFresh = makeDotStamp('rgba(66,36,120,1)', 'rgba(80,48,136,0.92)', 'rgba(102,70,152,0.38)', 'rgba(116,88,162,0)');

  const paint = new THREE.MeshStandardMaterial({
    map: s.tex, bumpMap: bumpC.tex, bumpScale: 0.0045, roughness: 0.93, metalness: 0,
  });
  const darkMat = M.dark(), steelMat = M.steel(), brassMat = M.brass();
  const plasterMat = M.plastic(0xc9c2b6, 0.88), gypsumCore = M.plastic(0xb5aea2, 0.94);
  // One continuous base carries the wall specimen and the writer's swivel support.
  const base = G.rbox(W + 0.18, 0.075, 1.16, 0.02, darkMat, [0, 0.0375, 0.20]);
  base.name = 'Photochromic instrument base'; root.add(base);
  root.add(G.box(W + 0.06, 0.006, 1.04, M.plastic(0x3a3f46, 0.72), [0, 0.077, 0.20], 0.002));

  // Frameless architectural drywall specimen (layered paper-gypsum-paper edge) with rear easel buttresses.
  const stand = G.group();
  stand.add(
    G.box(W, H, 0.022, plasterMat, [0, Y, -0.052], 0.003),
    G.box(W - 0.004, H - 0.004, 0.068, gypsumCore, [0, Y, -0.096], 0.002),
    G.box(W, H, 0.022, plasterMat, [0, Y, -0.140], 0.003),
  );
  for (const x of [-0.81, 0.81]) {
    stand.add(
      G.box(0.085, 0.30, 0.14, steelMat, [x, 0.19, -0.11], 0.008),
      G.box(0.14, 0.026, 0.24, darkMat, [x, 0.088, -0.14], 0.005),
      G.cyl(0.012, 0.022, brassMat, [x, 0.098, -0.05], 12),
      // Rear diagonal easel brace
      G.rod([x, 0.10, -0.25], [x, Y - 0.05, -0.155], 0.016, steelMat, 12),
    );
  }
  root.add(fused(stand));
  root.add(G.box(W - 0.032, H - 0.032, 0.008, paint, [0, Y, -0.036], 0));

  // Projected 405 nm near-UV writing front directly on the matte wall surface (soft NormalBlending violet, never clipping white).
  const uvC = screen(64, 128);
  const ug = uvC.ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  ug.addColorStop(0, 'rgba(132,64,255,0.62)');
  ug.addColorStop(0.5, 'rgba(128,68,242,0.28)');
  ug.addColorStop(1, 'rgba(138,84,246,0)');
  uvC.ctx.save(); uvC.ctx.scale(1, 2); uvC.ctx.fillStyle = ug; uvC.ctx.fillRect(0, 0, 64, 64); uvC.ctx.restore();
  uvC.tex.needsUpdate = true;
  const uvBarMat = new THREE.MeshBasicMaterial({
    map: uvC.tex, transparent: true, opacity: 0.90, depthWrite: false,
  });
  const uvBar = G.plane(0.16, H * 0.62, uvBarMat, [0, Y + 0.03, -0.029]);
  uvBar.visible = false; uvBar.userData.noShadow = true;
  root.add(uvBar);

  // Co-located UV projector and depth sensor on an angled swivel mount (UbiChromics-inspired).
  const writer = G.group(); writer.name = 'Photochromic writer';
  const bodyMat = M.plastic(0x363f4a, 0.48), opticGlass = M.plastic(0x1a2645, 0.10);
  const wStatic = G.group();
  wStatic.add(
    G.rbox(0.39, 0.165, 0.28, 0.024, bodyMat),
    // Brushed-steel top instrument plate for clean silhouette separation against the dark plinth
    G.rbox(0.35, 0.010, 0.24, 0.004, steelMat, [0, 0.084, 0]),
    // Recessed front optical faceplate
    G.rbox(0.35, 0.125, 0.016, 0.008, darkMat, [0, 0, 0.136]),
    // Side aluminum heatsink cooling fins
    ...[-0.08, -0.04, 0, 0.04, 0.08].flatMap(z => [
      G.box(0.014, 0.11, 0.012, steelMat, [-0.198, 0, z], 0.002),
      G.box(0.014, 0.11, 0.012, steelMat, [0.198, 0, z], 0.002),
    ]),
    // Knurled focus ring around the lens barrel
    G.cyl(0.043, 0.014, darkMat, [0, 0, 0.148], 20),
    // Stereo IR depth-sensor module bezel
    G.rbox(0.125, 0.056, 0.032, 0.008, darkMat, [0.116, 0, 0.146]),
  );
  // Rotate the focus ring onto the z-axis before fusing
  (wStatic.children[wStatic.children.length - 2] as THREE.Mesh).rotation.x = Math.PI / 2;
  const sensorGlass = M.plastic(0x284366, 0.14);
  for (const x of [0.08, 0.116, 0.152]) wStatic.add(G.sph(0.012, sensorGlass, [x, 0, 0.165], 10));
  writer.add(fused(wStatic));

  const lens = G.cyl(0.038, 0.036, steelMat, [0, 0, 0.145], 24);
  lens.rotation.x = Math.PI / 2;
  lens.name = 'Writing aperture';
  const optic = G.sph(0.029, opticGlass, [0, 0, 0.163], 16);
  optic.scale.z = 0.30;
  // Recessed violet UV emitter glow inside the projector lens (illuminates ONLY while actively writing).
  const lensGlow = G.sph(0.024, M.glow(0x9a66ff, 2.2), [0, 0, 0.166], 14);
  lensGlow.scale.z = 0.22;
  lensGlow.visible = false;
  // Short, soft-fading near-aperture violet scatter right in front of the projector lens while writing.
  const coneC = screen(16, 64);
  const cg = coneC.ctx.createLinearGradient(0, 0, 0, 64);
  cg.addColorStop(0, 'rgba(124,62,240,0)');
  cg.addColorStop(0.55, 'rgba(124,62,240,0.12)');
  cg.addColorStop(1, 'rgba(136,78,248,0.34)');
  coneC.ctx.fillStyle = cg; coneC.ctx.fillRect(0, 0, 16, 64); coneC.tex.needsUpdate = true;
  const nozzleCone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.026, 0.16, 16, 1, true),
    new THREE.MeshBasicMaterial({ map: coneC.tex, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }),
  );
  nozzleCone.rotation.x = Math.PI / 2;
  nozzleCone.position.set(0, 0, 0.245);
  nozzleCone.visible = false; nozzleCone.userData.noShadow = true;
  writer.add(lens, optic, lensGlow, nozzleCone);
  const indicator = G.sph(0.013, M.glow(0xa477ff, 2.2), [-0.148, 0.052, 0.146], 12); writer.add(indicator);
  indicator.name = "Write indicator";
  writer.position.set(-0.77, 0.25, 0.52);
  writer.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, Y, -0.036).sub(writer.position).normalize());
  root.add(writer);

  // Softly feathered volumetric UV projection fan connecting the projector lens directly to the active writing column.
  const beamC = screen(64, 64);
  const bm = beamC.ctx;
  const imgData = bm.createImageData(64, 64);
  for (let py = 0; py < 64; py++) {
    const v = Math.abs((py + 0.5) / 32 - 1);
    const vFade = Math.pow(Math.max(0, 1 - v), 1.6);
    for (let px = 0; px < 64; px++) {
      const u = px / 63;
      const uFade = 0.30 * (1 - u) + 0.18 * u;
      const a = Math.round(255 * vFade * uFade);
      const idx = (py * 64 + px) * 4;
      imgData.data[idx] = 126; imgData.data[idx + 1] = 62; imgData.data[idx + 2] = 240; imgData.data[idx + 3] = a;
    }
  }
  bm.putImageData(imgData, 0, 0); beamC.tex.needsUpdate = true;
  const uvBeamGeo = new THREE.BufferGeometry();
  uvBeamGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
  uvBeamGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0.5, 1, 0, 1, 1]), 2));
  const uvBeam = new THREE.Mesh(
    uvBeamGeo,
    new THREE.MeshBasicMaterial({ map: beamC.tex, transparent: true, opacity: 0.58, depthWrite: false, side: THREE.DoubleSide }),
  );
  uvBeam.visible = false; uvBeam.frustumCulled = false; uvBeam.userData.noShadow = true;
  root.add(uvBeam);
  const lensWorld = new THREE.Vector3(0, 0, 0.17).applyQuaternion(writer.quaternion).add(writer.position);

  // Swivel support foot, vertical column, gimbal ball and locking thumbscrew + braided power lead.
  const pivot = new THREE.Vector3(0, -0.105, 0).applyQuaternion(writer.quaternion).add(writer.position);
  const foot = G.rbox(0.18, 0.04, 0.16, 0.01, steelMat, [pivot.x, 0.095, pivot.z]);
  foot.name = 'Photochromic swivel foot';
  const mountGrp = G.group();
  mountGrp.add(
    G.rod([pivot.x, 0.115, pivot.z], [pivot.x, pivot.y, pivot.z], 0.027, darkMat, 16),
    G.sph(0.033, steelMat, [pivot.x, pivot.y, pivot.z], 20),
  );
  const lock = G.cyl(0.020, 0.045, darkMat, [pivot.x + 0.035, pivot.y - 0.012, pivot.z], 16);
  lock.rotation.z = Math.PI / 2;
  mountGrp.add(lock);
  // Power/data lead from rear of projector down to a grommet on the base.
  const rearPort = new THREE.Vector3(0, -0.02, -0.14).applyQuaternion(writer.quaternion).add(writer.position);
  mountGrp.add(
    lead([[rearPort.x, rearPort.y, rearPort.z], [rearPort.x - 0.06, 0.13, rearPort.z + 0.04], [rearPort.x - 0.14, 0.082, rearPort.z + 0.06]], 0.0085, M.rubber()),
    G.cyl(0.018, 0.014, darkMat, [rearPort.x - 0.14, 0.082, rearPort.z + 0.06], 12),
  );
  root.add(foot, fused(mountGrp));

  let priorView: string | undefined, start = 0, lastTime = -1;
  let frame = -1, d = dots(now().hhmm), cycle = -1, held = false, blank = false;
  // its size is a likely one: the width of the board
  return realSize(crafted({
    root, inDark: 'vanishes', view: [12, 12], surface: s.canvas,
    views: {
      paint: { at: [0.94, 1.25, 2.72], to: [0.02, 0.76, 0.08], fov: 45 },
      study: { at: [2.27, 1.23, 1.62], to: [0.05, 0.81, 0.10], fov: 43 },
    },
    update: ({ t, view }) => {
      // A seek starts a fresh timeline, independent of the preceding camera.
      if (t < lastTime) { start = 0; priorView = undefined; frame = -1; cycle = -1; }
      lastTime = t;
      if (view !== priorView) {
        // Show the moving writer on entry, but keep reduced-motion stills readable.
        if (view === 'study' && typeof matchMedia !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches) start = t - 1.1;
        priorView = view;
      }
      t = Math.max(0, t - start);
      // Recompute at 20 Hz, not once per animation frame.
      const k = Math.floor(t * 20); if (k === frame) return; frame = k;
      const phase = t % 14, n = Math.floor(t / 14); if (n !== cycle) { d = dots(now().hhmm); cycle = n; held = blank = false; }
      const p = Math.min(420 / d.w, 154 / d.h);
      const sweep = Math.min(1, phase / 2.2);
      const writing = sweep < 1;
      indicator.visible = writing;
      lensGlow.visible = writing;
      nozzleCone.visible = writing;
      uvBar.visible = writing;
      uvBeam.visible = writing;
      if (writing) {
        const spanW = (W - 0.032) * d.w * p / s.canvas.width;
        const wx = (sweep - 0.5) * spanW;
        uvBar.position.x = wx;
        const bp = uvBeamGeo.attributes.position as THREE.BufferAttribute;
        bp.setXYZ(0, lensWorld.x, lensWorld.y, lensWorld.z);
        bp.setXYZ(1, wx, Y + 0.30, -0.029);
        bp.setXYZ(2, wx, Y - 0.24, -0.029);
        bp.needsUpdate = true;
      }
      // Skip identical canvas uploads while the pigment is stable or fully erased.
      const hold = phase >= 2.2 && phase <= 7, clear = phase >= 13.4;
      if ((hold && held) || (clear && blank)) return;
      held = hold; blank = clear;
      const ox = (512 - d.w * p) / 2, oy = (264 - d.h * p) / 2;
      c.drawImage(baseCanvas, 0, 0);
      const exposure = 2.2 / d.w;
      for (let y = 0; y < d.h; y++) for (let x = 0; x < d.w; x++) {
        if (!d.on(x, y)) continue;
        const write = (x + 0.5) / d.w; if (write > sweep) continue;
        // Each column starts fading after its own exposure, shifting from deep indigo to cooler dusty lilac.
        const age = Math.max(0, phase - write * 2.2 - 7), strength = Math.max(0, 1 - age / 4.2);
        if (strength <= 0.002) continue;
        // Fixed local variation keeps the pigment still as it develops and fades.
        const grain = ((x * 37 + y * 17 + x * y * 11) % 23) / 22;
        const stampSize = p * (1.10 + 0.04 * grain);
        const sx = ox + (x + 0.5) * p - stampSize / 2, sy = oy + (y + 0.5) * p - stampSize / 2;
        const developed = Math.min(1, (phase - write * 2.2) / (exposure * 0.48));
        c.globalAlpha = strength * developed * (0.92 + 0.04 * grain);
        c.drawImage(dotStampFresh, sx, sy, stampSize, stampSize);
      }
      c.globalAlpha = 1;
      s.tex.needsUpdate = true;
    },
  }), 0.85 / 2.12, MIDDLE, true);
}

/** A piece of the sheet with the beads in it, at its real size: a grey card on a little easel. */
function sheetOfBeads(): THREE.Object3D {
  const card = G.box(0.09, 0.06, 0.0006, M.plastic(0xc9c8c0, 0.7), [0, 0.034, 0], 0), dark = G.merge([[-0.024, 0.012], [-0.012, 0.012], [0.012, 0.012], [0.026, 0.012]].map(([x, w]) => new THREE.BoxGeometry(w * 0.6, 0.026, 0.0002).translate(x, 0.034, 0.0004)));
  const lean = G.group(card, new THREE.Mesh(dark, M.plastic(0x1b1c1e, 0.7))); lean.rotation.x = -0.22;
  return G.group(lean, G.box(0.1, 0.006, 0.03, M.wood(0x4b2f1b), [0, 0.003, 0.004], 0));
}
/** The test sample at its real size: a slide of glass, on it the small dark field of the cells, and two clips. */
function testSlide(): THREE.Object3D {
  return G.group(G.box(0.076, 0.001, 0.026, M.glass(0xbfd0cc, 0.35), [0, 0.0045, 0], 0), G.box(0.012, 0.0008, 0.012, M.plastic(0x173a5c, 0.3), [0, 0.0055, 0], 0),
    G.box(0.09, 0.004, 0.034, M.black(), [0, 0.002, 0], 0), ...[-1, 1].map((s) => G.box(0.006, 0.002, 0.02, M.brass(), [s * 0.03, 0.006, 0], 0)));
}
