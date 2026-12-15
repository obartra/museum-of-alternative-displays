// Stock for consecutive activities. A unit is the named object or portion.
// Shared supplies are gathered once for the room. Never parse quantities out of the pupil copy.
export const materials = {
  book: 'Hardback book', tube: 'Empty cardboard tube', sleeve: 'Clear sleeve',
  pen: 'Washable pen', paper: 'Sheet of white paper', phone: 'Phone',
  bag: 'Sealable clear bag', plastic: 'Stiff clear plastic sheet', water: 'Water',
  dropper: 'Dropper', shortTube: 'Cardboard tube, 10 cm long and 5 to 8 cm across',
  foil: 'Piece of foil with a pinhole', wax: 'Piece of wax paper', band: 'Elastic band',
  torch: 'Battery torch', pencil: 'Pencil', filter: 'Polarising sheet', tape: 'Clear packing tape',
  calculator: 'LCD calculator', strand: 'Strand of dry spaghetti', clay: 'Pea sized ball of modelling clay',
  pot: 'Small black plastic pot with a smooth rim', saucer: 'Saucer', soap: 'Washing up liquid',
  toy: 'Small toy', longTube: 'Cardboard tube, 60 cm long', black: 'Piece of black paper',
  poster: 'Poster', pair: 'Printed stereo pair', card: 'Postcard', glasses: 'Pair of matching RealD cinema glasses',
  board: 'Board with a line of writing', lens: 'Magnifying glass', ruler: 'Ruler marked to 30 cm',
  page: 'Printed page with a small letter p',
};

export type Supply = keyof typeof materials;
export const levels = {
  ready: 'Ready now', gather: 'Gather materials', test: 'Test equipment first', print: 'Print first',
};

interface Preparation {
  level: keyof typeof levels;
  perGroup: Partial<Record<Supply, number>>;
  shared?: Supply[];
  partners?: boolean;
  /** Add only after a teacher has timed the setup. */
  setupMinutes?: number;
  before: string;
  fallback: string;
}

