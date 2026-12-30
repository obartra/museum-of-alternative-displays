# Visitor ivy (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: ivy/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 260 675` hit [the picture itself]
- before it, said happened: first look
- sees: A museum called Museum of Alternative Displays. It says it shows many ways to show a picture, from flipping boards to holograms. There is a big button that says Come in, and four buttons: Find an object, Choose a hall, Language, About this museum. I can see a long hall with display cases and a sign saying 2 Glass and glow.
- would touch: The Come in button, because the text says it is the way in and I want to go inside the museum.
- expects: The screen will show me inside the museum, probably the hall with the displays.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ivy/002.png

**Action 2**: `tap 243 805` hit [control: Make it dark]
- before it, said happened: partly yes. The Come in button took me inside. The picture now shows a museum exhibit, a split-flap board, numbered 1, with a sign that says Hall 1, Mechanics, 1956. I still do not know if my earlier task is finished, so I am only going on with what I see.
- sees: A split-flap board showing the digits 230423 in black tiles with white numbers, sitting on a grey stand, with a plaque reading Split-Flap Board, Gino Valle, 1956. Under it is a long paragraph that starts with A drum of hinged flaps sits at every position on the board, and each character is split across two flaps. The text is cut off at the bottom. Four buttons at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Look closer, because I want to read the rest of the words about the board, which I cannot read.
- expects: The screen will zoom in or show more detail about the board, with bigger text.
- screen truth after: {"at": "/#walk-split-flap", "day": false, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ivy/003.png

**Action 3**: `tap 243 805` hit [control: Make it light]
- before it, said happened: no. I expected a closer look at the board, but the screen went dark instead, and the button I pressed now says Make it light. The words are still cut off at the bottom, and the picture is hard to see in the dark.
- sees: The same split-flap board, now showing 230436 and the whole screen is dark blue and night-like. The button that was Make it dark now says Make it light. The paragraph is the same, still cut off. Buttons at the bottom: Way out, Look closer, Make it light, Next object.
- would touch: Make it light, because I can see much better in a light picture and I want to undo the dark.
- expects: The screen will go back to the light colours of the first board picture.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ivy/004.png

**Action 4**: `scroll down` hit [None]
- before it, said happened: yes. The screen went back to light, and the button says Make it dark again. The paragraph is still cut off at the bottom, so I still cannot read the end of it.
- sees: The split-flap board, showing 230447, on the light picture. The paragraph starts with A drum of hinged flaps sits at every position on the board, and each character is split. The last line is cut off by the bottom buttons. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The paragraph itself, by scrolling down, because the rest of the words are hidden under the buttons and I want to read them.
- expects: The text will move up so I can read the rest of the sentence about the flaps.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 506}
- picture after: ivy/005.png

**Action 5**: `scroll down` hit [None]
- before it, said happened: yes. The text moved up. I can now read the sentence about the flaps and a heading that says What to look for. The text is still cut off at the bottom, in the middle of a word.
- sees: The text now starts at flaps sits at every position, then a heading What to look for, then a paragraph: Look down into the open top of the case. On each drum, the waiting flaps fan out behind the two that face you. The last two positions count sec-, cut off by the buttons at the bottom.
- would touch: The text again, scrolling down, to read the rest of the sentence about the seconds.
- expects: The text will move up again and show the end of the sentence and maybe more.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 1012}
- picture after: ivy/006.png

**Action 6**: `scroll down` hit [None]
- before it, said happened: yes. The text moved up again. I can read more now: the flaps fall one every second, and a heading How it works, with a paragraph about a motor turning a drum of flaps, one step at a time, until the wanted flap falls. The end of that line is cut off.
- sees: The text is about the mechanics. It starts On each drum, the waiting flaps fan out, then the last two positions count seconds so one flap falls every second. Then the heading How it works, and a paragraph starting Every position on the board is a small machine of its own. A motor turns a drum of thin flaps, one step at a time, until the wanted flap falls, and the last line is cut off by the buttons.
- would touch: The text again, scrolling down, to read the rest of How it works.
- expects: The text will move up and show the end of the paragraph.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 1518}
- picture after: ivy/007.png

