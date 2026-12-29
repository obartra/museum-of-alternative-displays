# Visitor oak (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/oak/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: Some online museum about weird screens and displays. A big hall with exhibits you can walk into.
- would touch: Nothing yet. I get it: a museum, I can tap Come in to walk around, or search for a thing.
- expects: The next task comes up.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

## Task 2: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/oak/002.png
Screen truth: {"at": "#/hall/kinetic-mirror", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Kinetic mirror1999", "hallPiece": "kinetic-mirror", "az": 0}

**Action 1**: `tap 336 790` hit [control: Next object]
- before it, said happened: first look
- sees: A wooden mirror thing called Kinetic Mirror, with buttons at the bottom.
- would touch: The black Next object button, bottom right, because that's the one after this.
- expects: It shows the next exhibit, a different object.
- screen truth after: {"at": "#/hall/kinetic-mirror", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Shape display2013", "hallPiece": "shape-display", "az": 0}
- picture after: /home/claude/visit/shots/oak/003.png

**DONE** after 1 actions. 
- said happened: yes, it went to a new one, Shape Display
- sees: The next exhibit, a table with pins.
- would touch: Nothing, I'm on the next one.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/kinetic-mirror", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Shape display2013", "hallPiece": "shape-display", "az": 0}

## Task 3: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/oak/004.png
Screen truth: {"at": "#/hall/cathode-ray-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "hallPiece": "cathode-ray-tube", "az": 0}

**Action 1**: `drag 320 330 40 330` hit [the picture itself]
- before it, said happened: first look
- sees: A round old TV tube showing a clock. A little double arrow above it.
- would touch: Swipe sideways across the round thing to spin it, like on shopping sites.
- expects: It turns around and I see its back.
- screen truth after: {"at": "#/hall/cathode-ray-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "hallPiece": "cathode-ray-tube", "az": 0}
- picture after: /home/claude/visit/shots/oak/005.png

**Action 2**: `tap 147 790` hit [control: Step up to it]
- before it, said happened: no, the whole room turned, I looked away from it. It did not spin.
- sees: Now the tube is half off the left side and I see another thing by the window.
- would touch: Step up to it. Maybe getting close lets me turn it.
- expects: I get close to the tube and can spin it around.
- screen truth after: {"at": "#/hall/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "hallPiece": "cathode-ray-tube", "upTo": "cathode-ray-tube", "az": 30}
- picture after: /home/claude/visit/shots/oak/006.png

**Action 3**: `drag 340 300 40 300` hit [the picture itself]
- before it, said happened: yes, I got closer and it says Touch it to turn it
- sees: The tube up close with a label saying touch it to turn it.
- would touch: Swipe a long way across the tube to spin it round.
- expects: The tube (or my view) goes round and I see the back.
- screen truth after: {"at": "#/hall/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "hallPiece": "cathode-ray-tube", "upTo": "cathode-ray-tube", "az": -135}
- picture after: /home/claude/visit/shots/oak/007.png

**DONE** after 3 actions. 
- said happened: yes, I can see the back now with the wires and the long neck of the tube
- sees: The back of the tube.
- would touch: Nothing, done.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "hallPiece": "cathode-ray-tube", "upTo": "cathode-ray-tube", "az": -135}

## Task 4: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/oak/008.png
Screen truth: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "az": 0}

**Action 1**: `tap 53 790` hit [control: Way out]
- before it, said happened: first look
- sees: Some news sign exhibit. Way out button bottom left.
- would touch: Way out, bottom left. That should take me out to the front.
- expects: I land on the front page with the Museum title and Come in button.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "news-zipper", "az": 0}
- picture after: /home/claude/visit/shots/oak/009.png

**DONE** after 1 actions. 
- said happened: yes, one tap and I'm back on the front page
- sees: The front page with the title and Come in.
- would touch: Nothing, I'm there.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "news-zipper", "az": 0}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/oak/010.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 194 633` hit [control: Come in]
- before it, said happened: first look
- sees: Front page again, a long hall.
- would touch: Come in, obviously.
- expects: I'm inside the hall and can walk forward.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/oak/011.png

**Action 2**: `tap 336 790` hit [control: Next object]
- before it, said happened: partly, I'm in but it jumped straight to one exhibit, a flap board, not walking a hall
- sees: A split-flap clock board.
- would touch: Next object, to move on to the next thing.
- expects: I move along to the next exhibit.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/oak/012.png

**Action 3**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes, moved on to the flip-disc one
- sees: Another clock, flip discs. That's my second thing.
- would touch: Next object again to get past a second one.
- expects: A third exhibit, so I've gone past two.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/oak/013.png

**DONE** after 3 actions. 
- said happened: yes, I've gone past two things and I'm on a third, the water one
- sees: A water curtain exhibit.
- would touch: Done.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}

## Task 6: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/oak/014.png
Screen truth: {"at": "#/hall/camera-obscura", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Camera obscuraabout 300 BCE", "hallPiece": "camera-obscura", "az": 0}

**Action 1**: `tap 53 790` hit [control: Way out]
- before it, said happened: first look
- sees: Camera obscura exhibit, buttons at bottom.
- would touch: Way out, it says exactly that.
- expects: I leave the building, back to the front or outside.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "camera-obscura", "az": 0}
- picture after: /home/claude/visit/shots/oak/015.png

**DONE** after 1 actions. 
- said happened: yes, I think so: it took me back to the front page with Come in, so I'm out, even though the picture still shows the inside
- sees: The front page again.
- would touch: Nothing, it says Come in so I'm not in anymore.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "camera-obscura", "az": 0}

## Task 7: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/oak/016.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 242 790` hit [control: Language]
- before it, said happened: first look
- sees: Front page with a Language button with a globe.
- would touch: Language.
- expects: A list of languages pops up with Español.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/oak/017.png

**Action 2**: `tap 194 497` hit [control: Español]
- before it, said happened: yes, a language list
- sees: Big buttons with languages, Español is right there.
- would touch: Español.
- expects: The whole page turns Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/oak/018.png

**DONE** after 2 actions. 
- said happened: yes, it's all in Spanish now, buttons and title; only the orange sign inside the picture still says GLASS AND GLOW in English
- sees: Front page in Spanish.
- would touch: Nothing, cousin can use it.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}

## Task 8: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/oak/019.png
Screen truth: {"at": "#/hall/peppers-ghost", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "az": 0}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A little ghost theatre. A button with a moon says Make it dark.
- would touch: Make it dark.
- expects: The room goes dark like night and I see the ghost glowing.
- screen truth after: {"at": "#/hall/peppers-ghost", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it light", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "az": 0}
- picture after: /home/claude/visit/shots/oak/020.png

**DONE** after 1 actions. 
- said happened: yes, it's night, city lights outside and the ghost glows
- sees: The ghost theatre at night.
- would touch: Nothing, that's what I wanted.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/peppers-ghost", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it light", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "az": 0}

## Task 9: find by name
Asked: A friend told you this museum has nixie tubes. You want to see it. Get to it.
First picture: /home/claude/visit/shots/oak/021.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 53 790` hit [control: Find an object]
- before it, said happened: first look
- sees: Front page, with Find an object bottom left.
- would touch: Find an object, then type nixie.
- expects: A search box or a list of objects.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/oak/022.png

**Action 2**: `tap 194 91` hit [control: Type a name]
- before it, said happened: yes, a search box and a list
- sees: Find an object list with a box to type a name.
- would touch: The box at the top, to type.
- expects: Keyboard comes up, cursor in the box.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/oak/023.png

**Action 3**: `type nixie` hit [None]
- before it, said happened: yes, the box is highlighted
- sees: Same list, box selected.
- would touch: Type nixie.
- expects: Only the nixie tube thing shows in the list.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/oak/024.png

**Action 4**: `tap 194 202` hit [control: Nixie tube]
- before it, said happened: yes, just the nixie tube
- sees: One result: Nixie tube with a picture.
- would touch: That result.
- expects: It takes me to the nixie tubes exhibit.
- screen truth after: {"at": "#/hall/nixie-tube/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "upTo": "nixie-tube", "az": 20}
- picture after: /home/claude/visit/shots/oak/025.png

**DONE** after 4 actions. 
- said happened: yes, I'm looking at the nixie tubes
- sees: Glowing number tubes, Nixie Tube, 1955.
- would touch: Nothing, found them.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/nixie-tube/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "upTo": "nixie-tube", "az": 20}

## Task 10: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/oak/026.png
Screen truth: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "az": 0}

**Action 1**: `tap 147 790` hit [control: Step up to it]
- before it, said happened: first look
- sees: A neon sign clock.
- would touch: Step up to it, to get closer first.
- expects: I get close to the sign, and then maybe a button to look even closer.
- screen truth after: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "az": 10}
- picture after: /home/claude/visit/shots/oak/027.png

**Action 2**: `tap 147 790` hit [control: Look closer]
- before it, said happened: partly, I'm a bit closer but it's still small; there's now a Look closer button
- sees: The neon sign on its block, with a Look closer button at the bottom.
- would touch: Look closer.
- expects: It zooms right in on a part of the sign, nose against it.
- screen truth after: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "view": "tube", "az": 19}
- picture after: /home/claude/visit/shots/oak/028.png

**DONE** after 2 actions. 
- said happened: yes, I'm right up against one of the tubes, with a note saying how it works. Looks a bit blocky, and now two buttons both say Step back, which is odd
- sees: A very close view of the neon tubes.
- would touch: Nothing, I've seen it.
- expects: THE END or finish.
- screen truth at the end: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "view": "tube", "az": 19}
