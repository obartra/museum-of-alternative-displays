# Visitor yew (75)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/yew/001.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows different ways to show a picture: a split-flap board, a flip-disc display, a water curtain display and a mechanical television. Under the title it says touch an object to see it move. At the bottom there are three buttons: Find an object, Walk through the halls, and Language.
- would touch: Nothing yet. I would read the words first. The task says I am done, so I touch nothing.
- expects: Nothing happens, because I have not touched anything. I expect the task to end here.
- screen truth at the end: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

## Task 2: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/yew/002.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 320 790` hit [control: Language]
- before it, said happened: yes, I finished the first task and the page is still the same
- sees: The same museum page. At the bottom right there is a button with a globe and the word Language. I cannot read Spanish here, so I need to find a button for changing the language.
- would touch: The Language button at the bottom right, because it has a globe, which means languages.
- expects: A list of languages should open, so I can pick Spanish.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/yew/003.png

**Action 2**: `tap 195 497` hit [control: Español]
- before it, said happened: yes, the Language button opened a list of languages
- sees: A list titled Language. The choices are Català, Deutsch, English (highlighted in black), Español, Esperanto, and a cut off word that starts with Fr. There is a Close button at the bottom.
- would touch: The Español button, because my cousin reads Spanish and the word is easy to recognize.
- expects: The page should change to Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/yew/004.png

**DONE** after 2 actions. 
- said happened: yes, the page changed to Spanish, and the title, the text and the buttons are all in Spanish now
- sees: The whole museum page is in Spanish: Museo de pantallas alternativas, the description, Toca un objeto para verlo moverse, the four display names, and the buttons Buscar un objeto, Pasear por las salas, and Idioma.
- would touch: Nothing. The task is to put the whole thing into Spanish, and it is now.
- expects: Nothing happens if I touch nothing. I expect the task to be finished.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}

## Task 3: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/yew/005.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 195 790` hit [control: Walk through the halls]
- before it, said happened: no, the page is in English again. The Spanish I chose is gone, so the last step did not stay
- sees: The museum page is back in English. It has the same four displays and the same three buttons at the bottom: Find an object, Walk through the halls, and Language.
- would touch: The Walk through the halls button in the middle at the bottom, because the task says to stroll through the rooms.
- expects: The screen should change and show the rooms of the museum, so I can move past some things.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/yew/006.png

**Action 2**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, the walk opened. I am in room 1, Mechanics, looking at the split-flap board
- sees: A room called 1 Mechanics. In the middle is a split-flap board that shows the numbers 144722, with a plate that says Split-flap board, Gine Valle, 1956. At the bottom there are four buttons: Leave the walk, Look at it, Make it dark, and Next object, which is black and on the right.
- would touch: The Next object button at the bottom right, because it has an arrow and the word next. I want to go past this one to the next thing.
- expects: The screen should show another object in the room, so I have passed this one.
- screen truth after: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/yew/007.png

**Action 3**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, I went past the split-flap board, and now I am at the flip-disc display in room 1, Mechanics. That is one thing passed. I want to pass one more
- sees: The same room, Mechanics. Now a flip-disc display shows 14:47 in yellow dots, with a small photo of a man on the left and a plate that says Flip-disc display, Kenyon Taylor, patent applied for. The buttons are the same: Leave the walk, Look at it, Make it dark, and Next object.
- would touch: The Next object button again, the black one on the right, to go past this second thing.
- expects: A third object should show, which means I have now passed two things.
- screen truth after: {"at": "#/walk/water-curtain", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/yew/008.png

**DONE** after 3 actions. 
- said happened: yes, I went past two things: the split-flap board and the flip-disc display. Now I see the water curtain display, in room 1, Mechanics. I think I have walked through the rooms as on a visit, so I am done
- sees: Room 1, Mechanics. A water curtain display stands in the middle, a grey panel with a frame, and a plate that says Water curtain display, Julius Pepp, patent applied for. The same four buttons are at the bottom.
- would touch: Nothing. The task is done, so I do not touch anything more.
- expects: Nothing happens, and I expect the task to be finished.
- screen truth at the end: {"at": "#/walk/water-curtain", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}

## Task 4: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/yew/009.png
Screen truth: {"at": "#/object/vector-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "az": 24}

**Action 1**: `tap 53 790` hit [control: All objects]
- before it, said happened: yes, the walk opened and I went past two things. Now I am looking at a vector display from 1951 in room 2, with a green clock on the screen
- sees: A green vector display from 1951, a screen that draws a clock. At the bottom there are four buttons: All objects with a back arrow on the left, Look closer, Make it dark, and Next object. The text at the bottom explains how a picture tube draws lines.
- would touch: The All objects button on the bottom left, with the back arrow, because I want to go back to where I came in.
- expects: The screen should go back to a list or to the front page of the museum, where I first started.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 24}
- picture after: /home/claude/visit/shots/yew/010.png

**DONE** after 1 actions. 
- said happened: yes, the All objects button took me back to the front page, the Museum of Alternative Displays, which is where I came in
- sees: The front page of the museum again, in English, with the four displays and the bottom buttons Find an object, Walk through the halls, and Language. It looks just like my first picture.
- would touch: Nothing. I am back on the front page, so the task is done.
- expects: Nothing happens. I expect the task to be finished.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 24}

