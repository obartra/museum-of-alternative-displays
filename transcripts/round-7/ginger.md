# Visitor ginger (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: ginger/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: A museum called Museum of Alternative Displays, a 3D hall with displays and a 'Come in' button at the bottom, plus four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Tab to the 'Come in' button, since it is the main action and it is the first thing that might be focusable.
- expects: A focus outline appears on Come in or the first control, and Tab moves it along the bottom buttons.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ginger/002.png

**Action 2**: `key Enter` hit [1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956]
- before it, said happened: yes, the Come in button now has an orange outline, so Tab did move my place to it
- sees: The Come in button is outlined in orange. The four buttons along the bottom are not outlined.
- would touch: Press Enter on Come in, to see the museum itself.
- expects: The view moves inside the museum hall, and I can see the displays up close.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/003.png

**DONE** after 2 actions. 
- said happened: yes, Enter took me inside the museum. I now see the first exhibit, a split-flap board from 1956, with Way out, Look closer, Make it dark and Next object at the bottom, and I know I can walk through the objects
- sees: A museum of display objects. I am in hall 1 looking at a split-flap board with a sign naming Gino Valle, 1956. The bottom buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Nothing more is needed for this task. I already know what this place is and what I can do: look at each object, go to the next one, or leave.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 2: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: ginger/004.png
Screen truth: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: no, I have not got back to the first page yet. I am looking at a camera obscura, object 4, and the page still shows this exhibit
- sees: A camera obscura in a wooden box with an upside-down view of a town on a screen. The bottom buttons are Way out, Look closer, Make it dark and Next object. Next object is filled dark, which may mean it has focus.
- would touch: Way out, because it is the button that would take me out of this exhibit toward the start of the museum.
- expects: A focus outline appears on the first button, Way out, or the page moves toward the entrance.
- screen truth after: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/005.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: partly, the outline moved to the 'Step up to it' button at the top of the screen, not to Way out
- sees: The 'Step up to it' button at the top has the orange outline. The view is the same camera obscura. Way out is still at the bottom left, not outlined.
- would touch: Tab again, to move the outline down to the bottom buttons, and then to Way out.
- expects: The outline moves to Way out or to Look closer, the next control along.
- screen truth after: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/006.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, the outline is now on Way out at the bottom left
- sees: Way out has the orange outline. The camera obscura is still on screen, with Step up to it at the top.
- would touch: Press Enter on Way out, since that is the button that leaves this exhibit.
- expects: The view leaves the exhibit and goes back toward the museum entrance or the first page.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ginger/007.png

**DONE** after 3 actions. 
- said happened: yes, Way out took me back to the first page. The museum title is now outlined and the Come in button is showing again
- sees: The first page of the museum, with the title Museum of Alternative Displays outlined in orange, the hall view, the Come in button and the four bottom buttons.
- would touch: Nothing more is needed. I am back on the very first page, which is what the task asked for.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 3: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: ginger/008.png
Screen truth: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A vector display, a green-screen monitor with a clock on it and a light pen on a shelf. Above the buttons, a text panel gives a 'Look at it from another place' option called Sit at the console. The bottom buttons are Way out, Look closer, Make it dark and Next object. A Step up to it button is at the top.
- would touch: I want to see the back, so I'd try Tab to move the focus, and look for a button that changes the view, starting with Step up to it at the top.
- expects: The outline moves to Step up to it or to another control, and I may see a different angle.
- screen truth after: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/009.png

