# Visitor quay (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/quay/001.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: It says Museum of Alternative Displays. A museum of different ways to show a picture, flipping boards, holograms. Big cards with pictures of the things, a split-flap board and a flip-disc display, more underneath. I can read all of it, which is nice.
- would touch: I would touch one of the cards to see it move, or Find an object, Walk through the halls, or Language at the bottom. For now I am just telling you, so I am done.
- expects: Nothing to happen to the page. I expect the next task.
- screen truth at the end: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

## Task 2: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/quay/002.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 290 723` hit [control: Walk through the halls]
- before it, said happened: first look
- sees: The front page of the museum again, with a button saying Walk through the halls.
- would touch: Walk through the halls, because that is strolling through the rooms.
- expects: I expect to go inside and see a room with an object on a stand, with some way to move forward.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/quay/003.png

**Action 2**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes. I am in a room, number 1, Mechanics, with a clock made of flaps by big windows.
- sees: Room 1, Mechanics. The split-flap board. Buttons: Leave the walk, Look at it, Make it dark, and a black one saying Next object.
- would touch: The black Next object button, to go past to the next thing.
- expects: I expect to move along to the second object, probably the flip-disc display.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/quay/004.png

**Action 3**: `tap 290 800` hit [control: Next object]
- before it, said happened: partly. The words changed to Flip-disc display, but the picture shows a wooden contraption like an old lamp and some little faces on the wall, and no flip discs that I can make out. Maybe I am still turning round. I am not sure what I am looking at.
- sees: Room 1 still. Name says Flip-disc display, picture does not look like it. Same four buttons.
- would touch: Next object again, so that I have gone past two things.
- expects: I expect the name to change to a third object and the picture to move there.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/quay/005.png

**DONE** after 3 actions. 
- said happened: partly. The name changed to Water curtain display, but the picture shows the flap clock and windows, no water. The picture seems to lag behind the name. Still, I did go into the museum and pressed past two things.
- sees: Room 1, name says Water curtain display, picture shows windows and the flap board.
- would touch: Nothing more. I have walked in and gone on twice.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}

## Task 3: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/quay/006.png
Screen truth: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "az": 28}

**Action 1**: `tap 290 723` hit [control: Look closer]
- before it, said happened: first look
- sees: Head-mounted display, 1968. A white dummy head with black goggles on a stone block, and a little lens thing beside it. Buttons: All objects, Look closer, Make it dark, Next object.
- would touch: Look closer, since I want my nose against it.
- expects: I expect the picture to get bigger on the goggles, or to show the small parts so I can choose one.
- screen truth after: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "kit", "az": 31}
- picture after: /home/claude/visit/shots/quay/007.png

**Action 2**: `tap 195 465` hit [control: Touch it for another look]
- before it, said happened: partly. It did go closer, I think, but a big pale box of writing sits right over the picture, so I can only see a dark strip underneath and cannot see the lens properly.
- sees: Writing about a lens and a small screen, covering the picture. Below it a button, Touch it for another look, and Step back.
- would touch: Touch it for another look, hoping the writing goes away and I see the thing itself.
- expects: I expect the writing to go and a clear close picture of the lens and little screen.
- screen truth after: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "worn", "az": -177}
- picture after: /home/claude/visit/shots/quay/008.png

**DONE** after 2 actions. 
- said happened: yes. The writing went and now I see bright knots and shapes on a grid with the time 13:45:04, which I take to be what the person wearing the goggles sees. That is seeing what is in it, and very clear.
- sees: A colourful picture from inside the goggles, with a clock. Below, Touch it for another look, Step back.
- would touch: Nothing, I have seen inside it.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "worn", "az": -177}

## Task 4: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/quay/009.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 195 800` hit [control: Language]
- before it, said happened: first look
- sees: The front page again, in English, with a wide Language button at the bottom.
- would touch: Language.
- expects: I expect a list of languages, with Español among them.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/quay/010.png

**Action 2**: `tap 195 468` hit [control: Español]
- before it, said happened: yes. A big list of languages, very easy to read.
- sees: Language list, English is dark because it is chosen, Español underneath.
- would touch: Español.
- expects: I expect the list to close and the front page to come back all in Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/quay/011.png

**DONE** after 2 actions. 
- said happened: yes. It is all in Spanish now, Museo de Pantallas Alternativas. One thing looks broken: the word basculantes is cut and the last s has fallen onto a line by itself.
- sees: The front page in Spanish with Buscar un objeto, Pasear por las salas, Idioma.
- would touch: Nothing, my cousin can use it now.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}

## Task 5: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/quay/012.png
Screen truth: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}

**Action 1**: `tap 98 800` hit [control: Make it dark]
- before it, said happened: first look
- sees: Pepper's Ghost, 1862. A little theatre with red curtains and a pale ghost figure, daylight from the window.
- would touch: Make it dark.
- expects: I expect the room to go dark like night, with the ghost glowing.
- screen truth after: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/quay/013.png

