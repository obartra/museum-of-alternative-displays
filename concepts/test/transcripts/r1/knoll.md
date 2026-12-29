# Visitor knoll (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/knoll/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum on the phone. There is a flippy clock on a big grey block, mountains out the window. It says you can touch it to turn it. Its for looking at cool screen things.
- would touch: I would touch the clock to spin it, and Next object to see more stuff, and Look closer to zoom.
- expects: nothing, I am just saying what it is
- screen truth at the end: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 2: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/knoll/002.png
Screen truth: {"at": "#/object/eidophor", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "az": 30}

**Action 1**: `tap 53 790` hit [control: Menu]
- before it, said happened: first look
- sees: A weird machine with glass thing, number 4. Not the clock. No big museum title on top.
- would touch: Menu button at the bottom, it prob has a home or start.
- expects: a list opens with a home thing
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 30}
- picture after: /home/claude/visit/shots/knoll/003.png

**Action 2**: `tap 193 99` hit [control: Go back to the start]
- before it, said happened: yes, a list opened and it has a house one
- sees: Menu with big buttons, top one says Go back to the start
- would touch: the house one, Go back to the start
- expects: the first page with the museum name and the clock
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/knoll/004.png

**DONE** after 2 actions. 
- said happened: yes, its the first page again, I see the museum name and the clock
- sees: the start page
- would touch: nothing, I got back
- expects: next task
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 3: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/knoll/005.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 53 790` hit [control: Menu]
- before it, said happened: first look
- sees: The start page in English
- would touch: Menu, I saw Language in there
- expects: the menu list with Language
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/knoll/006.png

**Action 2**: `tap 193 350` hit [control: Language]
- before it, said happened: yes, menu opened
- sees: Menu with a world ball that says Language
- would touch: Language
- expects: a list of languages to pick, with Spanish
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language", "az": 22}
- picture after: /home/claude/visit/shots/knoll/007.png

**Action 3**: `tap 193 497` hit [control: Español]
- before it, said happened: yes, lots of languages
- sees: A list of languages, English is black, Español is there
- would touch: Español
- expects: everything turns into Spanish
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}
- picture after: /home/claude/visit/shots/knoll/008.png

**DONE** after 3 actions. 
- said happened: yes, all the words are Spanish now
- sees: Same museum but Spanish words
- would touch: nothing, done
- expects: next task
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}

## Task 4: find by name
Asked: A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: /home/claude/visit/shots/knoll/009.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 53 790` hit [control: Menu]
- before it, said happened: first look
- sees: Start page in English again
- would touch: Menu, there was Find an object
- expects: menu opens
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/knoll/010.png

**Action 2**: `tap 193 183` hit [control: Find an object]
- before it, said happened: yes, menu
- sees: Menu with a magnifying glass Find an object
- would touch: Find an object
- expects: a search box or a list of things
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/knoll/011.png

**Action 3**: `tap 195 91` hit [control: Type a name]
- before it, said happened: yes, pictures of things and a box to type
- sees: A list with little pictures and a Type a name box
- would touch: the box, so I can type numi
- expects: a keyboard comes up or I can type
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/knoll/012.png

**Action 4**: `type numi` hit [None]
- before it, said happened: yes, the box got an orange line
- sees: The box is picked, ready to type
- would touch: type numi
- expects: the list only shows the numitron
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/knoll/013.png

**Action 5**: `tap 80 202` hit [control: Numitron]
- before it, said happened: yes, only Numitron is left
- sees: Numitron with little glowing number tubes
- would touch: the Numitron picture
- expects: I go to the numitron in the museum
- screen truth after: {"at": "#/object/numitron", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "az": 20}
- picture after: /home/claude/visit/shots/knoll/014.png

**DONE** after 5 actions. 
- said happened: yes, its the numitron, big, with glowing numbers
- sees: Numitron, glass bulbs with numbers
- would touch: nothing, I see it
- expects: next task
- screen truth at the end: {"at": "#/object/numitron", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "az": 20}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/knoll/015.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `tap 53 790` hit [control: Menu]
- before it, said happened: first look
- sees: Start page again
- would touch: Menu, then the walking man Walk through the halls
- expects: menu opens
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/knoll/016.png

**Action 2**: `tap 193 267` hit [control: Walk through the halls]
- before it, said happened: yes, menu opened
- sees: Menu with a walking man
- would touch: Walk through the halls
- expects: a room I can walk in like a game
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/knoll/017.png

