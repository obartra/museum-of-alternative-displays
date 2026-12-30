# Visitor sorrel (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: sorrel/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It says it shows the many ways to show a picture, from flipping boards to holograms. There is a picture of a hallway with display cases and a Come in button, and buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing yet, I can read it and I understand it is a museum I can walk into. I would look at the Come in button to start, but the task says I just need to tell you what it is, so I would stop here.
- expects: Nothing happens, I just understand the task is done.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: sorrel/002.png
Screen truth: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 143 805` hit [control: Look closer]
- before it, said happened: first look
- sees: A wooden box frame showing an upside-down picture of a town. Yellow sign at top says Camera Obscura, Hall 4, Light valves, about 300 BCE. Text below says a small hole in the wall of a dark room lets in light. Bottom buttons: Way out, Look closer, Make it dark, Next object. I cannot see the back of it from here.
- would touch: Look closer, at the bottom, the second button. I think it may let me see the thing more closely, maybe from another side.
- expects: A closer view of the camera obscura, maybe with a picture of its back or a new view.
- screen truth after: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "2", "view": "hole", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "A brass disc turns between a small hole and a lens. The lens has the wider opening, so it lets in more light.", "scrolled": 0}
- picture after: sorrel/003.png

**Action 2**: `tap 190 300` hit [the picture itself]
- before it, said happened: partly. The button took me closer, and now I see a brass round disc with a small hole and a lens, from the side. It looks like the back of the box, but I am not sure it is the back.
- sees: A close view of a brass round disc, a small hole and a lens on a dark panel with wood at the edge. A bubble says Touch it to turn it. Bottom buttons: Step back, Look closer, Make it dark, Next object.
- would touch: The brass disc, because the bubble says to touch it to turn it, and I want to see if the back changes.
- expects: The brass disc turns and I see a different part of the device.
- screen truth after: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: sorrel/004.png

**DONE** after 2 actions. 
- said happened: yes. The screen now says You are looking at the back, and I can see the back of the wooden box with a round brass disc in the middle. That is what I was asked to find.
- sees: The back of a wooden box with a brass round disc in a dark square plate. Under the picture the words say You are looking at the back.
- would touch: Nothing more. I have found the back, so I would stop here.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 3: find by name
Asked: A friend told you this museum has the magic lantern. You want to see it. Get to it.
First picture: sorrel/005.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 95 740` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum front page again, with Come in in the middle and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum. I want the magic lantern, and the word object sounds like it could find it by name.
- would touch: Find an object, the top left button, because I want to look for the magic lantern by name.
- expects: A search box or list of objects where I can look for the magic lantern.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: sorrel/006.png

**Action 2**: `type magic lantern` hit [None]
- before it, said happened: yes. The Find an object page opened. There is a box that says Type a name, and it has an orange outline, so it looks ready for typing.
- sees: A page called Find an object. A box says Type a name, and under it is a list: Split-flap board, Flip-disc display, Water curtain display, and more I cannot see. A Go back button at the bottom.
- would touch: The Type a name box, because it is already highlighted, and I want to type magic lantern in it.
- expects: The letters I type appear in the box, and the list may narrow to the magic lantern.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: sorrel/007.png

**Action 3**: `tap 190 320` hit [control: Magic lantern]
- before it, said happened: yes. The words magic lantern are in the box, and the list now shows one item, Magic lantern, with a small picture.
- sees: The box says magic lantern. Below it, one item called Magic lantern with a small picture of a gold frame on a table. A Go back button at the bottom.
- would touch: The Magic lantern item, the big box under the search, because that is the one I want.
- expects: The magic lantern page opens, or takes me to where it is in the museum.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: sorrel/008.png

