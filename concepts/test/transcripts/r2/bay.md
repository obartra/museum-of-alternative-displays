# Visitor bay (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/bay/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows different ways to show a picture, like flip boards. There is a split-flap clock board on a stand. I can touch it to turn it, look closer, make it dark, or go to the next object. Menu is at the bottom left.
- would touch: Nothing yet, I would just read what it is and say so. I would say this is a museum site and I can touch things to turn them.
- expects: Nothing, I only need to say what this is.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 2: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/bay/002.png
Screen truth: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 16}

**DONE** after 0 actions. 
- said happened: yes, the screen now shows a different object, Magic Lantern by 1659, so I think I got to the next one
- sees: The title says Magic Lantern by 1659. There is a big picture on a stand, a little lamp, and a note under it about a lamp, a painted glass picture and a lens. Buttons at the bottom: Menu, Look closer, Make it dark, Next object.
- would touch: Nothing, I think I am where I was asked to go.
- expects: The page stays on this object and nothing else happens.
- screen truth at the end: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 16}

## Task 3: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/bay/003.png
Screen truth: {"at": "#/walk/news-zipper", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "2Glass and glow", "hallPiece": "news-zipper", "az": 0}

**Action 1**: `tap 52 790` hit [control: Leave the walk]
- before it, said happened: yes, I am now in room 2, Glass and glow, with a moving-letter news sign
- sees: A room with a sign on a stand showing 1659 in lights. A red label says Moving-letter news sign. At the bottom are buttons: Leave the walk, Look at it, Make it dark, Next object.
- would touch: Leave the walk, the first button on the left, because I want out of the building.
- expects: The walk ends and I am taken out of the building.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "hallPiece": "news-zipper", "az": 22}
- picture after: /home/claude/visit/shots/bay/004.png

**DONE** after 1 actions. 
- said happened: yes, the walk ended and I am back on the first screen, Museum of Alternative Displays with the split-flap board, so I think I am out of the building
- sees: The museum title is back at the top with the split-flap board showing 14:59:50. Buttons at the bottom: Menu, Look closer, Make it dark, Next object.
- would touch: Nothing, I think I am out now.
- expects: Nothing more happens, I am out.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "hallPiece": "news-zipper", "az": 22}

## Task 4: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/bay/005.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 336 790` hit [control: Next object]
- before it, said happened: partly, I am on the split-flap board again, and I still have not gone past anything
- sees: Still the museum first screen with the split-flap board, now showing 15:00:23. The Next object button is the big dark one at the bottom right.
- would touch: Next object, the dark button at the bottom right, to go past this one.
- expects: The next object in the museum comes up.
- screen truth after: {"at": "#/object/flip-disc", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "az": 20}
- picture after: /home/claude/visit/shots/bay/006.png

**Action 2**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, I went past the split-flap board and now I see the Flip-disc display
- sees: A yellow dot display showing a time, with a note saying the patent was applied for in 1960. Next object is still the big button at the bottom right.
- would touch: Next object again, to go past this one too.
- expects: The next object comes up, a third display.
- screen truth after: {"at": "#/object/water-curtain", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "az": -14}
- picture after: /home/claude/visit/shots/bay/007.png

**DONE** after 2 actions. 
- said happened: yes, I went past the split-flap board and the flip-disc display, and now I see a water curtain display, so I have gone past two things
- sees: A water curtain display, a grey frame with water drops that spell a picture. Next object is still the bottom right button.
- would touch: Nothing more, I have gone past two things.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "#/object/water-curtain", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "az": -14}

## Task 5: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/bay/008.png
Screen truth: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

**Action 1**: `tap 195 604` hit [control: Touch it to turn it]
- before it, said happened: yes, I am on the Neon Sign now. I am not sure that is the thing from task 5, but this is the sign in front of me
- sees: A neon sign with red-orange numbers on a black panel, on a grey stand. A button says Touch it to turn it.
- would touch: Touch it to turn it, the white button in the middle of the picture, because it says it turns the thing around.
- expects: The sign turns round and I see its back.
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 100}
- picture after: /home/claude/visit/shots/bay/009.png

**Action 2**: `tap 195 604` hit [control: Touch it to turn it]
- before it, said happened: partly, the sign turned, but I only see its side edge now, not the back
- sees: The sign is turned sideways, a thin dark panel on a stand. Touch it to turn it is still at the bottom.
- would touch: Touch it to turn it again, to turn it all the way round.
- expects: The sign turns more and I see the back.
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": -170}
- picture after: /home/claude/visit/shots/bay/010.png

