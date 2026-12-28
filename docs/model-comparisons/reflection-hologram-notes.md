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
