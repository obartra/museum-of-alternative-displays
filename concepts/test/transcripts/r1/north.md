# Visitor north (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/north/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum on my phone, it says Museum of Alternative Displays: ways of showing a picture, from flipping boards to holograms. There is an old flip board like at a train station showing 13:42:13, a split-flap board from 1956, on a concrete block.
- would touch: I can touch the thing to turn it, or Next object to see another, Look closer for a bigger view, Menu for a list, Make it dark to change the colours. Nothing to press just yet.
- expects: I expect to be given the next task.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 2: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/north/002.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 98 724` hit [control: Menu]
- before it, said happened: first look
- sees: Same museum page with the flip board. I want to walk through the rooms but I see no button that says walk.
- would touch: Menu, because that is where I would look for the rooms or a tour.
- expects: A list opens with choices, one of them something like walking through the museum.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/north/003.png

**Action 2**: `tap 195 440` hit [control: Walk through the halls]
- before it, said happened: yes, a list opened with big choices and one is Walk through the halls.
- sees: A menu: back to the start, find an object, walk through the halls, language, about this museum, and Close.
- would touch: Walk through the halls, that is just what I want.
- expects: I will be standing inside a room of the museum, with some way to go forward.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/north/004.png

**Action 3**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes, I am in room 1, Mechanics, with the flip board in front of windows.
- sees: A room marked 1 Mechanics, the split-flap board, a note saying touch an object to walk to it, and buttons: Leave the walk, Look at it, Make it dark, Next object.
- would touch: Next object, the big dark button, to go on past this one.
- expects: I move along to the second thing, and its name shows under the picture.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/north/005.png

**Action 4**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes, I moved along. The name now says Flip-disc display, though the thing is partly off the right side.
- sees: Still in room 1. A board of yellow dots showing the time, and small portraits of people on the wall whose names I cannot read.
- would touch: Next object once more, so I have gone past the second thing as well.
- expects: I walk on to a third thing and its name appears underneath.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/north/006.png

**DONE** after 4 actions. 
- said happened: yes. I walked through room 1 past the split-flap board and the flip-disc display and now stand at the water curtain display.
- sees: A frame with falling water drops making shapes, named Water curtain display, in room 1 Mechanics.
- would touch: Nothing more, I have gone past two things.
- expects: I get the next task.
- screen truth at the end: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}

## Task 3: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/north/007.png
Screen truth: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "az": 28}

**Action 1**: `tap 290 724` hit [control: Look closer]
- before it, said happened: first look
- sees: A head-mounted display from 1968, a sort of goggles on a white dummy head, with a little lens thing beside it on the block.
- would touch: Look closer, it says what I want to do.
- expects: The picture becomes big, and I can get nearer to a part or see inside.
- screen truth after: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "kit", "az": 31}
- picture after: /home/claude/visit/shots/north/008.png

**Action 2**: `tap 320 432` hit [the picture itself]
- before it, said happened: partly. It went close to a lens, but a big white box of words covers most of the close-up so I can hardly see it.
- sees: Words explaining a lens and small screen, over a dark close picture, with a note: Touch it for another look.
- would touch: I touch the bit of picture still showing, to get the words out of the way or see another side.
- expects: The words go away or the picture changes to another close view of a part.
- screen truth after: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "worn", "az": -177}
- picture after: /home/claude/visit/shots/north/009.png

**DONE** after 2 actions. 
- said happened: yes, the words went away and now I see what the wearer would see inside: coloured shapes on a grid and the time, very big and close. That is seeing what is in it.
- sees: A close view inside the goggles: shapes on poles, blue lines, 13:45:34. A Step back button to leave.
- would touch: Nothing more, I have seen what is in it.
- expects: I get the next task.
- screen truth at the end: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "worn", "az": -177}

## Task 4: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/north/010.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 98 724` hit [control: Menu]
- before it, said happened: first look
- sees: The museum front page again in English, with the flip board.
- would touch: Menu, I remember it had Language with a globe.
- expects: The menu opens and shows Language.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/north/011.png

**Action 2**: `tap 195 580` hit [control: Language]
- before it, said happened: yes, the menu opened and Language is there.
- sees: The menu with big rows, Language with a globe.
- would touch: Language.
- expects: A list of languages with Español in it.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language", "az": 22}
- picture after: /home/claude/visit/shots/north/012.png

