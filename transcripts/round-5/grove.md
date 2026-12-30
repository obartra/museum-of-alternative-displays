# Visitor grove (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: grove/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: A museum called Museum of Alternative Displays, a museum of ways to show a picture, with a 3D hall view and a big Come in button
- would touch: Come in button, to enter the museum
- expects: I go inside the museum and see the displays
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: grove/002.png

**DONE** after 1 actions. 
- said happened: yes, the Come in button took me into the museum hall, showing object 1, a split-flap board from Hall 1, Mechanics, 1956
- sees: I am inside the museum. A big card says Split-flap board, with a number display and a Step up to it button, and a bottom bar with Way out, Look closer, Make it dark and Next object
- would touch: done, I think I understood what this place is
- expects: the task is complete and the next task comes
- screen truth at the end: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 2: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: grove/003.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 337 785` hit [control: Next object]
- before it, said happened: first look
- sees: I am at object 7, a head-mounted display from 1968, not the one after the split-flap board. There is a Next object button at the bottom right
- would touch: Next object, the bottom right button, to move on to the next one
- expects: the next object appears on screen
- screen truth after: {"at": "/#walk-cave", "day": true, "lang": "en", "title": "7 CAVE Hall 7, Depth · 1992", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: grove/004.png

**Action 2**: `tap 337 785` hit [control: Next object]
- before it, said happened: no, I am now at a cave from 1992 in hall 7, not the object after the split-flap board. I am annoyed, I keep landing in hall 7
- sees: A cave room made of screens, Hall 7, 1992, with a Next object button
- would touch: Next object again, hoping it leads to the one after the first one
- expects: a different object appears
- screen truth after: {"at": "/#walk-retinal-display", "day": true, "lang": "en", "title": "7 VIRTUAL RETINAL DISPLAY Hall 7, Depth · 1986", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: grove/005.png

**GIVEUP** after 2 actions. could not find the object after the split-flap board, Next object kept leading to hall 7 items
- said happened: no, I am now at a virtual retinal display from 1986 in hall 7. Next object keeps taking me deeper into hall 7 and not to the object after the split-flap board. I have pressed it several times and I am annoyed
- sees: An eye-shaped device with a light beam, hall 7, 1986, and a Next object button
- would touch: Way out or give up, I cannot find the one after the first object
- expects: nothing useful, I am stuck in this hall
- screen truth at the end: {"at": "/#walk-retinal-display", "day": true, "lang": "en", "title": "7 VIRTUAL RETINAL DISPLAY Hall 7, Depth · 1986", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 3: find by name
Asked: A friend told you this museum has a lenticular picture. You want to see it. Get to it.
First picture: grove/006.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum entrance again, with a Come in button and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum
- would touch: Find an object, the magnifier, because I want to find the lenticular picture
- expects: a search screen opens where I can type or pick an object
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: grove/007.png

**Action 2**: `tap 195 135` hit [control: ]
- before it, said happened: yes, Find an object opened a list with a Type a name box and pictures of objects
- sees: A search page called Find an object, a Type a name box at the top, and a list of objects with pictures: Split-flap board, Flip-disc display, Water curtain display, Mechanical television
- would touch: the Type a name box, so I can type lenticular
- expects: the list narrows down to the lenticular picture
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: grove/008.png

**Action 3**: `type lenticular` hit [None]
- before it, said happened: yes, the name box is now selected with an orange outline, a keyboard should be ready
- sees: The Type a name box is highlighted and empty, the list is still all the objects
- would touch: type lenticular in the name box
- expects: the list shrinks to show the lenticular picture
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: grove/009.png

**Action 4**: `tap 260 255` hit [control: Lenticular display]
- before it, said happened: yes, typing lenticular shrank the list to one result, Lenticular display
- sees: A single result called Lenticular display, with a picture of an eye on a board
- would touch: the Lenticular display result
- expects: the page opens the lenticular display
- screen truth after: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: grove/010.png

**DONE** after 4 actions. 
- said happened: yes, tapping the result opened the Lenticular display, Hall 7, 1912, with an eye picture and a Touch it to turn it prompt
- sees: I am at the Lenticular display, an eye picture on a board with a Touch it to turn it prompt
- would touch: done, I found the lenticular picture
- expects: the task is complete and the next task comes
- screen truth at the end: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 4: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: grove/011.png
Screen truth: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: A Kinetic mirror from 1999 in Hall 1, a wooden octagon with motors, and the bottom bar has Way out, Look closer, Make it dark, Next object
- would touch: Look closer, the magnifier, to see a small part of it up close
- expects: the view zooms in close to the object
- screen truth after: {"at": "/piece/kinetic-mirror/", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "2", "view": "tiles", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Each tile tips on its own servo. Tipped one way it catches the light, the other way it falls into shadow.", "scrolled": 0}
- picture after: grove/012.png

**DONE** after 1 actions. 
- said happened: yes, Look closer zoomed right in on the wooden tiles of the kinetic mirror, and the text says each tile tips on its own servo
- sees: A close-up of the mirror's wooden tiles with a caption about each tile tipping on its own servo, and a Touch it to turn it prompt
- would touch: done, I can see one small part up close
- expects: the task is complete and the next task comes
- screen truth at the end: {"at": "/piece/kinetic-mirror/", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "2", "view": "tiles", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Each tile tips on its own servo. Tipped one way it catches the light, the other way it falls into shadow.", "scrolled": 0}

## Task 5: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: grove/013.png
Screen truth: {"at": "/#walk-stereoscope", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A stereoscope from 1838 in Hall 7 with a Way out button at the bottom left
- would touch: Way out, the door icon, to go back toward the front
- expects: I leave the hall and get back to the front page
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: grove/014.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the front page of the museum, the one I first saw
- sees: The museum front page again, with the Come in button and the four buttons at the bottom
- would touch: done, I am back on the front page
- expects: the task is complete and the next task comes
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 6: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: grove/015.png
Screen truth: {"at": "/#walk-swept-volume", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `drag 120 330 280 330` hit [the picture itself]
- before it, said happened: first look
- sees: A swept-volume display from 1961, a glass dome on a black base, with a caption about a screen spinning through space. I see Way out, Look closer, Make it dark, Next object at the bottom and no button for behind
- would touch: drag the dome sideways to turn it round and see the back
- expects: the object turns so I see the back of it
- screen truth after: {"at": "/piece/swept-volume/", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: grove/016.png

**DONE** after 1 actions. 
- said happened: yes, dragging turned the dome round, and the caption now says You are looking at the back
- sees: The back of the swept-volume display, with the glass dome and a caption saying You are looking at the back
- would touch: done, I have seen what it looks like from behind
- expects: the task is complete and the next task comes
- screen truth at the end: {"at": "/piece/swept-volume/", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 7: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: grove/017.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 245 790` hit [control: Language]
- before it, said happened: first look
- sees: The museum front page in English, with four buttons at the bottom: Find an object, Choose a hall, Language, About this museum
- would touch: Language, the globe button, to change the page to Spanish
- expects: a list of languages opens where I can pick Spanish
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: grove/018.png

