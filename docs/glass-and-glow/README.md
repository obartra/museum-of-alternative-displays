# Glass and glow · five close views

These are working illustrations of display principles. Dimensions are illustrative. In particular, the field emission cutaway uses one tip per stripe to keep the path readable at phone size. A real subpixel can have many emitters.

The [Nixie archive](../../public/media/nixie-tube/) shows the hexagonal mesh, exposed cathodes and their supports. The [field emission drawings](../../public/media/field-emission/) show the gate openings and the conductors running across one another. The other three models follow the mechanisms in the [hall catalogue](../../src/data/pieces/h2.ts) and use generic hardware.

## Rendering cost

With the dev server running, use `IDS=nixie-tube,numitron,vacuum-fluorescent,eggcrate,field-emission node scripts/model-review.mjs` with Playwright installed. The script also accepts `CHROME`, `PLAYWRIGHT` and `SITE` as described in the poster script. Run the same script in a checkout of `5e83c65` to repeat the baseline.

Both runs used Chromium with SwiftShader, a touch viewport of 390 × 844 CSS pixels, a 740 × 650 drawing buffer and the same clock reading (12:38:56 UTC). Each count comes from a single render of the model alone at its opening angle. The close views below use the museum stage with the same camera on both sides.

| Model | Draw calls before → after | Triangles before → after |
| --- | ---: | ---: |
| Nixie | 69 → 69 | 114,004 → 108,172 |
| Numitron | 79 → 17 | 60,292 → 54,340 |
| Vacuum fluorescent | 14 → 14 | 5,254 → 5,254 |
| Eggcrate | 7 → 7 | 153,188 → 233,844 |
| Field emission | 30 → 11 | 19,182 → 51,154 |

These counts exclude the room, shadows and floor reflection. They vary with the digits shown. They measure submission and geometry costs only. Actual frame times depend on the device and include pixel shading, blending and other work. The field emission display now draws 273 line segments in place of 91. The VFD repaints its canvas once per second, and the eggcrate stops uploading lamp colours when the filaments have settled.

![Nixie with a full-height honeycomb anode, ceramic collars and a narrower neon sheath](nixie-tube.webp)

![Numitron with separate terminals and insulating eyelets](numitron.webp)

![VFD showing separate phosphor bars under the grid](vacuum-fluorescent.webp)

![Eggcrate showing the stem, support wires and folded filament in unlit lamps](eggcrate.webp)

![Field emission cutaway with three aligned tips and openings per pixel](field-emission.webp)