**Action 3**: `tap 195 468` hit [control: Español]
- before it, said happened: yes, a list of languages, with Español easy to read.
- sees: Language list: Català, Deutsch, English marked in black, Español, Esperanto, Français, and Close.
- would touch: Español, not Esperanto which starts the same.
- expects: The page turns into Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}
- picture after: /home/claude/visit/shots/north/013.png

**DONE** after 3 actions. 
- said happened: yes, everything I can see is now in Spanish: Museo de pantallas alternativas, Menú, Siguiente objeto.
- sees: The front page in Spanish with the flip board.
- would touch: Nothing more, my cousin can read it.
- expects: I get the next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}

## Task 5: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/north/014.png
Screen truth: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}

**Action 1**: `tap 98 800` hit [control: Make it dark]
- before it, said happened: first look
- sees: Pepper's Ghost, 1862, a little theatre with red curtains and a white ghost, daylight coming through the window.
- would touch: Make it dark, to see it as at night.
- expects: The room goes dark, no daylight through the window, and the ghost shows brighter.
- screen truth after: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/north/015.png

**Action 2**: `tap 195 540` hit [no control (p: A tilted sheet of glass reflects somethi)]
- before it, said happened: partly. The button now says Make it light and the page went a bit pink, but I can still see daylight and the mountain in the window, so it is not night yet.
- sees: Same ghost theatre, pinkish page, window still light.
- would touch: I wait a moment and touch the plain words area, which should do nothing, to have another look.
- expects: It has become darker, like evening turning to night.
- screen truth after: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/north/016.png

**Action 3**: `tap 195 540` hit [no control (p: A tilted sheet of glass reflects somethi)]
- before it, said happened: partly. It is getting darker, orange sky now, but it is still dusk and not quite night.
- sees: The theatre with the ghost bright, sunset outside, the page a brownish colour, harder to read.
- would touch: I touch the plain words again and wait.
- expects: It turns properly dark, night outside the window.
- screen truth after: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/north/017.png

**DONE** after 3 actions. 
- said happened: yes. It is night now: dark outside with town lights and the white ghost glows in the dark theatre. It took a while to get there.
- sees: The ghost theatre at night.
- would touch: Nothing more, I have seen it at night.
- expects: I get the next task.
- screen truth at the end: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}

