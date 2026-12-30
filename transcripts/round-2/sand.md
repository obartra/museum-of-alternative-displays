# Visitor sand (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: sand/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: A museum website called Museum of Alternative Displays. A 3D hallway of display cases with a title and a dark Come in button on the picture. Along the bottom are four buttons: Find an object, Choose a hall, Language, About this museum. I can't see a focus outline yet, so I can't tell where I am.
- would touch: The Come in button, but I want to know where the keyboard focus is first, so I'll Tab into the page and look for the outline.
- expects: Focus moves to the first control and a visible outline appears around it.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sand/002.png

**DONE** after 1 actions. 
- said happened: yes. Tab put a clear orange outline around Come in, so I can see where I am. I now know this is a museum website with a 3D hallway, and I can get around with the four bottom buttons or Come in.
- sees: The Museum of Alternative Displays. A 3D hallway of old and new display boards, with a short description. Four buttons at the bottom: Find an object, Choose a hall, Language, About this museum. Come in is focused with an orange outline.
- would touch: Nothing more is needed for this task. I've seen what the place is and what I can do, so I'm finished with it.
- expects: The next task starts.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: sand/003.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The same museum start page, fresh, with no outline on any control. Come in is in the middle of the picture. The four bottom buttons are Find an object, Choose a hall, Language and About this museum. The page is in English.
- would touch: The Language button, because it's the one labelled Language. I'll reach it with the keyboard and look for the outline first.
- expects: Tab moves focus to the next control, with an outline showing where it landed.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sand/004.png

**Action 2**: `key Tab` hit [Find an object]
- before it, said happened: yes, partly. The outline went to Come in, which is the first control in the page, not to the bottom buttons. I can see it moved, so I know where I am.
- sees: The same start page. The orange outline is on Come in, the first control. The four bottom buttons are still unfocused.
- would touch: The Language button at the bottom. Tab should move me along the row to it, one control at a time, so I'll keep pressing Tab and watch the outline.
- expects: Focus moves to Find an object, the next control after Come in, with an outline around it.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sand/005.png

**Action 3**: `key Tab 2` hit [Language]
- before it, said happened: yes. Focus moved to Find an object, the first bottom button, and the outline is clear. Language is two buttons further along.
- sees: The start page with the outline on Find an object, the first of the four bottom buttons. Choose a hall, Language and About this museum sit to its right in the same row.
- would touch: Language. It's two steps to the right, so I'll press Tab twice.
- expects: Focus moves past Choose a hall and lands on Language, with an outline around it.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sand/006.png

**Action 4**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes. Two Tabs landed on Language, and the outline shows it.
- sees: Focus is on the Language button, the third of the bottom buttons, with a globe icon. The rest of the page is unchanged and still in English.
- would touch: Language. Pressing Enter should open the language choice, which is what I want for my cousin.
- expects: A list of languages opens, and Spanish should be one of them.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: sand/007.png

**Action 5**: `key Tab` hit [Català]
- before it, said happened: yes, partly. The Language list opened. The outline is on the title LANGUAGE at the top, not on a language, so I'm not on a choice yet.
- sees: A Language page with a list: Català, Deutsch, English (dark, probably the current one), Español, and one more below the fold. A Go back button sits at the bottom. The outline is on the heading LANGUAGE.
- would touch: Español, since that's what my cousin reads. I'll Tab down to the choices first and watch the outline, rather than guessing how many steps it is.
- expects: Focus moves from the heading to Català, the first language choice, with an outline on it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: sand/008.png

**Action 6**: `key Tab 3` hit [Español]
- before it, said happened: yes. The outline is now on Català, the first language choice. Español is three choices further down: Deutsch, English, then Español.
- sees: The Language list with the outline on Català. Deutsch and English follow, English is dark, and Español is below, with its label in Spanish. Go back is at the bottom.
- would touch: Español. I'll press Tab three times to reach it, then check the outline is on Español before pressing Enter.
- expects: Focus moves down through Deutsch and English and lands on Español, with an outline around it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: sand/009.png

**Action 7**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes. The outline is on Español, the fourth choice. Three Tabs landed where I wanted.
- sees: The Language list with the outline on Español. English is still dark, which probably means it's the current language. Español is labelled in Spanish and sits below it.
- would touch: Español. Pressing Enter should choose it and switch the whole site into Spanish.
- expects: The site changes to Spanish, with Español or Spanish labels across the page.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: sand/010.png

