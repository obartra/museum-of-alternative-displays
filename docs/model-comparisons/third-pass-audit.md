# Third-pass independent exhibit fidelity and accuracy audit (15 December 2026)

Base head inspected: `review/gap-fidelity-second-pass` (`96be9fc3ae5eb6803882ba2016edfd0959e50d91`).

This audit reviews the four new interactive exhibits (`aerial-imaging-plate`, `grating-light-valve`, `ferrofluid-display`, `photochromic-paint`) from six independent perspectives—historian, physicist, hardware engineer, 3D artist, museum curator, and first-time visitor—based on code inspection (`src/three/models/{h1,h4,h5,h6}.ts`, `src/data/pieces/{h1,h4,h5,h6}.ts`, `src/data/people.ts`), rendered day/night posters (`public/posters/*-{day,night}-760.webp`), and existing regression tests (`docs/model-comparisons/combined-review.md`, `second-pass.md`).

## 1. Aerial imaging plate (`src/three/models/h6.ts`, Hall 6)

- **Historian**: Correctly credits Satoshi Maekawa, Kouichi Nitta, and Osamu Matoba for the 2006 experimental transmissive mirror plate (`Proc. SPIE 6392`, 63920E). Attribution audit notes that later commercial "Aerial Imaging Plate (AIP)" patents belong to Asukanet (Makoto Otsubo, US 8,702,252; Hirokazu Hashikawa, US 8,867,136) while NICT's DCRA technology was commercialized by Parity Innovations; the label avoids over-claiming commercial inventorship.
- **Physicist**: Orthogonal mirror cells (`theta = -Math.PI / 4`, perpendicular walls) correctly represent double reflection forming a plane-symmetric real image (`sourceY = -0.19`, image at `+0.19`, `source.scale.y = -1` for depth/vertical reversal). The shader enforces viewing-cone drop-off (`smoothstep(0.30, 0.72, ...)` and aperture bounds) and honestly discloses in code and notes that it is an illustrative camera-dependent shader proxy rather than physical ray tracing, ghosting, or diffraction simulation.
- **Hardware engineer**: Inclined optical frame with side brackets, matte source chamber, front viewing baffle, opaque edge mask, and corner retainers are mechanically coherent without inventing proprietary commercial housings.
- **3D artist**: Crisp day and night readability; glowing blue floating clock cleanly separates from the dark baffled source chamber; enlarged mirror grid is legible in both gallery and `mirrors` detail views.
- **Museum curator & first-time visitor**: Label text ("Turn the model to see the clock disappear when you move out of its viewing range") matches the shader behaviour directly. The new `mirrors` classroom guess activity guides visitors to inspect the two perpendicular walls per cell and recognise the model's simplifications.

## 2. Grating light valve (`src/three/models/h4.ts`, Hall 4)

- **Historian**: Separates the 1992 deformable grating modulator (`Olav Solgaard`, `Francisco S. A. Sandejas`, `David M. Bloom`, *Optics Letters* 17(9)) from the 1994 high-resolution display paper (`Raj B. Apte`, `Francisco S. A. Sandejas`, `William C. Banyai`, `David M. Bloom`, Hilton Head 1994) without retroactive authorship. Attribution audit notes later Silicon Light Machines 1D scanned projection engineers (David T. Amm, Robert W. Corrigan et al.) as documented commercial context.
- **Physicist**: Correctly distinguishes flat-ribbon specular reflection (0th order aimed into the beam stop) from alternate-ribbon electrostatic deflection (`k % 2 === 1`, fixed ends via `(1 - u^2)^2` profile) sending light into `+1` and `-1` diffraction orders. Right panel models temporal scan accumulation (`x <= column ? grid : previous`) rather than mere column highlighting.
- **Hardware engineer**: Raised clamping rails, patterned lower electrodes (`Z - 0.010`, clear of maximum ribbon deflection `Z + 0.028 - 0.034 = Z - 0.006`), gold end contacts, and mechanically supported collimated source and stop form a legible benchtop schematic.
- **3D artist**: High visual contrast in both day and night modes (`inDark: 'better'`, green glow); ribbon motion and electrode layers are clearly legible in the `ribbons` close-up.
- **Museum curator & first-time visitor**: Label text matches the live sweeping scan and alternating ribbon movement; classroom activity directly connects ribbon bending to outgoing beam selection.

## 3. Ferrofluid display (`src/three/models/h1.ts`, Hall 1)

- **Historian**: Credits `Lubomyr T. Romankiw`, `Marko M. G. Slusarczuk`, and `David A. Thompson` for IBM's 1975 *Liquid Magnetic Bubbles* paper and 1976 patent (`US3972595A`), and keeps `Sachiko Kodama` and `Minako Takeno` (`Protrude, Flow`, begun 2000) explicitly marked `aside: true` so artistic ferrofluid sculpture is never conflated with IBM's droplet shift register.
- **Physicist & hardware engineer**: Alternating permalloy T and I propagation elements (`Propagation bars` + `Propagation stems`), peripheral feed/return channels, and upper reservoir accurately represent the patent's schematic shift-register topology. Code and notes honestly state that fluid dynamics, magnetic field strength, and return-flow mass conservation are not simulated.
- **3D artist**: Opaque matte dark droplets (`0x101112`, roughness `0.63`) avoid misleading glossy specular artifacts; crisp daylight readability (`inDark: 'vanishes'`) matches a reflective dark-on-light liquid cell; minute-transition shift animation (`phase` 4–9s) moves droplets smoothly across rows.
- **Museum curator & first-time visitor**: Label and classroom prompt correspond directly to the pause-and-shift droplet cycle visible in the `drops` detail view.

## 4. Photochromic paint (`src/three/models/h5.ts`, Hall 5)

- **Historian**: Credits all four authors of *UbiChromics* (`Amani Alkayyali`, `Yasha Iravantchi`, `Jaylin Herskovitz`, `Alanson P. Sample`, PACM HCI Vol. 6 Issue ISS, 2022, DOI `10.1145/3567714`). Attribution audit notes MIT CSAIL's earlier *Photo-Chromeleon* (2019) as documented predecessor context.
- **Physicist & hardware engineer**: Co-located writing aperture (`Writing aperture`) aimed along local `+Z` at the painted board, triple depth-sensor lenses, and writing-state indicator (`Write indicator`, visible only during active sweep `sweep < 1`) accurately reflect the UbiChromics system without inventing a visible UV beam in air. Each column fades independently according to its own exposure time (`age = Math.max(0, phase - write * 2.2 - 7)`), and the accelerated 14-second teaching cycle is explicitly disclosed.
- **3D artist**: High-roughness matte board (`roughness: 0.94`, `metalness: 0`) reads convincingly as reflective paint rather than an emissive screen and properly vanishes in dark mode (`inDark: 'vanishes'`).
- **Museum curator & first-time visitor**: Label, women's tour narration, and classroom activity all match the observed write → hold → left-to-right fade sequence.

## Remaining limitations (explicitly unverified)

- Physical phone and VR/AR headset performance and interaction testing remain unverified (software rendering only).
- Full collection photo-reference comparison against every historical photograph remains incomplete outside the four reviewed exhibits and the 15 portrait provenance checks.
