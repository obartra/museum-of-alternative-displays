# Visitor delta (75)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/delta/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum website called Museum of Alternative Displays. It shows a picture of an old black board with white number flaps, like a train station clock, with the words Touch it to turn it. Below are buttons: Menu, Look closer, Make it dark, and Next object.
- would touch: Nothing yet. I would read the words Touch it to turn it and think I can just tap the board. Then I would stop, because the task is only to say what this place is.
- expects: Nothing changes, I am only telling you what I see.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 2: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/delta/002.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 52 790` hit [control: Menu]
- before it, said happened: yes, my last answer was accepted and the next task came. The board clock now says 14:47:08.
- sees: The same museum page. The big board is still there, and the small words at the bottom are English. I do not see any word for language or Spanish on the screen. The bottom row has Menu, Look closer, Make it dark, and Next object.
- would touch: Menu, the first button at the bottom left. Maybe the language choice is in there. I cannot find it from the picture alone.
- expects: A menu opens with a list of words, and I hope to find something about language or idioma.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/delta/003.png

**Action 2**: `tap 195 350` hit [control: Language]
- before it, said happened: yes, the menu opened, as I hoped. It has a line that says Language with a little globe picture.
- sees: A plain menu with five big boxes: Go back to the start, Find an object, Walk through the halls, Language with a globe picture, and About this museum. There is a Close button at the bottom.
- would touch: Language, the fourth box. The globe means the world, and it says Language, which is what I need for my cousin.
- expects: A list of languages opens, and I hope I can find Español in it.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language", "az": 22}
- picture after: /home/claude/visit/shots/delta/004.png

**Action 3**: `tap 195 497` hit [control: Español]
- before it, said happened: yes, the language list opened. Good.
- sees: A list of languages: Català, Deutsch, English (dark, so it is the one in use now), Español, Esperanto, and one more cut off at the bottom. Each is a big box with words.
- would touch: Español, the fourth box. It is written in Spanish, so my cousin will know it.
- expects: The whole museum changes into Spanish and the menu closes or shows Spanish words.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}
- picture after: /home/claude/visit/shots/delta/005.png

**DONE** after 3 actions. 
- said happened: yes, the whole museum is now in Spanish: the title, the words, the buttons and the board name Panel de láminas. I am sure, because every word I can see is Spanish.
- sees: The same museum page, now in Spanish. Museo de pantallas alternativas at the top, the buttons at the bottom say Menú, Ver más de cerca, Oscurecer and Siguiente objeto. The board shows 14:44:73, I think the clock is moving.
- would touch: Nothing more for this task. The cousin can now read it. I think I am finished.
- expects: Nothing more, this task is complete.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}

## Task 3: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/delta/006.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 336 790` hit [control: Next object]
- before it, said happened: no, partly. The page is English again. The Spanish did not stay, and I did not do anything to change it. The new task came anyway.
- sees: The museum page in English again, with the same board showing 14:48:12. The bottom buttons say Menu, Look closer, Make it dark, and Next object with an arrow. The arrow is in a black box.
- would touch: Next object, the black box with the arrow on the right. The arrow says go forward, so I think it takes me to the next thing in the museum.
- expects: The screen changes to a different display, another object in the museum with its name at the bottom.
- screen truth after: {"at": "#/object/flip-disc", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "az": 20}
- picture after: /home/claude/visit/shots/delta/007.png

**Action 2**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes. The screen changed to a new object, the Flip-disc display, a yellow dot board. I went past one thing.
- sees: A new display, the Flip-disc display, patent applied for in 1960. It shows 14:48 in yellow dots, and the words at the bottom say a pulse of magnetism flips each small disc. The same black buttons are at the bottom.
- would touch: Next object again, the same black box on the right. I want to go past at least two things, so I press the arrow again.
- expects: A third display appears with its name at the top.
- screen truth after: {"at": "#/object/water-curtain", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "az": -14}
- picture after: /home/claude/visit/shots/delta/008.png

**DONE** after 2 actions. 
- said happened: yes. I went past two things now: the Split-flap board and the Flip-disc display, and now I am at the Water curtain display from 1978. The task asked for at least two, so I am finished.
- sees: A third display, the Water curtain display, patent applied for in 1978. It is a metal frame with water drops falling in blue dots, and the words say the drops spell a picture. Buttons at the bottom are the same.
- would touch: Nothing more. I have passed two things, which is what was asked.
- expects: Nothing more changes. The task is complete.
- screen truth at the end: {"at": "#/object/water-curtain", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "az": -14}