**Action 2**: `tap 130 38` hit [no control (span: PEPPER'S GHOST)]
- before it, said happened: partly. The button now says Make it light, and the page has turned a bit pink, but the window still shows daylight and the room looks as bright as before. It may be that the sun is only just going down.
- sees: Same theatre, mountains still lit in the window.
- would touch: I will give it a moment. I touch the name at the top, which should do no harm, and look again.
- expects: I expect the room to have gone dark by now.
- screen truth after: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/quay/014.png

**DONE** after 2 actions. 
- said happened: yes. The evening came on slowly. Now the window shows dusk with town lights and the ghost glows white in the dim theatre.
- sees: Pepper's Ghost in the dark, very pretty. The page is darker too but I can still read it.
- would touch: Nothing, I have seen it at night, or near enough.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}

## Task 6: find by name
Asked: A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: /home/claude/visit/shots/quay/015.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 98 723` hit [control: Find an object]
- before it, said happened: first look
- sees: The front page in English. Find an object at the bottom left.
- would touch: Find an object, because I do not want to scroll through everything looking for a numitron.
- expects: I expect a place to type the name, or a list of all the objects.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/quay/016.png

**Action 2**: `tap 195 152` hit [control: Type a name]
- before it, said happened: yes. A box saying Type a name, with the objects under it.
- sees: Find an object page with a search box.
- would touch: The Type a name box, so I can type.
- expects: I expect a cursor in the box and the keyboard.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/quay/017.png

**Action 3**: `type numitron` hit [None]
- before it, said happened: yes. The box has a red ring round it, so it is waiting for me.
- sees: Search box ready, list below.
- would touch: I type numitron.
- expects: I expect the list to shrink to just the numitron.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/quay/018.png

**Action 4**: `tap 245 302` hit [control: Numitron]
- before it, said happened: yes. Only the Numitron is left, with a picture.
- sees: One card, Numitron.
- would touch: The Numitron card.
- expects: I expect to see the numitron itself on its stand with words about it.
- screen truth after: {"at": "#/object/numitron", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "az": 20}
- picture after: /home/claude/visit/shots/quay/019.png

**DONE** after 4 actions. 
- said happened: yes. There it is, Numitron, 1970, four glass bulbs with yellow numbers.
- sees: The numitron on its stand, and words about seven tiny filaments.
- would touch: Nothing, I have found it.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/object/numitron", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "az": 20}

## Task 7: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/quay/020.png
Screen truth: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 16}

**Action 1**: `tap 195 424` hit [control: Touch it to see the back]
- before it, said happened: first look
- sees: Magic Lantern, by 1659. A little black lamp on a table throwing a picture on a sheet. A button says Touch it to see the back.
- would touch: Touch it to see the back, it says so plainly.
- expects: I expect it to turn round and show me the other side.
- screen truth after: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": -164}
- picture after: /home/claude/visit/shots/quay/021.png

**DONE** after 1 actions. 
- said happened: yes. It turned round. I am behind the sheet now and the little table and lamp are beyond it. The button now says see the front.
- sees: The back of the magic lantern.
- would touch: Nothing, I have seen the back.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": -164}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/quay/022.png
Screen truth: {"at": "#/object/mechanical-television", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Mechanical television1926", "az": 30}

**Action 1**: `tap 98 723` hit [control: All objects]
- before it, said happened: first look
- sees: Mechanical Television, 1926, a disc with holes. I do not see anything saying home or front page. There is All objects at the bottom left.
- would touch: All objects. It sounds the nearest to going back to the beginning.
- expects: I expect the front page with the museum name and the cards.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 30}
- picture after: /home/claude/visit/shots/quay/023.png

**DONE** after 1 actions. 
- said happened: yes. That is the very first page, Museum of Alternative Displays, with the same cards and buttons.
- sees: The front page.
- would touch: Nothing, I am back.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 30}

## Task 9: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/quay/024.png
Screen truth: {"at": "#/walk/vector-display", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "2Glass and glow", "hallPiece": "vector-display", "az": 0}

**Action 1**: `tap 98 723` hit [control: Leave the walk]
- before it, said happened: first look
- sees: Room 2, Glass and glow, a green round screen like a clock, called Vector display. Buttons include Leave the walk.
- would touch: Leave the walk. There is no door that I can see, but leaving the walk sounds like getting out.
- expects: I expect to be out of the rooms, back at a flat page, probably the front page or the page of this object.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "vector-display"}
- picture after: /home/claude/visit/shots/quay/025.png

**DONE** after 1 actions. 
- said happened: yes. I am out of the rooms and back on the front page.
- sees: The front page, no rooms.
- would touch: Nothing, I have had enough and I am out.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "vector-display"}

## Task 10: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/quay/026.png
Screen truth: {"at": "#/object/swept-volume", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Swept-volume display1961", "az": 24}

**Action 1**: `tap 290 800` hit [control: Next object]
- before it, said happened: first look
- sees: Swept-volume display, 1961, a glass dome on a black base. A black button says Next object.
- would touch: Next object, which is the one that comes after.
- expects: I expect a different object to appear, with a new name at the top.
- screen truth after: {"at": "#/object/static-volume", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Static-volume display1996", "az": 32}
- picture after: /home/claude/visit/shots/quay/027.png

**DONE** after 1 actions. 
- said happened: yes. A new one, Static-volume display, 1996, a black cage with a glowing shape in it.
- sees: The next object with its name and year.
- would touch: Nothing, I am on the one after.
- expects: I expect to be told it is the end.
- screen truth at the end: {"at": "#/object/static-volume", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Static-volume display1996", "az": 32}