## Task 5: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/yew/011.png
Screen truth: {"at": "#/walk/magic-lantern", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "4Light valves", "hallPiece": "magic-lantern", "az": 0}

**Action 1**: `tap 53 790` hit [control: Leave the walk]
- before it, said happened: yes, the front page is back, and I am done with that task. Now I am in room 4, Light valves, looking at a magic lantern in a dark frame with a yellow plate
- sees: Room 4, Light valves. A magic lantern stands on a wooden table in front of a white screen, with a yellow plate that says Magic lantern, Christiaan Huygens, by 1659. Bottom buttons: Leave the walk with a back arrow on the left, Look at it, Make it dark, and Next object.
- would touch: Leave the walk, the button on the bottom left with the back arrow. I have had enough of walking around, so I want to leave.
- expects: The walk should stop and I should go back to the museum page or outside the building.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "magic-lantern"}
- picture after: /home/claude/visit/shots/yew/012.png

**DONE** after 1 actions. 
- said happened: yes, Leave the walk took me out of room 4 and back to the front page of the museum. I do not see a door or the word exit anywhere, but I am no longer in the halls, so I think I am out
- sees: The front page of the museum, with the four displays and the bottom buttons Find an object, Walk through the halls, and Language. There is no picture of a door or an exit on this page.
- would touch: Nothing. I have left the rooms, so I stop here.
- expects: Nothing happens, and I expect the task to be finished.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "magic-lantern"}

## Task 6: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/yew/013.png
Screen truth: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

**Action 1**: `tap 200 280` hit [the picture itself]
- before it, said happened: yes, I am back at the front page, and I am now looking at a Nixie tube from 1955 in a glass case, with the numbers 430 09 lit up in orange
- sees: A Nixie tube display from 1955 with six glowing orange numbers on a wooden bar, sitting on a grey stone block. Under the picture it says: Touch it to see the back. The text says ten numerals are etched from thin sheet metal and one glows.
- would touch: The Nixie tube itself, in the middle of the picture, because the words say to touch it to see the back.
- expects: The tube should turn around so I can see it from behind.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -160}
- picture after: /home/claude/visit/shots/yew/014.png

**DONE** after 1 actions. 
- said happened: yes, the Nixie tube turned, and now I can see the back. The numbers are no longer facing me, and I see six dark tubes with a few little orange lights
- sees: The back of the Nixie tube. Six glass tubes stand in a row on a wooden bar, dark from behind, with a few orange glows. The button now says Touch it to see the front.
- would touch: Nothing more. I have seen the back, which is what I wanted to find out, so I stop here.
- expects: Nothing happens, and I expect the task to be finished.
- screen truth at the end: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -160}

## Task 7: find by name
Asked: A friend told you this museum has a stage trick called Pepper's ghost. You want to see it. Get to it.
First picture: /home/claude/visit/shots/yew/015.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 68 790` hit [control: Find an object]
- before it, said happened: yes, I turned the Nixie tube and saw its back. Now I am on the front page again. I do not see Pepper's ghost in the four displays, so I will try Find an object, the search button on the bottom left
- sees: The front page of the museum. The four displays are split-flap board, flip-disc display, water curtain display and mechanical television. None says Pepper's ghost. The bottom left button is Find an object, with a magnifying glass.
- would touch: Find an object, the magnifying glass on the bottom left, because I can search there for the name Pepper's ghost.
- expects: A search box should open where I can type a name.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/yew/016.png

**Action 2**: `tap 195 92` hit [control: Type a name]
- before it, said happened: yes, the Find an object screen opened. It has a box that says Type a name and a list of the displays
- sees: A screen titled Find an object. At the top there is an empty box that says Type a name. Under it is a list of pictures with names: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, and more below. A Close button is at the bottom.
- would touch: The Type a name box at the top, so I can type Pepper's ghost into it.
- expects: The box should be ready for typing, with a cursor in it.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/yew/017.png

**Action 3**: `type Pepper's ghost` hit [None]
- before it, said happened: yes, the name box is now selected, with an orange border and a blinking place to type
- sees: The Find an object screen. The Type a name box has an orange border, so it is ready. The list of displays is below it.
- would touch: The box, and I type Pepper's ghost into it, the name my friend gave me.
- expects: The list should shrink to show only the object named Pepper's ghost.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/yew/018.png