**Action 2**: `tap 195 476` hit [control: Español]
- before it, said happened: yes, Language opened a list of languages, with English selected
- sees: A Language list with Català, Deutsch, English selected, Español, Esperanto and Français
- would touch: Español, the Spanish option
- expects: the page changes to Spanish
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: grove/019.png

**DONE** after 2 actions. 
- said happened: yes, the page is now in Spanish, the title, the description and the buttons all changed
- sees: The museum front page in Spanish, Museo de pantallas alternativas, with the Entrar button and the buttons Buscar un objeto, Elegir una sala, Idioma, Sobre el museo
- would touch: done, the whole front page is in Spanish
- expects: the task is complete and the next task comes
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

(test fault, not the site: Page.wait_for_timeout: Page crashed)

## Task 8: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: grove/020.png
Screen truth: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 290 790` hit [no control (nav: Way out
Look closer
Make it dark
Next ob)]
- before it, said happened: first look
- sees: A camera obscura from about 300 BCE in Hall 4, a wooden box with a picture of a town on it, and the bottom bar has a Make it dark button
- would touch: Make it dark, the moon icon, to see how it looks at night
- expects: the room gets dark so I see how it looks at night
- screen truth after: {"at": "/#walk-shadow-play", "day": true, "lang": "en", "title": "4 SHADOW PLAY Hall 4, Light valves · 1000", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: grove/021.png

**Action 2**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: no, the screen did not go dark. I am now at Shadow Play in Hall 4, so my tap probably hit Next object and not Make it dark
- sees: Shadow play, a lamp shining on a cloth screen with shadow figures, and the bottom bar with Make it dark in the middle
- would touch: Make it dark, the moon icon, which I should have hit before
- expects: the room gets dark so I see how it looks at night
- screen truth after: {"at": "/#walk-shadow-play", "day": false, "lang": "en", "title": "4 SHADOW PLAY Hall 4, Light valves · 1000", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: grove/022.png

**DONE** after 2 actions. 
- said happened: yes, the room is now dark, the picture is dim and the button now says Make it light
- sees: The Shadow play screen in the dark, with the lit cloth screen glowing and the bottom bar showing Make it light
- would touch: done, I can see how it looks at night
- expects: the task is complete and the next task comes
- screen truth at the end: {"at": "/#walk-shadow-play", "day": false, "lang": "en", "title": "4 SHADOW PLAY Hall 4, Light valves · 1000", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: grove/023.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: The museum front page in English with a Come in button and a hall view ahead
- would touch: Come in, to get inside and walk through the rooms
- expects: I go inside and see the first room with objects
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: grove/024.png

**Action 2**: `tap 337 785` hit [control: Next object]
- before it, said happened: yes, Come in took me into Hall 1 at the Split-flap board, I am looking at the first thing now
- sees: The split-flap board from 1956 in Hall 1, with the bottom bar showing Next object
- would touch: Next object, to walk past this one to the next thing
- expects: the next object appears on screen
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: grove/025.png

**Action 3**: `tap 337 785` hit [control: Next object]
- before it, said happened: yes, Next object moved me past the split-flap board to the flip-disc display in Hall 1
- sees: The flip-disc display from 1960 showing 01:39 in yellow dots, with the Next object button at the bottom right
- would touch: Next object again, to go past this one too
- expects: a third object appears, so I have walked past two things
- screen truth after: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: grove/026.png

**DONE** after 3 actions. 
- said happened: yes, Next object took me past the flip-disc display, so I have walked past two things and now I am at the Water curtain display
- sees: The water curtain display from 1978 in Hall 1, a frame with falling water drops and a Next object button
- would touch: done, I have walked past at least two things
- expects: the task is complete and the next task comes
- screen truth at the end: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 10: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: grove/027.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A Nixie tube from 1955 in Hall 2, with a Way out button at the bottom left
- would touch: Way out, to leave the hall and go back to the first page
- expects: I leave the hall and get back to the front page
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: grove/028.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the first page of the museum
- sees: The museum front page in English with a Come in button and the four buttons at the bottom
- would touch: done, I am back on the very first page
- expects: the task is complete and THE END comes
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