**Action 7**: `scroll down` hit [None]
- before it, said happened: yes. The text moved up. I can now read the rest of the How it works paragraph: a motor turns the drum until the wanted flap falls forward, the top half of the character stays on the flap that stayed up, and the bottom half on the flap that dropped.
- sees: Text about how the board works. The top half of the character is on the flap that stayed up, the bottom half is on the flap that dropped. Then a new paragraph starting Only gravity and a stop hold each flap, so a board keeps its text, and that line is cut off by the buttons at the bottom.
- would touch: The text again, scrolling down, to read the rest of the new paragraph.
- expects: The text will move up and show the end of the sentence about the board keeping its text.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 2024}
- picture after: ivy/008.png

**Action 8**: `scroll down` hit [None]
- before it, said happened: yes. The text moved up. I can read the end of the paragraph: the board keeps its text with the power off, a row clatters when it changes, and stations relied on that sound. There is a heading Good at, and the first bullet starts Is as easy to read as, cut off at the bottom.
- sees: Text now at the top: the end of the paragraph about gravity and a stop holding each flap, then a heading Good at, then a bullet point starting Is as easy to read as, cut off by the buttons.
- would touch: The text again, scrolling down, to read the Good at list.
- expects: The text will move up and show the rest of the bullet points under Good at.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 2530}
- picture after: ivy/009.png

**Action 9**: `scroll down` hit [None]
- before it, said happened: yes. The text moved up. I can read the Good at list: it is as easy to read as print even in daylight, it holds its message with no power, and it announces every change by its sound. Under a new heading Fails at, the first bullet starts Shows only what is, cut off at the bottom.
- sees: A list under Good at with three points, and a heading Fails at, with a first bullet point Shows only what is, cut off by the buttons at the bottom.
- would touch: The text again, scrolling down, to read the Fails at list.
- expects: The text will move up and show the rest of the Fails at list.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 3036}
- picture after: ivy/010.png

**Action 10**: `scroll down` hit [None]
- before it, said happened: yes. The text moved up. I can read the Fails at list: it shows only what is printed on its flaps, it takes seconds not milliseconds to change a row, and it has moving parts that wear and need maintenance by hand. A new heading Worth knowing is at the bottom, cut off.
- sees: The Fails at list with three points, and a heading Worth knowing at the bottom edge, cut off by the buttons.
- would touch: The text again, scrolling down, to read the Worth knowing section.
- expects: The text will move up and show the Worth knowing section.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 3542}
- picture after: ivy/011.png

**DONE** after 10 actions. 
- said happened: yes. The text moved up to the end. I can now read the Worth knowing section, a short story about Boston's transit authority keeping the ticking sound of a flap board at South Station. That finishes this description, and I have read all of it. I am done with the first task: this is a museum showing many ways to display a picture, and here I can go in, read about each object by scrolling, and switch the screen light or dark.
- sees: A museum of alternative displays. On this exhibit page, the bottom text reads Worth knowing, the Boston story, ending with the ticking sound at every change. The buttons at the bottom are Way out, Look closer, Make it dark, and Next object.
- would touch: Nothing more on this page, since I have read the whole description. I would not touch any button now.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 3542}

## Task 2: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: ivy/012.png
Screen truth: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 45 805` hit [control: Way out]
- before it, said happened: first look
- sees: A moving-letter news sign in Hall 2, Glass and glow, 1928, with a building and a row of lights showing 05. The text says headlines seem to slide round a building on a band of light bulbs. The buttons at the bottom are Way out, Look closer, Make it dark, and Next object.
- would touch: Way out, because the task says to get back to the front page where I started, and this button looks like it leads out of this exhibit.
- expects: The screen will take me out of this hall, back toward the front or entrance of the museum.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ivy/013.png

**DONE** after 1 actions. 
- said happened: yes. Way out took me back. The front page is on screen again, with the title Museum of Alternative Displays, the line about flipping boards to holograms, and the Come in button, the same as the very first picture.
- sees: The front page of the Museum of Alternative Displays, with the Come in button, and four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing, since I am already on the front page.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 3: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: ivy/014.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 675` hit [control: Come in]
- before it, said happened: first look
- sees: The front page of the museum with the Come in button, and four buttons. Behind is a long hall with display cases on both sides.
- would touch: Come in, because I want to walk through the rooms like a real visit.
- expects: The screen will show me inside the hall, with the first display object.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ivy/015.png

