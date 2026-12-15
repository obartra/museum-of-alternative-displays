# Translating the museum

The museum is written in English. Each language has a gettext PO file in `po/` and
a companion file in `po/weekly/` for Exhibit of the Week. Each entry looks like this:

```po
#: hall-1/split-flap
#. Button that moves the visitor to a place in the 3D model. At most 28 characters.
msgctxt "piece.split-flap.view.hall.label"
msgid "Wait on the concourse"
msgstr "Espera en el vestíbulo"
```

`msgid` is the English. `msgstr` is yours. The line that starts with `#.` says what the
sentence is and where it shows. Leave `msgctxt` and `msgid` as they are.

## Fix or improve a sentence

1. Open the file for your language, such as `po/es.po` or `po/weekly/es.po`. You can do it on
   GitHub with the pencil button, in [Poedit](https://poedit.net), which is free, or in
   any text editor.
2. Find the sentence and change its `msgstr`.
3. Send a pull request. A check runs on it and says if something does not fit.

## Start a new language

1. Copy `po/museum.pot` to `po/<code>.po`. Use the usual code of the language: `it`, `nl`,
   `pt_BR`. Copy `po/weekly/museum.pot` to `po/weekly/<code>.po` too.
2. Translate. You do not have to finish. A file that is partly done is welcome, and
   someone else can carry on from it.
3. Send a pull request. When the interface and the labels are done, a maintainer names the
   file in `po/LINGUAS` and gives the language a line in `src/i18n/types.ts`, and it goes
   on the site.

## What to keep in mind

- **Weekly captions.** The title already names the piece. Give the reader one concrete
  detail to look for or a surprising fact, in at most 120 characters. Keep any
  qualifications in the English, especially when recounting an anecdote.
- **Curly brackets.** `{n}`, `{name}` and pairs like `{a}words{/a}` are filled in by the
  site. Keep them, and move them to where your sentence needs them.
- **Length.** A button has room for 28 characters and the name of a hall for 16. The note
  above the entry says so.
- **Figures.** Every date and number of the English should be in your sentence. Write it
  the way your language does: `10.197`, `1,3 millones`, `1.3亿`.
- **Voice.** A museum label: plain words, short sentences, no selling. Speak to the
  visitor directly where the English does.
- **Buttons named in a text.** The entries called "What to look for" sometimes name a
  button. Use the same words you gave that button.
- **Names.** People keep the spelling of the English label, unless your language has a
  firm custom of its own for them. Product names and titles of works stay as they are.
- **Dashes.** The site uses no em dashes and no double hyphens. Use a comma, a colon or a
  new sentence.
- **Counting.** One entry, `ui.count.pieces`, has a line for each form your language has
  for a number: `msgstr[0]`, `msgstr[1]` and so on.
- **Fuzzy.** An entry marked `#, fuzzy` had its English changed after it was translated.
  The old English stands above it after `#|`. Check the translation and remove the mark.
- **Notes for the next translator.** The comment at the top of each file holds the choices
  made for that language, such as the word used for a hall or a piece. Add yours.

## See it before you send it

```sh
npm ci
I18N_DRAFTS=1 npm run dev     # also builds the PO files that are not on the site yet
npm run check                 # the same check that runs on a pull request
```

A language shows in the menu only if it has a line in `src/i18n/types.ts`. For a new one,
add its code to the `Lang` type and a line to `LANGS` there.

## Class notes

Every museum language has a teacher index. Open `teach/` in English or follow
the link in the footer or on About in your language. For example, from
`ca/teach/` the pupil links, QR codes and printouts all stay in Catalan.
See [Building the classroom pages](docs/class/WRITING.md#building-the-classroom-pages).

Each note has a group of entries such as `piece.eggcrate.class.guess.*`. Translate the
hook, practice, pupil text, answer and any equipment together. Keep the warnings. A
prediction should name the button exactly as the model does. A note waits for this group,
its subject and its controls before it appears. Entries marked fuzzy still need review.
The teacher list at `teach/` also waits for its own headings and filters. Each
pupil link uses the same translated question as the label. For desk activities,
translate the preparation level, equipment names and both preparation paragraphs.
The materials checklist omits any setup that lacks a paragraph or an item name.
Keep quantities, units, safety advice and the difference between shared supplies
and items for each group. Keep `ui.teach.diagram.*` short enough for the space
in the drawing. Check the preview on a phone and the teacher page of the print.
The crawl compares each language's pupil pages and setup guides with English.

The empty entries in each PO file are the list still owed. Look for `subject.*`, the
piece groups above, `prep.*`, `ui.class.*` and `ui.teach.*`. The check reports the number outstanding
for each language.

## For maintainers

- After a change to the English, run `npm run i18n:sync`. It writes both templates again
  and brings every PO file up to date. Sentences whose English changed are marked fuzzy.
- `po/LINGUAS` names the files that are built into the site.
- `npx tsx scripts/i18n.ts merge <code> <file.po>` takes the translations of another PO
  file into `po/`, for example a file that a translator sent with part of a language. A
  sentence whose English has changed since is left alone and named.
- The layout, one PO file to a language beside one POT file, is the one that Weblate,
  Crowdin and Transifex read. None of them is connected yet.