## Task 4: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/delta/009.png
Screen truth: {"at": "#/object/vector-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "az": 24}

**Action 1**: `tap 52 790` hit [control: Menu]
- before it, said happened: yes, the last task was done and this one came. I now see a Vector display, a green screen with a clock drawn in lines, number 2.
- sees: The Vector display, 1951, a green old television with a round screen showing a clock drawn in green lines. The bottom buttons are Menu, Look closer, Make it dark and Next object. The very first picture I saw was the split-flap board, the Menu is what I would use to go back.
- would touch: Menu, the first button at the bottom left. I think the start page is in there somewhere, so I open the menu.
- expects: A list opens with a line to go back to the start.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 24}
- picture after: /home/claude/visit/shots/delta/010.png

**Action 2**: `tap 195 98` hit [control: Go back to the start]
- before it, said happened: yes, the menu opened, as I expected.
- sees: The Menu again with the same five boxes. The first one says Go back to the start, with a little house picture. That is the front page I came in by.
- would touch: Go back to the start, the top box with the house picture. That is where I started.
- expects: The screen returns to the first picture, the split-flap board with Touch it to turn it.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/delta/011.png

**DONE** after 2 actions. 
- said happened: yes, I am back at the front page: the Split-flap board with the clock now at 14:49:57, the same as the very first picture.
- sees: The front page again, the museum title and the split-flap board with Touch it to turn it. It looks just like the first picture I saw.
- would touch: Nothing more. I am back where I came in, so the task is done.
- expects: Nothing more changes. The task is complete.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 5: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/delta/012.png
Screen truth: {"at": "#/walk/magic-lantern", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "4Light valves", "hallPiece": "magic-lantern", "az": 0}

**Action 1**: `tap 52 790` hit [control: Leave the walk]
- before it, said happened: yes, the front page came back and the task after it began. Now I am walking through the halls, in room 4, Light valves, with a Magic lantern by Christiaan Huygens. I did not expect this walk screen.
- sees: A walk through a hall with a big picture of an old Magic lantern in the middle, a yellow label at the front, and a bar at the top saying Touch an object to walk to it. At the bottom left is a button with an X that says Leave the walk.
- would touch: Leave the walk, the button with the X at the bottom left. I have had enough of the building and want to get out, so I will stop walking.
- expects: The walk ends and I go back to the normal museum page with the board on it.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "hallPiece": "magic-lantern", "az": 22}
- picture after: /home/claude/visit/shots/delta/013.png

**Action 2**: `phoneback` hit [None]
- before it, said happened: partly. The walk ended and I am back at the front page of the museum, with the board at 14:50:50. But the building is still on the screen. I do not see a door or a word like exit, so I am still inside the museum.
- sees: The front page of the museum again, the split-flap board with Touch it to turn it, and the bottom buttons Menu, Look closer, Make it dark and Next object. No word says exit or leave the museum.
- would touch: The phone's own back button, to step out of this web page. Going back is how I would get out of a place I have had enough of.
- expects: I leave the museum page and go to the page I was on before, or the phone shows something else.
- screen truth after: {"at": "#/walk/magic-lantern", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "4Light valves", "hallPiece": "magic-lantern", "az": 0}
- picture after: /home/claude/visit/shots/delta/014.png

**GIVEUP** after 2 actions. I cannot find a way out of the building. The back button keeps me in the museum, and the only exit words I see are for leaving the walk, not the building.
- said happened: no. The back button took me back into the walk, to the Magic lantern in room 4. I wanted to get out and it put me in the hall again.
- sees: The walk through room 4 again, the Magic lantern, the yellow label, and the bar at the top that says Touch an object to walk to it. Leave the walk is still at the bottom left.
- would touch: Nothing. I have looked for a door, an exit or a word saying leave the museum, and there is none that I can find.
- expects: I would stay stuck in the museum, going round and round.
- screen truth at the end: {"at": "#/walk/magic-lantern", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "4Light valves", "hallPiece": "magic-lantern", "az": 0}

## Task 6: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/delta/015.png
Screen truth: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

**Action 1**: `tap 195 580` hit [control: Touch it to turn it]
- before it, said happened: yes, I think so. The last one ended and this new task came. The screen now shows a Nixie tube, a row of glowing orange numbers, 1955. I did not know there was a way to see the back, but the words say Touch it to turn it, which is what I need.
- sees: A Nixie tube display, 1955: six glowing orange numbers in glass tubes on a wooden stand, on a concrete block with the number 2. A white button in the middle of the picture says Touch it to turn it, with a round arrow picture.
- would touch: The white button Touch it to turn it, because the words say it turns the thing, and I want to see the back.
- expects: The Nixie tube turns round on the stand, and I see what is behind it.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 110}
- picture after: /home/claude/visit/shots/delta/016.png

