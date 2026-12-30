# How large each piece really is

[Back to the handbook](handbook.md)

Every piece belongs to one of five groups, and each group is shown in one way (`src/three/scale.ts`):

- **A, real size.** The thing itself on the block, and "1:1".
- **B, small.** Two kinds. What a visitor can take in with the bare eye when stepping up stands there by itself at its real size, with "1:1", on a small plinth: a headset, a reader, a postcard. Only what the eye cannot make out goes under a lens: less than about 12 cm, or with parts that are the point of the object and too fine to see. There the thing lies at its real size with "1:1", and over it leans a lens that shows it enlarged: "×5". (Until 30 December 2026 everything under about 0.4 m had a lens.)
- **C, microscopic.** The same lens: "×6000". No real lens does that: it says "enlarged", and how much.
- **D, larger than the block.** A model to scale with a standing person of 1.70 m at the same scale: "1:5". What one can go into has a room of its own behind the blind wall of its hall, at its real size, with a doorway to walk through (`ROOMS` in `src/three/walk/plan.ts`). Four have one: the camera obscura, the shadow play, Pepper's ghost and the CAVE.
- **E, huge.** The thing outside the windows at its real size, its parts on the block at theirs, and a small model. One view stands at the window, by night.

## What they stand on

A large block makes a crumb of a small thing, however true its size. So there are plinths of a few sizes in the same concrete (`src/three/plinths.ts`), each as high as its object asks for, for somebody whose eyes are 1.60 m above the floor:

| Plinth | Wide and deep | High | For |
|---|---|---|---|
| Large | 2.20 m | 1.17 m | Sets, boards and models |
| Lens | 1.70 m | 0.86 m | What lies under a lens. Lower, so that one looks down through it |
| Middle | 1.10 m | 1.05 m | What one could carry in both arms: flip-disc, mechanical-television, persistence-of-vision |
| Small | 0.50 m | 1.14 m | A head, or what is as large as one: led-display, cholesteric-lcd, swept-volume, stereoscope, head-mounted |
| Smallest | 0.44 m | 1.27 m | What lies in a hand: nixie-tube, electrophoretic-ink, lenticular |
| Low | as wide as it takes | 0.12 m | What stands on the floor by itself: kinetic-mirror, shape-display, storage-tube, switchable-glass |

**Parts of a body.** They are checked against each other, not only each against its own source. The head under the headset is 152 mm wide, 197 mm deep and 230 mm from chin to crown, and the lenses in the headset are 63 mm apart. The standing person is 1.70 m tall.

Built so far, 47 of 70:

- A: split-flap, flip-disc, mechanical-television, kinetic-mirror, shape-display, storage-tube, transparent-display, magic-lantern, switchable-glass, persistence-of-vision
- B, by itself: nixie-tube, led-display (one module of 32 cm), cholesteric-lcd, electrophoretic-ink, swept-volume, stereoscope, lenticular, head-mounted
- B, under the lens: braille-display, ferrofluid-display, vacuum-fluorescent, numitron, thin-film-el, lcos, scanning-fiber, electrochromic, optical-trap, acoustic-levitation, laser-plasma, retinal-display, and parallax-barrier: its panel is 77 mm wide, and its slits are far too fine to see
- C: micromirror, gyricon, electrowetting, field-emission, quantum-dot, grating-light-valve, interferometric-modulator
- D: water-curtain, news-zipper, lancework, fog-screen, and with a room camera-obscura, shadow-play, peppers-ghost, cave
- E: drone-show
- Of these, some show a thing of which only one part has a published size, or in which the parts are not to one scale. Their plate names the part and says how many times larger it is seen, and nothing beside them says 1:1 (`part` in `lens.ts`). The thing on the stand has a likely size. Numbers are rounded:
  - field-emission, "pixel ×250": 78 mm in the lens, 0.300 to 0.325 mm in truth, so ×240 to ×260. There is one tip under each colour stripe, three to a dot, where a real pixel has very many
  - quantum-dot, "pixel ×3000": 810 mm in the lens. Pixels of the first Samsung panels, worked out from 34 inches at 3440 x 1440 and 55 and 65 inches at 3840 x 2160: 0.23, 0.32 and 0.37 mm, so ×2200 to ×3500. The dots themselves are drawn far larger than that
  - grating-light-valve, "ribbons ×2300": by their length ×2290, by their width ×2380. They stand a little too close together: by their spacing it is ×1980. The lenses and the screen are not to that scale
  - interferometric-modulator, "mirror ×5500": 137 mm in the lens, 25 µm in an early published design. Later ones are only described as tens of micrometres, so between 25 and 100 µm it is ×1400 to ×5500. This is the least certain number of all
  - optical-trap, "picture ×33": 330 mm in the lens, 10 mm in truth. The machine under it is seen about 3 times larger
  - laser-plasma, "picture ×110": a cube of 223 mm in the lens, and of 2 mm in the machine whose space is 8 mm³. The authors' other machine had 1 mm³, and their scanner covers 10 x 10 mm, so ×22 to ×220

