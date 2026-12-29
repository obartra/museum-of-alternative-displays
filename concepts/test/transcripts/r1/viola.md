# Visitor viola (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/viola/001.png
Screen truth: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}

**DONE** after 0 actions. 
- said happened: first look
- sees: It says Museum of Alternative Displays, in big letters, so it is a museum on the phone. There is an exhibit of the week, a Magic Lantern from 1659, some sort of old picture projector. Numbered coloured squares 1 to 7 and a button saying Index, maybe rooms in the museum. EN is the language I suppose. There is a little sun thing I do not understand.
- would touch: I can look at exhibits: the arrow by Magic Lantern to read about it, the numbers to go to different rooms, or Index for a list. I would scroll down to read the welcome.
- expects: The task is only to say what this is, so I say done.
- screen truth at the end: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}

## Task 2: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/viola/002.png
Screen truth: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}

**Action 1**: `scroll down` hit [None]
- before it, said happened: first look
- sees: The front page of the museum again, with the numbered squares and the welcome starting at the bottom.
- would touch: I see no word like Enter or Visit yet. I will scroll down and see if the welcome offers a way to walk in.
- expects: The page moves up and I can read the welcome, maybe with a button to start a visit.
- screen truth after: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}
- picture after: /home/claude/visit/shots/viola/003.png

**Action 2**: `tap 300 500` hit [control: Walk the museum]
- before it, said happened: yes, the welcome came up and there are two buttons: Start in hall 1 and Walk the museum.
- sees: A welcome with two buttons, one dark and one light, and text about seven halls.
- would touch: Walk the museum, because I want to stroll as on a real visit.
- expects: I will be inside a room of the museum, seeing it as if standing there, and able to move along.
- screen truth after: {"at": "/now/#walk", "day": "on", "lang": "en", "title": "Walk the museum", "near": false}
- picture after: /home/claude/visit/shots/viola/004.png

**Action 3**: `tap 195 743` hit [control: Start the walk]
- before it, said happened: yes, I got a page called Walk the museum with a picture of a long hall.
- sees: A picture of a hall with stands on both sides, coloured lines on the floor, and a big button Start the walk.
- would touch: Start the walk, it is plain to read.
- expects: The picture comes alive and I am in the hall, perhaps with arrows or instructions to move.
- screen truth after: {"at": "/now/#walk", "day": "on", "lang": "en", "title": "Walk the museum", "near": false}
- picture after: /home/claude/visit/shots/viola/005.png

**Action 4**: `tap 195 600` hit [the picture itself]
- before it, said happened: yes, the walk started and it shows instructions and arrows.
- sees: The hall with a note: drag to look around, tap a piece to go to it, or tap the floor to walk there. Arrow buttons at the bottom.
- would touch: The floor, a good way down the hall, as the note says. That is easier than tapping the small arrows many times.
- expects: I move forward down the hall and the stands near me go past.
- screen truth after: {"at": "/now/#walk", "day": "on", "lang": "en", "title": "Walk the museum", "near": false}
- picture after: /home/claude/visit/shots/viola/006.png

**DONE** after 4 actions. 
- said happened: yes, I walked down the hall. The doorway to 2 Glass and Glow is much nearer and several stands went past me on both sides.
- sees: Nearer the end of the first hall, with the sign 2 Glass and Glow over the next doorway.
- would touch: Nothing more, I have walked in and gone past more than two things.
- expects: The task is finished.
- screen truth at the end: {"at": "/now/#walk", "day": "on", "lang": "en", "title": "Walk the museum", "near": false}

