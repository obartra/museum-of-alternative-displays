# Visitor moss (75)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/moss/001.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: It is a museum on the phone, it says so at the top: many ways to show a picture, old boards with flipping letters and so on. There is a list of objects with little photos, and it says touch one to see it move. At the bottom are three buttons: find an object, walk through the halls, language.
- would touch: I would touch one of the objects, the Split-flap board at the top, because it says touch an object to see it move. I could also walk through the halls.
- expects: I expect the object to get bigger and start moving.
- screen truth at the end: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

## Task 2: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/moss/002.png
Screen truth: {"at": "#/object/eidophor", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "az": 30}

**Action 1**: `tap 53 776` hit [control: All objects]
- before it, said happened: first look
- sees: A page about one machine, the Eidophor, 1939, with a picture of it on a block and some writing. At the bottom there are buttons: All objects with an arrow, look closer, make it dark, next object.
- would touch: All objects, with the arrow pointing back. The first page had the list of objects, so that must be the way.
- expects: I expect to go back to the front page with the museum name and the list.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 30}
- picture after: /home/claude/visit/shots/moss/003.png

**DONE** after 1 actions. 
- said happened: yes, I am back on the front page, with the museum name and the list of objects, same as the first time
- sees: The front page of the museum.
- would touch: Nothing more, I am where I started.
- expects: I expect the next task to come.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 30}

## Task 3: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/moss/004.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 320 790` hit [control: Language]
- before it, said happened: first look
- sees: The front page again. At the bottom right there is a button that says Language with a little globe.
- would touch: Language, because my cousin wants Spanish.
- expects: I expect a list of languages where I can choose Spanish, maybe it says Español.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/moss/005.png

**Action 2**: `tap 195 497` hit [control: Español]
- before it, said happened: yes, a list of languages came up, and Español is there
- sees: Big buttons with the names of languages, English is dark because it is the one now.
- would touch: Español, that is Spanish.
- expects: I expect the museum to turn into Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/moss/006.png

**DONE** after 2 actions. 
- said happened: yes, the whole thing is in Spanish now: title, the sentences, the object names and the buttons
- sees: The front page in Spanish.
- would touch: Nothing more, it is done.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}

## Task 4: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/moss/007.png
Screen truth: {"at": "#/object/flip-disc", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "az": 20}

**Action 1**: `tap 195 546` hit [control: Touch it to see the back]
- before it, said happened: first look
- sees: A yellow dot clock on a block, and a button right under it that says Touch it to see the back.
- would touch: That button, it says exactly what I want.
- expects: I expect the clock to turn round so I see the back of it.
- screen truth after: {"at": "#/object/flip-disc", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "az": -160}
- picture after: /home/claude/visit/shots/moss/008.png

**DONE** after 1 actions. 
- said happened: yes, it turned round and I see the back, a dark box with little slots, and the button now says touch it to see the front
- sees: The back of the dot clock.
- would touch: Nothing, I have seen the back.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/object/flip-disc", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "az": -160}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/moss/009.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 195 790` hit [control: Walk through the halls]
- before it, said happened: first look
- sees: The front page. In the middle at the bottom is Walk through the halls with a little walking man.
- would touch: Walk through the halls, that is a stroll like a real visit.
- expects: I expect to see a room of the museum, and some way to go forward.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/moss/010.png

**Action 2**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, I am in a room with the split-flap board in front of me and the windows behind
- sees: Room 1, Mechanics. A clock with flipping cards. Buttons at the bottom: leave the walk, look at it, make it dark, next object with an arrow.
- would touch: Next object, to go on past this one.
- expects: I expect to move along to the next thing in the room.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/moss/011.png

**Action 3**: `tap 336 790` hit [control: Next object]
- before it, said happened: partly. I moved, and the words say Flip-disc display, but the picture does not show that, it shows the mechanical television and faces on the wall. I am a bit lost.
- sees: A room with blocks with machines on them and portraits on the wall. It still says Flip-disc display underneath.
- would touch: Next object again, to go past a second thing.
- expects: I expect to move on to another machine and see its name underneath.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/moss/012.png

**DONE** after 3 actions. 
- said happened: yes, I walked on. I started at the split-flap board, went by the flip-disc one and the television, and now it says Water curtain display. The picture seems to be still on the way, but I have gone past two things.
- sees: A water curtain machine on a block, windows behind.
- would touch: Nothing more, I have had my stroll.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}

## Task 6: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/moss/013.png
Screen truth: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}