**DONE** after 3 actions. 
- said happened: yes. The screen now shows the Magic lantern, Hall 4, Light valves, by 1659. There is a small lamp on a table in a dark room with a picture on the wall. That is what my friend said I would find.
- sees: A picture of a Magic lantern display: a black lamp box on a small wooden table, with a picture on the wall behind. A yellow sign says Magic lantern, Christiaan Huygens, by 1659. Text under the picture says a lamp, a picture painted on glass and a lens throw a large picture on the wall.
- would touch: Nothing more. I have got to the magic lantern, so I would stop here.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 4: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: sorrel/009.png
Screen truth: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 330 805` hit [control: Next object]
- before it, said happened: first look
- sees: A sign at top says Mechanical television, Hall 1, Mechanics, 1926. There is a round spinning disc with holes and a small screen on the right. Text says early television was mechanical, with a spinning disc with a spiral of holes. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the black button at the bottom right, because the task says to go to the one that comes after.
- expects: The next object in the museum comes up, after the magic lantern.
- screen truth after: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sorrel/010.png

**DONE** after 1 actions. 
- said happened: yes. I tapped Next object and now I am on Kinetic mirror, Hall 1, Mechanics, 1999. The one I was looking at before is behind me now.
- sees: A square-ish frame with a picture of a person made of many small wood pieces, in front of mountains. Sign says Kinetic mirror, Hall 1, Mechanics, 1999. Text says a camera watches you and motors tilt pieces of wood.
- would touch: Nothing more. This is the one that comes after, so I would stop here.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 5: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: sorrel/011.png
Screen truth: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 45 805` hit [control: Way out]
- before it, said happened: first look
- sees: A flip-disc display showing 02:57 in yellow dots, Hall 1, Mechanics, 1960. Text says a pulse of magnetism flips each small disc on the board. Bottom buttons: Way out, Look closer, Make it dark, Next object. The front page had a Come in button and four buttons at the bottom, and I don't see that page here.
- would touch: Way out, the bottom left button, because it sounds like it takes me out of this room and back toward the entrance.
- expects: I go back out of the hall to the museum's front page with the Come in button.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sorrel/012.png

**DONE** after 1 actions. 
- said happened: yes. The Way out button took me back to the front page of the Museum of Alternative Displays, with the Come in button and the four buttons at the bottom.
- sees: The front page of the museum again, with the title Museum of Alternative Displays, a hallway picture, and the Come in button. Buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing more, I am back on the front page, so I would stop here.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 6: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: sorrel/013.png
Screen truth: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 245 805` hit [control: Make it dark]
- before it, said happened: first look
- sees: Plasma display panel, Hall 2, Glass and glow, 1964. A small glowing orange screen on an old-looking computer desk, with a graph on it. Text says two sheets of glass hold a grid of tiny gas cells, and each lit cell glows like a neon sign. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Make it dark, the third button at the bottom, because the task says how it looks at night when no daylight comes in.
- expects: The room goes dark, and I can see how the display glows at night.
- screen truth after: {"at": "/#walk-plasma-panel", "day": false, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sorrel/014.png

**DONE** after 1 actions. 
- said happened: yes. The room went dark, the sky is night blue, and the plasma display glows orange on its own. The button now says Make it light, so I think this is how it looks at night.
- sees: The same plasma display panel, but the room is dark blue and the orange screen glows brightly. Bottom button now says Make it light.
- would touch: Nothing more. I have seen how it looks at night, so I would stop here.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/#walk-plasma-panel", "day": false, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 7: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: sorrel/015.png
Screen truth: {"at": "/#walk-swept-volume", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 45 805` hit [control: Way out]
- before it, said happened: first look
- sees: Swept-volume display, Hall 6, Mid-air, 1961. A round glass dome on a black base, with small pictures of people around it. Text says a screen spins through a volume of space. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the bottom left button, because it is the one that took me back to the front page last time.
- expects: I return to the front page of the museum, with the Come in button.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sorrel/016.png

