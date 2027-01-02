# Reflection hologram: collection decision and model

## Is it a principle of its own

Yes. The holography piece bends the light of a laser that comes through the plate. Here the depth of the emulsion
holds layers that reflect one colour out of white light, on the viewer's side. Four sources carry the case:

- Denisyuk's paper of 1962 says that in light with a continuous spectrum the plate reflects only the component it was exposed with.
- Gabor's Nobel lecture sets the method apart and explains the layers.
- Upatnieks, Marks and Fedorowicz (1966) write that Denisyuk showed white light reconstruction.
- Hartman's patent (filed 1966) says that a hologram made from both sides can be seen in reflected ordinary light, and one made from a single side cannot.

## The model

The picture is worked out in the shader (`replay` in `src/three/models/h7.ts`) and not acted.

- **The layers.** For every point of the picture the shader finds where the line of sight crosses the plate. The layers there stand for the difference between the light that came from the object and the light of the lamp in its first place, inside an emulsion of refractive index 1.52. This is the bisector of figure 2b in Hartman's patent, written as a vector.
- **The colour.** The lamp, where it is now, finds one wavelength that all the layers return in step. With the lamp at home that is 546 nm, the mercury line that Denisyuk used. Hartman writes that shrinkage draws the colour toward the blue. The model loses 1.2 percent of the depth, which gives 540 nm.
- **The slip.** The same sum gives the direction in which the light leaves. The place on the plate that sends a point to the eye moves as the picture slips, so it is found in five steps. The head of the far doll slips up four to five times as far as the head of the near one. At about 80 degrees it passes the top edge of the plate. By then the picture is nearly dark.

| Lamp above the axis | Far head | Near head |
| --- | --- | --- |
| 45 degrees, at home | 539 nm, 0.00 | 540 nm, 0.00 |
| 56 degrees | 526 nm, up 0.09 | 529 nm, up 0.02 |
| 67 degrees | 513 nm, up 0.19 | 521 nm, up 0.04 |
| 87 degrees, away | past the top edge of the plate | 513 nm, up 0.05 |

(In units of the model. The plate is 1.3 wide. The eye is 2.35 in front of the plate and 0.07 above its middle.)

- **The fading.** The lamp ends almost in the plane of the plate, where its light only grazes the glass and the top rail of the holder shades it. The picture dims, and then goes out. How fast it dims is set by eye. It takes in that a filament gives less light toward the blue.
- **The light on the object.** When such a plate is made, its light reaches the object through the plate. So the dolls are lit from the place of the lamp, and throw their shadows from there for good. They stand on a table of narrow boards. The cloth behind it is made to go dark upward, so that the dolls stand out.
- **The glints** on the varnish move with the eye, because the plate holds the whole wave and not one view of it.
- **Sharpness.** Paint and outlines soften with their distance from the plate, and more when the lamp is off its angle.
- **The drawing of the layers** is not a part of the device. It shows only in the view "Look at the layers", where it grows out of a small square on the plate while the hall goes dark behind it. The slice follows figure 2b of the patent: the emulsion on the lamp's side of a clear base, as figures 2b and 3 suggest when read together, and wavering layers that run up through it. The light is drawn as flat bands that move the way it travels, so that nobody takes them for rods.
- **The light in the drawing** follows the lamp. The angles and the colour come from the same sum as in the plate, for a lamp and an eye far away. Among the layers the white is drawn as a red, a blue and a green lane. The green is taken in four steps and goes back to the eye. The red and the blue go on to the black card. As the lamp leaves its angle, less light gets in and all of it dims.
- A black card backs the glass. It shows that no light comes through and that nothing stands behind the plate. In the view from behind, one corner peels back and shows that the glass is clear. Everywhere else the card is whole.
- A nesting doll is the object in Denisyuk's own diagrams of 1992. The drawing on these dolls, the table and the cloth are the museum's. Dolls this deep would have needed a laser, as the text says.
- There is no speckle, because no laser lights the plate.
- A static hologram has no clock to show. The holography piece shows no time either, so this one follows it.

## How it was reviewed

Seven rounds on 28 December 2026. In each, two new reviewers scored matched pictures of the version before and the version
after, without being told which was which. The rubric: clarity 25, physical credibility 20, composition 20, materials 15,
legibility on a phone 10, distinctiveness 10. Scores can be compared within a row and not between rows, because every
pair of reviewers grades in its own way.