export const preparation: Record<string, Preparation> = {
  'shape-display': {
    level: 'gather', perGroup: { book: 1, tube: 2 },
    before: 'Clear the desk. Check that both tubes roll without catching. Leave space to stop them.',
    fallback: 'Replace dented tubes. If you have just 1 set, let pupils predict the paths before you tilt the book.',
  },
  'drone-show': {
    level: 'gather', perGroup: { sleeve: 1, pen: 1, paper: 1 }, partners: true,
    before: 'Seat partners facing each other. Check the ink wipes off the sleeve.',
    fallback: 'Use a single sleeve at the front. Show each side in turn with the top edge up.',
  },
  'led-display': {
    level: 'test', perGroup: { phone: 1, bag: 1, plastic: 1, dropper: 1 }, shared: ['water'],
    before: 'Seal the phone in the bag. Join 2 drops on a separate sheet away from the phone. Check that you can resolve coloured dots before handing out water.',
    fallback: 'If the dots stay blurred, put the water away and inspect the lamps in the model instead.',
  },
  'camera-obscura': {
    level: 'gather', perGroup: { shortTube: 1, foil: 1, wax: 1, band: 2, torch: 1 }, partners: true,
    before: 'Make the pinholes in advance. Dim the room. Test the torch at 1 metre. Keep beams away from eyes and never aim at the sun.',
    fallback: 'Shade the paper and bring the torch closer. With just 1 torch, take turns at a single station.',
  },
  'shadow-play': {
    level: 'gather', perGroup: { torch: 2, paper: 1, pencil: 1 }, partners: true,
    before: 'Dim the room. Check for 2 distinct shadows. Aim both beams at the paper and away from eyes.',
    fallback: 'With 2 torches for the room, demonstrate once at the front. Ask everyone to predict which shadow will vanish.',
  },
  'liquid-crystal': {
    level: 'test', perGroup: { filter: 2, sleeve: 1, paper: 1 }, shared: ['tape'],
    before: 'Try the sleeve and tape between crossed sheets in bright light. Check the bare sleeve stays dark.',
    fallback: 'Try another roll if the tape stays dark. Use the working set for a demonstration.',
  },
  'hidden-lcd': {
    level: 'test', perGroup: { calculator: 1, filter: 1 },
    before: 'Turn the sheet over the calculator to check the contrast. Leave the calculator intact.',
    fallback: 'Try a second calculator. If only 1 works, pass it round with the filter.',
  },
  'scanning-fiber': {
    level: 'gather', perGroup: { strand: 1, clay: 1 },
    before: 'Check for wheat allergies before handling spaghetti. Check the clay stays on the strand. Keep it below shoulder height and away from faces.',
    fallback: 'If the beat is hard to find, move the tip aside 1 cm and release. Copy its rhythm. Stop before the strand bends far.',
  },
  'interferometric-modulator': {
    level: 'gather', perGroup: { pot: 1, saucer: 1, paper: 1 }, shared: ['soap', 'water'],
    before: 'Find bright light. Use 1 part washing up liquid to 10 parts water. Keep it away from eyes. Allow time to wash hands.',
    fallback: 'Dip again if the film breaks. Tilt the opening towards the light reflected by the paper.',
  },
  'peppers-ghost': {
    level: 'test', perGroup: { phone: 1, plastic: 1, toy: 1 },
    before: 'Dim the room. Put a bright shape on a black phone screen. Test the reflection with the sheet at 45 degrees.',
    fallback: 'Adjust the tilt. If the reflection is too faint, show the stage in the model and look for the chair through the ghost.',
  },
  'persistence-of-vision': {
    level: 'gather', perGroup: { longTube: 1, black: 2 }, shared: ['tape', 'poster'],
    before: 'Hang the poster indoors. Check the 3 mm slit and clear space to sweep the tube away from others. Never point the tube at the sun.',
    fallback: 'Cover light leaks with a hand. If space is tight, let pupils try the sweep one at a time.',
  },
  stereoscope: {
    level: 'print', perGroup: { pair: 1, card: 1 },
    before: 'Print the pupil page at actual size. Check the square centres are 5 cm apart. Let pupils take turns.',
    fallback: 'Stop on discomfort. If the views stay separate, compare the dots with each eye in turn.',
  },
  'stereo-glasses': {
    level: 'test', perGroup: { glasses: 2 }, partners: true,
    before: 'Check both pairs match. Clean shared glasses between users. Try covering alternate lenses with a partner in a bright room.',
    fallback: 'If just 2 pairs work, let pupils take turns. Anyone who cannot see the change can record a partner’s observations.',
  },
  'parallax-barrier': {
    level: 'ready', perGroup: {}, shared: ['board'],
    before: 'Write a long line of text on the board where everyone can read it. Check that a finger at arm’s length can hide a letter.',
    fallback: 'Offer a partner role. Mark the letters another pupil reports as they change eyes.',
  },
  'head-mounted': {
    level: 'test', perGroup: { lens: 1, ruler: 1, page: 1 },
    before: 'Try the lens above the letter at 10, 20 and 30 cm. Keep the lens away from sunlight.',
    fallback: 'If the image never turns over, try a stronger lens. Share a working lens between groups.',
  },
};

// Reuse loose equipment across activities. Count fresh paper and anything
// that needs to be cut or taped into a setup separately.
const reusable = new Set<Supply>(['torch', 'filter', 'phone']);

export function supplies(ids: string[], groups: number) {
  const counts = new Map<Supply, number>();
  const shared = new Set<Supply>();
  for (const id of new Set(ids)) {
    const prep = preparation[id];
    for (const item of Object.keys(prep.perGroup) as Supply[]) {
      const needed = groups * prep.perGroup[item]!;
      const stock = counts.get(item) ?? 0;
      counts.set(item, reusable.has(item) ? Math.max(stock, needed) : stock + needed);
    }
    for (const item of prep.shared ?? []) shared.add(item);
  }
  return { counts, shared };
}
