import type { Lesson } from './class';

export const early: Record<string, Lesson> = {
  'mechanical-television': {
    topic: 'speed',
    link: 'Each hole in the spiral draws a different line as it passes the window.',
    notes: [{
      kind: 'work', ages: [12, 16], minutes: 6,
      pupil: 'The camera and receiver discs start in step. Each has 30 holes at equal angles, 1 per line. The receiver steadily gains 1 turn per minute. How soon will it be a whole line ahead? If you bring them back into step every 10 seconds, how far out will it get just before each reset?',
      teacher: 'Each hole draws 1 line. A gain of 1 turn per minute means gaining 30 hole positions in 60 seconds. That is 1 line every 60 ÷ 30 = 2 seconds. Just before a reset the receiver is 10 ÷ 2 = 5 lines ahead. The discs drift apart again unless their speeds match.',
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
    topic: 'symmetry',
    link: 'The square left by the missing tile frames a pattern of magnets and sockets.',
    notes: [{
      kind: 'guess', ages: [10, 15], minutes: 4, view: 'socket',
      pupil: 'The wall has a square gap with 4 corner magnets and a power socket. Imagine you trace those 5 positions. After half a turn would all 5 marks still match? Vote before you choose Look into the socket. Where would the mark for the white socket land?',
      teacher: 'The tempting answer is yes because the square fits itself after half a turn. Each magnet lands on the opposite magnet. The white mark moves from below the centre to above it, where there is no white socket. A tracing of just the magnets has rotational symmetry. Adding the socket breaks it.',
    }],
  },
  'shadow-play': {
    topic: 'shadow',
    link: 'The bird casts a single shadow as it moves between the flame and the cloth.',
    notes: [{
      kind: 'try', ages: [9, 13], minutes: 7,
      kit: '2 battery torches, white paper and a pencil',
      pupil: 'Can you give the bird a twin? Aim both torches at the paper, away from eyes. Hold the pencil upright between the lights and paper. Spread the torches apart until you see 2 shadows. From behind the torches, cover the left torch. Which shadow disappears?',
      teacher: 'In a dim room, a partner can hold the paper upright. The pencil plays the bird. The pencil blocks light from the left torch on its way to the right of the paper. Covering that torch therefore removes the right shadow. If the shadows merge, moving the pencil slightly away from the paper helps. The audience watches through cloth lit by 1 flame. Here pupils face the paper from the lamp side.',
      source: { kind: 'archive', label: 'Colored Shadows, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/colored-shadows' },
    }],
  },
  'electrophoretic-ink': {
    topic: 'memory',
    link: 'The page flashes as charged pigment moves, then the print stays put between changes.',
    notes: [{
      kind: 'argue', ages: [10, 15], minutes: 7,
      pupil: 'Your shelf label must change from £8 to £5. You can send the new price straight away or first send a blank page that brings white pigment to the top of every capsule. Suppose the battery fails. Which order would you choose? Name a moment when your choice could go wrong.',
      teacher: 'If the battery dies after a blank page, the shelf shows no price. That avoids displaying £8 but leaves the shopper guessing. Sending £5 directly needs only 1 message and avoids a deliberate blank page. If power fails before that message arrives, the particles stay put and £8 still looks valid. Neither choice helps if the battery dies before either message.',
    }],
  },
};
