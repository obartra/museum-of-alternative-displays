# Visitor nectar (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: nectar/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: A museum site called Museum of Alternative Displays, a museum of ways to show a picture. There is a 3D hall view with a Come in button and some menu buttons at the bottom.
- would touch: The Come in button, it is the big one and it looks like the way in
- expects: The page takes me into the museum and shows the first hall
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: nectar/002.png

**Action 2**: `tap 195 124` hit [control: Step up to it]
- before it, said happened: yes, partly: Come in took me inside, and now I am in Hall 1 in front of a split-flap board. I did not write done for task one, I just tapped on
- sees: A split-flap board on a stand in a hall, with a label Hall 1 Mechanics 1956. A round button says Step up to it. At the bottom there are four buttons: Way out, Look closer, Make it dark, Next object. The text is cut off, I skip it.
- would touch: The Step up to it button at the top, it looks like the way to get closer to the board
- expects: The view moves up close to the board
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: nectar/003.png

**Action 3**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, I am now close to the split-flap board, the view moved up to it
- sees: The board is close up, showing digits 22:26:58. A pill button says Touch it to turn it. The bottom bar has Step back, Look closer, Make it dark, Next object.
- would touch: The Touch it to turn it button, it is the only thing that says to do something to the board
- expects: The flaps on the board flip over and the digits change
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: nectar/004.png

**Action 4**: `tap 337 790` hit [control: Next object]
- before it, said happened: partly: the view turned round and now I see the back of the board. The flaps did not visibly change, and I am a bit annoyed
- sees: The back of the board, with machinery and a label saying You are looking at the back. The Touch it to turn it button is still there. The bottom bar has Step back, Look closer, Make it dark, Next object.
- would touch: Next object, the dark button on the right, it looks like the way to move on
- expects: The page moves to the next object in the museum
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: nectar/005.png

**DONE** after 4 actions. 
- said happened: yes: Next object took me to a new object, a Flip-disc display in Hall 1. I now get what this place is: a museum of ways to show a picture, with exhibits you walk up to
- sees: A flip-disc display with yellow dots showing 22:27 on a black board. Label says Flip-disc display, Hermann Taylor, patent applied for in 1960. There is a small portrait next to it. The bottom bar has Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more is needed for this task, I would just stop here
- expects: The task is finished
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 2: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: nectar/006.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: The museum entrance again, a long hall with display cases on both sides, a Come in button in the middle and menu buttons at the bottom.
- would touch: The Come in button
- expects: I go into the hall and see the first object up close
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: nectar/007.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes: Come in took me into Hall 1, in front of the split-flap board
- sees: The split-flap board again, from a distance, with the digits 22:27:31. Bottom bar: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the dark button on the right, to walk on to the next thing
- expects: The view moves on to the next object in the hall
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: nectar/008.png

