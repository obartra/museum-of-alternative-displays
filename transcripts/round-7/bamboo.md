# Visitor bamboo (75)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: bamboo/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It says it shows many ways to show a picture, from flipping boards to holograms. I see a long hall with old-looking frames and screens on tables, and a big button at the bottom that says Come in. There are also four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing yet. I would read it first, so I would not touch anything that is not clear. I understand I can walk into the museum, look at objects, and choose a hall.
- expects: Nothing happens, I am only looking at it.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: bamboo/002.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 246 790` hit [control: Language]
- before it, said happened: first look
- sees: The same museum. The bottom row has four buttons. The one in the middle right says Language, with a globe picture. Nothing shows Spanish on the screen yet.
- would touch: The Language button, because it has a globe and the word Language. I think that is where I change the words to another language.
- expects: A list of languages opens, and I can pick Spanish from it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: bamboo/003.png

**Action 2**: `tap 216 476` hit [control: Español]
- before it, said happened: yes, the Language button opened a list of languages with names in them
- sees: A list titled Language. Català, Deutsch, English (dark, selected), Español, Esperanto, Français. Some words I know: Español is Spanish in its own words, and it is near the middle. There is a Go back button at the bottom.
- would touch: Español, because the list has Spanish in it and my cousin reads Spanish.
- expects: The whole screen changes into Spanish.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: bamboo/004.png

**DONE** after 2 actions. 
- said happened: yes, the whole screen changed into Spanish: the title, the text, the hall sign, and the buttons
- sees: The museum page is now fully in Spanish: Museo de pantallas alternativas, Entrar, Buscar un objeto, Elegir una sala, Idioma, Sobre el museo. The picture of the hall is the same.
- would touch: Nothing more. I would not touch anything else, the page is in Spanish now, which is what my cousin needs.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 3: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: bamboo/005.png
Screen truth: {"at": "/#walk-drone-show", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 48 790` hit [control: Way out]
- before it, said happened: first look
- sees: I am inside an exhibit called Drone light show, Hall 1, Mechanics, 2012. There is a picture of drones lighting up in the shape of a clock, and some text at the bottom. At the bottom left there is a button called Way out with an arrow leaving a door. I came in at the front, so I want to go back out.
- would touch: Way out, the button at the bottom left, because it has the word out and a door arrow, and I want to get back to the front.
- expects: I go back out of this exhibit, and the museum front page with the Come in button comes back.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: bamboo/006.png

