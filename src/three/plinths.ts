/**
 * What each object stands on. A museum gives a small thing small furniture: a block two metres wide suits a television or a
 * board, and makes a crumb of what fits in a hand. So there are a few sizes, all in the same concrete, and each is as high as
 * its object asks for, to be looked at by somebody whose eyes are 1.60 m above the floor.
 *
 * In metres. `w` is how wide the block is, and how deep where `d` does not say otherwise, and `h` how high. `aim` is how far above its top a visitor in front of it
 * looks, `seen` the width that fills their view, and `card` how large the picture is that stands for the object from afar, against
 * that of the largest block. `fills`, for small things, is how high the thing and the name under it are together: whoever
 * comes to stand before it looks at that and at nothing else.
 */
export interface Plinth { w: number; d?: number; h: number; aim: number; seen: number; card: number; fills?: number }

/** For sets, boards and models, and the height that all models are built for. */
const LARGE: Plinth = { w: 2.2, h: 1.17, aim: 0.62, seen: 2.2, card: 1 };
/** For the magnifying lens with what lies under it. Lower, so that one looks a little down on both. */
const LENS: Plinth = { w: 1.7, h: 0.86, aim: 0.46, seen: 1.8, card: 0.78 };
/** For a table with things on it, or a set as wide as a sideboard. */
const BENCH: Plinth = { w: 1.7, h: 0.95, aim: 0.35, seen: 1.66, card: 0.82 };
/** For what one could carry in both arms. */
const MIDDLE: Plinth = { w: 1.1, h: 1.05, aim: 0.07, seen: 1.1, card: 0.52 };
/** For instruments and sets that stand on a table. */
const TABLE: Plinth = { w: 0.8, h: 1.08, aim: -0.04, seen: 0.76, card: 0.4, fills: 1.05 };
/** For what one could hold in a hand. */
const SMALL: Plinth = { w: 0.44, h: 1.27, aim: -0.045, seen: 0.34, card: 0.27, fills: 0.61 };
/** For a head, or what is as large as one: lower, so that it is where a head is. */
const BUST: Plinth = { w: 0.5, h: 1.14, aim: 0.03, seen: 0.42, card: 0.3, fills: 0.84 };
/** For what stands on the floor by itself, a table or a pane as high as a door: just enough to keep feet off it. */
const low = (w: number, aim: number, seen: number, card: number, d?: number): Plinth => ({ w, d, h: 0.12, aim, seen, card });

const ON: Record<string, Plinth> = {
  'kinetic-mirror': low(2.2, 0.93, 2.3, 1.16), 'shape-display': low(1.3, 0.74, 1.5, 0.7), 'storage-tube': low(1.1, 0.58, 1.35, 0.64), 'switchable-glass': low(2.2, 0.86, 2.2, 1.04),
  'flip-disc': MIDDLE, 'mechanical-television': MIDDLE, 'persistence-of-vision': MIDDLE,
  'projection-mapping': BENCH, 'stereo-glasses': BENCH,
  // these are as large as they are in truth. The hall leaves a way past each
  'water-curtain': low(3.5, 1.72, 3.1, 2.02, 1.5), 'fog-screen': low(3.1, 1.2, 2.8, 1.5, 2.9), 'lancework': low(3.5, 1.05, 3.1, 1.5, 1.5), 'news-zipper': low(3.6, 1.05, 3.1, 1.5, 1.9),
  'split-flap': low(3, 1.36, 2.75, 1.4, 1.3),
  'drone-show': low(3.7, 0.3, 2.9, 1.45, 2.8),
  'eidophor': low(2.2, 0.9, 2.4, 1.16), 'flexible-display': low(1.9, 0.6, 1.95, 0.92),
};
for (const id of ['cathode-ray-tube', 'vector-display', 'plasma-panel']) ON[id] = TABLE;
for (const id of ['neon-sign', 'colour-wheel-television', 'oled', 'liquid-crystal', 'hidden-lcd', 'scanned-laser', 'photochromic-paint', 'illusion-transmitter', 'static-volume', 'aerial-imaging-plate', 'integral-imaging', 'reflection-hologram', 'head-up']) ON[id] = MIDDLE;
for (const id of ['nixie-tube', 'electrophoretic-ink', 'lenticular', 'holography']) ON[id] = SMALL;
for (const id of ['led-display', 'cholesteric-lcd', 'swept-volume', 'stereoscope', 'head-mounted']) ON[id] = BUST;
for (const id of ['braille-display', 'ferrofluid-display', 'vacuum-fluorescent', 'numitron', 'field-emission', 'quantum-dot', 'thin-film-el', 'micromirror', 'lcos', 'scanning-fiber', 'grating-light-valve', 'gyricon', 'electrowetting', 'interferometric-modulator', 'electrochromic', 'optical-trap', 'acoustic-levitation', 'laser-plasma', 'parallax-barrier', 'retinal-display']) ON[id] = LENS;

/** How deep it is. */
export const deep = (p: Plinth): number => p.d ?? p.w;
export const plinthOf = (id: string): Plinth => ON[id] ?? LARGE;
/** Half the width of the smallest one, and how high the usual ones are: for the builders, which put things on them. */
export { BENCH, LARGE, LENS, MIDDLE, SMALL, TABLE };