## Task 3: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/viola/007.png
Screen truth: {"at": "/now/piece/head-mounted/", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\nNo. 7.08 · 1968", "near": false}

**Action 1**: `scroll down` hit [None]
- before it, said happened: first look
- sees: A page about a Head-Mounted Display from 1968. A white dummy head wearing goggles on a grey block, with a note: drag to turn, pinch or scroll to zoom. Four little picture buttons with no words.
- would touch: I do not trust those small pictures, I cannot tell what they do. The note says scroll to zoom, so I will push the page down.
- expects: Either the goggles get bigger, or the page moves and I find a button with words such as close up or inside.
- screen truth after: {"at": "/now/piece/head-mounted/", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\nNo. 7.08 · 1968", "near": false}
- picture after: /home/claude/visit/shots/viola/008.png

**Action 2**: `tap 195 444` hit [control: Look at one eye's parts]
- before it, said happened: partly, the goggles did not get bigger, the page moved, but now there are buttons with words.
- sees: Buttons: Whole piece, Put it on, and Look at one eye's parts.
- would touch: Look at one eye's parts, that is a small part and it says so in plain words.
- expects: The picture above comes close to the little screen and lens of one eye.
- screen truth after: {"at": "/now/piece/head-mounted/", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\nNo. 7.08 · 1968", "near": false, "pressed": ["Look at one eye's parts"]}
- picture after: /home/claude/visit/shots/viola/009.png

**DONE** after 2 actions. 
- said happened: yes, the picture went right up close to the lens and the little screen, and words explain it.
- sees: A lens and a small screen with a blue net drawn on it and some numbers like a clock, very near.
- would touch: Nothing more, I have my nose against it.
- expects: The task is finished.
- screen truth at the end: {"at": "/now/piece/head-mounted/", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\nNo. 7.08 · 1968", "near": false, "pressed": ["Look at one eye's parts"]}

## Task 4: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/viola/010.png
Screen truth: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}

**Action 1**: `tap 270 126` hit [control: Language: English EN]
- before it, said happened: first look
- sees: The front page of the museum, in English. Near the top there is a little globe and EN.
- would touch: EN with the globe. EN must mean English, so it is probably where one changes the language.
- expects: A small list opens with other languages, one of them Español.
- screen truth after: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}
- picture after: /home/claude/visit/shots/viola/011.png

**Action 2**: `tap 90 545` hit [control: Español Spanish]
- before it, said happened: yes, a list of languages opened, big and clear.
- sees: A box headed Language with many languages; Español, Spanish underneath, is on the left.
- would touch: Español.
- expects: The whole page turns into Spanish.
- screen truth after: {"at": "/now/es/", "day": "on", "lang": "es", "title": "BIENVENIDOS AL MUSEO DE PANTALLAS ALTERNATIVAS", "near": false}
- picture after: /home/claude/visit/shots/viola/012.png

**DONE** after 2 actions. 
- said happened: yes, everything I can read is now in Spanish, and it says ES at the top.
- sees: The same front page: Museo de Pantallas Alternativas, Bienvenidos.
- would touch: Nothing more, my cousin can use it now.
- expects: The task is finished.
- screen truth at the end: {"at": "/now/es/", "day": "on", "lang": "es", "title": "BIENVENIDOS AL MUSEO DE PANTALLAS ALTERNATIVAS", "near": false}

## Task 5: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/viola/013.png
Screen truth: {"at": "/now/piece/peppers-ghost/", "day": "on", "lang": "en", "title": "PEPPER'S GHOST\nNo. 6.01 · 1862", "near": false}

**Action 1**: `tap 257 450` hit [control: Daylight]
- before it, said happened: first look
- sees: A page about Pepper's Ghost, a little theatre on a grey block. A note says it is clearer in the dark and to switch the daylight off. There is a little sun button on the picture.
- would touch: The little sun button just above the note. Sun means daylight, I suppose. There is another sun at the very top, but this one is by the theatre.
- expects: The daylight goes off, the room round the theatre turns dark like night, and I can see the ghost better.
- screen truth after: {"at": "/now/piece/peppers-ghost/", "day": "off", "lang": "en", "title": "PEPPER'S GHOST\nNo. 6.01 · 1862", "near": false}
- picture after: /home/claude/visit/shots/viola/014.png

**DONE** after 1 actions. 
- said happened: yes, it is night now: the whole page went dark, the window shows city lights and a white ghost stands in the little theatre.
- sees: Pepper's Ghost in the dark, with a moon where the sun was.
- would touch: Nothing more, I can see how it looks at night.
- expects: The task is finished.
- screen truth at the end: {"at": "/now/piece/peppers-ghost/", "day": "off", "lang": "en", "title": "PEPPER'S GHOST\nNo. 6.01 · 1862", "near": false}

## Task 6: find by name
Asked: A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: /home/claude/visit/shots/viola/015.png
Screen truth: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}

**Action 1**: `tap 335 178` hit [control: Index]
- before it, said happened: first look
- sees: The front page of the museum in English, with the numbers and an Index button.
- would touch: Index. An index is a list of everything, and I am looking for one name, numitron.
- expects: A list of all the pieces, perhaps with a box to type a name.
- screen truth after: {"at": "/now/index/", "day": "on", "lang": "en", "title": "INDEX", "near": false}
- picture after: /home/claude/visit/shots/viola/016.png

**Action 2**: `tap 195 457` hit [control: Look through the index]
- before it, said happened: yes, the Index opened, with all 70 pieces and a search box.
- sees: A list of the collection, with a box saying Look through the index.
- would touch: The search box, so I can type numitron instead of reading seventy names.
- expects: A cursor appears in the box and perhaps the keyboard comes up.
- screen truth after: {"at": "/now/index/", "day": "on", "lang": "en", "title": "INDEX", "near": false}
- picture after: /home/claude/visit/shots/viola/017.png

**Action 3**: `type numitron` hit [None]
- before it, said happened: yes, the box has a red frame round it now, so it is ready.
- sees: The Index with the search box lit up.
- would touch: I type numitron.
- expects: The list shrinks to the numitron only.
- screen truth after: {"at": "/now/index/", "day": "on", "lang": "en", "title": "INDEX", "near": false}
- picture after: /home/claude/visit/shots/viola/018.png

**Action 4**: `tap 190 783` hit [control: Hall 2, 2.08 Numitron One glass bulb holds seven tiny lamp f]
- before it, said happened: yes, 1 of 70 pieces, and it is Numitron, number 2.08.
- sees: The search found the Numitron, listed under the box.
- would touch: The word Numitron, to open it.
- expects: A page about the Numitron with a picture of it.
- screen truth after: {"at": "/now/piece/numitron/", "day": "on", "lang": "en", "title": "NUMITRON\nNo. 2.08 · 1970", "near": false}
- picture after: /home/claude/visit/shots/viola/019.png

**DONE** after 4 actions. 
- said happened: yes, the Numitron page opened and I can see it: four glass bulbs with glowing yellow numbers on a box.
- sees: The Numitron, No. 2.08, 1970, on its grey block.
- would touch: Nothing more, I have found it.
- expects: The task is finished.
- screen truth at the end: {"at": "/now/piece/numitron/", "day": "on", "lang": "en", "title": "NUMITRON\nNo. 2.08 · 1970", "near": false}

## Task 7: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/viola/020.png
Screen truth: {"at": "/now/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nNo. 4.03 · 1659", "near": false}

**Action 1**: `drag 40 700 360 700` hit [the picture itself]
- before it, said happened: first look
- sees: A page about the Magic Lantern, on a grey block, with the note Drag to turn.
- would touch: The picture itself: I put my finger on the left and pull it across to the right, as the note says.
- expects: The lantern turns round so that I see its side or its back.
- screen truth after: {"at": "/now/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nNo. 4.03 · 1659", "near": false}
- picture after: /home/claude/visit/shots/viola/021.png

**Action 2**: `drag 40 700 360 700` hit [the picture itself]
- before it, said happened: partly, it turned and now I see it from the side, not yet from behind.
- sees: The lantern side on, with the white screen on the right and windows behind.
- would touch: Drag the same way again, to turn it further.
- expects: It turns round more until I see the back of it, with the screen on the far side.
- screen truth after: {"at": "/now/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nNo. 4.03 · 1659", "near": false}
- picture after: /home/claude/visit/shots/viola/022.png

**DONE** after 2 actions. 
- said happened: yes, it went round to the other side. Now the white screen is nearest and the lantern is beyond it, the other way about from the start.
- sees: The Magic Lantern seen from behind, through the frame of its screen.
- would touch: Nothing more, I have seen the back of it.
- expects: The task is finished.
- screen truth at the end: {"at": "/now/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nNo. 4.03 · 1659", "near": false}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/viola/023.png
Screen truth: {"at": "/now/piece/mechanical-television/", "day": "on", "lang": "en", "title": "MECHANICAL TELEVISION\nNo. 1.04 · 1926", "near": false}

**Action 1**: `tap 210 50` hit [control: MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: first look
- sees: A page about Mechanical Television. The museum's name is in big letters at the top. I see no button that says Home or front page.
- would touch: The museum's name at the top. On other pages that usually takes you back to the start.
- expects: I am back on the front page with the Exhibit of the Week.
- screen truth after: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}
- picture after: /home/claude/visit/shots/viola/024.png

**DONE** after 1 actions. 
- said happened: yes, tapping the museum name took me straight back to the front page.
- sees: The front page with the Exhibit of the Week, as at the very start.
- would touch: Nothing more.
- expects: The task is finished.
- screen truth at the end: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}

## Task 9: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/viola/025.png
Screen truth: {"at": "/now/#walk-vector-display", "day": "on", "lang": "en", "title": "Walk the museum", "near": false}

**Action 1**: `scroll down` hit [None]
- before it, said happened: first look
- sees: I am in the walk, standing in front of a Vector Display. There are arrows and a Look closer button, but no word like Exit or Leave that I can read.
- would touch: I will push the page down to see if there is a button underneath to leave the building.
- expects: Under the picture I find something like Leave the walk or Exit.
- screen truth after: {"at": "/now/#walk-vector-display", "day": "on", "lang": "en", "title": "Walk the museum", "near": false}
- picture after: /home/claude/visit/shots/viola/026.png

**Action 2**: `scroll up` hit [None]
- before it, said happened: partly, there are many more buttons under the picture, but none that says Exit or Leave or Outside.
- sees: Guided tour, a coloured strip of halls, Go to a piece, Previous and Next piece.
- would touch: Nothing here gets me out. I will go back up to the top, where the museum's name is.
- expects: I see the top of the page again, with the name of the museum.
- screen truth after: {"at": "/now/#walk-vector-display", "day": "on", "lang": "en", "title": "Walk the museum", "near": false}
- picture after: /home/claude/visit/shots/viola/027.png

**Action 3**: `tap 210 50` hit [control: MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, I am back at the top.
- sees: The walk again, with the museum name above.
- would touch: The museum's name, which took me to the front page before. That is how I would leave.
- expects: The walk closes and I am on the front page, out of the building.
- screen truth after: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}
- picture after: /home/claude/visit/shots/viola/028.png

**DONE** after 3 actions. 
- said happened: yes, I am on the front page, so I am out of the walk. I never did see a button that said Exit, though, and I am not sure this counts as going out of a door.
- sees: The front page with the Exhibit of the Week.
- would touch: Nothing more.
- expects: The task is finished.
- screen truth at the end: {"at": "/now/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "near": false}

## Task 10: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/viola/029.png
Screen truth: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}

**Action 1**: `scroll down` hit [None]
- before it, said happened: first look
- sees: A page about a Swept-Volume Display, No. 6.06, under a glass dome. I see no Next button yet.
- would touch: I push the page down; a button to the next one is usually at the bottom.
- expects: Further down there is a button saying Next, with the name of number 6.07 perhaps.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/030.png

**Action 2**: `scroll down` hit [None]
- before it, said happened: partly, the page moved and there are buttons, but none of them goes to the next one.
- sees: Whole piece, Walk round the dome, Go close to the dome, See it at real speed, then writing.
- would touch: Push down further, the next button may be after the writing.
- expects: At the end of the writing there is a Next button.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/031.png

**Action 3**: `scroll down` hit [None]
- before it, said happened: partly, more writing, no Next yet.
- sees: The explanation, Share and Embed buttons, and What to look for.
- would touch: Keep pushing down to the end.
- expects: Near the bottom there is a button for the next piece.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/032.png

**Action 4**: `scroll down` hit [None]
- before it, said happened: partly, only more writing. I am getting tired of it.
- sees: What to look for and Worth knowing.
- would touch: Once more down, there must be an end.
- expects: A next button after the writing.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/033.png

**Action 5**: `scroll down` hit [None]
- before it, said happened: partly, still reading matter.
- sees: A long story about Mr Hirsch and his machine.
- would touch: Down again. If there is nothing soon I will try another way.
- expects: The end of the page, with a next button.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/034.png

**Action 6**: `scroll down` hit [None]
- before it, said happened: partly, the writing ends and now there is a little table. The words beside Origin are broken into bits, Swept, a dash, screen, and hard to read.
- sees: Source, then No. 6.06, Year, Origin.
- would touch: Down once more, the next button must come after this table.
- expects: A Next button with number 6.07.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/035.png

**Action 7**: `scroll down` hit [None]
- before it, said happened: partly. The table writing is squeezed into a very thin column on the right, a few letters on each line, words chopped apart. I cannot read it properly.
- sees: No., Year, Origin, with a long thin ribbon of broken words.
- would touch: Keep going down, past this.
- expects: After the table there is the next button.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/036.png

**Action 8**: `scroll down` hit [None]
- before it, said happened: partly, still the thin broken column. It is very tiring, with most of the screen empty.
- sees: Origin ends and Status begins, again in little pieces.
- would touch: Once more. I am near the point of giving up.
- expects: The table ends and there is the next button.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/037.png

**Action 9**: `scroll down` hit [None]
- before it, said happened: partly, more of the chopped column: Status, then Principle. Still no next.
- sees: The same long table with words broken into bits.
- would touch: One or two more pushes, then I would give up.
- expects: The end of the table and a next button under it.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/038.png

**Action 10**: `scroll down` hit [None]
- before it, said happened: partly, the table is over at last and a heading People begins.
- sees: End of the table and People.
- would touch: Down again, the next one should be close to the bottom.
- expects: After the people there is a next button.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/039.png

**Action 11**: `scroll down` hit [None]
- before it, said happened: partly, now the people who made it. The scrolling scarcely moves on.
- sees: People: Max Hirsch and Gregg Favalora.
- would touch: Push down again.
- expects: A next button after the people.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/040.png

**Action 12**: `scroll down` hit [None]
- before it, said happened: partly, more about people, still no next button.
- sees: Gregg Favalora and small credit writing under it.
- would touch: Again down. I have pushed many times now, only a little patience left.
- expects: The page ends soon with a next button.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/041.png

**Action 13**: `scroll down` hit [None]
- before it, said happened: partly, now old drawings, From the archive. No next button yet.
- sees: Everyone in the collection, and archive drawings.
- would touch: Down again, this must be near the end.
- expects: After the drawings there is a next button.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/042.png

**Action 14**: `scroll down` hit [None]
- before it, said happened: partly, only drawings and their captions.
- sees: Archive drawing by Max Hirsch with a long caption.
- would touch: Down a couple more times.
- expects: The end of the page with a next button.
- screen truth after: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
- picture after: /home/claude/visit/shots/viola/043.png

**GIVEUP** after 14 actions. and I pushed down about fourteen times looking for a Next button and never saw one; the long table of chopped words wore me out.
- said happened: no, after many pushes down there is still no next button, only more writing: now How it works.
- sees: Drawings and then a new long part of text. The end is not in sight.
- would touch: Nothing. The buttons at the top of the page are far above me now, and I am worn out.
- expects: I stop here without finding the next one.
- screen truth at the end: {"at": "/now/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\nNo. 6.06 · 1961", "near": false}
