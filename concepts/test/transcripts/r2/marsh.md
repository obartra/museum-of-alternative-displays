# Visitor marsh (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/marsh/001.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. A list of four pictures of old screens that show a picture in odd ways: split-flap board, flip-disc display, water curtain display, mechanical television. Touch an object to see it move. Three buttons at the bottom: Find an object, Walk through the halls, Language.
- would touch: The split-flap board, because the words say touch an object to see it move and it looks like it has little flaps that would flip.
- expects: The split-flap board would move and show numbers flipping.
- screen truth at the end: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

## Task 2: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/marsh/002.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 195 800` hit [control: Walk through the halls]
- before it, said happened: first look
- sees: The same museum list page. Bottom row has three buttons. The middle one says Walk through the halls and has a little walking person icon.
- would touch: Walk through the halls, the middle button at the bottom, because it says walk through and I want to stroll around.
- expects: A hall of the museum opens and I can move through it, with things to look at along the way.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/marsh/003.png

**Action 2**: `tap 336 800` hit [control: Next object]
- before it, said happened: yes, I am walking through the halls now. I am in room 1, Mechanics, looking at the split-flap board, which shows numbers 150756 flipping. I got past nothing yet, I stopped at the first thing.
- sees: A room called Mechanics. A split-flap board with numbers on it, a label that says SPLIT-FLAP BOARD, Gino Valle 1956. At the bottom: Leave the walk, Look at it, Make it dark, Next object.
- would touch: Next object, on the right side, because I want to go past this thing to the next one and see more.
- expects: The view moves on to another object in the room.
- screen truth after: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/marsh/004.png

**DONE** after 2 actions. 
- said happened: yes, Next object moved me past the split-flap board. Now I see the flip-disc display, showing 15:08 in yellow dots. That makes two things I walked past, so I am done with this one.
- sees: Another view in the room Mechanics. A yellow dot clock showing 15:08 with a label FLIP-DISC DISPLAY, Kenyon Taylor, patent applied for. A small photo of a man on the left. Bottom buttons are the same: Leave the walk, Look at it, Make it dark, Next object.
- would touch: Nothing more, I think this is enough walking for this task.
- expects: The task would end here.
- screen truth at the end: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}