**Action 2**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes, the outline is now on Step up to it at the top, which is what I was after
- sees: The Step up to it button has the orange outline. The vector display is still shown from the front, with its clock screen, the light pen and the text panel on the right.
- would touch: Press Enter on Step up to it, to move closer to the display and see if the view changes to show its back.
- expects: The view moves closer to the vector display, and may show more of the object from another side.
- screen truth after: {"at": "/piece/vector-display/", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: ginger/010.png

**Action 3**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes, the view moved closer and turned to the side. The display is now at an angle, and the button 'Touch it to turn it' has the outline
- sees: The vector display seen from the side, with its clock screen on the left. A 'Touch it to turn it' button is outlined in the middle bottom. The buttons are Step back, Look closer, Make it dark and Next object.
- would touch: Press Enter on 'Touch it to turn it', because the button says it turns the object and I want to see its back.
- expects: The display turns and shows its back side.
- screen truth after: {"at": "/piece/vector-display/", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: ginger/011.png

**DONE** after 3 actions. 
- said happened: yes, the display turned, and a line now says 'You are looking at the back.' I can see the vents, the label and the cables
- sees: The back of the vector display: a green case with vents, a label that says Display unit, 115 V 60 CPS, and three cables with black plugs. The 'Touch it to turn it' button is still at the bottom.
- would touch: Nothing more is needed. I have seen what it looks like from behind, which is what the task asked for.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/piece/vector-display/", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 4: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: ginger/012.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab 4` hit [Language]
- before it, said happened: first look
- sees: The museum first page again, with Come in in the middle bottom and four buttons along the bottom: Find an object, Choose a hall, Language and About this museum.
- would touch: Language, because the task is to change the language to Spanish. I have to Tab to it, past Come in and the other buttons.
- expects: The outline moves along the buttons, and after a few Tabs it reaches Language.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ginger/013.png

**Action 2**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes, the outline is now on Language
- sees: The Language button has the orange outline. The rest of the first page is the same.
- would touch: Press Enter on Language to see the language options.
- expects: A list of languages opens, and I should find Spanish in it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: ginger/014.png

**Action 3**: `key Tab 4` hit [Español]
- before it, said happened: yes, the language list opened. The outline is on the LANGUAGE heading
- sees: A list of languages: Català, Deutsch, English (dark, the current one), Español, and more below. A Go back button is at the bottom.
- would touch: Español, since my cousin reads only Spanish. I need to Tab down past Català, Deutsch and English to reach it.
- expects: The outline moves down the list and lands on Español.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: ginger/015.png

**Action 4**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes, the outline is on Español
- sees: The Español option has the orange outline. The other languages are above and below it, and Go back is at the bottom.
- would touch: Press Enter on Español, to switch the whole museum to Spanish.
- expects: The page changes to Spanish, so my cousin can read it.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: ginger/016.png

**DONE** after 4 actions. 
- said happened: yes, the whole page changed to Spanish. The title is MUSEO DE PANTALLAS ALTERNATIVAS, and the buttons and Entrar read in Spanish
- sees: The museum first page in Spanish: the title Museo de pantallas alternativas with a description, an Entrar button, and the bottom buttons Buscar un objeto, Elegir una sala, Idioma and Sobre el museo.
- would touch: Nothing more is needed. The whole thing is now in Spanish, which is what the task asked for.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 5: find by name
Asked: A friend told you this museum has the magic lantern. You want to see it. Get to it.
First picture: ginger/017.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab 2` hit [Find an object]
- before it, said happened: first look
- sees: The museum first page in English again. The bottom has Find an object, Choose a hall, Language and About this museum, with Come in above them.
- would touch: Find an object, because that is the way to look for one named thing, the magic lantern. I have to Tab past Come in to reach it.
- expects: The outline goes onto Find an object after two Tabs.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ginger/018.png

**Action 2**: `key Enter` hit [INPUT]
- before it, said happened: yes, the outline is on Find an object
- sees: Find an object has the orange outline at the bottom left. The page is otherwise the same.
- would touch: Press Enter on Find an object, to search for the magic lantern.
- expects: A search box or a list opens where I can look for the magic lantern.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ginger/019.png

**Action 3**: `type magic lantern` hit [INPUT]
- before it, said happened: yes, Find an object opened, and the text box 'Type a name' has the outline, so I can type straight away
- sees: A Find an object page with a Type a name box, and a list of objects with pictures: Split-flap board, Flip-disc display, and one more below. A Go back button is at the bottom.
- would touch: Type 'magic lantern' into the name box, since that is the name I was told.
- expects: The list narrows to show the magic lantern, or says nothing matches.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ginger/020.png

**Action 4**: `key Tab` hit [Magic lantern]
- before it, said happened: yes, the search found Magic lantern. The text now reads magic lantern, and one result shows below
- sees: The search shows one result: Magic lantern, with a picture of a lamp in a glass case on a plinth marked 4. A blue x is in the search box.
- would touch: Tab to the Magic lantern result, so the outline is on it and I can press Enter.
- expects: The outline moves from the search box to the x or to the Magic lantern result.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ginger/021.png

**Action 5**: `key Enter` hit [4 MAGIC LANTERN Hall 4, Light valves · by 1659]
- before it, said happened: yes, the outline is on the Magic lantern result
- sees: The Magic lantern result has the orange outline. It shows a lamp in a glass case on a plinth marked 4.
- would touch: Press Enter on Magic lantern, to go to it in the museum.
- expects: The museum opens the magic lantern exhibit, probably in hall 4.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: ginger/022.png

**DONE** after 5 actions. 
- said happened: yes, the magic lantern is open now. I can see the lamp and the picture on the wall, and the title MAGIC LANTERN, Hall 4, by 1659
- sees: The Magic lantern exhibit in Hall 4: a black lamp box on a small wooden table, a tall stand holding a glass picture, and a large upright picture of a bell tower on the wall. The text panel explains the slide and the lens.
- would touch: Nothing more is needed. I have found and reached the magic lantern, which is what the task asked for.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 6: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: ginger/023.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 2` hit [Way out]
- before it, said happened: first look
- sees: Head-mounted display, number 7, Hall 7, 1968: a black headset on a white dummy head, with a lens and small screen beside it. The top has a Step up to it button. The bottom has Way out, Look closer, Make it dark and Next object.
- would touch: The one after the magic lantern, which was number 4, so number 5. I'm on number 7 now. Way out would go back to the hall list, where I could choose hall 5. I'd Tab to Way out first.
- expects: The outline goes past Step up to it and lands on Way out.
- screen truth after: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/024.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, the outline is on Way out at the bottom left
- sees: Way out has the orange outline. The head-mounted display is still on screen, number 7.
- would touch: Press Enter on Way out, to leave this object and get back to the hall list, so I can pick hall 5.
- expects: The view leaves the object and returns to the museum, where I can choose a hall.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ginger/025.png

**Action 3**: `key Tab 3` hit [Choose a hall]
- before it, said happened: yes, Way out took me back to the first page, and the title is outlined
- sees: The museum first page, with the title outlined, Come in in the middle, and the bottom buttons Find an object, Choose a hall, Language and About this museum.
- would touch: Choose a hall, since I want hall 5 and this button lists the halls.
- expects: The outline moves along to Choose a hall, after three Tabs from the title.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ginger/026.png

**Action 4**: `key Enter` hit [CHOOSE A HALL]
- before it, said happened: yes, the outline is on Choose a hall
- sees: Choose a hall has the orange outline in the bottom middle. The title and Come in are unchanged.
- would touch: Press Enter on Choose a hall, to see the list of halls and find hall 5.
- expects: A list of halls opens, with numbers, and I can pick hall 5.
- screen truth after: {"at": "/#halls", "day": true, "lang": "en", "title": "CHOOSE A HALL", "keys": ["Go back", "Find an object"], "scrolled": 0}
- picture after: ginger/027.png

**Action 5**: `key Tab 5` hit [5 Hall 5, Paper]
- before it, said happened: yes, the Choose a hall list opened. The heading is outlined, and hall 4 is Light valves, where the magic lantern was
- sees: A list of halls: 1 Mechanics, 2 Glass and glow, 3 Solid light, 4 Light valves, and 5 Paper, which has a picture of a clock with numbers. Go back and Find an object are at the bottom.
- would touch: Hall 5, Paper, because the magic lantern was in hall 4 and the one after it is in hall 5. I Tab down five times to reach it.
- expects: The outline moves down to the Paper row.
- screen truth after: {"at": "/#halls", "day": true, "lang": "en", "title": "CHOOSE A HALL", "keys": ["Go back", "Find an object"], "scrolled": 24}
- picture after: ginger/028.png

**Action 6**: `key Enter` hit [5 GYRICON Hall 5, Paper · the 1970s]
- before it, said happened: yes, the outline is on hall 5, Paper
- sees: The Paper row, hall 5, has the orange outline. It shows a picture with a green number display.
- would touch: Press Enter on Paper, to go into hall 5.
- expects: The museum opens hall 5 and I can see the objects in it.
- screen truth after: {"at": "/hall/5/", "day": true, "lang": "en", "title": "5 GYRICON Hall 5, Paper · the 1970s", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/029.png

**DONE** after 6 actions. 
- said happened: yes, Enter took me into hall 5. The object here is number 5, GYRICON, Hall 5, Paper, the 1970s, which comes right after the magic lantern in hall 4
- sees: The Gyricon exhibit in hall 5: a green sheet with rows of pale beads, some lit and some dark, on a stand. The title panel and text explain the electronic paper.
- would touch: Nothing more is needed. I have gone to the one after the magic lantern, which is what the task asked for.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/hall/5/", "day": true, "lang": "en", "title": "5 GYRICON Hall 5, Paper · the 1970s", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 7: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: ginger/030.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The museum first page: a hall view with displays, the title Museum of Alternative Displays, and a Come in button in the middle bottom, with four buttons under it.
- would touch: Come in, since that is the way into the rooms. I Tab once to reach it.
- expects: The outline moves onto Come in after one Tab.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ginger/031.png

**Action 2**: `key Enter` hit [1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956]
- before it, said happened: yes, the outline is on Come in
- sees: The Come in button has the orange outline in the middle bottom. The rest of the first page is the same.
- would touch: Press Enter on Come in, to go into the museum.
- expects: The view moves inside, and I can see the first object.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/032.png

**Action 3**: `key Tab` hit [Step up to it]
- before it, said happened: yes, I'm inside the museum now, at the Split-flap board, number 1. I can see the flaps, the Step up to it button at the top, and the four buttons at the bottom
- sees: The split-flap board in Hall 1, Mechanics, 1956. The bottom buttons are Way out, Look closer, Make it dark and Next object. Next object is dark, the last one on the right.
- would touch: Next object, to go past this thing to the next one. I Tab along the bottom buttons to reach it.
- expects: The outline moves along the buttons, and then Next object takes me to the next exhibit.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/033.png

**Action 4**: `key Tab 4` hit [Next object]
- before it, said happened: partly, the outline went to Step up to it at the top, not to the bottom buttons yet
- sees: Step up to it has the orange outline. The split-flap board is still on screen, and the bottom buttons are not outlined.
- would touch: Tab on, four more times, to reach Next object on the bottom right.
- expects: The outline moves through Way out, Look closer and Make it dark, and ends on Next object.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/034.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes, the outline is on Next object at the bottom right
- sees: Next object has the orange outline. The split-flap board is still on screen, number 1.
- would touch: Press Enter on Next object, to go past this one to the next thing in the museum.
- expects: The view moves on to the next object, which should be number 2 or another one.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/035.png

**DONE** after 5 actions. 
- said happened: yes, Next object took me past the split-flap board to the Flip-disc display in Hall 1, Mechanics, 1960. That's two things I've been past now
- sees: The flip-disc display in Hall 1: a black board with yellow dots forming digits, a Mechanics sign behind it, and a portrait label. The Next object button is still outlined at the bottom right.
- would touch: Nothing more is needed. I have strolled past two exhibits, which is what the task asked for.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: ginger/036.png
Screen truth: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 2` hit [Way out]
- before it, said happened: first look
- sees: The Kinetic Mirror, number 1, Hall 1, Mechanics, 1999: an octagon of wooden tiles with a face on it. The bottom has Way out, Look closer, Make it dark and Next object, and Step up to it is at the top.
- would touch: Way out, because earlier it took me back to the front page of the museum. I Tab past Step up to it to reach it.
- expects: The outline goes past Step up to it and lands on Way out.
- screen truth after: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/037.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, the outline is on Way out
- sees: Way out has the orange outline at the bottom left. The Kinetic Mirror is still on screen.
- would touch: Press Enter on Way out, to leave this object and go back to the front page.
- expects: The front page of the museum comes up, with the Come in button.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ginger/038.png

**DONE** after 2 actions. 
- said happened: yes, Way out took me back to the front page. The title is outlined, with the Come in button and the four buttons below
- sees: The museum front page, with Museum of Alternative Displays outlined in orange, the hall view, Come in, and the bottom buttons Find an object, Choose a hall, Language and About this museum.
- would touch: Nothing more is needed. I am back on the front page, which is what the task asked for.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 9: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: ginger/039.png
Screen truth: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 3` hit [Look closer]
- before it, said happened: first look
- sees: Mechanical television, number 1, Hall 1, 1926: a spinning disc with holes in it on a wooden base, and a small wooden box with a round window showing the digits 03 and 09. Bottom buttons are Way out, Look closer, Make it dark and Next object. The text says press Look in to put my eye to the magnifier.
- would touch: Look closer, because that is the button that brings me right up to the object, close enough to see the small parts. I Tab past Step up to it and Way out to reach it.
- expects: The outline goes to Look closer after three Tabs.
- screen truth after: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/040.png

**Action 2**: `key Enter` hit [Look closer]
- before it, said happened: yes, the outline is on Look closer
- sees: Look closer has the orange outline in the bottom middle. The mechanical television disc is still on screen, and the disc looks as if it has moved slightly.
- would touch: Press Enter on Look closer, to bring my nose up to the disc and see what is inside it.
- expects: The view zooms in close to the disc and its holes, so I can see the detail.
- screen truth after: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "2", "view": "disc", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Thirty holes, each one hole's width nearer the centre than the last. One turn of the disc is one picture.", "scrolled": 0}
- picture after: ginger/041.png

**DONE** after 2 actions. 
- said happened: yes, Look closer brought me right up to the disc. I can see the holes, the gold hub and the gears, and a line reads 'Thirty holes'
- sees: A close-up of the spinning disc: round holes in a grey plate, a gold hub in the middle, a gear and a small portrait photo showing through one hole. Touch it to turn it is at the bottom middle.
- would touch: Nothing more is needed. I have looked closely at the small parts, which is what the task asked for.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "2", "view": "disc", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Thirty holes, each one hole's width nearer the centre than the last. One turn of the disc is one picture.", "scrolled": 0}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: ginger/042.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 4` hit [Make it dark]
- before it, said happened: first look
- sees: Nixie tube, number 2, Hall 2, 1955: a row of six glowing orange-lit glass tubes on a wooden base. The bottom buttons are Way out, Look closer, Make it dark and Next object. Step up to it is at the top.
- would touch: Make it dark, since that button is about the dark, and I want to see it at night with no daylight. I Tab past Step up to it, Way out and Look closer to reach it.
- expects: The outline goes to Make it dark after four Tabs.
- screen truth after: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/043.png

**Action 2**: `key Enter` hit [Make it light]
- before it, said happened: yes, the outline is on Make it dark
- sees: Make it dark has the orange outline in the bottom middle. The nixie tubes are still lit in the same view.
- would touch: Press Enter on Make it dark, to switch off the daylight and see how the object looks at night.
- expects: The room gets dark, and the orange glow of the tubes shows more clearly.
- screen truth after: {"at": "/#walk-nixie-tube", "day": false, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ginger/044.png

**DONE** after 2 actions. 
- said happened: yes, the room went dark, and the nixie tubes now glow orange, showing the time 03:10:44
- sees: The nixie tube at night: dark blue scene, six glowing orange tubes showing 03 10 44, and the button now says Make it light, outlined in the bottom middle.
- would touch: Nothing more is needed. I have seen how it looks with no daylight, which is what the task asked for.
- expects: The task is over and the next one starts.
- screen truth at the end: {"at": "/#walk-nixie-tube", "day": false, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