**Action 2**: `tap 340 805` hit [control: Next object]
- before it, said happened: yes. Come in took me inside. I am now at the first object, the split-flap board in Hall 1, Mechanics, 1956, which I have already seen. That is one thing I have passed or stood at.
- sees: The split-flap board showing 230620, with the plaque Split-Flap Board, and the description. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, because I want to walk on to the next thing in the room, as on a real visit.
- expects: The screen will move on to the next object in the hall, a different display.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ivy/016.png

**DONE** after 2 actions. 
- said happened: yes. Next object moved me on from the split-flap board to a new object, the Flip-Disc Display, Hall 1, Mechanics, patent applied for in 1960, with a yellow dot screen showing 23:06. That is two things I have gone past, so I am done with this task.
- sees: A yellow dot display showing 23:06 in a frame, with a plaque Flip-Disc Display, and a short description about a pulse of magnetism flipping each small disc. A small portrait of a man sits beside it.
- would touch: Nothing more, since I have passed two objects, which is what was asked.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 4: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: ivy/017.png
Screen truth: {"at": "/#walk-drone-show", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `drag 100 300 300 300` hit [the picture itself]
- before it, said happened: first look
- sees: The Drone Light Show, Hall 1, Mechanics, 2012. A curved dark screen with a ring of lights showing 23:06, with a light show on the grass below, and a plaque Drone Light Show, Horst Hartner, 2012. The text says every pixel is a small aircraft that carries a lamp and flies a path planned in advance. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. The object looks like a stage, and I cannot see any way to turn it around.
- would touch: The picture of the show itself, by dragging my finger across it, because I think that might turn the object round to see the back.
- expects: The view will turn sideways, so I might see the other side of the drone display.
- screen truth after: {"at": "/piece/drone-show/", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: ivy/018.png

**DONE** after 1 actions. 
- said happened: yes. The drag turned the object round. The screen now says You are looking at the back, and I can see a wooden or brown curved panel instead of the lights.
- sees: The back of the drone light show: a brown curved wooden panel, with the plaque Drone Light Show, Horst Hartner, 2012 at the bottom right. Under the picture the words You are looking at the back. Buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have seen the back, which is what I wanted to know.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/piece/drone-show/", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 5: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: ivy/019.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 98 805` hit [control: Language]
- before it, said happened: first look
- sees: The front page of the museum in English, with the Come in button, and four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Language, because the task is to change the whole thing to Spanish, and this button is the one for language.
- expects: A list of languages will open, and I hope to see Spanish, Español, in it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: ivy/020.png

**Action 2**: `tap 190 660` hit [control: Español]
- before it, said happened: yes. Language opened a list: Català, Deutsch, English, which is marked dark as the current one, Español, and more below. I can see Español.
- sees: A list titled Language with Català, Deutsch, English (highlighted), Español, and a partly visible row below. A button at the bottom says Go back.
- would touch: Español, because the cousin reads only Spanish and that is the language I need.
- expects: The whole museum will change into Spanish words.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: ivy/021.png

**DONE** after 2 actions. 
- said happened: yes. Español worked. The title, the description and all the buttons are now in Spanish: Museo de pantallas alternativas, Entrar, Buscar un objeto, Elegir una sala, Idioma, Sobre el museo. That convinced me the whole thing is in Spanish now.
- sees: The museum front page in Spanish: title Museo de pantallas alternativas, the description, the Entrar button, and four buttons in Spanish.
- would touch: Nothing more. The language is set, and this is what my cousin would see.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 6: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: ivy/022.png
Screen truth: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 243 805` hit [control: Make it dark]
- before it, said happened: first look
- sees: The Vector Display, Hall 2, Glass and glow, 1951, a green-screen television on a stand, with a plaque Vector Display 1951. The text says here a television picture tube works like a pen. At the bottom are Way out, Look closer, Make it dark, and Next object.
- would touch: Make it dark, because the task asks how the thing looks at night, with no daylight, and this button seems to make the screen dark.
- expects: The picture will turn dark, like night-time.
- screen truth after: {"at": "/#walk-vector-display", "day": false, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ivy/023.png

**DONE** after 1 actions. 
- said happened: yes. The screen went dark, like night, and the button now says Make it light. The green screen of the vector display glows in the dark, and the plaque and other objects are much harder to see.
- sees: The Vector Display in a dark blue night picture. The green screen is the brightest thing, glowing. The button that was Make it dark now says Make it light. Buttons: Way out, Look closer, Make it light, Next object.
- would touch: Nothing more. I have seen how it looks at night, which is what the task asked.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/#walk-vector-display", "day": false, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 7: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: ivy/024.png
Screen truth: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 340 805` hit [control: Next object]
- before it, said happened: first look
- sees: Pepper's Ghost, Hall 6, Mid-air, 1862. A stage with a red curtain and a ghostly figure, with the plaque Pepper's Ghost, Henry Dircks, 1862. The text says a tilted sheet of glass reflects something bright that the audience cannot see directly. The buttons are Way out, Look closer, Make it dark, Next object. I do not remember a thing called Pepper's Ghost before, and I am not sure this is the one after the vector display, because the number is 6 and the earlier one was 2.
- would touch: Next object, because it is the button that moves on to the next thing, which I think is what the task means by the one that comes after.
- expects: The screen will show the next object after this one.
- screen truth after: {"at": "/#walk-lancework", "day": true, "lang": "en", "title": "6 FIREWORK SET PIECE Hall 6, Mid-air · portraits in fire from 1879", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ivy/025.png

**DONE** after 1 actions. 
- said happened: yes, partly. Next object moved me on from Pepper's Ghost to a new object, the Firework Set Piece, Hall 6, Mid-air, portraits in fire from 1879, with hundreds of small fireworks forming the figure 2307 on a frame. I am not fully sure this is the one after the one I had seen enough of, since I had left the vector display and the screen opened on Pepper's Ghost, but I moved on to the next thing.
- sees: The Firework Set Piece: a frame of small fireworks in gold and red, showing numbers, with a plaque Firework Set Piece, and the text Hundreds of small fireworks fixed to a frame burn at once.
- would touch: Nothing more. I have gone on to the next one.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/#walk-lancework", "day": true, "lang": "en", "title": "6 FIREWORK SET PIECE Hall 6, Mid-air · portraits in fire from 1879", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: ivy/026.png
Screen truth: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 45 805` hit [control: Way out]
- before it, said happened: first look
- sees: The Plasma Display Panel, Hall 2, Glass and glow, 1964, a small monitor with orange numbers and a graph, and a plaque. The text says two sheets of glass hold a grid of tiny gas cells, and each lit cell glows like a small neon sign. The buttons are Way out, Look closer, Make it dark, Next object.
- would touch: Way out, because it worked before and the task says to go back to the very first page.
- expects: The screen will go back out, toward the front page of the museum.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ivy/027.png

**DONE** after 1 actions. 
- said happened: yes. Way out took me back to the front page. The title Museum of Alternative Displays, the description and the Come in button are on screen again, the same as the very first page.
- sees: The front page of the museum in English, with the Come in button and four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing more. I am on the very first page.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 9: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: ivy/028.png
Screen truth: {"at": "/#walk-swept-volume", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 145 805` hit [control: Look closer]
- before it, said happened: first look
- sees: The Swept-Volume Display, Hall 6, Mid-air, 1961, a glass dome on a black base with a projector, with figures of people on the wall. The text says a screen spins through a volume of space while a fast projector lights each point. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Look closer, because the task says I want to see one small part really well, as if with my nose against it.
- expects: The screen will zoom in to show a small part of the display in more detail.
- screen truth after: {"at": "/piece/swept-volume/", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "2", "view": "dome", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The points are inside the dome, not on it. Move round them: each is lit only as the spinning screen passes through it.", "scrolled": 0}
- picture after: ivy/029.png

**DONE** after 1 actions. 
- said happened: yes. Look closer brought me in very close. The dome is gone from view and I see light points glowing in a close, blurred picture of the display, with two portraits on the wall behind. The text says the points are inside the dome, not on it.
- sees: A close view of glowing blue and white light points floating above a dark round base, with two black-and-white portraits behind. The note says the points are inside the dome, not on it, and each is lit only as the spinning screen passes through it.
- would touch: Nothing more. I have seen one small part up close and what is inside it, which is what the task asked.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/piece/swept-volume/", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "2", "view": "dome", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The points are inside the dome, not on it. Move round them: each is lit only as the spinning screen passes through it.", "scrolled": 0}

## Task 10: find by name
Asked: A friend told you this museum has a lenticular picture. You want to see it. Get to it.
First picture: ivy/030.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 98 740` hit [control: Find an object]
- before it, said happened: first look
- sees: The front page of the museum, with the title and the Come in button, and four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Find an object, because I want to find the lenticular picture my friend told me about, and this button looks like a search.
- expects: A search or list screen will open where I can look for an object, maybe by name.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ivy/031.png

**Action 2**: `tap 195 175` hit [control: ]
- before it, said happened: yes. Find an object opened a page titled Find an object, with a box that says Type a name, and a list of objects: Split-flap board, Flip-disc display, Water curtain display, and more below.
- sees: A screen titled Find an object, with an empty box under Type a name, and a short list of objects with small pictures, and a Go back button at the bottom.
- would touch: The box under Type a name, and then I would type lenticular in it, because I want the lenticular picture my friend mentioned and there is no list entry I can see for it.
- expects: The cursor will go into the box, and I can type the word in it.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ivy/032.png

**Action 3**: `type lenticular` hit [None]
- before it, said happened: yes. The box is now active, with an orange outline around it, ready for typing.
- sees: The Find an object screen, with the Type a name box empty and outlined in orange, and the list of objects below.
- would touch: The Type a name box, which is now active, and I would type lenticular in it.
- expects: The word will appear in the box and the list may shrink to matching objects.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ivy/033.png

**Action 4**: `tap 195 320` hit [control: Lenticular display]
- before it, said happened: yes. The word lenticular is in the box, and the list now shows just one result: Lenticular display, with a small picture of an eye on a white panel.
- sees: The box says lenticular, and under it one result, Lenticular display, with a small picture of a blue eye on a white panel. The rest of the screen is empty, and there is a Go back button at the bottom.
- would touch: The Lenticular display entry, to open it, because that is the picture my friend meant.
- expects: The lenticular display will open, probably showing its picture and text, or a view of it.
- screen truth after: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: ivy/034.png

**DONE** after 4 actions. 
- said happened: yes. The lenticular display opened: Lenticular display, Hall 7, Depth, 1912. It shows a large picture of a blue eye on a white board, and the words Touch it to turn it.
- sees: The Lenticular display: a white board with a large blue eye in the middle, on a stand with a label saying view 1 of 9. A bubble says Touch it to turn it. Below it, text starting A sheet of tiny ribbed lenses lies over a picture made of strips. Buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have got to the lenticular picture my friend told me about, which is what the task asked.
- expects: Nothing, since the task is done.
- screen truth at the end: {"at": "/piece/lenticular/", "day": true, "lang": "en", "title": "7 LENTICULAR DISPLAY Hall 7, Depth · 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