**DONE** after 1 actions. 
- said happened: yes. The Way out button brought me back to the front page of the Museum of Alternative Displays, with the Come in button.
- sees: The museum front page, with the title Museum of Alternative Displays and the hallway picture. Buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing more. I am back on the very first page, so I would stop here.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 8: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: sorrel/017.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 675` hit [control: Come in]
- before it, said happened: first look
- sees: The museum front page with a hallway picture, a Come in button in the middle, and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: Come in, the black button in the middle of the picture, because it should take me inside the museum to walk through the rooms.
- expects: I walk into the museum and see the first room with objects along the way.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sorrel/018.png

**Action 2**: `tap 330 805` hit [control: Next object]
- before it, said happened: yes. Come in took me into the museum, and the first thing I see is the Split-flap board, Hall 1, Mechanics, 1956. That is one thing I have gone past.
- sees: Split-flap board, Hall 1, Mechanics, 1956. A black board showing the numbers 025814 in white flaps. Text says a drum of hinged flaps sits at every position on the board. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the bottom right button, to go on to the next thing in the museum, as on a real visit.
- expects: The next object in the museum comes up, so I have now passed two things.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sorrel/019.png

**DONE** after 2 actions. 
- said happened: yes. Next object took me to the Flip-disc display, Hall 1, Mechanics, 1960. That makes two things I have gone past in the museum, as the task asked.
- sees: Flip-disc display, Hall 1, Mechanics, 1960. Yellow dots show 02:58 on a black board. Text says a pulse of magnetism flips each small disc on the board.
- would touch: Nothing more. I have walked past two things, so I would stop here.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: sorrel/020.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 95 805` hit [control: Language]
- before it, said happened: first look
- sees: The museum front page in English, with buttons at the bottom: Find an object, Choose a hall, Language, About this museum. I think Language is where I can change the words to Spanish.
- would touch: Language, the bottom left button, because it should let me pick Spanish.
- expects: A list of languages opens, and I can pick Spanish.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: sorrel/021.png

**Action 2**: `tap 190 660` hit [control: Español]
- before it, said happened: yes. The Language page opened with a list: Català, Deutsch, English, Español. I can read Español clearly.
- sees: A Language page with a list of languages: Català, Deutsch, English (highlighted in black), and Español, with a Go back button at the bottom.
- would touch: Español, the fourth box, because that is Spanish, which my cousin reads.
- expects: The museum switches to Spanish words.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: sorrel/022.png

**DONE** after 2 actions. 
- said happened: yes. The whole museum page is now in Spanish: the title says Museo de pantallas alternativas, and the buttons say Buscar un objeto, Elegir una sala, Idioma, Sobre el museo, and Entrar.
- sees: The museum front page now fully in Spanish: title Museo de pantallas alternativas, a description, a hallway picture, an Entrar button, and four buttons: Buscar un objeto, Elegir una sala, Idioma, Sobre el museo.
- would touch: Nothing more. The whole thing is in Spanish now, so I would stop here.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 10: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: sorrel/023.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 143 805` hit [control: Look closer]
- before it, said happened: first look
- sees: Nixie tube, Hall 2, Glass and glow, 1955. Six glowing orange numbers in glass tubes on a wooden base. Text says ten numerals etched from thin sheet metal sit one behind another in neon gas. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Look closer, the second button at the bottom, because I want to see a small part of it close up, like with my nose against it.
- expects: A close-up view of the tubes, where I can see the small parts inside.
- screen truth after: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "2", "view": "stack", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.", "scrolled": 0}
- picture after: sorrel/024.png

**DONE** after 1 actions. 
- said happened: yes. Look closer showed me inside the tube up close. I can see a fine mesh with shapes stacked inside, and orange glow. The text says ten shaped cathodes are stacked inside a mesh anode.
- sees: A close-up of a fine mesh with a pattern of small hexagons, with orange glow and thin shapes inside. A bubble says Touch it to turn it. Text says ten shaped cathodes are stacked front to back inside a mesh anode.
- would touch: Nothing more. I have seen one small part really close and what is inside it, so I would stop here.
- expects: Nothing more happens, the task is finished.
- screen truth at the end: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "2", "view": "stack", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.", "scrolled": 0}