**DONE** after 2 actions. 
- said happened: yes, the sign turned all the way round and now I see its back, a plain black panel with a box and two stands
- sees: The back of the neon sign, a plain black panel on two grey stands with a small black box underneath. The sign is off.
- would touch: Nothing more, I have seen the back.
- expects: Nothing more happens, I have seen what I wanted.
- screen truth at the end: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": -170}

## Task 6: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/bay/011.png
Screen truth: {"at": "#/object/swept-volume", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Swept-volume display1961", "az": 24}

**Action 1**: `tap 52 790` hit [control: Menu]
- before it, said happened: yes, I got past the neon sign and now I am on the Swept-volume display, number 6
- sees: A glass dome over a spinning screen, titled Swept-volume display 1961. Buttons at the bottom: Menu, Look closer, Make it dark, Next object. I want the front page, and the Menu button looks like where that is.
- would touch: Menu, the button at the bottom left.
- expects: A menu opens and I can go back to the front page.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 24}
- picture after: /home/claude/visit/shots/bay/012.png

**Action 2**: `tap 200 98` hit [control: Go back to the start]
- before it, said happened: yes, the menu opened with a list of options
- sees: A menu with five buttons: Go back to the start, Find an object, Walk through the halls, Language, About this museum. There is a Close button at the bottom. Go back to the start has a house icon, so that is the front page.
- would touch: Go back to the start, the top button, the house one, because I want the front page.
- expects: The front page of the museum comes up.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/bay/013.png

**DONE** after 2 actions. 
- said happened: yes, I am back on the front page, the Museum of Alternative Displays with the split-flap board
- sees: The front page, the museum name at the top with the split-flap board showing 15:02:38. Same as my first screen.
- would touch: Nothing more, I am back at the front page.
- expects: Nothing more happens, I am on the front page.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 7: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/bay/014.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 52 790` hit [control: Menu]
- before it, said happened: yes, I am still on the front page, the split-flap board is now 15:03:08
- sees: The front page in English. The Menu button is at the bottom left, the only one I can think of for a language setting.
- would touch: Menu, the bottom left button, to look for a language.
- expects: The menu opens and I can see a Language option.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/bay/015.png

**Action 2**: `tap 200 350` hit [control: Language]
- before it, said happened: yes, the menu opened
- sees: The menu again. Language is the fourth button, with a globe icon.
- would touch: Language, the globe button, because that is where a Spanish option should be.
- expects: A list of languages opens and I can pick Spanish.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language", "az": 22}
- picture after: /home/claude/visit/shots/bay/016.png

**Action 3**: `tap 200 498` hit [control: Español]
- before it, said happened: yes, the language list opened. English is the one selected in dark
- sees: A list of languages: Català, Deutsch, English (selected), Español, Esperanto, and more below. Español is the Spanish one.
- would touch: Español, the fourth one, because it is Spanish and my cousin reads only Spanish.
- expects: The whole museum changes to Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}
- picture after: /home/claude/visit/shots/bay/017.png

**DONE** after 3 actions. 
- said happened: yes, the whole museum is now in Spanish, the title, the text and the buttons
- sees: The museum front page in Spanish: Museo de pantallas alternativas, with the buttons Menú, Ver más de cerca, Oscurecer, Siguiente objeto.
- would touch: Nothing more, it is all in Spanish.
- expects: Nothing more happens, the whole thing is in Spanish.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}

## Task 8: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/bay/018.png
Screen truth: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

**Action 1**: `tap 241 790` hit [control: Make it dark]
- before it, said happened: yes, I am on the Nixie Tube now, and the screen is in English again. I still need to see it at night
- sees: A row of glowing orange tubes with numbers, titled Nixie tube 1955. Buttons at the bottom: Menu, Look closer, Make it dark, Next object.
- would touch: Make it dark, the moon button, because I want to see how it looks at night.
- expects: The room goes dark and I can see the tubes glow.
- screen truth after: {"at": "#/object/nixie-tube", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Nixie tube1955", "az": 20}
- picture after: /home/claude/visit/shots/bay/019.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark and the tubes glow orange. I can see how it looks at night
- sees: A dark room with the Nixie tube glowing orange, showing 15:05:09. Buttons: Menu, Look closer, Make it light, Next object.
- would touch: Nothing more, I have seen it at night.
- expects: Nothing more happens, I have seen what I wanted.
- screen truth at the end: {"at": "#/object/nixie-tube", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Nixie tube1955", "az": 20}

## Task 9: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/bay/020.png
Screen truth: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "az": 28}

**Action 1**: `tap 148 790` hit [control: Look closer]
- before it, said happened: yes, I am on the Head-mounted display, 1968, a headset on a white head
- sees: A black headset on a white head shape, with a small round lens and screen next to it. Buttons: Menu, Look closer, Make it dark, Next object.
- would touch: Look closer, the magnifier button, because I want to see the small part really well, with my nose against it.
- expects: The view zooms in on the headset so I can see its parts.
- screen truth after: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "kit", "az": 31}
- picture after: /home/claude/visit/shots/bay/021.png

**DONE** after 1 actions. 
- said happened: yes, I can see the lens and the small screen up close, the blue grid picture with the time in it
- sees: A close view of a round lens in a frame, next to a small black screen with a blue bulging grid and a time on it. There is a Touch it for another look button.
- would touch: Nothing more, I have seen the small part close up.
- expects: Nothing more happens, I have seen it well.
- screen truth at the end: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "kit", "az": 31}

## Task 10: find by name
Asked: A friend told you this museum has the camera obscura. You want to see it. Get to it.
First picture: /home/claude/visit/shots/bay/022.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 52 790` hit [control: Menu]
- before it, said happened: partly, I am back on the front page in English, the split-flap board is at 15:06:24, and I have not found the camera obscura yet
- sees: The front page. I do not see a camera obscura here. The Menu button at the bottom left might have a way to find an object.
- would touch: Menu, the bottom left button.
- expects: The menu opens and I can look for a way to find the camera obscura.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/bay/023.png

