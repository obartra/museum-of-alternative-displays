# The interface

[Back to the handbook](handbook.md)

The museum has one place, the hall, and one row of keys. This page says how the screens fit together, what holds on every one of them, and how it is tested.

## The screens

| Screen | Address | Keys, from the left |
| --- | --- | --- |
| The door | `./` | Find an object, Choose a hall, Language, About this museum. "Come in" is on the picture |
| In front of an object | `#walk-<object>`, `hall/2/` | Way out, Look closer. "Step up to it" is on the picture, and an arrow at each side of it |
| Stepped up to it | `piece/<object>/` | Step back, Look closer. "Touch it to turn it" is on the picture, and an arrow at each side of it |
| Looking closer | `piece/<object>/?view=<place>` | The same |
| Lists | `index/`, `#halls`, `#language`, `people/` | Go back. Choose a hall also has Find an object |
| Pages to read | `#more-<object>`, `person/<name>/`, `tour/<tour>/`, `about/`, `#settings`, `#credits` | Go back |
| A guided tour, the short visit | `#tour-women-<stop>`, `#visit-<object>` | As in the hall, with "Leave the tour", which leads back to About this museum, and "First stop" or "Next stop" |

The switch of the lights is a small round sign in the corner of the picture, on every screen that has one. It has words only in front of an object where it matters: "Better in the dark" by day, when the object is `better` in it, and "Make it light" by night, when it `vanishes`. A tour says such things itself.

The words of an object stand below its picture. "Who made it, and sources" is below the words. It holds the people, the facts in short, sounds, archive pictures, sources, sharing, printing, embedding and "In your room". The key for a headset stands below it where there is one. About this museum leads to the guided tours, the short visit, the exhibit of the week, the people, the teachers' page and the settings. The settings hold day and night, low power, installing, offline use and the list of keyboard keys.

## One step at a time

Where a visitor is follows from the address and from the entry of the browser's history, and from nothing else (`src/place.ts`). A key writes the next place there, and `src/building.ts` brings the hall to it. So three things always agree: the Step back key, the back button of a phone, and a link from outside.

- **The two arrows** at the sides of the picture lead to the object before and the next one, also on the whole screen (Os, 30 December 2026). "Next object" is their name for whoever cannot see them, and below. On a tour and on the short visit the row has a key with words instead, "First stop", "Next stop", and the arrows are only there on the whole screen.
- One press, one entry. The back button undoes what the last press did: from a close-up that Look closer opened from the hall it leads to the hall, and after Next object to what was seen before it.
- Next object first gives back the steps towards the object it leaves. No press of the back button is then wasted on a close-up of an object already left.
- Next object always shows the new object from the top of the page.
- Whoever is up close and goes to the next object, or to the one before, is up close to that one. It is one movement: the close view of the next fades in over the one that is left. Whoever presses several times quickly goes that many objects on, and is still up close (`goBeyond` in `src/building.ts`, `carryClose` in `src/open-hall.ts`).
- From in front of an object, Look closer steps up to it and goes on to its first close-up: two entries. Where a magnifying lens stands over the object there is one more thing to see on the way, so it is one entry: stepping up goes through the glass to the enlarged object alone, which can be turned and looked at from behind. The close-ups follow from there, and Step back returns to the lens (`throughGlass` in `src/turning.ts`).

## Turning and looking closer

`src/turning.ts` holds both.