## Task 3: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/marsh/005.png
Screen truth: {"at": "#/object/plasma-panel", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Plasma display panel1964", "az": 24}

**Action 1**: `tap 195 521` hit [control: Touch it to see the back]
- before it, said happened: yes, the last action got me out of the walk view into a room 2 object. I see a Plasma Display Panel from 1964 now, an orange screen showing 15:08:47.
- sees: A plasma display panel, an old computer-looking screen with orange glowing dots, shown with a keyboard in front. Heading PLASMA DISPLAY PANEL 1964. A white button says Touch it to see the back. Some text below about glass sheets and tiny gas cells.
- would touch: The white button that says Touch it to see the back, in the middle of the picture, because the task asks me to see what is behind it and the button says exactly that.
- expects: The object turns around so I can see the back of it.
- screen truth after: {"at": "#/object/plasma-panel", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Plasma display panel1964", "az": -156}
- picture after: /home/claude/visit/shots/marsh/006.png

**DONE** after 1 actions. 
- said happened: yes, the object turned and I can see the back now. It is a cream-colored box with a round speaker grille, a small label that says PLASMA TERMINAL, and vents on the side. I found out what it looks like from behind, so I am done with this one.
- sees: The back of the plasma display: a boxy cream machine with a round grille like a speaker, vents on the right, and a small label. Button now says Touch it to see the front.
- would touch: Nothing else, I have seen the back.
- expects: The task ends here.
- screen truth at the end: {"at": "#/object/plasma-panel", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Plasma display panel1964", "az": -156}

## Task 4: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/marsh/007.png
Screen truth: {"at": "#/walk/mechanical-television", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "mechanical-television", "az": 0}

**Action 1**: `tap 52 790` hit [control: Leave the walk]
- before it, said happened: yes, I moved past the flip-disc display and the plasma panel in the last tasks, and now I am looking at the Mechanical television by Paul Nipkow 1926, which is a grey disc with holes and a small screen showing 15 99. I have had enough of walking, so I want to leave.
- sees: Mechanics room again. A grey metal disc with holes, a small screen on the right, and photos of men on the wall behind. At the bottom: Leave the walk, Look at it, Make it dark, Next object.
- would touch: Leave the walk, the left button at the bottom, because it says leave and I am tired of walking through.
- expects: I stop walking and get back out of the hall to the museum list or the outside of the building.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "mechanical-television"}
- picture after: /home/claude/visit/shots/marsh/008.png

**Action 2**: `phoneback` hit [None]
- before it, said happened: yes, Leave the walk took me out of the halls back to the front list of the museum. This is not outside, I am still on the museum page. I am tired of the building, so I want to go all the way out.
- sees: The museum front list again, with four displays and three buttons at the bottom: Find an object, Walk through the halls, Language.
- would touch: The phone's back button, because I want to get out of this whole museum and the back button takes you out.
- expects: I leave the museum page and go back to where I was before.
- screen truth after: {"at": "#/walk/mechanical-television", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "mechanical-television", "az": 0}
- picture after: /home/claude/visit/shots/marsh/009.png

**Action 3**: `tap 52 790` hit [control: Leave the walk]
- before it, said happened: no, the back button did not get me out. It took me back into the walk, to the Mechanical television again. I am still in the building and I am annoyed.
- sees: The Mechanics room with the grey disc Mechanical television and the photos of men behind it. Same buttons at the bottom: Leave the walk, Look at it, Make it dark, Next object.
- would touch: Leave the walk again, the left button, because it is the only button that gets me out of the room.
- expects: I get out of the walk and back to the museum front list.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "mechanical-television"}
- picture after: /home/claude/visit/shots/marsh/010.png

**GIVEUP** after 3 actions. no exit button on this page, Leave the walk and the phone back button only took me around inside the museum
- said happened: no, Leave the walk only brought me back to the front list of the museum. There is no door or exit on this page, and the back button went back into the walk. I still see the museum.
- sees: The museum front list again. Four displays and three buttons: Find an object, Walk through the halls, Language. Nothing says exit or leave the building.
- would touch: Nothing on this page looks like a door or an exit, so I would stop trying.
- expects: Nothing, I can't find a way out here.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "mechanical-television"}

## Task 5: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/marsh/011.png
Screen truth: {"at": "#/object/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "az": 30}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: no, the giveup did not end the task, the test moved on to the next one. I am now looking at a Cathode Ray Tube from 1897, a round grey screen showing 15:10:38 with a tube sticking out of the back.
- sees: A cathode ray tube from 1897: a round glass screen with a clock 15:10:38 on it, on a grey stand, on a concrete block with number 2. Buttons at the bottom: All objects, Look closer, Make it dark, Next object. The text below is hard to read, it is long.
- would touch: Make it dark, the third button at the bottom, because the task asks how it looks at night, and this button says dark.
- expects: The room gets dark, and I can see how the screen glows in the night.
- screen truth after: {"at": "#/object/cathode-ray-tube", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Cathode ray tube1897", "az": 30}
- picture after: /home/claude/visit/shots/marsh/012.png

**DONE** after 1 actions. 
- said happened: yes, Make it dark turned the room dark, like night, with city lights in the window. The clock on the tube glows brighter now at 15:11:11. I found out how it looks at night, so I am done.
- sees: The same cathode ray tube in a dark room. The screen glows with the time 15:11:11. Outside the window there are city lights. The button now says Make it light.
- would touch: Nothing more, I have seen how it looks at night.
- expects: The task ends here.
- screen truth at the end: {"at": "#/object/cathode-ray-tube", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Cathode ray tube1897", "az": 30}

## Task 6: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/marsh/013.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 320 790` hit [control: Language]
- before it, said happened: yes, the last one ended and this new task came up on the same museum page. The page is still in English.
- sees: The museum front list in English. At the bottom, a button with a globe icon labelled Language, in the right corner.
- would touch: The Language button with the globe, the right button at the bottom, because the task says to put everything in Spanish and that is where a language would be chosen.
- expects: A list of languages opens so I can pick Spanish.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/marsh/014.png

**Action 2**: `tap 200 497` hit [control: Español]
- before it, said happened: yes, the Language button opened a list of languages, with Català, Deutsch, English, Español, Esperanto and Français. English is highlighted.
- sees: A language list. Català, Deutsch, English (selected, dark), Español, Esperanto, and a Français row cut off at the bottom. A Close button at the bottom.
- would touch: Español, the fourth box in the list, because the task says the cousin reads only Spanish.
- expects: The whole page changes to Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/marsh/015.png

**DONE** after 2 actions. 
- said happened: yes, the page changed to Spanish. The title is now MUSEO DE PANTALLAS ALTERNATIVAS and the buttons say Buscar un objeto, Pasear por las salas and Idioma. I put the whole thing in Spanish, so I am done.
- sees: The museum front list, now in Spanish: Museo de pantallas alternativas, with Panel de láminas, Panel de discos basculantes, Cortina de agua digital, and Televisión mecánica. Bottom buttons in Spanish.
- would touch: Nothing more, the page is in Spanish now.
- expects: The task ends here.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}

## Task 7: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/marsh/016.png
Screen truth: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

**Action 1**: `tap 146 790` hit [control: Look closer]
- before it, said happened: yes, the page is now in Spanish, and the new task put me on a Neon Sign. It is a red and blue sign with digits made of glass tubes, shown in 1910.
- sees: A neon sign made of glowing red tubes shaped like digits, with a blue outline around it. The bottom has four buttons: All objects, Look closer, Make it dark, Next object. A bit of text explains neon glows red-orange.
- would touch: Look closer, the second button at the bottom, because I want to get my nose against a small part of it.
- expects: The picture zooms in on a small part of the sign, so I can see the tubes up close.
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}
- picture after: /home/claude/visit/shots/marsh/017.png

**DONE** after 1 actions. 
- said happened: yes, Look closer zoomed in on one glass tube. It is a glowing orange-red tube with grey tubes going back into the board, and the words say each tube bends back to an electrode.
- sees: A close view of one glowing orange glass tube against a dark background, with grey tubes around it. Under the picture a line says each tube bends back through the board to an electrode. Buttons: All objects, Step back, Make it dark, Next object.
- would touch: Nothing more, I looked at a small part really close up and saw what is inside it, which is what the task asked for.
- expects: The task ends here.
- screen truth at the end: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}

## Task 8: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/marsh/018.png
Screen truth: {"at": "#/object/stereoscope", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Stereoscope and 3D glasses1838", "az": -8}

**Action 1**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, Look closer showed me one small tube, and this new task came up. Now I am on a Stereoscope and 3D Glasses from 1838, a wooden viewer on a post with red and blue glasses on a round base.
- sees: A wooden stereoscope viewer on a post, with a card showing a factory, and red and blue 3D glasses on a round base. Bottom buttons: All objects, Look closer, Make it dark, Next object. The text talks about two pictures for each eye.
- would touch: Next object, the far right button at the bottom, because the task says go to the one after this one.
- expects: The view moves to the next object in the museum.
- screen truth after: {"at": "#/object/stereo-glasses", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Glasses that pick an eye1853, 1922 and 1936", "az": 12}
- picture after: /home/claude/visit/shots/marsh/019.png

**DONE** after 1 actions. 
- said happened: yes, Next object took me past the stereoscope to the next one, Glasses that pick an eye, dated 1853, 1922 and 1936. It shows a red and cyan cube drawing on a screen.
- sees: A flat screen on a wooden stand, showing a drawn cube in red and blue-green lines, with the words red + cyan under it. Bottom buttons: All objects, Look closer, Make it dark, Next object. A line of text says one screen carries a picture for each eye.
- would touch: Nothing more. I went to the one that came after the stereoscope, so this task is finished.
- expects: The task ends here.
- screen truth at the end: {"at": "#/object/stereo-glasses", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Glasses that pick an eye1853, 1922 and 1936", "az": 12}

## Task 9: find by name
Asked: A friend told you this museum has a stage trick called Pepper's ghost. You want to see it. Get to it.
First picture: /home/claude/visit/shots/marsh/020.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 68 790` hit [control: Find an object]
- before it, said happened: yes, the last one ended and this new one came up on the museum front list. The page is back in English, which surprised me a bit, but the words are readable.
- sees: The museum front list in English. Four displays, and three buttons at the bottom: Find an object, Walk through the halls, Language.
- would touch: Find an object, the left button at the bottom with a magnifying glass, because the task is to find a stage trick called Pepper's ghost and this button looks like a search.
- expects: A search box opens where I can type a word to find the object.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/marsh/021.png

**Action 2**: `tap 195 92` hit [control: Type a name]
- before it, said happened: yes, Find an object opened a search screen called FIND AN OBJECT with a box that says Type a name, and a list of displays under it.
- sees: A search screen. A box at the top says Type a name. Below it is a list of the displays with pictures: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, and more below.
- would touch: The Type a name box at the top, because I want to type Pepper's ghost there.
- expects: A keyboard comes up so I can type the name into the box.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/marsh/022.png

**Action 3**: `type Pepper's ghost` hit [None]
- before it, said happened: yes, the Type a name box is now selected with an orange border, and the cursor is in it.
- sees: The same Find an object screen. The Type a name box is now outlined in orange, so it is ready to write in. The list of displays is below.
- would touch: I would type the words Pepper's ghost into the box, because that is the stage trick the friend told me about.
- expects: The list gets shorter and shows only the object called Pepper's ghost.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/marsh/023.png

**Action 4**: `tap 195 200` hit [control: Pepper's ghost]
- before it, said happened: yes, I typed Pepper's ghost and the list shows just one result, Pepper's ghost, with a picture of a small red stage with a figure in it.
- sees: The search screen with Pepper's ghost typed in the box. One result below it: a picture of a small stage with red curtains and a glowing figure, with the words Pepper's ghost.
- would touch: The Pepper's ghost result, the box with the stage picture, because it is exactly the trick I was told about.
- expects: The museum opens the Pepper's ghost object, where I can see the trick.
- screen truth after: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/marsh/024.png

**DONE** after 4 actions. 
- said happened: yes, the Pepper's ghost result opened. I am looking at a small stage from 1862 with red curtains and a pale figure on it, and I got to the trick.
- sees: A small wooden stage with red curtains, columns on both sides, and a pale glowing figure on the stage. Heading PEPPER'S GHOST 1862. Text says a tilted sheet of glass reflects something bright. Buttons: All objects, Look closer, Make it dark, Next object.
- would touch: Nothing more, I found Pepper's ghost, which is what the friend said I would want to see.
- expects: The task ends here.
- screen truth at the end: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}

## Task 10: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/marsh/025.png
Screen truth: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

**Action 1**: `tap 52 790` hit [control: All objects]
- before it, said happened: yes, the Pepper's ghost task finished and this last one came up. I am now on a Nixie Tube from 1955, ten numerals in glowing tubes showing 1035 50 with the numbers lit.
- sees: A nixie tube display: six glowing tubes with numbers in them on a wooden base, on a concrete block with the number 2. Buttons at the bottom: All objects, Look closer, Make it dark, Next object.
- would touch: All objects, the left button at the bottom with the arrow, because it says all objects and the first thing I saw was the list of all the displays.
- expects: The list of displays comes back, which was the first page I saw.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 20}
- picture after: /home/claude/visit/shots/marsh/026.png

**DONE** after 1 actions. 
- said happened: yes, All objects brought me back to the front page of the museum, the same list I saw in my very first task. I am back where I started, so I am done.
- sees: The museum front page: Museum of Alternative Displays, with four displays listed and the buttons Find an object, Walk through the halls, Language. It is the same as the first picture I saw.
- would touch: Nothing more, I am back on the front page.
- expects: The task ends here.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 20}