**Action 1**: `tap 242 776` hit [control: Make it dark]
- before it, said happened: first look
- sees: The news sign with light bulbs on a block, in daylight. At the bottom there is a button Make it dark with a little night picture.
- would touch: Make it dark, because that is like night.
- expects: I expect the daylight to go away and the lights of the sign to show in the dark.
- screen truth after: {"at": "#/object/news-zipper", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Moving-letter news sign1928", "az": -24}
- picture after: /home/claude/visit/shots/moss/014.png

**Action 2**: `tap 195 620` hit [no control (p: Headlines seem to slide round a building)]
- before it, said happened: partly. The button now says Make it light, so I think I pressed it, but it is not night yet. The room is still bright, only a bit pinkish.
- sees: The same sign, the screen has a pink colour.
- would touch: I would not press the button again in case I undo it. I touch the writing under the picture, where nothing can break, and wait a moment to look.
- expects: I expect nothing to happen from the touch, and that it is darker when I look again.
- screen truth after: {"at": "#/object/news-zipper", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Moving-letter news sign1928", "az": -24}
- picture after: /home/claude/visit/shots/moss/015.png

**DONE** after 2 actions. 
- said happened: yes, it got dark like evening, the sun went down slowly and the little bulbs shine
- sees: The news sign in the dusk, the lights glowing.
- would touch: Nothing more, I have seen it at night.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/object/news-zipper", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Moving-letter news sign1928", "az": -24}

## Task 7: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/moss/016.png
Screen truth: {"at": "#/object/drone-show", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Drone light show2012", "az": 10}

**Action 1**: `tap 336 776` hit [control: Next object]
- before it, said happened: first look
- sees: The drone light show. At the bottom right is Next object with a little picture.
- would touch: Next object, that is the one that comes after.
- expects: I expect another machine with its own name at the top.
- screen truth after: {"at": "#/object/ferrofluid-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Ferrofluid display1976", "az": 12}
- picture after: /home/claude/visit/shots/moss/017.png

**DONE** after 1 actions. 
- said happened: yes, the next one came, it says Ferrofluid display 1976 at the top
- sees: A white board with black drops making the time.
- would touch: Nothing more, I am on the next one.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/object/ferrofluid-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Ferrofluid display1976", "az": 12}

## Task 8: find by name
Asked: A friend told you this museum has the stereoscope. You want to see it. Get to it.
First picture: /home/claude/visit/shots/moss/018.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 69 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The front page. The stereoscope is not among the four I see. At the bottom there is Find an object with a magnifying glass.
- would touch: Find an object, because it says just that.
- expects: I expect a box where I can write the name, or a whole list to look through.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/moss/019.png

**Action 2**: `tap 195 92` hit [control: Type a name]
- before it, said happened: yes, there is a box that says Type a name
- sees: Find an object, a box to write in, and the list underneath.
- would touch: The box, so I can write stereoscope.
- expects: I expect the little keyboard to come up and be able to write.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/moss/020.png

**Action 3**: `type stereoscope` hit [None]
- before it, said happened: yes, the box has a red edge now, ready to write
- sees: The box is lit up.
- would touch: I write stereoscope.
- expects: I expect the list to show only the stereoscope.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/moss/021.png

**Action 4**: `tap 195 202` hit [control: Stereoscope and 3D glasses]
- before it, said happened: yes, only one thing is left, the Stereoscope and 3D glasses
- sees: The stereoscope with its picture.
- would touch: I touch it.
- expects: I expect to see the stereoscope big.
- screen truth after: {"at": "#/object/stereoscope", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Stereoscope and 3D glasses1838", "az": -8}
- picture after: /home/claude/visit/shots/moss/022.png

**DONE** after 4 actions. 
- said happened: yes, I am looking at the Stereoscope and 3D glasses from 1838
- sees: The old viewer with a card and the red and blue glasses.
- would touch: Nothing more, I found it.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/object/stereoscope", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Stereoscope and 3D glasses1838", "az": -8}

## Task 9: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/moss/023.png
Screen truth: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "az": 28}

**Action 1**: `tap 147 776` hit [control: Look closer]
- before it, said happened: first look
- sees: A headset on a white head, with a little lens piece beside it. At the bottom a button Look closer with a picture of the lens.
- would touch: Look closer, that is what I want.
- expects: I expect the little lens part to get big on the screen.
- screen truth after: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "kit", "az": 31}
- picture after: /home/claude/visit/shots/moss/024.png

**DONE** after 1 actions. 
- said happened: yes, the lens and the little screen are very big now, with words explaining them
- sees: Close up of the lens and the screen with a blue net and the time.
- would touch: Nothing more, my nose is against it.
- expects: I expect the next task.
- screen truth at the end: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "view": "kit", "az": 31}

## Task 10: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/moss/025.png
Screen truth: {"at": "#/walk/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "2Glass and glow", "hallPiece": "cathode-ray-tube", "az": 0}

**Action 1**: `tap 53 790` hit [control: Leave the walk]
- before it, said happened: first look
- sees: I am in room 2, Glass and glow, in front of a round screen. At the bottom left is Leave the walk with an arrow.
- would touch: Leave the walk, that is how I get out.
- expects: I expect to leave the rooms and be back at the front page with the list.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "cathode-ray-tube"}
- picture after: /home/claude/visit/shots/moss/026.png

**DONE** after 1 actions. 
- said happened: yes, I left the walk and I am back at the front page
- sees: The front page with the list.
- would touch: Nothing more, I am out of the building.
- expects: I expect to be finished.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "cathode-ray-tube"}
