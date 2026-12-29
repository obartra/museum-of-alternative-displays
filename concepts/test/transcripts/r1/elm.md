# Visitor elm (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/elm/001.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum of weird screens, like flip boards and water curtains. A list of them with little pictures.
- would touch: Nothing yet. I can touch an object to see it move, or search, walk through, or change language.
- expects: Nothing, I am just saying what it is.
- screen truth at the end: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

## Task 2: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/elm/002.png
Screen truth: {"at": "#/object/kinetic-mirror", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Kinetic mirror1999", "az": 18}

**Action 1**: `tap 337 776` hit [control: Next object]
- before it, said happened: first look
- sees: A wooden mirror thing on a stand, with buttons at the bottom.
- would touch: Next object, bottom right. That is obviously the one after.
- expects: The next thing in the museum opens.
- screen truth after: {"at": "#/object/shape-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Shape display2013", "az": 34}
- picture after: /home/claude/visit/shots/elm/003.png

**DONE** after 1 actions. 
- said happened: yes, a new thing opened, a table with a red ball.
- sees: Shape display, the next object.
- would touch: Nothing, I am on the next one.
- expects: Next task.
- screen truth at the end: {"at": "#/object/shape-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Shape display2013", "az": 34}

## Task 3: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/elm/004.png
Screen truth: {"at": "#/object/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "az": 30}

**Action 1**: `tap 194 522` hit [control: Touch it to see the back]
- before it, said happened: first look
- sees: An old round tube screen showing the time. A button says Touch it to see the back.
- would touch: That button, it says exactly what I want.
- expects: The thing turns round and I see the back.
- screen truth after: {"at": "#/object/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "az": -150}
- picture after: /home/claude/visit/shots/elm/005.png

**DONE** after 1 actions. 
- said happened: yes, it turned round and I see the wires and the back.
- sees: The back of the tube.
- would touch: Nothing, I saw it.
- expects: Next task.
- screen truth at the end: {"at": "#/object/cathode-ray-tube", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Cathode ray tube1897", "az": -150}

## Task 4: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/elm/006.png
Screen truth: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}

**Action 1**: `tap 53 776` hit [control: All objects]
- before it, said happened: first look
- sees: A news sign object page.
- would touch: All objects with the back arrow, bottom left. The front page was a list of all the things.
- expects: I get the front page with the title Museum and the list.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": -24}
- picture after: /home/claude/visit/shots/elm/007.png

**DONE** after 1 actions. 
- said happened: yes, this is the same first page.
- sees: The museum front page with the list.
- would touch: Nothing, I am back.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": -24}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/elm/008.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 194 790` hit [control: Walk through the halls]
- before it, said happened: first look
- sees: The front page again, with a Walk through the halls button at the bottom with a little walking man.
- would touch: Walk through the halls, that is the stroll.
- expects: I am inside a room of the museum and can move forward.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/elm/009.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I am in a room with a big flip clock in front of me.
- sees: Room 1, Mechanics, the split-flap board.
- would touch: Next object, the black arrow bottom right.
- expects: I walk to the next thing in the room.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/elm/010.png

**Action 3**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I moved on to the flip-disc one.
- sees: Second thing, the yellow dots clock.
- would touch: Next object again so I have really gone past two.
- expects: I walk on to a third thing.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/elm/011.png

**DONE** after 3 actions. 
- said happened: yes, third thing, the water one. I walked past two.
- sees: Water curtain display in the Mechanics room.
- would touch: Nothing, that is enough.
- expects: Next task.
- screen truth at the end: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}

## Task 6: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/elm/012.png
Screen truth: {"at": "#/walk/camera-obscura", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "4Light valves", "hallPiece": "camera-obscura", "az": 0}

**Action 1**: `tap 53 790` hit [control: Leave the walk]
- before it, said happened: first look
- sees: A wooden box with an upside-down view, still in the walk.
- would touch: Leave the walk, bottom left. That means get out.
- expects: I leave the rooms and go back to the list or the front page.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "camera-obscura"}
- picture after: /home/claude/visit/shots/elm/013.png

**DONE** after 1 actions. 
- said happened: yes, I left the walk and I am on the front page with the list, out of the rooms.
- sees: Museum front page.
- would touch: Nothing, I am out.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "camera-obscura"}

## Task 7: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/elm/014.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 321 790` hit [control: Language]
- before it, said happened: first look
- sees: Front page with a Language button with a globe, bottom right.
- would touch: Language.
- expects: A list of languages comes up and I pick Español.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/elm/015.png

**Action 2**: `tap 194 497` hit [control: Español]
- before it, said happened: yes, a language list came up.
- sees: List of languages, English is selected.
- would touch: Español.
- expects: Everything turns into Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/elm/016.png

**DONE** after 2 actions. 
- said happened: yes, the whole page is in Spanish now.
- sees: Museo de pantallas alternativas, all in Spanish.
- would touch: Nothing, it is done.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}

## Task 8: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/elm/017.png
Screen truth: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}

**Action 1**: `tap 242 776` hit [control: Make it dark]
- before it, said happened: first look
- sees: A little theatre with a ghost. There is a Make it dark button.
- would touch: Make it dark, that is night.
- expects: The room goes dark and the theatre glows.
- screen truth after: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/elm/018.png

**DONE** after 1 actions. 
- said happened: yes, it went dark and the ghost glows.
- sees: The same theatre at night.
- would touch: Nothing, I saw it.
- expects: Next task.
- screen truth at the end: {"at": "#/object/peppers-ghost", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Pepper's ghost1862", "az": 16}

## Task 9: find by name
Asked: A friend told you this museum has nixie tubes. You want to see it. Get to it.
First picture: /home/claude/visit/shots/elm/019.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 68 790` hit [control: Find an object]
- before it, said happened: first look
- sees: Front page in English again, list of objects, Find an object button.
- would touch: Find an object, so I do not have to scroll through everything.
- expects: A search box where I type nixie.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/elm/020.png

**Action 2**: `tap 194 91` hit [control: Type a name]
- before it, said happened: yes, a search box came up.
- sees: Find an object with a Type a name box.
- would touch: The box, to type in it.
- expects: The keyboard comes and I can type.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/elm/021.png

**Action 3**: `type nixie` hit [None]
- before it, said happened: yes, the box is lit up.
- sees: Search box ready.
- would touch: Type nixie.
- expects: Only the nixie tubes show in the list.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/elm/022.png

**Action 4**: `tap 194 202` hit [control: Nixie tube]
- before it, said happened: yes, only the Nixie tube is left.
- sees: One result, Nixie tube.
- would touch: That result.
- expects: The nixie tube page opens and I see it moving.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}
- picture after: /home/claude/visit/shots/elm/023.png

**DONE** after 4 actions. 
- said happened: yes, the Nixie tube page is open with the glowing numbers.
- sees: Six glowing tubes.
- would touch: Nothing, I found it.
- expects: Next task.
- screen truth at the end: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

## Task 10: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/elm/024.png
Screen truth: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

**Action 1**: `tap 148 776` hit [control: Look closer]
- before it, said happened: first look
- sees: A neon sign with numbers. Button Look closer with a zoomed picture.
- would touch: Look closer, that is nose against it.
- expects: The view zooms in on a small part of the sign.
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}
- picture after: /home/claude/visit/shots/elm/025.png

**DONE** after 1 actions. 
- said happened: yes, it zoomed right in on the glass tubes. It is very close, a bit hard to tell what it is, but there is a line of text explaining.
- sees: Close-up of the neon tubes glowing.
- would touch: Nothing, I have seen it up close.
- expects: Nothing more, I am finished.
- screen truth at the end: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}
