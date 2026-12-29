# Visitor lichen (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/lichen/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum app called Museum of Alternative Displays. It shows a long hall with glass cases and a blue and green path on the floor. There is a Come in button, and menu buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: The Come in button, so I can walk into the museum and see the exhibits.
- expects: The view moves forward into the museum hall and I can look around.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

## Task 2: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/lichen/002.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 195 632` hit [control: Come in]
- before it, said happened: no. The picture did not change. I used done on the first screen, and I did not tap Come in, so the museum did not open.
- sees: The same museum screen. The Come in button is still at the bottom middle of the picture, over the blue and green path.
- would touch: The Come in button, to walk into the museum.
- expects: The view moves forward into the hall, past the glass cases.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/lichen/003.png

**Action 2**: `tap 337 797` hit [control: Next object]
- before it, said happened: yes. I tapped Come in and now I am inside the museum, looking at a split-flap board from 1956 that shows 150753. There is text below the picture that I did not read because it is long.
- sees: A black board with white flaps showing the numbers 1 5 0 7 5 3, in a glass room. A label says Split-Flap Board, Gino Valle, 1956. Buttons at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, because I want to see the next thing in the museum.
- expects: The screen moves to another object in the museum, a different display with its own name.
- screen truth after: {"at": "#/hall/flip-disc", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/lichen/004.png

**Action 3**: `tap 337 797` hit [control: Next object]
- before it, said happened: yes. I went from the split-flap board to a Flip-Disc Display, patent applied for in 1960. It shows yellow dots that say 15:08, and there is a small face photo next to it.
- sees: A dark display with yellow dots showing 15:08 on it. A sign at the top says 1 MECH and there is a grey label Flip-Disc Display. The same bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object again, to see what else is in the museum.
- expects: A third object appears with its own name at the top.
- screen truth after: {"at": "#/hall/water-curtain", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/lichen/005.png

**DONE** after 3 actions. 
- said happened: yes. I got in and went past the split-flap board, then the flip-disc display, and now a Water Curtain Display, patent applied for in 1978. That is three things, so I think the walk-through is done.
- sees: A water display with a row of valves that drop water to spell a picture. The title is Water Curtain Display. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more here, I think this part is finished.
- expects: The next task will start.
- screen truth at the end: {"at": "#/hall/water-curtain", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}

## Task 3: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/lichen/006.png
Screen truth: {"at": "#/hall/plasma-panel", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Plasma display panel1964", "hallPiece": "plasma-panel", "az": 0}

**Action 1**: `drag 80 380 300 380` hit [the picture itself]
- before it, said happened: first look
- sees: A computer-style monitor on a black table, showing an orange glowing 15:09:03 and some orange lines. The title is Plasma Display Panel, 1964. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. A button at the top says Step up to it. I can't see how to turn it around.
- would touch: The picture itself. I would drag it sideways to spin it and see the back.
- expects: The monitor turns around in the picture, and I see its back side.
- screen truth after: {"at": "#/hall/plasma-panel", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Plasma display panel1964", "hallPiece": "plasma-panel", "az": 0}
- picture after: /home/claude/visit/shots/lichen/007.png

**Action 2**: `drag 80 380 300 380` hit [the picture itself]
- before it, said happened: partly. The view moved sideways, but I am now looking at the side of the room and not at the back of the monitor. The monitor is off to the right and it is still the same plasma screen.
- sees: The room from a new angle. A green clock with 09:22 is on the left, and the orange plasma monitor is on the right edge. The grey table is in the middle. The title is still Plasma Display Panel.
- would touch: Keep dragging the picture the same way, so I can turn around more and reach the back of the monitor.
- expects: The view turns more, and the monitor comes into the middle with its back to me.
- screen truth after: {"at": "#/hall/plasma-panel", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Plasma display panel1964", "hallPiece": "plasma-panel", "az": 0}
- picture after: /home/claude/visit/shots/lichen/008.png

**Action 3**: `tap 195 102` hit [control: Step up to it]
- before it, said happened: no. I turned the view too far. Now I see the room and a green clock showing 09:36, and the plasma monitor is gone from the picture. I wanted the back of the monitor.
- sees: A long room with grey plinths. On one plinth there is a green clock with 09:36, and an old beige box is further back. The top button says Step up to it.
- would touch: Step up to it, because it might bring me closer to the plasma monitor so I can get round it.
- expects: The view moves up to the plasma display panel and I can see it close up.
- screen truth after: {"at": "#/hall/plasma-panel", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Plasma display panel1964", "hallPiece": "plasma-panel", "upTo": "plasma-panel", "az": 24}
- picture after: /home/claude/visit/shots/lichen/009.png

**Action 4**: `tap 195 582` hit [control: Touch it to turn it]
- before it, said happened: yes. Step up to it brought me close to the plasma monitor. Now there is a button that says Touch it to turn it.
- sees: The beige monitor stands on a black table on a grey block marked 2. It shows 15:09:48 in orange. The button under it says Touch it to turn it.
- would touch: Touch it to turn it, since that says it will turn the monitor around.
- expects: The monitor turns round on the table and I can see its back.
- screen truth after: {"at": "#/hall/plasma-panel", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Plasma display panel1964", "hallPiece": "plasma-panel", "upTo": "plasma-panel", "az": 114}
- picture after: /home/claude/visit/shots/lichen/010.png

**DONE** after 4 actions. 
- said happened: yes. I tapped Touch it to turn it, and now I can see the back of the plasma monitor. It is a beige box with a vent grille and cables coming out of it.
- sees: The back of the Plasma Display Panel: a beige box with a grey vent on top and black cables at the bottom. It sits on the black table. Behind it are other displays and the Touch it to turn it button is still at the bottom.
- would touch: Nothing more, I have seen the back, so I am done with this.
- expects: The next task will start.
- screen truth at the end: {"at": "#/hall/plasma-panel", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Plasma display panel1964", "hallPiece": "plasma-panel", "upTo": "plasma-panel", "az": 114}

## Task 4: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/lichen/011.png
Screen truth: {"at": "#/hall/mechanical-television", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Mechanical television1926", "hallPiece": "mechanical-television", "az": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A Mechanical Television from 1926, by Paul Nipkow. It is a grey spinning disc with holes and a small screen showing 15. Faces of old inventors are along the wall. At the bottom are Way out, Look closer, Make it dark, Next object.
- would touch: Way out, because I have had enough of the building and want to leave.
- expects: The screen leaves the building and I am outside or back at the start.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "mechanical-television", "az": 0}
- picture after: /home/claude/visit/shots/lichen/012.png

**DONE** after 1 actions. 
- said happened: yes. I tapped Way out and now I am back outside the museum, on the first screen with the Come in button.
- sees: The museum entrance screen again, with the long hall and the Come in button at the bottom middle.
- would touch: Nothing here, I am out of the building, so this task is finished.
- expects: The next task will start.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "mechanical-television", "az": 0}

## Task 5: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/lichen/013.png
Screen truth: {"at": "#/hall/cathode-ray-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "hallPiece": "cathode-ray-tube", "az": 0}

**Action 1**: `tap 240 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A round dark green screen on two stands, showing 15:11:15 in white. The title is Cathode Ray Tube, 1897, by Ferdinand Braun. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. The text says a beam of electrons paints a picture.
- would touch: Make it dark, because the task is to see it at night with no daylight.
- expects: The room goes dark and the screen glows, so I can see how it looks at night.
- screen truth after: {"at": "#/hall/cathode-ray-tube", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "title": "Cathode ray tube1897", "hallPiece": "cathode-ray-tube", "az": 0}
- picture after: /home/claude/visit/shots/lichen/014.png

**DONE** after 1 actions. 
- said happened: yes. The room went dark, the sky outside is night blue with town lights, and the cathode ray tube glows brighter. The button now says Make it light, so I can see the night version.
- sees: The same cathode ray tube in a dark blue room. The screen shows 15:11:30 and glows. Outside are town lights at night. The button in the bottom row now says Make it light.
- would touch: Nothing more here, I've seen how it looks at night, so I am done.
- expects: The next task will start.
- screen truth at the end: {"at": "#/hall/cathode-ray-tube", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "title": "Cathode ray tube1897", "hallPiece": "cathode-ray-tube", "az": 0}

## Task 6: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/lichen/015.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 231 790` hit [control: Language]
- before it, said happened: first look
- sees: The museum entrance screen again. At the bottom are Find an object, Choose a hall, Language, and About this museum. The Language button has a globe on it.
- would touch: Language, the globe button, because the task is to change the words to Spanish.
- expects: A list of languages opens, and I can pick Spanish.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/lichen/016.png

**Action 2**: `tap 195 497` hit [control: Español]
- before it, said happened: yes. A Language list opened with Català, Deutsch, English, Español, Esperanto and Français.
- sees: A list of languages. English is highlighted in black. Español is a white box in the middle.
- would touch: Español, to change the page to Spanish for my cousin.
- expects: The whole page changes to Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/lichen/017.png

**DONE** after 2 actions. 
- said happened: yes. I picked Español and the whole page is now in Spanish: the title, the text and the buttons.
- sees: The museum entrance screen now in Spanish. The title is Museo de Pantallas Alternativas, and the button says Entrar. The bottom buttons say Buscar un objeto, Elegir una sala, Idioma and Sobre este museo.
- would touch: Nothing more, the whole thing is in Spanish now, so I am done.
- expects: The next task will start.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}

## Task 7: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/lichen/018.png
Screen truth: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "az": 0}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: A neon sign showing 15:42 in red glowing tubes with a blue frame. The title is Neon Sign, tubes shown in 1910, a first sign sold in 1912, by Georges Claude. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Look closer, so I can get my nose right up to the small part and see what is inside the tubes.
- expects: The view zooms in close to the sign so I can see the tubes and the glass.
- screen truth after: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "view": "tube", "az": 19}
- picture after: /home/claude/visit/shots/lichen/019.png

**DONE** after 1 actions. 
- said happened: yes. Look closer zoomed right into the neon tubes. I can see the glowing red gas inside a glass tube, and a line of text says each tube bends back to an electrode.
- sees: A close-up of the neon tubes. Two pale grey tubes are lit red-pink and glow in a dark background. The text says the gas glows along the whole length between the two ends.
- would touch: Nothing more, I can see the small part really well and what is inside it, so I am done.
- expects: The next task will start.
- screen truth at the end: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "view": "tube", "az": 19}

## Task 8: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/lichen/020.png
Screen truth: {"at": "#/hall/stereoscope", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Stereoscope and 3D glasses1838", "hallPiece": "stereoscope", "az": 0}

**Action 1**: `tap 337 797` hit [control: Next object]
- before it, said happened: first look
- sees: A stereoscope from 1838 by Charles Wheatstone. It is a wooden viewer on a post with two flat pictures, and below it there are red and blue 3D glasses. Buttons at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, because I have seen enough of the neon sign and want the one after it.
- expects: The screen moves on to the next display, with its name at the top.
- screen truth after: {"at": "#/hall/stereo-glasses", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Glasses that pick an eye1853, 1922 and 1936", "hallPiece": "stereo-glasses", "az": 0}
- picture after: /home/claude/visit/shots/lichen/021.png

**DONE** after 1 actions. 
- said happened: yes. Next object took me from the stereoscope to Glasses That Pick an Eye, 1853, 1922 and 1936. That is the one after it, so I am done.
- sees: A screen showing a wireframe cube on a white background, on a table with 3D glasses. The title is Glasses That Pick an Eye. A picture of each man is on the wall.
- would touch: Nothing more, I went to the next one, so this task is finished.
- expects: The next task will start.
- screen truth at the end: {"at": "#/hall/stereo-glasses", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Glasses that pick an eye1853, 1922 and 1936", "hallPiece": "stereo-glasses", "az": 0}

## Task 9: find by name
Asked: A friend told you this museum has a stage trick called Pepper's ghost. You want to see it. Get to it.
First picture: /home/claude/visit/shots/lichen/022.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum entrance screen. At the bottom are Find an object, Choose a hall, Language and About this museum. I don't see Pepper's ghost anywhere on this picture.
- would touch: Find an object, the magnifying glass, so I can search for Pepper's ghost.
- expects: A search box opens where I can type a name and find the trick.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/lichen/023.png

**Action 2**: `tap 195 92` hit [control: Type a name]
- before it, said happened: yes. The Find an object list opened. It has a Type a name box at the top, and a list of displays with pictures: Split-flap board, Flip-disc display, Water curtain display, Mechanical television.
- sees: A search screen called Find an object. There is a box at the top that says Type a name. Under it is a list of displays with small pictures.
- would touch: The Type a name box, so I can write Pepper's ghost in it.
- expects: The box gets a cursor so I can type in it.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/lichen/024.png

**Action 3**: `type Pepper's ghost` hit [None]
- before it, said happened: yes. The Type a name box now has an orange border, so it is ready for writing.
- sees: The Find an object screen. The Type a name box at the top is selected, with an orange frame around it, and the list of displays is below.
- would touch: The box, so I can type Pepper's ghost.
- expects: The list shrinks to the trick I typed, so I can tap it.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/lichen/025.png

**Action 4**: `tap 195 202` hit [control: Pepper's ghost]
- before it, said happened: yes. I typed Pepper's ghost and one result came up, with a picture of a red curtain stage.
- sees: The search shows one result, Pepper's ghost, with a small picture of a box with a red curtain and a figure inside.
- would touch: The Pepper's ghost result, to go to it.
- expects: The museum moves to the Pepper's ghost display.
- screen truth after: {"at": "#/hall/peppers-ghost/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "upTo": "peppers-ghost", "az": 16}
- picture after: /home/claude/visit/shots/lichen/026.png

**DONE** after 4 actions. 
- said happened: yes. The search took me to Pepper's ghost, 1862, and I can see the ghost figure glowing inside a stage box with a red curtain.
- sees: The Pepper's ghost display, 1862, by Henry Dircks. A small white glowing figure sits in a box with a red curtain. The text says a tilted sheet of glass reflects something bright.
- would touch: Nothing more, I'm at the Pepper's ghost and I can see it, so I'm done.
- expects: The next task will start.
- screen truth at the end: {"at": "#/hall/peppers-ghost/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "upTo": "peppers-ghost", "az": 16}

## Task 10: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/lichen/027.png
Screen truth: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "az": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A Nixie Tube from 1955, a row of glowing orange numbers in tubes on a wooden stand. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. I know Way out took me back to the front page before.
- would touch: Way out, because that brought me back to the front page last time.
- expects: The screen goes back to the museum front page with the long hall and the Come in button.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "nixie-tube", "az": 0}
- picture after: /home/claude/visit/shots/lichen/028.png

**DONE** after 1 actions. 
- said happened: yes. Way out took me back to the front page, the museum screen with the long hall and the Come in button, the same as the very first screen.
- sees: The museum front page again, with the title Museum of Alternative Displays and the Come in button.
- would touch: Nothing more, I am back on the front page where I started, so this is done.
- expects: The next message will come, or THE END.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "nixie-tube", "az": 0}
