# Museum handbook

[Back to the museum README](../README.md) · [Open the museum](https://altdisplays.com/)

File paths below start at the repository root.

| If you want to… | Start here |
| --- | --- |
| Run a local copy | [Working on it](#working-on-it) · [File map](#where-things-are) · [Deployment](#deployment) |
| Propose a display | [Collection rules](#rules-of-the-collection) · [Adding a piece](#adding-a-piece) · [Known gaps](#known-gaps) |
| Write or translate | [Exhibit of the Week](#exhibit-of-the-week) · [Languages](#languages) · [Class notes](class/WRITING.md) |
| Check a credit | [People](#people) · [Archive pictures](#archive-pictures) · [Missing sources](#sources-that-go-away) · [Licence](#licence) |
| Make a tour | [Guided tours](#guided-tours) · [Recording a tour](#having-a-tour-spoken) |
| Work on the site | [How the hall gets ready](#how-the-hall-gets-ready) · [The time on a picture](#the-time-on-a-picture) · [Addresses](#addresses-and-what-a-search-engine-finds) · [Offline use](#the-museum-as-an-app) · [Updates](#how-a-new-build-reaches-an-installed-copy) |
| Change a screen or a key | [The interface](interface.md) |
| Look at the design | [The mark](#the-mark) · [Brand study](brand/) |

## The room and the walk

Every piece is shown in the same room. It has a polished concrete floor that mirrors what
stands on it, white walls, a cast concrete plinth for a stand, and tall windows that look
across Manresa to Montserrat. Nothing lights it but those windows. One switch turns
day into night: the sun crosses the south and sets behind the mountain, the lamps of the town come
on, and the moon rises. The page goes through the same dusk. Whoever asked for less motion, or for a
page that spares the battery, gets the other light at once. A hall is not a room: it is a group of pieces that make a picture in the
same way.

The museum is one building of seven halls in a row, one for each hall of the collection, with a
doorway between each and the next and the same windows down one side. Every piece stands in its own
hall. A visitor comes in through the door, steps up to a piece and steps back. A phone has a lighter
version of the hall. [The interface](interface.md) says how the screens and the keys work.

From one piece to another nobody is carried through the hall, since most of those ways would be half
turns. The next view fades in over the one before in 0.45 seconds and slides its last half metre into
place, from the right on the way on and from the left on the way back (`LEAN` in `gallery.ts`). That
holds for Next and Previous, for a piece that is chosen, and for the stops of a tour. Going to
a hall or to a place on the floor is still a walk. So are the last steps to a piece with a room of its own
(the camera obscura, the shadow play, Pepper's ghost and the CAVE): its doorway fades in, and the visitor
is carried in through it, as soon as the room is there (`ENTER`). Whoever asked for less motion gets a plain cut.

## Rules of the collection

- A piece is a principle, never a product. A product is named only when it was the first
  of its kind or is the example everyone means.
- No adverts, no affiliate links, no video players from other sites, no links to shops.
- Every piece states its limits. A piece with no stated limits is an advert.
- Every date and name comes from a source that was opened and read. Sources are listed per
  piece and labelled by kind (paper, patent, archive, lab, maker, press, reference).
- Where sources disagree or say nothing, the piece carries a note saying so.
- Every object on a stand is a model built in code. Real photographs, drawings and films
  appear only under "From the archive", only when free to reuse, and always with a credit.

`npm run validate` enforces the checkable parts of this and CI fails the build if a piece
breaks them.

## Working on it

```sh
npm ci
npm run dev        # local server
npm run check      # typecheck and validate the collection
npm run build      # static site in dist/
npm run stands     # re-take the view in front of every piece in the hall (the same)
npm run posters    # re-render the still pictures (dev server running, Playwright installed)
npm run cutouts    # re-photograph the pieces for the walk, and the hall from its door (the same)
python3 scripts/clocks.py   # the same for the pieces that show the time, and WHAT=stills for all their still pictures and the door
python3 scripts/time-check.py   # whether every clock tells the visitor's own time
```

Use Node.js 22 or newer. After building, run `npm run crawl` with Python 3 to check the static pages.

## Where things are

| Path | What |
| --- | --- |
| `src/data/pieces/h1.ts` to `h7.ts` | The catalogue, one file per hall. Text, dates, sources. |
| `src/data/class.ts`, `src/data/preparation.ts` | Classroom activities and the materials for the desk experiments. See [Writing In class](class/WRITING.md). |
| `src/data/week.ts` | The weekly rotation and the short caption for each exhibit. |
| `src/data/halls.ts`, `schema.ts` | Halls and the shape of a piece. |
| `src/data/views.ts` | The words for each piece's own places to look from: the button and a line about what to notice. |
| `src/data/media.ts`, `public/media/` | Archive photographs, engravings and films, most from Wikimedia Commons, with captions and full credits. |
| `src/data/media-patents.ts` | Drawings from United States patents, one or two for most pieces. `scripts/patents.mjs` cuts them from the sheets listed in `scripts/patents.json`. |
| `src/archive.ts` | "From the archive", among who made a piece and its sources, with its viewer, and the credits list. |
| `src/i18n/en.ts` | Every word of the interface, in English. The list a translation has to cover. |
| `src/i18n/locales/` | One file per language, with the interface and the whole collection in that language. Loaded on demand. |
| `public/posters/` | A still picture of every piece by day and by night, in two sizes. Lists show these. Made by `scripts/posters.mjs`. |
| `public/stands/` | What a visitor sees standing in front of every piece in the hall, by day and by night, for a tall window and for a wide one. The hall comes up in the place of this picture. Made by `scripts/stands.mjs`. |
| `public/og/` | The day poster of every piece as a JPEG: the picture a chat shows beside a link to the piece's own page. Made by `python3 scripts/og.py` (needs Pillow). Run it again when the posters change. The same script cuts `public/og.jpg`, the picture for every page with none of its own, from `docs/brand/museum-poster.jpg`. |
| `public/timed/` | The same pictures of the clocks (posters, views in front of a piece, photographs of the hall, the sheet of small ones and the door) without the time, and the figures. The site shows these. Made by `scripts/clocks.py` from the ones above. See [The time on a picture](#the-time-on-a-picture). |
| `src/three/models/h1.ts` to `h7.ts` | One model builder per piece. |
| `src/three/kit.ts` | Materials and shapes shared by every model: glass, finishes, eased edges, glow, and portals for things seen through other things. |
| `src/three/craft.ts` | The one material of all plain solid parts: paint, metal, wood, cloth. `crafted`, the last step of a builder, puts the model into a small block of cells once, and from it the shader knows where little light gets in: joints, slots, the ground under a foot. What stands still is drawn in one go. A part that moves is marked with `userData.moves`, a shape bent anew as it moves with `userData.own`. The builders of halls 3 to 7 use it. |
| `src/three/scale.ts` | How a piece says how large it really is: at real size, or, for the four pieces with a room and only on their own pages, as a model to scale. The engraved numbers are made once. The sizes and their sources are in [`docs/sizes.md`](sizes.md). |
| `src/three/lens.ts` | The magnifying lens over a thing that the bare eye cannot make out. The thing stands at its real size on the black top of the plinth, with the plate that says 1:1 beside it. A hoop of flat steel bar with the glass leans over it, held by two posts of square tube with holes in them, tipped 37 degrees back from upright, and stands still. It hangs as high as it takes to see the thing under its lower rim. What is in the glass is drawn as a picture of its own, and only as often as somebody can see it change: the thing enlarged on the same black, bent strongly, as by a ball of glass, and split into colours at the rim. That is on purpose too much to read a thing by: its other views show it as it is. Past it one sees the hall without any edges. A figure made of light gets a black card behind it (`card`). Stepping up goes through the glass (`approach` in `kit.ts`): the ring comes towards the visitor and past them, the posts go down, and the enlarged thing stands alone on the plinth. References are in [`docs/references/lens.md`](references/lens.md). |
| `src/three/plinths.ts` | What each object stands on. A small thing gets small furniture: how wide and how high the plinth is, how high one looks and how much one takes in from in front of it. The floor plan, the way round the plinths, the place to stand, the name plate, the pictures and the framing all follow from here. Before a small thing (`fills`) the visitor also looks closer (`heed` in `walk/plan.ts`). |
| `ROOMS` in `src/three/walk/plan.ts`, `src/three/walk/chamber.ts` | A room that one piece has to itself behind the blind wall, with a doorway in place of its block. The piece must stand on that side, in second place of its pair. Its model says with `walkIn` (`scale.ts`) how it stands there, and brings its walls with it. From a room only what its doorway shows is drawn of the hall, and from the hall a room only while its doorway is in sight (`screen` in `gallery.ts`). |
| `src/three/models/cave.ts`, `src/three/models/worlds.ts` | The CAVE and what its screens show. Each screen is a window: the same small world is drawn once for each, with a skewed view from the tracked eye, just before the screens themselves are drawn. A world is a group, a length in seconds and the colour of its light. |
| `src/three/roomlight.ts` | The light of the rooms. How much of each of up to four sources reaches each corner of each surface is worked out once, with soft shadows (`bake`). What the sources give out changes from picture to picture. `roomLit` puts a whole model in that light and leaves the lamps of the hall out of it. |
| `src/three/models/obscura.ts`, `shadows.ts`, `ghost.ts` | The other three pieces with a room. The camera obscura draws the hall itself from its hole (`before`, called by the walk just before each picture). |
| `src/three/parts.ts` | Small hardware: screws, louvres, knobs, feet, lenses, posts, breadboards. |
| `src/three/engine.ts` | The one 3D engine of the site: a canvas, a renderer and the models already made (`pool.ts`). |
| `src/three/look.ts` | How a piece is turned, zoomed and looked at from its own places. |
| `src/three/stage.ts` | The room of a single piece. No page shows it any more: the posters and the review of the models are made in it. |
| `src/three/room.ts` | The room around the piece: glazed walls, the mirroring floor, the cast block, and the sun and moon that light it. |
| `src/building.ts` | The door, the hall, stepping up to a piece and looking closer, with the guided tours and the short visit. |
| `src/open-hall.ts` | The one place where the page opens the 3D hall, and how a visitor is carried from one piece to the next. |
| `src/turning.ts` | Turning a piece round with one press, and coming nearer. |
| `src/frame.ts` | The frame of every screen: its top, its row of keys and its words. |
| `src/lists.ts` | Find an object, Choose a hall, Language and the people. |
| `src/reading.ts` | The pages to read: who made a piece, a person, the words of a tour, About, the settings. |
| `src/label.ts` | The words of a piece and the page behind them. |
| `src/lights.ts` | Day and night as the visitor chose it, and the still pictures that follow the sky. |
| `src/glasses.ts` | Whether the visitor wears the red and cyan 3D glasses, and putting them on in the hall. `src/three/walk/glasses.ts` draws for them. See [The 3D glasses](interface.md#the-3d-glasses). |
| `src/power.ts` | Low power, less motion, and whether 3D may start by itself. |
| `src/door-signs.ts` | The names on the signs of the door picture, in the visitor's language. `scripts/door.mjs` takes the picture. |
| `src/three/walk/` | The long hall and the visitor in it. `plan.ts` is the floor plan and the way round the blocks, `hall.ts` the building, `stands.ts` the blocks and what stands on them, `gallery.ts` the walking and the stepping up to a piece, `leaving.ts` the view that fades on the way to the next one, `vr.ts` the headset. |
| `public/cutouts/` | Each piece photographed alone on its block from three sides, by day and by night, and a sheet of the same pictures small. In the walk only the few pieces nearest the visitor are models. The rest are these pictures, stood upright and turned to the visitor. Made by `scripts/cutouts.mjs`, with `public/walk-*.webp`, the hall from its door. |
| `src/three/ar.ts` | A piece in the visitor's own room: built again at table size and shown through the browser's own room view (WebXR), where there is one. |
| `src/three/vista.ts` | What the windows look out on: the sky, and Manresa with Montserrat behind it. The land is three small pictures in `src/three/window/`, put together again for the hour, with traffic, mist and lamps. |
| `src/three/walk/ahead.ts`, `early.ts` | Bringing the hall up behind its still picture, and asking for everything it opens with at the same moment. See [How the hall gets ready](#how-the-hall-gets-ready). |
| `src/daylight.ts` | The course of the sky from day to night and back: where the sun and the moon stand, how much day is left, and the clock that runs it. The rooms and the page follow the same one. |
| `src/dusk.ts` | The same dusk for the colours of the page. The ink changes over once, at the moment both inks read equally well. |
| `src/three/skylight.ts` | How much of the sky each part of a room sees through its windows, worked out once, and what the glass reflects. |
| `src/sims/draw.ts` | The shared test signal: the time of day as digits, dots and segments. |
| `src/clock/` | The visitor's own time on the pictures of clocks. `lay.ts` works out where each figure goes, `face.ts` sets the still pictures of the pages, and the two tables are written by `scripts/clocks.py`. |
| `src/place.ts` | The addresses of the museum: which place an address stands for, the address of each place, and following a link without loading a page. |
| `src/data/persons.ts` | Everyone named on a label, each once, with the address of their page (`person/<name>/`) and their lines. |
| `src/data/person-bios.ts` | A short sourced account of a person, where one has been written. `docs/people/VOICE.md` sets its voice and `docs/people/CURATOR.md` records each reading of the set. |
| `src/data/helped.ts` | Those outside the museum who read a label and made it better. The About page thanks them under Corrections. |
| `src/mark.ts` | The museum's mark, MU over AD on four plates: the one drawing behind the icons. |
| `scripts/static-pages.ts` | The page the server sends for every place, in every language, with the sitemap and the page for a missing address. |
| `scripts/icons.ts` | Writes the app icon and the icon for a browser tab from `src/mark.ts`, with the two files that are asked for by address alone, `public/favicon.ico` and `public/apple-touch-icon.png`. |
| `scripts/validate.ts` | The collection's rules as code. |
| `docs/model-review.md` | Every model rated for accuracy and fit, with what was changed. |
| [`docs/mechanisms/`](mechanisms/) | Matched close-ups of the models, with draw calls and triangle counts for the opening views. |
| `docs/design-review.md` | A review of the interface on phone and desktop: what was looked at, what was changed, what was left. |

## Exhibit of the Week

About this museum leads to it. It changes at midnight UTC every Monday.
The browser counts weeks from 14 December 2026 and follows the order in
`src/data/week.ts`. All languages share one rotation.

Give each new exhibit one short detail from its label or Worth knowing note.
Keep neighbouring exhibits in different halls, including the last and first.
Changing the order or length changes the calendar. Run `npm run i18n:sync`
after editing the captions and `npm run check` to check the cycle.

## Languages

English is the source and lives with the data. Each translation uses gettext PO files.
The weekly captions live in a small companion file, for example `po/weekly/es.po`
alongside `po/es.po`. Both go into the same language download.
Each entry holds a sentence in English, its translation, and a note that says where it
shows. Both directories have a `museum.pot` template for starting a new language.
[TRANSLATING.md](../TRANSLATING.md) says how to add or improve one.

`npm run i18n` turns the PO files into what the site loads, `src/i18n/locales/<code>.ts`,
which are written fresh on every build and are not kept in the repository. It runs by
itself before `npm run dev`, `npm run check` and `npm run build`. A language goes on the
site when its file is named in `po/LINGUAS` and it has a line in `src/i18n/types.ts`, which
gives the menu its name. A language loads only when a visitor picks it. A sentence that is
not translated yet shows in English.

After a change to the English, `npm run i18n:sync` writes both templates again and brings
every PO file up to date. A sentence whose English changed is marked fuzzy, which
translation tools show as "needs review", and keeps its old translation until someone
looks at it.

`npm run check` reads each built language against the English. It fails on a sentence that
lost a `{mark}`, a button or a hall name that is too long, or a different number of
paragraphs. It also prints any figure that the English has and the translation lacks, so a
dropped date gets a second look. It reads "10,197", "10.197" and "10 197" as one figure,
and it knows that "130 million" and "1.3亿" are the same.

## Guided tours

A guided tour is a story told along a trail. `src/data/tours.ts` holds it: a few words
before the first stop, a part for each stop of the trail, and a few words at the end. It is
written to be spoken, and it adds no facts to the labels: everything in it is on the label
of the piece it is told at. What it adds is the thread from one stop to the next.

A stop has three paragraphs. The first says what to look at. The second is about the
people: one person or one pair, and one year, and where the plate on the block names
someone else, the guide says why. The third hands over to the next stop. `who` names the
people a stop is about, and `npm run check` holds the numbers the tour gives about the
collection to the data.

A tour is taken in the hall. Its address is `#tour-women`, or `#tour-women-microled` for one of its
stops (its words alone are at `tour/women/`). The row of keys is the one of the hall, with Next stop in
place of Next object and Leave the tour in place of Way out. The guide speaks once the visitor stands at
the stop, and not on the way. What she says at that moment is shown under the picture, and the words of
the whole stop stand below it, with the key that pauses her. A visitor who pauses her reads the same
words, and she stays silent until they ask for her again.

A stop may say where the tour stands the visitor (`stand` in the tour's data), when the
usual place in front of the block is too far back to show what the guide points at. The
tour is written for the walk: it names only what a visitor in the halls can see or press.

A language offers a tour only when it tells all of it, and the translations are in the PO
files with everything else. In the other languages the tour's address opens the hall at the
same object. A tour marked `draft` is not linked from anywhere. Its own address opens it, and
shows that visitor the rest.

### Having a tour spoken

`scripts/tour-audio.ts` has ElevenLabs speak each part, in each language that tells the
tour and that the model can speak. The workflow **Tour audio** runs it:

1. Add the key of the ElevenLabs account as a repository secret called
   `ELEVENLABS_API_KEY` (Settings, Secrets and variables, Actions). A key that may only
   make speech is enough to record. Listing the voices also needs the permission to read
   voices, and checking beforehand which languages the model speaks needs the permission
   to read models. Without that one the check is skipped.
2. Run the workflow with "List the voices to choose from". Its summary lists the women's
   voices of the account, each with a sample to listen to.
3. Put the id of the voice in `tour/voices.json`: under `default` for one guide in every
   language, or under a language code for a voice of its own. `leaveOut` names the
   languages skipped by ElevenLabs. Esperanto is recorded separately. `waiting` holds
   voices that are chosen and not yet in use. The script names them in its summary,
   records nothing with them, and passes over a language whose only voice waits. To use one, move its id up to `voices`: the next recording
   then speaks every part of that language again.
4. Run it with "Say how many characters it would send", then with "Record what is missing
   or out of date". The recordings are kept in `public/tour/` and the site is deployed.

A part is spoken in one piece. ElevenLabs says when each character was spoken, and the
script cuts the recording where its paragraphs meet, in the pause that is there, and puts
it together again as `delivery` in `tour/voices.json` says: a silence before the first
word, a longer one after the paragraph that says what to look at, one between the other
paragraphs and one at the end. The voice is asked to speak at `speed` of its own pace, and
a part that still runs faster than `pace` words a minute is stretched to it, by a tenth at
most. Every part is brought to the same loudness, with its peaks under a limit. This needs
`ffmpeg`, which the workflow installs. Where the times cannot be had, each paragraph is
spoken by itself.

With each recording the script keeps the time at which each caption of its words begins
(`cues`) and the time at which the voice ends each paragraph (`rests`). The captions are the
sentences of a part, a long one in pieces that fit on two lines (`src/data/captions.ts`). The
times come from where the script put the paragraphs and from the pauses of the voice inside
them (`scripts/tour/cues.ts`). `npx tsx scripts/tour-cues.ts` works them out for recordings
that are already there. It needs `ffmpeg` and no key. It skips Esperanto
even with `--all`, to preserve the timings measured by the voice model.

The site offers a recording only beside the very words it was made from. When a part is
reworded it falls silent until the guide is recorded again, and only that part is recorded
again. A change to the voice, the model or the delivery records every part again. The words
are always there to read, so the tour works without sound.

One player says every part (`voice` in `src/tour.ts`). A browser lets a page start a sound
only from a click, and remembers it for the player the sound was started on. So the click
that takes up a tour, on a link or on a button, starts the opening words then and there,
and the click that asks for a stop makes the guide ready, without a sound, so that she can
begin by herself when the visitor has arrived.

#### The Esperanto guide

The Esperanto tours use Sara, an Italian voice from
[Kokoro](https://huggingface.co/hexgrad/Kokoro-82M). Esperanto is an adaptation.
We use the Esperanto pronunciation rules in eSpeak NG, through the Python
Piper package, to give Sara the sounds of the words. The
[ONNX release](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/tree/1939ad2a8e416c0acfeecc08a694d14ef25f2231)
lists the model under Apache 2.0. Only the finished MP3 files and caption
times go to the site. Visitors have the same player and offline option as
for the other guides.

After `npm ci`, `npm run check` verifies the files and captions for recordings that
match the current translation. Run `npm run tour:eo -- --check` to catch missing
or outdated recordings too. Neither check needs the model. To record
changes, install FFmpeg and Python 3.12. Keep the model outside the checkout.
The script checks the SHA256 digest of each of the three downloads before use.

```sh
python3 -m venv /tmp/guide-venv
. /tmp/guide-venv/bin/activate
python3 -m pip install piper-tts==1.9.1 onnx==1.23.2 onnxruntime==1.32.0
export EO_MODEL="$HOME/kokoro-82m"
mkdir -p "$EO_MODEL/onnx" "$EO_MODEL/voices"
release=https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/1939ad2a8e416c0acfeecc08a694d14ef25f2231
for file in onnx/model.onnx tokenizer.json voices/if_sara.bin
do
  curl -fL "$release/$file" -o "$EO_MODEL/$file"
done
npm run tour:eo
```

Edit pronunciation hints in `scripts/tour/eo-words.ts`. The captions keep the
translator's spelling. Sara reads short passages together so her intonation
can carry between sentences. The recorder reads the duration of each sound
from the model to locate sentence boundaries. It then adjusts the timings
for trimming, pauses and any change of pace in the finished recording.

Run `npm run tour:eo` to replace missing, stale or damaged parts.
Set `EO_TAKES` to a directory outside the checkout to keep individual takes
with their timings for review. Check names, dates and pauses by ear. Commit
the finished MP3 files and `src/data/tour-audio.json` together.

## Archive pictures

Only public domain, CC0, CC BY and CC BY-SA files from open archives, hosted here at web
sizes. Most photographs and films come from Wikimedia Commons. Each entry carries its
author, licence, source page and what was changed, and `npm run check` refuses an entry
without them, a licence outside that list, a source that is not one of the archives it
knows, or a file that is missing or too heavy. No portraits, and no pictures whose subject
is someone else's copyrighted work.

Image search uses the same archive credits in every language. Give a single creator in
`author`. Set `creators` to `'organisation'` for a studio or institution, or give the names
separately as a list when the credit includes several people or a publication. Use an
empty list only when the source says the artist or photographer is unknown. If the source
requires a particular credit line, put its exact wording in `attribution`.

Keep the licence deed for Creative Commons work. For a public domain picture, the source
page explains the terms. Set `usOnly` when it establishes public domain status only in the
United States. For patent drawings, see the [USPTO terms](https://www.uspto.gov/terms-use-uspto-websites)
under Patent information. Portraits keep their own individual credits.

The patent drawings are figures from United States patents, whose text and drawings are not
subject to copyright unless the patent itself carries a notice, and none of these does.
`scripts/patents.json` names each sheet at Google Patents and the box to cut from it, and
`node scripts/patents.mjs` downloads the sheet once, cuts the figure, paints out anything
listed as `blank` (an attorney's signature, the edge of a neighbouring figure), turns it
upright and writes the two sizes. It needs the `sharp` package. The credit of each drawing
says which of those things was done to it.

## Adding a piece

1. Add an entry to the right `src/data/pieces/hN.ts`. Write the limits before the strengths.
   List the sources you actually read. Add the same id and a short caption to
   [Exhibit of the Week](#exhibit-of-the-week) in `src/data/week.ts`, then run
   `npm run i18n:sync` and translate the caption in `po/weekly/`.
2. Add a builder to `src/three/models/hN.ts` and register it under the same id in
   `src/three/models/index.ts`. A builder returns a `Built`: a group, an optional per-frame
   `update`, and how the piece behaves when day turns to night. If the piece was made to
   be looked into or sat in front of, or has a part worth going close to, give it `views`:
   the camera's two points under an id, with the words for that id in `src/data/views.ts`.
   The page then offers a button that puts the visitor there.
   A builder that sets `metres` has built its piece in metres on the top of the block, and it is shown just as large.
   Any other is made as large as the block allows. Use the ways of `src/three/scale.ts`, give it the plinth of its size
   in `src/three/plinths.ts`, and give a number only with a source in `docs/sizes.md`.
3. Run `npm run posters` and `npm run stands` so the new piece has its still pictures, `npm run cutouts` so
   it has its place in the walk, `scripts/clocks.py` if it shows the time, and `python3 scripts/og.py` so a link to its own page
   shows its picture.
4. `npm run check`.

To look at every model at once, open `#sheet` on the dev server, or `#sheet?lights=off`.
To see the painted landscape on its own, open `#vista`. `#cutouts` is the workshop that
`scripts/cutouts.mjs` drives: it photographs the pieces for the walk and has nothing to look at.
Add `&ids=a,b` for a few pieces, `&size=420` for bigger tiles, `&view=seat` for a named view, `&view=*` for every named view of each piece beside the whole piece,
or `&az=40&el=60` to look from any angle.

In the walk, a phone runs three models at once and a desk machine up to eight. Every other
piece is a picture of itself, cut out and stood on its block. A picture from the front would
be wrong for someone coming down the hall, who sees each piece ahead from round its side, so
every piece has three pictures and the one nearest the visitor's angle is shown. The pictures
are taken in the hall, in its own light and shadow, by `scripts/cutouts.mjs`. The same run
writes `src/three/walk/glows.ts`, the colour of every piece that glows, which at night
becomes a pool of light on the floor in front of it.

The hall starts by itself only where the device draws 3D with its graphics chip and the visitor has not
asked to save data or power. Anywhere else a still picture stands in its place, with the key Start 3D.
`?gl=force` or `?gl=off` before the `#` overrides that, which is how the software-rendered test browser
is made to run the hall.

Models are built from code, with no mesh files. What makes them read as objects is in the
kit: edges are eased by default, glass shows a dark line where it turns away, and a lamp is a
bright core with a halo. A reflection, a scene behind a lens or a symbol in a combiner is
drawn with `portal()`, which shows its contents only through a window and so behaves like the
real thing when the visitor moves.

## People

The People page and piece labels link each name to a checked biography, institutional profile or identifying record.
See the [portrait records](portraits/v6/README.md), [offline gallery](portraits/v6/index.html) and [search notes](../PORTRAITS-TODO.md).

`src/data/people.ts` names the people behind each piece: who they were and what they did for it, in one
line each, with any extra sources. A piece with no named maker has no entry. Where credit is shared or
contested, the entry carries a note, which the page prints under the names. The page behind the
words of a piece shows its people, and `people/` lists everyone. `people/?who=women` and `?who=black` list the
people of a guided tour.
The lines are translated in each language file under `people`. Until a language has them, the English
stands in and `npm run validate` says how many sections are still owed.

Portraits are added by hand, and nothing in the build fetches one. They are pen drawings made with an AI
image model, of two kinds. A drawing after a picture follows a photograph that is free to reuse, and carries
its author, licence and source page. A study is for a person whose photographs all belong to somebody: the
face comes from photographs that named pages published, the pose and the clothing are the drawing's own, and
the pages are named beside it. `PORTRAITS.md` has the rules and lists every name with the file its picture
is expected under: a file in `public/people/` and one line in `src/data/portraits.ts`. `PORTRAITS-TODO.md`
lists who is still waiting and why. Every portrait is shown the same way, cropped alike and in black and
white, with its credit beside it. One marked `small` is kept to the size of a label and off the walls of
the walk, because its photographs are small or soft.

## Addresses, and what a search engine finds

Every place of the museum that has words has an address of its own, and the server has a page
at it (`scripts/static-pages.ts` writes them at build time):

| Place | Address |
| --- | --- |
| Entrance | `./` |
| A hall, at its first piece | `hall/2/` |
| A piece, with the visitor stepped up to it | `piece/nixie-tube/` |
| Index, People, About | `index/`, `people/`, `about/` |
| Teacher index and pupil activity | `teach/`, `teach/peppers-ghost/try/` |
| The words of a guided tour | `tour/women/` |

A language other than English stands in front: `ca/piece/nixie-tube/`. An address without a
language opens in the visitor's own, and the address bar then shows that language. The address
bar always shows the address of the place on the page, and Share gives the same one.

What is a state of the building and no text keeps a `#` at the entrance: `#walk`,
`#walk-<piece>` (in front of a piece), `#more-<piece>` (who made it), `#tour-women`, `#tour-women-<stop>`,
`#visit`, `#halls`, `#language`, `#settings`, `#credits`. The older addresses
(`#piece-nixie-tube`, `#hall-2`, `#index`) still open their place, and the address bar then
shows the new form.

The museum is still one page that draws everything itself (`src/place.ts` holds the
addresses). A link to a place changes the address and draws the place without loading a page.
Each page the server sends is the museum's own page with the place written into it:

- a `base` that points every file back at the museum's folder,
- its own title, sentence and picture in the head, and its address as the canonical one,
- `hreflang` links to the same place in every language that has it,
- a block of schema.org data (`WebSite`, the page with its breadcrumbs, and for a piece the
  people on its label and its sources),
- the words of the place as plain HTML in the body, with links to the places around it.

The sitemap includes the teacher index. Individual pupil activities carry `noindex` and stay out of the sitemap.
`sitemap.xml` lists the public pages in each language, with the day of the last change, the picture
of each piece and its archive pictures. A piece's data also names each archive picture with
its author, its licence and the page it came from.

`npm run crawl` (after a build) reads every page the way a search engine does, without
scripts: its address, title and sentence, its languages and whether they point back, its data,
and every link and picture in its plain words. The deploy stops if anything is wrong. `404.html` tells a search engine to leave it out. Without a network the
worker answers any of these addresses from the page it kept.

A `robots.txt` only counts at the top of a host. The museum has a host of its own,
`altdisplays.com`, so its `robots.txt` is read there and names the sitemap. The sitemap can
also be handed to a search engine by its owner, in Google Search Console or Bing Webmaster
Tools.

## Sources that go away

`npx tsx scripts/links.ts` asks every address cited in `src/data` whether it is still there.
`.github/workflows/links.yml` runs it every Monday and opens an issue, or adds to the open
one, when a source answers 404 or 410. Sources that only refuse a script are listed in the run.

## The museum as an app

The site can be installed, on a phone and on a desk machine. `public/manifest.webmanifest` gives the app
its name, its colours and its icons, and `index.html` carries the tags an iPhone reads. Under its icon the
app is called Alt Displays. A browser that installs sites has its own control for it. The settings page, behind About, adds a
button, Install the app, wherever the browser hands the page its prompt, which Chrome, Edge and the other
browsers built on Chromium do. Safari on an iPhone or iPad hands over nothing, so there the settings page says
where to tap: Share, then Add to Home Screen. A copy that is already installed offers neither.

A worker, `src/sw.ts`, built into `sw.js`, keeps the museum on the device. It serves a plain tab as well as
an installed copy. It keeps three things:

- The building, including the scripts, styles, typefaces, models and English labels. Classroom tools load on demand.
- A language, from the first time a visitor reads in it.
- Pictures as the visitor sees them. The build writes a mark of every picture into the worker. A kept picture that still has it appears at once, and one that was made again since is fetched anew.

The settings page lets visitors save the pictures and the guide recordings for their language
before going offline. See `src/keep.ts` and the build’s `offline.json`. Archive films still
need a connection. A visitor who has asked the browser to save data gets only what the first
page needs, and the rest as it is used.

### How a new build reaches an installed copy

The visitor does nothing, and is asked nothing. Every build has a mark, made from its page and the names of
its files and written into both the page and the worker (`keeper` in `vite.config.ts`). A build that changes
nothing keeps its mark.

1. The page is asked for from the network first, so a visitor with a connection opens the newest build. If
   the network has not answered within two and a half seconds, the kept page opens.
2. The browser looks for a new `sw.js` whenever a page of the site opens. `src/app.ts` has it look again
   when the page comes back into view, because an installed app is more often brought back than opened.
3. A new worker fetches the files whose names have changed, takes the others over from the worker before
   it, and takes over at once.
4. A page that was open at that moment is of the older build. It reloads by itself, at the same address,
   when that costs the visitor nothing: at once if they have not touched the page yet, and otherwise at
   their next change of page. It never reloads while the guide is speaking, while the visitor is in the hall,
   or while a dialog is open.
5. Until that page has reloaded, the files of its own build are kept for it. They are removed once no open
   page is of an older build.

The development server has no worker. To try the app, build the site and serve `dist/`: `npm run build`,
then `npm run preview`.

### A page for each person

Every name on a label leads to that person's own page in the museum, `person/kenyon-taylor/`: their portrait,
every line the museum has on them with its piece, the sources those rest on, and where to read more
elsewhere. A person with an account in `src/data/person-bios.ts` has it at the top: a few sourced sentences
in one voice. `docs/people/VOICE.md` sets the voice down, `npm run check` holds every account to the rules a
machine can test (sources, length, no praise, no first without a witness), and `docs/people/CURATOR.md`
records each reading of the whole set. The accounts are written in English and marked as English on the
pages of other languages.

### Low power

Low power is a switch on the settings page. With it on, the hall waits until it is asked for, and every
movement is a cut. A visitor who asks their device for less motion gets the cuts as well.

### The mark

The museum's mark is MU over AD on four enamel plates, in red lead, cobalt, turquoise and chrome yellow:
one pixel of the museum with four sub-pixels. `src/mark.ts` is the one drawing, and
`npx tsx scripts/icons.ts` writes every file that carries it: the app icon
(`public/icons/icon.svg` and the PNG files beside it) and the icon for the tab of a browser. The script
needs Playwright as the posters do. A phone cuts an icon to a shape of its own, so two of the files run
the enamel out to the edges and keep the letters near the middle.

Two more files lie at the top of `public` and are named on no page: `favicon.ico`, the tab icon at 16, 32
and 48 pixels, and a copy of `apple-touch-icon.png`. A feed reader, a bookmark, or a tab that shows a
picture or a recording by itself asks for an icon at those addresses and nowhere else.

The front page shows the mark beside the name on a phone and above it on a computer, and nowhere else: in the hall the plate of the object has that place. It is hidden from screen readers, and goes where there is no room for it (`hangMark` in `src/building.ts`).

The mark is never shown without its letters. In a browser tab all four letters are enlarged within
their plates, and the M is drawn by hand: at 16 pixels the M of the typeface fills in and reads as an H.
The [brand study](brand/) explains the mark.

The picture shared with a link is the [poster](brand/museum-poster.jpg) that also heads the README, cut to
1200 by 630 pixels as `public/og.jpg` by `python3 scripts/og.py`. Every page without a picture of its own
uses it: the entrance, About, the teacher pages, the list of people and both tours. A piece, a hall and a
person with a portrait keep their own. The poster reads at the width of a phone, where the picture it
replaced, the hall with a small name plate, did not. Each page says in its own language what the poster
shows (`site.picture.alt`). Every page also tells a search engine that it may show these pictures large
(`max-image-preview:large`).

All of this has been run in a test browser on a desk machine. It has not been tried on a phone. On an
iPhone in particular, how the bar at the top of an installed copy looks by night is not known.

## How the hall gets ready

The hall is brought up behind a still picture of it, and stands there when the visitor walks in. A page that opens it does three things:

1. `sendEarly(start, day)` from `src/three/walk/early.ts`, as early as the page can, but after the still picture: on a slow line all that would hold up the one thing there is to look at. It asks for the code, the first model and the pictures at the same moment.
2. `prepareHall(options, box)` from `src/three/walk/ahead.ts`. It puts the hall into `box`, under whatever is there, one piece of work at a time, so that the page goes on answering. Nothing in it can be touched or focused yet. `start` names the piece the visit begins in front of: that one becomes a model first. What the visitor sees from there is made ready before the hall opens, and the rest after that (`warm` and `later` in `gallery.ts`), with the piece that Next leads to.
3. When the visitor wants in: `await hall.whole()`, which resolves when nothing will come up late, and then `hall.enter()`. If it was ready before, that takes no time.

The page does all three in `src/open-hall.ts`. When the graphics card is taken away from it, the picture of the object comes back to where the hall was, and `openHall` begins again as soon as the card is there (`cardGone` in `src/building.ts`, `cardBack` in `src/open-hall.ts`).

Leave `lite` out of the options. The hall finds out for itself: a phone or a tablet has fewer models and no mirror in the floor, and a computer has all of it, however small its window.

What keeps the page from standing still, and what new work has to keep to:

- **Never ask the graphics card a question while it is busy.** It answers after everything it was sent before, and the page waits. `card.ts` tells when it is done, asks every code in one place, and puts off the next piece of work for as long as the card was found to need.
- **Code for a surface is built beside the page**, all of it together (`compiled` in `card.ts`, `shadows.ts`, `around.ts`), and each kind of surface is drawn once, as soon as its own code is there, where nobody sees it (`rehearse.ts`). What only a lens sees is drawn on a picture like that of the lens, because for the card that is another kind. A model that gets another kind of surface only after its first picture stops the hall at that moment. A swarm that takes colours has to have them from its first `update`.
- **Pictures are unpacked beside the page** (`picture.ts`), handed over once, and then kept by the graphics card only. After a lost graphics card they are fetched again.
- **Models go to what the visitor looks at**, then to the next stop, and only then to what is near.
- **One place draws the scene for one eye**: `eyeful` in `gallery.ts`.

## The time on a picture

Most pieces show the time of day, and most of them are pictures at any moment: photographs in the hall, and still pictures on the pages, at the door and in front of each piece until the hall is there. A photograph of a clock is right for one minute of the day. So a clock is photographed without its hours and minutes, and once with each of the ten figures. What a figure changes in the picture is cut out and kept in a strip: below the photograph in `public/timed/cutouts/`, and in a `-time.webp` beside each still picture there. Where each figure goes at a given time is in two tables, `src/three/walk/figures.ts` and `src/clock/stills.ts`. The hands of a clock with hands are drawn.

- The picture without the time is the ordinary one of the same name, changed only where the time can be read. The ordinary ones show 12:38 and stay for other sites, search engines and pages still open from an older build.
- The two tables have a mark (`src/clock/edition.ts`), and the pictures in `public/timed/` are asked for with it. A picture that a browser kept from before a change does not fit the new tables, and is never shown under them.
- `src/clock/taken.json` says which ordinary picture each was made from. When an ordinary one has been taken again since, the site goes by that one, with no time laid on it, until `scripts/clocks.py` has been run (`scripts/old-pictures.ts`; `npm run validate` says for how many). In the hall it is all or none, because the photographs share a sheet.
- In the hall the graphics card lays the figures on while it draws (`FIGURES` in `src/three/walk/clocks.ts`). The hall looks once a frame whether the minute has changed. Nothing is fetched or drawn for it.
- On the pages `src/clock/face.ts` puts them together for each still picture near the window, and again when the minute changes. Until the figures have come the display is empty: it never shows a wrong time.
- The seconds in a photograph stand still where they are figures of their own, and the pieces that show nothing but seconds are photographs like any other. The small print on the electrophoretic page counts the seconds of the day: in its pictures it is the mean of ten times, and too small to be read.
- The cholesteric tablet shows the time only at some moments. It is photographed at a moment when it does not, and its model begins so that it is empty when the hall comes up (`moments.ts`). The camera obscura shows the hall itself, with the clocks in it. The picture in front of it is taken with no time on them.
- Under a lens the glass bends every figure in its own way. There each place has ten figures of its own, and one may change more than one part of the picture (`each` in `src/clock/lay.ts`).
- The split-flap is a board of 315 flaps, and what stands on it follows from the time. It is photographed empty, and once with each of its 38 signs on every flap. `src/clock/board.ts` says which sign stands where. It is a copy of `timetable` in the model, and `npm run validate` compares the two.
- Where the ground behind the figures changes its colour, the strip says how much a figure covers, and the table has its colour (`paint`).
- The pictures for link previews in `public/og/` stand by themselves and show 12:38.

After any change to a model, the hall or the ordinary pictures: `npm run clocks`. It serves the site itself, finds what is no longer as it was, and does only that: a clock whose ordinary picture is another than the one written down in `taken.json`, and a clock whose model no longer looks like its photographs, for which it first takes the ordinary pictures again. Where the time stands in a picture is not written down anywhere. It follows from what each figure changes, from where the piece is before the camera, and for the two pieces whose time is a swarm of lights (drones, lances) from where each light is in the model (`where` in `src/three/walk/photo.ts`). Each clock is then compared with a photograph of itself at two other times. One that does not match is named at the end and keeps its ordinary picture. A run that was stopped goes on where it was. A run for every clock takes some hours, and one for a few takes minutes.

A piece whose time is made in a new way may need a word in one of the short lists at the top of the script. Then `python3 scripts/time-check.py` stands before every piece and looks.

## Measuring the walk on a phone

On a build containing the walk diagnostic, open `/?benchmark=walk#walk` at the
site's address. Hold the phone in the orientation you want to test, tap Start 3D,
and leave the page alone. On the first frame after at least five seconds of warmup, the camera
travels along the centre aisle of all seven halls for 90 seconds, turning to
look at the pieces. Copy the JSON report using the button below the picture
(or select and copy the text).

The report records intervals between calls to the renderer's frame loop,
not GPU timings or the times pictures actually reached the display. Mobile
quality selection and adaptive resolution remain enabled. It records the
render pixel ratios, the steady-state live-model target, its actual cap (one extra model may overlap during a fade), the largest number of attached models encountered, and actual warmup duration, as
well as median, 95th and 99th percentile intervals and the number over 50 ms.
A hidden page, changed viewport or pixel ratio, changed lighting, lost graphics context or other interaction makes
the run invalid. The report includes the site's build mark. Run again in the
other orientation or at night if comparing those conditions.

The gap-branch browser test exercises the full 90-second measured route following warmup and an
interrupted run in Chromium with a mobile device profile and software WebGL.
Its report is a functional regression check, not a measurement of iPhone or
other phone hardware. This does not test a headset or a room view.

## Known gaps

- Run `npm run validate` to see which pieces rely only on encyclopaedia articles.
- The models were reviewed against text sources, not against photographs. See
  `docs/model-review.md` for the scores and what is still open.
- The walk has been run in a test browser that draws in software and once on a desk
  machine's graphics chip. A walk diagnostic is available to record frame intervals.
  How fast it runs on a phone has not been measured.
- The headset view of the walk and the room view of a piece (`src/three/ar.ts`) have been
  tried in an emulated headset ([IWER](https://github.com/meta-quest/immersive-web-emulation-runtime)),
  not on a real one and not on a phone. In the emulator there are no surfaces to find, so the
  ring that marks a table or the floor has never been seen working. iPhones have no such room
  view in their browsers and are not offered the button.
- Archive film is thin: most pieces have photographs or patent drawings and no moving picture. A short tube oscilloscope film has been added.

## Deployment

`.github/workflows/deploy.yml` typechecks, validates, builds and publishes `dist/` to GitHub
Pages on every push to `main`. Publication waits for the site crawl and the classroom browser tests against that same build in [deploy.yml](../.github/workflows/deploy.yml). The [standalone classroom trial](../.github/workflows/trial.yml) is also available manually. In the repository settings, Pages must be set to build from
GitHub Actions.

## Licence

The museum's own texts and models are by Os Bartra, under
[Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/):
the labels, hall texts and tour in `src/data` and `po`, and the models in `src/three/models`.
Credit Os Bartra and the Museum of Alternative Displays with a link, say what you changed, and
share your version under the same licence.

The licence does not cover the portraits in `public/people`, the recordings in `public/tour`,
the archive pictures and films in `public/media`, each of which keeps the licence named in
its credit, and the recordings in `public/sounds`, credited on the page of each piece. The rest
of the code is under the MIT License, in [LICENSE](../LICENSE). Typefaces are Sofia Sans and Sofia Sans
Extra Condensed (Lettersoup) and PT Mono (ParaType), each under the SIL Open Font License.
