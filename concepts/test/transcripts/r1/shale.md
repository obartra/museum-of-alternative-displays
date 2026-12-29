# Visitor shale (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/shale/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**DONE** after 0 actions. 
- said happened: first look
- sees: Some online museum about weird screens. There's a flippy board like at the train station showing the time, on a concrete block, and buttons at the bottom.
- would touch: Nothing yet. I could turn the board, or press Next object to see more stuff.
- expects: Next object would show another gadget.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 2: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/shale/002.png
Screen truth: {"at": "#/object/kinetic-mirror", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Kinetic mirror1999", "az": 18}

**Action 1**: `tap 336 790` hit [control: Next object]
- before it, said happened: first look
- sees: A wooden mirror thing on a block now.
- would touch: The black Next object button, obviously.
- expects: The next exhibit appears.
- screen truth after: {"at": "#/object/shape-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Shape display2013", "az": 34}
- picture after: /home/claude/visit/shots/shale/003.png

**DONE** after 1 actions. 
- said happened: yes, a new one came up, some table with pins and a red ball.
- sees: Next exhibit, Shape Display.
- would touch: Nothing, I moved on already.
- expects: Next task.
- screen truth at the end: {"at": "#/object/shape-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Shape display2013", "az": 34}

## Task 3: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/shale/004.png
Screen truth: {"at": "#/object/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "az": 30}

**Action 1**: `drag 320 330 40 330` hit [the picture itself]
- before it, said happened: first look
- sees: A round old TV tube with a clock on it. It says touch it to turn it.
- would touch: Swipe across the tube sideways to spin it round.
- expects: It rotates and I see the back of it.
- screen truth after: {"at": "#/object/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "az": -148}
- picture after: /home/claude/visit/shots/shale/005.png

**DONE** after 1 actions. 
- said happened: yes, it spun and I can see the back with all the wires and the neck of the tube.
- sees: Back of the tube.
- would touch: Done, I saw it.
- expects: Next task.
- screen truth at the end: {"at": "#/object/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "az": -148}

## Task 4: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/shale/006.png
Screen truth: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}

**Action 1**: `tap 53 790` hit [control: Menu]
- before it, said happened: first look
- sees: Some news sign exhibit. No home button that I can see.
- would touch: Menu, home is usually in there.
- expects: A list opens with a Home or front page choice.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": -24}
- picture after: /home/claude/visit/shots/shale/007.png

**Action 2**: `tap 140 99` hit [control: Go back to the start]
- before it, said happened: yes, a menu opened.
- sees: A menu with a house and Go back to the start.
- would touch: Go back to the start.
- expects: The front page with the museum name.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/shale/008.png

**DONE** after 2 actions. 
- said happened: yes, I'm back at the museum name and the flippy board.
- sees: Front page.
- would touch: Nothing, done.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/shale/009.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 53 790` hit [control: Menu]
- before it, said happened: first look
- sees: Front page again.
- would touch: Menu, there was a Walk through the halls thing in it.
- expects: The menu opens.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/shale/010.png

**Action 2**: `tap 164 266` hit [control: Walk through the halls]
- before it, said happened: yes, menu opened.
- sees: Same menu.
- would touch: Walk through the halls.
- expects: I end up inside a room and can walk around.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/shale/011.png

**Action 3**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, I'm in a room, Mechanics, facing the board.
- sees: A walk view with a Next object button.
- would touch: Next object to walk past things.
- expects: I move along to the next thing in the room.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/shale/012.png

**Action 4**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, moved to a yellow dot clock.
- sees: Flip-disc display in the same room.
- would touch: Next object again to make it two.
- expects: Another exhibit.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/shale/013.png

**DONE** after 4 actions. 
- said happened: yes, I passed the flip-disc and now a water curtain thing, so that's two.
- sees: Water curtain display.
- would touch: Done.
- expects: Next task.
- screen truth at the end: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}

## Task 6: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/shale/014.png
Screen truth: {"at": "#/walk/camera-obscura", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "4Light valves", "hallPiece": "camera-obscura", "az": 0}

**Action 1**: `tap 53 790` hit [control: Leave the walk]
- before it, said happened: first look
- sees: Walking view, room 4, a wooden box with an upside down view.
- would touch: Leave the walk, the X at bottom left.
- expects: I'm out of the walking thing, back at the normal page or outside.
- screen truth after: {"at": "#/object/camera-obscura", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Camera obscuraabout 300 BCE", "hallPiece": "camera-obscura", "az": 34}
- picture after: /home/claude/visit/shots/shale/015.png

**DONE** after 1 actions. 
- said happened: yes, the walking is over, I'm back to one exhibit with the Menu button. I'm not strolling around any more, so to me I'm out, though the picture still shows it sitting indoors.
- sees: A normal exhibit page for Camera Obscura.
- would touch: Nothing, I've left.
- expects: Next task.
- screen truth at the end: {"at": "#/object/camera-obscura", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Camera obscuraabout 300 BCE", "hallPiece": "camera-obscura", "az": 34}

## Task 7: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/shale/016.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 53 790` hit [control: Menu]
- before it, said happened: first look
- sees: Front page in English.
- would touch: Menu, I saw Language in there.
- expects: Menu opens.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/shale/017.png

**Action 2**: `tap 108 350` hit [control: Language]
- before it, said happened: yes, menu opened.
- sees: Menu with a globe and Language.
- would touch: Language.
- expects: A list of languages with Spanish.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language", "az": 22}
- picture after: /home/claude/visit/shots/shale/018.png

**Action 3**: `tap 67 497` hit [control: Español]
- before it, said happened: yes, language list.
- sees: Big buttons with languages, English is black.
- would touch: Español.
- expects: The whole page turns into Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}
- picture after: /home/claude/visit/shots/shale/019.png

**DONE** after 3 actions. 
- said happened: yes, everything is in Spanish now.
- sees: Museo de Pantallas Alternativas, buttons in Spanish.
- would touch: Done.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}

## Task 8: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/shale/020.png
Screen truth: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A little theatre with a ghost dress, in daylight.
- would touch: Make it dark, the moon button.
- expects: The room goes dark like night and I see the theatre lit.
- screen truth after: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/shale/021.png

**DONE** after 1 actions. 
- said happened: yes, it's night, dark outside with lights and the ghost glows.
- sees: The theatre at night.
- would touch: Done.
- expects: Next task.
- screen truth at the end: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}

