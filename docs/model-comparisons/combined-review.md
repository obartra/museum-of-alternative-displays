# Review of the four additions

Run `node scripts/model-review.mjs --check` against the development server. Set IDS to aerial-imaging-plate,grating-light-valve,ferrofluid-display,photochromic-paint to restrict the run.

- The aerial plate uses an enlarged grid and an angular aperture. The matte enclosure screens the source. Side views should lose the image. The shader omits ghosts and diffraction.
- The valve retains the preceding sweep ahead of the selected column. The test checks that the ribbons move and clear the die. Travel, scan speed and optical paths are illustrative.
- The droplet test crosses 12:59 to 13:00 and checks the hold on both sides. The channels represent the reservoir, without modelling return flow.
- The paint test samples blank, writing, holding and faded states. The indicator follows the accelerated writing interval.
- The silent film shows an operating trace during warm-up. It does not document a complete cold start.

Software rendering checks cannot establish performance on physical phones or headsets.
