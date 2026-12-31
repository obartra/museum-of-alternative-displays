// Written by scripts/clocks.py from the models themselves. Do not edit: run it again.

/** The mark of the tables that say where the figures go. The pictures without a time, in public/timed, are asked for with it: one that a browser has kept from before would not fit them. */
export const edition = '771905';
/** The pieces with such a picture. */
export const timed: Record<'posters' | 'stands' | 'cutouts', string> = {
  posters: ' aerial-imaging-plate braille-display cathode-ray-tube colour-wheel-television eggcrate eidophor electrochromic electrophoretic-ink ferrofluid-display flexible-display flip-disc fog-screen grating-light-valve hidden-lcd lancework lcos led-display liquid-crystal mechanical-television microled neon-sign news-zipper nixie-tube numitron oled persistence-of-vision photochromic-paint plasma-panel projection-mapping quantum-dot scanned-laser split-flap switchable-glass thin-film-el transparent-display vacuum-fluorescent vector-display water-curtain ',
  stands: ' aerial-imaging-plate braille-display camera-obscura cathode-ray-tube colour-wheel-television drone-show eggcrate eidophor electrochromic electrophoretic-ink ferrofluid-display flexible-display flip-disc fog-screen grating-light-valve hidden-lcd lancework lcos led-display liquid-crystal mechanical-television microled neon-sign news-zipper nixie-tube numitron oled persistence-of-vision photochromic-paint plasma-panel projection-mapping quantum-dot scanned-laser split-flap switchable-glass thin-film-el transparent-display vacuum-fluorescent vector-display water-curtain ',
  cutouts: ' aerial-imaging-plate braille-display cathode-ray-tube colour-wheel-television eggcrate eidophor electrochromic electrophoretic-ink ferrofluid-display flexible-display flip-disc fog-screen grating-light-valve hidden-lcd lancework lcos led-display liquid-crystal mechanical-television microled neon-sign news-zipper nixie-tube numitron oled persistence-of-vision photochromic-paint plasma-panel projection-mapping quantum-dot scanned-laser split-flap switchable-glass thin-film-el transparent-display vacuum-fluorescent vector-display water-curtain far ',
};
/** Written in by the build (scripts/old-pictures.ts): the pieces whose ordinary picture has been taken again since. Until they are done again they go by that one, with no time laid on it. */
declare const __OLD__: string | undefined;
/** Whether a piece goes by its picture without a time. In the hall it is all or none. */
export const isTimed = (kind: keyof typeof timed, id: string): boolean => { const old = typeof __OLD__ === 'string' ? __OLD__ : ''; return timed[kind].includes(` ${id} `) && !old.includes(kind === 'cutouts' ? ' cutouts ' : ` ${kind}/${id} `); };
/** And the hall from its door. */
export const doorTimed = (): boolean => !(typeof __OLD__ === 'string' && __OLD__.includes(' door '));
/** What the address of a picture is: that of a clock is in the folder of its own, with the mark behind it. */
export const address = (kind: keyof typeof timed, id: string, rest: string): string => (isTimed(kind, id) ? `./timed/${kind}/${id}-${rest}.webp?${edition}` : `./${kind}/${id}-${rest}.webp`);
