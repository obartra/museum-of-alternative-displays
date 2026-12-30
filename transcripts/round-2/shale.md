# Visitor shale (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: shale/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 673` hit [control: Come in]
- before it, said happened: first look
- sees: A museum called Museum of Alternative Displays. It says it shows many ways to show a picture, from flipping boards to holograms. There is a picture of a hall with display stands, a red sign that says 2 and a blue sign further down. A button says Come in.
- would touch: The Come in button at the bottom middle, because the words are big and clear and it looks like the way in.
- expects: The camera moves forward into the museum hall, and I can look around the displays.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: shale/002.png

**DONE** after 1 actions. 
- said happened: yes, the Come in button took me into the hall, and I now see the first exhibit, a split-flap board
- sees: This is a museum. Its name is Museum of Alternative Displays, and it shows many ways to show a picture. I am now inside a hall at object 1, a split-flap board from 1956. The buttons at the bottom say Way out, Look closer, Make it dark and Next object.
- would touch: Nothing more is needed for this task, since I have seen what this place is and what I can do here.
- expects: The task is finished and the next task starts.
- screen truth at the end: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 2: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: shale/003.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 148 805` hit [control: Look closer]
- before it, said happened: first look
- sees: A head-mounted display, number 7, from 1968. It is a black viewer on a white stand with a round lens on the side. The words say the wearer has a small screen and a lens in front of each eye. At the bottom are four buttons, Way out, Look closer, Make it dark and Next object.
- would touch: Look closer, because I want to see one small part of this really well, as if my nose were against it.
- expects: The picture zooms in on the head-mounted display so I can see it up close.
- screen truth after: {"at": "/piece/head-mounted/", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "2", "view": "kit", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "A lens and the small screen it looks at. The picture on the panel is drawn bulging, so that the lens shows it straight.", "scrolled": 0}
- picture after: shale/004.png

**DONE** after 1 actions. 
- said happened: yes, Look closer zoomed in on the lens and the small screen, and I can see them up close
- sees: A close picture of a round lens in a black frame, next to a dark panel with a blue grid picture on it. The words say the picture on the panel is drawn bulging so that the lens shows it straight. There is a button that says Touch it for another look.
- would touch: Nothing more, since I have looked at the small part closely, which is what the task asked for.
- expects: The task is finished and the next task starts.
- screen truth at the end: {"at": "/piece/head-mounted/", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "2", "view": "kit", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "A lens and the small screen it looks at. The picture on the panel is drawn bulging, so that the lens shows it straight.", "scrolled": 0}

## Task 3: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: shale/005.png
Screen truth: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `drag 150 330 240 330` hit [the picture itself]
- before it, said happened: first look
- sees: A magic lantern from 1659, number 4. It is a lamp with a painted glass picture and a lens, and it throws a large picture on a wall. I see the front of it, a lamp on a little table in front of a picture on glass. I cannot see a button that turns it round. The buttons are Way out, Look closer, Make it dark and Next object.
- would touch: The lantern itself, because I think I might be able to turn it round by sliding my finger across it, like turning a thing in my hand.
- expects: The lantern turns a little so I can see the back of it, though I am not sure it will.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: shale/006.png

**Action 2**: `tap 270 290` hit [the picture itself]
- before it, said happened: yes, partly: the drag moved the view round and now I see the lantern from the side, with a bit of its back. The words on the picture say Touch it to turn it
- sees: The magic lantern from another side. It is a black box with a lamp on top, on a small wooden table, with a dark stage under it. I can see some of its back now but not all of it. The hint says Touch it to turn it.
- would touch: The lantern itself, because the picture tells me to touch it to turn it, and I want to see the back.
- expects: The lantern turns further round, and I can see the back of it.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: shale/007.png

**DONE** after 2 actions. 
- said happened: yes, the lantern turned, and the words under the picture say You are looking at the back. That is what I wanted to find out
- sees: The back of the magic lantern. The words say You are looking at the back. The lamp is on a small table on a dark stage, and a plaque on the stage says Magic Lantern.
- would touch: Nothing more, since I have found out what the back looks like, which is what the task asked for.
- expects: The task is finished and the next task starts.
- screen truth at the end: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 4: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: shale/008.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 673` hit [control: Come in]
- before it, said happened: first look
- sees: The front page of the museum again, with the words Museum of Alternative Displays and a picture of a long hall with display stands. The button Come in is at the bottom middle, and there are buttons for Find an object, Choose a hall, Language and About this museum.
- would touch: Come in, because that is how you get into the rooms and walk past things, as on a real visit.
- expects: The camera moves forward into the hall, and I can walk past the displays.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: shale/009.png