**Action 4**: `tap 260 200` hit [control: Pepper's ghost]
- before it, said happened: yes, the list shrank to one item called Pepper's ghost, with a picture of a stage with a red curtain
- sees: The search shows Pepper's ghost in the box and one picture below it: a small stage with a red curtain and a figure in the middle. It is the only result.
- would touch: The Pepper's ghost picture, because that is the trick my friend told me about.
- expects: The page should open the Pepper's ghost object so I can see it.
- screen truth after: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/yew/019.png

**DONE** after 4 actions. 
- said happened: yes, Pepper's ghost opened. It is a small stage from 1862 with a red curtain and a pale figure on it. The words under it say a tilted sheet of glass reflects something bright
- sees: Pepper's ghost, 1862, a little stage with red curtains and a pale figure on it, on a grey block numbered 6. Under the picture it says a tilted sheet of glass reflects something the audience cannot see, and that you can press a Sit down button for a seat.
- would touch: Nothing more. I got to Pepper's ghost, which is what I was asked to do, so I stop here.
- expects: Nothing happens, and I expect the task to be finished.
- screen truth at the end: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}

## Task 8: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/yew/020.png
Screen truth: {"at": "#/object/camera-obscura", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Camera obscuraabout 300 BCE", "az": 34}

**Action 1**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, Pepper's ghost opened and I am now looking at a Camera obscura from about 300 BCE, a box with a small hole and a picture on the wall. I have seen enough of this one
- sees: Camera obscura, about 300 BCE. A wooden box with a black hood and a picture on its inside wall, on a grey block numbered 4. The words say a small hole in a dark room lets in light and the view appears upside down. At the bottom the button Next object is on the right, with a picture of another display.
- would touch: The Next object button at the bottom right, because it has an arrow and the words next object, and the task says to go to the one after this.
- expects: The screen should change to the next object in the museum.
- screen truth after: {"at": "#/object/shadow-play", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Shadow playabout 1000 CE or earlier", "az": -26}
- picture after: /home/claude/visit/shots/yew/021.png

**DONE** after 1 actions. 
- said happened: yes, Next object took me to the next one, Shadow play, about 1000 CE or earlier, a cloth screen with a deer and a tree shadow. That is the one after the camera obscura, so I am done with this task
- sees: Shadow play, about 1000 CE or earlier. A cloth screen in a wooden frame with a deer and a tree painted in shadow, on a grey block numbered 4. The words say a lamp shines on the cloth from behind and flat figures cast the shadows.
- would touch: Nothing more. I have moved to the one after the camera obscura, which is what I was asked, so I stop here.
- expects: Nothing happens, and I expect the task to be finished.
- screen truth at the end: {"at": "#/object/shadow-play", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Shadow playabout 1000 CE or earlier", "az": -26}

## Task 9: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/yew/022.png
Screen truth: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}

**Action 1**: `tap 146 790` hit [control: Look closer]
- before it, said happened: yes, Shadow play is done. Now I am looking at a Moving-letter news sign from 1928, a box with a small lit board that shows letters
- sees: Moving-letter news sign, 1928. A cream-coloured sign with a lit strip of letters in the middle and a red stripe below, on a grey block numbered 2. The words say headlines seem to slide round a building on a band of light bulbs. At the bottom is a button called Look closer, which shows a close-up picture.
- would touch: The Look closer button, the second one at the bottom, because the task says I want to see one small part really well, nose against it.
- expects: The screen should zoom in close to a small part of the sign.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}
- picture after: /home/claude/visit/shots/yew/023.png

**DONE** after 1 actions. 
- said happened: yes, Look closer worked. I now see a close picture inside the sign: metal letters running under a row of brushes, with orange bristles and a black pipe at the top
- sees: A close-up of the inside of the moving-letter sign. Metal letters ride on a brown track under a row of orange brushes, and a black cable goes up at the top. The words say where metal touches a brush, one lamp outside lights.
- would touch: Nothing more. I can see what is inside the small part, which is what the task asked, so I stop here.
- expects: Nothing happens, and I expect the task to be finished.
- screen truth at the end: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/yew/024.png
Screen truth: {"at": "#/object/braille-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Refreshable braille displayFrench application 1974, United States patent 1977", "az": 14}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: yes, Look closer showed the inside of the sign. Now I am on a Refreshable braille display, French application 1974, with rows of raised pins and a grey keyboard-like panel
- sees: Refreshable braille display, French application 1974, United States patent 1977. A grey panel with rows of white raised dots, with a small green board beside it, on a block. The words say the display is read by touch. At the bottom is a button called Make it dark, which shows the object in the dark.
- would touch: The Make it dark button, the third one at the bottom, because the task asks how it looks at night with no daylight.
- expects: The room should go dark, so I can see how the display looks at night.
- screen truth after: {"at": "#/object/braille-display", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Refreshable braille displayFrench application 1974, United States patent 1977", "az": 14}
- picture after: /home/claude/visit/shots/yew/025.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark, and the braille display is now seen in the night, with a dim light on the pins. The button now says Make it light
- sees: The braille display in a dark room. The grey panel and the pins are dim and hard to see. The button at the bottom now says Make it light.
- would touch: Nothing more. I have seen how it looks at night, which is what I was asked, so I stop here.
- expects: Nothing happens, and I expect the task to be finished.
- screen truth at the end: {"at": "#/object/braille-display", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Refreshable braille displayFrench application 1974, United States patent 1977", "az": 14}
