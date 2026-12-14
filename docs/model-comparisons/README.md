# Model comparisons

All 65 exhibits, shown before and after at the same angle. Each pair focuses on a changed part or a moment in the demonstration. Select an image for the full-size render.

[Mechanics](#hall-1) · [Glass and glow](#hall-2) · [Solid light](#hall-3) · [Light valves](#hall-4) · [Paper](#hall-5) · [Mid-air](#hall-6) · [Depth](#hall-7)

[Inspect all 65 models from six angles](angles/). The additional 390 views show the backs, sides, tops and undersides under fixed lighting. Each gallery is separate from the website.

## How to read the measurements

The left side uses `5e83c65`. Both sides use Chromium with SwiftShader, a 390 × 844 touch viewport and the same clock reading (12:38:56 UTC). The pictures show the museum stage. The counts measure a separate render of each model alone at its opening angle. They exclude the room, floor reflection and shadow passes. Counts can change with the time, view and animation phase.

Adding one opening render per exhibit gives 1,768 → 1,547 draw calls and 2,356,263 → 2,675,349 triangles. Visitors load exhibits separately. These totals compare geometry and submission costs across the collection. They do not measure frame rate, texture bandwidth or thermal limits on a phone.

The denser curves, solid edges and recessed hardware increase geometry on some models. In particular, the LED tile retains nine draws while moving from 349,590 to 364,770 triangles. The models still batch stationary parts and skip inactive drops and lamps. There is no fixed triangle target.

The [camera list and capture script](../../scripts/model-review.mjs) record the views, clock and timing. With the Vite server running, use `node scripts/model-review.mjs` to capture all exhibits or `IDS=oled,parallax-barrier node scripts/model-review.mjs` for a subset. Set `SITE` to the other revision’s dev server and `OUT` to a different directory to compare revisions. Run `node scripts/model-review.mjs --check` to exercise the animation cycles and all named views and check vertex data, indices, transforms and instance buffers. It also samples horizontal and vertical parallax and integrates the oil volume for all twelve cells across 90 animation steps. The script accepts the same `CHROME` and `PLAYWRIGHT` settings as the poster script.

The five [glass and glow studies](../glass-and-glow/) use 740 × 650 crops and a longer warmup. The other images use 620 × 460 crops at 2.8 seconds. The rotating LED and head-up display use the dark room for visibility. These are working illustrations with enlarged details. Dimensions and hardware are illustrative. The [catalogue](../../src/data/pieces/) lists sources for each display.

## Hall 1

**Mechanics** · 8 exhibits · [Back to top](#model-comparisons)

### Split-flap board

![Split-flap board before and after. Motor leads now run from the brush terminals to the backplane.](split-flap.webp)

Motor leads now run from the brush terminals to the backplane.

39 → 40 draw calls · 36,544 → 38,848 triangles

### Flip-disc display

![Flip-disc display before and after. A folded rain hood and end cheeks shelter the disc bearings.](flip-disc.webp)

A folded rain hood and end cheeks shelter the disc bearings.

7 → 7 draw calls · 72,724 → 72,772 triangles

### Water curtain display

![Water curtain display before and after. An open trough reveals the submerged lights beneath the grating.](water-curtain.webp)

An open trough reveals the submerged lights beneath the grating.

27 → 26 draw calls · 105,018 → 28,666 triangles

### Mechanical television

![Mechanical television before and after. The speed control now has individual turns of resistance wire.](mechanical-television.webp)

The speed control now has individual turns of resistance wire.

22 → 22 draw calls · 24,805 → 28,725 triangles

### Kinetic mirror

![Kinetic mirror before and after. A metal retaining lip and recessed pupil define the camera between the tiles.](kinetic-mirror.webp)

A metal retaining lip and recessed pupil define the camera between the tiles.

13 → 13 draw calls · 58,732 → 58,990 triangles

### Shape display

![Shape display before and after. Two graduated edges mark pin centres and groups of five.](shape-display.webp)

Two graduated edges mark pin centres and groups of five.

11 → 11 draw calls · 33,642 → 34,362 triangles

### Refreshable braille display

![Refreshable braille display before and after. Raised arrows and grip ridges distinguish the thumb controls by touch.](braille-display.webp)

Raised arrows and grip ridges distinguish the thumb controls by touch.

12 → 13 draw calls · 67,000 → 67,188 triangles

### Drone light show

![Drone light show before and after. Heading stripes mark the launch pads. The motors and the underside of the field now have closed bases.](drone-show.webp)

Heading stripes mark the launch pads. The motors and the underside of the field now have closed bases.

16 → 16 draw calls · 84,316 → 93,088 triangles

## Hall 2

**Glass and glow** · 12 exhibits · [Back to top](#model-comparisons)

### Cathode ray tube

![Cathode ray tube before and after. The slowed beam retraces on each scan line over a calibration crosshatch.](cathode-ray-tube.webp)

The slowed beam retraces on each scan line over a calibration crosshatch.

15 → 15 draw calls · 40,858 → 40,858 triangles

### Neon sign

![Neon sign before and after. The blue border now has two return bends and individual electrode sleeves.](neon-sign.webp)

The blue border now has two return bends and individual electrode sleeves.

162 → 48 draw calls · 72,640 → 47,752 triangles

### Colour-wheel television

![Colour-wheel television before and after. Retaining strips secure each filter edge to the rotating spokes.](colour-wheel-television.webp)

Retaining strips secure each filter edge to the rotating spokes.

15 → 15 draw calls · 11,436 → 11,580 triangles

### Vector display

![Vector display before and after. The ball traces parabolas with shorter flight times after each bounce. The impact scale clears the hour marks.](vector-display.webp)

The ball traces parabolas with shorter flight times after each bounce. The impact scale clears the hour marks.

10 → 10 draw calls · 14,832 → 14,832 triangles

### Storage tube terminal

![Storage tube terminal before and after. The stored plot retains its scale and dotted zero reference until erasure.](storage-tube.webp)

The stored plot retains its scale and dotted zero reference until erasure.

8 → 8 draw calls · 15,384 → 15,384 triangles

### Nixie tube

![Nixie tube before and after. A full-height mesh and ceramic collars surround the stacked cathodes.](../glass-and-glow/nixie-tube.webp)

A full-height mesh and ceramic collars surround the stacked cathodes.

69 → 69 draw calls · 114,004 → 108,172 triangles

### Vacuum fluorescent display

![Vacuum fluorescent display before and after. The grid covers the full digit and the phosphor bars have clipped ends.](../glass-and-glow/vacuum-fluorescent.webp)

The grid covers the full digit and the phosphor bars have clipped ends.

14 → 14 draw calls · 5,254 → 5,254 triangles

### Numitron

![Numitron before and after. Each coil bridges its own pair of insulated posts.](../glass-and-glow/numitron.webp)

Each coil bridges its own pair of insulated posts.

79 → 17 draw calls · 60,292 → 54,340 triangles

### Plasma display panel

![Plasma display panel before and after. Individual housings surround the infrared emitters and receivers.](plasma-panel.webp)

Individual housings surround the infrared emitters and receivers.

5 → 5 draw calls · 16,154 → 16,922 triangles

### Field emission display

![Field emission display before and after. Each colour stripe has a tip, a through-hole in the gate foil and an aligned electron path.](../glass-and-glow/field-emission.webp)

Each colour stripe has a tip, a through-hole in the gate foil and an aligned electron path.

30 → 11 draw calls · 19,182 → 51,154 triangles

### Moving-letter news sign

![Moving-letter news sign before and after. A recessed black lamp bed keeps the lettering readable on both facades.](news-zipper.webp)

A recessed black lamp bed keeps the lettering readable on both facades.

35 → 37 draw calls · 167,996 → 183,116 triangles

### Eggcrate display

![Eggcrate display before and after. Unlit bulbs reveal the filament, support wires and insulated stem.](../glass-and-glow/eggcrate.webp)

Unlit bulbs reveal the filament, support wires and insulated stem.

7 → 7 draw calls · 153,188 → 233,844 triangles

## Hall 3

**Solid light** · 7 exhibits · [Back to top](#model-comparisons)

### LED display

![LED display before and after. Each RGB package has a rounded lens and a vertical divider that shields it from its neighbours.](led-display.webp)

Each RGB package has a rounded lens and a vertical divider that shields it from its neighbours.

9 → 9 draw calls · 349,590 → 364,770 triangles

### OLED

![OLED before and after. The entire clock fits even with fallback fonts. A greyscale strip tests the black level above the stand.](oled.webp)

The entire clock fits even with fallback fonts. A greyscale strip tests the black level above the stand.

8 → 8 draw calls · 3,736 → 4,092 triangles

### MicroLED

![MicroLED before and after. Separate data contacts and power pins replace continuous conducting bars.](microled.webp)

Separate data contacts and power pins replace continuous conducting bars.

15 → 15 draw calls · 15,490 → 15,898 triangles

### Quantum-dot display

![Quantum-dot display before and after. Continuous corner pillars support the upper cover over the colour conversion wells.](quantum-dot.webp)

Continuous corner pillars support the upper cover over the colour conversion wells.

39 → 39 draw calls · 8,564 → 8,980 triangles

### Thin-film electroluminescent panel

![Thin-film electroluminescent panel before and after. The seconds bar advances by electrode column. Graduations surround the brightness control.](thin-film-el.webp)

The seconds bar advances by electrode column. Graduations surround the brightness control.

8 → 8 draw calls · 5,804 → 5,936 triangles

### Transparent display

![Transparent display before and after. A seconds index moves around the transparent scale in front of the physical clock.](transparent-display.webp)

A seconds index moves around the transparent scale in front of the physical clock.

21 → 21 draw calls · 8,510 → 8,510 triangles

### Flexible display

![Flexible display before and after. Folded seals join the curved screen to its backing. The bolted clamp grips the free end.](flexible-display.webp)

Folded seals join the curved screen to its backing. The bolted clamp grips the free end.

8 → 8 draw calls · 4,164 → 5,698 triangles

## Hall 4

**Light valves** · 12 exhibits · [Back to top](#model-comparisons)

### Camera obscura

![Camera obscura before and after. A fixed index aligns the pinhole and lens positions on the rotating disc.](camera-obscura.webp)

A fixed index aligns the pinhole and lens positions on the rotating disc.

39 → 43 draw calls · 23,456 → 23,780 triangles

### Shadow play

![Shadow play before and after. Cord loops tension the cloth at both rails and leave the projection area clear.](shadow-play.webp)

Cord loops tension the cloth at both rails and leave the projection area clear.

36 → 37 draw calls · 13,190 → 17,286 triangles

### Magic lantern

![Magic lantern before and after. A rack under the lens barrel engages the focusing spindle.](magic-lantern.webp)

A rack under the lens barrel engages the focusing spindle.

40 → 42 draw calls · 29,962 → 30,218 triangles

### Liquid crystal display

![Liquid crystal display before and after. Conductors fan out from each driver chip across the flexible tabs.](liquid-crystal.webp)

Conductors fan out from each driver chip across the flexible tabs.

22 → 22 draw calls · 5,874 → 6,738 triangles

### Hidden-image screen

![Hidden-image screen before and after. Paired gold marks show the filter axis. Blue indices locate the four angles where contrast vanishes.](hidden-lcd.webp)

Paired gold marks show the filter axis. Blue indices locate the four angles where contrast vanishes.

31 → 34 draw calls · 14,022 → 14,146 triangles

### Switchable glass

![Switchable glass before and after. Both conductors now run from the glazing gland to the driver.](switchable-glass.webp)

Both conductors now run from the glazing gland to the driver.

45 → 33 draw calls · 11,470 → 11,782 triangles

### Digital micromirror device

![Digital micromirror device before and after. Gold pads terminate the bias lines along the silicon die.](micromirror.webp)

Gold pads terminate the bias lines along the silicon die.

12 → 12 draw calls · 20,812 → 20,980 triangles

### Liquid crystal on silicon

![Liquid crystal on silicon before and after. Individual bonds bridge the package and the gold lands on both sides.](lcos.webp)

Individual bonds bridge the package and the gold lands on both sides.

27 → 27 draw calls · 7,276 → 8,396 triangles

### Eidophor

![Eidophor before and after. The striped mirror has individual end seats in both support rails.](eidophor.webp)

The striped mirror has individual end seats in both support rails.

24 → 24 draw calls · 25,296 → 25,744 triangles

### Scanned laser

![Scanned laser before and after. Colour bands distinguish the three source channels before the beams combine.](scanned-laser.webp)

Colour bands distinguish the three source channels before the beams combine.

33 → 33 draw calls · 17,394 → 17,538 triangles

### Scanning fibre display

![Scanning fibre display before and after. Four separate feeds connect the drive box to the piezoelectric quadrants.](scanning-fiber.webp)

Four separate feeds connect the drive box to the piezoelectric quadrants.

42 → 43 draw calls · 20,262 → 21,542 triangles

### Projection mapping

![Projection mapping before and after. Grip ribs surround the focusing collar, indexed against the housing.](projection-mapping.webp)

Grip ribs surround the focusing collar, indexed against the housing.

12 → 12 draw calls · 12,002 → 12,398 triangles

## Hall 5

**Paper** · 6 exhibits · [Back to top](#model-comparisons)

### Gyricon

![Gyricon before and after. Separated oil cavities sit inside a sealed perimeter with conductive edge strips.](gyricon.webp)

Separated oil cavities sit inside a sealed perimeter with conductive edge strips.

12 → 12 draw calls · 70,352 → 135,864 triangles

### Electrophoretic ink

![Electrophoretic ink before and after. Typeset figures and fine rules replace placeholder bars. The table updates on each page refresh.](electrophoretic-ink.webp)

Typeset figures and fine rules replace placeholder bars. The table updates on each page refresh.

8 → 8 draw calls · 5,888 → 5,888 triangles

### Cholesteric display

![Cholesteric display before and after. Open clips on short standoffs keep the parked pen clear of the case. The grip has ribs and the erase key has a symbol.](cholesteric-lcd.webp)

Open clips on short standoffs keep the parked pen clear of the case. The grip has ribs and the erase key has a symbol.

9 → 10 draw calls · 6,626 → 7,266 triangles

### Electrowetting display

![Electrowetting display before and after. The rounded drops conserve oil volume throughout the transition from film to bead.](electrowetting.webp)

The rounded drops conserve oil volume throughout the transition from film to bead.

13 → 13 draw calls · 10,974 → 30,846 triangles

### Interferometric modulator

![Interferometric modulator before and after. Brass seats locate the spring anchors at the three different mirror depths.](interferometric-modulator.webp)

Brass seats locate the spring anchors at the three different mirror depths.

10 → 11 draw calls · 7,256 → 7,688 triangles

### Electrochromic display

![Electrochromic display before and after. The coin cell has a crimped rim and polarity stamp. Contact fingers terminate the printed tracks.](electrochromic.webp)

The coin cell has a crimped rim and polarity stamp. Contact fingers terminate the printed tracks.

11 → 11 draw calls · 4,650 → 4,914 triangles

## Hall 6

**Mid-air** · 10 exhibits · [Back to top](#model-comparisons)

### Pepper's ghost

![Pepper's ghost before and after. Brass side channels and clips hold the inclined glass. Staggered floorboards meet the stage sill.](peppers-ghost.webp)

Brass side channels and clips hold the inclined glass. Staggered floorboards meet the stage sill.

41 → 41 draw calls · 48,037 → 48,493 triangles

### Firework set piece

![Firework set piece before and after. Diagonal braces stiffen the clock frame. Crossed bindings secure the cane digits even where a stroke is dark.](lancework.webp)

Diagonal braces stiffen the clock frame. Crossed bindings secure the cane digits even where a stroke is dark.

84 → 47 draw calls · 12,638 → 13,166 triangles

### Illusion transmitter

![Illusion transmitter before and after. Stepped black stops shield both mirror openings from stray light along the oak edges.](illusion-transmitter.webp)

Stepped black stops shield both mirror openings from stray light along the oak edges.

41 → 41 draw calls · 41,286 → 41,430 triangles

### Fog screen

![Fog screen before and after. Two guide lips separate the fog slot from the hexagonal flow straighteners on either side.](fog-screen.webp)

Two guide lips separate the fog slot from the hexagonal flow straighteners on either side.

28 → 29 draw calls · 12,820 → 13,060 triangles

### Persistence of vision display

![Persistence of vision display before and after. The LED packages follow the pads. Light tracks align with each lamp radius and are visible only from the front.](persistence-of-vision.webp)

The LED packages follow the pads. Light tracks align with each lamp radius and are visible only from the front.

15 → 16 draw calls · 10,508 → 7,992 triangles

### Swept-volume display

![Swept-volume display before and after. The diffuser ends inside a bolted slot above the turntable instead of extending through the motor.](swept-volume.webp)

The diffuser ends inside a bolted slot above the turntable instead of extending through the motor.

28 → 30 draw calls · 14,332 → 14,674 triangles

### Static-volume display

![Static-volume display before and after. Individual contact fingers connect all twelve switchable sheets to the lower frame.](static-volume.webp)

Individual contact fingers connect all twelve switchable sheets to the lower frame.

55 → 56 draw calls · 13,630 → 14,206 triangles

### Optical trap display

![Optical trap display before and after. The mirror now faces the incident light. The violet path passes through the lens before bending toward the particle.](optical-trap.webp)

The mirror now faces the incident light. The violet path passes through the lens before bending toward the particle.

27 → 28 draw calls · 17,950 → 17,950 triangles

### Acoustic levitation display

![Acoustic levitation display before and after. Each grille sits below a rolled metal lip. The two arrays face each other across the air gap.](acoustic-levitation.webp)

Each grille sits below a rolled metal lip. The two arrays face each other across the air gap.

26 → 26 draw calls · 51,546 → 126,426 triangles

### Laser plasma display

![Laser plasma display before and after. A continuous tube joins the scanner to the source. A ribbed lens cell and retaining ring surround the objective.](laser-plasma.webp)

A continuous tube joins the scanner to the source. A ribbed lens cell and retaining ring surround the objective.

20 → 19 draw calls · 10,190 → 10,798 triangles

## Hall 7

**Depth** · 10 exhibits · [Back to top](#model-comparisons)

### Stereoscope and 3D glasses

![Stereoscope and 3D glasses before and after. A central septum separates the two sightlines. Brass stops locate the stereo card on the sliding stage.](stereoscope.webp)

A central septum separates the two sightlines. Brass stops locate the stereo card on the sliding stage.

39 → 40 draw calls · 18,992 → 19,052 triangles

### Glasses that pick an eye

![Glasses that pick an eye before and after. The red filter now sits over the wearer’s left eye. All three frames have a shaped nose bridge, and the polariser grids cover both lenses.](stereo-glasses.webp)

The red filter now sits over the wearer’s left eye. All three frames have a shaped nose bridge, and the polariser grids cover both lenses.

33 → 33 draw calls · 28,718 → 29,906 triangles

### Parallax barrier

![Parallax barrier before and after. A slightly tighter slit pitch aligns the columns across the picture at the viewing spot. The left view now isolates L.](parallax-barrier.webp)

A slightly tighter slit pitch aligns the columns across the picture at the viewing spot. The left view now isolates L.

23 → 23 draw calls · 5,684 → 5,684 triangles

### Lenticular display

![Lenticular display before and after. The registration marks line up with the half-round ribs. The card now rests on the ledge at the easel’s angle.](lenticular.webp)

The registration marks line up with the half-round ribs. The card now rests on the ledge at the easel’s angle.

9 → 9 draw calls · 5,902 → 8,326 triangles

### Integral imaging

![Integral imaging before and after. Rounded lenslets sit between black dividers. The three layers shift with viewing direction and distance.](integral-imaging.webp)

Rounded lenslets sit between black dividers. The three layers shift with viewing direction and distance.

12 → 13 draw calls · 83,330 → 174,754 triangles

### Holography

![Holography before and after. The side clamps now bear on the margins of the glass through brass tabs outside the clear aperture.](holography.webp)

The side clamps now bear on the margins of the glass through brass tabs outside the clear aperture.

32 → 32 draw calls · 21,817 → 22,009 triangles

### Head-mounted display

![Head-mounted display before and after. The driver IC gains individual leads. Sixteen tracks follow the folded ribbon into its connector.](head-mounted.webp)

The driver IC gains individual leads. Sixteen tracks follow the folded ribbon into its connector.

24 → 24 draw calls · 24,829 → 25,429 triangles

### CAVE

![CAVE before and after. Individual infrared emitters synchronise the glasses. Tension straps connect all three screen cables to the upper frame.](cave.webp)

Individual infrared emitters synchronise the glasses. Tension straps connect all three screen cables to the upper frame.

41 → 41 draw calls · 23,952 → 24,584 triangles

### Virtual retinal display

![Virtual retinal display before and after. Two sets of zonular fibres suspend the lens from the ciliary body in the cutaway eye.](retinal-display.webp)

Two sets of zonular fibres suspend the lens from the ciliary body in the cutaway eye.

28 → 28 draw calls · 23,988 → 25,172 triangles

### Head-up display

![Head-up display before and after. The pitch ladder has signed graduations. Dashed lines distinguish the region below the horizon.](head-up.webp)

The pitch ladder has signed graduations. Dashed lines distinguish the region below the horizon.

32 → 32 draw calls · 9,493 → 9,493 triangles
