import type { Lesson } from './class';

export const late: Record<string, Lesson> = {
  'static-volume': {
    topic: 'resolution',
    link: 'The glowing knot has to fit on a fixed set of sheets from front to back.',
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      pupil: 'At a crossing in the knot, you can see both strands. A designer wants to leave a gap in the slice carrying the further strand so the nearer one looks solid. Would you accept that edit for a photograph? Would you keep it for visitors walking round the case?',
      teacher: 'For a fixed camera the gap can show which strand passes over the other. From the side the strands may no longer overlap, but the missing piece stays missing. Keeping every slice intact preserves the path for moving visitors at the cost of seeing through the knot.',
      source: { kind: 'press', label: 'Smalley and others, Volumetric Displays: Turning 3-D Inside-Out, Optics and Photonics News (2018)', url: 'https://www.optica-opn.org/home/articles/volume_29/june_2018/features/volumetric_displays_turning_3-d_inside-out/' },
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
    link: 'A small change of viewpoint makes a different letter show through the same set of slits.',
    notes: [{
      kind: 'try', ages: [9, 14], minutes: 5,
      kit: 'A finger and a distant row of writing',
      pupil: 'Hold your finger like a bar of the mask. Close 1 eye and hide a letter. Swap eyes with your head still. Which letter have you uncovered? Make the jump bigger by changing only the distance from your finger to your face.',
      teacher: 'Your finger appears to jump further against the writing as it comes closer. A long row keeps letters in view after the jump. Each eye sees past a different side of the finger. Here you hide a patch of the same message. The screen uses many bars and puts strips of 2 different pictures behind them.',
      source: { kind: 'archive', label: 'Parallax, European Space Agency, Gaia', url: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Parallax' },
    }],
  },
  cave: {
    topic: 'perspective',
    link: 'Lines bend where the walls meet when you stand beside the person in the tracked glasses.',
    notes: [{
      kind: 'argue', ages: [12, 18], minutes: 6,
      pupil: 'You are showing a proposed doorway across a corner of the CAVE. A visitor says the frame looks crooked. Would you give each visitor the tracked glasses in turn, or keep them on 1 guide and let the group argue about the design together? What evidence would change your mind?',
      teacher: 'Taking turns lets each visitor check the join from the position the walls were drawn for. A shared visit lets people point out the same features at the same time. A kink reported only by people beside the guide is weak evidence against the design. A kink the tracked visitor sees too deserves another look.',
    }],
  },
};