**Action 2**: `tap 246 805` hit [control: Make it dark]
- before it, said happened: yes, Come in took me into the hall, and I am now at the first object, a split-flap board. That is one thing I have gone to
- sees: The split-flap board from 1956, object 1, in Hall 1. It is a row of black flaps with white numbers, showing 220827. The buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Next object, because I want to walk past this one to the next thing, as on a real visit.
- expects: The view moves on to the next object in the hall, and I can see another display.
- screen truth after: {"at": "/#walk-split-flap", "day": false, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: shale/010.png

**Action 3**: `tap 340 805` hit [control: Next object]
- before it, said happened: no, it did not go to the next object. The screen went dark and the button now says Make it light, so my tap hit Make it dark by mistake, since it sits next to Next object
- sees: The same split-flap board, now in a dark view. The words say Make it light, and the board is hard to see. The buttons are Way out, Look closer, Make it light and Next object, and Next object is the one on the far right.
- would touch: Next object on the far right, which is the button I meant to press. I will leave the dark view as it is.
- expects: The view moves on to the next object in the hall.
- screen truth after: {"at": "/#walk-flip-disc", "day": false, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: shale/011.png

**DONE** after 3 actions. 
- said happened: yes, Next object moved me on, and I have now gone past two things, the split-flap board and the flip-disc display. The screen is still dark because I turned it dark by mistake earlier
- sees: A flip-disc display from 1960, object 1 in Hall 1, showing the numbers 22:08 in small yellow dots. The screen is dark, and the words say a pulse of magnetism flips each small disc. The buttons are Way out, Look closer, Make it light and Next object.
- would touch: Nothing more, since I have walked past at least two things in the rooms, which is what the task asked for.
- expects: The task is finished and the next task starts.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": false, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 5: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: shale/012.png
Screen truth: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 47 805` hit [control: Way out]
- before it, said happened: first look
- sees: A vector display from 1951, object 2 in Hall 2. It is an old green television screen with a round tube, showing a clock face in green lines. The words say the picture tube works like a pen. The buttons at the bottom are Way out, Look closer, Make it dark and Next object.
- would touch: Way out, because I have been looking around a while and want to get back to the very first page, and it looks like the way out.
- expects: The view leaves the hall and takes me back towards the start of the museum.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: shale/013.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the very first page, the front of the museum with the Come in button and the words Museum of Alternative Displays
- sees: The first page of the museum, with its name and the line about many ways to show a picture. It has a picture of the hall with a Come in button, and buttons for Find an object, Choose a hall, Language and About this museum.
- would touch: Nothing more, since I am back on the very first page, which is what the task asked for.
- expects: The task is finished and the next task starts.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 6: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: shale/014.png
Screen truth: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 47 805` hit [control: Way out]
- before it, said happened: first look
- sees: A refreshable braille display from Hall 1, number 1. It is a grey box on a stand with a small green board on the back, and the words say the display is read by touch, with rows of pins that rise and fall to spell a line of braille. The buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Way out, because the front page is where I came in at the start, and the Way out button took me back to the front page last time.
- expects: The view leaves this object and takes me back to the very first page of the museum.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: shale/015.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the very first page, the front of the museum, the same as I found at the start
- sees: The first page of the museum again, with its name and the line about many ways to show a picture, the hall picture with a Come in button, and buttons for Find an object, Choose a hall, Language and About this museum.
- would touch: Nothing more, since I am back on the front page where I came in, which is what the task asked for.
- expects: The task is finished and the next task starts.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 7: find by name
Asked: A friend told you this museum has a neon sign. You want to see it. Get to it.
First picture: shale/016.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 95 741` hit [control: Find an object]
- before it, said happened: first look
- sees: The first page of the museum, with its name and the line about many ways to show a picture. The hall picture has a Come in button. I see buttons for Find an object, Choose a hall, Language and About this museum. I do not see a neon sign on this picture.
- would touch: Find an object, because my friend said there is a neon sign, and I think this button will help me find it by name.
- expects: A search box opens where I can type the word neon, or a list of objects appears.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: shale/017.png

**Action 2**: `type neon` hit [None]
- before it, said happened: yes, Find an object opened a search screen with a box that says Type a name, and a list of objects
- sees: A search screen called Find an object. There is a box that says Type a name, and under it a list of displays with small pictures, Split-flap board, Flip-disc display and Water curtain display, and a Go back button at the bottom. I do not see a neon sign in the list yet.
- would touch: The Type a name box, so I can type the word neon and find the neon sign my friend told me about.
- expects: The word neon appears in the box, and the list shows only the neon sign.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: shale/018.png

**Action 3**: `tap 195 175` hit [control: ]
- before it, said happened: no, the word did not appear. The box is still empty, and the list has not changed. I think I typed without first tapping inside the box
- sees: The same Find an object screen. The Type a name box is still empty, and the list still shows Split-flap board, Flip-disc display and Water curtain display. The top heading has a thin orange outline, so something may have been selected at the top, not the box.
- would touch: The empty Type a name box in the middle of the screen, because I need to tap inside it before I can write in it.
- expects: A cursor appears in the box, ready for me to type the word neon.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: shale/019.png

**Action 4**: `type neon` hit [None]
- before it, said happened: yes, the Type a name box now has an orange outline, so it is selected and ready
- sees: The Find an object screen. The Type a name box has an orange outline around it, which means it is ready to write in. The list below still shows Split-flap board, Flip-disc display and Water curtain display.
- would touch: The Type a name box, which is selected now, so I can type the word neon into it.
- expects: The word neon shows in the box, and the list changes to show only the neon sign.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: shale/020.png

**Action 5**: `tap 195 322` hit [control: Neon sign]
- before it, said happened: yes, the word neon is in the box, and the list now shows one result, Neon sign
- sees: The Find an object screen with neon typed in the box. There is one picture below, of a neon sign that shows red numbers on a blue panel, with the words Neon sign next to it.
- would touch: The Neon sign picture, because that is the neon sign my friend told me about, and tapping it should take me to it.
- expects: The view goes to the neon sign so I can see it.
- screen truth after: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: shale/021.png

**DONE** after 5 actions. 
- said happened: yes, tapping Neon sign took me straight to it, and I can see the sign in front of me, showing red numbers in a blue frame
- sees: The neon sign, object 2 in Hall 2, Glass and glow. It shows red glowing numbers, 22:10, in a dark frame with a blue edge, and the words say a glass tube bent into letters holds a little neon that glows red-orange. The plaque says Neon sign.
- would touch: Nothing more, since I have got to the neon sign, which is what the task asked for.
- expects: The task is finished and the next task starts.
- screen truth at the end: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 8: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: shale/022.png
Screen truth: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 244 805` hit [control: Make it dark]
- before it, said happened: first look
- sees: A camera obscura from about 300 BCE, object 4 in Hall 4. It is a wooden box with a picture of a town shown upside down on a white screen. The words say a small hole in the wall of a dark room lets in light from outside, and the view appears on the wall. The buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Make it dark, because I want to see how this thing looks at night, when there is no daylight coming in.
- expects: The room goes dark, and I can see how the picture looks with no daylight.
- screen truth after: {"at": "/#walk-camera-obscura", "day": false, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: shale/023.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark, and I can see the camera obscura at night, with a faint picture of lights on its screen
- sees: The camera obscura in the dark, from Hall 4. The screen shows a faint picture of town lights on a dark background, and the room around it is night-time blue. The button now says Make it light.
- would touch: Nothing more, since I have seen how this looks at night with no daylight, which is what the task asked for.
- expects: The task is finished and the next task starts.
- screen truth at the end: {"at": "/#walk-camera-obscura", "day": false, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: shale/024.png
Screen truth: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 340 805` hit [control: Next object]
- before it, said happened: first look
- sees: A moving-letter news sign from 1928, object 2 in Hall 2. It is a cream building with a band of light bulbs showing the number 10 in white letters. The words say headlines seem to slide round a building on a band of light bulbs. The buttons are Way out, Look closer, Make it dark and Next object. I do not see the camera obscura I was just looking at, so I am not sure where I am in the hall.
- would touch: Next object, because the task says to go to the one that comes after the one I have seen enough of, and this button goes on to the next object in the hall.
- expects: The view moves on to the next object in the hall, after this moving-letter news sign.
- screen truth after: {"at": "/#walk-eggcrate", "day": true, "lang": "en", "title": "2 EGGCRATE DISPLAY Hall 2, Glass and glow · about 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: shale/025.png

**DONE** after 1 actions. 
- said happened: yes, Next object took me on to the next object in Hall 2, an eggcrate display
- sees: An eggcrate display from about 1968, object 2 in Hall 2, Glass and glow. It is a grid of small light bulbs in square cells, showing the numbers 1 2 and 1 1 in white dots. The words say ordinary light bulbs sit in a grid, each in its own cell. The buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Nothing more, since I have gone on to the one after the moving-letter news sign, which is what the task asked for, although I am not fully sure it is the one after the camera obscura.
- expects: The task is finished and the next task starts.
- screen truth at the end: {"at": "/#walk-eggcrate", "day": true, "lang": "en", "title": "2 EGGCRATE DISPLAY Hall 2, Glass and glow · about 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 10: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: shale/026.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 95 805` hit [control: Language]
- before it, said happened: first look
- sees: The first page of the museum, with its name and the line about many ways to show a picture. The buttons at the bottom are Find an object, Choose a hall, Language and About this museum. I can read the words, but I see no Spanish on the page yet.
- would touch: Language, because it should let me choose Spanish for the whole museum, so my cousin can read it.
- expects: A list of languages opens, and I can pick Spanish.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: shale/027.png

**Action 2**: `tap 195 660` hit [control: Español]
- before it, said happened: yes, Language opened a list of languages, and I can read Español in it
- sees: A Language list. It has Català, Deutsch, English, which is selected in black, and Español, with more languages below that I cannot see. There is a Go back button at the bottom.
- would touch: Español, because that is the Spanish my cousin reads, and tapping it should put the whole museum into Spanish.
- expects: The museum changes into Spanish, with the words on the page in Spanish.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: shale/028.png

**DONE** after 2 actions. 
- said happened: yes, Español was chosen, and the whole museum page now shows in Spanish, with the title Museo de pantallas alternativas and the buttons in Spanish
- sees: The first page of the museum, now fully in Spanish. The title says Museo de pantallas alternativas, with a Spanish line about many ways to show a picture, a Entrar button, and buttons for Buscar un objeto, Elegir una sala, Idioma and Sobre el museo.
- would touch: Nothing more, since the whole thing is now in Spanish for my cousin, which is what the task asked for.
- expects: The task is finished, and the phone tool says THE END.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
