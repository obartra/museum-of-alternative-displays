# Writing In class

A teacher with 20 minutes to prepare should find a school topic or a short ending for a lesson. Assume pupils aged 9 to 18, phones or a single projector. Read the label once. Close it. What problem could this particular machine set the class?

## Start with the evidence

Read the full label, people, views and sources. Open the relevant passage of each new source yourself. Keep a record of the passage, what it supports and any adaptation for the review. An abstract supports only what it actually says. A search result, a dead link or an attribution repeated by another label cannot stand in for the source. Follow the credit rules in [the museum voice](../people/VOICE.md).

Record the candidates for each kind and the reasons for passing them over in [the plan](PLAN.md). Never build prose from catalogue fields. For each note choose the subject and the particular thing the pupil will practise. A question about how many holes fit belongs under maths even if the display uses magnets. Name the practice in at most 10 words. Write a different hook of at most 12 words for each note. Read it in the list without its picture. It should offer a reason to open that piece and leave the answer for later.

## Choose what earns its space

Write 1 to 3 notes, each of a different kind. A single usable idea is enough. Record the decision in the hall review in the plan and give a failed test for each discarded idea. If nothing survives, explain the cuts in the plan and leave out the record. Skip worksheets, curriculum codes, marks and lesson plans.

* **Try it.** Find a named teaching resource, museum activity, university outreach demonstration or paper. Use the same physical effect. Name ordinary school kit or materials costing a few euros per group. Include setting up in the 15 minute limit. Give a visible result and say exactly how it differs from the display. Check safety for the youngest pupil. Put necessary precautions in the pupil text so they print on page 1. Give the teacher a way to recover if the effect is hard to see. Drop lasers, mains voltage, heat and chemicals unless you can specify exactly what is needed, why and how it is safe.
* **Guess first.** Put a plausible wrong prediction on the table before anyone touches the model. Ask pupils to commit. Give 1 named action and state the expected mistake and visible correction for the teacher. Use the actual button words. Run the site and keep a screenshot of the evidence. Try a small screen. A caption alone proves nothing. Distinguish what is visible from what you imagine is on the hidden side.
* **Work it out.** Use a figure in the label or a source you read. Cite the source. Borrow dimensions and proportions from a reported experiment. Distinguish a design target set by the class from a measurement. State what the model leaves out. Show the teacher the arithmetic with units. End with a decision, a limit or a surprise. Check what a maximum can prove.
* **Argue it.** Anchor a choice in a particular trade or disputed credit on the label. Give the teacher 2 defensible positions and evidence for each. Do not settle a dispute that the sources leave open.

Speak to pupils as you. Allow 60 words including equipment and 80 for the teacher. Write the teacher line in plain statements. Use British spelling, short sentences and digits for figures. Omit praise, dashes, semicolons and exclamation marks. Questions belong with the class. Give an age range and whole minutes for each note.

## Try to cut it

Read the set aloud. **Swap** in the nearest rival display. Cut anything that survives. **Copy** the likely answer from the label or the view caption. If that suffices, cut the question. Check **Source** for every extra claim, activity and measured figure. Check **Desk** safety and feasibility and **Model** behaviour. Check **True** against the label, including the difference between simulation and apparatus. Apply **Once** across the collection. An activity can serve at most 2 pieces. Explain what differs for each. Never use the same opening phrase more than 3 times. Validation counts the first 2 words without case or punctuation. Read for longer echoes and disguised repeats too. At most a third may be Argue it. Check the count of questions containing “or” across the whole set and look for choices disguised as a statement before the question. Record every cut with its failed test.

## Add and verify

1. In `src/data/class-a.ts` for halls 1 to 5 or `class-b.ts` for 6 and 7, add a record under the piece id. The types and subjects live in `class.ts`. Set `notes`. Each note has `subject`, `practice`, `hook`, `kind`, `ages`, `minutes`, `pupil` and `teacher`. Use `kit` for a try, `view` from `src/data/views.ts` for a guess, and `night: true` for darkness. Use `source` and, for a second citation, `also`. A source has `kind`, `label` and `url`. Reuse the exact URL of an existing citation so it appears only once. A try and a calculation always have a source.
2. The shared renderer builds the index at `teach/` and both versions of the label. One link beneath the lead takes the reader to the notes after Fails at. Pieces with several notes name the kinds on this line. Keep the teacher disclosure closed on screen. Show the answer on page 2 when printing class notes. Link to this index from the footer and About in every language. Keep it out of the hall bar. For a guess test the link from the prompt and a fresh load such as `piece/eggcrate/?view=lamps&lights=on`. Test Daylight and Share, Back, a neighbouring piece and the embed.
3. Run `npm run i18n:sync`. The catalogue uses piece id and kind so reordering notes keeps their translations. Leave new translations empty. Verify that unfinished notes are absent in other languages and the sitemap includes the teacher index and excludes pupil pages. See [Translating](../../TRANSLATING.md). Run `npm run check`, `npm run build` and `python3 scripts/crawl.py dist`.
4. Check the built pages with and without scripts. Look at 390 pixels and print to A4. Keep the picture, lead and prompts together. Answers start on page 2. Hand over the PDF, phone pictures, every prediction screenshot, source notes, cuts and outstanding doubts. Say whether the desk activity has actually been tried.

