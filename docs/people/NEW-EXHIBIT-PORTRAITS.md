# Recovered new-exhibit portrait batch

The exact missing local commit `ab87fc063f2c2fbf9d0187a9ef0a8c19bf6c79be` was reconstructed from Os's exported thin Git bundle. The original root tree hash was reproduced, the accepted full WebPs, small WebPs and OG JPEGs were resolved by path, and each recovered asset was verified against its original Git blob SHA before committing it. This is a portrait-only branch based on the exhibit improvements in #35, not the women's tour in #36.

## Independent visual review supplied by Os

| Exhibit | Person | Review outcome | Reference |
| --- | --- | --- | --- |
| Aerial imaging plate | Kouichi Nitta | Pass | IEEJ and Osaka University/SPIE |
| Aerial imaging plate | Osamu Matoba | Pass | Kobe University and IEEJ |
| Grating light valve | Olav Solgaard | Pass | Stanford Bio-X |
| Grating light valve | Francisco S. A. Sandejas | Pass | Xepto Academy |
| Grating light valve | David M. Bloom | Identity matches; verify age discrepancy | Optica archival biography |
| Ferrofluid display | Lubomyr T. Romankiw | Pass | National Inventors Hall of Fame |
| Ferrofluid display | David A. Thompson | Pass | National Inventors Hall of Fame |
| Ferrofluid display | Sachiko Kodama | Pass | UEC, artist website and IAMAS |
| Ferrofluid display | Minako Takeno | Pass; label size only | IAMAS Interaction '01 p. 54 |
| Photochromic paint | Amani Alkayyali | Pass | University of Michigan ISC Lab |
| Photochromic paint | Jaylin Herskovitz | Pass | Tufts and University of Michigan ISC Lab |
| Photochromic paint | Yasha Iravantchi | Pass | Personal website and University of Michigan ISC Lab |
| Photochromic paint | Alanson P. Sample | Pass | Personal website |

**Hold:** Raj B. Apte and Satoshi Maekawa did not match their cited photographs and are not registered or included in the public asset tree. Replace with new independently reviewed studies if available. William C. Banyai and Marko M. G. Slusarczuk remain credited but unpictured. Bloom is retained on the draft because the supplied review found matching identity, but its apparent age differs from the Optica archival reference; resolve or expressly accept this discrepancy before publication.

## Asset and inventory checks

- 13 exact full/label-size WebPs, 13 exact small WebPs and 12 exact OG JPEGs recovered (38 files total). Full portraits are 480×600, small portraits and the label-only Takeno portrait are 168×210. All are monochrome; no OG JPEG or sizes entry for Takeno.
- The registry preserves the exact source entries for the 13 recovered studies. All are studies, not openly licensed photographs. Named reference photographs are not themselves published; publication rights remain uncertain and require approval.
- 186 distinct credited people, 158 portrait registrations, 28 unpictured people. The inventory also restores the missing John Ralston row; his no-portrait decision remains unchanged.
- No models, tour wording, recording, classroom materials, or unrelated translations are changed by this branch.

Keep this PR draft until exact-head checks, independent review of the remaining age issue, and publication-rights approval. No deployment or recording is authorized.