The other 23 stand as they were. They are things that can be seen without a lens (a set, a wall, a table), and no source has been found, or for eleven of them looked for yet, that gives a size for what the model shows, so they have no plate: cathode-ray-tube, neon-sign, colour-wheel-television, vector-display, plasma-panel, eggcrate, oled, microled, flexible-display, liquid-crystal, hidden-lcd, eidophor, scanned-laser, projection-mapping, photochromic-paint, illusion-transmitter, static-volume, aerial-imaging-plate, stereo-glasses, integral-imaging, holography, reflection-hologram, head-up.
A number is engraved only where there is a source. "Unknown" says so. **No source found** means that somebody looked, in this work or when halls 1 and 2 were rebuilt (`docs/references/`). **Not looked up yet** means just that. "Before" is the size of the model as it stood in the hall before this work, and its factor against the real thing.

| Piece | Group | Real size | Example and source | Before, m | Factor before |
| --- | --- | --- | --- | --- | --- |
| split-flap | A | One flap module 73.6 x 152.4 mm, letters 63.5 mm. Our board of 26 by 7 modules is then 1.95 m wide and 1.24 m high. A Solari board from an airport: 3305 x 1666 x 200 mm | [Oat Foundry, boards for stations](https://www.oatfoundry.com/split-flap-departure-boards/); [MoMA 500.2004, Solari di Udine, 1996](https://www.moma.org/collection/works/91954) | 1.95 x 0.80 x 0.36 | unknown (it was a clock, not a board) |
| flip-disc | A | Disc 13.5 mm across. Our board of 29 by 9 is then 0.48 m wide | [AlfaZeta XY5](https://flipdots.com/en/products-services/flip-dot-boards-xy5/) | 1.95 x 0.95 x 0.35 | unknown |
| water-curtain | D | Modules of 1 m side by side, fall of 3 to 15 m. Ours: 2.6 m wide, 3.0 m of fall, 3.7 m with its frame | [digitalwatercurtain.com](https://www.digitalwatercurtain.com/faqs/) | 1.52 x 1.50 x 0.50 | unknown |
| mechanical-television | A | Disc about 0.50 m (20 inches) across. The whole set: 695 x 550 x 320 mm | Baird Televisor, 1930: [Graces Guide](https://www.gracesguide.co.uk/John_Logie_Baird), [Radiomuseum](https://www.radiomuseum.org/r/plessey_baird_televisor.html) | 1.66 x 1.50 x 0.85 | unknown |
| kinetic-mirror | A (for a while D: on the large block it would have ended 3.2 m above the floor. It stands on a low plinth now) | 1.70 m wide, 2.03 m high, 0.25 m deep | Wooden Mirror, Daniel Rozin: [UBC Wiki (repo reference sheet)](https://wiki.ubc.ca/Wooden_Mirror) | 1.10 x 1.50 x 0.49 | 1:1.6 |
| shape-display | A | Field 381 x 381 mm, machine 1.10 m high | inFORM, MIT: [inFORM paper (repo reference sheet)](http://tangible.media.mit.edu/project/inform/) | 0.87 x 1.49 x 0.94 | ×1.3 |
| braille-display | B | Cells 6.4 mm apart, dots 2.5 mm apart. Our eleven cells: 85 mm wide | Standard braille cell: Braille standard (repo reference sheet, no page cited) | 1.95 x 0.55 x 1.32 | ×23 |
| drone-show | E | Show 150 x 140 m, flown 30 to 120 m up. One drone 384 x 384 x 93 mm | Intel, 300 drones; Intel Shooting Star: [Intel planning brief and fact sheet](https://www.intel.com/content/dam/www/public/us/en/documents/brief/planning-for-your-intel-drone-light-show-brief.pdf) | 1.95 x 1.49 x 1.95 | 1:100 (figure), 1:17 (drones) |
| ferrofluid-display | B (first sorted A: with droplets of the size the patent gives, the cell lies in a hand) | Droplets 0.25 to 2.5 mm. Our cell, with droplets of 2.5 mm: 71 mm wide | [US patent 3,972,595](https://patents.google.com/patent/US3972595A/en) | 1.43 x 1.50 x 0.57 | unknown |
| cathode-ray-tube | A | unknown | No source found | 1.22 x 1.20 x 1.95 | unknown |
| neon-sign | A | unknown | No source found | 1.95 x 1.33 x 0.47 | unknown |
| colour-wheel-television | A | unknown | No source found | 1.53 x 1.56 x 1.60 | unknown |
| vector-display | A | unknown | No source found | 1.40 x 1.14 x 1.95 | unknown |
| storage-tube | A | 1.05 m high, 0.46 m wide, 0.72 m deep | Tektronix 4010: [Maintenance manual, table 2-11 (repo reference sheet)](https://www.manualslib.com/manual/828101/Tektronix-4010.html?page=36) | 0.67 x 1.50 x 1.03 | ×1.4 |
| nixie-tube | B, by itself | Glass 29.5 mm across, figure 40 mm high. Our six-tube clock: 229 mm wide | IN-18: [tube-tester.com; neonixie-l for the glass](https://www.tube-tester.com/sites/nixie/data/in18.htm) | 1.95 x 0.74 x 0.54 | ×8.5 |
| vacuum-fluorescent | B | Module 103 x 53.5 mm | Futaba GP9002A01A: [application note](https://cdn-shop.adafruit.com/datasheets/GP9002A%20Appnote.pdf) | 1.95 x 0.90 x 0.70 | ×19 |
| numitron | B | Glass 20.5 mm across, 41 mm high, figure 15 mm | RCA DR2010: [tube-tester.com (repo reference sheet)](https://www.tube-tester.com/sites/nixie/data/DR2010/dr2010.htm) | 1.95 x 1.00 x 0.77 | ×18 |
| plasma-panel | A | unknown | No source found | 1.53 x 1.50 x 1.79 | unknown |
| field-emission | C | Pixels 300 to 325 µm apart | [US patent 5,708,325](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5708325) | 1.95 x 0.92 x 1.15 | ×430 (pixel) |
| news-zipper | D | Band 1.52 m high, 112 m long | Motograph News Bulletin, Times Tower, 1928: [Wikipedia (repo reference sheet)](https://en.wikipedia.org/wiki/Motograph_News_Bulletin) | 1.49 x 1.50 x 0.97 | 1:4.5 |
| eggcrate | A | unknown | No source found | 1.95 x 0.82 x 0.35 | unknown |
| led-display | B, by itself | Cabinet 960 x 960 x 108 mm, lamps 10 mm apart. One module 320 x 160 mm | Outdoor P10: [Dahua PHGOA10](https://material.dahuasecurity.com/uploads/soft/20210401/DHI-PHGOA10-SH.pdf) | 1.95 x 1.44 x 0.28 | unknown |
| oled | A (moved, Os agreed: our model is a whole thin screen on a stand) | For small panels only: 0.96 inch, 26.7 x 19.3 mm, dots 0.17 mm. Our large screen: unknown | [Densitron DD-12864BY-1A data sheet](https://marketplace.oled-info.com/view/52/Trl096-12864) | 1.95 x 1.38 x 0.45 | unknown |
| microled | A or D (first sorted C: our model is a wall of tiles. A single LED would be the detail) | Single LED 5 to 20 µm. Our wall tile: unknown | Kansas State University patent, 2002 (archive caption) | 1.87 x 1.50 x 0.94 | unknown |
| quantum-dot | C | Panels of 34, 55 and 65 inches. Their pixels, worked out: 0.23, 0.32 and 0.37 mm. The page gives the sizes in inches. The resolutions, 3440 x 1440 and 3840 x 2160, are not from it | First QD-OLED panels, Samsung Display: [The Elec](https://thelec.net/news/articleView.html?idxno=3746) | 1.89 x 1.50 x 1.24 | ×3,500 to ×5,700 (pixel) |
| thin-film-el | B (first sorted A: too small to be seen on the block) | Lit area 80 x 40 mm, 160 x 80 dots. Ours: 80 x 51 mm | Lumineq ELT160.80.50: [maker's data](https://www.lumineq.com/hubfs/transparent-displays/datasheet/ELT%20160.80.50.pdf) | 1.95 x 1.30 x 0.70 | unknown |
| transparent-display | A | 1225.5 x 810.1 x 4.9 mm | LG 55EW5G: [LG](https://www.lg.com/my/business/information-display/oled-signage/55ew5g-a) | 1.35 x 1.50 x 0.93 | unknown |
| flexible-display | A | Open 158.4 x 143.2 x 4.2 mm, folded 158.4 x 72.8 x 8.9 mm. Our model is a screen that rolls up, not a folding telephone: its size is unknown | Samsung Galaxy Z Fold7: [Samsung](https://image-us.samsung.com/us/smartphones/galaxy-z-fold7/pdf/Q7_B2B_Spec_Sheet_R3Lc.pdf) | 1.95 x 1.47 x 0.59 | unknown |
| camera-obscura | D | A dark room of any size. With a table: 1.37 m across (Kirriemuir). Our room: 4.2 x 5.3 x 3.1 m | [Kirriemuir Camera Obscura](https://www.kirriemuircameraobscura.com/history-camera-obscuras) | 1.66 x 1.21 x 1.95 | 1:2.5 (our room) |
| shadow-play | D | Cloth 2 to 12 m long and 1.5 to 2.5 m high. Ours: 3.3 x 1.36 m | Kelir of Java: [Balik Kelir](https://balikkelir.com/kelir/) | 1.90 x 1.50 x 1.09 | 1:1.9 (cloth) |
| magic-lantern | A | Length 590, height 530, breadth 320 mm. Ours: lamp house 0.30 m wide | J. A. Sinclair lantern, Whipple Museum 12824: [Whipple Museum catalogue](https://collections.whipplemuseum.cam.ac.uk/objects/12824) | 1.48 x 1.50 x 1.55 | not yet |
| liquid-crystal | C | Gap filled with liquid crystal: 4 to 8 µm | [Liquid Crystal Technologies](https://irkr.fei.tuke.sk/DigitalnaTelevizia/prednasky/15_11_2016/Basic%20Operation%20of%20an%20LCD%20Display.pdf) | 1.86 x 1.42 x 1.95 | unknown |
| hidden-lcd | A | unknown | Not looked up yet | 1.63 x 1.50 x 0.66 | unknown |
| switchable-glass | A | Made to order, panels up to 1.8 x 4 m, 6 to 12 mm thick | [Pro Display](https://prodisplay.com/wp-content/uploads/2022/04/Switchable-Smart-Glass-Datasheet.pdf) | 1.46 x 1.50 x 0.79 | unknown |
| micromirror | C | Mirrors 13.68 µm apart. Chip package 32.2 x 22.3 mm, mirrors 10.9 x 8.2 mm | TI DLP550HE, 800 x 600: [TI data sheet](https://www.ti.com/product/dlp550he) | 1.94 x 1.50 x 1.31 | ×10,400 (mirrors), ×58 (chip) |
| lcos | B (moved, Os agreed: the chip is 15 mm across, and the model shows the projector round it) | Active area 15.36 x 8.64 mm, pixels 8 µm apart | HOLOEYE PLUTO-2.1: [Maker's data](https://photonics.com/Buyers_Guide/Products/PLUTO-21_LCOS_Spatial_Light_Modulator/psp9900) | 1.95 x 1.11 x 1.01 | ×26 |
| eidophor | D | Power supply 1095 x 683 x 650 mm. The projector: not stated | [Science Museum Group co8356533](https://collection.sciencemuseumgroup.org.uk/objects/co8356533/jovy-eidophor-television-projector-power-supply) | 1.69 x 1.50 x 0.77 | unknown |
| scanned-laser | A | unknown | Not looked up yet | 1.86 x 1.50 x 1.67 | unknown |
| scanning-fiber | B | Fibre 80 µm, piezo tube 0.4 mm, tip 1 mm across and under 10 mm long. The screen in our model is not to scale | 1-mm catheterscope, University of Washington: [SPIE 6852-07, 2008](https://remotesensing.spiedigitallibrary.org/conference-proceedings-of-spie/6852/685207/1-mm-catheterscope/10.1117/12.765983.full) | 1.95 x 0.89 x 1.06 | ×122 |
| projection-mapping | D | unknown | Not looked up yet | 1.43 x 0.82 x 1.95 | unknown |
| grating-light-valve | C | Ribbons 3 µm wide, 100 µm long, 4 µm apart | Six-ribbon GLV: [Taylor & Francis engineering reference](https://taylorandfrancis.com/knowledge/Engineering_and_technology/Electrical_%26_electronic_engineering/Grating_light_valve) | 1.95 x 0.98 x 1.13 | ×3,226 (across), ×3,728 (along) |
| gyricon | C | Beads about 100 µm across | Gyricon sheet: [US patent 8,830,072 (cites the Gyricon patents)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8830072) | 1.95 x 1.12 x 0.46 | ×1,114 |
| electrophoretic-ink | B, by itself (first sorted C) | Reader 176.7 x 127.6 x 7.8 mm. Capsules about 100 µm | Kindle Paperwhite, 2024: [iFixit](https://www.ifixit.com/c/Kindle_Paperwhite_12th_Gen). Capsules: [US patent 6,621,766](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6621766) | 1.07 x 1.50 x 0.54 | unknown |
| cholesteric-lcd | B, by itself | 146 x 227 x 4.4 mm | Boogie Board Jot 8.5: [Officeworks](https://officeworks.com.au/shop/officeworks/p/boogie-board-8-5-jot-ewriter-grey-bbjot85gy) | 1.95 x 1.51 x 1.17 | unknown |
| electrowetting | C | Cells 200 x 200 µm | Test sample, Micromachines 2019: [Micromachines 10, 341, figure 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC6562537/figure/micromachines-10-00341-f001) | 1.95 x 1.19 x 1.40 | ×2,120 |
| interferometric-modulator | C | Mirrors 25 µm square. Later ones: tens of micrometres | Etalon: [IS&T 50th Annual Conference, 1997](https://www.imaging.org/common/uploaded%20files/pdfs/Papers/1997/IST-0-4/191.pdf), [MIT Technology Review, 2011](https://www.technologyreview.com/2011/11/15/189719/e-reader-display-shows-vibrant-color-video/) | 1.95 x 1.09 x 0.64 | ×9,200 (mirror) |
| electrochromic | B (first sorted A: a printed label lies in a hand) | Label with two figures 46 x 34 mm, 0.3 mm thick. Ours: 46 x 31 mm, on a card. Segments 1 to 100 mm. The window behind it: a sample at the same scale, its size is not sourced | Ynvisible DISP430V1PV1: [maker's shop](https://www.ynvisible.com/product/double-digit-display-pack-of-3) | 1.95 x 1.33 x 1.10 | ×28 |
| photochromic-paint | A? (first sorted B: our model is a piece of wall with a writer. Size to be found) | unknown | Not looked up yet | 1.95 x 1.27 x 0.98 | unknown |
| peppers-ghost | D | unknown. Ours, to the size of its ghost and furniture: 5.2 m wide, 3.8 m high | No measure found. Construction: [Pepper, 1890](https://www.gutenberg.org/ebooks/72672) | 1.95 x 1.42 x 1.71 | 1:1.7 |
| lancework | E, or D (first sorted E: our frame is 10 x 5 ft, not a 200 ft set piece) | Set pieces up to 61 m (200 ft) long. Our frame: 10 x 5 ft at 1:2, and after dark a set piece of 200 ft outside the windows | Brock displays, Crystal Palace: [Brock, Pyrotechnics, 1922 (label)](https://www.gutenberg.org/ebooks/64922) | 1.89 x 1.50 x 0.72 | 1:1.6 |
| illusion-transmitter | A | unknown | Not looked up yet | 1.95 x 0.95 x 1.69 | unknown |
| fog-screen | D | Unit 2.40 m wide, 0.59 m deep, 0.60 m high. Fog 2.20 m wide | FogScreen eMotion: [Maker's data](https://www.fogscreen.com/?p=1590) | 1.85 x 1.50 x 1.47 | 1:1.6 |
| persistence-of-vision | A | Circle 42 cm across, 1000 to 1200 turns a minute | LED fan: [Huake](https://www.scribd.com/document/430103017/Manual-Hologram-Led-Fan) | 1.33 x 1.50 x 0.83 | unknown |
| swept-volume | B, by itself | Dome 25 cm across | Perspecta: [Favalora 2009 (label)](https://en.wikipedia.org/wiki/Volumetric_display) | 2.20 x 1.47 x 2.20 | ×7.0 |
| static-volume | B (moved, Os agreed: the real cube is 15 mm: you can hold it) | Cube 15 mm on each side. That is the block of glass beside our model. The stack of sheets itself: unknown | Downing prototype, 1996: [Science 1996; Technology Review 1997 (label)](https://doi.org/10.1126/science.273.5279.1185) | 1.96 x 1.44 x 1.93 | ×72 |
| optical-trap | B | Picture 1 cm high, its points about 10 µm. Whole device: unknown | [Brigham Young University](https://physics.byu.edu/docs/publication/3344), [Smalley and others, Nature 2018 (label)](https://doi.org/10.1038/nature25176) | 1.95 x 1.45 x 1.20 | ×60 (picture) |
| acoustic-levitation | B (first sorted A: too small to be seen on the block) | Bowls 9 cm apart, sources 10 mm across, a droplet of 1 to 2.4 mm. That is a smaller kind with one axis. The display of 2019: unknown | TinyLev: [arXiv 2307.00400](https://arxiv.org/pdf/2307.00400) | 1.19 x 1.50 x 1.19 | unknown |
| laser-plasma | B | Pictures within 1 mm³ and 8 mm³, by two machines. Whole device: unknown | [Ochiai and others, 2015 (label)](https://arxiv.org/pdf/1506.06668.pdf) | 1.95 x 1.35 x 1.00 | ×204 (picture) |
| aerial-imaging-plate | A | unknown | Not looked up yet | 1.95 x 1.05 x 1.45 | unknown |
| stereoscope | B, by itself | Viewer 182 mm broad, 172 mm high, 125 mm deep | Whipple Museum 12798: [Whipple Museum catalogue](https://collections.whipplemuseum.cam.ac.uk/objects/12798) | 1.80 x 1.50 x 1.78 | not yet |
| stereo-glasses | A | unknown | Not looked up yet | 1.71 x 1.50 x 1.34 | unknown |
| parallax-barrier | B (first sorted A: too small to be seen on the block) | Console 134 x 74 x 21 mm closed, screen 76.8 x 46.1 mm | Nintendo 3DS: [manual](https://manualsonline.com/manuals/mfg/nintendo/ctrsbaaa.html?p=42), [screen, 2DS manual](https://www.manualslib.com/manual/1091678/Nintendo-2ds.html?page=45) | 1.95 x 1.43 x 0.56 | unknown |
| lenticular | B, by itself | Postcard 148 x 105 mm (A6) | [MOO, postcard sizes](https://www.moo.com/blog/au/inspiration/postcard-sizes-dimensions-guide) | 1.84 x 1.50 x 0.68 | unknown |
| integral-imaging | B | unknown | Not looked up yet | 1.71 x 1.50 x 0.56 | unknown |
| holography | A | unknown | Not looked up yet | 1.95 x 1.44 x 1.68 | unknown |
| reflection-hologram | A | unknown | Not looked up yet | 1.55 x 1.50 x 0.98 | unknown |
| head-mounted | B, by itself | Headset 184 x 160 x 98 mm | Meta Quest 3: [Android Central](https://www.androidcentral.com/gaming/virtual-reality/meta-quest-3) | 1.49 x 1.50 x 1.30 | unknown |
| cave | D | Room 3.05 x 3.05 x 3.05 m (10 ft), in a hall 9.1 x 6.1 x 4.0 m | The CAVE, EVL Chicago: [Cruz-Neira and others, SIGGRAPH 93](https://www.evl.uic.edu/documents/siggraph93-cave-cruz-neira.pdf) | 1.86 x 1.50 x 1.48 | 1:2.9 |
| retinal-display | B | Eye 24 mm across. The projector: unknown | [BioNumbers 109680](https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109680) | 1.10 x 1.26 x 1.95 | unknown |
| head-up | A | unknown | Not looked up yet | 1.64 x 1.50 x 0.92 | unknown |