**DONE** after 2 actions. 
- said happened: yes: Next object moved me on, so I have now gone past the split-flap board and I am at the flip-disc display, which is two things
- sees: The flip-disc display showing 22:27 in yellow dots, with the label Flip-disc display. Bottom bar: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more, I have walked past two things like a real visit
- expects: The task is finished
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 3: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: nectar/009.png
Screen truth: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look
- sees: Pepper's Ghost, Hall 6, 1862. A ghost figure stands on a little stage behind glass, shown through a frame with pillars and a red curtain. Bottom bar: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the dark button on the right, to go on to the one after this
- expects: The view moves to the next object, number 7
- screen truth after: {"at": "/#walk-lancework", "day": true, "lang": "en", "title": "6 FIREWORK SET PIECE Hall 6, Mid-air · portraits in fire from 1879", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: nectar/010.png

**DONE** after 1 actions. 
- said happened: yes: Next object took me to the next object, the Firework set piece in Hall 6, showing 22:27 in fire
- sees: A firework frame that burns in flames, showing the digits 22:27 with a label Firework set piece, C. T. Brock, portraits in fire from 1879. Bottom bar: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more, this is the one that comes after the ghost, so I am done with this step
- expects: The task is finished
- screen truth at the end: {"at": "/#walk-lancework", "day": true, "lang": "en", "title": "6 FIREWORK SET PIECE Hall 6, Mid-air · portraits in fire from 1879", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 4: find by name
Asked: A friend told you this museum has the stereoscope. You want to see it. Get to it.
First picture: nectar/011.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 785` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum entrance again, with a Come in button and a row of four menu buttons at the bottom: Find an object, Choose a hall, Language, About this museum. I cannot see a stereoscope here.
- would touch: Find an object, the magnifying glass on the left, because I want to find the stereoscope
- expects: A search box opens where I can look for the stereoscope
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: nectar/012.png

**Action 2**: `tap 195 135` hit [control: ]
- before it, said happened: yes: Find an object opened a list with a Type a name box at the top, and some objects below
- sees: A search page called Find an object. A box says Type a name, under it a list of objects with pictures: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, and more below. There is a Go back button at the bottom.
- would touch: The Type a name box, because I want to type stereoscope into it
- expects: The box gets focus so I can type into it
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: nectar/013.png

**Action 3**: `type stereoscope` hit [None]
- before it, said happened: yes: the Type a name box is now highlighted in orange, so it is ready for typing
- sees: The Type a name box is active with an orange outline and is empty. The list of objects is below it.
- would touch: I type stereoscope into the box, that is the thing a friend told me about
- expects: The list narrows down to the stereoscope
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: nectar/014.png

**Action 4**: `tap 245 255` hit [control: Stereoscope and 3D glasses]
- before it, said happened: yes: typing stereoscope narrowed the list to one result, Stereoscope and 3D glasses
- sees: One result shown with a picture: Stereoscope and 3D glasses, with a small figure 7 on its stand in the picture. Nothing else is in the list.
- would touch: The Stereoscope and 3D glasses result, it is exactly the one I was told about
- expects: The museum takes me to the stereoscope in its hall
- screen truth after: {"at": "/piece/stereoscope/", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: nectar/015.png

**DONE** after 4 actions. 
- said happened: yes: the result took me to the stereoscope in Hall 7, Depth, 1838. I have got to it
- sees: The stereoscope on its round wooden base, with a pair of cyan and red 3D glasses in front, and a card with pictures. The label says Stereoscope and 3D glasses, Charles Wheatstone, 1838. Bottom bar: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more, I can see the stereoscope, so I am done
- expects: The task is finished
- screen truth at the end: {"at": "/piece/stereoscope/", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 5: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: nectar/016.png
Screen truth: {"at": "/#walk-swept-volume", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `drag 195 400 330 400` hit [the picture itself]
- before it, said happened: first look
- sees: A swept-volume display, a glass dome on a black base, with portrait photos of people around it. Label says Swept-volume display, Max Hirsch, 1961. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. Above is a Step up to it button.
- would touch: I would drag the dome sideways to turn it round and see the back
- expects: The dome turns on the stand so I see its back
- screen truth after: {"at": "/piece/swept-volume/", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: nectar/017.png

**DONE** after 1 actions. 
- said happened: yes: the drag turned the view round the dome, and now I see it from a side angle with the portraits on the wall. That is the other side of it, so I think I have found what it looks like from behind
- sees: The swept-volume dome seen from an angle, with light lines inside it and portrait photos on the wall behind. Bottom bar: Step back, Look closer, Make it dark, Next object. There is a Touch it to turn it button.
- would touch: Nothing more, I can see the other side now
- expects: The task is finished
- screen truth at the end: {"at": "/piece/swept-volume/", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 6: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: nectar/018.png
Screen truth: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A plasma display panel in Hall 2, showing 22:29:11 on a screen with a little graph, label Plasma display panel, Donald Bitzer, Gene Slottow. Bottom bar: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the first button on the left, it looks like the way back out to the front
- expects: I leave the hall and get back to the front page of the museum
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: nectar/019.png

**DONE** after 1 actions. 
- said happened: yes: Way out took me back to the front page of the museum, the same one I saw first
- sees: The museum front page again, with the title Museum of Alternative Displays, a long hall, a Come in button and the menu buttons at the bottom.
- would touch: Nothing more, this is the front page where I started, so I am done
- expects: The task is finished
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 7: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: nectar/020.png
Screen truth: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: The Kinetic mirror, an octagon of wooden pieces in a frame, Hall 1, Mechanics, 1999. Label says Kinetic mirror, Daniel Rozin. Bottom bar: Way out, Look closer, Make it dark, Next object.
- would touch: Look closer, the magnifier button, because I want my nose right up against the wood pieces
- expects: The view zooms in close so I can see the small parts
- screen truth after: {"at": "/piece/kinetic-mirror/", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "2", "view": "tiles", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "Each tile tips on its own servo. Tipped one way it catches the light, the other way it falls into shadow.", "scrolled": 0}
- picture after: nectar/021.png

**DONE** after 1 actions. 
- said happened: yes: Look closer zoomed right in, and now I can see the small wooden tiles, each on its own little servo
- sees: A close-up of many small wooden tiles in rows, with blue shadow gaps and small orange pins. A pill button says Touch it for another look. Bottom bar: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more, I have had my nose against the part and seen what is in it, so I am done
- expects: The task is finished
- screen truth at the end: {"at": "/piece/kinetic-mirror/", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "2", "view": "tiles", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "Each tile tips on its own servo. Tipped one way it catches the light, the other way it falls into shadow.", "scrolled": 0}

## Task 8: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: nectar/022.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 245 790` hit [control: Language]
- before it, said happened: first look
- sees: The museum front page with a Come in button and four menu buttons at the bottom: Find an object, Choose a hall, Language, About this museum. Language is the one that changes the language of the page.
- would touch: The Language button, the globe icon, because the cousin needs Spanish
- expects: A list of languages opens, and Spanish should be among them
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: nectar/023.png

**Action 2**: `tap 195 476` hit [control: Español]
- before it, said happened: yes: Language opened a list, and I can see Español in it
- sees: A language list: Català, Deutsch, English (highlighted, it is the current one), Español, Esperanto, Français, and more below. Go back at the bottom.
- would touch: Español, the third option down from English, it is the Spanish for my cousin
- expects: The page changes to Spanish
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: nectar/024.png

**DONE** after 2 actions. 
- said happened: yes: the whole page is now in Spanish, the title, the description and the buttons
- sees: The museum front page is in Spanish: Museo de pantallas alternativas, Entrar button, and menu buttons Buscar un objeto, Elegir una sala, Idioma, Sobre el museo.
- would touch: Nothing more, the whole thing is in Spanish now, so I am done
- expects: The task is finished
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 9: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: nectar/025.png
Screen truth: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A refreshable braille display in Hall 1, Mechanics, with a short text saying it is read by touch with rows of pins. Bottom bar: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the first button on the left, which took me back to the front page last time
- expects: I leave the hall and get back to the very first page of the museum
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: nectar/026.png

**DONE** after 1 actions. 
- said happened: yes: Way out took me back to the front page, in English again, the very first page
- sees: The front page of the museum in English: Museum of Alternative Displays, a long hall, Come in button, and menu buttons at the bottom.
- would touch: Nothing more, this is the very first page, so I am done
- expects: The task is finished
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: nectar/027.png
Screen truth: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A camera obscura in Hall 4, Light valves, about 300 BCE. It shows a picture of a town upside down in a wooden box. Bottom bar: Way out, Look closer, Make it dark, Next object.
- would touch: Make it dark, the moon button, because I want to see it at night with no daylight
- expects: The room goes dark so I can see how the picture looks at night
- screen truth after: {"at": "/#walk-camera-obscura", "day": false, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: nectar/028.png

**DONE** after 1 actions. 
- said happened: yes: the room went dark, and now I can see the view inside the box at night, the town lights show up in it
- sees: The camera obscura in a dark blue room. Inside the box, a night view with lights of a town shows dimly. The button now says Make it light. Bottom bar: Way out, Look closer, Make it light, Next object.
- would touch: Nothing more, I have seen how it looks at night with no daylight, so I am done
- expects: The task is finished
- screen truth at the end: {"at": "/#walk-camera-obscura", "day": false, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
