# Visitor fjord (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: fjord/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows a long hall with display cases and old-style picture screens, and it says it is about many ways to show a picture, from flipping boards to holograms. You can come in, find an object, choose a hall, change language, or read about the museum.
- would touch: Nothing more for now, I understand what it is and I can see the menu buttons at the bottom
- expects: Task done, the next task appears
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: fjord/002.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 247 790` hit [control: Language]
- before it, said happened: yes, the last task was done on the first try and the museum page is back, so this is a fresh start. Nothing else happened yet
- sees: The museum page in English, with a Come in button and four buttons along the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: The Language button at the bottom, because it has a globe and the word Language, which is what I need to change the text
- expects: A list of languages opens, and I can pick Spanish from it
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: fjord/003.png

**Action 2**: `tap 200 476` hit [control: Español]
- before it, said happened: yes, the Language list opened
- sees: A Language list with Català, Deutsch, English (selected), Español, Esperanto, Français, and a Go back button at the bottom.
- would touch: Español, the third row down in the list, because the task is Spanish
- expects: The page changes to Spanish
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: fjord/004.png

**DONE** after 2 actions. 
- said happened: yes, the page changed to Spanish: the title, the description, the Entrar button and the bottom buttons are all in Spanish now
- sees: The museum page in Spanish: Museo de pantallas alternativas, Entrar, and the buttons Buscar un objeto, Elegir una sala, Idioma, Sobre el museo. The signs in the hall say Vidrio y brillo, so the whole thing looks Spanish.
- would touch: Nothing else, it looks fully in Spanish
- expects: The task is complete
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

(test fault, not the site: Page.wait_for_timeout: Page crashed)

## Task 3: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: fjord/005.png
Screen truth: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: yes, the Spanish page is in place and the last task was finished, so this is a new one
- sees: A display called Pepper's Ghost in Hall 6, with a picture of a ghost-like figure on a little stage with a red curtain. Below there is a text about a tilted sheet of glass. The bottom buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Look closer, the magnifier button, because I want to see it really well up close
- expects: The picture zooms in on the stage so I can see it better
- screen truth after: {"at": "/piece/peppers-ghost/", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "2", "view": "pit", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Below the front of the stage lies the lit figure. The sloping glass mirrors it, so it seems to stand on the stage.", "scrolled": 0}
- picture after: fjord/006.png

**DONE** after 1 actions. 
- said happened: yes, the close view opened and I can see the figure and the stage up close, with a Touch it to turn it prompt
- sees: A close-up of the Pepper's Ghost stage: a pale figure lying in the box near the front, with a gold trim and a sloped glass. There is text saying the sloping glass mirrors the lit figure. Buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more, I can see the part up close, which is what I wanted
- expects: Task done
- screen truth at the end: {"at": "/piece/peppers-ghost/", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "2", "view": "pit", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Below the front of the stage lies the lit figure. The sloping glass mirrors it, so it seems to stand on the stage.", "scrolled": 0}

## Task 4: find by name
Asked: A friend told you this museum has a lenticular picture. You want to see it. Get to it.
First picture: fjord/007.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look at the new start, the museum page is back in English, so the Spanish from before is gone
- sees: The museum front page with a Come in button and four buttons at the bottom. The first is Find an object, with a magnifier, which sounds like it lists things I can look for.
- would touch: Find an object, the magnifier button, because a lenticular picture is an object I should be able to find by name
- expects: A search box or a list of objects opens where I can look for lenticular
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: fjord/008.png

**Action 2**: `type lenticular` hit [None]
- before it, said happened: yes, Find an object opened with a Type a name box and a list of objects
- sees: The Find an object page: a box that says Type a name, and a list of objects with pictures, such as Split-flap board, Flip-disc display, Water curtain display, Mechanical television. There is more below.
- would touch: The Type a name box, because it's the quickest way to get to lenticular without scrolling
- expects: I can type lenticular and the list should show the lenticular picture
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: fjord/009.png

**Action 3**: `tap 195 135` hit [control: ]
- before it, said happened: no, the box is still empty. Nothing I typed went in, and the list is the same
- sees: The same Find an object page with an empty Type a name box and the same four objects at the top of the list.
- would touch: The Type a name box again, I'll tap into it first and then type, because it looks like it didn't take the text
- expects: The box gets a cursor and I can type into it
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: fjord/010.png

**Action 4**: `type lenticular` hit [None]
- before it, said happened: partly, the box is now selected with an orange outline, so I can type into it
- sees: The Type a name box has an orange outline, so it's active. The list below is still the same four objects.
- would touch: I'll type lenticular into the box now, because it's active
- expects: The list narrows down to the lenticular picture
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: fjord/011.png

**Action 5**: `tap 240 255` hit [control: Lenticular display]
- before it, said happened: yes, the text went in this time and the list shows one result, Lenticular display
- sees: The Find an object page with lenticular typed in the box. One result: Lenticular display, with a picture of an eye on a stand.
- would touch: Lenticular display, the one row below the box, because that is the picture my friend meant
- expects: The lenticular display opens so I can see it
- screen truth after: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: fjord/012.png

**DONE** after 5 actions. 
- said happened: yes, I got to the Lenticular display in Hall 7, with the eye picture on the stand in front of me
- sees: The Lenticular display: an eye picture on a small stand, in a purple label Hall 7, Depth, 1912. Text says a sheet of tiny ribbed lenses lies over a picture made of strips. Touch it to turn it is shown.
- would touch: Nothing more, I have found the lenticular picture my friend mentioned
- expects: Task done
- screen truth at the end: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 5: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: fjord/013.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 45 790` hit [control: Way out]
- before it, said happened: first look at this new start, the page is at a Nixie Tube display in Hall 2, not the front page
- sees: A Nixie Tube display in Hall 2, Glass and glow, 1955, with glowing numerals in glass tubes. Buttons: Way out, Look closer, Make it dark, Next object. I'm not at the front page.
- would touch: Way out, the first button, because it looks like it takes me out of this display and back toward the museum front
- expects: I leave the display and return to the hall, which should be a step closer to the front page
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: fjord/014.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back, and now I'm on the front page with the Come in button and the four buttons at the bottom, the same as the first picture
- sees: The museum front page again, the same as at the start: the title, the hall with Glass and glow sign, the Come in button and the bottom buttons.
- would touch: Nothing more, I'm back at the front page
- expects: Task done
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 6: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: fjord/015.png
Screen truth: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 45 790` hit [control: Way out]
- before it, said happened: first look at this new start, the page is at a Kinetic Mirror display in Hall 1, not the front page
- sees: A Kinetic Mirror display in Hall 1, Mechanics, 1999, an octagon of wooden pieces that tilt. Buttons: Way out, Look closer, Make it dark, Next object. I'm not at the first page.
- would touch: Way out, because it did what I needed last time and took me out of the display
- expects: I leave the display and get back toward the museum front
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: fjord/016.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me straight to the very first page, the museum front with the Come in button, the same as the first picture
- sees: The museum front page, the same as at the start, with the title, the Come in button and the four buttons along the bottom.
- would touch: Nothing more, I'm on the first page
- expects: Task done
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 7: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: fjord/017.png
Screen truth: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look at this new start, the page is at a Vector Display in Hall 2, Glass and glow, 1951
- sees: A Vector Display: a green-screen round tube with a pen-like drawing beam, in Hall 2. Buttons: Way out, Look closer, Make it dark, and Next object, which is the one in the dark box on the right.
- would touch: Next object, the button on the right, because the task says to go to the one that comes after
- expects: The next object in the museum opens, which should be the one after this one
- screen truth after: {"at": "/#walk-storage-tube", "day": true, "lang": "en", "title": "2 STORAGE TUBE TERMINAL Hall 2, Glass and glow · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: fjord/018.png

**DONE** after 1 actions. 
- said happened: yes, Next object took me to the Storage Tube Terminal in Hall 2, which is the one after the Vector Display
- sees: The Storage Tube Terminal: a grey box with a small green screen on a stand, Hall 2, Glass and glow, 1968. Text says the tube stores its own picture. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more, I've gone to the next one
- expects: Task done
- screen truth at the end: {"at": "/#walk-storage-tube", "day": true, "lang": "en", "title": "2 STORAGE TUBE TERMINAL Hall 2, Glass and glow · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: fjord/019.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look at this new start, the museum front page is back, the same as the first picture
- sees: The museum front page with a big Come in button in the middle of the picture, and the hall running away ahead with signs. I can see the rooms on each side, with display cases.
- would touch: Come in, the big button in the middle, because it's the way into the rooms
- expects: I walk into the museum and the rooms open up around me, with displays I can pass
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: fjord/020.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I'm inside now, and the Split-flap board in Hall 1 is in front of me
- sees: The Split-flap board in Hall 1, Mechanics, 1956, with black flaps showing digits. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, to walk on past this board to the next thing
- expects: The next object comes up, so I have gone past a second thing
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: fjord/021.png

**DONE** after 2 actions. 
- said happened: yes, Next object took me past the board to the Flip-disc display in Hall 1, so I've passed two things now
- sees: The Flip-disc display in Hall 1, Mechanics, 1960, showing yellow dots that make up the digits 02:43. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more, I've strolled past two things, which is what the task asked
- expects: Task done
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: fjord/022.png
Screen truth: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `drag 200 380 300 380` hit [the picture itself]
- before it, said happened: first look at this new start, the page shows the Flip-disc display in Hall 1 face on, the same as before
- sees: The Flip-disc display, face on, with the digits 02:43 in yellow dots. There's no Touch it to turn it prompt here, and the buttons are Way out, Look closer, Make it dark and Next object.
- would touch: The display itself, I'll drag across it to try to turn it round, because there's no button for turning
- expects: The display turns a bit so I can see its back
- screen truth after: {"at": "/piece/flip-disc/", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: fjord/023.png

**DONE** after 1 actions. 
- said happened: yes, the display turned and the text says You are looking at the back
- sees: The back of the Flip-disc display: a dark panel with vents and two stands, and the text says You are looking at the back. Buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more, I can see the back, which is what I wanted
- expects: Task done
- screen truth at the end: {"at": "/piece/flip-disc/", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: fjord/024.png
Screen truth: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 247 790` hit [control: Make it dark]
- before it, said happened: first look at this new start, the page shows the Camera Obscura in Hall 4, not dark yet
- sees: The Camera Obscura, a wooden box with a picture of a town shown on its screen, in Hall 4, about 300 BCE. Buttons: Way out, Look closer, Make it dark, Next object. The Make it dark button looks like it's what I need to see it at night.
- would touch: Make it dark, the moon button, because the task is how it looks at night
- expects: The room goes dark so I can see how the picture looks at night
- screen truth after: {"at": "/#walk-camera-obscura", "day": false, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: fjord/025.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark, and the camera obscura now shows the town as a lit picture at night
- sees: The Camera Obscura in a dark room: the picture of the town shows as lights in the dark, and the button now says Make it light. Buttons: Way out, Look closer, Make it light, Next object.
- would touch: Nothing more, I've seen how it looks at night, which is what the task asked
- expects: Task done
- screen truth at the end: {"at": "/#walk-camera-obscura", "day": false, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
