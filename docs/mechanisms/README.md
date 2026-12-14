# Display mechanisms

Compare all 65 exhibits with [the previous revision](https://github.com/obartra/museum-of-alternative-displays/commit/63b83a304fbb1741ed0a502e8e46ba3af0547b4f). Each pair uses the same camera, time and lighting. Some cameras are inside the case to show the changes. Mechanical details illustrate how the exhibits work. Hardware dimensions and layouts are illustrative unless documented in the exhibit sources.

[Mechanics](#hall-1) · [Glass and glow](#hall-2) · [Solid light](#hall-3) · [Light valves](#hall-4) · [Paper](#hall-5) · [Mid-air](#hall-6) · [Depth](#hall-7)

## How to read the figures

The figures below each image measure the **whole exhibit in its opening view** in Chromium at 390 × 844 CSS pixels. They count WebGL draw calls and triangles for the model alone, excluding the room, shadow passes and reflections. The museum loads one exhibit at a time. These counts describe rendering work and cannot predict the frame rate on a particular phone.

## Reproduce the review

Run Vite for the revision being inspected. Run these commands from this checkout with Playwright and Chromium available. Set `SITE` to the Vite URL and use a different `OUT` directory for each revision. Set `IDS` to a comma-separated list of exhibit IDs to limit a run.

```sh
node scripts/model-review.mjs --check
node scripts/model-review.mjs --angles
node scripts/model-review.mjs --details
node scripts/model-review.mjs --counts
```

The checks exercise saved views and animation states. They track the mechanical TV disc through 30 scan lines, check the LCD drive ratio through a full turn, sample the retinal beam across all 32 rows and verify the rotor LEDs at 12 angles. The angle sheets include the underside and back. The detail cameras, animation times and captions are in [detail-views.json](../../scripts/detail-views.json). The counts command writes a JSON file for each exhibit.

## Hall 1

**Mechanics** · 8 exhibits · [Back to top](#display-mechanisms)

### Split-flap board

![Split-flap board before and after. A shaft joins the wheel boss to the drum. Two bands hold each motor on its shelf.](split-flap.webp)

40 → 40 draw calls · 38,848 → 41,824 triangles

### Flip-disc display

![Flip-disc display before and after. Copper windings sit on insulating bobbins around the two pole pieces beside each pivot.](flip-disc.webp)

7 → 7 draw calls · 72,772 → 122,884 triangles

### Water curtain display

![Water curtain display before and after. Short feeds connect the manifold to the valve block. Each valve ends in a hex collar and a hollow brass nozzle.](water-curtain.webp)

26 → 26 draw calls · 28,666 → 35,834 triangles

### Mechanical television

![Mechanical television before and after. The spindle and retaining nut turn with the punched disc. Each revolution scans 30 lines.](mechanical-television.webp)

22 → 22 draw calls · 28,725 → 31,148 triangles

### Kinetic mirror

![Kinetic mirror before and after. Each servo has a lead socket and two flange fasteners. Round conductors remain visible from the side.](kinetic-mirror.webp)

13 → 13 draw calls · 58,990 → 103,270 triangles

### Shape display

![Shape display before and after. Motor cans now stand proud of the boards at the foot of all three visible banks of sliders.](shape-display.webp)

11 → 12 draw calls · 34,362 → 44,442 triangles

### Refreshable braille display

![Refreshable braille display before and after. Both driver packages have raised leads connecting the case edges to the printed pads.](braille-display.webp)

13 → 13 draw calls · 67,188 → 67,476 triangles

### Drone light show

![Drone light show before and after. Diagonal struts brace the control tent. A receiver cable runs from the survey tripod to the desk.](drone-show.webp)

16 → 16 draw calls · 93,088 → 93,760 triangles

## Hall 2

**Glass and glow** · 12 exhibits · [Back to top](#display-mechanisms)

### Cathode ray tube

![Cathode ray tube before and after. The porcelain feedthrough now bolts to the base. The anode lead meets a clamped terminal.](cathode-ray-tube.webp)

15 → 15 draw calls · 40,858 → 42,990 triangles

### Neon sign

![Neon sign before and after. Stepped cable glands finish the two transformer connections behind the sign.](neon-sign.webp)

48 → 49 draw calls · 47,752 → 48,120 triangles

### Colour-wheel television

![Colour-wheel television before and after. The rear service plate shows the six-field colour order and motor synchronisation.](colour-wheel-television.webp)

15 → 15 draw calls · 11,580 → 11,580 triangles

### Vector display

![Vector display before and after. The X, Y and Z inputs now have bayonet lugs and insulated centres.](vector-display.webp)

10 → 10 draw calls · 14,832 → 17,424 triangles

### Storage tube terminal

![Storage tube terminal before and after. The keyed serial connector has 25 staggered pins inside a flared shell and two fixing posts.](storage-tube.webp)

8 → 8 draw calls · 15,384 → 22,440 triangles

### Nixie tube

![Nixie tube before and after. Each numeral is an etched strip with front, back and cut edges. The stalk goes down to the mica spacer.](nixie-tube.webp)

69 → 69 draw calls · 108,172 → 128,164 triangles

### Vacuum fluorescent display

![Vacuum fluorescent display before and after. Folded tabs and eyelets anchor the four filament tensioners to the right bus.](vacuum-fluorescent.webp)

14 → 14 draw calls · 5,254 → 7,366 triangles

### Numitron

![Numitron before and after. The terminal posts pass through the backing plate. Seven switched wires and a common return meet the base leads.](numitron.webp)

17 → 17 draw calls · 54,340 → 61,652 triangles

### Plasma display panel

![Plasma display panel before and after. Matched infrared emitters and receivers face across the display, so a finger can interrupt the beam.](plasma-panel.webp)

5 → 5 draw calls · 16,922 → 36,890 triangles

### Field emission display

![Field emission display before and after. The exposed copper rows end in separate contact pads outside the gate array.](field-emission.webp)

11 → 12 draw calls · 51,154 → 51,238 triangles

### Moving-letter news sign

![Moving-letter news sign before and after. The rails support the strip. Each contact shoe reads the same column of type as its lamps.](news-zipper.webp)

37 → 38 draw calls · 183,116 → 185,624 triangles

### Eggcrate display

![Eggcrate display before and after. Sleeves reinforce the cable trunk at each case. Six projecting louvres cover the vents above.](eggcrate.webp)

7 → 7 draw calls · 233,844 → 234,388 triangles

## Hall 3

**Solid light** · 7 exhibits · [Back to top](#display-mechanisms)

### LED display

![LED display before and after. Offset hinge leaves meet the stepped cabinet door. Three knuckles share a continuous pin.](led-display.webp)

9 → 9 draw calls · 364,770 → 365,874 triangles

### OLED

![OLED before and after. Contact tongues distinguish the three inputs. The power lead exits through a ribbed boot.](oled.webp)

8 → 8 draw calls · 4,092 → 4,692 triangles

### MicroLED

![MicroLED before and after. Bent leads connect all four sides of the driver to the board. A corner dot identifies pin one.](microled.webp)

15 → 15 draw calls · 15,898 → 16,898 triangles

### Quantum-dot display

![Quantum-dot display before and after. The wire bond lands on metallised ceramic. A gold trace joins its pad to the current-spreading fingers.](quantum-dot.webp)

39 → 39 draw calls · 8,980 → 9,556 triangles

### Thin-film electroluminescent panel

![Thin-film electroluminescent panel before and after. The rear plug has a fluted locking collar, a metal shoulder and a rubber cable seal.](thin-film-el.webp)

8 → 8 draw calls · 5,936 → 6,784 triangles

### Transparent display

![Transparent display before and after. The clock’s two winding keys have open brass wings and independent square spindles.](transparent-display.webp)

21 → 21 draw calls · 8,510 → 9,838 triangles

### Flexible display

![Flexible display before and after. A curved clamp secures the sheet to the drum. A washer and hex fastener retain the ribbed handwheel.](flexible-display.webp)

8 → 8 draw calls · 5,698 → 6,814 triangles

## Hall 4

**Light valves** · 12 exhibits · [Back to top](#display-mechanisms)

### Camera obscura

![Camera obscura before and after. The wide lens now sits inside a turned brass bezel with two pin-spanner holes.](camera-obscura.webp)

43 → 46 draw calls · 23,780 → 24,324 triangles

### Shadow play

![Shadow play before and after. Three chains of interlocking links suspend the oil dish and leave the wick clear.](shadow-play.webp)

37 → 35 draw calls · 17,286 → 32,346 triangles

### Magic lantern

![Magic lantern before and after. Four stays support the chimney cap above a hollow flue with room for exhaust.](magic-lantern.webp)

42 → 43 draw calls · 30,218 → 29,890 triangles

### Liquid crystal display

![Liquid crystal display before and after. Each optical saddle has a captive crossbar and washer for locking the layer to its rail.](liquid-crystal.webp)

22 → 22 draw calls · 6,738 → 8,338 triangles

### Hidden-image screen

![Hidden-image screen before and after. The drive wheel clears the dial and turns against a continuous track at the knurled rim.](hidden-lcd.webp)

34 → 37 draw calls · 14,146 → 14,646 triangles

### Switchable glass

![Switchable glass before and after. Separate glands guide the two leads into the driver. Four feet bridge the gap to the plinth.](switchable-glass.webp)

33 → 35 draw calls · 11,782 → 12,262 triangles

### Digital micromirror device

![Digital micromirror device before and after. Two landing posts under each tilting yoke mark the limits of mirror travel.](micromirror.webp)

12 → 12 draw calls · 20,980 → 23,164 triangles

### Liquid crystal on silicon

![Liquid crystal on silicon before and after. Bolted corner shoes locate the splitter cube on its posts without covering the optical path.](lcos.webp)

27 → 27 draw calls · 8,396 → 8,588 triangles

### Eidophor

![Eidophor before and after. The oil pump motor now rests on feet and carries cooling fins around the housing.](eidophor.webp)

24 → 24 draw calls · 25,744 → 25,936 triangles

### Scanned laser

![Scanned laser before and after. The six blue servo trimmers gain slotted adjusters and solder tabs at the circuit board.](scanned-laser.webp)

33 → 33 draw calls · 17,538 → 18,042 triangles

### Scanning fibre display

![Scanning fibre display before and after. The three input fibres enter separate ferrules. A single output leaves the mounted coupler.](scanning-fiber.webp)

43 → 46 draw calls · 21,542 → 21,770 triangles

### Projection mapping

![Projection mapping before and after. A tightening lever and metal band lock each telescoping tripod leg.](projection-mapping.webp)

12 → 12 draw calls · 12,398 → 12,674 triangles

## Hall 5

**Paper** · 6 exhibits · [Back to top](#display-mechanisms)

### Gyricon

![Gyricon before and after. Padded jaws reach the two electrode plates. The clamp knobs have raised grip ribs.](gyricon.webp)

12 → 12 draw calls · 135,864 → 136,296 triangles

### Electrophoretic ink

![Electrophoretic ink before and after. The reader’s power slider sits in a longer travel slot and has seven raised grip bars.](electrophoretic-ink.webp)

8 → 8 draw calls · 5,888 → 6,080 triangles

### Cholesteric display

![Cholesteric display before and after. Rolled clip edges guide the pen onto rubber pads sized for the barrel and grip.](cholesteric-lcd.webp)

10 → 10 draw calls · 7,266 → 7,530 triangles

### Electrowetting display

![Electrowetting display before and after. Ten studs reach the carrier outside the sealed glass walls. Each has a washer under its head.](electrowetting.webp)

13 → 13 draw calls · 30,846 → 31,758 triangles

### Interferometric modulator

![Interferometric modulator before and after. Springs curve between their collars and mirror tabs. Lower collars and padded jaws support the bottom row.](interferometric-modulator.webp)

11 → 11 draw calls · 7,688 → 12,008 triangles

### Electrochromic display

![Electrochromic display before and after. Folded strap ends, rivets and traces join the coin-cell holder to the driver strip.](electrochromic.webp)

11 → 11 draw calls · 4,914 → 5,066 triangles

## Hall 6

**Mid-air** · 10 exhibits · [Back to top](#display-mechanisms)

### Pepper's ghost

![Pepper's ghost before and after. A steel fork with brass pivots carries the angled limelight above the pit.](peppers-ghost.webp)

41 → 41 draw calls · 48,493 → 48,713 triangles

### Firework set piece

![Firework set piece before and after. Paired timber braces tie each tall post to the front and back of its foot.](lancework.webp)

47 → 51 draw calls · 13,166 → 14,494 triangles

### Illusion transmitter

![Illusion transmitter before and after. The empty sender socket exposes four turns of brass thread and an insulated centre contact.](illusion-transmitter.webp)

41 → 41 draw calls · 41,430 → 42,702 triangles

### Fog screen

![Fog screen before and after. Pull rings and a row of indexing holes show how the two telescoping stands lock.](fog-screen.webp)

29 → 29 draw calls · 13,060 → 14,100 triangles

### Persistence of vision display

![Persistence of vision display before and after. The 36 LEDs sample the picture as they sweep past it. The six driver chips sit above the board.](persistence-of-vision.webp)

16 → 17 draw calls · 7,992 → 8,064 triangles

### Swept-volume display

![Swept-volume display before and after. The rotating fold mirror now has two pivot ears and a cross shaft on the support arm.](swept-volume.webp)

30 → 31 draw calls · 14,674 → 14,794 triangles

### Static-volume display

![Static-volume display before and after. The square legs stop above the floor on adjustable spindles, locknuts and rubber pads.](static-volume.webp)

56 → 56 draw calls · 14,206 → 14,750 triangles

### Optical trap display

![Optical trap display before and after. The power supply face gains a recessed key slot, a dial pointer and a graduated scale.](optical-trap.webp)

28 → 28 draw calls · 17,950 → 18,154 triangles

### Acoustic levitation display

![Acoustic levitation display before and after. Twelve raised conductors run down the rear ribbon between two latched connectors.](acoustic-levitation.webp)

26 → 26 draw calls · 126,426 → 126,618 triangles

### Laser plasma display

![Laser plasma display before and after. The cooling umbilical now has evenly spaced ribs that follow both bends.](laser-plasma.webp)

19 → 20 draw calls · 10,798 → 13,878 triangles

## Hall 7

**Depth** · 10 exhibits · [Back to top](#display-mechanisms)

### Stereoscope and 3D glasses

![Stereoscope and 3D glasses before and after. The folding handle now turns on a transverse pin between two brass hinge cheeks.](stereoscope.webp)

40 → 40 draw calls · 19,052 → 19,272 triangles

### Glasses that pick an eye

![Glasses that pick an eye before and after. Five infrared emitters sit behind the shutter synchroniser’s red window.](stereo-glasses.webp)

33 → 33 draw calls · 29,906 → 30,386 triangles

### Parallax barrier

![Parallax barrier before and after. Insulating washers separate the mask glass from the metal spacers. Slotted fasteners secure each corner.](parallax-barrier.webp)

23 → 23 draw calls · 5,684 → 6,340 triangles

### Lenticular display

![Lenticular display before and after. The spreader cord terminates at two brass screw eyes and clears the timber between them.](lenticular.webp)

9 → 9 draw calls · 8,326 → 8,822 triangles

### Integral imaging

![Integral imaging before and after. Both ends of the panel pivot sit in a fork with washers and a retaining nut.](integral-imaging.webp)

13 → 13 draw calls · 174,754 → 175,506 triangles

### Holography

![Holography before and after. A brass index reads the bench scale beside each saddle. Ribbed knobs lock the setting.](holography.webp)

32 → 32 draw calls · 22,009 → 22,657 triangles

### Head-mounted display

![Head-mounted display before and after. The rear strap tensioner has a ribbed circumference, an index line and a recessed hub.](head-mounted.webp)

26 → 29 draw calls · 25,443 → 25,767 triangles

### CAVE

![CAVE before and after. Bearing plates bridge the gap between the overhead projector and its yoke. Hex nuts retain the pivots.](cave.webp)

41 → 41 draw calls · 24,584 → 24,920 triangles

### Virtual retinal display

![Virtual retinal display before and after. The beam follows the curved retina one row at a time. The cut nerve shows the vessels and their sheath.](retinal-display.webp)

28 → 31 draw calls · 25,172 → 26,036 triangles

### Head-up display

![Head-up display before and after. The brightness knob has raised grip ribs and a graduated arc around its white pointer.](head-up.webp)

32 → 33 draw calls · 9,493 → 9,841 triangles
