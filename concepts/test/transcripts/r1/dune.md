# Visitor dune (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/dune/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum, like in a game. A long hall with weird machines on white boxes and colored lines on the floor. You can walk in and look at stuff that shows pictures.
- would touch: I'd press Come in first, because it's big and it's on the picture. Or drag the picture to look around.
- expects: Nothing now, I'm just saying what it is. Come in would take me walking in.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

## Task 2: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/dune/002.png
Screen truth: {"at": "#/hall/eidophor", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Eidophor1939", "hallPiece": "eidophor", "az": 0}

**Action 1**: `tap 53 790` hit [control: Way out]
- before it, said happened: first look
- sees: A machine in a glass tower with a clock. I'm not at the front, I'm looking at one thing.
- would touch: Way out, because it has an arrow and means leave.
- expects: I go out of this thing, maybe to the hall or the start.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "eidophor", "az": 0}
- picture after: /home/claude/visit/shots/dune/003.png

**DONE** after 1 actions. 
- said happened: yes. It's the first page again with the long hall and Come in.
- sees: The start of the museum.
- would touch: Nothing, I'm there.
- expects: Task finished.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "eidophor", "az": 0}

## Task 3: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/dune/004.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 242 790` hit [control: Language]
- before it, said happened: first look
- sees: The start of the museum, in English.
- would touch: Language, with the globe.
- expects: A list of languages comes up and I can pick Spanish.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/dune/005.png

**Action 2**: `tap 195 497` hit [control: Español]
- before it, said happened: yes. A list of languages came up.
- sees: Big buttons with language names. English is black.
- would touch: Español, that's Spanish.
- expects: The whole page turns into Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/dune/006.png

**DONE** after 2 actions. 
- said happened: yes, the words are Spanish now. But the orange sign in the picture still says GLASS AND GLOW in English.
- sees: Same hall, buttons say Entrar and Idioma.
- would touch: Nothing, it's in Spanish.
- expects: My cousin can use it.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}

## Task 4: find by name
Asked: A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: /home/claude/visit/shots/dune/007.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 53 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum start, English again.
- would touch: Find an object, the magnifying glass.
- expects: A search box or a list where I can get the numitron.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/dune/008.png

**Action 2**: `tap 195 91` hit [control: Type a name]
- before it, said happened: yes. A list with pictures and a box to type.
- sees: A list of machines and a box that says Type a name.
- would touch: The box, so I can type it instead of scrolling.
- expects: A keyboard comes and the cursor is in the box.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/dune/009.png

**Action 3**: `type numi` hit [None]
- before it, said happened: partly. The box got an orange line but I don't see a keyboard.
- sees: The box is picked.
- would touch: Type the name.
- expects: The list gets short and shows the numitron.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/dune/010.png

**Action 4**: `tap 80 202` hit [control: Numitron]
- before it, said happened: yes. Only Numitron is left.
- sees: A picture of glowing number tubes.
- would touch: The Numitron picture.
- expects: It takes me to the numitron in the museum.
- screen truth after: {"at": "#/hall/numitron/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "hallPiece": "numitron", "upTo": "numitron", "az": 20}
- picture after: /home/claude/visit/shots/dune/011.png

**DONE** after 4 actions. 
- said happened: yes. I'm at the Numitron, glowing numbers. It worked.
- sees: Four glass bulbs showing the time.
- would touch: Nothing, I see it. (Later I want to touch it to turn it.)
- expects: Task finished.
- screen truth at the end: {"at": "#/hall/numitron/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "hallPiece": "numitron", "upTo": "numitron", "az": 20}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/dune/012.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 194 633` hit [control: Come in]
- before it, said happened: first look
- sees: The front of the museum with a long hall.
- would touch: Come in.
- expects: I walk into the first room.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/dune/013.png

**Action 2**: `drag 330 330 60 330` hit [the picture itself]
- before it, said happened: yes. I'm inside, at the first thing, a flip clock board.
- sees: A board with numbers like at a station, on a box by the windows.
- would touch: I'll swipe the picture sideways like in a game, to walk to the next one.
- expects: The view moves along to the next machine.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/dune/014.png

**Action 3**: `tap 336 790` hit [control: Next object]
- before it, said happened: partly. I didn't walk, I just turned my head. But I can see other things over there.
- sees: The room, the flip board on the left and another thing on a box on the right.
- would touch: Next object, because swiping only looks around.
- expects: I move to the next thing.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/dune/015.png

**Action 4**: `tap 336 790` hit [control: Next object]
- before it, said happened: yes. It went to the next thing, the Flip-disc display.
- sees: Yellow dots making the time.
- would touch: Next object again to pass another one.
- expects: I go to a third thing.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/dune/016.png

**DONE** after 4 actions. 
- said happened: yes. Now it's the water one. I went past two things, the flip board and the flip-disc.
- sees: A water curtain thing in front of windows.
- would touch: Nothing, I did the stroll.
- expects: Task finished.
- screen truth at the end: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}

## Task 6: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/dune/017.png
Screen truth: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Head-mounted display1968", "hallPiece": "head-mounted", "az": 0}

**Action 1**: `tap 336 790` hit [control: Next object]
- before it, said happened: first look
- sees: A VR headset on a head, number 7.
- would touch: Next object, the black button with the arrow.
- expects: It goes to the next machine after the headset.
- screen truth after: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "CAVEconceived 1991, shown 1992", "hallPiece": "cave", "az": 0}
- picture after: /home/claude/visit/shots/dune/018.png

