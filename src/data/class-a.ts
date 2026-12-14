import type { Lesson } from './class';

export const early: Record<string, Lesson> = {
  'mechanical-television': {
    topic: 'speed',
    link: 'Each hole that sweeps past the little window gives the lamp time to draw just 1 line.',
    notes: [{
      kind: 'work', ages: [12, 16], minutes: 6,
      pupil: 'Baird used 30 holes on each of 2 discs. Suppose both start together but the receiver gains 1 turn in 1 minute. How long have you got before it shows a line through the next hole along? Would you fix the lamp or the motor?',
      teacher: 'With steady speeds and evenly spaced holes the receiver gains 30 hole positions in 60 seconds. It gets 1 position ahead in 60 ÷ 30 = 2 seconds. The lamp can still flash at exactly the right moment and send the line to the wrong place. The motors need to keep step.',
      source: { kind: 'press', label: 'In 1926, TV Was Mechanical, IEEE Spectrum', url: 'https://spectrum.ieee.org/first-tv' },
    }],
  },
  'storage-tube': {
    topic: 'memory',
    link: 'When the graph vanishes in a flash, the tube loses every line of its memory at once.',
    notes: [{
      kind: 'argue', ages: [11, 16], minutes: 6,
      pupil: 'The last point on your graph is wrong. You can draw a ring round the mistake and add the right point, or flash the screen and plot the lot again. Which would you do while taking readings? Would you make the same choice before showing the graph to someone else?',
      teacher: 'A ring uses the one edit the tube allows, adding a mark. It keeps the earlier readings in sight. Clearing the charge and plotting again costs time but leaves no stray point for a new reader to count. The decision turns on who knows what the ring means.',
    }],
  },
  microled: {
    topic: 'resolution',
    link: 'The missing square in the wall is a whole tile, though each dot on it needs its own tiny lamp.',
    notes: [{
      kind: 'guess', ages: [10, 15], minutes: 4, view: 'socket',
      pupil: 'The loose tile is square. You turn it upside down without turning its face away. Will the 4 corner magnets and the plug for power still line up? Vote before you choose Look into the socket. Find the white connector and imagine where it would land after half a turn.',
      teacher: 'The likely guess is yes for both because the square still fits. Opposite magnets exchange places. The white power socket is near the bottom with no matching socket near the top. The outline and even the magnet positions can agree while the electrical connection fails.',
    }, {
      kind: 'work', ages: [13, 18], minutes: 7,
      pupil: 'Jiang and Lin describe a 10 by 10 display for characters and later a blue one with 640 by 480 pixels. You can test 1 tiny lamp at a time. A colleague budgets 64 times as long for the blue display. What did they miss?',
      teacher: 'The estimate assumes equal time per lamp. The old array has 100 sites. The blue array has 640 × 480 = 307,200. The width grew by a factor of 64 but the height grew by 48 too. Testing every site in turn takes 3,072 times as long. This estimate leaves out replacing faulty lamps.',
      source: { kind: 'paper', label: 'Jiang and Lin, How we made the microLED, Nature Electronics (2023)', url: 'https://www.depts.ttu.edu/ece/Nanophotonics/papers/2023How%20we%20made%20the%20microLED_Nature%20electronics.pdf' },
    }],
  },
  'shadow-play': {
    topic: 'shadow',
    link: 'The bird grows as it leaves the cloth while the deer stays the same size.',
    notes: [{
      kind: 'try', ages: [9, 13], minutes: 7,
      kit: '2 battery torches, white paper and a pencil',
      pupil: 'Can you give the bird a twin with just 1 puppet? Aim both torches side by side at the same patch of paper. Hold the pencil upright across both beams. From behind the torches cover the left. Which shadow goes? Uncover it and move the pencil towards the paper.',
      teacher: 'The pencil stands in for the bird in a dim room. The 2 shadows merge as the pencil approaches the paper. Wider torch spacing helps separate them. From the torch side, covering the left torch removes the right shadow. Where the shadows overlap neither torch lights the paper. In the model 1 flame lights the cloth from behind. Both beams must point at the paper, away from eyes.',
      source: { kind: 'archive', label: 'Colored Shadows, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/colored-shadows' },
    }],
  },
  'electrophoretic-ink': {
    topic: 'memory',
    link: 'The page flashes as charged pigment moves, then the print stays put between changes.',
    notes: [{
      kind: 'argue', ages: [10, 15], minutes: 7,
      pupil: 'Your shop cuts prices. The till has the new prices but the shelf labels still show the old ones. You can pull white pigment to the top of every capsule before sending the new prices. Is that extra step worth taking if power might fail between messages? Which failure would you rather explain to a customer?',
      teacher: 'If power fails after a separate clear, the blank shelf tells the shopper to ask. Keeping the old price until the update avoids a deliberate gap and saves a change, but a wrong price can look final. Clearing cannot help if power goes before the clear. The black and white particles stay where the last voltage left them.',
    }],
  },
};