**Action 3**: `drag 330 250 60 250` hit [the picture itself]
- before it, said happened: yes, I am in a room like a game
- sees: Room 1 with the flip clock and windows. Says touch an object to walk to it
- would touch: swipe the room to look around, like in a game
- expects: the camera turns and I see other things in the room
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/knoll/018.png

**Action 4**: `tap 330 380` hit [the picture itself]
- before it, said happened: yes, the room turned and I see another thing
- sees: A tall frame thing on the next block
- would touch: tap that frame thing to walk to it
- expects: I walk over to it
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/knoll/019.png

**Action 5**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I walked to the water one
- sees: Water curtain with blue drops
- would touch: Next object, to go past one more
- expects: I walk to the next thing
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "mechanical-television", "az": 0}
- picture after: /home/claude/visit/shots/knoll/020.png

**DONE** after 5 actions. 
- said happened: yes, I passed the flip clock and the water one and now I am at a TV with a round wheel
- sees: Mechanical television and faces on the wall
- would touch: nothing, I walked past two things
- expects: next task
- screen truth at the end: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "mechanical-television", "az": 0}

## Task 6: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/knoll/021.png
Screen truth: {"at": "#/object/head-mounted", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "az": 28}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look
- sees: A head with VR goggles, number 7
- would touch: Next object, the black button with the arrow
- expects: the next thing after the goggles
- screen truth after: {"at": "#/object/cave", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "CAVEconceived 1991, shown 1992", "az": 30}
- picture after: /home/claude/visit/shots/knoll/022.png

**DONE** after 1 actions. 
- said happened: yes, now it is a CAVE, a little screen room, it came next
- sees: A box made of screens with a little guy inside
- would touch: nothing, I am on the next one
- expects: next task
- screen truth at the end: {"at": "#/object/cave", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "CAVEconceived 1991, shown 1992", "az": 30}

## Task 7: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/knoll/023.png
Screen truth: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: A neon sign with red numbers and blue line
- would touch: Look closer, the magnifying glass
- expects: it zooms in big on the sign
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}
- picture after: /home/claude/visit/shots/knoll/024.png

**DONE** after 1 actions. 
- said happened: yes, super close, I see the glowing tube up close
- sees: A red glass tube very big, like my nose is on it
- would touch: nothing, this is close enough
- expects: next task
- screen truth at the end: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "view": "tube", "az": 19}

## Task 8: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/knoll/025.png
Screen truth: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

**Action 1**: `drag 350 320 40 320` hit [the picture itself]
- before it, said happened: first look
- sees: Glowing tube numbers on a wood stick
- would touch: swipe across the tubes to spin it round
- expects: it turns around and I see the back
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -139}
- picture after: /home/claude/visit/shots/knoll/026.png

**DONE** after 1 actions. 
- said happened: yes, it spun round and now I see the back, the tubes have black stuff behind
- sees: The back of the nixie tubes, no numbers showing
- would touch: nothing, I saw the back
- expects: next task
- screen truth at the end: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": -139}

## Task 9: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/knoll/027.png
Screen truth: {"at": "#/walk/flip-disc", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}

**Action 1**: `tap 53 790` hit [control: Leave the walk]
- before it, said happened: first look
- sees: Walking in the room, a dot sign that says 14:06
- would touch: the X Leave the walk button
- expects: I get out of the walking and go back to the normal page
- screen truth after: {"at": "#/object/flip-disc", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 20}
- picture after: /home/claude/visit/shots/knoll/028.png

**DONE** after 1 actions. 
- said happened: yes, I am out of the walking. No more room walk, just the normal page with the dot sign
- sees: Normal page with the flip disc
- would touch: nothing, I am out
- expects: next task
- screen truth at the end: {"at": "#/object/flip-disc", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 20}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/knoll/029.png
Screen truth: {"at": "#/object/mechanical-television", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Mechanical television1926", "az": 30}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A wheel TV thing in daytime
- would touch: Make it dark, the moon
- expects: the room goes dark like night and the TV glows
- screen truth after: {"at": "#/object/mechanical-television", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Mechanical television1926", "az": 30}
- picture after: /home/claude/visit/shots/knoll/030.png

**DONE** after 1 actions. 
- said happened: yes, it is night now, moon in the window and city lights and the TV glows
- sees: The TV in the dark
- would touch: nothing, I found out
- expects: the end maybe
- screen truth at the end: {"at": "#/object/mechanical-television", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Mechanical television1926", "az": 30}