**DONE** after 7 actions. 
- said happened: yes. Enter chose Español and the whole page switched to Spanish: the title, the description, the buttons (Buscar un objeto, Elegir una sala, Idioma, Sobre el museo) and Entrar. Focus moved to the title, so I can't see the outline on a button any more, but the page is fully in Spanish, which is what my cousin needs.
- sees: The start page in Spanish. MUSEO DE PANTALLAS ALTERNATIVAS is the heading, with the outline around it. The description is in Spanish, Entrar is on the Come in button, and the four bottom buttons are in Spanish too. The hall sign reads VIDRIO Y BRILLO.
- would touch: Nothing more. The whole thing is in Spanish, so I'm done with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 3: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: sand/011.png
Screen truth: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A museum object view: a 1964 plasma display panel shown as an old classroom terminal with an orange screen. Heading reads PLASMA DISPLAY PANEL, Hall 2. Text on the right explains it. The bottom buttons are Way out, Look closer, Make it dark, and Next object. At the top is Step up to it. I can't see any control that says back or turn around.
- would touch: The object itself on the screen. There's no button for the back, so I'll first find the controls with the keyboard. Tab should show me the outline.
- expects: Focus moves to the first control and shows an outline.
- screen truth after: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/012.png

**Action 2**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes. The outline is on Step up to it at the top of the picture, the first control. I can see where I am now.
- sees: The same object, with the outline on Step up to it. The screen shows a clock and a small graph, and the monitor is seen from the front. The right panel is about the front and how it works.
- would touch: Step up to it. It sounds like it moves me up to the object, and I hope that will let me look at the back.
- expects: The view changes, so I can get closer to the object or walk round it.
- screen truth after: {"at": "/piece/plasma-panel/", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: sand/013.png

**Action 3**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes. The view moved up close to the monitor. The outline is now on a new button, Touch it to turn it, and the bottom bar changed to Step back, Look closer, Make it dark, Next object.
- sees: The monitor, closer up, still from the front. The button over the bottom of the screen reads Touch it to turn it, with the outline on it. The sign says PLASMA DISPLAY PANEL. The bottom bar now has Step back in place of Way out.
- would touch: Touch it to turn it. That sounds like it turns the object round, and it's the only thing here that could show the back.
- expects: The monitor rotates, and I see its back or side.
- screen truth after: {"at": "/piece/plasma-panel/", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: sand/014.png

**DONE** after 3 actions. 
- said happened: yes. Enter turned it, and the panel now says You are looking at the back. I can see the back of the monitor with its vents, two cables and the plate, so that answers the question.
- sees: The back of the cream-coloured monitor, with a round vent, a small port and two black cables on the plate. A line above the panel reads You are looking at the back. The Touch it to turn it button is still there.
- would touch: Nothing more. I've seen the back, so I'm done with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "/piece/plasma-panel/", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 4: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: sand/015.png
Screen truth: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A new object: a Refreshable Braille Display, a grey device with braille cells, shown from the front. The heading says Hall 1, Mechanics. The bottom buttons are Way out, Look closer, Make it dark and Next object, and Step up to it is at the top. The description says the display is read by touch.
- would touch: Look closer, since that's what it says it does, and it's the one that would let me see a small part close up. First I'll Tab to find the outline and make sure I press the right control.
- expects: Focus moves to the first control, Step up to it, and shows an outline.
- screen truth after: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/016.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: yes. The outline is on Step up to it at the top, the first control. Look closer is in the bottom row, so I need to move through a few controls to reach it.
- sees: The braille display from the front, with the outline on Step up to it at the top. The bottom row reads Way out, Look closer, Make it dark, Next object.
- would touch: Look closer in the bottom row, as it's the one that says it looks closer. I'll Tab one step at a time and watch the outline.
- expects: Focus moves to the next control, which should be Way out or Look closer, with an outline around it.
- screen truth after: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/017.png

**Action 3**: `key Tab` hit [Look closer]
- before it, said happened: yes. The outline moved to Way out, the first bottom button. Look closer is one step to the right.
- sees: The braille display with the outline on Way out, the first of the bottom buttons. Look closer, Make it dark and Next object are in the row to its right.
- would touch: Look closer, which is one step to the right of Way out. I'll press Tab once more.
- expects: Focus moves to Look closer, with an outline around it.
- screen truth after: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/018.png

**Action 4**: `key Enter` hit [Look closer]
- before it, said happened: yes. The outline is on Look closer now.
- sees: The braille display from the front, with the outline on Look closer, the second of the bottom buttons. It has a magnifier icon.
- would touch: Look closer. Pressing Enter should zoom in, so I can see the pins and cells up close, which is what I wanted.
- expects: The view zooms in towards the display, so the small parts and pins are visible.
- screen truth after: {"at": "/piece/braille-display/", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "2", "view": "cell", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The last cell, taken out and enlarged. A strip of piezo crystal bends under each dot and lifts its pin.", "scrolled": 0}
- picture after: sand/019.png

**DONE** after 4 actions. 
- said happened: yes. Look closer zoomed in so the pins and the cell are large on the screen. The panel says the last cell, taken out and enlarged, and the pins rising through the black plate are clearly visible. That's the close look I wanted.
- sees: A close-up of the braille cell: a green circuit board on the left, a row of white pins rising through a black plate, and thin strips under them. The panel reads The last cell, taken out and enlarged. The outline is still on Look closer, with Touch it for another look above the bottom bar.
- would touch: Nothing more. I can see the small parts up close, so I'm done with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "/piece/braille-display/", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "2", "view": "cell", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The last cell, taken out and enlarged. A strip of piezo crystal bends under each dot and lifts its pin.", "scrolled": 0}

## Task 5: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: sand/020.png
Screen truth: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A Kinetic Mirror, a wooden octagon of tiles showing a head and shoulders, from the front. Heading: Hall 1, Mechanics, 1999. The bottom buttons are Way out, Look closer, Make it dark and Next object, with Step up to it at the top. The one that comes after this one should be Next object, the dark button on the right.
- would touch: Next object, on the far right of the bottom row. I'll Tab across to it and check the outline is on it before pressing Enter.
- expects: Focus moves to the first control, Step up to it, with an outline around it.
- screen truth after: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/021.png

**Action 2**: `key Tab 4` hit [Next object]
- before it, said happened: yes. The outline is on Step up to it, the first control. Next object is four steps along, past Way out, Look closer and Make it dark.
- sees: The Kinetic Mirror with the outline on Step up to it at the top. The bottom row reads Way out, Look closer, Make it dark and Next object, and Next object is on the far right.
- would touch: Next object, the far right button. Four Tabs should get me there, so I'll press Tab four times.
- expects: Focus moves along the bottom row and lands on Next object, with an outline around it.
- screen truth after: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/022.png

**Action 3**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is on Next object at the far right of the bottom row.
- sees: The Kinetic Mirror, with the outline on Next object, the dark button on the far right. Its label is white and it has an arrow.
- would touch: Next object. That's the one that moves to the object after this one, so I'll press Enter.
- expects: The view changes to the next object in the museum, with its own name and description.
- screen truth after: {"at": "/#walk-shape-display", "day": true, "lang": "en", "title": "1 SHAPE DISPLAY Hall 1, Mechanics · 2013", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/023.png

**DONE** after 3 actions. 
- said happened: yes. Next object moved me to the Shape Display, Hall 1, Mechanics, 2013, which is the one after the Kinetic Mirror. The name and description changed, so the move worked.
- sees: The Shape Display: a black table with red pins rising in a frame, and the panel reads Hall 1, Mechanics, 2013. The outline is still on Next object at the bottom right.
- would touch: Nothing more. I've gone on to the next object, so I'm done with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "/#walk-shape-display", "day": true, "lang": "en", "title": "1 SHAPE DISPLAY Hall 1, Mechanics · 2013", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 6: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: sand/024.png
Screen truth: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A Magic Lantern object view, Hall 4, Light valves, 1659, with the Step up to it button at the top and Way out, Look closer, Make it dark and Next object at the bottom. I'm inside a hall with exhibits, not on the first page, so I need a way back out. Way out is the first bottom button, and it's the one that should lead back to the start.
- would touch: Way out, the first bottom button, since it says it takes me out of the exhibit. I'll Tab to it and check the outline first.
- expects: Focus moves to Step up to it, with an outline around it.
- screen truth after: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/025.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: yes. The outline is on Step up to it at the top, the first control. Way out is in the bottom row, one row down from here.
- sees: The Magic Lantern with the outline on Step up to it at the top. The bottom row reads Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the first bottom button. I need to move past Step up to it to reach it, so I'll Tab once more.
- expects: Focus moves to Way out, with an outline around it.
- screen truth after: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/026.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is on Way out, the first bottom button.
- sees: The Magic Lantern with the outline on Way out at the bottom left. The button has an exit arrow icon.
- would touch: Way out. Pressing Enter should take me out of this object and back toward the museum.
- expects: The view leaves the object and goes back to the hall or the first page.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sand/027.png

**DONE** after 3 actions. 
- said happened: yes. Way out took me back to the very first page, the museum's start screen with Come in and the four bottom buttons. The outline is on the title, so I know I'm there.
- sees: The museum's first page, in English: the title MUSEUM OF ALTERNATIVE DISPLAYS, with the outline around it, the description, Come in, and the buttons Find an object, Choose a hall, Language and About this museum.
- would touch: Nothing more. I'm back on the very first page, so I'm done with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 7: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: sand/028.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The museum's start page, fresh, with no outline. Come in sits on the floor of the hallway picture, and the four bottom buttons are Find an object, Choose a hall, Language and About this museum.
- would touch: Come in, since it's the way into the rooms. I'll Tab to it first to see the outline.
- expects: Focus moves to Come in, the first control, with an outline around it.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sand/029.png

**Action 2**: `key Enter` hit [1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956]
- before it, said happened: yes. The outline is on Come in, the first control, so I know where I am.
- sees: The start page with the outline on Come in, the arrow button over the hallway floor. The hallway of display cases goes away from me, with signs for the halls.
- would touch: Come in. Pressing Enter should take me into the rooms, so I can walk past the exhibits.
- expects: The view moves into the hall and the display cases come closer.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/030.png

**Action 3**: `key Tab` hit [Step up to it]
- before it, said happened: yes. Come in took me into the hall, and I'm now at the first object, the Split-Flap Board, Hall 1, Mechanics, 1956. The outline is on its title card on the right.
- sees: The split-flap board: a black board with flaps showing 2 2 1 2 2 3 in white. The title card on the right has the outline and reads Split-flap board, Hall 1, 1956. Step up to it is at the top, and Next object is at the bottom right.
- would touch: Next object, to move past this one to the next thing. I'll Tab forward to it and check the outline is on it first.
- expects: Focus moves on from the title card to the next control, with an outline on it.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/031.png

**Action 4**: `key Tab 4` hit [Next object]
- before it, said happened: yes. The outline is on Step up to it at the top, the first control. Next object is four steps along the bottom row.
- sees: The split-flap board, now showing 2 2 1 2 3 4 as the seconds change. The outline is on Step up to it. The bottom row reads Way out, Look closer, Make it dark and Next object.
- would touch: Next object. Four Tabs should reach it, and then Enter takes me on to the next thing in the hall.
- expects: Focus lands on Next object, with an outline around it.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/032.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is on Next object at the bottom right.
- sees: The split-flap board with the outline on Next object, the far right button in the bottom row.
- would touch: Next object. That takes me past the board to the next thing in the hall.
- expects: The view moves on to the next object, with a new name and description.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/033.png

**Action 6**: `key Enter` hit [Next object]
- before it, said happened: yes. I've moved past the Split-Flap Board, and now I'm at the Flip-Disc Display, Hall 1, Mechanics. The outline is still on Next object. That's one thing passed, and the task asks for at least two.
- sees: The Flip-Disc Display: a black panel of yellow discs showing a clock time, with a portrait on the left and the sign 1 MECHANICS behind it. The outline is on Next object at the bottom right.
- would touch: Next object again, to go past the Flip-Disc Display too. That makes two things passed.
- expects: The view moves to the next object in the hall.
- screen truth after: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/034.png

**DONE** after 6 actions. 
- said happened: yes. I've now gone past the Split-Flap Board and the Flip-Disc Display, and I'm at the Water Curtain Display, Hall 1, Mechanics. That's two things passed, so the task asks for no more. The outline is still on Next object.
- sees: The Water Curtain Display: a frame with a row of valves over a basin, and the title card on the right. Next object is outlined at the bottom right.
- would touch: Nothing more. I've walked through the hall past two exhibits, so I'm done with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: sand/035.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A Head-Mounted Display, Hall 7, Depth, 1968, shown as a black headset on a cream stand, with a small lens and screen beside it. Step up to it is at the top. The bottom row reads Way out, Look closer, Make it dark and Next object. Make it dark is the one for seeing it at night, when no daylight comes in.
- would touch: Make it dark, the third bottom button. I'll Tab to it, checking the outline on each step.
- expects: Focus moves to Step up to it at the top, with an outline around it.
- screen truth after: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/036.png

**Action 2**: `key Tab 3` hit [Make it dark]
- before it, said happened: yes. The outline is on Step up to it at the top, the first control. Make it dark is three steps along the bottom row.
- sees: The Head-Mounted Display with the outline on Step up to it. The bottom row reads Way out, Look closer, Make it dark and Next object.
- would touch: Make it dark, three Tabs away along the bottom row. I'll press Tab three times.
- expects: Focus lands on Make it dark, with an outline around it.
- screen truth after: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/037.png

**Action 3**: `key Enter` hit [Make it light]
- before it, said happened: yes. The outline is on Make it dark, the third bottom button.
- sees: The Head-Mounted Display with the outline on Make it dark, which has a moon icon. Its label is in the bottom row between Look closer and Next object.
- would touch: Make it dark. That's the one that switches the daylight off, so I can see how it looks at night.
- expects: The room goes dark, so I can see the display the way it looks at night.
- screen truth after: {"at": "/#walk-head-mounted", "day": false, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/038.png

**DONE** after 3 actions. 
- said happened: yes. The room went dark. The screen of the Head-Mounted Display is the only bright thing, and the button now reads Make it light. That's how it looks at night, so I'm done.
- sees: The Head-Mounted Display in a dark blue room. Only the small lit screen by the lens glows, and the rest is dim. The button under the outline now reads Make it light, with a sun icon.
- would touch: Nothing more. I've seen how it looks with no daylight, so I'm done with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "/#walk-head-mounted", "day": false, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: find by name
Asked: A friend told you this museum has a neon sign. You want to see it. Get to it.
First picture: sand/039.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The museum start page, fresh, with no outline. The bottom row has Find an object, Choose a hall, Language and About this museum. A friend said there's a neon sign somewhere, and I don't see one on this page.
- would touch: Find an object, the first bottom button, since it looks like a search where I could type neon. I'll Tab to it and check the outline first.
- expects: Focus moves to Come in, the first control, with an outline around it.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sand/040.png

**Action 2**: `key Tab` hit [Find an object]
- before it, said happened: yes. The outline is on Come in, the first control. Find an object is the next one along.
- sees: The start page with the outline on Come in. The bottom row is Find an object, Choose a hall, Language and About this museum. The hallway behind shows a sign reading 2 GLASS AND GLOW.
- would touch: Find an object, the next control after Come in. I'll press Tab once more.
- expects: Focus moves to Find an object, with an outline around it.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sand/041.png

**Action 3**: `key Enter` hit [INPUT]
- before it, said happened: yes. The outline is on Find an object, the first bottom button. It's the search, so I'll open it and type neon.
- sees: The start page with the outline on Find an object, the magnifier button in the bottom left.
- would touch: Find an object. Enter should open the search, where I can type neon to find the sign.
- expects: A search box opens where I can type.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: sand/042.png

**Action 4**: `type neon` hit [INPUT]
- before it, said happened: yes. The search page opened and the outline is in the Type a name box, so I can type.
- sees: The Find an object page. A Type a name box with the outline in it, and a list of objects below with pictures: Split-flap board, Flip-disc display, and more further down. Go back is at the bottom.
- would touch: The Type a name box. I'll type neon there, since that's what my friend called the sign.
- expects: The list narrows to objects that match neon.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: sand/043.png

**Action 5**: `key Tab` hit [Go back]
- before it, said happened: yes. Typing neon brought up one result, Neon sign, with a picture of a red sign. That's the one my friend meant.
- sees: The Find an object page with neon in the Type a name box. Below it is one result, Neon sign, with a small picture of a red digital sign on a concrete base. The outline is still in the text box.
- would touch: The Neon sign result. I'll Tab down to it and check the outline is on it before pressing Enter.
- expects: Focus moves from the text box to the next control, which should be the clear button or the Neon sign result.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: sand/044.png

**Action 6**: `key Shift+Tab` hit [INPUT]
- before it, said happened: partly. The outline jumped down to Go back at the bottom, not to the Neon sign result. The result is above it, so I'll go back up one step with Shift+Tab.
- sees: The Find an object page with neon typed in. One result, Neon sign, sits above. The outline is on Go back at the bottom of the page.
- would touch: The Neon sign result, which is just above Go back. Shift+Tab should move the outline back up to it.
- expects: Focus moves up to the Neon sign result, with an outline around it.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: sand/045.png

**Action 7**: `key ArrowDown` hit [INPUT]
- before it, said happened: no. Shift+Tab took me back up into the Type a name box, and the word neon is now selected. It didn't land on the Neon sign result. Tab skipped that result before, so it may not take focus the way the box does.
- sees: The Find an object page. The text box has the outline and the word neon is highlighted. The Neon sign result is below it, and Go back is at the bottom.
- would touch: The Neon sign result. Since Tab skips it, I'll try the Down arrow key from the search box, which often moves to a result list.
- expects: Focus moves down from the search box to the Neon sign result, with an outline around it.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: sand/046.png

**Action 8**: `key Enter` hit [Neon sign]
- before it, said happened: no. The arrow key did nothing I can see, and the outline is still in the Type a name box with neon in it. The Neon sign result doesn't seem to take keyboard focus.
- sees: The Find an object page is unchanged. The outline is on the text box with neon in it, the X is on the right, and the Neon sign result is below with no outline.
- would touch: The text box. Pressing Enter in a search box often runs the search or opens the first result, so I'll try that.
- expects: The Neon sign result opens, or the search runs and takes me to it.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: sand/047.png

**Action 9**: `key Enter` hit [2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a ]
- before it, said happened: yes, partly. Enter moved the outline onto the Neon sign card. It's now focused, with a clear outline around the whole card.
- sees: The Find an object page with the outline around the Neon sign card, which has a picture of a red digital sign on a concrete base. The text box still says neon.
- would touch: The Neon sign card. Pressing Enter should open the sign so I can see it.
- expects: The museum opens the neon sign and shows its view.
- screen truth after: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: sand/048.png

**DONE** after 9 actions. 
- said happened: yes. Enter opened the Neon sign. I can see the glowing red-orange tubes showing 22:14 on a black board with a blue border. The title card says Neon sign, Hall 2, Glass and glow. That's the sign my friend meant, so I'm done.
- sees: The Neon sign: a black board with red-orange glowing tube digits showing 22:14 and a blue border, on a stand. The title card on the right reads NEON SIGN, Hall 2, Glass and glow. The bottom row has Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. I've reached the neon sign, so I'm done with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 10: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: sand/049.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A Nixie Tube object, Hall 2, Glass and glow, 1955, shown as six glowing numeral tubes on a wooden base. Step up to it is at the top, and Way out is the first bottom button. In task six, Way out from an object took me back to the very first page, so that's the way back.
- would touch: Way out. I'll Tab to it and check the outline first.
- expects: Focus moves to Step up to it, with an outline around it.
- screen truth after: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/050.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: yes. The outline is on Step up to it at the top. Way out is the next control along the bottom row.
- sees: The Nixie Tube with the outline on Step up to it. The bottom row reads Way out, Look closer, Make it dark and Next object, and Way out is the first of them.
- would touch: Way out. I'll Tab once more to reach it.
- expects: Focus moves to Way out, with an outline around it.
- screen truth after: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: sand/051.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is on Way out, the first bottom button.
- sees: The Nixie Tube with the outline on Way out at the bottom left, with its exit arrow icon.
- would touch: Way out. Enter should take me back out to the very first page, the one I saw in task one.
- expects: The museum's first page appears, with Come in and the four bottom buttons.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: sand/052.png

**DONE** after 3 actions. 
- said happened: yes. Way out took me back to the very first page, the museum's start screen with the title, Come in and the four bottom buttons. The outline is on the title, so I'm back where I came in.
- sees: The museum's first page in English, with the title MUSEUM OF ALTERNATIVE DISPLAYS outlined, the description, Come in, and the buttons Find an object, Choose a hall, Language and About this museum.
- would touch: Nothing more. I'm back on the very first page, so I'm done with this task.
- expects: The next message says THE END.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