| Round | Before | After |
| --- | --- | --- |
| Start | | 6.7 and 5.9 |
| 1 | 6.6 and 6.2 | 8.1 and 7.6 |
| 2 | 7.1 and 6.7 | 7.7 and 7.5 |
| 3 | 7.3 and 7.1 | 7.8 and 7.7 |
| 4 | 8.0 and 7.6 | 7.7 and 7.8 |
| 5 | 7.2 and 7.3 | 7.8 and 7.8 |
| 6 | 7.6 and 7.5 | 7.8 and 7.7 |
| 7 | 7.8 and 7.7 | 8.1 and 7.9 |

One more reviewer saw only the first version and the last: 5.2 and 7.5. The aim was 9.5, and it was not reached.

## Against photographs

Compared with a photograph of an exhibit in the National Polytechnic Museum in Sofia
([Antonio Georgiev, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:ATG_-_NPTM_Photothon_112.jpg)), a green hologram of silver clasps under a spot lamp.
It looks like a reflection hologram. Its page does not say how it was made.

- **The same:** one green over the whole plate, brighter where the lamp falls, a dark surround, and the object just behind the glass.
- **The slip** is worked out at each corner of the mesh, and is straight between them. From steep angles with the lamp far off, the steps do not quite settle.
- **The blur is an estimate.** Its size is set by eye from a lamp a few centimetres across and a band of colour about 20 nm wide. It softens the paint and the outline and is not a true blur.
- **The colours** are the nearest that a screen can show. A real 540 nm green is purer.
- **The drawing of the layers** shows nine layers where an emulsion holds dozens, and light coming back from every other one. The base is really hundreds of times thicker than the emulsion, so a piece of it is left out. The slice is turned toward the visitor, so it has a lamp and an eye of its own, drawn in line.

No photograph was put on the page. The photographs on Wikimedia Commons are licensed by the photographer, and the
hologram in them is somebody else's work. The page has two drawings from Hartman's United States patent.

## Independent check on 03374ac

The older numbers above describe the seven rounds on #51. #53 changed the framing, the rear sightline and the finish. Its isolated home render measured 35 calls and 38,885 triangles. This review changes the surrounding page only. No new phone timing or GPU count was available.

### Replay calculation

I used the centres of the head spheres used for shadows, in coordinates relative to the middle of the plate. They are (−0.17, 0.2194, −0.44) and (0.2, −0.065, −0.15). The lamp radius is 0.90 and the eye is at (0, 0.07, 2.35). The table above does not specify a point on either head. These are reproducible values for five iterations, with vertical motion measured from the replay at 45 degrees.

| Angle | Far wavelength | Far rise | Near wavelength | Near rise |
| --- | ---: | ---: | ---: | ---: |
| 45° | 539.43 nm | 0 | 539.55 nm | 0 |
| 56° | 525.66 nm | 0.090 | 528.90 nm | 0.020 |
| 67° | 513.38 nm | 0.199 | 520.27 nm | 0.038 |
| 87° | outside aperture | | 512.15 nm | 0.056 |

The internal ray keeps both tangential components and takes the signed normal component needed for length 1.52. With G equal to the object wave minus the reference wave, drying multiplies its normal component by 1/0.988. Requiring the returning wave L + rG to have the same length as the incident L gives r = −2(L·G)/(G·G), the shader’s reciprocal k. The wavelength is 546r nm. The positive exit root returns toward the lamp. The rendering limits extreme angles and approximates display colour and brightness.

In the drawing the normal has a vertical to depth ratio of sin(45°) × 0.988 / (1.52 + √(1.52² − 0.5)), about 0.244. The drawn slope is 0.25, with small ripples. The internal and external ray slopes differ because only the former uses the emulsion index. The eye stays at the home direction. The four green returns stand for many partial reflections.

At 80° the far centre crosses the plate 0.525 above its middle after five iterations and 0.563 after fifty. Both exceed the visible half-height of 0.506. The loss at the top is expected. The exact stretching near the edge may include iteration error.

### Page layout study

The daylight advice covered the lamp on a 390 × 844 viewport. The matched pictures below are **layout mockups** using #53’s checked-in Stage captures, simplified controls and English text. They do not show browser captures of the patch. In each, the two phone rows precede the two desktop rows. Columns show the whole device, dolls, back and diagram.

[Before](reflection-hologram/layout-before.jpg) · [After](reflection-hologram/layout-after.jpg)

Two fresh reviewers per round saw randomly ordered A/B sheets without the version key. Each used the six weights above. Means give all views equal weight. Compare within each row.