- One press on the object, or on the key on the picture, turns it until its back is in full view, from wherever it had been turned to. The next press brings the front.
- From a close-up the same press, or a swipe, shows the whole object again and turns it. So a touch on the picture means one thing wherever the visitor stands. The places to stand that an object has are buttons in its words.
- A swipe turns the object. A swipe across the object from in front of it steps up to it first. A quick swipe goes on by itself until the back, or the front, faces the visitor. A finger that is held still before it is let go leaves the object as it is.
- With a keyboard, the left and right arrows go to the object before and the next one, as the arrows on the picture do, and so do P and N. Up close A and D do what a quick swipe does: one press shows the back, the next the front. In someone else's page, where there is only one object, the arrows turn it.
- A place to look from is only offered where there is something that the visitor does not have already: a seat behind the curtain, an eyepiece, a cell taken apart, or something that happens (`acts` in `src/data/views.ts`), as the drone that takes off, the board that changes, the tube that strikes or the hand that goes through the fog. `played` in `src/three/kit.ts` tells a model for how long its visitor has been there. Standing in front of an object, or switching the light off, needs no button of its own (Os, 2 January 2027).
- Look closer goes through the object's own close-ups, first the one where something happens and then the widest, and ends there (Os, 2 January 2027: it only makes sense for dedicated views). After the last one the key is dim, and where an object has none it is not there. Two fingers or the wheel still bring the picture nearer anywhere.
- Where a magnifying lens stands over an object, stepping up takes half a second longer than elsewhere: the glass is seen first, and then comes towards the visitor (`GLASS_MORE` in `gallery.ts`, `PASS` in `lens.ts`).
- In a picture less than 600 px wide, as on a phone, an object that would be small there is brought nearer until it takes about three quarters of the width, and it turns about its own middle (`fill` in `src/three/look.ts`). Nothing is brought nearer than it can be turned in, and what is seen through a lens stays as it is.
- On a phone held upright, "Touch it to turn it" becomes a small round key in the corner for whoever has turned an object once in this visit (`.chip--known`). On a tour it is always small, because "Hear the guide" stands at the foot of the picture there. Among the words it would lie under the row of keys.

## On a phone

A phone held upright has a layout of its own (`src/film.ts`, and "a phone held upright" in `src/styles/base.css`). Os asked for it on 2 January 2027: the keys took too much of the screen, it was not clear how to see a whole hall or to get to another, and the list of objects was fifteen screens long. Until he has tried it, it is only there for whoever opens the museum with `?phone=new`, which the device remembers. `?phone=old` lets go of it.

- **The picture first.** It has the window down to a low sheet, with the name of what is shown, its year and the beginning of its text. The picture keeps its size whatever stands on the sheet, so the canvas is never made anew.
- **The strip** at the foot holds small pictures: the whole hall, every object in it, and the next hall. On a tour or the short visit it holds the stops. It takes the place of the row of keys and of the two arrows.
- **The whole hall** (`hall/2/`) is seen from a corner beside its doorway, from a little higher than a visitor's eye (`overlook` in `gallery.ts`), with names over the nearest objects. A touch on a name or an object leads all the way up to it in one movement. There is no stop in front of an object, except on a tour.
- **All halls** is one page: a box to search in and a strip for each hall. It serves for Find an object and for Choose a hall. The key with the hall on it, in the upper corner, leads there. About this museum, with the tours, and Language are at its foot.
- **Read** brings the words up over the picture, and so does a swipe. The strip slides away meanwhile. The 3D glasses are among the words.
- **On the picture** there are at most four keys: the hall, the switch of the lights, the next close-up by its own name, and Step back in a close-up.

## Limits

They hold on every screen, on a phone of 390 by 844 and of 320 by 640, on its side, on a computer, in every language and with text at 200%:

- at most 9 controls in view at the door and in lists, and 7 in the hall and at an object
- a control is at least 48 by 48 px and has a word that can be seen
- text is at least 16 px, with a contrast of at least 4.5 to 1
- nothing is cut off, and nothing covers something else

`npm run limits` measures all of it on a built copy. Where the words of a language do not fit one row of keys, the keys stand in two rows, without their signs if need be (`lay` in `src/frame.ts`). Only with text at 200% do some languages need a third.

## The picture while the hall loads

It is what the visitor will see, standing in front of the object: the same eye, the same lens, the same light. `npm run stands` photographs it for each object, by day and by night, once from the lighter hall of a phone and once from the whole hall. Each photograph takes in more than any window shows, and `src/still.ts` cuts out of it what this window shows. The name on the block is lettered by the page, in the visitor's language. Take them again after a change to a model, the hall or its light. Before a small object the visitor stands nearer and looks closer (`src/three/plinths.ts`), and the cut follows the same rule.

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

