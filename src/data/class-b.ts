import type { Lesson } from './class';

export const late: Record<string, Lesson> = {
  // Hall 6
  'peppers-ghost': {
    topic: 'reflection',
    link: 'The glass lets you see the chair through the reflected figure on stage.',
    notes: [{
      kind: 'argue', ages: [11, 17], minutes: 6,
      pupil: 'Your theatre can light the chair or leave it in shadow while the ghost walks across it. Should the audience be able to see the seat through the ghost? Make a choice for a play where the audience must decide whether a visitor is alive.',
      teacher: 'A lit chair sends light through the glass even where the figure appears. Seeing the seat through a coat can give the secret away on purpose. Keeping the chair dark removes that clue and makes the reflected visitor easier to mistake for an actor standing on stage.',
    }],
  },
  'illusion-transmitter': {
    topic: 'lenses',
    link: 'The bulb seems to sit in an empty socket on the left and a second image appears across the gap on the right.',
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      pupil: 'You are filming a silent tribute to Valerie Thomas. You can show the glowing empty socket in close view or pull back to show both boxes as the light goes out. Which shot gives her credit for the right thing? What might the audience wrongly think she invented?',
      teacher: 'The close view makes the real image convincing and shows what prompted her question in 1976. It risks giving her credit for the bulb illusion she saw at an exhibition. The wider shot shows a change arriving at another box. It gives a reason to credit her with transmitting the image, although the empty socket may be harder to see.',
    }],
  },
  'fog-screen': {
    topic: 'shadow',
    link: 'The sheet of fog looks brightest when you look through it towards the projector.',
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 8,
      pupil: 'A row of seats faces the fog. Each end seat is 4 m sideways from the centre. The useful view reaches about 60 degrees either side of straight ahead. Would you put the row 2 m or 3 m in front of the fog so everyone can see its centre?',
      teacher: 'At a distance of 2 m the angle to the end seat is arctan(4 ÷ 2), about 63 degrees. At 3 m it is arctan(4 ÷ 3), about 53 degrees. Choose 3 m. That leaves a little room for the picture to blur towards the sides. Air currents can spoil the sheet even within that angle.',
      source: { kind: 'paper', label: 'DiVerdi, Olwal, Rakkolainen and Höllerer, An Immaterial Pseudo-3D Display with 3D Interaction (2008)', url: 'https://www.olwal.com/projects/research/immaterial/diverdi_immaterial_3dtv_book_chapter_2008.pdf' },
    }],
  },
  'persistence-of-vision': {
    topic: 'motion',
    link: 'As the bar speeds up, separate passes of the lamps fill a circle.',
    notes: [{
      kind: 'try', ages: [11, 16], minutes: 8,
      kit: '60 cm cardboard tube, 2 pieces of black paper, tape',
      pupil: 'Tape paper over one end leaving a vertical slit 3 mm wide. Clear space around you. Cup a hand between tube and eye. Close your other eye. Look at a poster through the slit. Sweep the far end sideways, slowly then faster. Avoid the sun.',
      teacher: 'At rest only a strip shows. During a quick sweep more of the poster appears together. Keep your head still and seal light leaks with your hand. The slit admits successive strips of an existing picture. The rotor makes its own strips of light by switching the lamps as the bar turns.',
      source: { kind: 'archive', label: 'Persistence of Vision, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/persistence-of-vision' },
    }],
  },
  'swept-volume': {
    topic: 'motion',
    link: 'The turning screen crosses the same part of the spiral again with its opposite half.',
    notes: [{
      kind: 'work', ages: [13, 18], minutes: 7,
      pupil: 'Perspecta spun at 900 turns per minute yet showed 30 whole volumes per second. How can both figures be right? Picture a flat screen turning about its centre line. If you project 6,000 slices a second, how many can go into each fresh volume?',
      teacher: '900 ÷ 60 = 15 turns per second. A half turn sweeps the whole space because the screen extends on both sides of its axis. That gives 30 sweeps per second. Each allows 6,000 ÷ 30 = 200 slices. Counting a full turn would give 400 but would include a second visit to the same planes.',
      source: { kind: 'paper', label: 'Favalora, Progress in Volumetric Three-dimensional Displays and Their Applications (2009)', url: 'https://web.archive.org/web/2016/http://greggandjenny.com/blog/wp-content/uploads/files/Favalora_publications/2009_OSA_FiO_Favalora_Volumetric.pdf' },
    }],
  },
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

  // Hall 7
  'stereo-glasses': {
    topic: 'polarisation',
    link: 'The cube stays on the screen while different pairs of glasses take turns separating its outlines for each eye.',
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      pupil: 'An artist paints a cube red and cyan and wants both colours to show. The audience will lean sideways as part of the show. You have red and cyan glasses or straight polarising filters set at right angles. Which part of the show would you ask the artist to change?',
      teacher: 'Keep the colours and ask people to sit upright. Tilting straight polarising filters lets some of the wrong picture reach each eye. Or keep the movement and replace colour clues with patterns. Red and cyan filters still separate by colour when tilted but change the colours the artist chose. Separating pictures alone does not guarantee comfortable depth.',
      source: { kind: 'reference', label: 'Polarized 3D system (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Polarized_3D_system' },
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
  lenticular: {
    topic: 'perspective',
    link: 'The printed eye jumps from one direction to another as the ribs bring different strips into view.',
    notes: [{
      kind: 'argue', ages: [10, 15], minutes: 5,
      pupil: 'The eye has room for 9 strips under every rib. You want it to stare straight at visitors as they pass the middle of the card. Would you print 9 different views or repeat the straight stare across the middle 3 strips? Describe the walk past each version.',
      teacher: 'Repeating the middle strip of each group gives a wider stretch of the walk with the same stare. It leaves just 3 other views on either side. Keeping all 9 views gives the eye more steps to follow a visitor but only 1 position in the sequence for the straight stare.',
    }],
  },
  'integral-imaging': {
    topic: 'perspective',
    link: 'The layers shift when you look down on the sheet as well as when you move sideways.',
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 7,
      pupil: 'Stanford’s camera captured views through tiny lenses. Each lens was 125 micrometres wide. Each sensor pixel was 9 micrometres wide. About how many pixels lay across a lens? If you use 1 pixel under each lens for a straight ahead view, how wide is that view on a row of 296 lenses?',
      teacher: '125 ÷ 9 is about 14 pixels across each lens. Taking the same position under every lens gives a row just 296 pixels wide. The other pixels record different directions. They are what let the camera change focus afterwards. The camera records rays through square lenses. The display sends rays out through round ones.',
      source: { kind: 'paper', label: 'Ng and others, Light Field Photography with a Hand-held Plenoptic Camera, Stanford Tech Report CTSR 2005-02', url: 'https://graphics.stanford.edu/papers/lfcamera/lfcamera-150dpi.pdf' },
    }],
  },
  holography: {
    topic: 'waves',
    link: 'The plate sends light from the toy engine in different directions as you look round it.',
    notes: [{
      kind: 'argue', ages: [13, 18], minutes: 6,
      pupil: 'A museum has a clear photograph of the engine and a corner of its hologram. The engine was lit through a diffuser when recorded. The corner still holds enough of the interference pattern to work. Which would you exhibit to settle how the wheels sit behind the front of the engine?',
      teacher: 'A photograph can show small details clearly if the photographer chose a revealing angle. It fixes that angle. A working fragment can reconstruct the whole engine and retain depth, though with more noise. That can help separate parts that overlap in the photograph. It cannot promise a clear view of every wheel.',
      source: { kind: 'paper', label: 'Gabor, Holography, 1948-1971, Nobel Lecture (1971)', url: 'https://www.nobelprize.org/uploads/2018/06/gabor-lecture.pdf' },
    }],
  },
  'head-mounted': {
    topic: 'depth',
    link: 'The picture on the little screen bulges so that it looks straight through the lens in front of each eye.',
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 5,
      pupil: 'A visitor says the wall marked N in a virtual room looks curved. You can ask for a copy of the picture sent to one screen or a photograph through the headset lens. Which would you inspect first? When would a perfectly straight wall in the picture be evidence of a fault?',
      teacher: 'A photograph through the lens tests what reaches one eye. A copy from the screen tests whether the computer allowed for the lens. A straight line near the edge of the screen can mean the computer left out the bulge needed to cancel the bend. Comparing the images helps separate the drawing from the effect of the lens.',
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
