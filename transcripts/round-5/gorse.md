# Visitor gorse (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: gorse/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 243 688` hit [control: Come in]
- before it, said happened: first look
- sees: A museum called Museum of Alternative Displays. A picture says it shows many ways to show a picture, from flipping boards to holograms. There is a hall with displays on both sides and a sign saying 2 Glass and Glow ahead. A button says Come in.
- would touch: The Come in button, so I can walk into the museum and see the displays.
- expects: The screen moves forward into the museum so I can look at the displays up close.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: gorse/002.png

**Action 2**: `tap 195 155` hit [control: Step up to it]
- before it, said happened: yes, the Come in button took me into the museum. Now I see a board with numbers in Hall 1
- sees: A black board with white flaps showing numbers, like an old clock or a scoreboard. Above it a label says Split-flap board, Hall 1, Mechanics, 1956. At the bottom there is text I cannot read all of, and buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The Step up to it button at the top, because I want to get closer to the board.
- expects: I walk up to the board and it looks bigger, so I can see the flaps.
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/003.png

**Action 3**: `tap 195 340` hit [the picture itself]
- before it, said happened: yes, I stepped up to the board. It is bigger now and it says Touch it to turn it
- sees: The board is close now, showing the numbers 01:34:31 in white on black flaps. Under it a sign says Split-flap board, Gino Valle, 1956. A button says Touch it to turn it, and the buttons at the bottom are Step back, Look closer, Make it dark, Next object.
- would touch: The board itself, because the text says I can touch it to turn it, and I like things that move.
- expects: The flaps flip over and the numbers change, like a clock.
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: gorse/004.png

**Action 4**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: no, partly. I expected the flaps to flip, but the view turned round and now I see the back of the board. The label says You are looking at the back
- sees: The back of the board, a black box with wires and small metal parts on top. The sign is still there, Split-flap board, Gino Valle, 1956. The word Touch it to turn it is still on the screen.
- would touch: Touch it to turn it again, because it turns the board and I want to see the front again.
- expects: The view turns back round and I see the numbers on the flaps again.
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/005.png

**Action 5**: `tap 147 790` hit [control: Look closer]
- before it, said happened: yes, partly. The view turned back round to the front, and the numbers changed from 01:34:31 to 01:34:58. It looks like a clock
- sees: The front of the board again, the numbers 01:34:58 on the flaps. There is a button Look closer at the bottom and a button Make it dark. The text is too long for me to read.
- would touch: Look closer, to see the flaps up close.
- expects: The screen zooms in on the flaps so I can see them better.
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "2", "view": "flaps", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Behind each numeral stands a sheaf of waiting leaves, hinged on pins round a drum. Two pips hold the top one up.", "scrolled": 0}
- picture after: gorse/006.png