**Action 2**: `tap 195 580` hit [control: Touch it to turn it]
- before it, said happened: partly. It turned, so the Nixie tube now looks from a side, with the tubes in a row going away from me. I cannot yet see the back of it, the numbers are not facing me.
- sees: The Nixie tube now turned sideways on the wooden stand, a little small, in front of a big window with mountains. The button Touch it to turn it is still at the bottom middle.
- would touch: The same white button again, Touch it to turn it, to turn it further until I see the back.
- expects: It turns once more and shows the back of the tubes.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -160}
- picture after: /home/claude/visit/shots/delta/017.png

**DONE** after 2 actions. 
- said happened: yes, now I see the back. The Nixie tubes show dark grey backs, and the numbers are not facing me. That is what the back looks like, so I am finished.
- sees: The Nixie tube from behind on its wooden stand: six tubes with dark grey backs, a few small orange lights between them. The button Touch it to turn it is still there.
- would touch: Nothing more. I have seen the back of it, which was the task.
- expects: Nothing more changes. The task is complete.
- screen truth at the end: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -160}

## Task 7: find by name
Asked: A friend told you this museum has a stage trick called Pepper's ghost. You want to see it. Get to it.
First picture: /home/claude/visit/shots/delta/018.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 52 790` hit [control: Menu]
- before it, said happened: yes, the Nixie tube task is done and this one came. I am back on the front page, the split-flap board at 14:52:48.
- sees: The front page of the museum, the split-flap board, and the bottom buttons. I do not see a word about Pepper's ghost on this screen.
- would touch: Menu, the first button at the bottom left. A friend said there is a trick called Pepper's ghost, so I think the menu may have a way to find it. There is one called Find an object with a magnifying glass.
- expects: A menu opens, and I hope to see Find an object in it.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/delta/019.png

**Action 2**: `tap 195 183` hit [control: Find an object]
- before it, said happened: yes, the menu opened as I expected.
- sees: The Menu with its five boxes. Find an object has a magnifying glass picture, which I think means search.
- would touch: Find an object, the second box, because I want to find Pepper's ghost by name.
- expects: A search opens where I can type a word, or a list of objects appears.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/delta/020.png

**Action 3**: `tap 195 92` hit [control: Type a name]
- before it, said happened: yes, the Find an object page opened. It has a box at the top that says Type a name, and a list of pictures below.
- sees: A search page: a box at the top with the grey words Type a name, and below it a list of objects with small pictures: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, and more under them.
- would touch: The Type a name box at the top, so I can write Pepper's ghost in it. I do not want to scroll the whole list.
- expects: The box gets a blinking line and a keyboard comes up from the bottom of the phone.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/delta/021.png

**Action 4**: `type Pepper's ghost` hit [None]
- before it, said happened: yes, partly. The box at the top now has an orange border, so it is ready. I do not see a keyboard in the picture, but I think I can type into it.
- sees: The Find an object page. The Type a name box has an orange edge, so it is selected, and it is empty. The list of objects is still below it.
- would touch: The box, which is now ready. I will type the words Pepper's ghost into it.
- expects: The list gets shorter and shows only the object named Pepper's ghost.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/delta/022.png

**Action 5**: `tap 258 202` hit [control: Pepper's ghost]
- before it, said happened: yes, the words I typed are in the box, and the list is now one thing: Pepper's ghost, with a picture of a little stage.
- sees: The search box says Pepper's ghost, and below is one box with a picture of a small stage with red curtains and the words Pepper's ghost next to it.
- would touch: The Pepper's ghost box, the one line in the list, because it is the trick my friend told me about.
- expects: The museum opens the Pepper's ghost display, or shows me its place in the rooms.
- screen truth after: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/delta/023.png

**DONE** after 5 actions. 
- said happened: yes. The Pepper's ghost display opened: a little stage with red curtains and a pale figure in it, dated 1862.
- sees: The Pepper's ghost display, 1862: a small wooden stage with a red curtain, a pale figure inside, on a concrete block with the number 6. The words below say a tilted sheet of glass reflects something bright that the audience cannot see directly.
- would touch: Nothing more. I have got to the Pepper's ghost trick, which is what I wanted to see.
- expects: Nothing more changes. The task is complete.
- screen truth at the end: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}