**DONE** after 1 actions. 
- said happened: yes, the Way out button took me out of the drone exhibit, and I am back on the front page with the title Museum of Alternative Displays and the Come in button
- sees: The front page of the museum again, in English, the same as at the start. The title is at the top, and the Come in button is in the middle at the bottom.
- would touch: Nothing, I am back where I started, so I am finished with this.
- expects: Nothing else happens.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 4: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: bamboo/007.png
Screen truth: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 234 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: I am looking at a sign called Moving-letter news sign, Hall 2, 1928, a small building with a lit display in the middle, and text at the bottom. At the bottom row there is a button with a moon picture and the words Make it dark. The moon looks like night, so that is probably the one for night.
- would touch: Make it dark, the button with the moon, because I want to see how it looks at night.
- expects: The room gets darker, as if it were night, and I can see the lights glow more.
- screen truth after: {"at": "/#walk-news-zipper", "day": false, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: bamboo/008.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark like night and the sign now glows bright with 2:56 on it, which is what I wanted to find out
- sees: The same news sign, now in a dark scene with a night sky. The lights of the display are very bright now. The button at the bottom now says Make it light with a sun picture, so I can turn it back on.
- would touch: Nothing more, I have seen how it looks at night, so I am finished.
- expects: Nothing else happens.
- screen truth at the end: {"at": "/#walk-news-zipper", "day": false, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 5: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: bamboo/009.png
Screen truth: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: I am looking at an object called Magic lantern, Hall 4, Light valves, by 1659. It is a lamp in a black box in front of a white picture board, with a table. At the bottom there is a row of buttons: Way out, Look closer with a magnifier, Make it dark, and Next object. I can't see the back of it from here.
- would touch: Look closer, the magnifier button, because I think it will show me more of the thing, maybe the back of it.
- expects: A closer view opens, and I might see more of the lantern, perhaps from the other side.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "2", "view": "slide", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "The slide is painted small and upside down. The lens turns it the right way up and makes it large on the sheet.", "scrolled": 0}
- picture after: bamboo/010.png

**Action 2**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, Look closer brought me in close to the lantern, and the words at the bottom say it is painted small and upside down. I still have not seen the back of it.
- sees: A close view of the lantern. The brown wooden box and yellow metal part fill the screen. At the middle bottom there is a round button that says Touch it to turn it, with a circle of arrows on it. The lens is at the right.
- would touch: Touch it to turn it, the round button with the circle arrows, because it says it turns, and I want to see the back.
- expects: The lantern turns around so I can see the other side of it.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: bamboo/011.png

**DONE** after 2 actions. 
- said happened: yes, the round button turned the lantern around, and the words say You are looking at the back. I can see the white screen on two poles and the small table behind it
- sees: The back of the magic lantern: the white screen on two wooden poles, the black stage, and the small table with the lamp on it. The words say You are looking at the back.
- would touch: Nothing more, I have seen the back, so I am finished with this.
- expects: Nothing else happens.
- screen truth at the end: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 6: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: bamboo/012.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 194 688` hit [control: Come in]
- before it, said happened: first look
- sees: The front page of the museum. There is a long hall going into the distance with objects on tables on both sides, and a sign saying 2 Glass and glow further in. At the bottom there is a big button Come in with an arrow.
- would touch: Come in, the big button with the arrow, because it says come in and I want to walk through the rooms like a real visit.
- expects: I go into the hall and walk further in, past the objects on the tables.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: bamboo/013.png

**Action 2**: `tap 340 790` hit [control: Next object]
- before it, said happened: yes, Come in took me into the hall, and I am now looking at an object called Split-flap board, Hall 1, Mechanics, 1956. This is the first thing I have walked past
- sees: A board with a row of flipping tiles showing numbers 025723, and a gray stone base with a label. At the bottom right there is a button called Next object with an arrow, and a button Way out on the left.
- would touch: Next object, the dark button with the arrow on the right, because I want to walk on to the next thing in the hall.
- expects: The next object in the hall comes up on screen, and I have now gone past a second thing.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: bamboo/014.png

**DONE** after 2 actions. 
- said happened: yes, Next object moved me on, and I have now walked past two things, the Split-flap board and now the Flip-disc display from 1960, so the stroll is done
- sees: The Flip-disc display, a board of small yellow dots showing 02:57 on a black frame, with a label on the stone base. I am in Hall 1, Mechanics. There are buttons Way out, Look closer, Make it dark, and Next object.
- would touch: Nothing more. I have walked past two things, which is what I was asked to do, so I stop here.
- expects: Nothing else happens.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 7: find by name
Asked: A friend told you this museum has a lenticular picture. You want to see it. Get to it.
First picture: bamboo/015.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The front page of the museum again. At the bottom there are four buttons. The first one on the left says Find an object, with a magnifying glass. A lenticular picture is something I want to find, and the word Find is what I need.
- would touch: Find an object, the first button at the bottom left, because I want to search for the lenticular picture my friend mentioned.
- expects: A search box or a list of objects opens, where I can look for the lenticular picture.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: bamboo/016.png

**Action 2**: `type lenticular` hit [None]
- before it, said happened: yes, Find an object opened a page with a box that says Type a name, and a list of objects with pictures
- sees: A page titled Find an object. There is an empty box under Type a name, with a red outline, so it is ready for typing. Below it is a list: Split-flap board, Flip-disc display, Water curtain display, Mechanical television. I can't see a lenticular picture in this list yet.
- would touch: The empty box under Type a name, because I want to type the word lenticular into it.
- expects: The box shows the word I typed, and the list gets shorter and shows the lenticular picture.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: bamboo/017.png

**Action 3**: `tap 260 255` hit [control: Lenticular display]
- before it, said happened: yes, the word lenticular went into the box, and the list now shows just one item, Lenticular display, with a picture of an eye
- sees: The list now has one item: a picture of a white board with a large blue eye on it, and the words Lenticular display next to it.
- would touch: The Lenticular display row, the picture with the eye and the words, because that is the lenticular picture my friend told me about.
- expects: The lenticular display opens, and I can see the picture.
- screen truth after: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: bamboo/018.png

**DONE** after 3 actions. 
- said happened: yes, the Lenticular display opened and I can see the picture of a big blue eye on a white board, in Hall 7, Depth, 1912
- sees: The lenticular picture: a white board on a small wooden stand, with a large blue eye drawn on it. The label says Lenticular display, Walter Hess, 1912. Text at the bottom says a sheet of tiny ribbed lenses lies over a picture made of strips.
- would touch: Nothing more. I have got to the lenticular picture and seen it, which is what my friend said I would find, so I stop here.
- expects: Nothing else happens.
- screen truth at the end: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 8: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: bamboo/019.png
Screen truth: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 48 790` hit [control: Way out]
- before it, said happened: first look
- sees: I am in an exhibit called Plasma display panel, Hall 2, Glass and glow, 1964. It shows an old computer screen with a graph and the time 02:58:21. At the bottom left there is a button Way out with a door arrow, and the other buttons are Look closer, Make it dark, and Next object.
- would touch: Way out, the bottom left button, because I want to go back to the very first page of the museum.
- expects: I leave this exhibit, and the front page of the museum with the title and Come in button comes back.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: bamboo/020.png

**DONE** after 1 actions. 
- said happened: yes, Way out brought me back to the very first page: the title Museum of Alternative Displays, the long hall, and the Come in button
- sees: The front page of the museum, in English, the same as the start. The title is at the top, and the Come in button is at the bottom of the picture.
- would touch: Nothing more. I am back on the very first page, so I stop here.
- expects: Nothing else happens.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 9: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: bamboo/021.png
Screen truth: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 340 790` hit [control: Next object]
- before it, said happened: first look
- sees: I am looking at an exhibit called Pepper's ghost, Hall 6, Mid-air, 1862. It shows a little white ghost on a stage with red curtains and pillars. At the bottom right there is a button Next object with an arrow. The task says to go to the one that comes after this one, so I choose Next object.
- would touch: Next object, the dark button with the arrow, because the task asks me to go on to the one after this one.
- expects: The next exhibit in the museum comes up on the screen, after the Pepper's ghost one.
- screen truth after: {"at": "/#walk-lancework", "day": true, "lang": "en", "title": "6 FIREWORK SET PIECE Hall 6, Mid-air · 1879", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: bamboo/022.png

**DONE** after 1 actions. 
- said happened: yes, Next object took me to the one that comes after the Pepper's ghost, which is the Firework set piece, Hall 6, Mid-air, 1879
- sees: The Firework set piece: a frame of small fireworks burning in orange, with the numbers 0208 in fire. The label is at the bottom and the button bar shows Way out, Look closer, Make it dark, and Next object.
- would touch: Nothing more. I have gone to the one after the ghost, which is what I was asked to do, so I stop here.
- expects: Nothing else happens.
- screen truth at the end: {"at": "/#walk-lancework", "day": true, "lang": "en", "title": "6 FIREWORK SET PIECE Hall 6, Mid-air · 1879", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 10: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: bamboo/023.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: I am looking at an object called Nixie tube, Hall 2, Glass and glow, 1955. There are six glowing tubes with numbers in them, sitting in a row on a wooden base. At the bottom there is a button Look closer with a magnifying glass, and I want to see a small part close up, as if my nose were against it.
- would touch: Look closer, the magnifying glass button, because it says look closer and I want to see the small part really well.
- expects: The view moves in close, so I can see the small parts of the tubes, maybe the numbers inside them.
- screen truth after: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "2", "view": "stack", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.", "scrolled": 0}
- picture after: bamboo/024.png

**DONE** after 1 actions. 
- said happened: yes, Look closer brought the tube right up close, and I can see the glowing numbers inside it through a fine mesh, with words at the bottom that say ten shaped cathodes sit inside a mesh anode
- sees: A very close view of the Nixie tube: a glowing orange numeral inside a see-through cage of small hexagon shapes, with the glass tube around it. The text says ten shaped cathodes are stacked front to back inside a mesh anode, and neon glows around the one that is energised.
- would touch: Nothing more. I have seen one small part really close, and I can see what is inside it, so I stop here.
- expects: Nothing else happens.
- screen truth at the end: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "2", "view": "stack", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.", "scrolled": 0}
