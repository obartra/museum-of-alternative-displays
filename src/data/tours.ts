import { trailById, type Trail } from './trails';

/**
 * A guided tour is a story told along a trail: a few words before the first stop, a passage at each stop and a
 * few words at the end. It is written to be spoken, so the sentences are short and the years are in figures.
 * It adds no facts to the labels. Everything in it is on the label of the piece it is told at, and has its
 * source there. What the tour adds is the thread from one stop to the next.
 *
 * A stop has three paragraphs. The first says what to look at, and the guide leaves a silence after it for the
 * looking. The second is about the people: one person or one pair, and one year. Where the plate on the block
 * names someone else or another year, the guide says why. The third hands over to the next stop.
 *
 * `parts` begins with `start`, ends with `end`, and has one part for each stop of the trail, in order, under
 * the id of the piece. The check holds it to that.
 */
/**
 * Where the tour stands the visitor in the walk, for a stop whose usual place in front of the block is too far
 * back to show what the guide points at. `wide` is how much of the block's width to fill the picture with, in
 * metres: the block is 2.2 across, and less than that is a nearer look. `aim` is how far above the top of the block
 * to look, in metres.
 */
export interface Stand { wide?: number; aim?: number }
/**
 * One part of a tour. `who` names the people a stop is about, as the label spells them: the walk shows them in a
 * corner of the picture while the guide speaks, with a portrait where there is one.
 */
export interface TourPart { id: string; title: string; text: string[]; stand?: Stand; who?: string[] }
export interface Tour {
  id: Trail['id']; title: string; lead: string; parts: TourPart[];
  /** Not announced yet: no page links to it. Its own address opens it, and from then on that visitor is shown the rest. */
  draft?: boolean;
}

