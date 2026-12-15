import type { Lesson } from './class';

export const late: Record<string, Lesson> = {

  // Hall 6
  'aerial-imaging-plate': {
    "notes": [
      {
        "kind": "work",
        "ages": [
          11,
          16
        ],
        "minutes": 6,
        "subject": "maths",
        "practice": "Plane symmetry and reversed depth",
        "hook": "Which end of a floating object is nearest the plate?",
        "pupil": "You place the tip of a toy 12 cm behind an ideal aerial imaging plate and its tail 18 cm behind it. Draw the plate edge on. The image lies at the reflected position across the plate. Mark both image points. How far apart are they along the perpendicular direction?",
        "teacher": "The tip appears 12 cm in front of the plate and the tail 18 cm in front. Their separation along the perpendicular is 6 cm. Depth reverses relative to the original toy. The paper describes plane symmetry, not magnification. The model uses an enlarged optical proxy and does not trace each ray.",
        "source": {
          "kind": "paper",
          "label": "Maekawa, Nitta and Matoba, Transmissive optical imaging device with micromirror array (2006)",
          "url": "https://doi.org/10.1117/12.690574"
        }
      }
    ]
  },
  'peppers-ghost': {
    notes: [{
      kind: 'try', ages: [10, 16], minutes: 6,
      subject: 'physics', practice: 'Partial reflection',
      hook: 'Stand a ghost above a phone with clear plastic.',
      kit: 'Phone, stiff clear plastic sheet and a small toy',
      pupil: 'Lay the phone flat with a bright shape on black. Lean the sheet over it towards you at 45 degrees. Stand the toy just behind the bottom edge, slightly to one side. Look across the phone through the sheet. Can you make the shape float beside the toy?',
      teacher: 'Dim the room and adjust the tilt until the shape appears upright. The plastic reflects the bright shape and lets light from the toy through. The black background adds little light. One sheet does the work of one side of Science World’s pyramid. The theatre model reflects a figure lit in a pit instead of a phone.',
      source: { kind: 'archive', label: 'Pepper’s Ghost: Hologram Illusion, Science World', url: 'https://www.scienceworld.ca/resource/peppers-ghost-hologram-illusion/' },
    }, {
      kind: 'argue', ages: [11, 17], minutes: 6,
      subject: 'art', practice: 'Lighting a stage',
      hook: 'Make a chair give away the ghost’s secret.',
      pupil: 'Your theatre can light the chair or leave it in shadow while the ghost walks across it. Should the audience be able to see the seat through the ghost? Make a choice for a play where the audience must decide whether a visitor is alive.',
      teacher: 'A lit chair sends light through the glass even where the figure appears. Seeing the seat through a coat can give the secret away on purpose. Keeping the chair dark removes that clue and makes the reflected visitor easier to mistake for an actor standing on stage.',
    }],
  },
  'illusion-transmitter': {
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      subject: 'history', practice: 'Giving credit for an invention',
      hook: 'What did Valerie Thomas add to a trick with a lamp?',
      pupil: 'Valerie Thomas saw a bulb appear to glow in an empty socket in 1976. Her device sent an image from one box to another. You have 12 words for a museum caption. What should it credit her with? Defend the detail you leave out.',
      teacher: 'One caption can credit Thomas with transmitting a real image between 2 boxes. Another can credit her with using curved mirrors to recreate the image at the receiving end. The first explains the purpose. The second explains how it works. The bulb illusion itself was the starting point.',
    }],
  },
  'fog-screen': {
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 8,
      subject: 'maths', practice: 'Angles and trigonometry',
      hook: 'Will the end seats see the picture in the fog?',
      pupil: 'A row of seats faces the fog. Each end seat is 4 m sideways from the centre. The useful view reaches about 60 degrees either side of straight ahead. Would you put the row 2 m or 3 m in front of the fog so everyone can see its centre?',
      teacher: 'At a distance of 2 m the angle to the end seat is arctan(4 ÷ 2), about 63 degrees. At 3 m it is arctan(4 ÷ 3), about 53 degrees. Choose 3 m. That leaves a little room for the picture to blur towards the sides. Air currents can spoil the sheet even within that angle.',
      source: { kind: 'paper', label: 'DiVerdi, Olwal, Rakkolainen and Höllerer, An Immaterial Pseudo-3D Display with 3D Interaction (2008)', url: 'https://www.olwal.com/projects/research/immaterial/diverdi_immaterial_3dtv_book_chapter_2008.pdf' },
    }],
  },
  'persistence-of-vision': {
    notes: [{
      kind: 'try', ages: [11, 16], minutes: 8,
      subject: 'physics', practice: 'Seeing movement',
      hook: 'Sweep a narrow slit across a poster to see more.',
      kit: '60 cm cardboard tube, 2 pieces of black paper, tape',
      pupil: 'Tape paper over one end leaving a vertical slit 3 mm wide. Clear space around you. Cup a hand between tube and eye. Close your other eye. Look at a poster through the slit. Sweep the far end sideways, slowly then faster. Never point the tube at the sun.',
      teacher: 'At rest only a strip shows. During a quick sweep more of the poster appears together. Keep your head still and seal light leaks with your hand. The slit admits successive strips of an existing picture. The rotor makes its own strips of light by switching the lamps as the bar turns.',
      source: { kind: 'archive', label: 'Persistence of Vision, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/persistence-of-vision' },
    }],
  },
  'swept-volume': {
    notes: [{
      kind: 'work', ages: [13, 18], minutes: 7,
      subject: 'maths', practice: 'Rates and rotation',
      hook: 'How can 15 turns paint 30 whole volumes?',
      pupil: 'Perspecta spun at 900 turns per minute yet showed 30 whole volumes per second. How can both figures be right? Picture a flat screen turning about its centre line. If you project 6,000 slices a second, how many can go into each fresh volume?',
      teacher: '900 ÷ 60 = 15 turns per second. A half turn sweeps the whole space because the screen extends on both sides of its axis. That gives 30 sweeps per second. Each allows 6,000 ÷ 30 = 200 slices. Counting a full turn would give 400 but would include a second visit to the same planes.',
      source: { kind: 'paper', label: 'Favalora, Progress in Volumetric Three-dimensional Displays and Their Applications (2009)', url: 'https://web.archive.org/web/2016/http://greggandjenny.com/blog/wp-content/uploads/files/Favalora_publications/2009_OSA_FiO_Favalora_Volumetric.pdf' },
    }],
  },
  'static-volume': {
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      subject: 'design', practice: 'Showing depth on separate layers',
      hook: 'When does rounding a distance untie a knot?',
      pupil: 'You are drawing a knot on the 20 sheets of a DepthCube. At a crossing both strands are closest to sheet 8. A knot maker needs to see which goes over which. When would you move a strand back to sheet 9? What would that get wrong?',
      teacher: 'Sheet 8 gives the closest position for each strand but loses which goes over which. Moving the further strand back a sheet preserves the order and exaggerates the gap. A knot maker following the thread may prefer that. Someone measuring the knot might prefer the nearest sheet with a warning about the crossing. DepthCube had 20 sheets. The museum model has 12.',
    }],
  },
  'acoustic-levitation': {
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 8,
      subject: 'maths', practice: 'Average and maximum speed',
      hook: 'Can a trapped bead draw faster upwards than sideways?',
      pupil: 'Replace a butterfly wing with a straight stroke. You want the trapped bead to travel 30 mm in 5 milliseconds. The team measured top speeds of 8.75 metres per second vertically and 3.75 horizontally. Can you rule out either direction? Can you promise the other?',
      teacher: '30 mm in 5 milliseconds is 0.03 ÷ 0.005 = 6 metres per second on average. Even at full horizontal speed the bead covers only 18.75 mm in that time. Turning the stroke upright puts 6 below the peak. A peak alone tells us too little about speeding up and slowing down to promise the stroke.',
      source: { kind: 'paper', label: 'Hirayama and others, A volumetric display for visual, tactile and audio presentation using acoustic trapping, Nature (2019)', url: 'https://doi.org/10.1038/s41586-019-1739-5' },
    }],
  },
  'laser-plasma': {
    notes: [{
      kind: 'work', ages: [13, 18], minutes: 9,
      subject: 'maths', practice: 'Counting shared corners',
      hook: 'Would counting each corner once save enough sparks?',
      pupil: 'You have up to 200,000 sparks a second to draw the cube 20 times a second. A designer wants 1,000 dots along each edge, including both ends. Can you afford it if you light each corner only once per cube? What would you change?',
      teacher: 'The limit is 200,000 ÷ 20 = 10,000 sparks per cube. Each of 12 edges needs 998 inner dots. With 8 shared corners that makes 11,984 sparks. Sharing corners saves only 16. With 800 dots per edge the count falls to 9,584. This is a budget at the reported maximum, with no time allowed for moving between edges.',
      source: { kind: 'paper', label: 'Ochiai and others, Fairy Lights in Femtoseconds (2015)', url: 'https://arxiv.org/pdf/1506.06668.pdf' },
    }],
  },

  // Hall 7
  stereoscope: {
    notes: [{
      kind: 'try', ages: [11, 17], minutes: 6,
      subject: 'physics', practice: 'Seeing depth with 2 eyes',
      hook: 'Can a flat dot stand in front of a square?',
      kit: 'Printed pair below and a postcard',
      pupil: 'Hold the card edge on between your eyes, pointing towards the gap between the squares. Check each eye sees just its own square. Relax your gaze as if looking beyond the paper. Where is the dot? Stop if uncomfortable.',
      teacher: 'Print at actual size. The centres are 5 cm apart, below the suggested 7 cm limit. Some pupils see a dot in front of the frame. Its copies are closer together than the frames. Try moving the paper slowly away. If the views stay separate, compare the dots with each eye in turn. The card divides the views. The museum viewer also uses lenses to help the eyes focus.',
      source: { kind: 'archive', label: 'Rebecca Sharpe, How to View Stereoscopic 3D Images, The Stereoscopy Blog', url: 'https://stereoscopy.blog/2019/08/04/how-to-view-stereoscopic-3-d-images-basic-tutorial/' },
    }],
  },
  'stereo-glasses': {
    notes: [{
      kind: 'try', ages: [11, 16], minutes: 4,
      subject: 'physics', practice: 'Polarised light',
      hook: 'Why does one lens on your partner’s face go dark?',
      kit: '2 pairs of matching RealD cinema glasses',
      pupil: 'Face a partner in a bright room. Both wear the glasses. Cover your left lens with your hand. Look at your partner’s lenses. Now cover just your right lens. Which of their lenses goes dark?',
      teacher: 'The dark lens should swap sides. Keep your partner facing you with both lenses uncovered. Use matching passive glasses. Each eye gets a different filter. These glasses separate circular polarisations. The museum also shows glasses that separate pictures by colour and shutters that take turns.',
      source: { kind: 'archive', label: 'Seeing is believing: 3D illusions, activity 3, Science in School', url: 'https://scienceinschool.org/article/2012/3d/' },
    }, {
      kind: 'argue', ages: [12, 17], minutes: 6,
      subject: 'design', practice: 'Colour and viewing angle',
      hook: 'Can you keep the colours when the audience leans sideways?',
      pupil: 'An artist paints a cube red and cyan and wants both colours to show. The audience will tilt their heads 45 degrees. You have red and cyan glasses and a pair of linear polarising filters with their axes at right angles. What change would you negotiate with the artist?',
      teacher: 'Keep the colours and ask people to keep their heads upright. With a head tilt of 45 degrees, each linear filter passes half the light from each picture. The views mix. Or keep the movement and replace colour clues with patterns. Red and cyan filters still separate by colour when tilted but change the colours the artist chose. Separating pictures alone does not guarantee comfortable depth.',
      source: { kind: 'archive', label: 'College Physics 27.8, Polarization, OpenStax', url: 'https://pressbooks.bccampus.ca/collegephysics/chapter/polarization/' },
    }],
  },
  'parallax-barrier': {
    notes: [{
      kind: 'try', ages: [9, 14], minutes: 5,
      subject: 'physics', practice: 'Parallax',
      hook: 'Hide a different letter from each eye with one finger.',
      kit: 'A finger and a line of writing on the board',
      pupil: 'Close your right eye. Hold up a finger like a bar of the mask until it hides a letter. Keep still and swap eyes. What is hidden now? Can you hide letters further apart by changing how close the finger is to your face?',
      teacher: 'The nearer the finger, the further it seems to jump against the writing. A long line of writing and a finger at arm’s length give room for the jump. The finger blocks a different patch for each eye. The display repeats that trick with many bars and alternating strips of 2 pictures. The board has only 1 message.',
      source: { kind: 'archive', label: 'Parallax, European Space Agency, Gaia', url: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Parallax' },
    }],
  },
  lenticular: {
    notes: [{
      kind: 'work', ages: [10, 15], minutes: 5,
      subject: 'maths', practice: 'Ratios and sequences',
      hook: 'How long can a printed eye stare straight at you?',
      pupil: 'Each rib shows 9 strips in turn as you walk past. Repeat the straight stare on the middle 3 strips. Give each other strip a different look. How many looks fit? What fraction of the steps now show the stare?',
      teacher: '9 less 3 leaves 6 strips. Give 3 to each side. With a different look on each side strip and 1 repeated stare, that makes 7 looks. The stare lasts 3 of the 9 steps, or a third. Repeat this order under every rib so all parts of the eye turn together.',
      source: { kind: 'archive', label: 'Seeing is believing: 3D illusions, activity 1, Science in School', url: 'https://scienceinschool.org/article/2012/3d/' },
    }],
  },
  'integral-imaging': {
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 7,
      subject: 'maths', practice: 'Sampling and resolution',
      hook: 'Why does a row of thousands yield only 296 picture points?',
      pupil: 'Stanford’s camera captured views through tiny lenses. Each lens was 125 micrometres wide. Each sensor pixel was 9 micrometres wide. About how many pixels lay across a lens? If you use 1 pixel under each lens for a straight ahead view, how wide is that view on a row of 296 lenses?',
      teacher: '125 ÷ 9 is about 14 pixels across each lens. Taking the same position under every lens gives a row just 296 pixels wide. The other pixels record different directions. They are what let the camera change focus afterwards. The camera records rays through square lenses. The display sends rays out through round ones.',
      source: { kind: 'paper', label: 'Ng and others, Light Field Photography with a Hand-held Plenoptic Camera, Stanford Tech Report CTSR 2005-02', url: 'https://graphics.stanford.edu/papers/lfcamera/lfcamera-150dpi.pdf' },
    }],
  },
  holography: {
    notes: [{
      kind: 'argue', ages: [13, 18], minutes: 6,
      subject: 'physics', practice: 'Recording interference patterns',
      hook: 'What can a broken hologram tell us about hidden wheels?',
      pupil: 'A museum has a clear photograph of the engine and a corner of its hologram. The engine was lit through a diffuser when recorded. The corner still holds enough of the interference pattern to work. Which would you exhibit to settle how the wheels sit behind the front of the engine?',
      teacher: 'A photograph can show small details clearly if the photographer chose a revealing angle. It fixes that angle. A working fragment can reconstruct the whole engine and retain depth, though with more noise. That can help separate parts that overlap in the photograph. It cannot promise a clear view of every wheel.',
      source: { kind: 'paper', label: 'Gabor, Holography, 1948-1971, Nobel Lecture (1971)', url: 'https://www.nobelprize.org/uploads/2018/06/gabor-lecture.pdf' },
    }],
  },
  'head-mounted': {
    notes: [{
      kind: 'try', ages: [10, 16], minutes: 5,
      subject: 'physics', practice: 'Magnification and focus',
      hook: 'Move a lens until a tiny letter turns upside down.',
      kit: 'Magnifying glass, ruler and a printed page',
      pupil: 'Hold the lens just above a printed p. Look from an arm’s length away. Raise the lens towards you. Pause at 10, 20 and 30 cm. Can you find a large upright letter and then an upside down one? Keep the lens away from sunlight.',
      teacher: 'Start close to the page for a large upright letter. As the distance grows the letter blurs and can reappear upside down. Try a stronger lens if there is too little room. A headset keeps the little screen close to its lens for the upright view. Here you vary the gap for 1 eye.',
      source: { kind: 'archive', label: 'A Magnifying Discovery, Science Buddies', url: 'https://www.sciencebuddies.org/stem-activities/magnification-lens' },
    }, {
      kind: 'argue', ages: [12, 17], minutes: 5,
      subject: 'design', practice: 'Testing a design',
      hook: 'When should a straight wall look bent on a screen?',
      pupil: 'A visitor says the wall marked N looks curved. You have the picture sent to the screen and a photograph through the headset lens. Where would a straight wall be evidence of a fault? Explain what each picture can tell you.',
      teacher: 'A photograph through the lens tests what reaches one eye. A copy from the screen tests whether the computer allowed for the lens. A straight line near the edge of the screen can mean the computer left out the bulge needed to cancel the bend. Comparing the images helps separate the drawing from the effect of the lens.',
    }],
  },
  cave: {
    notes: [{
      kind: 'argue', ages: [12, 18], minutes: 6,
      subject: 'design', practice: 'Testing a shared view',
      hook: 'Whose eyes should you trust when a doorway looks crooked?',
      pupil: 'You have time for 1 change before a design review ends. In the CAVE, 6 visitors see a crooked doorway across a corner. The guide wearing the tracked glasses sees a straight frame. Would you move the doorway onto a single wall or give the glasses to a visitor who saw the bend? What would each test tell you?',
      teacher: 'Moving the doorway lets everyone check whether the bend follows the join, but changes the scene. Passing the glasses keeps the scene fixed and tests whether the bend disappears for the same visitor when the room tracks their head. The walls show the view for just 1 head. Even 6 people can share the same error. A bend that a tracked visitor still sees merits a closer look.',
    }],
  },
};
