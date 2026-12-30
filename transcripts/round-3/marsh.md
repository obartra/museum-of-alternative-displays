# Visitor marsh (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: marsh/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows many ways to show a picture, from flipping boards to holograms. There is a long hall with exhibits on both sides and a big Come in button at the bottom.
- would touch: Come in, the big button, because it is the one that looks like it starts something
- expects: The view moves inside the museum or into the first hall
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: marsh/002.png

**Action 2**: `tap 340 790` hit [control: Next object]
- before it, said happened: yes, the tap on Come in moved me inside: the view is now a hall with an exhibit, a Split-flap board labelled 1, Hall 1 Mechanics 1956
- sees: A display board with black flaps showing numbers, in a room with windows, with a label Split-flap board and a Step up to it button at the top. At the bottom there is a text that I cannot finish reading, and buttons Way out, Look closer, Make it dark, Next object.
- would touch: Next object, to move on to the next thing in the museum
- expects: The next exhibit appears
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: marsh/003.png

**DONE** after 2 actions. 
- said happened: yes, the Next object tap took me to a second exhibit, a Flip-disc display in Hall 1, showing 23:13. I now know enough: it is a museum of ways to show a picture or information, with a hall of exhibits and labels
- sees: A flip-disc display with yellow dots showing 23:13 on a black board, with a label and a small photo of a man. Buttons Way out, Look closer, Make it dark, Next object.
- would touch: done, because I have seen what the place is and what I can do here: walk through halls and tap on exhibits to read about them
- expects: The phone gives me the next task
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 2: find by name
Asked: A friend told you this museum has the camera obscura. You want to see it. Get to it.
First picture: marsh/004.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum entrance again, with a Come in button and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: Find an object, the magnifier, because I am looking for one specific thing, the camera obscura
- expects: A search box or a list opens where I can look for camera obscura
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: marsh/005.png

**Action 2**: `tap 195 135` hit [control: ]
- before it, said happened: yes, the Find an object button opened a list with a box that says Type a name, and some object names underneath
- sees: A Find an object screen with a Type a name box at the top and a list of exhibits with small pictures: Split-flap board, Flip-disc display, Water curtain display, Mechanical television. A Go back button at the bottom.
- would touch: the Type a name box, so I can type camera obscura and find it fast
- expects: The text box gets a cursor and I can type into it
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: marsh/006.png

**Action 3**: `type camera obscura` hit [None]
- before it, said happened: yes, the box is now highlighted in red-orange, so it is ready for typing
- sees: The Type a name box is active with a red outline. The list is still below it with Split-flap board, Flip-disc display, Water curtain display, Mechanical television.
- would touch: the box, I type camera obscura into it
- expects: Letters appear in the box and the list gets shorter to show the matching exhibit
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: marsh/007.png

**Action 4**: `tap 240 255` hit [control: Camera obscura]
- before it, said happened: yes, the typed words appeared and the list now shows one result, Camera obscura
- sees: The box says camera obscura and there is one result below it, a Camera obscura exhibit with a picture of a box with a view on its top.
- would touch: the Camera obscura result
- expects: The museum takes me to the camera obscura exhibit
- screen truth after: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: marsh/008.png

