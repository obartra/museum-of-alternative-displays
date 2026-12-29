# Visitor cactus (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/cactus/001.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It says it shows pictures in many ways, from flipping boards to holograms. There are two objects listed, Split-flap board and Flip-disc display, and the words say touch an object to see it move. At the bottom are Find an object, Walk through the halls, and Language.
- would touch: Nothing yet. I would read it as a place to look at old-style displays. The text says touch an object to make it move, so I would touch one of the pictures, but the task says to say what it is and then finish, so I would stop here.
- expects: Nothing happens yet, the task is just to say what this is.
- screen truth at the end: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

## Task 2: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/cactus/002.png
Screen truth: {"at": "#/object/vector-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "az": 24}

**Action 1**: `tap 295 723` hit [control: Look closer]
- before it, said happened: yes, the screen moved on to the next task
- sees: A vector display from 1951. A green round screen shows a clock with hands, on a green box with knobs. Under it: Touch it to see the back. Text starts: Here a television picture tube works like a pen. Buttons at the bottom: All objects, Look closer, Make it dark, Next object.
- would touch: Look closer, the button on the right in the top row. I want to see the small part up close, as the task asks.
- expects: The picture zooms in closer on the object or screen so I can see it better.
- screen truth after: {"at": "#/object/vector-display", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Vector display1951", "view": "trace", "az": 15}
- picture after: /home/claude/visit/shots/cactus/003.png

**DONE** after 1 actions. 
- said happened: yes, the picture zoomed in and now I see green lines close up, with a note that says no dots and no scan lines
- sees: A close-up of glowing green lines on a dark green background. Some lines form a corner. Under them the words say: No dots and no scan lines. Each stroke is one smooth pass of the beam, at any angle. There is a button Touch it for another look.
- would touch: Nothing more, this is the small part I wanted to see up close, so I am finished with this one.
- expects: The task is complete, the next task should come.
- screen truth at the end: {"at": "#/object/vector-display", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Vector display1951", "view": "trace", "az": 15}

## Task 3: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/cactus/004.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 290 722` hit [control: Walk through the halls]
- before it, said happened: yes, the task moved on to this museum front page
- sees: The museum front page again, with the title Museum of Alternative Displays. Two objects are listed, Split-flap board and Flip-disc display. At the bottom are Find an object, Walk through the halls, and Language.
- would touch: Walk through the halls, the button on the right side of the second row of the bottom buttons. The task says to stroll through the rooms as on a real visit.
- expects: The screen changes to show the rooms of the museum, so I can walk through them and pass by some things.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/cactus/005.png

**Action 2**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes, the walk started, I am now in room 1, Mechanics, and it shows a Split-flap board with a sign that says the numbers 145729
- sees: Room 1, called Mechanics. A large black board shows the numbers 1 4 5 7 2 9 in white flaps on a grey frame, with a plate that says Split-flap board. Buttons: Leave the walk, Look at it, Make it dark, Next object.
- would touch: Next object, the dark button on the bottom right, so I can walk past another thing in the halls.
- expects: The screen moves on to the next object in the halls, which will be a different display.
- screen truth after: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/cactus/006.png

**DONE** after 2 actions. 
- said happened: yes, the next object came up. I have now walked past two things in room 1, Mechanics: the Split-flap board and now the Flip-disc display, which shows 14:57 in yellow dots
- sees: Room 1, Mechanics. A yellow dot display showing 14:57 on a black board, with a plate that says Flip-disc display. A small black and white photo of a man is on the left side. Buttons: Leave the walk, Look at it, Make it dark, Next object.
- would touch: Nothing more. The task asked me to go past at least two things, and I have done that, so I am finished.
- expects: The task is complete and the next task should come.
- screen truth at the end: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}

## Task 4: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/cactus/007.png
Screen truth: {"at": "#/object/braille-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Refreshable braille displayFrench application 1974, United States patent 1977", "az": 14}

**Action 1**: `tap 95 800` hit [control: Make it dark]
- before it, said happened: yes, the task was accepted and the screen moved on to a new object, a Refreshable Braille Display
- sees: A grey-metal Refreshable Braille Display, with a green circuit board and white boxes behind it, on a black table in a room with a window. Buttons at the bottom: All objects, Look closer, Make it dark, Next object. Some text at the bottom starts with This display is read.
- would touch: Make it dark, the button on the bottom left. The task asks how this looks at night, when no daylight comes in, and this button seems to do that.
- expects: The room gets darker, so I can see how the display looks at night.
- screen truth after: {"at": "#/object/braille-display", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Refreshable braille displayFrench application 1974, United States patent 1977", "az": 14}
- picture after: /home/claude/visit/shots/cactus/008.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark. The picture now looks like night, and the button at the bottom left now says Make it light
- sees: The same Refreshable Braille Display, now in a dim, dark blue room. The braille display and the table are hard to make out, only faint outlines show. The button on the bottom left now says Make it light.
- would touch: Nothing more. The task asked me to find out how it looks at night, and I have seen that, so I am finished.
- expects: The task is complete and the next task should come.
- screen truth at the end: {"at": "#/object/braille-display", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Refreshable braille displayFrench application 1974, United States patent 1977", "az": 14}

## Task 5: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/cactus/009.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 195 800` hit [control: Language]
- before it, said happened: yes, the task moved on and the screen went back to the museum front page
- sees: The museum front page, Museum of Alternative Displays, with two objects listed. At the bottom are Find an object, Walk through the halls, and a wide button called Language.
- would touch: Language, the wide button at the bottom. The task says to change the whole thing into Spanish, and that button should change the language.
- expects: A list of languages opens, and I should be able to choose Spanish.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/cactus/010.png

**Action 2**: `tap 195 442` hit [control: Español]
- before it, said happened: yes, a list of languages opened with the title Language, and English is the one that is picked
- sees: A list titled Language. The choices are Català, Deutsch, English (picked, shown in black), Español, Esperanto, Français, and one more that is cut off at the bottom. A Close button is at the very bottom.
- would touch: Español, the fourth choice in the list. The task says to put everything into Spanish, and my cousin reads only Spanish.
- expects: The whole page changes to Spanish, and Español becomes the picked choice.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/cactus/011.png

**DONE** after 2 actions. 
- said happened: yes, the whole page changed to Spanish. The title is now Museo de Pantallas Alternativas and the buttons say Buscar un objeto, Pasear por las salas, and Idioma
- sees: The museum front page, now fully in Spanish. It says Museo de pantallas alternativas, with two objects, Panel de láminas and Panel de discos basculantes, and buttons at the bottom in Spanish.
- would touch: Nothing more. The task asked me to put the whole thing into Spanish, and it is all in Spanish now, so I am finished.
- expects: The task is complete and the next task should come.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}

## Task 6: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/cactus/012.png
Screen truth: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}

**Action 1**: `tap 95 722` hit [control: Leave the walk]
- before it, said happened: yes, the task moved on. I am in the room Mechanics again, on the Flip-disc display, which now shows 14:59. The writing here is in English, not Spanish, which is confusing
- sees: Room 1, Mechanics. A yellow display showing 14:59 on a black board, with a plate that says Flip-disc display. Buttons at the bottom: Leave the walk, Look at it, Make it dark, Next object.
- would touch: Leave the walk, the button on the bottom left. I have had enough of walking around, so I want to get out of the building.
- expects: I leave the walk and go back to the museum front page, out of the rooms.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "flip-disc"}
- picture after: /home/claude/visit/shots/cactus/013.png

**Action 2**: `phoneback` hit [None]
- before it, said happened: yes, I left the walk and I am back on the museum front page. It is in English again, which is confusing, and it does not look like I am outside yet
- sees: The museum front page in English, Museum of Alternative Displays, with Split-flap board and Flip-disc display listed. No outside view, and no exit sign. At the bottom are Find an object, Walk through the halls, and Language.
- would touch: I would press the phone's back button, since there is no door or exit on the screen and I want to get out of the museum altogether.
- expects: The museum closes or I go back to the screen before it, which should take me out of the building.
- screen truth after: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/cactus/014.png

**GIVEUP** after 2 actions. I cannot find a way out of the building. Leave the walk and the phone back button both brought me back into the Mechanics room and the museum front page, and no button on the screen says exit.
- said happened: no, the back button took me back into the room Mechanics, on the Flip-disc display, not out of the building
- sees: The same room, Mechanics, with the yellow Flip-disc display showing 14:59. Buttons: Leave the walk, Look at it, Make it dark, Next object. There is no button that says exit or outside.
- would touch: Nothing on the screen takes me out of the building. I have tried leaving the walk and the back button, and both brought me back here. I am tired of guessing.
- expects: I cannot tell how to get out, so I stop here.
- screen truth at the end: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}

