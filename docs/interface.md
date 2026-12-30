# The interface

[Back to the handbook](handbook.md)

The museum has one place, the hall, and one row of keys. This page says how the screens fit together, what holds on every one of them, and how it is tested.

## The screens

| Screen | Address | Keys, from the left |
| --- | --- | --- |
| The door | `./` | Find an object, Choose a hall, Language, About this museum. "Come in" is on the picture. When it is dark, "Make it light" is the fifth |
| In front of an object | `#walk-<object>`, `hall/2/` | Way out, Look closer, Make it dark, Next object. "Step up to it" is on the picture |
| Stepped up to it | `piece/<object>/` | Step back, Look closer, Make it dark, Next object. "Touch it to turn it" is on the picture |
| Looking closer | `piece/<object>/?view=<place>` | The same |
| Lists | `index/`, `#halls`, `#language`, `people/` | Go back. Choose a hall also has Find an object |
| Pages to read | `#more-<object>`, `person/<name>/`, `tour/<tour>/`, `about/`, `#settings`, `#credits` | Go back |
| A guided tour, the short visit | `#tour-women-<stop>`, `#visit-<object>` | As in the hall, with "Leave the tour", which leads back to About this museum, and "First stop" or "Next stop" |

The words of an object stand below its picture. "Who made it, and sources" is below the words. It holds the people, the facts in short, sounds, archive pictures, sources, sharing, printing, embedding and "In your room". The key for a headset stands below it where there is one. About this museum leads to the guided tours, the short visit, the exhibit of the week, the people, the teachers' page and the settings. The settings hold day and night, low power, installing, offline use and the list of keyboard keys.

## One step at a time

Where a visitor is follows from the address and from the entry of the browser's history, and from nothing else (`src/place.ts`). A key writes the next place there, and `src/building.ts` brings the hall to it. So three things always agree: the Step back key, the back button of a phone, and a link from outside.

- One press, one entry. The back button undoes what the last press did: from a close-up that Look closer opened from the hall it leads to the hall, and after Next object to what was seen before it.
- Next object first gives back the steps towards the object it leaves. No press of the back button is then wasted on a close-up of an object already left.
- Next object always shows the new object from the top of the page.
- Whoever is up close and goes to the next object, or to the one before, is up close to that one. It is one movement: the close view of the next fades in over the one that is left. Whoever presses several times quickly goes that many objects on, and is still up close (`goBeyond` in `src/building.ts`, `carryClose` in `src/open-hall.ts`).
- From in front of an object, Look closer steps up to it and goes on to its first close-up: two entries.

## Turning and looking closer

`src/turning.ts` holds both.

- One press on the object, or on the key on the picture, turns it until its back is in full view, from wherever it had been turned to. The next press brings the front.
- From a close-up the same press, or a swipe, shows the whole object again and turns it. So a touch on the picture means one thing wherever the visitor stands. The places to stand that an object has are buttons in its words.
- A swipe turns the object. A swipe across the object from in front of it steps up to it first. A quick swipe goes on by itself until the back, or the front, faces the visitor. A finger that is held still before it is let go leaves the object as it is.
- With a keyboard, the left and right arrows do what a quick swipe does: one press shows the back, the next the front, after stepping up to the object where the visitor has not yet. N and P go to the next object and the one before.
- Look closer goes to the widest of the object's own close-ups that is nearer than where the visitor is, then the next, and then brings the picture nearer. It never goes further away.

## Limits

They hold on every screen, on a phone of 390 by 844 and of 320 by 640, on its side, on a computer, in every language and with text at 200%:

- at most 9 controls in view at the door and in lists, and 7 in the hall and at an object
- a control is at least 48 by 48 px and has a word that can be seen
- text is at least 16 px, with a contrast of at least 4.5 to 1
- nothing is cut off, and nothing covers something else

`npm run limits` measures all of it on a built copy. Where the words of a language do not fit one row of keys, the keys stand in two rows (`lay` in `src/frame.ts`).

## The picture while the hall loads

It is what the visitor will see, standing in front of the object: the same eye, the same lens, the same light. `npm run stands` photographs it for each object, by day and by night, once from the lighter hall of a phone and once from the whole hall. Each photograph takes in more than any window shows, and `src/still.ts` cuts out of it what this window shows. The name on the block is lettered by the page, in the visitor's language. Take them again after a change to a model, the hall or its light.

The address of an object opens in front of it too, and the visitor then steps up to it, half a second after the hall has come up. So the hall never takes the place of a picture that was seen from somewhere else.