**DONE** after 1 actions. 
- said happened: yes. It went to the next one, the CAVE.
- sees: A little room with screens and a person inside.
- would touch: Nothing, I'm on the next one.
- expects: Task finished.
- screen truth at the end: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "CAVEconceived 1991, shown 1992", "hallPiece": "cave", "az": 0}

## Task 7: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/dune/019.png
Screen truth: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "az": 0}

**Action 1**: `tap 147 790` hit [control: Step up to it]
- before it, said happened: first look
- sees: A neon sign showing the time.
- would touch: Step up to it, the magnifying glass with the plus.
- expects: I get closer to the sign so it looks bigger.
- screen truth after: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "az": 10}
- picture after: /home/claude/visit/shots/dune/020.png

**Action 2**: `tap 147 790` hit [control: Look closer]
- before it, said happened: no. I thought it would get bigger but it looks smaller, I see the whole box. Now there's a Look closer button.
- sees: The neon sign from a bit further, with Touch it to turn it.
- would touch: Look closer, that's what I want.
- expects: It zooms right in on a part of the sign.
- screen truth after: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "view": "tube", "az": 19}
- picture after: /home/claude/visit/shots/dune/021.png

**DONE** after 2 actions. 
- said happened: yes. Super close on the glowing tubes, like my nose is on it.
- sees: One orange tube on and one grey tube off, very big.
- would touch: Nothing, I can see it really well. Two buttons both say Step back, that's funny.
- expects: Task finished.
- screen truth at the end: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "view": "tube", "az": 19}

## Task 8: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/dune/022.png
Screen truth: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "az": 0}

**Action 1**: `drag 330 370 50 370` hit [the picture itself]
- before it, said happened: first look
- sees: Glowing number tubes on a wood block.
- would touch: I'll swipe on the tubes to spin it around and see the back.
- expects: The thing turns round so I see behind it.
- screen truth after: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "az": 0}
- picture after: /home/claude/visit/shots/dune/023.png

**Action 2**: `tap 194 583` hit [control: Step up to it]
- before it, said happened: no. It didn't spin, I just looked to the side at the room.
- sees: Half the nixie tubes and a green machine next door.
- would touch: Step up to it. Last time after that it said Touch it to turn it.
- expects: I get close and then I can spin it.
- screen truth after: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "upTo": "nixie-tube", "az": 20}
- picture after: /home/claude/visit/shots/dune/024.png

**Action 3**: `drag 340 330 40 330` hit [the picture itself]
- before it, said happened: yes. I'm close and it says Touch it to turn it.
- sees: The nixie tubes on their wood, a bit sideways now.
- would touch: Swipe across the tubes to turn them round to the back.
- expects: It spins so I see the back of it.
- screen truth after: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "upTo": "nixie-tube", "az": -145}
- picture after: /home/claude/visit/shots/dune/025.png

**DONE** after 3 actions. 
- said happened: yes. It turned and now I see the back, black plates behind the tubes. Funny that the sign turned to this side too.
- sees: The back of the nixie tubes, no numbers from here.
- would touch: Nothing, I saw the back.
- expects: Task finished.
- screen truth at the end: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "upTo": "nixie-tube", "az": -145}

## Task 9: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/dune/026.png
Screen truth: {"at": "#/hall/flip-disc", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 0}

**Action 1**: `tap 53 790` hit [control: Way out]
- before it, said happened: first look
- sees: The yellow dots clock, inside the museum.
- would touch: Way out, that's how you leave.
- expects: I go out of the building, back to the start page.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/dune/027.png

**DONE** after 1 actions. 
- said happened: partly. I'm on the first page with Come in. The picture still shows the inside of the hall, but I think I'm out.
- sees: The front page of the museum.
- would touch: Nothing, I'm out.
- expects: Task finished.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "flip-disc", "az": 0}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/dune/028.png
Screen truth: {"at": "#/hall/mechanical-television", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Mechanical television1926", "hallPiece": "mechanical-television", "az": 0}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A spinning disc TV thing in daylight.
- would touch: Make it dark, the moon button.
- expects: The room goes dark like night and the machine glows.
- screen truth after: {"at": "#/hall/mechanical-television", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it light", "Next object"], "title": "Mechanical television1926", "hallPiece": "mechanical-television", "az": 0}
- picture after: /home/claude/visit/shots/dune/029.png

**DONE** after 1 actions. 
- said happened: yes. It went dark like night and the little orange numbers glow.
- sees: The disc TV in the dark, only the numbers light up.
- would touch: Nothing, I saw it at night.
- expects: Task finished.
- screen truth at the end: {"at": "#/hall/mechanical-television", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it light", "Next object"], "title": "Mechanical television1926", "hallPiece": "mechanical-television", "az": 0}