| Round | Reviewer 1 | Reviewer 2 | Result |
| --- | --- | --- | --- |
| Daylight advice below picture | 7.80 → 8.30 | 7.775 → 8.45 | kept |
| Controls above picture | 7.80 → 8.10 | 7.90 → 8.15 | kept |
| Balance wrapping | 7.90 → 8.00 | 7.95 → 8.05 | kept |
| Remove six pixels above keys | 7.80 → 7.80 | 8.00 → 8.00 | rejected |

Two successive gains below 0.2 ended the study. The final pair scored the retained layout 8.0/8.1, 8.6/8.8, 7.2/7.6 and 7.4/7.5 by view. The black backing still loses definition at night. The red and blue lanes are close together. Moving instructions outside the image costs vertical space. Compact landscape, embedded, classroom, picture-only and expanded modes keep their existing layouts.

## Independent review and model refinements on 9d94146

By the time this review ran, `main` had moved ahead of `0dbbe52` to `9d94146e` (51 pull requests, including #53, #54, #56, #57, #58, #92, #94, #96, #97, #98, #101, #103 and #104). On `9d94146e`, the isolated home render measured **25 draw calls and 38,387 triangles** (down from 33 calls and 38,205 triangles at `0dbbe52`), well within the 36-call / 42,000-triangle budget, with `maxOilError: 0`. No real-phone frame timing was available.

Three rounds of changes were applied to `src/three/models/h7.ts`, keeping draw calls at **25** and triangles at **38,387**:

1. **Round 1 (`9d94146e` → R1):** Added air-glass Fresnel transmission (`n = 1.52`) and clamped near-lamp `r2` in `lampOn()`; enriched the cyan-green hue curve across 478–526 nm (and synced `steps` in `reflectionLayers()` in Round 2); aligned diagram `slope` to `0.2438`; replaced the wavy sculpted emulsion cutaway slab with a clean planar block and softer front opacity; replaced the solid orange square callout with optical reticle corner brackets.
2. **Round 2 (R1 → R2):** Fixed the diagram's spectral order inside the emulsion from `B-R-G` to `B-G-R` (blue bent most on top, green middle depleted in four steps, red bottom) and launched the returning green rays from the middle green lane; terminated transmitted red/blue rays into the black backing card instead of piercing past its rear edge; raised the chevron pulse opacity floor and nudged `x0` clear of the front face; replaced vertical double zig-zags in the clear glass with subtle diagonal glint hatching; thickened the reticle corner brackets.
3. **Round 3 (R2 → R3):** Tuned the black-card absorption fade (`ABSORB = 0.036`, `smoothstep(1.0, 0.94, frac)`) so both red and blue rays cross clearly out of the glass base and dissolve inside the black card rather than dimming prematurely at the glass/card border; eased the daytime scrim in *Look at the layers* (`uDusk = (0.80 + 0.10 * night) * size`) so sunlit gallery context (wall shadow, lamp arm, window edge) remains faintly legible behind the bright diagram while keeping night mode unchanged.

Two fresh blind reviewers per round judged randomized, anonymized Option X / Option Y packs using the six weights above (scores comparable within a row, not across rows):

| Round | Reviewer 1 (Designer) | Reviewer 2 (Optics) | Result |
| --- | --- | --- | --- |
| 1 (`9d94146e` → R1) | 7.58 → 7.65 | 7.39 → 7.65 | kept |
| 2 (R1 → R2) | 7.73 → 7.99 | 7.58 → 8.07 | kept |
| 3 (R2 → R3) | 8.36 → 8.70 | 7.72 → 8.20 | kept |

In Round 3, *Look at the layers* specifically rose from **8.0 → 8.8** (Designer; day 7.8 → 8.9, night 8.3 → 8.7) and **7.15 → 8.3** (Optics; day 6.9 → 8.2, night 7.4 → 8.4). Reviewers still noted two minor physical simplifications kept for clarity: the red/blue rays stay roughly parallel instead of fanning out visibly from chromatic dispersion, and matte black card actually absorbs at its front surface rather than across part of its thickness. Note also that contact sheet packaging in Round 3 differed slightly in export resolution between R2 and R3, so both reviewers scored primarily from the matched 576 × 432 layer crops and rendered exhibit design.

Matched before/after images: [Before views](reflection-hologram/review-before-views.jpg) · [After views](reflection-hologram/review-after-views.jpg) · [Before layers (day)](reflection-hologram/review-before-layers-day.jpg) · [After layers (day)](reflection-hologram/review-after-layers-day.jpg) · [Before layers (night)](reflection-hologram/review-before-layers-night.jpg) · [After layers (night)](reflection-hologram/review-after-layers-night.jpg) · [Before cycle](reflection-hologram/review-before-cycle.jpg) · [After cycle](reflection-hologram/review-after-cycle.jpg).
