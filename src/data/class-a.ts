import type { Lesson } from './class';

export const early: Record<string, Lesson> = {

  // Hall 1
  'ferrofluid-display': {
    "notes": [
      {
        "kind": "work",
        "ages": [
          10,
          15
        ],
        "minutes": 5,
        "subject": "maths",
        "practice": "Sequencing a shift register",
        "hook": "Which droplet must enter first to write a row?",
        "pupil": "You want 5 cells to read 10110 from left to right, with 1 for a droplet and 0 for a gap. Each field rotation shifts the row 1 cell right and admits the next choice at the left. In what order must you admit droplets and gaps into an empty row?",
        "teacher": "Send 0, 1, 1, 0, 1. The first choice travels furthest right. After 5 rotations the row reads 10110. The rotating field moves the droplets together. The selector determines which droplets enter. The model enlarges and slows the motion, and does not simulate the liquid forces.",
        "source": {
          "kind": "patent",
          "label": "Romankiw, Slusarczuk and Thompson, Ferrofluid display device (1976)",
          "url": "https://patents.google.com/patent/US3972595A/en"
        }
      }
    ]
  },
  'split-flap': {
    notes: [{
      kind: 'argue', ages: [10, 15], minutes: 5,
      subject: 'design', practice: 'Designing a signal',
      hook: 'What can a minute of silence at the station tell you?',
      pupil: 'Boston planned to play the old flap sound when its new electronic board changed. Imagine adding the seconds from this clock to the departures board. Which changes would you give a clatter? What could a passenger with their back to the board safely conclude from a minute of silence?',
      teacher: 'Keeping the sound for every change gives a regular tick. Silence could warn that the clock has stopped updating. Saving the sound for changes to departures gives people a reason to turn round. A minute of silence then fits both an unchanged timetable and a broken board.',
    }],
  },
  'flip-disc': {
    notes: [{
      kind: 'work', ages: [11, 16], minutes: 6,
      subject: 'physics', practice: 'Magnetism and memory',
      hook: 'How many pulses does a magnetic sign need when power returns?',
      pupil: 'Your sign has 7 rows of 28 discs. Only the top row is yellow. The rest are black. Move the yellow stripe to the bottom. A pulse flips 1 disc. How many pulses do you need? Power then fails. How many more pulses must you send when it returns?',
      teacher: 'Flip 28 discs to black at the top and 28 to yellow at the bottom. That takes 56 pulses. The 5 middle rows need none. Each magnet holds its disc in position without current. The stripe survives the cut, so you need 0 more pulses.',
      source: { kind: 'maker', label: 'ALFAZETA, How it works', url: 'https://flipdots.com/en/electromagnetic-flip-disc-technology-how-it-works/' },
      also: { kind: 'maker', label: 'ALFAZETA, Flip-Dot Boards XY5', url: 'https://flipdots.com/en/products-services/flip-dot-boards-xy5/' },
    }],
  },
  'water-curtain': {
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 8,
      subject: 'physics', practice: 'Free fall',
      hook: 'Why does a falling 3 stretch more at the bottom?',
      pupil: 'Freeze a falling 3 in a photograph. Suppose its horizontal bars have fallen for 0.5, 0.3 and 0.1 seconds. From rest, ignoring air, a drop falls 490 × t² centimetres in t seconds. Are the bars equally spaced? To centre the middle bar in this photograph, would you release it earlier or later?',
      teacher: 'Half of 980 cm per second squared gives the factor 490. From rest the average speed is half the final speed. 490 × 0.5² gives 122.5 cm. The others fall 44.1 and 4.9 cm. The gaps are 78.4 and 39.2 cm. Halfway between the outer bars is 63.7 cm below the valves. The middle drops need longer to fall, so open their valves earlier. This centres the bar for just that instant.',
      source: { kind: 'reference', label: 'Free Falling Object, NASA Glenn Research Center', url: 'https://www.grc.nasa.gov/www/k-12/VirtualAero/BottleRocket/airplane/ffall.html' },
    }],
  },
  'mechanical-television': {
    notes: [{
      kind: 'work', ages: [12, 16], minutes: 6,
      subject: 'maths', practice: 'Rates and ratios',
      hook: 'How fast can a television picture slip out of step?',
      pupil: 'The camera and receiver discs start in step. Each has 30 holes at equal angles, 1 per line. The receiver steadily gains 1 turn per minute. How soon will it be a whole line ahead? If you bring them back into step every 10 seconds, how far out will it get just before each reset?',
      teacher: 'Each hole draws 1 line. A gain of 1 turn per minute means gaining 30 hole positions in 60 seconds. That is 1 line every 60 ÷ 30 = 2 seconds. Just before a reset the receiver is 10 ÷ 2 = 5 lines ahead. The discs drift apart again unless their speeds match.',
      source: { kind: 'press', label: 'In 1926, TV Was Mechanical, IEEE Spectrum', url: 'https://spectrum.ieee.org/first-tv' },
    }],
  },
  'shape-display': {
    notes: [{
      kind: 'try', ages: [9, 14], minutes: 5,
      subject: 'physics', practice: 'Forces on a slope',
      hook: 'Can 2 tubes roll downhill in opposite directions?',
      kit: 'A hardback book and 2 empty cardboard tubes',
      pupil: 'Play the part of the pins. Rest both tubes parallel to the spine on the closed book. Lift the spine slightly. Can you start the tubes rolling in opposite directions from rest just by tilting the book? Work over the desk. Catch both tubes.',
      teacher: 'Both roll away from the raised edge. Use round tubes without dents and leave a gap between them. Tilting a flat book gives both the same downhill direction. The inFORM pins can make a slope under a ball. A ridge of taller pins between the tubes could give each its own downhill direction. Gravity does the rolling in both cases.',
      source: { kind: 'paper', label: 'inFORM: Dynamic Physical Affordances and Constraints through Shape and Object Actuation', url: 'https://trackr-media.tangiblemedia.org/publishedmedia/Papers/527-inFORM%20Dynamic%20Physical%20Affordances/Published/PDF' },
    }],
  },
  'braille-display': {
    notes: [{
      kind: 'work', ages: [10, 15], minutes: 6,
      subject: 'maths', practice: 'Counting and time intervals',
      hook: 'Which seconds disappear when 2 times share a braille line?',
      pupil: 'Can you fit a start and finish time side by side on the 20 cells of a VersaBraille? Leave 1 blank between them. Follow this model. Each pair of digits needs a number sign first. Each sign, digit and colon takes 1 cell. Try 09:12:45 and 09:13:05. What if only the finish shows seconds?',
      teacher: 'Each full time takes 6 digits, 3 signs and 2 colons. Together they need 11 + 1 + 11 = 23 cells. Dropping the starting seconds saves 4 cells including a sign and a colon. The 19 cells fit but a reader can no longer tell that the event lasted just 20 seconds. The code here follows the museum clock.',
      source: { kind: 'archive', label: 'VersaBraille System, Museum of the American Printing House for the Blind', url: 'https://sites.aph.org/museum-virtual-exhibit/vex2/286E106F-D949-4BC7-9205-236819347798.htm' },
    }],
  },
  'drone-show': {
    notes: [{
      kind: 'try', ages: [9, 14], minutes: 4,
      subject: 'maths', practice: 'Reflection symmetry',
      hook: 'Read a clock from the other side of the field.',
      kit: 'Clear sleeve, washable pen and white paper',
      pupil: 'Write 21:05 on the sleeve against the paper. Keep the top edge up. Lift away the paper and face a partner across the sleeve. Can you find a time that both of you could read the same way? Try straight strokes for 1.',
      teacher: 'The order reverses and each shape flips. With upright strokes and round zeros, 10:01 works. Both the ink and the clock of lights make a flat pattern seen from opposite sides. The aircraft can also form a globe. The ink cannot leave the sheet.',
      source: { kind: 'archive', label: 'Mirror Reversal, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/mirror-reversal' },
    }, {
      kind: 'argue', ages: [10, 16], minutes: 5,
      subject: 'design', practice: 'Designing for different viewpoints',
      hook: 'Who sees the start time backwards?',
      pupil: 'Crowds face each other across a field. A camera looks over one stand. You have 300 flying lights and 1 formation to open a night race. Defend the race director’s clock reading 21:05 against the artist’s turning globe. Now argue for the other audience.',
      teacher: 'The clock can give the broadcast a precise time if the digits face the camera. Across the field the digits appear in reverse order and the shapes are reflected too. The globe gives both stands a round outline at the same moment but leaves viewers to find the time elsewhere.',
    }],
  },

  // Hall 2
  'cathode-ray-tube': {
    notes: [{
      kind: 'work', ages: [13, 17], minutes: 6,
      subject: 'maths', practice: 'Areas of circles and percentages',
      hook: 'Does a hole 20% wider let through 20% more beam?',
      pupil: 'RCA made round holes in a colour tube mask. They measured 0.010 inch across near the edge and 0.012 inch at the centre. You gain 20% in width. What percentage do you gain in open area? Can you tell how much brighter the centre looks?',
      teacher: 'The diameter ratio is 0.012 ÷ 0.010 = 1.2. Area scales with the square of diameter. The central hole has 1.44 times the area, a gain of 44%. That gives the beam more room. Brightness also depends on how the beam meets the hole. RCA tapered the walls most at the edge where electrons arrived at a slant.',
      source: { kind: 'maker', label: 'J. F. Holahan, Manufacture of Color Picture Tubes, RCA', url: 'https://www.earlytelevision.org/pdf/manufacture_of_color_pic_tubes.pdf' },
    }],
  },
  'neon-sign': {
    notes: [{
      kind: 'work', ages: [11, 16], minutes: 6,
      subject: 'design', practice: 'Designing a switching sequence',
      hook: 'How many tubes does a blinking neon face need?',
      pupil: 'A bent neon tube lights along its whole length. Draw a face with 2 eyes. Each eye must wink alone. The outline and smile always glow together. You can hide bends behind the board. Each tube needs 2 electrodes. How few tubes and electrodes can you use?',
      teacher: 'One bent tube can draw the outline and smile, with the joining stretch hidden. Each eye needs its own tube because the gas glows all the way between the electrodes. That makes 3 tubes with 2 ends each, so 6 electrodes. Switching both eye tubes off together makes a blink.',
      source: { kind: 'archive', label: 'Jane E. Boyd, A Blaze of Crimson Light, Science History Institute', url: 'https://www.sciencehistory.org/stories/magazine/a-blaze-of-crimson-light-the-story-of-neon/' },
    }],
  },
  'colour-wheel-television': {
    notes: [{
      kind: 'guess', ages: [10, 16], minutes: 4, view: 'wheel',
      subject: 'maths', practice: 'Rotational symmetry',
      hook: 'How far must the wheel turn to bring back red?',
      pupil: 'A red filter passes the screen. How much of a turn do you expect before red comes back? Choose Turn the wheel slowly. Count the filters. How much of a turn brings the next colour?',
      teacher: 'Red needs a whole turn. The wheel has 3 filters, 1 of each colour, so a third of a turn brings the next colour. Without its colours the wheel would look the same 3 times in a turn. The colours break that match. In the patent of 1942 the wheel turns once for every 3 pictures, 1 through each filter.',
    }],
  },
  'vector-display': {
    notes: [{
      kind: 'work', ages: [10, 15], minutes: 5,
      subject: 'maths', practice: 'Rates and repeated drawing',
      hook: 'How many strokes does a plastic goal save each second?',
      pupil: 'On a Vectrex games console a beam draws each line on the screen. Imagine a goal with 2 posts and a crossbar. The beam redraws it 50 times a second. How many strokes per second could you save by printing the goal on clear plastic? What if the goal moves?',
      teacher: 'Each post takes 1 stroke and the crossbar takes 1. That makes 3 × 50 = 150 strokes a second. The plastic saves all 150 for a fixed goal. If the goal moves, the printed lines stay behind. The beam can draw the goal in a new place each time. The programming guide suggests about 50 redraws a second to avoid flicker.',
      source: { kind: 'reference', label: 'Vectrex Programming, Screen updates', url: 'https://www.playvectrex.com/designit/chrissalo/screenupdates.htm' },
    }],
  },
  'storage-tube': {
    notes: [{
      kind: 'argue', ages: [11, 16], minutes: 6,
      subject: 'design', practice: 'Correcting a record',
      hook: 'When is it better to leave a wrong point visible?',
      pupil: 'The last point on your graph is wrong. You can draw a ring round the mistake and add the right point, or flash the screen and plot the lot again. Which would you do while taking readings? Would you make the same choice before showing the graph to someone else?',
      teacher: 'A ring uses the one edit the tube allows, adding a mark. It keeps the earlier readings in sight. Clearing the charge and plotting again costs time but leaves no stray point for a new reader to count. The decision turns on who knows what the ring means.',
    }],
  },
  'plasma-panel': {
    notes: [{
      kind: 'work', ages: [12, 15], minutes: 6,
      subject: 'maths', practice: 'Counting combinations',
      hook: 'How can 270 views of plants fit on 256 frames?',
      pupil: 'A PLATO terminal projects photos from behind clear glass. Orange dots on the glass can spell words. You have 90 plant photos. Each needs 3 versions, plain, leaf labelled and root labelled. Will 256 film frames hold them all? How many can you leave free by using the dots?',
      teacher: 'Photographing each version needs 90 × 3 = 270 frames. That leaves 14 without a place. Putting only the bare pictures on film uses 90 frames and leaves 166 free. The terminal can draw either label in glowing orange over the same photograph. The letters have to line up with the projected image.',
      source: { kind: 'paper', label: 'Kirby and others, Design of a Computer-Controlled, Random-Access Slide Projector Interface, Air Force Human Resources Laboratory (1975)', url: 'https://files.eric.ed.gov/fulltext/ED114073.pdf' },
    }],
  },
  'news-zipper': {
    notes: [{
      kind: 'argue', ages: [13, 18], minutes: 7,
      subject: 'history', practice: 'Weighing evidence for credit',
      hook: 'Who made news move round Times Square?',
      pupil: 'You can save just 1 object for a case called Moving News. Would you take a strip of punched paper from Bickley’s earlier machine or a metal letter from the Times sign? Choose the name to put beside it. What claim about Reilly would you be willing to print?',
      teacher: 'The strip gives Bickley a place for an earlier way of switching a moving sign. A metal letter singles out the method Cressman attributes to Wilde. The newspaper credited Reilly. Reporting that credit is defensible even if the case gives another person the lead. Neither object alone establishes who invented the whole sign.',
    }],
  },
  eggcrate: {
    notes: [{
      kind: 'guess', ages: [9, 14], minutes: 4, view: 'lamps',
      subject: 'maths', practice: 'Shapes that tile a plane',
      hook: 'Do round bulbs need round holes?',
      pupil: 'Draw the hole you expect around 1 round bulb. Choose Go close to the lamps. Count the sides of 1 hole. How many bulbs use the wall between 2 holes?',
      teacher: 'The name suggests round cups with gaps between them. The openings have straight sides. Follow the dark lines to a crossing where 4 cells meet. Each wall inside the grid serves 2 bulbs. A grid of square openings uses every corner and still keeps the light of each bulb separate.',
    }],
  },

  // Hall 3
  'led-display': {
    notes: [{
      kind: 'try', ages: [11, 16], minutes: 7,
      subject: 'physics', practice: 'Adding coloured light',
      hook: 'Find the colours hiding in a white phone screen.',
      kit: 'Phone in a sealed clear bag, stiff clear plastic, water, dropper',
      pupil: 'Away from the phone let 2 drops join on the plastic. Hold it level above a white part of the screen. Look down through the drop. Can you separate the colours by lifting the plastic slightly? Keep openings dry.',
      teacher: 'A curved drop magnifies the pattern of coloured dots or bars. Try a smaller drop, a different height or a coarser screen. Some dots stay too fine to resolve. White combines several colours. The stadium model uses separate lamps large enough to see up close. The phone may use filters over a backlight.',
      source: { kind: 'archive', label: 'Use a Drop of Water as Magnifying Glass, Science Buddies', url: 'https://www.sciencebuddies.org/stem-activities/water-drop-lens' },
      also: { kind: 'archive', label: 'Pixels, Pictures, and Phones, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/pixels-pictures-phones' },
    }, {
      kind: 'work', ages: [10, 15], minutes: 5,
      subject: 'maths', practice: 'Fractions of a set',
      hook: 'Could every blue lamp fail without changing the amber score?',
      pupil: 'Your amber score looks right. Each lit pixel has a red lamp, a green one and a blue one. What fraction of those lamps could be dead? How would you check?',
      teacher: 'Amber needs red and green. Every blue lamp could be dead, 1 in every 3. Light the whole board blue to check them. A score alone also leaves unlit spaces untested, so even more faults could hide there.',
      source: { kind: 'archive', label: 'Color Mixing with Red, Green, & Blue LEDs, Science Buddies', url: 'https://www.sciencebuddies.org/science-fair-projects/project-ideas/Elec_p038/electricity-electronics/color-mixing-with-red-green-blue-leds' },
    }],
  },
  oled: {
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      subject: 'design', practice: 'Reducing uneven wear',
      hook: 'Does moving a blue square by 1 pixel protect it?',
      pupil: 'A blue recording light is a square 8 pixels wide on a black OLED. You can move it sideways and back at regular intervals. Compare a jump of 1 pixel with a jump of 8. How far would you let it jump before the movement became distracting?',
      teacher: 'A tiny shift keeps the signal almost still but leaves 7 columns lit in both positions. Swapping with a whole empty square gives every blue pixel a rest for half the time if the intervals match. The signal now jumps its full width. Blue is the colour that wears first on this panel.',
    }],
  },
  'quantum-dot': {
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 7,
      subject: 'maths', practice: 'Volume and scale',
      hook: 'Cut a crystal smaller. Which way does its colour shift?',
      pupil: 'Yekimov studied crystals about 2 to 30 nanometres across. Imagine a cube of side 30 nanometres. How many cubes of side 2 nanometres could you cut from it? In the display, which way does the light shift as the crystals get smaller?',
      teacher: '30 ÷ 2 = 15 fit along each edge. That gives 15 × 15 × 15 = 3,375 small cubes with no waste. Smaller dots of the same material give bluer light. The sizes come from crystals in glass. They are not measurements of the display wells.',
      source: { kind: 'archive', label: 'The Nobel Prize in Chemistry 2023, Popular information', url: 'https://www.nobelprize.org/prizes/chemistry/2023/popular-information/' },
    }],
  },
  'transparent-display': {
    notes: [{
      kind: 'argue', ages: [10, 16], minutes: 5,
      subject: 'design', practice: 'Designing for changing light',
      hook: 'Can a window write in black by day and glow tonight?',
      pupil: 'A shop wants a black price on the glass in front of a white clock by day and a glowing price after closing. You may fit 1 pane and leave the shop dark at night. Which half of the brief would you give up? Explain what a black pixel would do to the clock.',
      teacher: 'A pane that blocks light can draw dark numbers over the white clock by day. It needs light behind it. A pane that adds light serves the night audience. Sending black just switches off its lamps and the white clock shows through. A shop that values an unobstructed view might choose the second pane even during the day.',
    }],
  },
  'flexible-display': {
    notes: [{
      kind: 'work', ages: [13, 18], minutes: 8,
      subject: 'maths', practice: 'Circumference and percentage change',
      hook: 'How much further round is the outside of a rolled screen?',
      pupil: 'Sony rolled a screen 0.08 mm thick round a cylinder of radius 4 mm. Trace 1 turn with your finger. How much longer is the path along the outside than along the inside? Give the difference in millimetres and as a percentage of the inside path.',
      teacher: 'The inner path is 2 × π × 4, about 25.13 mm. The outer radius is 4.08 mm. The extra distance is 2 × π × 0.08, about 0.50 mm. The paths differ by 0.08 ÷ 4 × 100 = 2%. The outside must go further. This compares paths, without telling us how much any layer stretches from flat.',
      source: { kind: 'paper', label: 'Nomoto and colleagues, Rollable OLED Display Driven by Organic TFTs, SID abstract via Crossref', url: 'https://api.crossref.org/works/10.1889/1.3621363' },
      also: { kind: 'press', label: 'Sony’s rollable OLED display can wrap around a pencil, Engadget (2010)', url: 'https://www.engadget.com/2010/05/26/sonys-rollable-oled-display-can-wrap-around-a-pencil-our-heart/' },
    }],
  },

  // Hall 4
  'grating-light-valve': {
    "notes": [
      {
        "kind": "work",
        "ages": [
          13,
          18
        ],
        "minutes": 5,
        "subject": "physics",
        "practice": "Comparing diffraction efficiency",
        "hook": "How much light escapes if you collect only one order?",
        "pupil": "The 1994 paper gives 42% of incoming light in each of 2 first diffraction orders for its example. Your design needs at least 60% of the incoming light. Can you collect just one of the orders? What would collecting both leave for losses in the rest of the optics?",
        "teacher": "One order supplies 42%. Both supply 84% in the paper's example. The remaining allowance is 84 minus 60, or 24 percentage points of the incoming light. It is not a measured efficiency for the museum model. The enlarged moving ribbons illustrate switching between reflection and diffraction.",
        "source": {
          "kind": "paper",
          "label": "Apte and others, Deformable Grating Light Valves for High Resolution Displays (1994)",
          "url": "https://transducer-research-foundation.org/technical_digests/HiltonHead_1994/hh1994_0001.pdf"
        }
      }
    ]
  },
  'camera-obscura': {
    notes: [{
      kind: 'try', ages: [10, 15], minutes: 10,
      subject: 'physics', practice: 'Light travelling in straight lines',
      hook: 'Raise a torch and watch its image fall.',
      kit: 'Cardboard tube 10 cm long, pierced foil, wax paper, 2 bands, battery torch',
      pupil: 'Fix foil over one end and paper over the other. Aim the hole at a torch 1 metre away in a dim room. Watch the paper as your partner raises the torch. Keep light out of eyes. Never aim at the sun.',
      teacher: 'Prepare a pinhole in the foil. Use a tube 5 to 8 cm across. The patch moves down. A line from the raised lamp through the hole reaches the lower part of the paper. Keep both ends taut. Shade the paper. Bring the torch closer if the patch is faint. This little chamber follows 1 light in place of a town and has no lens setting.',
      source: { kind: 'archive', label: 'Poking Fun at Light Rays, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/poking-fun-at-light-rays' },
    }],
  },
  'shadow-play': {
    notes: [{
      kind: 'try', ages: [9, 13], minutes: 7,
      subject: 'physics', practice: 'Light and shadows',
      hook: 'Give a shadow bird a twin, then make one disappear.',
      kit: '2 battery torches, white paper and a pencil',
      pupil: 'Can you give the bird a twin? Aim both torches at the paper, away from eyes. Hold the pencil upright between the lights and paper. Spread the torches apart until you see 2 shadows. From behind the torches, cover the left torch. Which shadow disappears?',
      teacher: 'In a dim room, a partner can hold the paper upright. The pencil plays the bird. The pencil blocks light from the left torch on its way to the right of the paper. Covering that torch therefore removes the right shadow. If the shadows merge, moving the pencil slightly away from the paper helps. The audience watches through cloth lit by 1 flame. Here pupils face the paper from the lamp side.',
      source: { kind: 'archive', label: 'Colored Shadows, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/colored-shadows' },
    }],
  },
  'magic-lantern': {
    notes: [{
      kind: 'argue', ages: [10, 16], minutes: 6,
      subject: 'art', practice: 'Movement and dissolving images',
      hook: 'How would you make a skeleton take off its skull?',
      pupil: 'Huygens drew a skeleton taking off its skull. You can give the skull a lever on a moving slide or fade between 2 lanterns, one showing the skull on the neck and one showing it in the hand. Which would you use to make the audience gasp? What happens halfway through?',
      teacher: 'A lever can carry a single solid skull through the air. A fade can put a pale skull in both places at once. That suits a ghost story. To keep the ribs still during the fade the projectionist must line up the enlarged skeletons from both lenses.',
    }],
  },
  'liquid-crystal': {
    notes: [{
      kind: 'try', ages: [12, 17], minutes: 7,
      subject: 'physics', practice: 'Polarised light',
      hook: 'Make a strip of clear tape light up.',
      kit: '2 polarising sheets, clear packing tape, clear sleeve, white paper',
      pupil: 'Overlap the filters above bright white paper. Turn one until the paper looks dark. Stick a diagonal strip of tape on the sleeve. Slide it between the filters. Can you light up just the strip? Turn the sleeve slowly.',
      teacher: 'Light can get through where the tape changes its polarisation. The strip can brighten or show colours against a dark field. Test the tape first as some brands give little change. Try another roll and check that the bare sleeve stays dark. Turning the sleeve moves the whole pattern. In the panel a voltage changes the liquid crystal between fixed filters.',
      source: { kind: 'archive', label: 'Polarized Light Mosaic, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/polarized-light-mosaic' },
    }],
  },
  'hidden-lcd': {
    notes: [{
      kind: 'try', ages: [10, 16], minutes: 4,
      subject: 'physics', practice: 'Polarised light',
      hook: 'Make a calculator display disappear with a turn of your wrist.',
      kit: 'LCD calculator and a polarising filter',
      pupil: 'Enter 8888. Cover half the display with the filter. Find the brightest position. Turn it slowly through 90 degrees. Can you make the covered half go dark while the uncovered digits stay clear? Keep the calculator intact.',
      teacher: 'Try another calculator if the contrast barely changes. The calculator already has a front filter. Turning an extra filter can block the light leaving the display. The museum screen lacks that front filter. There the loose filter reveals a picture on a white field. A further quarter turn reverses the contrast.',
      source: { kind: 'archive', label: 'Polarizing Filters, Science World', url: 'https://www.scienceworld.ca/resource/polarizing-filters/' },
    }],
  },
  micromirror: {
    notes: [{
      kind: 'work', ages: [12, 17], minutes: 7,
      subject: 'maths', practice: 'Binary numbers',
      hook: 'Get 8 shades from a mirror with just 2 positions.',
      pupil: 'You can give a mirror 3 instructions per picture. Each sends light into the lens or away from it. Try 3 equal time slots. How many different totals of light reach the screen? Can you make more shades, including black, by giving the slots lengths of 1, 2 and 4 ticks?',
      teacher: 'Equal slots give 4 totals, with 0, 1, 2 or 3 slots lit. Unequal slots give every total from 0 to 7 ticks. For 5 ticks send light to the lens for 4 and 1, and to the absorber for 2. That gives 8 levels with the same number of choices. Assume steady light, the same total picture time and instant flips.',
      source: { kind: 'archive', label: 'The Digital Micromirror Device: A Historic Mechanical Engineering Landmark, American Society of Mechanical Engineers (2008)', url: 'https://www.asme.org/wwwasmeorg/media/ResourceFiles/AboutASME/Who%20We%20Are/Engineering%20History/Landmarks/DMD_Brochure.pdf' },
    }],
  },
  'scanning-fiber': {
    notes: [{
      kind: 'try', ages: [12, 17], minutes: 6,
      subject: 'physics', practice: 'Resonance',
      hook: 'Find the beat that makes spaghetti swing furthest.',
      kit: 'Dry spaghetti and a pea sized ball of modelling clay',
      pupil: 'Stand a strand upright in your hand with clay on top. Keep it below shoulder height and away from faces. Move your hand a tiny distance sideways and back. Slowly change the beat. When does the tip swing widest? Stop before the strand bends far.',
      teacher: 'A small regular movement near the natural frequency builds a larger swing at the tip. If the beat is hard to find, gently move the tip aside 1 cm, let go and copy its rhythm. The clay makes the motion easy to follow. The display drives a bare fibre in 2 directions to make a spiral. Here the tip swings along a line.',
      source: { kind: 'archive', label: 'Spaghetti Resonance, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/spaghetti-resonance' },
    }],
  },
  'projection-mapping': {
    notes: [{
      kind: 'argue', ages: [11, 17], minutes: 6,
      subject: 'art', practice: 'Matching a projection to an object',
      hook: 'What happens when a filmed chair moves but its screen stays?',
      pupil: 'Imagine a white chair in Naimark’s filmed room. In the film someone pulls it out from the table. For the replay you have 1 real chair. Where would you fix it? Describe the moment when the projected pattern leaves the chair and say why you would keep that moment.',
      teacher: 'Start with the chair tucked in and the picture fits until the person moves it. The pattern then falls on whatever lies behind the missing chair. Put the chair at the final position and the film can end with the pattern settling into place. The same recorded movement can make an object seem to come apart or come together.',
    }],
  },

  // Hall 5
  'photochromic-paint': {
    "notes": [
      {
        "kind": "work",
        "ages": [
          11,
          16
        ],
        "minutes": 5,
        "subject": "physics",
        "practice": "Comparing exposure and fading times",
        "hook": "Which end of a written message disappears first?",
        "pupil": "UbiChromics images can last up to 16 minutes. Imagine you write the left word at minute 0 and the right word at minute 3. Both stay readable for exactly 16 minutes in your example. When does each disappear? Could you promise a real message lasts that long?",
        "teacher": "The left word disappears at minute 16 and the right at minute 19. The earlier exposure reaches its limit first. The model shows this sequence on an accelerated timescale. The paper reports an upper duration, not a promise for every surface, exposure or viewing condition.",
        "source": {
          "kind": "paper",
          "label": "Alkayyali and others, UbiChromics (2022)",
          "url": "https://doi.org/10.1145/3567714"
        }
      }
    ]
  },
  gyricon: {
    notes: [{
      kind: 'work', ages: [11, 14], minutes: 6,
      subject: 'physics', practice: 'Electric fields and rotation',
      hook: 'Can you erase a letter by switching off the power?',
      pupil: 'A Gyricon sheet starts white. An electric field flips beads to show a black X. You lift the electrode. What stays on the sheet and why? Now reverse the field to erase the X. Trace the path of a black half. How far has the bead turned in all?',
      teacher: 'The X stays black when the electrode lifts. A field turns the differently charged halves of each bead. Removing the field leaves them in place. Reversing it brings white back to the front and erases the X. Each complete flip takes half a turn. The total travel is 2 × 180 = 360 degrees, even if a bead turns back along the same path. The beads outside the X stay still.',
      source: { kind: 'press', label: 'The Future of Electronic Paper, interview with Nicholas Sheridon and photograph of the X', url: 'https://thefutureofthings.com/3081-the-future-of-electronic-paper/' },
      also: { kind: 'paper', label: 'Sheridon and colleagues, The Gyricon rotating ball display, abstract via Crossref', url: 'https://api.crossref.org/works/10.1889/1.1985284' },
    }],
  },
  'electrophoretic-ink': {
    notes: [{
      kind: 'argue', ages: [10, 15], minutes: 7,
      subject: 'design', practice: 'Planning for a power failure',
      hook: 'What price stays on the shelf if the battery dies?',
      pupil: 'Your shelf label must change from £8 to £5. You can send the new price straight away or first send a blank page that brings white pigment to the top of every capsule. Suppose the battery fails. Which order would you choose? Name a moment when your choice could go wrong.',
      teacher: 'If the battery dies after a blank page, the shelf shows no price. That avoids displaying £8 but leaves the shopper guessing. Sending £5 directly needs only 1 message and avoids a deliberate blank page. If power fails before that message arrives, the particles stay put and £8 still looks valid. Neither choice helps if the battery dies before either message.',
    }],
  },
  electrowetting: {
    notes: [{
      kind: 'work', ages: [11, 16], minutes: 5,
      subject: 'maths', practice: 'Testing proportionality',
      hook: 'Does a faster voltage rise move the oil twice as fast?',
      pupil: 'Water pushes oil aside in a pixel 150 micrometres across. A test doubled the rate of voltage rise. The response time fell from 1.73 to 0.96 milliseconds. Would you promise that doubling the rate halves the time?',
      teacher: 'Half of 1.73 is 0.865 milliseconds. The oil took 0.095 milliseconds longer than that. The researchers raised the voltage by 0.2 then 0.4 volts per millisecond in separate tests. Even faster rises of 0.9 and 1.4 both gave 0.58 milliseconds. A faster rise did not always buy a faster response.',
      source: { kind: 'paper', label: 'Tian and Bai, A Combined Pulse Driving Waveform With Rising Gradient for Improving the Aperture Ratio of Electrowetting Displays, tables 2 and 3 (2021)', url: 'https://www.frontiersin.org/journals/physics/articles/10.3389/fphy.2021.709151/full' },
    }],
  },
  'interferometric-modulator': {
    notes: [{
      kind: 'try', ages: [12, 17], minutes: 9,
      subject: 'physics', practice: 'Interference of light',
      hook: 'Watch colours move as a soap film gets thinner.',
      kit: 'Small black plastic pot with a smooth rim, saucer, white paper, washing up liquid, water',
      pupil: 'In the saucer mix 1 part liquid with 10 parts water for a thin film. Dip the rim. Turn the opening sideways above brightly lit paper. Where do you see colour fade first? Keep liquid away from eyes. Wash hands afterwards.',
      teacher: 'Look for moving bands and a dark patch near the top as the film drains. Dip again if it bursts. Tilt it to catch light from the paper. Reflections from the 2 faces of the film interfere. Here gravity changes the thickness. The display moves a mirror electrically and its smallest gap favours ultraviolet light.',
      source: { kind: 'archive', label: 'Soap Film on a Can, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/soap-film-on-can' },
    }],
  },
  electrochromic: {
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      subject: 'design', practice: 'Timing a change of signal',
      hook: 'Can a slow change from 2 to 5 accidentally show 8?',
      pupil: 'Sketch a 2 and a 5 using the 7 printed bars. Your label has to change from 2 to 5. The bars take seconds to clear or darken. Would you start both changes together or wait for the old sides to clear first? What might a passing reader see?',
      teacher: 'Changing together saves time. If the old sides are still dark when the new ones appear, all 7 bars may show an 8. Clearing the old sides first leaves just the horizontal bars. That takes longer but gives a reader a reason to wait. The 8 is a possible reading during a change, not a promised frame of the model.',
    }],
  },
};