export const tours: Tour[] = [
  {
    id: 'women',
    title: 'Women in the museum',
    lead: 'A guided walk through all seven halls. Seventeen displays, from braille pins to a room of screens, each with at least one woman on its label.',
    parts: [
      { id: 'start', title: 'Before the first stop', text: [
        'Welcome to the museum. Follow the green line on the floor through all seven halls. At seventeen displays, we will meet women who found different ways to make a picture, and women who found new things to do with one.',
        'The tour waits at each stop. Press the key for the next stop when you are ready. The first is the braille display in hall 1, where the picture is made of pins.',
      ] },
      { id: 'braille-display', title: 'Read by touch', stand: { wide: 2.1, aim: 0.2 }, who: ['Andrée Tretiakoff'], text: [
        'This display is read by touch. Rows of pins rise and fall to spell a line of braille. The model is spelling the time. Watch the cells on the right. They change every second.',
        'Under each dot is a thin piezoelectric reed that bends when a voltage reaches it. Its free end lifts the pin. Andrée and Oleg Tretiakoff applied for a United States patent in 1975, and it was granted in 1977. It claims priority from a French filing of August 1974.',
        'It is the only piece in the museum that needs no light at all. Stay in hall 1 for the ferrofluid display, where drops of liquid make the picture.',
      ] },
      { id: 'ferrofluid-display', title: 'A liquid that moves', who: ['Sachiko Kodama', 'Minako Takeno'], text: [
        'Watch the clock. Its dark dots are drops of liquid containing tiny magnetic particles, suspended in a clear liquid. Every 12 seconds the dots slide along the rows, and a fresh clock enters from the left.',
        'A rotating magnetic field moves the drops along metal tracks. The plate names the inventors of an IBM patent of 1976. But a magnetic liquid can be more than a way to make a picture. In 2000 Sachiko Kodama and Minako Takeno began work together on an interactive installation called Protrude, Flow. Instead of forming a clock, the liquid rises into shapes that respond to sound.',
        'The pins and the drops both move. Next is the cathode ray tube in hall 2, where a beam draws the picture. The woman there is on no patent for that invention: a news agency recorded her part.',
      ] },
      { id: 'cathode-ray-tube', title: 'A beam that draws', who: ['Elma Farnsworth'], text: [
        'Look at the screen. The bright band moving down it is where one beam of electrons has just drawn its lines. The model slows it about 75 times. From the side you can see the copper coils that steer the beam.',
        'The plate on the block names Ferdinand Braun, who built his cathode ray tube in Strasbourg in 1897. Thirty years later, in San Francisco, the team of Philo Farnsworth sent a television picture made entirely by electronics. A California historical landmark calls it the first all-electronic television image. Elma Farnsworth, known as Pem, was on that team. She kept the logbooks, made technical drawings and welded parts of the tubes. Her face was among the first that the system sent. We know it because the Associated Press reported it, citing the historian Donald G. Godfrey.',
        'In hall 1, pins and drops moved to make pictures. Here one beam draws the whole picture. Next is the MicroLED wall in hall 3, where the picture is made of tiny lamps.',
      ] },
      { id: 'microled', title: 'A question at dinner', who: ['Jingyu Lin'], text: [
        'The wall in front of you is made of LEDs, each too small to see. One tile is out and leans against the stand, with the suction lifter still on it. A wall like this is repaired one square at a time.',
        'Jingyu Lin and Hongxing Jiang are physicists. By their own account, their team at Kansas State University saw blue light from a microLED in August 1999. They published it in 2000. They are also a married couple, and the idea began as a question at their dinner table: what would happen to an LED shrunk to thousandths of a millimetre?',
        'Stay in hall 3. The next stop, the quantum-dot display, works with crystals far smaller than these lamps.',
      ] },
      { id: 'quantum-dot', title: 'Colour from size', stand: { wide: 1.6, aim: 0.45 }, who: ['Vicki Colvin'], text: [
        'This is one pixel, cut open and greatly enlarged. Blue light rises from the lamps on the board. In the left well, large crystals turn it red. In the middle well, small ones turn it green. The right well has no crystals, and the blue passes through. For crystals of the same material, size alone sets the colour.',
        'The crystals are called quantum dots. Most screens use them as this model does, to turn blue light into red and green. In 1994, at Berkeley, Vicki Colvin and two colleagues took another route. They made a layer of dots glow by passing a current through it. Colvin\'s name stands first on the 1994 paper.',
        'The cathode ray tube, the LED wall and this pixel all make their own light. In hall 4 the sun, a lamp or a laser makes the light, and the display shapes it. Go to the shadow play, where the lamp is a flame behind a cloth.',
      ] },
      { id: 'shadow-play', title: 'A flame and a cloth', who: ['Lotte Reiniger'], text: [
        'Look at the cloth. A flame burns behind it, and three flat figures stand between the flame and the cloth: a tree, a deer and a bird. What you see are their shadows. Watch the bird. When it flies towards the lamp, its shadow grows and its edge goes soft.',
        'Nobody knows who first did this. It is recorded in Java and in China about a thousand years ago, and it is performed today. Holes cut through a figure let the light pass and draw an eye or a feather inside the shadow. In Germany, Lotte Reiniger cut figures from black card and filmed them a frame at a time. Her 1926 film, The Adventures of Prince Achmed, is the oldest surviving animated feature. She directed it and made its silhouettes. Stay a minute: the cloth plays a second act in her manner.',
        'The first stop needed no light at all. This one needs only a flame. The next stop, in this hall, draws with a beam of light. Go to the scanned laser.',
      ] },
      { id: 'scanned-laser', title: 'Drawing with a laser', who: ['Elsa Garmire'], text: [
        'Follow the beams from left to right. Three lasers merge into one white beam. Two rapidly tilting mirrors steer it, and your eye joins the moving dot into a drawing on the wall.',
        'The plate names Joseph Ostoja-Kotkowski, who staged an early laser show in Adelaide in 1968. Elsa Garmire, a physicist at the California Institute of Technology, made laser images. The filmmaker Ivan Dryer filmed them from late 1970. They helped start the company that made Laserium, and Garmire was its first president. Laserium opened at Griffith Observatory in Los Angeles in 1973.',
        'In hall 2 a beam of electrons drew the picture inside a tube. This beam is light, and it needs no tube. It can draw on a wall or a dome. A few steps on, in the same hall, a picture is cut to fit a set of white plaster shapes.',
      ] },
      { id: 'projection-mapping', title: 'A picture cut to fit', who: ['Leota Toombs'], text: [
        'Find the daylight control with the sun or moon icon and turn the daylight off. By day this picture is barely visible. The projector on the tripod is an ordinary one. The work is in the picture, which is cut to fit the shapes it lands on. Each shape gets its own pattern, and no light falls on the floor.',
        'In 1969 the Haunted Mansion at Disneyland used this for its singing busts. The faces of singers were filmed, and the film was projected onto plaster busts of the same faces. In the same house a crystal ball holds a blank head. Leota Toombs, an artist at the Disney design workshop, gave it her face. No paper or patent carries her name here. The face projected onto that head is hers.',
        'Before you go on, turn the daylight back on. The next stop is in hall 5, where the displays behave like print: they need the light of the room. Go to the electrophoretic ink, the page of an e-reader.',
      ] },
      { id: 'electrophoretic-ink', title: 'A page that bends', who: ['Zhenan Bao'], text: [
        'This is the page of an e-reader. It makes no light. Millions of capsules hold oppositely charged black and white pigments, and a voltage pulls one colour to the top. Watch the page for a moment. Every 15 seconds it resets, with a flash of black and then of white. In between, it holds the page with no power.',
        'The plate names Barrett Comiskey, J. D. Albert and Joseph Jacobson, who developed this ink at the MIT Media Lab from the middle of the 1990s. In 2001, at Bell Laboratories, John Rogers, Zhenan Bao and their colleagues printed 256 plastic transistors on a sheet of plastic with a rubber stamp, one for each dot of the picture. They laid the ink over them. The page could bend. Bao is a chemist who designs plastics that carry a current.',
        'The ink is slow, which suits a page. The next stop, in this hall, also uses reflected light, but it became fast enough for video. Go to the electrowetting display.',
      ] },
      { id: 'electrowetting', title: 'Oil and water', who: ['Susan Hackwood'], text: [
        'These are 12 cells, greatly enlarged. Each holds a drop of dyed oil under water, on a white floor. With no voltage, the oil spreads out and the cell shows its colour. With a voltage, the water spreads across the floor, pushing the oil into a corner and revealing the white underneath. Watch one cell switch. The oil does not disappear. It gathers in the corner and stands higher.',
        'At the first stop a voltage bent a reed and lifted a pin. Here a voltage makes water push oil aside. Susan Hackwood and Gerardo Beni proposed displays based on this effect at Bell Laboratories in 1981. They published a paper and filed their patent application that year. The patent was granted in 1983. Cambridge\'s Centre for Science and Policy credits Hackwood with naming the effect itself, electrowetting. The year on the plate, 2003, is when a laboratory in the Netherlands made an oil-and-water display fast enough for video.',
        'There are two more stops in this hall. Go to the electrochromic display, a printed label that shows the minutes.',
      ] },
      { id: 'electrochromic', title: 'Layer by layer', who: ['Paula Hammond'], text: [
        'This printed label shows the minutes past the hour. In this hall a voltage has moved pigment, and then oil. Here it moves ions, electrically charged atoms or molecules. Their movement changes the chemistry of the printed film, and it darkens. Wait for the minute to change. The old numeral fades, and the new one darkens over several seconds. The pane of glass behind the label uses the same principle to control how much light passes through. Think of a dimming car mirror or an aircraft window that darkens at the touch of a button.',
        'The plate names S. K. Deb. His work on films of tungsten oxide, begun in the 1960s, is where these displays began. At the Massachusetts Institute of Technology, Paula Hammond supervised Dean DeLongchamp, who built electrochromic films one molecular layer at a time. His 2003 thesis found generally better contrast and switching than in films of the same materials made by other methods. They also published research together in 2001. Hammond is named on the thesis as his supervisor.',
        'Stay in hall 5 for photochromic paint. There, light changes the colour, rather than a voltage.',
      ] },
      { id: 'photochromic-paint', title: 'Writing with light', who: ['Amani Alkayyali', 'Jaylin Herskovitz'], text: [
        'Watch the clock appear on the painted board. Watch the small violet indicator on the projector. When it goes out, the writing has stopped. The clock is still there. It fades as the paint returns to its original colour. The model speeds up this sequence.',
        'In 2022 Amani Alkayyali, Jaylin Herskovitz and two colleagues at the University of Michigan presented a system called UbiChromics. Alkayyali is the first author of the paper. Unlike the projection in hall 4, this picture stays after the projector stops writing. The projector\'s light changes the colour of the paint, and ordinary room light lets you read what it wrote. A painted surface can become a temporary display.',
        'That was the last display that works like print. Next is hall 6, Mid-air. Go to the illusion transmitter, where a picture hangs in the air.',
      ] },
      { id: 'illusion-transmitter', title: 'A bulb that is not there', who: ['Valerie Thomas'], text: [
        'Look at the two boxes. On the left, a real bulb hangs hidden under the socket, and a concave mirror stands its picture in the empty socket above. On the right there is no bulb, only the picture. A camera sends the image to a hidden projector, and a second concave mirror brings it into view. Watch the left bulb go dark. The picture on the right follows.',
        'In hall 3 a question was asked at a dinner table. This one was asked at an exhibition, in 1976. Valerie Thomas saw a curved mirror make a bulb seem to glow after it had been taken out of its socket, and she asked whether the picture could be sent. When she invented the illusion transmitter, she was managing the image-processing systems for the Landsat satellites at NASA. Four years after that exhibition, the patent was granted in her name.',
        'Stay in hall 6 for the static-volume display, where the picture fills a block of space.',
      ] },
      { id: 'static-volume', title: 'Drawing inside glass', who: ['Elizabeth Downing'], text: [
        'Start with the stack of clear sheets. The figure in it is a knot. One sheet at a time turns milky to catch its slice of the figure. Now look beside it, at the block of glass. It glows only where two invisible infrared laser beams cross, shown here in red. Both displays fill a block of space with a picture without a moving screen.',
        'Elizabeth Downing and three colleagues drew coloured points of light inside glass in this way. Their paper appeared in Science in 1996 with Downing\'s name first. The prototype was a cube about 15 millimetres on each side, and the model shows it many times that size.',
        'A beam of electrons drew in hall 2, and a laser in hall 4. Here two crossing beams do the drawing. The next stop is holography, in hall 7.',
      ] },
      { id: 'holography', title: 'The light itself', who: ['Margaret Benyon', 'Mary Lou Jepsen'], text: [
        'Look through the glass plate. A toy engine seems to stand behind it. Move to one side, and you see around the engine. It is not behind the glass. A hologram records an interference pattern made by light waves. In hall 4 a laser drew the picture. Here a laser only lights the plate, and the plate sends out the same light waves that the engine did.',
        'Dennis Gabor conceived holography in 1947 and published it in 1948. Twenty years after that, Margaret Benyon, a painter, began to make holograms as art, and showed them a year later. Her exhibitions document her work. A hologram like this one is static. In 1989, at the MIT Media Lab, Mary Lou Jepsen wrote a master\'s thesis that sets out the design and the building of a holographic video display.',
        'This hologram needs no glasses. The next stop, in the same hall, is a hologram that needs only a plain lamp to show it. Go to the reflection hologram.',
      ] },
      { id: 'reflection-hologram', title: 'The makers of the emulsion', who: ['Iva Protas', 'Yulia Krakau'], text: [
        'Two green dolls seem to stand behind this glass, yet black card covers its back. What shows them is a plain white lamp, on the same side as you. Watch the lamp. When it swings away from its angle, the dolls slip, turn a bluer green and fade. When it returns, so do they.',
        'Layers inside the emulsion pick one colour out of the white light and send it back. The plate on the block names Yuri Denisyuk, who began work on the method in Leningrad in 1958 and published it in 1962. The method needs an emulsion of very fine grain, and such an emulsion is slow to expose. Iva Protas was a specialist in photographic emulsions at his institute. She told him of a treatment that, by his account, made his plates a thousand times more sensitive. She and Yulia Krakau made emulsions for him and coated his plates. Dmitry Staselko, who later worked with him, writes that Denisyuk judged their support the most important he had.',
        'The last stop, in the same hall, puts screens all round the visitor. Go to the room called the CAVE.',
      ] },
      { id: 'cave', title: 'A room drawn for one head', who: ['Carolina Cruz-Neira'], text: [
        'Stand at the open side of the room. Three walls and the floor are screens. The figure inside wears 3D glasses, and the screens draw the scene for its tracked viewpoint. From where you stand, the scene breaks at the corners. Open the closer look and choose the button marked Take the figure\'s place. The scene joins up.',
        'The plate names three people from the Electronic Visualization Laboratory, at the University of Illinois at Chicago. Carolina Cruz-Neira is the first author of both papers that set out the room. The sources then part ways. A 1997 biography from SIGGRAPH, the computer graphics society, calls the room her doctoral research. A biography from 2022 says she invented it.',
        'A headset, nearby in this hall, turns its screens with the head. Here the screens stay still, and the visitor walks among them. That was the last stop of the green line.',
      ] },
      { id: 'end', title: 'The end of the green line', text: [
        'That is the end of the green line. It began with pins that are read by touch. It ends with a room with screens for walls.',
        'The labels at these seventeen stops name twenty-three women. Some are named on patents, and some on research papers. Some made art. One is known from a news report. In all, the labels in these halls name more than a hundred people.',
        'The line passed more than forty other displays on the way. Leave the tour, and the halls are yours to walk. Every piece has a label that names the people associated with it, where their names are known. Thank you for taking the tour.',
      ] },
    ],
  },
  {
    id: 'black',
    title: 'Black inventors and artists',
    lead: 'A guided walk through five halls. Nine displays, from a television tube to a headset, each with a Black inventor or artist on its label.',
    parts: [
      { id: 'start', title: 'Before the first stop', text: [
        'This tour follows the blue line on the floor. It stops at nine displays in five halls. At each one the label names a Black inventor or a Black artist.',
        'Some of them made the display. Some made a part that it could not do without. Some put it to a new use, or made art with it. At each stop I will say which.',
        'The first stop is in hall 2. Go to the cathode ray tube.',
      ] },
      { id: 'cathode-ray-tube', title: 'A camera at the door', who: ['Marie Van Brittan Brown', 'Mark Dean'], text: [
        'Look at the screen. The bright band moving down it is where one beam of electrons has just drawn its lines. The model slows it about 75 times.',
        'The plate on the block names Ferdinand Braun, who built his cathode ray tube in Strasbourg in 1897. Two people on this label put the tube to work. Marie Van Brittan Brown was a nurse in New York, and her husband Albert was an electronics technician. In 1966 they built a security system for their home. A camera slid between four peepholes in the door, and a television monitor showed who was calling. They patented it in 1969, with both their names on the patent. Mark Dean was an engineer at IBM. His name is on three patents for the IBM personal computer. Two are for the adapters that drove its monitors, one monochrome and one colour.',
        'The next stop is in this hall as well. There the patent is nearly ninety years older than the display. Go to the Numitron, the glass bulb with seven small filaments.',
      ] },
      { id: 'numitron', title: 'The filament came first', who: ['Lewis Latimer'], text: [
        'Look at the glass bulb. Inside are seven tiny lamp filaments, arranged as the seven bars that form a digit. Current through the right filaments makes them glow in the shape of a numeral.',
        'Lewis Latimer did not make this display. It is from 1970, and he worked nearly ninety years earlier. But a display made of filaments needs filaments that last. In 1882 Latimer patented a way of making the carbon filaments of early electric lamps so that fewer broke in the furnace.',
        'Here the filament is the light. At the next stop, also in this hall, the light comes from a coating that is struck by electrons. Go to the field emission display.',
      ] },
      { id: 'field-emission', title: 'A tube made flat', who: ['Akintunde Akinwande'], text: [
        'The model shows one corner of a panel, opened and greatly enlarged. Follow the layers upward. First come the tips, then the gate with a hole over each tip. Above them is the front plate with its glowing coating. The lit dots count seconds.',
        'This display is a cathode ray tube flattened to a few millimetres, with a tiny source of electrons behind every dot. The way of making the tips was patented at Stanford Research Institute. Akintunde Akinwande was educated in Nigeria and at Stanford. He joined Honeywell in 1986 and worked there on thin-film field emitters and displays. At MIT he worked with Luis Fernando Velásquez-García on arrays of emitters, each switched by its own transistor.',
        'These three displays made their own light. In the next one a projector makes it, and the picture is cut to fit. Walk on to hall 4 and go to the projection mapping.',
      ] },
      { id: 'projection-mapping', title: 'A head in a crystal ball', who: ['Lanny Smoot'], text: [
        'Look at the white plaster shapes and the projector on its tripod. Each shape receives its own pattern, and no light falls on the floor. By day the picture is barely visible, so switch the daylight off.',
        'The year on the plate, 1969, belongs to the Haunted Mansion at Disneyland. There a filmed face is projected onto a blank head inside a crystal ball. The head is called Madame Leota. Lanny Smoot is a Disney research fellow, and his name is on more than 100 patents. He is credited with making Madame Leota float in her séance room.',
        'So far every picture needed a lamp or a flame, or made its own light. In hall 5 the pictures use the light of the room. Go to the electrochromic display.',
      ] },
      { id: 'electrochromic', title: 'One layer at a time', who: ['Paula Hammond'], text: [
        'Look at the printed label that shows the minutes in bars. Wait for the minute to change. The old digit fades and the new digit darkens slowly, over several seconds. The window pane behind the label is the same film on glass.',
        'The plate names S. K. Deb. These displays grew from his work on tungsten oxide films, begun in the 1960s. At MIT, Paula Hammond supervised Dean DeLongchamp, who built electrochromic films one molecular layer at a time. His thesis of 2003 found them generally better in contrast and in switching than films made in other ways. By combining materials he also made films of more than one colour.',
        'This film keeps its colour with the power off. The next picture is not on a surface at all. Go to hall 6 and find the illusion transmitter.',
      ] },
      { id: 'illusion-transmitter', title: 'A picture standing in the air', who: ['Valerie Thomas'], text: [
        'On the left a real bulb hangs hidden under the socket, and its picture stands in the empty socket above. On the right there is no bulb at all. Watch the left bulb go dark: the picture on the right follows a moment later.',
        'Here the plate names the person this tour came for. Valerie Thomas was born in Maryland in 1943. By one account she was one of only two women in her class to major in physics at Morgan State University. She joined NASA as a data analyst and invented the illusion transmitter there. The patent is in her name, and the plate gives its year, 1980.',
        'A curved mirror gave that picture its depth. In hall 7 depth comes from giving each eye its own picture. Go to the stereoscope.',
      ] },
      { id: 'stereoscope', title: 'Two pictures, two eyes', who: ['Charles Harrison', 'Kenneth Dunkley'], text: [
        'A hand-held viewer stands on a post, with a stereo card in its holder. Press the Look in button to put an eye to the lens: the flat card becomes a scene with depth. The red and cyan glasses in front do the same job with colour.',
        'The plate names Charles Wheatstone, who published the stereoscope in London in 1838. Two people on this label came much later. Charles Harrison was an industrial designer in Chicago. In 1957 or 1958 he redesigned the View-Master, a stereoscope for the hand, in light moulded plastic. His record is the object itself: sold from 1962, it went from a photographer\'s accessory to a children\'s toy. Kenneth Dunkley is a physicist in Pennsylvania, and his record is a patent. His patent of 1989 is for viewing glasses with no lenses: two pinholes and two empty frames. The patent says that they give an ordinary flat picture the look of depth.',
        'The stereoscope needs a viewer in front of the eyes. The next stop does without one. Stay in this hall and go to the lenticular display.',
      ] },
      { id: 'lenticular', title: 'Words that change as you walk', who: ['Hank Willis Thomas'], text: [
        'Look at the card. It shows an eye, printed in nine views. Turn the model: the eye follows you across the room and jumps from one view to the next.',
        'A sheet of tiny ribbed lenses lies over a picture made of strips, and each rib shows a different strip depending on where you stand. The plate names Walter Hess, who filed his patent in 1912. Hank Willis Thomas is an artist in New York, and here the work is the record. His lenticular prints carry text that changes as the visitor walks past. In one of them, Black Imitates White becomes White Imitates Black.',
        'One stop is left, in this hall. Go to the head-mounted display.',
      ] },
      { id: 'head-mounted', title: 'Goggles for a surgeon', who: ['Samuel Achilefu'], text: [
        'The model shows a headset on a dummy head. Beside it are the parts for one eye: a lens and the small screen behind it. Press the Put it on button to see what the wearer sees.',
        'The plate names Ivan Sutherland and Bob Sproull, who built a headset that showed graphics drawn by a computer, at Harvard University in 1968. Some sources call it the first virtual reality headset, and others an early one. Samuel Achilefu was born in Nigeria. His team at Washington University in St. Louis built goggles with a screen for surgeons. A dye makes cancer cells glow on that screen. The university dates their first use in an operation to 2014.',
        'That was the last stop of the blue line.',
      ] },
      { id: 'end', title: 'The end of the blue line', text: [
        'That is the end of the blue line. It began with a camera at a front door. It ends with goggles in an operating theatre.',
        'Eleven people are named at these nine stops. Each of them is on this line because a source describes that person as Black, as African American, or as born and raised in an African country. The People page gives the source for every name.',
        'The green line on the floor is another tour, about the women in the museum. Leave this tour, and the halls are yours to walk. Thank you for taking it.',
      ] },
    ],
  },
];

export const tourById = (id: string): Tour | undefined => tours.find((t) => t.id === id);
/** The stops of a tour: its parts without the words before the first and after the last. */
export const tourStops = (tour: Tour): TourPart[] => tour.parts.filter((p) => p.id !== 'start' && p.id !== 'end');
/** What goes wrong when a tour and its trail no longer agree, or nothing. */
export function tourFault(tour: Tour): string | undefined {
  const stops = trailById(tour.id)?.stops ?? [], told = tourStops(tour).map((p) => p.id);
  if (tour.parts[0]?.id !== 'start' || tour.parts[tour.parts.length - 1]?.id !== 'end') return 'a tour begins with a part called start and ends with one called end';
  if (told.join() !== stops.join()) return `the tour stops at ${told.join(', ')} and the trail at ${stops.join(', ')}`;
  return undefined;
}

/**
 * A short mark of a text, the same in the browser and in the script that has the tour spoken. A recording is
 * played only beside the very words it was made from.
 */
export function mark(text: string): string {
  let h = 0x811c9dc5;
  for (const c of new TextEncoder().encode(text)) { h ^= c; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
/** What the guide says at one part, as one text: the paragraphs with an empty line between them. */
export const spoken = (text: string[]): string => text.join('\n\n');
