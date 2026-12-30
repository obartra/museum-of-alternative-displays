# Visitor dale (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: dale/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows many ways to show a picture, from flipping boards to holograms. There is a hall with displays on both sides and a sign saying 2 GLASS AND GLOW. A button says Come in.
- would touch: The Come in button, so I can walk into the museum.
- expects: I walk into the museum and see the displays closer.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: dale/002.png

**DONE** after 1 actions. 
- said happened: yes, the museum opened and I walked in. Now I see a big board with white flaps and the words 23 13 36 on it. I think this is what it means by the place, so I am done with the first thing it asked.
- sees: A black board with flipping white numbers, in a room with a window behind it. A label says Split-flap board, Gino Valle, 1956. At the bottom there is text I cannot read all of.
- would touch: The Next object button, to see more of the museum.
- expects: A new object in the next hall.
- screen truth at the end: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 2: find by name
Asked: A friend told you this museum has a lenticular picture. You want to see it. Get to it.
First picture: dale/003.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum front again, a hall with displays on both sides and a sign 2 GLASS AND GLOW. There are four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: Find an object, the magnifying glass button, because I want to find the lenticular picture quickly.
- expects: A search box opens where I can type the name of the picture.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: dale/004.png

**Action 2**: `tap 195 135` hit [control: ]
- before it, said happened: yes, the search screen opened. There is a list of objects with pictures and a box that says Type a name.
- sees: A search screen called Find an object. A box for typing a name, and a list: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, and more under them that I cannot see.
- would touch: The Type a name box, so I can type lenticular.
- expects: The box gets a cursor and the keyboard comes up.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: dale/005.png

**Action 3**: `type lenticular` hit [None]
- before it, said happened: yes, the box has a red border now, so it is selected and ready.
- sees: The name box has a red outline and is empty. The list below is the same.
- would touch: I would type lenticular into the box.
- expects: The list will shrink to show only objects that match the word I type.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: dale/006.png

**Action 4**: `tap 260 255` hit [control: Lenticular display]
- before it, said happened: yes, I typed lenticular and the list now shows one thing: Lenticular display.
- sees: The search box says lenticular. Below it one item: a picture with a big blue eye on a white board, and the words Lenticular display.
- would touch: The Lenticular display item, because that is the one my friend meant.
- expects: The page opens the lenticular display, so I can look at it closer.
- screen truth after: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: dale/007.png

