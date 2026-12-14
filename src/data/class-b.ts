import type { Lesson } from './class';

export const late: Record<string, Lesson> = {
  'static-volume': {
    topic: 'resolution',
    link: 'The stack breaks the knot into slices, with a separate sheet for each depth.',
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      pupil: 'Suppose you draw a knot on the 20 sheets of a DepthCube. Assume equal spacing. At a crossing, both strands are closest to sheet 8, although one passes behind the other. Would you put both on sheet 8 or move the further strand to sheet 9 behind it? Decide what a knot maker needs to see.',
      teacher: 'Sheet 8 gives the closest position for each strand but loses which goes over which. Moving the further strand back a sheet preserves the order and exaggerates the gap. A knot maker following the thread may prefer that. Someone measuring the knot might prefer the nearest sheet with a warning about the crossing. DepthCube had 20 sheets. The museum model has 12.',
    }],
  },
  'acoustic-levitation': {
    topic: 'speed',
    link: 'The bright bead has to travel both across and up to trace a butterfly between the speaker grids.',
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 8,
      pupil: 'Replace a butterfly wing with a straight stroke. You want the trapped bead to travel 30 mm in 5 milliseconds. The team measured top speeds of 8.75 metres per second vertically and 3.75 horizontally. Can you rule out either direction? Can you promise the other?',
      teacher: '30 mm in 5 milliseconds is 0.03 ÷ 0.005 = 6 metres per second on average. Even at full horizontal speed the bead covers only 18.75 mm in that time. Turning the stroke upright puts 6 below the peak. A peak alone tells us too little about speeding up and slowing down to promise the stroke.',
      source: { kind: 'paper', label: 'Hirayama and others, A volumetric display for visual, tactile and audio presentation using acoustic trapping, Nature (2019)', url: 'https://doi.org/10.1038/s41586-019-1739-5' },
    }],
  },
  'laser-plasma': {
    topic: 'resolution',
    link: 'A single spark marks a point, yet you see a cube made of edges.',
    notes: [{
      kind: 'work', ages: [13, 18], minutes: 9,
      pupil: 'You have up to 200,000 sparks a second to draw the cube 20 times a second. A designer wants 1,000 dots along each edge, including both ends. Can you afford it if you light each corner only once per cube? What would you change?',
      teacher: 'The limit is 200,000 ÷ 20 = 10,000 sparks per cube. Each of 12 edges needs 998 inner dots. With 8 shared corners that makes 11,984 sparks. Sharing corners saves only 16. With 800 dots per edge the count falls to 9,584. This is a budget at the reported maximum, with no time allowed for moving between edges.',
      source: { kind: 'paper', label: 'Ochiai and others, Fairy Lights in Femtoseconds (2015)', url: 'https://arxiv.org/pdf/1506.06668.pdf' },
    }],
  },
  'parallax-barrier': {
    topic: 'depth',
    link: 'The bars in front of the screen let you see an L from one side and an R from the other.',
    notes: [{
      kind: 'try', ages: [9, 14], minutes: 5,
      kit: 'A finger and a line of writing on the board',
      pupil: 'Close your right eye. Hold up a finger like a bar of the mask until it hides a letter. Keep still and swap eyes. What is hidden now? Can you hide letters further apart by changing how close the finger is to your face?',
      teacher: 'The nearer the finger, the further it seems to jump against the writing. A long line of writing and a finger at arm’s length give room for the jump. The finger blocks a different patch for each eye. The display repeats that trick with many bars and alternating strips of 2 pictures. The board has only 1 message.',
      source: { kind: 'archive', label: 'Parallax, European Space Agency, Gaia', url: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Parallax' },
    }],
  },
  cave: {
    topic: 'perspective',
    link: 'The walls meet at a corner where the same line can look straight to the guide and bent to a visitor.',
    notes: [{
      kind: 'argue', ages: [12, 18], minutes: 6,
      pupil: 'You have time for 1 change before a design review ends. In the CAVE, 6 visitors see a crooked doorway across a corner. The guide wearing the tracked glasses sees a straight frame. Would you move the doorway onto a single wall or give the glasses to a visitor who saw the bend? What would each test tell you?',
      teacher: 'Moving the doorway lets everyone check whether the bend follows the join, but changes the scene. Passing the glasses keeps the scene fixed and tests whether the bend disappears for the same visitor when the room tracks their head. The walls show the view for just 1 head. Even 6 people can share the same error. A bend that a tracked visitor still sees merits a closer look.',
    }],
  },
};
