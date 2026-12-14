import type { Lesson } from './class';

export const early: Record<string, Lesson> = {
  // Hall 1
  'split-flap': {
    topic: 'memory',
    link: 'The flaps hold the time in print, but you can hear a change without looking at the board.',
    notes: [{
      kind: 'argue', ages: [10, 15], minutes: 5,
      pupil: 'Boston planned to play the old flap sound when its new electronic board changed. Imagine adding the seconds from this clock to the departures board. Which changes would you give a clatter? What could a passenger with their back to the board safely conclude from a minute of silence?',
      teacher: 'Keeping the sound for every change gives a regular tick. Silence could warn that the clock has stopped updating. Saving the sound for changes to departures gives people a reason to turn round. A minute of silence then fits both an unchanged timetable and a broken board.',
    }],
  },
  'flip-disc': {
    topic: 'fields',
    link: 'Each yellow dot along the bottom stays put after the pulse that turned it over.',
    notes: [{
      kind: 'argue', ages: [11, 16], minutes: 6,
      pupil: 'At the minute change the seconds row is all yellow. Would you flip the whole row back to black at once, or undo the last flip each second until the row is empty? A passenger arrives when only the left quarter is yellow. Can they tell how much of the minute is left?',
      teacher: 'Clearing the row costs a pulse per disc on top of filling it. It gives a stranger a consistent scale. A quarter full means about 45 seconds left. Filling in one minute and emptying in the next saves the clearing pulses. The same pattern could then mean about 15 seconds left. Watching which way the boundary moves resolves the doubt.',
    }],
  },
  'water-curtain': {
    topic: 'speed',
    link: 'The bottom row of a falling digit gets a head start as it leaves the valves.',
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 8,
      pupil: 'Freeze a falling 3 in a photograph. Suppose its horizontal bars have fallen for 0.5, 0.3 and 0.1 seconds. From rest, ignoring air, a drop falls 490 × t² centimetres in t seconds. Are the bars equally spaced? To centre the middle bar in this photograph, would you release it earlier or later?',
      teacher: 'Half of 980 cm per second squared gives the factor 490. From rest the average speed is half the final speed. 490 × 0.5² gives 122.5 cm. The others fall 44.1 and 4.9 cm. The gaps are 78.4 and 39.2 cm. Halfway between the outer bars is 63.7 cm below the valves. The middle drops need longer to fall, so open their valves earlier. This centres the bar for just that instant.',
      source: { kind: 'reference', label: 'Free Falling Object, NASA Glenn Research Center', url: 'https://www.grc.nasa.gov/www/k-12/VirtualAero/BottleRocket/airplane/ffall.html' },
    }],
  },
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
  'shape-display': {
    topic: 'motion',
    link: 'The pins move up and down as the red ball travels sideways across the table.',
    notes: [{
      kind: 'try', ages: [9, 14], minutes: 5,
      kit: 'A hardback book and 2 empty cardboard tubes',
      pupil: 'Play the part of the pins. Rest both tubes parallel to the spine on the closed book. Lift the spine slightly. Can you start the tubes rolling in opposite directions from rest just by tilting the book? Work over the desk. Catch both tubes.',
      teacher: 'Both roll away from the raised edge. Use round tubes without dents and leave a gap between them. Tilting a flat book gives both the same downhill direction. The inFORM pins can make a slope under a ball. A ridge of taller pins between the tubes could give each its own downhill direction. Gravity does the rolling in both cases.',
      source: { kind: 'paper', label: 'inFORM: Dynamic Physical Affordances and Constraints through Shape and Object Actuation', url: 'https://trackr-media.tangiblemedia.org/publishedmedia/Papers/527-inFORM%20Dynamic%20Physical%20Affordances/Published/PDF' },
    }],
  },
  'braille-display': {
    topic: 'memory',
    link: 'Several cells in the line of raised dots carry signs that are easy to miss when counting the digits of the time.',
    notes: [{
      kind: 'work', ages: [10, 15], minutes: 6,
      pupil: 'Can you fit a start and finish time side by side on the 20 cells of a VersaBraille? Leave 1 blank between them. Follow this model. Each pair of digits needs a number sign first. Each sign, digit and colon takes 1 cell. Try 09:12:45 and 09:13:05. What if only the finish shows seconds?',
      teacher: 'Each full time takes 6 digits, 3 signs and 2 colons. Together they need 11 + 1 + 11 = 23 cells. Dropping the starting seconds saves 4 cells including a sign and a colon. The 19 cells fit but a reader can no longer tell that the event lasted just 20 seconds. The code here follows the museum clock.',
      source: { kind: 'archive', label: 'VersaBraille System, Museum of the American Printing House for the Blind', url: 'https://sites.aph.org/museum-virtual-exhibit/vex2/286E106F-D949-4BC7-9205-236819347798.htm' },
    }],
  },
  'drone-show': {
    topic: 'perspective',
    link: 'The same lights form a flat clock face and a globe with lights on the far side.',
    notes: [{
      kind: 'argue', ages: [10, 16], minutes: 5,
      pupil: 'The crowd stands on opposite sides of the field. A television camera looks over one stand. You have time for just 1 formation at the opening of a night race. Will the 300 aircraft write the start time of 21:05 or make a turning globe? Decide who gets the better view.',
      teacher: 'The clock can give the broadcast a precise time if the digits face the camera. Across the field the digits appear in reverse order and the shapes are reflected too. The globe gives both stands a round outline at the same moment but leaves viewers to find the time elsewhere.',
    }],
  },

  // Hall 2
  'cathode-ray-tube': {
    topic: 'fields',
    link: 'Coils steer the beam across the screen, but in a colour tube each beam also has to get through a metal mask.',
    notes: [{
      kind: 'work', ages: [13, 17], minutes: 6,
      pupil: 'Treat the 15% open mask as a sieve for an even shower of electrons. For every 300 electrons you want to reach the coloured dots, how many must arrive at the mask? Suppose you double the beam current. Does that improve the fraction getting through? Where does the extra energy go?',
      teacher: '300 ÷ 0.15 = 2,000 electrons arrive. The metal stops 1,700. At twice the current in the same time, 600 pass and 3,400 hit metal. The fraction stays at 15%. More energy reaches the screen and more heats the mask. This estimate assumes an even spread over holes and metal. Open area alone cannot tell us the exact current in a working tube.',
      source: { kind: 'reference', label: 'Shadow mask (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Shadow_mask' },
    }],
  },
  'neon-sign': {
    topic: 'gas',
    link: 'Each stroke of the clock is a separate glass tube that lights along its whole length.',
    notes: [{
      kind: 'argue', ages: [11, 16], minutes: 6,
      pupil: 'A cinema needs a neon sign for screen 1 or 7. Both use the same right side. Only 7 needs the top. Would you order a long tube down the right and a short one across the top, or pay for all 7 tubes of a clock digit? What if screen 3 opens?',
      teacher: 'The pair gives exactly the choices the theatre needs today. Either way the right side stays lit while the top switches. A 3 needs the middle and bottom strokes as well. The full set can already do that. There is also a case for ordering just those extra strokes now if the theatre knows its plans.',
    }],
  },
  'colour-wheel-television': {
    topic: 'symmetry',
    link: 'The spokes divide the filter wheel into equal angles around its hub.',
    notes: [{
      kind: 'guess', ages: [10, 16], minutes: 4, view: 'set',
      pupil: 'The tube has just shown the red part of a picture. How much of a turn before another red filter reaches the screen? Make your prediction. Choose Watch it at speed. Follow a spoke across the hub to check what colour sits opposite each filter.',
      teacher: 'A whole turn seems likely if you picture 1 filter of each colour. Count the 6 spaces between the spokes. Opposite sectors have the same tint. A half turn brings red back, so the wheel offers 2 complete colour sequences per turn.',
    }],
  },
  'vector-display': {
    topic: 'speed',
    link: 'The ball leaves a trail on the clock face while the beam spends time drawing each stroke.',
    notes: [{
      kind: 'argue', ages: [10, 15], minutes: 5,
      pupil: 'You want to mark a goal on a black and white Vectrex screen. Would you draw a net of bright lines with the beam or put a patch of red plastic over the goal? A white ball must cross the goal line. What would change about the ball itself?',
      teacher: 'A red patch colours the ball as soon as its light passes through the plastic. That can signal a goal without adding strokes to each redraw. A drawn net lets the ball stay white and the goal move, at the cost of more lines to trace. A crowded drawing can flicker.',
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
  'plasma-panel': {
    topic: 'gas',
    link: 'The orange writing on the classroom panel is made of glowing gas cells on glass that can also show a photograph from behind.',
    notes: [{
      kind: 'work', ages: [10, 15], minutes: 6,
      pupil: 'For each of 90 plant photographs you want a bare picture, one with a leaf labelled and one with a root labelled. The PLATO projector takes 256 pictures on 1 sheet of film. Can you fit the collection? What job would you give the orange dots on the glass?',
      teacher: 'Photographing each version needs 90 × 3 = 270 frames. That leaves 14 without a place. Putting only the bare pictures on film uses 90 frames and leaves 166 free. The terminal can draw either label in glowing orange over the same photograph. The letters have to line up with the projected image.',
      source: { kind: 'paper', label: 'Kirby and others, Design of a Computer-Controlled, Random-Access Slide Projector Interface, Air Force Human Resources Laboratory (1975)', url: 'https://files.eric.ed.gov/fulltext/ED114073.pdf' },
    }],
  },
  'news-zipper': {
    topic: 'motion',
    link: 'Metal letters move past brushes indoors while a headline appears to travel round the building outside.',
    notes: [{
      kind: 'argue', ages: [13, 18], minutes: 7,
      pupil: 'You can save just 1 object for a case called Moving News. Would you take a strip of punched paper from Bickley’s earlier machine or a metal letter from the Times sign? Choose the name to put beside it. What claim about Reilly would you be willing to print?',
      teacher: 'The strip gives Bickley a place for an earlier way of switching a moving sign. A metal letter singles out the method Cressman attributes to Wilde. The newspaper credited Reilly. Reporting that credit is defensible even if the case gives another person the lead. Neither object alone establishes who invented the whole sign.',
    }],
  },
  eggcrate: {
    topic: 'resolution',
    link: 'Black walls divide the scoreboard into separate points of light, each with a round bulb inside.',
    notes: [{
      kind: 'guess', ages: [9, 14], minutes: 4, view: 'lamps',
      pupil: 'You are sitting well to one side of the scoreboard. Can you still see the whole round face of every bulb? Sketch the outline you expect for an unlit bulb. Choose Go close to the lamps. Look for a straight edge cutting across the glass.',
      teacher: 'A common prediction is a full circle because the bulbs are round. Look at the bulbs on the left. A wall hides the right edge of the glass. The dividers that keep neighbouring dots separate also block part of the view from the side.',
    }],
  },

  // Hall 3
  'led-display': {
    topic: 'colour',
    link: 'The amber digits and the rainbow below them draw on different combinations of the same lamps.',
    notes: [{
      kind: 'argue', ages: [10, 15], minutes: 5,
      pupil: 'Your stadium clock must show team colours at the final whistle. At half time you have 1 second to test the blue lamps. Would you turn the amber score blue or flash the whole tile blue? The score is 1 to 1. Where might a fault hide?',
      teacher: 'Turning the digits blue keeps the score visible. It tests only the narrow strokes of the 1s. A failed blue lamp elsewhere could go unnoticed all match because amber uses red and green. Lighting every blue lamp tests even the spaces between strokes but takes the score away for a second.',
    }],
  },
  oled: {
    topic: 'circuits',
    link: 'Black parts of the picture disappear in the dark because those pixels stay off.',
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      pupil: 'A blue square marks a recording in progress. It is 8 pixels wide on a black OLED screen. To spread the wear you can move it 1 pixel sideways and back, or swap the blue square with the black space beside it. Which would you choose for someone watching for that signal?',
      teacher: 'A tiny shift keeps the signal almost still but leaves 7 columns lit in both positions. Swapping with a whole empty square gives every blue pixel a rest for half the time if the intervals match. The signal now jumps its full width. Blue is the colour that wears first on this panel.',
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
  'quantum-dot': {
    topic: 'colour',
    link: 'The crystals in the red well are larger than those in the green well even though the lamps below both are blue.',
    notes: [{
      kind: 'work', ages: [14, 18], minutes: 7,
      pupil: 'Yekimov found crystals about 2 to 30 nanometres across in different glasses. Imagine growing them as cubes. You have enough material for 1 cube of side 30 nanometres. Could you make 100 of side 2 instead? If you used up all the material making tiny crystals, would that restore the original colour?',
      teacher: '30 ÷ 2 = 15 small cubes fit along each edge. There is material for 15 × 15 × 15 = 3,375, assuming none is lost. The size of each crystal matters. The same total amount in smaller crystals can give a different colour. These sizes come from the glass experiments. They are not measurements of the museum pixel.',
      source: { kind: 'archive', label: 'The Nobel Prize in Chemistry 2023, Popular information', url: 'https://www.nobelprize.org/prizes/chemistry/2023/popular-information/' },
    }],
  },
  'transparent-display': {
    topic: 'shadow',
    link: 'The bright figures on the glass fade against the clock behind them when daylight enters the shop.',
    notes: [{
      kind: 'argue', ages: [10, 16], minutes: 5,
      pupil: 'A shop wants a black price on the glass in front of a white clock by day and a glowing price after closing. You may fit 1 pane and leave the shop dark at night. Which half of the brief would you give up? Explain what a black pixel would do to the clock.',
      teacher: 'A pane that blocks light can draw dark numbers over the white clock by day. It needs light behind it. A pane that adds light serves the night audience. Sending black just switches off its lamps and the white clock shows through. A shop that values an unobstructed view might choose the second pane even during the day.',
    }],
  },
  'flexible-display': {
    topic: 'materials',
    link: 'The sheet curves in opposite directions on its way out of the roller, putting each face on the outside in turn.',
    notes: [{
      kind: 'work', ages: [13, 18], minutes: 8,
      pupil: 'AUO made electronic paper that could bend to a radius of 100 mm. Imagine you wrap a longer sheet once round that roller. Its outer face is 0.2 mm further from the axle. How much further must that face reach? Would doubling the roller radius halve the extra length or the percentage difference?',
      teacher: 'A circle measures 2 × π × radius. The extra length is 2 × π × 0.2, about 1.26 mm on either roller. Compared with the inner path of 628 mm or 1,257 mm that is about 0.2% or 0.1%. The percentage halves. This compares paths on an imaginary sheet. It gives no safe bend limit for the museum screen.',
      source: { kind: 'reference', label: 'Rollable display (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Rollable_display' },
    }],
  },

  // Hall 4
  'camera-obscura': {
    topic: 'shadow',
    link: 'The town appears above the sky on the paper wall opposite the hole.',
    notes: [{
      kind: 'try', ages: [10, 15], minutes: 10,
      kit: 'Cardboard tube, foil pierced by a teacher, tracing paper, 2 elastic bands, battery torch',
      pupil: 'Secure foil over one end and paper over the other. In a dim room aim the hole at the torch a metre away. Watch the paper as your partner raises the torch. Keep the beam away from eyes. Never aim at the sun.',
      teacher: 'The bright patch moves down. A line from the raised lamp through the hole reaches the lower part of the paper. Keep both ends taut and cup your hands round the paper to shade it. Bring the torch closer if the patch is faint. This little chamber follows 1 light in place of a town and has no lens setting.',
      source: { kind: 'archive', label: 'Poking Fun at Light Rays, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/poking-fun-at-light-rays' },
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
  'magic-lantern': {
    topic: 'lenses',
    link: 'The lantern lens turns the painted slide upside down again and enlarges the clock on the wall.',
    notes: [{
      kind: 'argue', ages: [10, 16], minutes: 6,
      pupil: 'Huygens drew a skeleton taking off its skull. You can give the skull a lever on a moving slide or fade between 2 lanterns, one showing the skull on the neck and one showing it in the hand. Which would you use to make the audience gasp? What happens halfway through?',
      teacher: 'A lever can carry a single solid skull through the air. A fade can put a pale skull in both places at once. That suits a ghost story. To keep the ribs still during the fade the projectionist must line up the enlarged skeletons from both lenses.',
    }],
  },
  'liquid-crystal': {
    topic: 'polarisation',
    link: 'The panel pulls apart to show the filters on either side of the layer that controls which light gets through.',
    notes: [{
      kind: 'try', ages: [12, 17], minutes: 7,
      kit: '2 polarising sheets, clear packing tape, clear sleeve, white paper',
      pupil: 'Overlap the filters above bright white paper. Turn one until the paper looks dark. Stick a diagonal strip of tape on the sleeve. Slide it between the filters. Can you light up just the strip? Turn the sleeve slowly.',
      teacher: 'Light can get through where the tape changes its polarisation. The strip can brighten or show colours against a dark field. Test the tape first as some brands give little change. Try another roll and check that the bare sleeve stays dark. Turning the sleeve moves the whole pattern. In the panel a voltage changes the liquid crystal between fixed filters.',
      source: { kind: 'archive', label: 'Polarized Light Mosaic, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/polarized-light-mosaic' },
    }],
  },
  micromirror: {
    topic: 'reflection',
    link: 'Each enlarged mirror in the seconds display tips to one of just 2 angles.',
    notes: [{
      kind: 'work', ages: [12, 17], minutes: 7,
      pupil: 'You can give a mirror 3 instructions per picture. Each sends light into the lens or away from it. Try 3 equal time slots. How many different totals of light reach the screen? Can you make more shades, including black, by giving the slots lengths of 1, 2 and 4 ticks?',
      teacher: 'Equal slots give 4 totals, with 0, 1, 2 or 3 slots lit. Unequal slots give every total from 0 to 7 ticks. For 5 ticks send light to the lens for 4 and 1, and to the absorber for 2. That gives 8 levels with the same number of choices. Assume steady light, the same total picture time and instant flips.',
      source: { kind: 'archive', label: 'The Digital Micromirror Device: A Historic Mechanical Engineering Landmark, American Society of Mechanical Engineers (2008)', url: 'https://www.asme.org/wwwasmeorg/media/ResourceFiles/AboutASME/Who%20We%20Are/Engineering%20History/Landmarks/DMD_Brochure.pdf' },
    }],
  },
  'scanning-fiber': {
    topic: 'speed',
    link: 'The tip draws a widening spiral as its small support drives it at its natural rate of vibration.',
    notes: [{
      kind: 'try', ages: [12, 17], minutes: 6,
      kit: 'Dry spaghetti and a pea sized ball of modelling clay',
      pupil: 'Stand a strand upright in your hand with clay on top. Keep it below shoulder height and away from faces. Move your hand a tiny distance sideways and back. Slowly change the beat. When does the tip swing widest? Stop before the strand bends far.',
      teacher: 'A small regular movement near the natural frequency builds a larger swing at the tip. If the beat is hard to find, gently move the tip aside a little, let go and copy its rhythm. The clay makes the motion easy to follow. The display drives a bare fibre in 2 directions to make a spiral. Here the tip swings along a line.',
      source: { kind: 'archive', label: 'Spaghetti Resonance, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/spaghetti-resonance' },
    }],
  },
  'projection-mapping': {
    topic: 'perspective',
    link: 'The patches of colour fit the white solids when seen from the projector on its tripod.',
    notes: [{
      kind: 'argue', ages: [11, 17], minutes: 6,
      pupil: 'Imagine a white chair in Naimark’s filmed room. In the film someone pulls it out from the table. For the replay you have 1 real chair. Where would you fix it? Describe the moment when the projected pattern leaves the chair and say why you would keep that moment.',
      teacher: 'Start with the chair tucked in and the picture fits until the person moves it. The pattern then falls on whatever lies behind the missing chair. Put the chair at the final position and the film can end with the pattern settling into place. The same recorded movement can make an object seem to come apart or come together.',
    }],
  },

  // Hall 5
  gyricon: {
    topic: 'fields',
    link: 'A field turns the black and white beads in their pockets of oil to write the seconds.',
    notes: [{
      kind: 'argue', ages: [13, 18], minutes: 7,
      pupil: 'Your case holds a sheet of Gyricon and a patent drawing of a spinning disc for making beads from black and white wax. The heading has room for 1 date. Would you choose the 1970s or 1993? Write a heading that gives credit without making the sheet and the drawing the same age.',
      teacher: 'The 1970s fit a heading about the turning sheet if it attributes the account to Sheridon. A heading about making the beads can use the 1993 patent and name Crowley, Richley and Sheridon. A dated method of making beads does not date the first sheet. Neither date alone establishes when the particular objects in the case were made.',
      source: { kind: 'press', label: 'The Future of Electronic Paper, an interview with Nicholas Sheridon, The Future of Things', url: 'https://thefutureofthings.com/3081-the-future-of-electronic-paper/' },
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
  electrowetting: {
    topic: 'materials',
    link: 'The oil that covered the white floor gathers in a corner when water spreads across the cell.',
    notes: [{
      kind: 'argue', ages: [11, 16], minutes: 5,
      pupil: 'Suppose the blue oil always gathers in the same corner of each cell. You can print a white triangle on the lid to hide it. Would you do that for a page of blue writing on white paper? Think about a triangle in the middle of a thick blue stroke.',
      teacher: 'A small white cover can hide the blue drop when the cell should look white. That cleans up the spaces between letters. When the oil spreads again the triangle stays white. Leaving the corner uncovered gives the blue stroke its full area but leaves blue specks in the background.',
    }],
  },
  'interferometric-modulator': {
    topic: 'waves',
    link: 'The mirrors behind the glass move to change the gap between the surfaces that reflect light.',
    notes: [{
      kind: 'try', ages: [12, 17], minutes: 9,
      kit: 'Small black plastic pot with a smooth rim, saucer, white paper, washing up liquid, water',
      pupil: 'In the saucer mix 1 part liquid with 10 parts water for a thin film. Dip the rim. Turn the opening sideways above brightly lit paper. Where do you see colour fade first? Keep liquid away from eyes. Wash hands afterwards.',
      teacher: 'Look for moving bands and a dark patch near the top as the film drains. Dip again if it bursts. Tilt it to catch light from the paper. Reflections from the 2 faces of the film interfere. Here gravity changes the thickness. The display moves a mirror electrically and its smallest gap favours ultraviolet light.',
      source: { kind: 'archive', label: 'Soap Film on a Can, Exploratorium Teacher Institute', url: 'https://www.exploratorium.edu/snacks/soap-film-on-can' },
    }],
  },
  electrochromic: {
    topic: 'circuits',
    link: 'Each printed bar takes time to gain or lose colour as the circuit moves ions into or out of the film.',
    notes: [{
      kind: 'argue', ages: [12, 17], minutes: 6,
      pupil: 'Sketch a 2 and a 5 using the 7 printed bars. Your label has to change from 2 to 5. The bars take seconds to clear or darken. Would you start both changes together or wait for the old sides to clear first? What might a passing reader see?',
      teacher: 'Changing together saves time. If the old sides are still dark when the new ones appear, all 7 bars may show an 8. Clearing the old sides first leaves just the horizontal bars. That takes longer but gives a reader a reason to wait. The 8 is a possible reading during a change, not a promised frame of the model.',
    }],
  },
};