## Task 6: find by name
Asked: A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: /home/claude/visit/shots/north/018.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 98 724` hit [control: Menu]
- before it, said happened: first look
- sees: The front page with the flip board.
- would touch: Menu, because it had Find an object.
- expects: The menu opens with Find an object.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/north/019.png

**Action 2**: `tap 195 300` hit [control: Find an object]
- before it, said happened: yes, the menu should be open now.
- sees: The menu.
- would touch: Find an object, with the magnifying glass.
- expects: A box to type the name, or a list of the things.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/north/020.png

**Action 3**: `tap 195 152` hit [control: Type a name]
- before it, said happened: yes, there is a box saying Type a name, and a list with pictures.
- sees: Find an object, a typing box, then split-flap board, flip-disc display, water curtain display.
- would touch: The Type a name box, so I can type numitron.
- expects: The box is ready for typing, maybe a keyboard comes up.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/north/021.png

**Action 4**: `type numitron` hit [None]
- before it, said happened: yes, I touched the box, ready to type.
- sees: The typing box.
- would touch: I type the name my friend told me.
- expects: The list shows just the Numitron.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/north/022.png

**Action 5**: `tap 240 302` hit [control: Numitron]
- before it, said happened: yes, only one thing came up: Numitron.
- sees: The search with numitron typed, and one row with a picture of glowing number tubes.
- would touch: The Numitron row, to go to it.
- expects: I am taken to the Numitron.
- screen truth after: {"at": "#/object/numitron", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "az": 20}
- picture after: /home/claude/visit/shots/north/023.png

**DONE** after 5 actions. 
- said happened: yes, here is the Numitron, 1970, four glass bulbs with glowing figures. The title says so clearly.
- sees: The Numitron on its block with words about seven tiny lamp filaments.
- would touch: Nothing more, I am looking at it.
- expects: I get the next task.
- screen truth at the end: {"at": "#/object/numitron", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "az": 20}

## Task 7: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/north/024.png
Screen truth: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 16}

**Action 1**: `tap 190 260` hit [the picture itself]
- before it, said happened: first look
- sees: A magic lantern, a black lamp on a little table throwing a round picture on a cloth.
- would touch: The lantern itself, because the label says Touch it to turn it.
- expects: It turns round some, so I start to see its side or back.
- screen truth after: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 106}
- picture after: /home/claude/visit/shots/north/025.png

**Action 2**: `tap 190 260` hit [the picture itself]
- before it, said happened: yes, it turned. Now I see it from the side, with the window behind.
- sees: The lantern on the left and the cloth screen edge-on to the right, so this is the side, not yet the back.
- would touch: Touch it again to turn it further.
- expects: It turns another step and I see it from behind.
- screen truth after: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": -164}
- picture after: /home/claude/visit/shots/north/026.png

**DONE** after 2 actions. 
- said happened: yes. It turned again and I am on the opposite side from where I started: the back of the cloth screen is in front and the lantern is hiding behind it.
- sees: The magic lantern seen from the far side, mostly the screen.
- would touch: Nothing more, I have seen it from behind.
- expects: I get the next task.
- screen truth at the end: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": -164}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/north/027.png
Screen truth: {"at": "#/object/mechanical-television", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Mechanical television1926", "az": 30}

**Action 1**: `tap 98 724` hit [control: Menu]
- before it, said happened: first look
- sees: Mechanical Television, 1926, a spinning disc with holes. Not the front page.
- would touch: Menu, which had Go back to the start.
- expects: The menu opens with Go back to the start at the top.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 30}
- picture after: /home/claude/visit/shots/north/028.png

**Action 2**: `tap 195 160` hit [control: Go back to the start]
- before it, said happened: yes, the menu should be open.
- sees: The menu.
- would touch: Go back to the start.
- expects: The front page with the museum name and the split-flap board.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/north/029.png

**DONE** after 2 actions. 
- said happened: yes, I am back at the front page with the museum name and the flip board, just as at the very start.
- sees: The front page.
- would touch: Nothing more.
- expects: I get the next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 9: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/north/030.png
Screen truth: {"at": "#/walk/vector-display", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "2Glass and glow", "hallPiece": "vector-display", "az": 0}

**Action 1**: `tap 98 724` hit [control: Leave the walk]
- before it, said happened: first look
- sees: I am walking in room 2, Glass and glow, at a vector display, a green clock on a screen.
- would touch: Leave the walk, that sounds like the way to get out.
- expects: I leave the rooms and I am out of the building, or back at an ordinary page.
- screen truth after: {"at": "#/object/vector-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "hallPiece": "vector-display", "az": 24}
- picture after: /home/claude/visit/shots/north/031.png

**Action 2**: `tap 98 724` hit [control: Menu]
- before it, said happened: partly. I stopped walking, but I am still looking at the vector display indoors, with the town only through the window. I have not got out.
- sees: The Vector Display page, 1951, a room with a window.
- would touch: Menu, to see whether there is a way outside or back to the start.
- expects: The menu opens, with something like going out or back to the start.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "hallPiece": "vector-display", "az": 24}
- picture after: /home/claude/visit/shots/north/032.png

**Action 3**: `tap 195 160` hit [control: Go back to the start]
- before it, said happened: yes, the menu should be open.
- sees: The menu; the top choice is Go back to the start.
- would touch: Go back to the start, as going out the way I came in. I see nothing that says Exit.
- expects: I am at the front page, out of the rooms.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "hallPiece": "vector-display", "az": 22}
- picture after: /home/claude/visit/shots/north/033.png

**DONE** after 3 actions. 
- said happened: partly. I am at the front page and no longer walking in the halls, so I count that as out. But the picture still shows a room indoors and nothing ever said Exit or Outside, so I am not sure I really left the building.
- sees: The front page with the museum name and flip board.
- would touch: Nothing more, I do not know any other way out.
- expects: I get the next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "hallPiece": "vector-display", "az": 22}

## Task 10: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/north/034.png
Screen truth: {"at": "#/object/swept-volume", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Swept-volume display1961", "az": 24}

**Action 1**: `tap 290 800` hit [control: Next object]
- before it, said happened: first look
- sees: Swept-volume display, 1961, a spinning screen under a glass dome.
- would touch: Next object, the big dark button.
- expects: A different object appears, with its own name at the top.
- screen truth after: {"at": "#/object/static-volume", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Static-volume display1996", "az": 32}
- picture after: /home/claude/visit/shots/north/035.png

**DONE** after 1 actions. 
- said happened: yes, the next one came: Static-volume display, 1996.
- sees: Glass box with dots of light and a small box beside it.
- would touch: Nothing more, I am at the one after.
- expects: I am told it is over or get another task.
- screen truth at the end: {"at": "#/object/static-volume", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Static-volume display1996", "az": 32}
