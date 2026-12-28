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
- **The slip.** The same sum gives the direction in which the light leaves. The place on the plate that sends a point to the eye moves as the picture slips, so it is found in five steps. The head of the far doll slips up about four times as far as the head of the near one, and nearly six times when the lamp is away.

| Lamp above the axis | Far head | Near head |
| --- | --- | --- |
| 45 degrees, at home | 539 nm, 0.00 | 540 nm, 0.00 |
| 56 degrees | 525 nm, up 0.08 | 529 nm, up 0.02 |
| 67 degrees | 511 nm, up 0.17 | 520 nm, up 0.04 |
| 87 degrees, away | 493 nm, up 0.36 | 512 nm, up 0.06 |

(In units of the model. The plate is 1.3 wide. The eye is straight in front, 2.35 away.)

- **The fading.** The lamp ends almost in the plane of the plate, where its light only grazes the glass and the top rail of the holder shades it. The picture dims, and then goes out.
- **The light on the object.** When such a plate is made, its light reaches the object through the plate. So the dolls are lit from the place of the lamp, throw their shadows from there for good, and the top of the cloth behind them is dark, because no light through the plate reached it.
- **The glints** on the varnish move with the eye, because the plate holds the whole wave and not one view of it.
- **Sharpness.** Paint and outlines soften with their distance from the plate, and more when the lamp is off its angle.
- **The enlarged block** follows figure 2b of the patent: the emulsion on a clear base, broken off above and below, and wavering layers that run up through it. The emulsion is put on the lamp's side, as figures 2b and 3 suggest when read together.
- A black card backs the glass. It shows that no light comes through and that nothing stands behind the plate.
- A nesting doll is the object in Denisyuk's own diagrams of 1992. The drawing on these dolls and the cloth are the museum's. Dolls this deep would have needed a laser, as the text says.
- There is no speckle, because no laser lights the plate.
- A static hologram has no clock to show. The holography piece shows no time either, so this one follows it.

## Against photographs

Compared with a photograph of an exhibit in the National Polytechnic Museum in Sofia
([Antonio Georgiev, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:ATG_-_NPTM_Photothon_112.jpg)), a green hologram of silver clasps under a spot lamp.
It looks like a reflection hologram. Its page does not say how it was made.

- **The same:** one green over the whole plate, brighter where the lamp falls, a dark surround, and the object just behind the glass.
- **The slip** is worked out at each corner of the mesh, and is straight between them. From steep angles with the lamp far off, the steps do not quite settle.
- **The blur is an estimate.** Its size is set by eye from a lamp a few centimetres across and a band of colour about 20 nm wide. It softens the paint and the outline and is not a true blur.
- **The colours** are the nearest that a screen can show. A real 540 nm green is purer.
- **The enlarged block** shows about a dozen layers where an emulsion holds dozens. The base is really hundreds of times thicker than the emulsion. The rays stay while the lamp is away.

No photograph was put on the page. The photographs on Wikimedia Commons are licensed by the photographer, and the
hologram in them is somebody else's work. The page has two drawings from Hartman's United States patent.