## Task 8: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/delta/024.png
Screen truth: {"at": "#/object/camera-obscura", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Camera obscuraabout 300 BCE", "az": 34}

**Action 1**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, partly. The last task is done and this one came. The screen now shows a different one, not Pepper's ghost: it is the Camera obscura from about 300 BCE, a dark box with a picture of a town on its inside wall. I am not sure which one I am meant to leave.
- sees: The Camera obscura display, labelled about 300 BCE, a small wooden box with a picture of buildings on a screen, on a stand with the number 4. The bottom buttons are Menu, Look closer, Make it dark, and Next object.
- would touch: Next object, the black box with the arrow on the right. I have seen enough of this one, so I press it to go to the one that comes after it.
- expects: The screen moves to a new display with its name at the top, number 5 I think.
- screen truth after: {"at": "#/object/shadow-play", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Shadow playabout 1000 CE or earlier", "az": -26}
- picture after: /home/claude/visit/shots/delta/025.png

**DONE** after 1 actions. 
- said happened: yes. I pressed Next object and the screen moved on to a new one: Shadow play, about 1000 CE or earlier, with a cloth screen and shadow pictures of a tree and a deer. I think this is the one that comes after the camera, so I am finished, though I was not sure which one I was meant to leave.
- sees: The Shadow play display, a lamp shining on a cloth screen with a picture of a tree and a deer, on a concrete block with the number 4. The words say flat figures cast shadows that the audience watches.
- would touch: Nothing more. I moved on to the next one, as asked.
- expects: Nothing more changes. The task is complete.
- screen truth at the end: {"at": "#/object/shadow-play", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Shadow playabout 1000 CE or earlier", "az": -26}

## Task 9: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/delta/026.png
Screen truth: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: yes. The last task is done and this one came. The screen shows a Moving-letter news sign from 1928, a cream box with a little light panel in the middle.
- sees: The Moving-letter news sign, 1928: a cream coloured box on a concrete block with number 2. The middle has a row of small lights showing a bit of words. Words at the bottom say headlines seem to slide round a building on a band of light bulbs.
- would touch: Look closer, the button with the magnifying glass at the bottom. The task says I want to see a small part really well, and that is what the magnifying glass should do.
- expects: The picture zooms in so I can see the small lights or the inside of the box up close.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}
- picture after: /home/claude/visit/shots/delta/027.png

**DONE** after 1 actions. 
- said happened: yes. The picture zoomed in close, so I can now see inside: a black curly wire, a dark box on top, a row of orange brushes and some grey metal pieces under them.
- sees: A close view inside the Moving-letter news sign: a dark box with a black cable on top, a row of orange brushes, and grey letters lying underneath. The words say metal letters ride under a row of brushes, and one lamp lights where metal touches a brush.
- would touch: Nothing more. I have seen a small part of it very close, and I can see what is inside, which is what I wanted.
- expects: Nothing more changes. The task is complete.
- screen truth at the end: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/delta/028.png
Screen truth: {"at": "#/object/braille-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Refreshable braille displayFrench application 1974, United States patent 1977", "az": 14}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: yes. The last task is done and this one came: a Refreshable braille display, with rows of pins on a grey box. I can see the words Make it dark at the bottom.
- sees: The Refreshable braille display on a concrete block: a grey keyboard with white pins in rows, and a green circuit board above. At the bottom are Menu, Look closer, Make it dark with a moon picture, and Next object.
- would touch: Make it dark, the button with the moon picture. The task says how it looks at night when no daylight comes in, and a moon should make it dark.
- expects: The room goes dark, like night, and I see how the display looks in the dark.
- screen truth after: {"at": "#/object/braille-display", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Refreshable braille displayFrench application 1974, United States patent 1977", "az": 14}
- picture after: /home/claude/visit/shots/delta/029.png

**DONE** after 1 actions. 
- said happened: yes. The room went dark, like night, and the braille display is now dim and blue-grey. The button now says Make it light with a sun picture.
- sees: The Refreshable braille display in a dark room, the pins and the circuit board hard to see. The bottom button now says Make it light, with a sun picture.
- would touch: Nothing more. I have seen how it looks at night, which was the task.
- expects: Nothing more changes. The task is complete.
- screen truth at the end: {"at": "#/object/braille-display", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Refreshable braille displayFrench application 1974, United States patent 1977", "az": 14}