**Action 2**: `tap 200 183` hit [control: Find an object]
- before it, said happened: yes, the menu opened
- sees: The menu. Find an object has a magnifier icon and sounds like the way to find a thing by name.
- would touch: Find an object, the second button, to look for the camera obscura.
- expects: A search opens where I can type or pick an object.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/bay/024.png

**Action 3**: `type camera obscura` hit [None]
- before it, said happened: yes, the Find an object list opened, with a box that says Type a name
- sees: A search box that says Type a name, then a list of objects with pictures: Split-flap board, Flip-disc display, Water curtain display, Mechanical television. I do not see the camera obscura in the list yet.
- would touch: The Type a name box, so I can type camera obscura and find it.
- expects: The box takes my words and the list shows the camera obscura.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/bay/025.png

**Action 4**: `scroll up` hit [None]
- before it, said happened: no, the list scrolled and I do not see the search box or the camera obscura, I see Kinetic mirror and others
- sees: A longer list of displays with pictures: Kinetic mirror, Shape display, Refreshable braille display, Drone light show, Ferrofluid display. No camera obscura here yet.
- would touch: Nothing on this list, so I will scroll back up to the search box.
- expects: The list moves back up and I see the Type a name box again.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/bay/026.png

**Action 5**: `scroll up` hit [None]
- before it, said happened: partly, the list moved up a bit, but I still do not see the search box
- sees: The list of displays again, Flip-disc, Water curtain, Mechanical television, Kinetic mirror, Shape display. The top is still cut off.
- would touch: Nothing in this list, so I will keep scrolling up.
- expects: I see the top of the list and the Type a name box.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/bay/027.png

**Action 6**: `tap 195 91` hit [control: Type a name]
- before it, said happened: partly, I am at the top of the list again and I can see the Type a name box
- sees: The Find an object screen with the Type a name box at the top, then the list of displays.
- would touch: The Type a name box, tapping it first so I can type.
- expects: The box gets selected and I can type in it.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/bay/028.png

**Action 7**: `type camera obscura` hit [None]
- before it, said happened: yes, the Type a name box is selected now, with an orange border
- sees: The search box is active and waiting for words. Below it is the list of displays.
- would touch: The box, and I will type camera obscura into it.
- expects: The list shrinks to show the camera obscura.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/bay/029.png

**Action 8**: `tap 240 202` hit [control: Camera obscura]
- before it, said happened: yes, the search found Camera obscura, one result with a picture
- sees: A search result with the words camera obscura, and one item below it, Camera obscura, with a picture of a wooden box on a stand.
- would touch: The Camera obscura result, to go and see it.
- expects: The museum takes me to the camera obscura.
- screen truth after: {"at": "#/object/camera-obscura", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Camera obscuraabout 300 BCE", "az": 34}
- picture after: /home/claude/visit/shots/bay/030.png

**DONE** after 8 actions. 
- said happened: yes, I am at the Camera obscura, about 300 BCE, with the text about a hole in a dark room. That is what my friend said to find
- sees: The Camera obscura exhibit: a wooden box with a picture on its side, a small hole in the wall of a dark room, and the view on the opposite wall, upside down. Buttons: Menu, Look closer, Make it dark, Next object.
- would touch: Nothing more, I have found it.
- expects: Nothing more happens, I have found the camera obscura.
- screen truth at the end: {"at": "#/object/camera-obscura", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Camera obscuraabout 300 BCE", "az": 34}