## Building the classroom pages

`npm run build` writes one museum to `dist`. Run `npm run preview` and open `teach/` under the museum address. Each language has its own teacher index in navigation, the sitemap and IndexNow. For example, open `es/teach/` to check the Spanish activities. The pupil pages carry `noindex` and stay out of the sitemap and IndexNow. Anyone with a link can open them. The older `build:trial` and `preview:trial` commands still work with the same site in `dist-trial`.

A teacher visit loads the classroom tools. Follow a hook to the corresponding note on its label. An activity anchor such as `piece/eggcrate/#in-class-guess` also works in a new tab or without scripts. Follow the next label and reload. The address should keep `?class=1` and Share should preserve the class visit without passing on the checklist. To open the Index with its classroom filter available, use `index/?class`. Check that a fresh visit to a plain museum address omits these controls and downloads no classroom bundle. Change language on the teacher page. Check that the materials list, setup drawings, pupil links and QR codes use the chosen language.

The Build and deploy workflow checks, builds and crawls the site once, then runs the complete classroom Chromium trial against that same build on pull requests and main. Publication waits for all of them. The Classroom trial workflow is available for a standalone manual run; it uses the same classroom action.

The same availability rules apply to the static pages and the live museum. Record any temporary exclusion in `trialNotes` and in [the plan](PLAN.md). Keep the catalogue entries for review. Check that at most a third of the available activities are debates.

## Getting a desk activity ready

For every Try it, draw the apparatus in `src/desk-guides.ts`. Check the direction of light, the placement of the viewer, physical dimensions and warnings against the source. Keep all essential steps in the written instructions too. Then add a record under the piece id in `src/data/preparation.ts`. Pick a preparation level. Count each item for 1 working setup in `perGroup`. List supplies such as water or a poster once in `shared`. Mark `partners` when 2 people have to act together. Reuse the same item key only if the items really are interchangeable. A short tube for a pinhole camera cannot stand in for the long tube with a slit.

In `before`, give the room conditions, what to prepare and a check using the actual kit. In `fallback`, tell the teacher what to change if the effect fails or a pupil cannot take part. Keep each paragraph within 45 words. Keep essential warnings in the pupil text too. Check all dimensions against the source for that activity. Minutes describe the activity. Record setup time in `setupMinutes` only when a teacher measures it.

## Check the route through a lesson

* On a phone, set both ages. Every result and starting point must suit the whole group. Choose age 12, physics, Try it and up to 6 minutes. Open the Pepper’s ghost label and go Back. Check the same results, position, focus and any open previews.
* Add shadow play to the checklist. Check that 31 pupils working in pairs get 16 sets and 32 torches. A demonstration takes 2 torches. Add camera obscura. Check that the torch count stays the same for consecutive activities and that the printout includes the extra materials.
* Open the pupil link in a fresh window. Check it contains just the chosen question and its equipment. Try it with scripts off. A prediction should open on the question and lead to the named view. Keep pupil pages out of the sitemap. Check that the QR code on a projector and on page 2 of the class print opens the same pupil page at `https://altdisplays.com/teach/` with the piece and kind in its path. Use the address in `src/site.ts` for printed links and QR codes.
* Print just the Pepper’s ghost experiment. Check the separate discussion stays out, the answer starts on page 2 and the address and licence appear. Print from the pupil link for 1 sheet without the answer. Use Print class notes and answers on the label for both activities. Browser print should keep the whole museum label including How it works and Sources. Measure the stereoscope pair on paper at actual size.

Before outreach, have 2 or 3 teachers try this on a phone and a shared projector. Record time to find, prepare and run each activity separately. Note missing materials, unexpected answers on screen, unclear words and pupils unable to take part. Report the ages and what actually worked before revising the estimates.

For a repeatable print check, run `npm run preview` after the museum build. With Playwright, Chromium and pdftotext available, run `node --import tsx scripts/classroom.mjs` in another terminal. Set `SITE` to the preview address including the final slash if it differs from the default. This checks the filters, Back, group quantities and every English print layout. It also compares the activities and preparation text in each language with the catalogue. It cannot tell you whether a pupil understands the question.