The picture has the same height for every object at a given size of window. The name plate is as high for each as for the one with the longest name (`evenPlates`), and a year that needs a sentence is told in full in the facts of the object.

Where 3D cannot run the picture stays. Stepping up then shows the object by itself, Look closer enlarges that, and a key that needs the hall says so under the picture.

## The door picture

The picture on the door is taken by `npm run door` with the names left off its signs. The page letters them in the language in use (`src/door-signs.ts`), so one picture serves every language.

## Checks in a browser

After a build, with `npm run preview` running:

- `node scripts/visitor-check.mjs` goes through the museum as a visitor does
- `npm run limits` measures the screens
- `node --import tsx scripts/classroom.mjs` checks the teachers' pages, the pupils' pages and what they print

## What the 3D side is asked for

The interface was built without touching `src/three`. These are the things it needs from there. None of them stops it from working today.

1. **Opening the hall.** `src/open-hall.ts` is the one place that opens it. `prepareHall` and `enter` of the branch `perf/hall` go there: the hall can then be got ready behind the picture of the door, since `door()` in `src/building.ts` knows the object that "Come in" leads to, the first one. The picture of the door is now `public/door-*.webp`, taken from the same place with the same lens as `walk-*.webp`.
2. **The places of an object.** `src/turning.ts` reads three things that `Look` keeps to itself: the object's views, the scale of its root, and what becomes of it at night. A method on `Look` that gives the width of the picture now, the width of each view, and `inDark` would do.
3. **A turn by a set angle that eases by itself.** The page now nudges the camera a little on each frame.
4. **A model for what is looked at.** On a phone `choose` in `stands.ts` can leave the object that the visitor steps up to without a model, because the ones behind them are nearer. `perf/hall` has the answer already. Until it is merged, `stepUpTo` in `src/open-hall.ts` asks the others to make room.
5. **From close up to close up.** `goPiece` fades only between places in the hall. The page does the fade between two close views itself, with a copy of the canvas, and reaches into `letClose` and `close.t` for it. A `leanUp(id)` in `gallery.ts` that does this with `Leaving` would take that away, and would keep the depth of the 3D glasses through the fade.
6. **How near stepping up brings the visitor.** On a phone the usual place to see a tall object is further off than the aisle, so "Step up to it" made it smaller. `comeUp` in `src/turning.ts` corrects that from outside. The right place for it is `CLOSE` in `gallery.ts`.
7. **Whether an object has a back worth seeing.** Some are only a block and a wall from behind.
8. **What can go once this is merged.** `Stage.beyond`, `Stage.matchStill`, `Stage.setStereo` and the rest of `stage.ts` that only the page of a single piece used. The posters and the review of the models still need `Stage`.

## The 3D glasses

They wait for the work on the speed of the hall, which is changing the same lines. This is what is settled and where it goes.

- **The key** stands between "Make it dark" and "Next object", in the hall, at an object and up close: `act: 'glasses'`, a pair of glasses as its sign and the words `stage.stereo`. It shows its state with `aria-pressed`, which the stylesheet already draws as a filled key. When it goes on, the line under the picture shows `stage.stereo.on`. The row of keys has been measured with a fifth key as wide as this one, in every language.
- **The state** is kept in `localStorage` under `glasses`, so it holds from object to object, in every hall and on later visits.
- **Where it is drawn.** `Gallery` gets one method, `glasses(on)`. On `perf/hall` the scene is drawn for one eye in one place, `eyeful(cam)`, which `draw()` calls. With the glasses on, `draw()` hands `eyeful` to `Anaglyph.render` once for each eye, so the floor's mirror is prepared for each of them. The `Anaglyph` is made the first time the key goes on, and is disposed of when it goes off: until then nothing extra is created or drawn.
- **Focus.** What lies at the focus lands on the screen itself. In the hall that is the block in front of the visitor. Up close it is the target of the look. The focus is one number that moves towards its aim a little on each frame, and while the visitor steps up or back it is mixed with the same easing as the camera (`close.t`). So the depth never jumps.
- **The eyes** are `min(0.065, focus / 30)` metres apart. The hall is measured in metres, so 65 mm is the distance of real eyes. `Anaglyph` now allows up to 0.3, and that limit has to come down.
- **Off for a while** in a headset and in "In your room", and back on afterwards: `enterVR` and its `onEnd` in the gallery, and `showInRoom` in `src/reading.ts`.
- **Every object is looked at with them on**, by day and by night, and those that look wrong are listed. The key is not hidden on them.
