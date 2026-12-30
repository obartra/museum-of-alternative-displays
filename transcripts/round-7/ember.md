# Visitor ember (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: ember/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows many ways to show a picture, from flipping boards to holograms. There is a long hall with old-looking boxes and screens on tables. Hall signs say 2 Glass and Glow and 3 Light. Buttons at the bottom say Find an object, Choose a hall, Language, About this museum, and a big Come in.
- would touch: The big Come in button, to walk in and see things that move.
- expects: I walk into the museum and see the first hall with things to press or look at.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: ember/002.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 250 688` hit [control: Come in]
- before it, said happened: first look at this one. My last thing was saying done, and I did not walk in, so the screen is still the front entrance.
- sees: Same entrance view. A long hall going back, with glass-top tables on both sides holding old-looking machines and boxes. The big Come in button is still at the bottom. The blue and green lines on the floor lead forward into the hall.
- would touch: Come in, the big button, because I want to get inside and walk past things.
- expects: I go into the hall and the view moves forward so I can walk past some of the displays on the tables.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ember/003.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, Come in worked. I am inside Hall 1 now and see the first object, a split-flap board, with a Next object button.
- sees: A black board with white flaps showing numbers, on a grey stand in front of a window. Under it a label says Split-flap board, Hall 1, Mechanics, 1956. Buttons at the bottom say Way out, Look closer, Make it dark, and Next object.
- would touch: Next object, because I want to walk past this and see the next thing.
- expects: The view moves on to a second object in the hall.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ember/004.png

**DONE** after 2 actions. 
- said happened: yes, Next object worked. The view moved from the split-flap board to a second object, the flip-disc display. I have now gone past two things, so I think this is done.
- sees: A flip-disc display: a black screen with yellow dots making numbers, on a stand. A small photo of a man sits on the left, and a label says Flip-disc display, patent applied for. Hall 1, Mechanics, 1960.
- would touch: Nothing more, the task is done.
- expects: The next task comes up.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 3: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: ember/005.png
Screen truth: {"at": "/#walk-stereoscope", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look at this one. The page opened fresh and I am now looking at a different object, a stereoscope in Hall 7, not the flip-disc display.
- sees: A brown old viewer with two pictures on a stand, and a pair of red and blue 3D glasses on a round base. Label says Stereoscope and 3D glasses, Charles Wheatstone, 1838. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, because the task says to go to the one that comes after this one.
- expects: The view moves to the next object in this hall.
- screen truth after: {"at": "/#walk-stereo-glasses", "day": true, "lang": "en", "title": "7 GLASSES THAT PICK AN EYE Hall 7, Depth · 1853", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ember/006.png

**DONE** after 1 actions. 
- said happened: yes, Next object worked. The view moved from the stereoscope to the next object, Glasses that pick an eye, in the same hall. That is the one after it, so I think this is done.
- sees: A wall screen showing a drawn cube with two small pictures of old men on the wall beside it. Label says Glasses that pick an eye, Hall 7, 1853. Text says one screen carries a picture for each eye at once.
- would touch: Nothing more, the task is done.
- expects: The next task comes up.
- screen truth at the end: {"at": "/#walk-stereo-glasses", "day": true, "lang": "en", "title": "7 GLASSES THAT PICK AN EYE Hall 7, Depth · 1853", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 4: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: ember/007.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 242 780` hit [control: Language]
- before it, said happened: first look. The page opened fresh on the museum entrance again, with the English title and the Come in button.
- sees: The museum entrance again, all in English. At the bottom: Find an object, Choose a hall, Language with a globe picture, and About this museum.
- would touch: Language, the globe button, because it is the one that can change the words to Spanish.
- expects: A list of languages opens, and I can pick Spanish from it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: ember/008.png