**DONE** after 4 actions. 
- said happened: yes, the Camera obscura result took me to it: Hall 4, Light valves, about 300 BCE, with a box and a picture of the town on its inside wall
- sees: A camera obscura exhibit, a wooden box with a black interior and a picture of a town on a screen, with a yellow label Camera obscura. A Touch it to turn it button is above the label.
- would touch: done, because I am standing at the camera obscura, which is what my friend said to find
- expects: The phone gives me the next task
- screen truth at the end: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 3: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: marsh/009.png
Screen truth: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A vector display, a green round screen with a clock-like line drawing, in Hall 2, Glass and glow, 1951. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Make it dark, the moon-shaped button, because the task asks how it looks at night
- expects: The room gets dark so I can see how the exhibit looks at night
- screen truth after: {"at": "/#walk-vector-display", "day": false, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: marsh/010.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark and the vector display glows green in the dark. The button now says Make it light
- sees: The same vector display on a dark blue screen with its green clock-like lines glowing. The button at the bottom now says Make it light.
- would touch: done, because I have seen how it looks at night: the green lines glow on a dark room
- expects: The phone gives me the next task
- screen truth at the end: {"at": "/#walk-vector-display", "day": false, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 4: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: marsh/011.png
Screen truth: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: Pepper's Ghost exhibit in Hall 6, Mid-air, 1862, showing a ghost-like figure on a stage with red curtains. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the exit-arrow button, because I want to leave this exhibit and go back toward the start
- expects: I leave this exhibit and get to a view nearer the entrance or the start
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: marsh/012.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the first page: the Museum of Alternative Displays with the Come in button
- sees: The first page of the museum again, with its title, the hall view, a Come in button and four buttons at the bottom.
- would touch: done, because this is the very first page, with the title at the top
- expects: The phone gives me the next task
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 5: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: marsh/013.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A Nixie tube exhibit in Hall 2, Glass and glow, 1955, a row of glowing numeral tubes. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the exit button, the same as last time, to leave the hall and get back to the front
- expects: I leave this exhibit and the view gets nearer the entrance
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: marsh/014.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the front page with the title and the Come in button
- sees: The front page of the Museum of Alternative Displays again, the same as the very first picture I saw.
- would touch: done, because this is the front page where I came in
- expects: The phone gives me the next task
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 6: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: marsh/015.png
Screen truth: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: A refreshable braille display in Hall 1, Mechanics, shown with rows of pins on a grey board and a green box next to it. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Look closer, the magnifier button, because the task wants me to see a small part up close
- expects: The view zooms in on the braille display so I can see the pins
- screen truth after: {"at": "/piece/braille-display/", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "2", "view": "cell", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The last cell, taken out and enlarged. A strip of piezo crystal bends under each dot and lifts its pin.", "scrolled": 0}
- picture after: marsh/016.png

**DONE** after 1 actions. 
- said happened: yes, Look closer zoomed in on the braille display, and now I can see a piece with pins and a strip that bends under each dot
- sees: A close-up of the refreshable braille display, a green circuit board on the left and rows of white pins with dots on a black top. The text says the last cell, taken out and enlarged, shows a strip of piezo crystal bending under each dot.
- would touch: done, because I have seen one small part up close and what is inside it
- expects: The phone gives me the next task
- screen truth at the end: {"at": "/piece/braille-display/", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "2", "view": "cell", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The last cell, taken out and enlarged. A strip of piezo crystal bends under each dot and lifts its pin.", "scrolled": 0}

## Task 7: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: marsh/017.png
Screen truth: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 340 790` hit [control: Next object]
- before it, said happened: first look
- sees: A flip-disc display in Hall 1, Mechanics, showing 23:16 in yellow dots. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the arrow button, because I have seen enough of this one and the task says go to the one after it
- expects: The next exhibit in Hall 1 comes up
- screen truth after: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: marsh/018.png

**DONE** after 1 actions. 
- said happened: yes, Next object moved me on from the flip-disc display to the next one in Hall 1, the Water curtain display, patent applied for in 1978
- sees: A water curtain display in Hall 1, Mechanics, a metal frame with a row of valves over a grey tray, with a label Water curtain display.
- would touch: done, because I went past the flip-disc display to the one that comes after it, the Water curtain display
- expects: The phone gives me the next task
- screen truth at the end: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: marsh/019.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 246 790` hit [control: Language]
- before it, said happened: first look
- sees: The front page of the museum in English, with the bottom buttons Find an object, Choose a hall, Language and About this museum.
- would touch: Language, the globe button, because the task is to put the whole thing into Spanish
- expects: A list of languages opens where I can choose Spanish
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: marsh/020.png

**Action 2**: `tap 195 476` hit [control: Español]
- before it, said happened: yes, Language opened a list of languages, English is highlighted, and Español is in the list
- sees: A Language list: Català, Deutsch, English (highlighted), Español, Esperanto, Français. A Go back button at the bottom.
- would touch: Español, the Spanish option
- expects: The whole museum changes to Spanish
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: marsh/021.png

**DONE** after 2 actions. 
- said happened: yes, choosing Español changed the whole front page into Spanish: Museo de pantallas alternativas, with Entrar, Buscar un objeto, Elegir una sala, Idioma and Sobre el museo
- sees: The museum's front page now fully in Spanish, the title Museo de pantallas alternativas, a Entrar button and the bottom buttons in Spanish.
- would touch: done, because the whole page is now in Spanish
- expects: The phone gives me the next task
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 9: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: marsh/022.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: The front page of the museum in English, with a Come in button over the hall view and the bottom buttons.
- would touch: Come in, the big button, to walk into the rooms
- expects: I go inside the museum and can walk past the exhibits
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: marsh/023.png

**Action 2**: `tap 340 790` hit [control: Next object]
- before it, said happened: yes, Come in took me inside to Hall 1, and I am now at the Split-flap board
- sees: A split-flap board in Hall 1, Mechanics, 1956, showing 231720 in black flaps. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, to walk on past this board to the next thing
- expects: The next exhibit appears, the flip-disc display
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: marsh/024.png

**DONE** after 2 actions. 
- said happened: yes, Next object moved me past the Split-flap board to the Flip-disc display, so I have now gone past two things, the front room and the Split-flap board
- sees: A flip-disc display in Hall 1, Mechanics, showing 23:17. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: done, because I walked into the museum and went past at least two exhibits, the Split-flap board and now this Flip-disc display
- expects: The phone gives me the next task
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 10: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: marsh/025.png
Screen truth: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `drag 150 360 300 360` hit [the picture itself]
- before it, said happened: first look
- sees: A moving-letter news sign in Hall 2, Glass and glow, 1928: a small building with a band of lights showing 17 and an arrow. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: the building itself, I drag across it to spin it round so I can see the back
- expects: The model turns and I see the back of the building
- screen truth after: {"at": "/piece/news-zipper/", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: marsh/026.png

**DONE** after 1 actions. 
- said happened: yes, the drag turned the sign and now the text says You are looking at the back
- sees: The back of the moving-letter news sign: a plain wall with windows, and the lights and a board showing the back. The text says You are looking at the back.
- would touch: done, because I can see what it looks like from behind, the text confirms it
- expects: The phone gives me the next step, or the task ends
- screen truth at the end: {"at": "/piece/news-zipper/", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