1. **Opening the hall.** Done: `perf/hall` has it. `src/open-hall.ts` is the one place that opens it. `getReady` in `src/building.ts` has `hallAhead` bring it up while the visitor is at the door or in a list, in a box that nobody sees, with `prepareHall`. `openHall` then takes it over with `enter`, as far as it is. Until it is there the picture of the object stands in its place, and nothing says that it is a picture. Only a press that has to wait for the hall is answered with "Getting it ready", and is done as soon as the hall is there.
2. **The places of an object.** `src/turning.ts` reads three things that `Look` keeps to itself: the object's views, the scale of its root, and what becomes of it at night. A method on `Look` that gives the width of the picture now, the width of each view, and `inDark` would do.
3. **A turn by a set angle that eases by itself.** The page now nudges the camera a little on each frame.
4. **A model for what is looked at.** Done: `choose` in `stands.ts` puts what the visitor looks at before what is near.
5. **From close up to close up.** `goPiece` fades only between places in the hall. The page does the fade between two close views itself, with a copy of the canvas, and reaches into `letClose` and `close.t` for it. A `leanUp(id)` in `gallery.ts` that does this with `Leaving` would take that away, and would keep the depth of the 3D glasses through the fade.
6. **How near stepping up brings the visitor.** On a phone the usual place to see a tall object is further off than the aisle, so "Step up to it" made it smaller. `comeUp` in `src/turning.ts` corrects that from outside. The right place for it is `CLOSE` in `gallery.ts`.
7. **Whether an object has a back worth seeing.** Some are only a block and a wall from behind.
8. **What can go once this is merged.** `Stage.beyond`, `Stage.matchStill`, `Stage.setStereo` and the rest of `stage.ts` that only the page of a single piece used. The posters and the review of the models still need `Stage`.

## The 3D glasses

On the whole screen, a button draws the hall for paper glasses with a red and a cyan lens, in the hall, at an object and up close, for every object.

- **The whole screen first.** In the upper corner of the picture there is one small round button, at the same spot for every object: the whole screen (`act: 'full'`, or F). The picture then has the window to itself, without plate, words and keys, and the screen too where the browser allows it. An iPhone does not, so there the picture fills the window. The same button, or Escape, brings the page back. Next to it, and only there, is the button for the glasses (`act: 'glasses'`; G does both at once). Os wants both to be seen, but out of the way of the four keys (30 December 2026).
- **On**, the button of the glasses is filled (`aria-pressed`) and its two lenses are red and cyan. The line over the picture says which glasses to put on and which way round, until the next step. They come off with the large picture, so that nobody is left with a double picture and no button for it. A still picture has no depth, so it has neither button.
- **Where it is drawn.** `src/three/walk/glasses.ts` is fetched when they go on, and `Gallery.wear` hands it the renderer. `Gallery.view` then has `eyeful(cam)` draw each eye into the same target, one after the other, and the two are mixed onto the canvas. The target is of the same kind as the canvas, as the floor's mirror is, so that nothing has to be compiled again. When they come off, all of it is disposed of. Without the glasses there is no extra picture, no extra memory and no extra code.
- **What every eye has for itself**: the mirror in the floor and the picture inside a magnifying lens (`userData.apart` in `lens.ts`). The pictures that other models draw, such as the walls of the CAVE, are drawn once, for the point between the eyes. The view that fades out is a finished picture and goes over the mixed one.
- **Focus.** What lies at the focus lands on the screen itself. In the hall that is the middle of the block in front of the visitor, and in a room of its own the middle of what there is to be seen. Up close it is the target of the look. While the visitor steps up or back the two are mixed with the same easing as the camera, and from one object to the next on foot the focus follows softly.
- **The eyes** are 65 mm apart at most, like real ones, since the hall is measured in metres. Close up they come nearer to each other, so that the two pictures of the far wall are never further apart than 2% of the width of the picture on a desk and 3% on a phone, and those of the block's nearest edge neither. On a phone held at 30 cm that is less than half a degree.
- **Fewer points.** On a phone each eye gets 0.75 times the points across, and on a screen with very fine points no more than 1.5 to each point of the page. If that is still too slow, the hall draws even fewer, as it does without the glasses, and gives them back when they come off.
- **Off for a while** in a headset, which has two eyes of its own, and back on afterwards. "In your room" draws its own picture without them.
- **What they cannot do.** The object "Glasses that pick an eye" (`stereo-glasses`) shows a red and cyan drawing of its own, and the mixing takes its colours away: it turns black. In the first close-ups of the magic lantern and the shape display a part of the model stands further out of the screen than anything elsewhere, since only the block is held back and not the model.
- **The row of keys** does not change with them. `lay` in `src/frame.ts` tries every word that each key can come to say on the screen, so the row and the picture keep their height from press to press.
