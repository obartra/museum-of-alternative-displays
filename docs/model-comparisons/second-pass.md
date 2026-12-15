# Second-pass attribution and model review (15 December 2026)

Follow-up to the combined review on main. This draft is not a completed visual or physical validation.

## Attribution

- Aerial imaging plate: the 2006 experimental transmissive mirror device paper names Satoshi Maekawa, Kouichi Nitta and Osamu Matoba (https://doi.org/10.1117/12.690574). All three are already credited. It describes square holes with perpendicular reflective walls, reversed depth and stray light.
- Grating light valve: the 1992 paper names Olav Solgaard, Francisco S. A. Sandejas and David M. Bloom (https://doi.org/10.1364/OL.17.000688). The 1994 display-specific paper names Raj B. Apte, Francisco S. A. Sandejas, William C. Banyai and David M. Bloom (https://doi.org/10.31438/trf.hhl1994.1). Apte and Banyai merit a separate contribution credit, not retroactive credit for the 1992 paper. Later manufacturing work is documented in US5661592 (https://patents.google.com/patent/US5661592A/en). The People registry now includes a separate 1994 contribution, with paper records for Apte and Banyai and translated contribution text.
- Ferrofluid: IBM's 1975 paper describes an experimental liquid shift register, rather than merely a proposed patent: https://research.ibm.com/publications/liquid-magnetic-bubbles. Its authors match the three existing credits. The 1976 patent (https://patents.google.com/patent/US3972595A/en) describes the T/I propagation bars, bias and rotating fields, selection and recirculation. NASA also documents Sachiko Kodama's pioneering moving ferrofluid sculptures (https://spinoff.nasa.gov/Spinoff2018/cg_3.html). She is relevant to the wider history of ferrofluid visual media, not an inventor of the IBM droplet shift register; Her separate contextual credit is now marked aside in the People registry, not as a maker of the IBM device.
- Photochromic paint: all four authors of the 2022 UbiChromics paper are credited, including first author Amani Alkayyali and Jaylin Herskovitz (https://doi.org/10.1145/3567714). Herskovitz's institutional biography is https://engineering.tufts.edu/cs/people/faculty/jaylin-herskovitz. Michigan identifies Alkayyali in https://systems.engin.umich.edu/stories/nine-cse-graduate-students-recognized-by-nsf-graduate-research-fellowship-program. Both remain credited on the exhibit label with institutional profile links. The lab describes a modified projector and depth camera (https://theisclab.com/projects/UbiChromics/UbiChromics.html); the patent application describes the swivel-mounted vector projector and co-located depth camera (https://patents.google.com/patent/US20240004277A1/en).
- CRT: retain the film creator credit separately from the invention of the tube and oscilloscope. No new film is included in this pass.

No omitted Black contributor was verified in this limited search. Do not infer race or gender from names or portraits. Further research into collaborators and historical context remains open.

## Implemented schematic details (not yet render-validated)

- Aerial plate: corner retainers on the array frame; no claim of a particular commercial housing or full ray tracing.
- GLV: enlarged patterned lower electrodes beneath the moving ribbons. The 1994 paper describes coated silicon nitride bridges, spacers and a lower electrode; geometry is not a fabrication-scale reproduction. Verify clearance at maximum travel and actual visibility in close-up.
- Ferrofluid: distinguish T and I propagation elements rather than generic slanted bars. Return flow and field-driven trajectories are still not simulated; the arrangement is schematic.
- Paint: projector aperture aimed at the painted board, co-located depth-sensor apertures and a writing indicator. The enclosure is schematic; no actual optical ray or depth sensing simulation.

## Release hold

Regenerate posters, cutouts, gallery atlases and OG images on the final integrated head. Inspect all four models at multiple angles, day/night and multiple animation phases against source diagrams and photographs. Targeted electrode clearance, projector optical-axis and propagation element count tests have been added but not executed. Check performance, verify exact generated head with check/build/crawl and classroom CI. Review all 15 languages if visitor text changes. Full collection photo-reference comparison and real phone/headset testing remain incomplete. Do not merge or publish this draft until reviewed. No tour changes.

Both new contribution sentences are present in the fourteen PO catalogues and English template; native-language sign-off and generated catalogue validation remain outstanding.

## Narrated trail compatibility

PR CI on 679bd35 reported that the new women's trail stops do not match the existing narrated tour. Keep all named contributor credits and links; defer adding the three women to the trail until a separately authorized narrated-tour expansion can update both stops and audio. No validator or tour text was changed. This is a deliberate scope limitation, not a finding against the contributors' eligibility.

## Loop 2 closure, 15 December 2026

[Prep run 49616563576](https://github.com/obartra/museum-of-alternative-displays/actions/runs/49616563576) completed on source e3eeee48cc04a4e569c62ed48b205e7519295bd9 and generated 96be9fc3ae5eb6803882ba2016edfd0959e50d91. Job 152800017042 logs show 100% of 2934 sentences in each of 14 languages, successful check and build, and 4785 pages in 15 languages with 0 things wrong. Standard PR checks on that bot-generated revision were action_required, not executed.

Downloaded and visually inspected [artifact 16918154824](https://github.com/obartra/museum-of-alternative-displays/actions/runs/49616563576/artifacts/16918154824): 24 neutral views, four details, 96 stage captures and 20 controlled minute-transition captures. At day/home 12 and 16 s the ferrofluid clock displays 12:38; at 19 s droplets are in transit and at 21 and 23 s it displays 12:39. Night captures show the same change with weak visibility, consistent with a non-emissive surface. Paint at day/home 11 s retains stronger colour on the right than the earlier exposed left, and is clear at 13.8 s. Both corrected behaviours are verified visually. Aerial and GLV remain schematic optical demonstrations, not quantitative ray/wave simulations. The GLV paper (1994, figures 1–3) shows the up/down states, actual lens/slit bench and microbridge photo. The present stage views show bending ribbons but sampled close-ups do not clearly establish both outgoing beam states. See the source and remaining limits above.

## Loop 3 changes awaiting validation

- Ferrofluid detail camera now frames the changing right-hand digit rather than the unchanged left-hand digit (9245ceb); paint detail now frames both ends of the message (03bf89a). Previous closeups obscured the actual minute or fade contrast. Preserve loop-2 images for comparison.
- Name the GLV optical paths (4c08106) and require both exclusive reflection and paired diffraction states over a complete sweep (518757a). Capture the intermediate sweep phases in both lighting modes. The 1994 paper's figure 2 includes optics beyond the museum's simplified bench; do not claim an exact optical reconstruction.
- Add one source-backed classroom calculation per exhibit (56911dd, 6ce37dc), with selection and safety rationale in docs/class/PLAN.md. The temporary importer 3b8ddda contains 224 draft translations (16 fields per language); sync, import and verify all groups before treating these as implemented in the built site. Check pupil/teacher prints and record mobile screenshots. No physical classroom trial is claimed.
- Attribution correction already includes both Kodama and Takeno in the aside, with source-backed contribution and all 14 translations. Four women remain eligible for the narrated trail expansion, which requires separate permission to edit tour words and at least 90 recordings. No verified omitted Black contributor in this limited four-piece audit. All 17 people have linked records and person pages; standalone biographies and copyright-cleared portrait sourcing are still outstanding. Do not invent faces. No tours changed.

Loop 3 is not complete until the new actual renders, classroom screenshots, complete translations and exact-head CI are inspected. Full collection photo-reference comparisons, native-language sign-off and actual phone/headset use remain outstanding.