**Action 6**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, it zoomed in. Now I see the flaps close up with the numbers 4 and 6 and metal drums with pins. The text under it is long and I stopped reading
- sees: Close-up of the flaps: a big white 4 and a big white 6 on black. Metal rollers with yellow ends are at the top. Under the picture there is a paragraph of text I do not want to read.
- would touch: Next object, to see something else in the museum, since this board only turns.
- expects: The screen shows a different object in a new picture.
- screen truth after: {"at": "/piece/flip-disc/", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/007.png

**Action 7**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, a new object came up: Flip-disc display, Hall 1, 1960. It shows 01:35 in yellow dots
- sees: A yellow dot display on a plinth, showing 01:35. Same kind of sign, Flip-disc display, Hervism Taylor. The button says Touch it to turn it, and I can also tap Next object.
- would touch: Touch it to turn it, because it is a thing that moves and I want to see the dots change.
- expects: The dots flip and the numbers on the display change, or the view turns like before.
- screen truth after: {"at": "/piece/flip-disc/", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: gorse/008.png

**Action 8**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: no. I expected the dots to flip, but the view turned round and now it says You are looking at the back
- sees: The back of the flip-disc display, a dark panel with vents. The same button Touch it to turn it is at the bottom. It looks like the first board, the view turns round.
- would touch: Touch it to turn it again, to turn the view back to the front.
- expects: The view turns back and I see the yellow dots again.
- screen truth after: {"at": "/piece/flip-disc/", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/009.png

**Action 9**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, the view turned back to the front and the numbers changed to 01:36. I expected this, the same as the first board
- sees: The yellow display again, 01:36, with the same sign, Flip-disc display, 1960. Buttons: Step back, Look closer, Make it dark, Next object. A paragraph under it that I do not read.
- would touch: Next object, because I have seen how these boards work and I want to find something new.
- expects: A different object comes up in a new picture.
- screen truth after: {"at": "/piece/water-curtain/", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/010.png

**Action 10**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, a new object came up: Water curtain display, Hall 1, 1978. A grey screen with water drops
- sees: A tall grey screen with small dots that look like a picture, with water falling in front of it. It says Water curtain display, 1978. The button Touch it to turn it is in the middle. I can also tap Step back, Look closer or Next object.
- would touch: Touch it to turn it, because it is the thing that moves and I want to see the water.
- expects: The water starts to fall and the picture appears, or the view turns round like before.
- screen truth after: {"at": "/piece/water-curtain/", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/011.png

**Action 11**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: partly. The picture of dots went away and the screen is grey and empty now. The water seems to have stopped
- sees: The same water curtain, but the grey screen is blank now with no dots. The button Touch it to turn it is still there. The view is the same as before.
- would touch: Touch it to turn it again, to see if the picture comes back.
- expects: The water starts again and the picture of dots comes back.
- screen truth after: {"at": "/piece/water-curtain/", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/012.png

**Action 12**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: partly. The screen is still mostly grey, but there are a few small blue dashes at the bottom now, so something is starting to draw. The picture did not come back fully
- sees: The grey screen with a few small dashes near the bottom, like the start of writing. The water curtain sign and the button Touch it to turn it are the same.
- would touch: Touch it to turn it once more, to see if the picture gets bigger.
- expects: More dashes and dots appear and the picture is drawn.
- screen truth after: {"at": "/piece/water-curtain/", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/013.png

**Action 13**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: partly. More small blue dashes have appeared on the grey screen, so it is slowly drawing something, but it is still mostly empty
- sees: The grey screen with more blue dashes in rows near the bottom. Not a clear picture yet. The same sign, Water curtain display, and the button Touch it to turn it.
- would touch: Touch it to turn it again, because each touch seems to add more dashes.
- expects: More dashes appear and the picture gets clearer.
- screen truth after: {"at": "/piece/water-curtain/", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/014.png

**Action 14**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, partly. The blue dots are building up on the grey screen and now I can see rows of dots that are starting to look like letters or a shape
- sees: The grey screen has blue dots in a patch in the middle, forming a shape I cannot name yet. The water curtain sign and the button Touch it to turn it are there.
- would touch: Touch it to turn it again, so the picture gets finished.
- expects: The picture gets clearer and I can see what it is.
- screen truth after: {"at": "/piece/water-curtain/", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/015.png

**Action 15**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, partly. Water drops are now falling from the top of the grey screen in small blue lines, so it works now
- sees: Water drops fall from a row of valves at the top of the screen. The screen is still grey below. The button Touch it to turn it is still there, and the sign says Water curtain display.
- would touch: Touch it to turn it again, to see the drops make a picture.
- expects: More water falls and the drops spell a picture on the screen.
- screen truth after: {"at": "/piece/water-curtain/", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/016.png

**GIVEUP** after 15 actions. the picture keeps going back to empty grey and I am bored of the same button
- said happened: no, the picture went back to empty grey again, and the drops stopped. I have tried this many times
- sees: The water curtain again with the grey screen empty. The same sign and the button Touch it to turn it. The paragraph under it is too long.
- would touch: Nothing more on this one. I would stop here and go to another thing.
- expects: I do not expect anything new to happen if I keep touching this.
- screen truth at the end: {"at": "/piece/water-curtain/", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 2: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: gorse/017.png
Screen truth: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A moving letter news sign on a small building, showing the number 37 in tiny bright bulbs. It is in Hall 2, Glass and glow, 1928. I need to get back to the front page, and at the bottom there is a button Way out.
- would touch: Way out, because I want to leave this hall and go back to the front.
- expects: The screen leaves this hall and goes back toward the front of the museum.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: gorse/018.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the front page, the same screen as at the start, with the title Museum of Alternative Displays and the Come in button
- sees: The front page of the museum again, with the title and the Come in button, and the four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing more, I am back where I started.
- expects: The task is finished and the next one comes.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 3: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: gorse/019.png
Screen truth: {"at": "/#walk-cathode-ray-tube", "day": true, "lang": "en", "title": "2 CATHODE RAY TUBE Hall 2, Glass and glow · 1897", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 195 155` hit [control: Step up to it]
- before it, said happened: first look
- sees: A round dark screen on a stand, showing the time 01:38:12 in white letters. It is a cathode ray tube, Hall 2, Glass and glow, 1897. At the top there is a button Step up to it, and at the bottom Look closer.
- would touch: Step up to it, to get close to the tube and see it properly.
- expects: The view moves in close to the round screen so it fills the picture.
- screen truth after: {"at": "/piece/cathode-ray-tube/", "day": true, "lang": "en", "title": "2 CATHODE RAY TUBE Hall 2, Glass and glow · 1897", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/020.png

**Action 2**: `tap 147 790` hit [control: Look closer]
- before it, said happened: yes, I stepped up to the tube. It is bigger now, and it shows 01:38:27. The numbers changed in a few seconds
- sees: The round green screen on a grey stand with a number 01:38:27. Red and black wires come out of the back. A button Touch it to turn it, and at the bottom Step back, Look closer, Make it dark, Next object.
- would touch: Look closer, to see inside it and the small parts.
- expects: The view zooms in on the screen or on the parts so I can see what is inside.
- screen truth after: {"at": "/piece/cathode-ray-tube/", "day": true, "lang": "en", "title": "2 CATHODE RAY TUBE Hall 2, Glass and glow · 1897", "steps_near": "2", "view": "gun", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "The gun. A heated cathode gives off electrons, and the copper coils round the neck steer the beam.", "scrolled": 0}
- picture after: gorse/021.png

**Action 3**: `tap 320 300` hit [the picture itself]
- before it, said happened: yes, Look closer showed the inside. I can see a silver gun with a glowing orange tip, and copper coils wound round the neck. The text says the gun gives off electrons
- sees: A close view of the inside of the tube: a silver gun with an orange glow at the end, and a big orange copper coil on the right. Wires and white parts are around it.
- would touch: The big orange copper coil on the right, because it looks like a spring and I want to see what it does.
- expects: The coil gets bigger or it lights up, and the picture changes to show it.
- screen truth after: {"at": "/piece/cathode-ray-tube/", "day": true, "lang": "en", "title": "2 CATHODE RAY TUBE Hall 2, Glass and glow · 1897", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: gorse/022.png

**DONE** after 3 actions. 
- said happened: partly. I expected the coil to light up, but the view turned round and now I see the back of the tube, with wires and the sign You are looking at the back. I can still see the inside from the earlier close view, which was what I wanted
- sees: The back of the cathode ray tube with red and green wires and a small display showing 98 in red numbers. Other exhibits are behind it.
- would touch: Nothing more, I have seen inside it close up.
- expects: The task is done and the next one comes.
- screen truth at the end: {"at": "/piece/cathode-ray-tube/", "day": true, "lang": "en", "title": "2 CATHODE RAY TUBE Hall 2, Glass and glow · 1897", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 4: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: gorse/023.png
Screen truth: {"at": "/#walk-swept-volume", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A glass dome with a shape inside, showing a spinning picture, Swept-volume display, Hall 6, Mid-air, 1961. Around it are small photos of people. At the bottom there is a button Way out.
- would touch: Way out, because I want to leave here and go back to the very first page.
- expects: The screen leaves this object and goes back to the museum, maybe to the front page.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: gorse/024.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the very first page, the museum front with the Come in button
- sees: The front page of the museum, with the title Museum of Alternative Displays and the Come in button, and the four buttons at the bottom.
- would touch: Nothing more, I am on the first page.
- expects: The task is finished and the next one comes.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 5: find by name
Asked: A friend told you this museum has a lenticular picture. You want to see it. Get to it.
First picture: gorse/025.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The front page of the museum again. A friend told me there is a lenticular picture, so I need to find it. At the bottom there is a button Find an object, which sounds like it will search for it.
- would touch: Find an object, the magnifier, to look for the lenticular picture.
- expects: A search box or a list opens so I can type what I want to find.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: gorse/026.png

**Action 2**: `tap 195 135` hit [control: ]
- before it, said happened: yes, Find an object opened a list with a box at the top called Type a name, and some objects below it
- sees: A list titled Find an object, with a box that says Type a name, and pictures of Split-flap board, Flip-disc display, Water curtain display, Mechanical television and more.
- would touch: The Type a name box, so I can type lenticular in it.
- expects: The box is ready for me to type in, and the keyboard comes up.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: gorse/027.png

**Action 3**: `type lenticular` hit [None]
- before it, said happened: yes, the box is now outlined in red, so I can type in it
- sees: The Find an object list. The Type a name box at the top is active with a red border and is empty. Under it are the object pictures.
- would touch: Type the word lenticular in the box, since that is what my friend said.
- expects: The word appears in the box and the list gets shorter, showing the lenticular picture.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: gorse/028.png

**Action 4**: `tap 245 255` hit [control: Lenticular display]
- before it, said happened: yes, typing lenticular made the list show one result, Lenticular display
- sees: The list now shows one item, Lenticular display, with a picture of a white board with a big blue eye on it.
- would touch: Lenticular display, the one row in the list, because that is the picture my friend told me about.
- expects: The screen opens the lenticular display so I can see it.
- screen truth after: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/029.png

**DONE** after 4 actions. 
- said happened: yes, I got to the lenticular display. It is in Hall 7, Depth, 1912. It has a big blue eye on a white board with ribbed lines
- sees: A white board on a wooden stand with a big blue eye drawn inside an oval. The sign says Lenticular display, Walter Hess, 1912. Under the picture there is a paragraph about tiny ribbed lenses.
- would touch: Nothing more, I have got to the lenticular picture I was told about.
- expects: The task is finished and the next one comes.
- screen truth at the end: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 6: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: gorse/030.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 245 790` hit [control: Language]
- before it, said happened: first look
- sees: The front page again. I see a button Language with a globe on it, at the bottom. The rest of the page is in English.
- would touch: Language, the globe button, to change the words to Spanish.
- expects: A list of languages opens and I can pick Spanish.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: gorse/031.png

**Action 2**: `tap 195 476` hit [control: Español]
- before it, said happened: yes, Language opened a list of languages. English is highlighted
- sees: A list of languages: Català, Deutsch, English, which is selected, Español, Esperanto, Français. A button Go back at the bottom.
- would touch: Español, the Spanish one, since that is what my cousin reads.
- expects: The whole museum switches to Spanish words.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: gorse/032.png

**DONE** after 2 actions. 
- said happened: yes, the whole page changed to Spanish. The title is now Museo de Pantallas Alternativas, and the buttons and Entrar are in Spanish
- sees: The museum front page in Spanish: Museo de pantallas alternativas, Entrar, and the buttons Buscar un objeto, Elegir una sala, Idioma, Sobre el museo.
- would touch: Nothing more, the whole thing is in Spanish now.
- expects: The task is finished and the next one comes.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 7: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: gorse/033.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look
- sees: A head-mounted display, a black visor on a white stand, Hall 7, Depth, 1968. At the bottom there is a button Next object with an arrow on it.
- would touch: Next object, because I have seen enough of this one and I need the one that comes after it.
- expects: The screen moves to the next object in the museum.
- screen truth after: {"at": "/#walk-cave", "day": true, "lang": "en", "title": "7 CAVE Hall 7, Depth · 1992", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: gorse/034.png

**DONE** after 1 actions. 
- said happened: yes, Next object took me to the one after it, which is the Cave, Hall 7, Depth, 1992
- sees: A small room made of screens, showing a picture of a person in a bright grid room. The sign says Cave, Caroline Cruz-Neira and Daniel. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more, I have reached the one that comes after.
- expects: The task is finished and the next one comes.
- screen truth at the end: {"at": "/#walk-cave", "day": true, "lang": "en", "title": "7 CAVE Hall 7, Depth · 1992", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: gorse/035.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: The museum front page with a long hall going back, with displays on both sides. A big button Come in is at the bottom, which takes me into the rooms.
- would touch: Come in, to walk into the rooms and see some things as I go past them.
- expects: The screen moves into the hall so I can walk past the displays.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: gorse/036.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, Come in took me into the hall. I am at the split-flap board again, showing 01:40:50
- sees: The split-flap board, the same one as before, with the numbers 01:40:50 and the sign Split-flap board, Gino Valle, 1956. The buttons are Way out, Look closer, Make it dark, Next object.
- would touch: Next object, to walk on past this board to the next thing, as on a real visit.
- expects: The screen moves on to the next object in the hall.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: gorse/037.png

**Action 3**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I walked past the split-flap board to the next one, the flip-disc display, which shows 01:40
- sees: The yellow flip-disc display, showing 01:40, with a small photo of a man on the side and a sign saying 1 Mech... on the wall. Buttons Way out, Look closer, Make it dark, Next object.
- would touch: Next object again, to walk past this one too and see the next thing.
- expects: The screen moves on to another object in Hall 1.
- screen truth after: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: gorse/038.png

**DONE** after 3 actions. 
- said happened: yes, I walked past the flip-disc display and now I am at the water curtain display. That is three things I have gone past
- sees: The water curtain display, the grey screen with no picture on it, and the sign Water curtain display, 1978. Buttons Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have walked past at least two things, as on a real visit.
- expects: The task is finished and the next one comes.
- screen truth at the end: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: gorse/039.png
Screen truth: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 195 155` hit [control: Step up to it]
- before it, said happened: first look
- sees: A magic lantern, a black lamp on a small wooden table, with a picture on glass on a stand behind it. Hall 4, Light valves, by 1659. The button at the top says Step up to it.
- would touch: Step up to it, to get closer to the lantern, then I can turn it round to see the back.
- expects: The view moves close to the lantern so I can see it bigger, and then I can turn it.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: gorse/040.png

**Action 2**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, I got close. The lantern is bigger now on a small table, and the button says Touch it to turn it
- sees: The magic lantern up close, a black lamp on a wooden table, with a glass picture on a stand behind it. Button: Touch it to turn it. Buttons at the bottom: Step back, Look closer, Make it dark, Next object.
- would touch: Touch it to turn it, to turn the lantern round and see the back.
- expects: The view turns round so I can see the back of the lantern.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: gorse/041.png

**DONE** after 2 actions. 
- said happened: yes, the view turned round. It now says You are looking at the back, and I can see the back of the lantern and the white glass screen on its stand
- sees: The back of the magic lantern: the white screen on its wooden stand in the front, and the lamp and table are behind it. Other exhibits are in the room, including a board showing 38:55.
- would touch: Nothing more, I have seen what it looks like from behind.
- expects: The task is finished and the next one comes.
- screen truth at the end: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: gorse/042.png
Screen truth: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 240 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A vector display, a green screen with a line drawn on it like a clock hand, Hall 2, Glass and glow, 1951. At the bottom is a button Make it dark.
- would touch: Make it dark, because I want to see how this looks at night with no daylight.
- expects: The room goes dark and the green screen looks brighter.
- screen truth after: {"at": "/#walk-vector-display", "day": false, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: gorse/043.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark. The green clock on the screen now stands out much brighter than the rest
- sees: The vector display in a dark room. The green clock face glows bright, and the rest of the room and the sign are dim. The button now says Make it light.
- would touch: Nothing more, I can see how it looks at night, with the screen glowing.
- expects: The task is finished and the next one comes.
- screen truth at the end: {"at": "/#walk-vector-display", "day": false, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