**Action 2**: `tap 195 476` hit [control: Español]
- before it, said happened: yes, Language opened a list of languages. I can see Español in it.
- sees: A list titled Language. Català, Deutsch, English (selected, dark), Español, Esperanto, Français. A Go back button at the bottom.
- would touch: Español, the Spanish one, because the cousin reads only Spanish.
- expects: The whole page changes to Spanish.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: ember/009.png

**DONE** after 2 actions. 
- said happened: yes, Español worked. The title, the description, the Entrar button and the bottom buttons are all in Spanish now. I only checked this entrance screen, not the rooms, but this screen is all Spanish, so I think this is done.
- sees: The museum entrance with Spanish words: Museo de pantallas alternativas, Entrar, Buscar un objeto, Elegir una sala, Idioma, Sobre el museo.
- would touch: Nothing more, the task is done.
- expects: The next task comes up.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 5: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: ember/010.png
Screen truth: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look. The page opened fresh and I am looking at a Plasma display panel in Hall 2, a computer screen with an orange graph.
- sees: A beige old computer with an orange-lit screen showing a graph and the time 03:04:35. Label says Plasma display panel, Hall 2, 1964. The text under it talks about tiny gas cells in glass.
- would touch: Look closer, the button on the bottom left, because I want to see the small parts up close.
- expects: The picture zooms in so I can see the tiny glowing cells on the screen.
- screen truth after: {"at": "/piece/plasma-panel/", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "2", "view": "dots", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Each dot is one gas cell between two sheets of glass. A lit cell is a small neon sign.", "scrolled": 0}
- picture after: ember/011.png

**DONE** after 1 actions. 
- said happened: yes, Look closer worked. The picture zoomed in so close that I can see single orange dots in a grid, and the text says each dot is one gas cell. I can see the small part really well, so I think this is done.
- sees: Very close view of orange dots lit up in a dark grid, forming a shape like letters or a curve. Text says each dot is one gas cell between two sheets of glass. Buttons: Step back, Look closer, Make it dark, Next object, and a Touch it to turn it prompt.
- would touch: Nothing more, the task is done.
- expects: The next task comes up.
- screen truth at the end: {"at": "/piece/plasma-panel/", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "2", "view": "dots", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Each dot is one gas cell between two sheets of glass. A lit cell is a small neon sign.", "scrolled": 0}

## Task 6: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: ember/012.png
Screen truth: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look. The page opened fresh on another object, a Kinetic mirror in Hall 1, not the first page.
- sees: A wooden octagon with a tilted mirror pattern on a stand, in a hall. Label says Kinetic mirror, Hall 1, Mechanics, 1999. Text says a camera watches you and motors tilt pieces of wood. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the button on the bottom left, because it is the one that leads out of the hall and back to the start.
- expects: I leave the hall and I am back at the museum entrance with the Come in button.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ember/013.png

**DONE** after 1 actions. 
- said happened: yes, Way out worked. I left the hall and I am back on the museum entrance page with the Come in button, the same as the very first page. So I think this is done.
- sees: The museum entrance again, in English, with the title Museum of Alternative Displays and the Come in button at the bottom.
- would touch: Nothing more, the task is done.
- expects: The next task comes up.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 7: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: ember/014.png
Screen truth: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `drag 120 330 280 330` hit [the picture itself]
- before it, said happened: first look. The page opened fresh on a Mechanical television in Hall 1, a grey round disc with a small screen and some faces on the wall.
- sees: A round grey disc with holes in a spiral, on a stand, with a small brown box with a screen showing 03 05. Label says Mechanical television, Paul Nipkow, 1926. Faces of old men on the wall, and the text talks about a spinning disc.
- would touch: The disc itself, by sliding my finger across it, because I want to spin it around and see the back, like pressing on things to see what they do.
- expects: The television turns around so I can see its back side.
- screen truth after: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: ember/015.png

**DONE** after 1 actions. 
- said happened: yes, the drag worked. The television turned and the text says You are looking at the back. So I can see its back side, and I think this is done.
- sees: The back of the Mechanical television: the grey disc with holes, a black pole, red wires, and an orange base. Text says You are looking at the back.
- would touch: Nothing more, the task is done.
- expects: The next task comes up.
- screen truth at the end: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: ember/016.png
Screen truth: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look. The page opened fresh on the Eidophor in Hall 4, a machine with a projector and a screen with a clock.
- sees: A grey machine with a glass dome and a black tower, and a small screen showing 03:05:40. Label says Eidophor, Fritz Fischer, 1939. Text says it is a television projector bright enough for a cinema screen. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the bottom left button, because I want to get back to the front page where I came in.
- expects: I leave Hall 4 and come back to the front page of the museum with Come in.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ember/017.png

**DONE** after 1 actions. 
- said happened: yes, Way out worked. I am back on the front page of the museum with Come in, the same page I saw first. So I think this is done.
- sees: The museum front page in English, with the title Museum of Alternative Displays and the Come in button.
- would touch: Nothing more, the task is done.
- expects: The next task comes up.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 9: find by name
Asked: A friend told you this museum has the magic lantern. You want to see it. Get to it.
First picture: ember/018.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look. The page opened fresh on the museum front page with Come in.
- sees: The museum front page in English. At the bottom: Find an object with a magnifying glass, Choose a hall, Language, About this museum.
- would touch: Find an object, the magnifying glass on the bottom left, because I want to type in magic lantern and find it fast.
- expects: A search box opens where I can type a name and look for the magic lantern.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ember/019.png

**Action 2**: `type magic lantern` hit [None]
- before it, said happened: yes, Find an object opened a search screen with a box that says Type a name, and a list of objects below.
- sees: A page called Find an object. A box that says Type a name, with the cursor in it, then a list: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, with pictures.
- would touch: The Type a name box, so I can type magic lantern.
- expects: The keyboard comes up and I can type the name.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ember/020.png

**Action 3**: `tap 245 255` hit [control: Magic lantern]
- before it, said happened: yes, the text went into the box and one result came up: Magic lantern, with a picture.
- sees: A search page with magic lantern typed in the box. One result below with a picture of a small box with a light on a table. The name says Magic lantern.
- would touch: The Magic lantern result, to go to it.
- expects: The museum takes me to the magic lantern so I can see it.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: ember/021.png

**DONE** after 3 actions. 
- said happened: yes, the search took me to the Magic lantern in Hall 4. I can see it, so I think this is done.
- sees: A black box lamp with a lens on a small wooden table, and a painted glass picture on a stand showing a tower with a bright glow. Label says Magic lantern, Christiaan Huygens, by 1659. Text: a lamp, a picture painted on glass and a lens throw a large picture on the wall.
- would touch: Nothing more, the task is done.
- expects: The next task comes up.
- screen truth at the end: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: ember/022.png
Screen truth: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: first look. The page opened fresh on a Moving-letter news sign in Hall 2, a small building with a band of lights showing 16.
- sees: A cream building with a lit sign band showing the number 16 in lights. Label says Moving-letter news sign, Francis E. J. Wilde, 1928. Bottom buttons: Way out, Look closer, Make it dark with a moon picture, Next object.
- would touch: Make it dark, the moon button, because I want to see how it looks at night with no daylight.
- expects: The room gets dark so the lights of the sign show up brighter.
- screen truth after: {"at": "/#walk-news-zipper", "day": false, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ember/023.png

**DONE** after 1 actions. 
- said happened: yes, Make it dark worked. The room went dark, like night, and the sign's lights show up brighter. The button now says Make it light. I found out how it looks at night, so I think this is done.
- sees: The news sign at night: a dark blue sky and dark buildings, the sign band glowing with the numbers 13:06. Buttons now say Make it light, and the bottom buttons are Way out, Look closer, Make it light, Next object.
- would touch: Nothing more, the task is done.
- expects: The next task comes up, or the museum says THE END.
- screen truth at the end: {"at": "/#walk-news-zipper", "day": false, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
