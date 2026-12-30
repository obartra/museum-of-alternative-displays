# Visitor fern (75)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: fern/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It says it shows many ways to show a picture, from flipping boards to holograms. There is a long white room with old-looking display cases on both sides, and a big button that says Come in. At the bottom there are four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: The big Come in button, because it plainly says what it does, and it is the only one that gets me inside.
- expects: The museum opens and I can walk in.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: fern/002.png
Screen truth: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A display called Refreshable Braille Display, Hall 1, Mechanics. Above it there is a line of text about a display read by touch. There is a machine on a grey shelf with a small green board behind it. At the top there is a box that says Step up to it, and at the bottom there are four buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The Way out button, because the words plainly say I leave this place and go back out. I want to get back to the front page where I started.
- expects: The screen goes back out to the front page of the museum, the long white room with the Come in button.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: fern/003.png

**DONE** after 1 actions. 
- said happened: yes, the Way out button took me back to the front page of the museum, the long white room with the Come in button, which is where I started
- sees: I am back at the front page. It is the same as before: the museum name at the top and the big Come in button at the bottom.
- would touch: Nothing more. This is where I started, so I am back where I was asked to get to.
- expects: Nothing, I am done with this task.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 3: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: fern/004.png
Screen truth: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 240 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: An object called Camera Obscura, from about 300 BCE. It is a wooden box with a picture of a town and hills on it. The text says a small hole in the wall of a dark room lets in light from outside. At the bottom there are four buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The Make it dark button, because the words say it makes the room dark, and the question is how it looks at night.
- expects: The screen gets darker, like night, and I can see how the picture looks with no daylight.
- screen truth after: {"at": "/#walk-camera-obscura", "day": false, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: fern/005.png

**DONE** after 1 actions. 
- said happened: yes, partly: the screen went dark like night, and the picture in the box now shows only the lights of the town at night, not the daytime view
- sees: The whole screen is dark blue now. The box picture shows a town with little yellow lights, at night. The button at the bottom now says Make it light.
- would touch: Nothing more. I wanted to see how it looks at night, and I can see it now. I will not press Make it light.
- expects: Nothing more, I am done with this task.
- screen truth at the end: {"at": "/#walk-camera-obscura", "day": false, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 4: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: fern/006.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: The front page of the museum again, the long white room with the displays on both sides. The big button at the bottom says Come in, with an arrow pointing right.
- would touch: The Come in button, because it says plainly that I come in, and I want to walk through the rooms.
- expects: The screen moves me inside the museum, and I can look at things along the way.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: fern/007.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes: I came in, and the screen now shows the first object, a Split-Flap Board from 1956 in Hall 1, Mechanics
- sees: A black board with white numbers on flip panels, 2 3 5 5 5 2. The text under it talks about a drum of hinged flaps. At the bottom there are four buttons: Way out, Look closer, Make it dark, and Next object, which has an arrow pointing right.
- would touch: The Next object button, because the words say I go to the next thing, and I want to walk past things one after another.
- expects: The screen moves on to the next object in the museum.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: fern/008.png

**DONE** after 2 actions. 
- said happened: yes: I walked past the Split-Flap Board and now I am at the Flip-Disc Display, from Hall 1, Mechanics. That is two things passed
- sees: A display with yellow dots that show the time, 23:56, in lit dots. The text under it is about a pulse of magnetism that flips each small disc. There is a picture of a man in a box next to the display.
- would touch: Nothing more. I walked past two things, so I am done with this task.
- expects: Nothing more, I am done with this task.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 5: find by name
Asked: A friend told you this museum has nixie tubes. You want to see it. Get to it.
First picture: fern/009.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The front page of the museum again, with the Come in button. At the bottom there are four buttons: Find an object, Choose a hall, Language, About this museum. My friend said there are nixie tubes here, and I want to find them.
- would touch: The Find an object button, with the magnifying glass, because it says I can look for a thing, and I want to look for the nixie tubes.
- expects: A search box opens where I can type what I want to find.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: fern/010.png

**Action 2**: `tap 195 135` hit [control: ]
- before it, said happened: yes: the Find an object page opened, with a box at the top that says Type a name, and a list of objects below it
- sees: A page titled Find an object. There is a white box under the words Type a name, and under it a list of pictures with names: Split-flap board, Flip-disc display, Water curtain display, Mechanical television. There is a Go back button at the bottom.
- would touch: The white box under Type a name, because that is where I write the name of the thing I want, nixie.
- expects: The box gets selected, and a cursor appears so I can write in it.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: fern/011.png

**Action 3**: `type nixie` hit [None]
- before it, said happened: yes: the box at the top is now outlined in red, so it is ready for me to write in
- sees: The Type a name box has a red outline around it, so it is selected. The list of objects under it has not changed.
- would touch: I want to type the word nixie into the box, since that is the name my friend gave me.
- expects: The letters I type appear in the box and the list changes to show matching things.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: fern/012.png

**Action 4**: `tap 195 255` hit [control: Nixie tube]
- before it, said happened: yes: I typed nixie and one result came up, Nixie tube, with a picture of little glowing tubes
- sees: The box says nixie, and below it there is one item: a picture of a row of glowing tubes, labelled Nixie tube.
- would touch: The Nixie tube row, because it is the thing my friend told me about and it is the only one listed.
- expects: The museum opens the Nixie tube, so I can see it.
- screen truth after: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: fern/013.png

**DONE** after 4 actions. 
- said happened: yes: the Nixie Tube page opened, Hall 2, Glass and glow, 1955, with a row of glowing tubes showing numbers
- sees: A row of six glowing tubes with numbers in orange light, on a grey block that says Nixie tube, 1955. Above it there is a line that says touch it to turn it. At the bottom there are buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have got to the nixie tubes, which is what my friend said I should see, so I am done.
- expects: Nothing more, I am done with this task.
- screen truth at the end: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 6: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: fern/014.png
Screen truth: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A flip-disc display with yellow dots showing 23:56, in Hall 1, Mechanics. At the bottom there are four buttons: Way out, Look closer, Make it dark, Next object. I looked around for a while and now I want to go back to the very first page.
- would touch: The Way out button, because it is the one that took me back to the front page before, and the words say I leave here.
- expects: The screen goes back to the front page of the museum, with the Come in button.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: fern/015.png

**DONE** after 1 actions. 
- said happened: yes: the Way out button took me back to the front page of the museum, with the Come in button, the very first page
- sees: I am on the front page again, with the museum name at the top and the big Come in button at the bottom. It looks like the first page I saw.
- would touch: Nothing more. I am back on the very first page, so I am done with this task.
- expects: Nothing more, I am done with this task.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 7: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: fern/016.png
Screen truth: {"at": "/#walk-cathode-ray-tube", "day": true, "lang": "en", "title": "2 CATHODE RAY TUBE Hall 2, Glass and glow · 1897", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 148 790` hit [control: Look closer]
- before it, said happened: first look
- sees: An object called Cathode Ray Tube, Hall 2, Glass and glow, 1897. It is a round dark screen on a stand, with a clock on it that says 23:57:15. The text under it says one beam of electrons, steered by magnets, paints the picture. At the bottom are four buttons: Way out, Look closer, Make it dark, Next object. I can't see what is behind it, and no button says behind or turn around.
- would touch: The Look closer button, because it might show me more of the thing from another side. It is the only one that may help me see behind it.
- expects: The picture zooms in or moves closer, so I can see more of the object.
- screen truth after: {"at": "/piece/cathode-ray-tube/", "day": true, "lang": "en", "title": "2 CATHODE RAY TUBE Hall 2, Glass and glow · 1897", "steps_near": "2", "view": "gun", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The gun. A heated cathode gives off electrons, and the copper coils round the neck steer the beam.", "scrolled": 0}
- picture after: fern/017.png

**DONE** after 1 actions. 
- said happened: yes, partly: the picture zoomed in, and now I see the back end of the tube, with a metal part and copper coils round it. The text says the gun, and the copper coils steer the beam
- sees: A close look at the end of the tube, from the side and behind. There are silver rings and a little orange light at the end, with copper coils wound round it. Under it a line says touch it for another look.
- would touch: Nothing more. I can see what it looks like from behind, so I am done with this task.
- expects: Nothing more, I am done with this task.
- screen truth at the end: {"at": "/piece/cathode-ray-tube/", "day": true, "lang": "en", "title": "2 CATHODE RAY TUBE Hall 2, Glass and glow · 1897", "steps_near": "2", "view": "gun", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The gun. A heated cathode gives off electrons, and the copper coils round the neck steer the beam.", "scrolled": 0}

## Task 8: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: fern/018.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 240 790` hit [control: Language]
- before it, said happened: first look
- sees: The front page of the museum, with the Come in button. At the bottom there is a button called Language, with a globe picture on it.
- would touch: The Language button, because the word says I can change the language, and my cousin needs Spanish.
- expects: A list of languages opens, and I can pick Spanish.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: fern/019.png

**Action 2**: `tap 195 476` hit [control: Español]
- before it, said happened: yes: the Language page opened, with a list of languages. English is already dark, so it is the one chosen now
- sees: A page titled Language with a list of names: Català, Deutsch, English (dark, chosen), Español, Esperanto, Français. The Español line is the Spanish one.
- would touch: The Español button, because it says Spanish and my cousin reads only Spanish.
- expects: The whole museum changes into Spanish words.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: fern/020.png

**DONE** after 2 actions. 
- said happened: yes: I chose Español, and the whole front page now shows in Spanish, the name, the words and the buttons
- sees: The museum front page now reads in Spanish: Museo de pantallas alternativas, with the buttons Buscar un objeto, Elegir una sala, Idioma and Sobre el museo, and the button Entrar at the bottom.
- would touch: Nothing more. The whole page is in Spanish now, so I am done with this task.
- expects: Nothing more, I am done with this task.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 9: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: fern/021.png
Screen truth: {"at": "/#walk-swept-volume", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look
- sees: An object called Swept-Volume Display, Hall 6, Mid-air, 1961. It is a round glass dome on a black base, with a faint picture inside. The text says a screen spins through a volume of space. At the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: The Next object button, because the words say I go on to the next thing, and I have seen enough of this one.
- expects: The screen moves on to the object that comes after this one.
- screen truth after: {"at": "/#walk-static-volume", "day": true, "lang": "en", "title": "6 STATIC-VOLUME DISPLAY Hall 6, Mid-air · 1996", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: fern/022.png

**DONE** after 1 actions. 
- said happened: yes: I went on to the next object, the Static-Volume Display from Hall 6, Mid-air, 1996, which is the one after the Swept-Volume Display
- sees: A glass box with a picture of a circle drawn in light lines, with a small ball in the middle. Next to it there is a smaller box with a coloured ring inside. The text says any point inside a block of space can be made to give off light. At the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have gone to the one that comes after the one I had seen, so I am done with this task.
- expects: Nothing more, I am done with this task.
- screen truth at the end: {"at": "/#walk-static-volume", "day": true, "lang": "en", "title": "6 STATIC-VOLUME DISPLAY Hall 6, Mid-air · 1996", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 10: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: fern/023.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 148 790` hit [control: Look closer]
- before it, said happened: first look
- sees: An object called Head-Mounted Display, Hall 7, Depth, 1968. It is a black goggle-like screen on a white stand, with a small round screen with a blue picture next to it. The text says the wearer has a small screen and a lens in front of each eye. At the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: The Look closer button, because the words say I look closer, and I want to see a small part of it really well, as if my nose is against it.
- expects: The picture zooms in so I can see a small part of the object close up.
- screen truth after: {"at": "/piece/head-mounted/", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "2", "view": "kit", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "A lens and the small screen it looks at. The picture on the panel is drawn bulging, so that the lens shows it straight.", "scrolled": 0}
- picture after: fern/024.png

**DONE** after 1 actions. 
- said happened: yes: the picture zoomed in close, and now I see a round lens with a small screen behind it, with a blue grid picture on the screen. The text says a lens and the small screen it looks at
- sees: A close view of a round glass lens on a black frame, and behind it a dark screen with a blue round grid picture and a small number. Under it a line says touch it for another look.
- would touch: Nothing more. I can see a small part of it really well, and see what is in it, so I am done with this task.
- expects: Nothing more, I am done with this task.
- screen truth at the end: {"at": "/piece/head-mounted/", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "2", "view": "kit", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "A lens and the small screen it looks at. The picture on the panel is drawn bulging, so that the lens shows it straight.", "scrolled": 0}
