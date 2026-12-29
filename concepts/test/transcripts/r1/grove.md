# Visitor grove (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/grove/001.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look. yes, I can see it
- sees: a museum on the phone. it has weird screens. a flip board, dots, water, an old TV
- would touch: I would press the water one to see it move. also the walk button to walk in the halls
- expects: the thing gets big and moves
- screen truth at the end: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

## Task 2: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/grove/002.png
Screen truth: {"at": "#/object/eidophor", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "az": 30}

**Action 1**: `tap 52 776` hit [control: All objects]
- before it, said happened: first look
- sees: a big machine on a block. not the first page
- would touch: the arrow that says All objects. arrow means go back
- expects: I go back to the list with pictures
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 30}
- picture after: /home/claude/visit/shots/grove/003.png

**DONE** after 1 actions. 
- said happened: yes. it went back to the list. same as the very first picture
- sees: the front page with the museum name and pictures
- would touch: nothing, I am here
- expects: next task comes
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 30}

## Task 3: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/grove/004.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 320 790` hit [control: Language]
- before it, said happened: first look
- sees: the front page. words are in English
- would touch: the Language button with the world ball
- expects: a list of languages with Español
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/grove/005.png

**Action 2**: `tap 195 497` hit [control: Español]
- before it, said happened: yes. a list of languages came
- sees: big buttons with languages. English is black
- would touch: Español, that is Spanish
- expects: all words turn Spanish
- screen truth after: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/grove/006.png

**DONE** after 2 actions. 
- said happened: yes. everything is in Spanish now
- sees: the museum front page in Spanish
- would touch: nothing, it is done
- expects: next task
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}

## Task 4: find by name
Asked: A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: /home/claude/visit/shots/grove/007.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 68 790` hit [control: Find an object]
- before it, said happened: first look
- sees: front page, English again
- would touch: Find an object, the magnifier, so I don't have to scroll a lot
- expects: a box where I can type numitron
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/grove/008.png

**Action 2**: `tap 195 91` hit [control: Type a name]
- before it, said happened: yes. there is a box to type a name
- sees: a search page with a box and pictures
- would touch: the box, then I type
- expects: the box gets ready for typing and a keyboard shows
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/grove/009.png

**Action 3**: `type numitron` hit [None]
- before it, said happened: partly. the box got an orange edge but I see no keyboard
- sees: the search box is picked
- would touch: I type numitron
- expects: only the numitron shows in the list
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/grove/010.png

**Action 4**: `tap 195 202` hit [control: Numitron]
- before it, said happened: yes. only the Numitron is there
- sees: one picture with glass tubes with numbers
- would touch: the Numitron picture
- expects: it opens big and I can see it
- screen truth after: {"at": "#/object/numitron", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "az": 20}
- picture after: /home/claude/visit/shots/grove/011.png

**DONE** after 4 actions. 
- said happened: yes. I see the numitron with glowing numbers
- sees: the Numitron page, 4 glass tubes with yellow numbers
- would touch: nothing, I got there
- expects: next task
- screen truth at the end: {"at": "#/object/numitron", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "az": 20}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/grove/012.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 195 790` hit [control: Walk through the halls]
- before it, said happened: first look
- sees: front page
- would touch: the walking man button, Walk through the halls
- expects: I see a room like a game and I can walk in it
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/grove/013.png

**Action 2**: `drag 320 350 60 350` hit [the picture itself]
- before it, said happened: yes. I am in a room with the flip board
- sees: a room with windows and a flipping clock on a block
- would touch: I swipe the picture with my finger like in a game to walk or look around
- expects: the room turns and I see other things
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/grove/014.png

**Action 3**: `tap 325 380` hit [the picture itself]
- before it, said happened: yes. the room turned, cool
- sees: now I see another block with a frame on it over there
- would touch: the other thing on the right, the words say touch to walk to it
- expects: I walk to that thing
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/grove/015.png