## Task 7: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/cactus/015.png
Screen truth: {"at": "#/object/swept-volume", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Swept-volume display1961", "az": 24}

**Action 1**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes, the task moved on to a new screen, the Swept-volume display from 1961, under a glass dome
- sees: A Swept-volume display from 1961. A round glass dome sits on a black base on a concrete block, with a light shape inside. Text starts: A screen spins through a volume of space while a fast. Buttons: All objects, Look closer, Make it dark, Next object.
- would touch: Next object, the dark button on the bottom right. The task says to go to the one after this one, and this button goes to the next object.
- expects: The screen moves to the object that comes after the Swept-volume display.
- screen truth after: {"at": "#/object/static-volume", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Static-volume display1996", "az": 32}
- picture after: /home/claude/visit/shots/cactus/016.png

**DONE** after 1 actions. 
- said happened: yes, the screen moved to the object after the Swept-volume display, which is the Static-volume display from 1996
- sees: The Static-volume display from 1996. A glass box holds a glowing curved shape in yellow light, next to a small black box with a screen showing green, red and blue rings. Text starts: Any point inside a block of space can be made to give off.
- would touch: Nothing more. The task was to go to the one that comes after the one I had seen, and I am on it now, so I am finished.
- expects: The task is complete and the next task should come.
- screen truth at the end: {"at": "#/object/static-volume", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Static-volume display1996", "az": 32}

## Task 8: find by name
Asked: A friend told you this museum has a stage trick called Pepper's ghost. You want to see it. Get to it.
First picture: /home/claude/visit/shots/cactus/017.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 95 722` hit [control: Find an object]
- before it, said happened: yes, the task moved on, and the screen is back on the museum front page in English
- sees: The museum front page, Museum of Alternative Displays, with two objects listed, Split-flap board and Flip-disc display. At the bottom are Find an object, Walk through the halls, and Language.
- would touch: Find an object, the button on the bottom left. I want to find Pepper's ghost, and this button looks like it will help me search for an object by name.
- expects: A search box or a list of objects opens, where I can look for Pepper's ghost.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/cactus/018.png

**Action 2**: `tap 195 107` hit [control: Type a name]
- before it, said happened: yes, a Find an object screen opened, with a box that says Type a name and a list of objects
- sees: The screen says Find an object, with a box at the top that says Type a name. Below it is a list: Split-flap board, Flip-disc display, Water curtain display, and Mechanical, which is cut off. A Close button is at the bottom.
- would touch: The Type a name box at the top, so I can write Pepper's ghost there and look for it.
- expects: The box gets selected and the keyboard comes up, so I can type the name.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/cactus/019.png

**Action 3**: `type Pepper's ghost` hit [None]
- before it, said happened: yes, the Type a name box is now selected, with an orange edge around it
- sees: The Find an object screen. The Type a name box at the top has an orange edge, so it is active and ready for typing. The list below still shows Split-flap board, Flip-disc display, Water curtain display, and Mechanical.
- would touch: The name box is ready, so I type the name of the trick my friend told me about, Pepper's ghost.
- expects: The letters appear in the box and the list gets shorter to show the object that matches.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/cactus/020.png

**Action 4**: `tap 250 240` hit [control: Pepper's ghost]
- before it, said happened: yes, the name Pepper's ghost is in the box, and one result shows up below it, also called Pepper's ghost
- sees: The Find an object screen with Pepper's ghost typed in the box. One result is listed, with a picture of a red curtain and a glowing figure on a stage, and the name Pepper's ghost. A Close button is at the bottom.
- would touch: The Pepper's ghost result, the one picture in the list, which is what my friend described.
- expects: The screen opens the Pepper's ghost object, so I can see the trick.
- screen truth after: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/cactus/021.png

**DONE** after 4 actions. 
- said happened: yes, the Pepper's ghost object opened. It is a stage with red curtains and a pale glowing figure, dated 1862
- sees: Pepper's ghost from 1862. A small stage with red curtains and a pale figure in the middle. Text starts: A tilted sheet of glass reflects something bright that the audience cannot see.
- would touch: Nothing more. I got to Pepper's ghost, which is what my friend said I should see, so I am finished.
- expects: The task is complete and the next task should come.
- screen truth at the end: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}

## Task 9: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/cactus/022.png
Screen truth: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

**Action 1**: `tap 195 424` hit [control: Touch it to see the back]
- before it, said happened: yes, the task moved on to a new object, the Nixie tube from 1955, which shows 180225 in orange digits
- sees: A Nixie tube from 1955, a row of six glowing orange numerals on a wooden base, on a grey block. Under the picture is a button: Touch it to see the back. Text starts: Ten numerals etched from thin sheet metal sit one behind another in.
- would touch: Touch it to see the back, the button under the picture. The task asks what it looks like from behind.
- expects: The picture turns around so I can see the back of the Nixie tube.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -160}
- picture after: /home/claude/visit/shots/cactus/023.png

**DONE** after 1 actions. 
- said happened: yes, the Nixie tube turned around and I can see the back. It shows six glass tubes with dark insides and small orange glows
- sees: The back of the Nixie tube. Six dark glass tubes sit in a row on a wooden base, with small orange glows at their bottoms. The button now says Touch it to see the front. Text still starts: Ten numerals etched from thin sheet metal sit one behind another in.
- would touch: Nothing more. I have seen what it looks like from behind, which is what the task asked, so I am finished.
- expects: The task is complete and the next task should come.
- screen truth at the end: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -160}

## Task 10: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/cactus/024.png
Screen truth: {"at": "#/object/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "az": 30}

**Action 1**: `tap 95 722` hit [control: All objects]
- before it, said happened: yes, the task moved on to a new object, the Cathode ray tube from 1897, which shows 15:03:16 on a round green screen
- sees: A Cathode ray tube from 1897, a round dark green screen on a stand, showing the time 15:03:16. Under the picture is a button: Touch it to see the back. Text starts: One beam of electrons, steered by magnets, paints the whole picture on a. Buttons at the bottom: All objects, Look closer, Make it dark, Next object.
- would touch: All objects, the button on the bottom left. The task asks me to get back to the front page, and this button should list the museum's objects, which is probably where the front page is.
- expects: The list of all objects opens, or the museum front page comes up, which is where I started.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 30}
- picture after: /home/claude/visit/shots/cactus/025.png

**DONE** after 1 actions. 
- said happened: yes, I am back on the museum front page, the same screen I first saw, with Split-flap board and Flip-disc display listed
- sees: The museum front page, Museum of Alternative Displays, the same screen as my first task. Split-flap board and Flip-disc display are listed, with the buttons Find an object, Walk through the halls, and Language at the bottom.
- would touch: Nothing more. I am back on the front page where I started, which is what the task asked, so I am finished.
- expects: The task is complete and the sequence should end.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 30}