## Task 9: find by name
Asked: A friend told you this museum has nixie tubes. You want to see it. Get to it.
First picture: /home/claude/visit/shots/shale/022.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 53 790` hit [control: Menu]
- before it, said happened: first look
- sees: Front page.
- would touch: Menu, there's Find an object.
- expects: The menu opens.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/shale/023.png

**Action 2**: `tap 128 182` hit [control: Find an object]
- before it, said happened: yes, menu.
- sees: Menu with Find an object.
- would touch: Find an object.
- expects: A search box or a list where I can pick nixie tubes.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/shale/024.png

**Action 3**: `tap 194 91` hit [control: Type a name]
- before it, said happened: yes, a list with a box to type a name.
- sees: Search screen with pictures of things.
- would touch: The Type a name box.
- expects: I get a keyboard and can type.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/shale/025.png

**Action 4**: `type nixie` hit [None]
- before it, said happened: yes, the box is highlighted.
- sees: The box is ready to type.
- would touch: Type nixie.
- expects: The list shows the nixie tubes only.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/shale/026.png

**Action 5**: `tap 194 202` hit [control: Nixie tube]
- before it, said happened: yes, only Nixie tube is left.
- sees: One result with a picture of glowing tubes.
- would touch: The Nixie tube result.
- expects: Its exhibit page opens.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}
- picture after: /home/claude/visit/shots/shale/027.png

**DONE** after 5 actions. 
- said happened: yes, the Nixie tube page opened.
- sees: Nixie tubes glowing with numbers.
- would touch: Done.
- expects: Next task.
- screen truth at the end: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

## Task 10: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/shale/028.png
Screen truth: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: A neon sign showing the time.
- would touch: Look closer, the magnifying glass.
- expects: It zooms in on a part, or lets me pick which part to see up close.
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}
- picture after: /home/claude/visit/shots/shale/029.png

**DONE** after 1 actions. 
- said happened: yes, it went right up close to the glass tube with a short note.
- sees: Very close view of a glowing tube and its end.
- would touch: Done, my nose is against it.
- expects: The end.
- screen truth at the end: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}