**Action 4**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes. I walked to the water one and the drops fall
- sees: water curtain thing, very cool
- would touch: Next object with the arrow, to go past one more
- expects: I walk to another thing
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "mechanical-television", "az": 0}
- picture after: /home/claude/visit/shots/grove/016.png

**DONE** after 4 actions. 
- said happened: yes. I walked on. I saw the flip board, the water and now the old TV
- sees: the old TV with a spinning wheel and faces on the wall
- would touch: nothing, I went past two things
- expects: next task
- screen truth at the end: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "mechanical-television", "az": 0}

## Task 6: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/grove/017.png
Screen truth: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "az": 28}

**Action 1**: `tap 336 790` hit [control: Next object]
- before it, said happened: first look
- sees: a goggles thing on a white head
- would touch: Next object, the black button with a picture
- expects: I see the one after this
- screen truth after: {"at": "#/object/cave", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "CAVEconceived 1991, shown 1992", "az": 30}
- picture after: /home/claude/visit/shots/grove/018.png

**DONE** after 1 actions. 
- said happened: yes. I got the next one, a box with a little person in it
- sees: CAVE, a little room with screens
- would touch: nothing, I am on the next one
- expects: next task
- screen truth at the end: {"at": "#/object/cave", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "CAVEconceived 1991, shown 1992", "az": 30}

## Task 7: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/grove/019.png
Screen truth: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

**Action 1**: `tap 147 776` hit [control: Look closer]
- before it, said happened: first look
- sees: a neon sign clock with red numbers
- would touch: Look closer, the picture button, it shows the tubes up close
- expects: the picture zooms in on the red tubes
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}
- picture after: /home/claude/visit/shots/grove/020.png

**DONE** after 1 actions. 
- said happened: yes. super close, I can see the glowing tube
- sees: a very close picture of the red tube, nose close
- would touch: nothing, I saw it close
- expects: next task
- screen truth at the end: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}

## Task 8: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/grove/021.png
Screen truth: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

**Action 1**: `tap 195 290` hit [the picture itself]
- before it, said happened: first look
- sees: glowing number tubes on a wood base
- would touch: the tubes, the button says touch it to see the back
- expects: it turns around and I see the back
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -160}
- picture after: /home/claude/visit/shots/grove/022.png

**DONE** after 1 actions. 
- said happened: yes. it flipped to the back, the numbers are hidden
- sees: the back of the tubes, black stuff
- would touch: nothing, I saw the back
- expects: next task
- screen truth at the end: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -160}

## Task 9: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/grove/023.png
Screen truth: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}

**Action 1**: `tap 52 790` hit [control: Leave the walk]
- before it, said happened: first look
- sees: in a room, a yellow dot clock
- would touch: Leave the walk, the arrow. leave means go out
- expects: I get out, back to the list of pictures
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "flip-disc"}
- picture after: /home/claude/visit/shots/grove/024.png

**DONE** after 1 actions. 
- said happened: yes. I left the rooms and I am at the list
- sees: the front page
- would touch: nothing, I am out
- expects: next task
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "flip-disc"}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/grove/025.png
Screen truth: {"at": "#/object/mechanical-television", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Mechanical television1926", "az": 30}

**Action 1**: `tap 242 776` hit [control: Make it dark]
- before it, said happened: first look
- sees: the old TV with a wheel
- would touch: Make it dark, that is like night
- expects: the room gets dark and the TV glows
- screen truth after: {"at": "#/object/mechanical-television", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Mechanical television1926", "az": 30}
- picture after: /home/claude/visit/shots/grove/026.png

**DONE** after 1 actions. 
- said happened: yes. it went night with a moon and the TV glows red
- sees: the TV in the dark with a moon outside
- would touch: nothing, I saw it at night
- expects: THE END or next task
- screen truth at the end: {"at": "#/object/mechanical-television", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Mechanical television1926", "az": 30}
