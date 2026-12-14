# Writing In class

A teacher with 20 minutes to prepare should find a school topic or a short ending for a lesson. Assume pupils aged 9 to 18, phones or a single projector. Read the label once. Close it. What problem could this particular machine set the class?

## Start with the evidence

Read the full label, people, views and sources. Open the relevant passage of each new source yourself. Keep a record of the passage, what it supports and any adaptation for the review. An abstract supports only what it actually says. A search result, a dead link or an attribution repeated by another label cannot stand in for the source. Follow the credit rules in [the museum voice](../people/VOICE.md).

Choose 1 topic from [the plan](PLAN.md). Use a phrase a teacher would search for. A new topic needs at least 2 pieces with published notes. Keep fewer than 25. Add a row in catalogue order with the piece id, exact topic and a candidate for each kind, or None with the obstacle. Write 1 sentence connecting the topic to something visible in this model. Never build prose from catalogue fields.

## Choose what earns its space

Write 1 to 3 notes, each of a different kind. A single usable idea is enough. Record the decision in the hall review in the plan and give a failed test for each discarded idea. If nothing survives, explain the cuts in the plan and leave out the record. Skip worksheets, curriculum codes, marks and lesson plans.

* **Try it.** Find a named teaching resource, museum activity, university outreach demonstration or paper. Use the same physical effect. Name ordinary school kit or materials costing a few euros per group. Include setting up in the 15 minute limit. Give a visible result and say exactly how it differs from the display. Check safety for the youngest pupil. Put necessary precautions in the pupil text so they print on page 1. Give the teacher a way to recover if the effect is hard to see. Drop lasers, mains voltage, heat and chemicals unless you can specify exactly what is needed, why and how it is safe.
* **Guess first.** Put a plausible wrong prediction on the table before anyone touches the model. Ask pupils to commit. Give 1 named action and state the expected mistake and visible correction for the teacher. Use the actual button words. Run the site and keep a screenshot of the evidence. Try a small screen. A caption alone proves nothing. Distinguish what is visible from what you imagine is on the hidden side.
* **Work it out.** Use a figure in the label or a source you read. Cite the source. Mark any invented design target or assumption as such. Show the teacher the arithmetic with units. End with a decision, a limit or a surprise. Check what a maximum can prove.
* **Argue it.** Anchor a choice in a particular trade or disputed credit on the label. Give the teacher 2 defensible positions and evidence for each. Do not settle a dispute that the sources leave open.

Speak to pupils as you. Allow 60 words including equipment and 80 for the teacher. Write the teacher line in plain statements. Use British spelling, short sentences and digits for figures. Omit praise, dashes, semicolons and exclamation marks. Questions belong with the class. Give an age range and whole minutes for each note.

## Try to cut it

Read the set aloud. **Swap** in the nearest rival display. Cut anything that survives. **Copy** the likely answer from the label or the view caption. If that suffices, cut the question. Check **Source** for every extra claim, activity and measured figure. Check **Desk** safety and feasibility and **Model** behaviour. Check **True** against the label, including the difference between simulation and apparatus. Apply **Once** across the collection. Give a desk activity to the piece it fits best and point other candidates there in the plan. Never use the same opening phrase more than 3 times. Validation counts the first 2 words without case or punctuation. Read for longer echoes and disguised repeats too. Record every cut with its failed test.

## Add and verify

1. In `src/data/class-a.ts` for halls 1 to 5 or `class-b.ts` for 6 and 7, add a record under the piece id. The types and topic keys live in `class.ts`. Set `topic`, the visible connection in `link`, and `notes`. Each note has `kind`, `ages`, `minutes`, `pupil` and `teacher`. Use `kit` for a try, `view` from `src/data/views.ts` for a guess, and `night: true` for darkness. A source has `kind`, `label` and `url`. Reuse the exact URL of an existing citation so it appears only once. A try and a calculation always have a source.
2. The shared renderer builds the index at `teach/` and the open sections on both pages. No navigation points to this index during review. For a guess test the link from the prompt and a fresh load such as `piece/microled/?view=socket&lights=on`. Test Daylight and Share, Back, a neighbouring piece and the embed.
3. Run `npm run i18n:sync`. The catalogue uses piece id and kind so reordering notes keeps their translations. Leave new translations empty. Run `npm run check`, `npm run build` and `python3 scripts/crawl.py dist`.
4. Check the built pages with and without scripts. Look at 390 pixels and print to A4. Keep the picture, lead and prompts together. Answers start on page 2. Hand over the PDF, phone pictures, every prediction screenshot, source notes, cuts and outstanding doubts. Say whether the desk activity has actually been tried.