**DONE** after 4 actions. 
- said happened: yes, I tapped it and now I am at the Lenticular display, Hall 7. The label is up, and it says Touch it to turn it. This is the thing my friend meant, so I got to it.
- sees: A white board with a blue eye in the middle, on a wooden stand on a grey block. The label says Lenticular display, Hall 7, 1912. There is a small text on the board and a button that says Touch it to turn it.
- would touch: Nothing more for this task, I found it.
- expects: Nothing, the task is finished.
- screen truth at the end: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 3: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: dale/008.png
Screen truth: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: The screen shows a Pepper's Ghost display in Hall 6, a stage with a ghost figure in a red curtain frame. At the bottom there are buttons: Way out, Look closer, Make it dark, Next object. I do not see the front page.
- would touch: Way out, the button that leads me out of this place, because I want to go back toward the front.
- expects: I leave this object and get back to the hall or the front.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: dale/009.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back. I am on the front page again, with the title MUSEUM OF ALTERNATIVE DISPLAYS and the Come in button. That is where I started, so I am done.
- sees: The front page: the museum title, a hall with displays on both sides, a sign 2 GLASS AND GLOW, the Come in button and four buttons at the bottom.
- would touch: Nothing more, I am back where I started.
- expects: Nothing, the task is finished.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 4: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: dale/010.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 245 790` hit [control: Language]
- before it, said happened: first look
- sees: The front page of the museum in English. There is a Language button with a globe at the bottom.
- would touch: Language, the globe button, because my cousin reads only Spanish and I need to change the words.
- expects: A list of languages opens, and I can pick Spanish.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: dale/011.png

**Action 2**: `tap 195 476` hit [control: Español]
- before it, said happened: yes, the language list opened. English is highlighted in black.
- sees: A list of languages: Català, Deutsch, English (selected, dark), Español, Esperanto, Français. A Go back button at the bottom.
- would touch: Español, the Spanish one, for my cousin.
- expects: The whole page changes to Spanish.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: dale/012.png

**DONE** after 2 actions. 
- said happened: yes, I picked Español and now the whole front page is in Spanish: the title, the description, Entrar, and the buttons. This is what my cousin needs, so I am done.
- sees: The front page in Spanish: MUSEO DE PANTALLAS ALTERNATIVAS, the description in Spanish, the Entrar button, and the buttons Buscar un objeto, Elegir una sala, Idioma and Sobre el museo.
- would touch: Nothing more, the page is in Spanish.
- expects: Nothing, the task is finished.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 5: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: dale/013.png
Screen truth: {"at": "/#walk-stereoscope", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A stereoscope in Hall 7 with two flat pictures and a pair of 3D glasses with a red and a blue lens in front of it. At the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Make it dark, because I want to see how it looks at night.
- expects: The room gets dark, like at night.
- screen truth after: {"at": "/#walk-stereoscope", "day": false, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: dale/014.png

**DONE** after 1 actions. 
- said happened: yes, the room got dark, like night. Now the outside is dark blue with lights, and the button changed to Make it light.
- sees: The same stereoscope, but everything is dark blue now. Lights show in the city outside the windows, and the button says Make it light.
- would touch: Make it light, to get back to the day view.
- expects: The room gets bright again.
- screen truth at the end: {"at": "/#walk-stereoscope", "day": false, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 6: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: dale/015.png
Screen truth: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: The Eidophor, a big machine with a screen and a clock showing 23:15:37 on a sign. Buttons at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, to leave this object and go back toward the first page.
- expects: I leave this object and see the hall or the front page.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: dale/016.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me to the front page, the very first page with the title MUSEUM OF ALTERNATIVE DISPLAYS and the Come in button. I am back where I started, so I am done.
- sees: The very first page again: the museum title, the hall, the Come in button and four buttons at the bottom.
- would touch: Nothing more, I am on the first page.
- expects: Nothing, the task is finished.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 7: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: dale/017.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: The front page, with a long hall going away from me. The Come in button is in the middle at the bottom.
- would touch: Come in, so I can walk into the rooms.
- expects: I go into the museum and walk along the hall.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: dale/018.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I walked in and I am at the Split-flap board in Hall 1. That is one thing I passed. The board shows 231604 now.
- sees: The split-flap board again, with new numbers 231604, in Hall 1. A Next object button at the bottom right.
- would touch: Next object, to go on to the next thing in the rooms.
- expects: I pass to the next object in the rooms.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: dale/019.png

**DONE** after 2 actions. 
- said happened: yes, Next object took me to the Flip-disc display in Hall 1. That makes two things I went past, so I am done with the stroll.
- sees: A flip-disc display showing 23:16 in yellow dots in a dark box, with a small photo of a man beside it. The label says Flip-disc display, Hall 1, Mechanics, patent applied for in 1960.
- would touch: Nothing more, I walked past two things.
- expects: Nothing, the task is finished.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: dale/020.png
Screen truth: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: The Kinetic Mirror, an octagon of wood pieces in a frame, in Hall 1. The text says a camera watches you and motors tilt pieces of wood. Buttons at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Look closer, the magnifier, because I want my nose against it and see what is inside.
- expects: The picture zooms in on the object so I see the parts up close.
- screen truth after: {"at": "/piece/kinetic-mirror/", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "2", "view": "tiles", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "Each tile tips on its own servo. Tipped one way it catches the light, the other way it falls into shadow.", "scrolled": 0}
- picture after: dale/021.png

**Action 2**: `tap 195 622` hit [control: Touch it for another look]
- before it, said happened: yes, Look closer zoomed in. Now I see many small wood tiles and blue motors with little orange wires right up close. The text says each tile tips on its own servo.
- sees: A close view of many small wooden tiles tilted in rows, with blue parts and thin orange wires under them. A button says Touch it for another look.
- would touch: Touch it for another look, to see more of the inside.
- expects: The view changes to show the tiles from another angle.
- screen truth after: {"at": "/piece/kinetic-mirror/", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "2", "view": "stand", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The dark shape is you. A camera in the middle watches, and the tiles tip to match as you move your head.", "scrolled": 0}
- picture after: dale/022.png

**DONE** after 2 actions. 
- said happened: yes, the other look shows the whole mirror close up, with a dark shape in the middle. The text says the dark shape is me, and a camera watches me. I saw the small parts up close and what is in it, so I am done.
- sees: The octagon mirror from the front, close, with tiles in a grid. A dark shape in the middle that the text says is me. A button says Touch it for another look.
- would touch: Nothing more, I looked closely at it.
- expects: Nothing, the task is finished.
- screen truth at the end: {"at": "/piece/kinetic-mirror/", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "2", "view": "stand", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The dark shape is you. A camera in the middle watches, and the tiles tip to match as you move your head.", "scrolled": 0}

## Task 9: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: dale/023.png
Screen truth: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `drag 80 380 300 380` hit [the picture itself]
- before it, said happened: first look
- sees: A small model of a building with a band of light bulbs above the door, showing 17 and an arrow. The label says Moving-letter news sign, Hall 2, 1928. Buttons: Way out, Look closer, Make it dark, Next object. I do not see a button for the back.
- would touch: I would drag my finger across the building to turn it round and see the back.
- expects: The building turns round and I see the back side.
- screen truth after: {"at": "/piece/news-zipper/", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: dale/024.png

**DONE** after 1 actions. 
- said happened: yes, the drag turned it round. The text says You are looking at the back. I can see the back of the building, with the four windows and the black boxes.
- sees: The back of the news building in grey and cream, with dark windows and a black machine on a stand. The text says You are looking at the back. A button says Touch it to turn it.
- would touch: Nothing more, I can see the back, so I am done.
- expects: Nothing, the task is finished.
- screen truth at the end: {"at": "/piece/news-zipper/", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 10: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: dale/025.png
Screen truth: {"at": "/#walk-neon-sign", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look
- sees: A neon sign in Hall 2, showing 23 and 18 in red-orange glowing tubes on a blue frame. The label says Neon sign, Hall 2, tubes shown in 1910. Buttons at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the button on the right, because I have seen enough of this one and want the one after it.
- expects: The next object in the rooms appears.
- screen truth after: {"at": "/#walk-colour-wheel-television", "day": true, "lang": "en", "title": "2 COLOUR-WHEEL TELEVISION Hall 2, Glass and glow · 1940", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: dale/026.png

**DONE** after 1 actions. 
- said happened: yes, Next object took me to the Colour-wheel television in Hall 2, the one after the neon sign. That is what the task asked, so I am done.
- sees: A colour-wheel television in Hall 2, a round wheel of coloured glass in front of a small screen showing a colour test picture. The label says Colour-wheel television, Hall 2, 1940.
- would touch: Nothing more, I went to the next one.
- expects: Nothing, the task is finished.
- screen truth at the end: {"at": "/#walk-colour-wheel-television", "day": true, "lang": "en", "title": "2 COLOUR-WHEEL TELEVISION Hall 2, Glass and glow · 1940", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
