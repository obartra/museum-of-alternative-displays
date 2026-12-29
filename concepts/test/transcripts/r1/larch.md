# Visitor larch (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/larch/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum, it says so in big letters: Museum of Alternative Displays. Ways of showing a picture, flipping boards to holograms. There is a picture of a long hall with stands and things on them, some clocks I think. I can go in with Come in, look for an object, choose a hall, change the language, or read about the museum.
- would touch: Nothing yet, you only asked me what it is. If I were to, Come in, because it is plain and in the middle.
- expects: Nothing changes, I am just telling you.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

## Task 2: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/larch/002.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 194 594` hit [control: Come in]
- before it, said happened: first look
- sees: The same front page of the museum with the long hall and Come in.
- would touch: Come in, to walk into the museum.
- expects: I will be inside the first hall, seeing things up close, with some way to go forward.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/larch/003.png

**Action 2**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes. I am inside, looking at a split-flap board from 1956.
- sees: A board with flipping numbers on a stand by the windows, some words under it, and four buttons. Next object is the dark one.
- would touch: Next object, to stroll on to the next thing.
- expects: I move along and see a different object with its name at the top.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/larch/004.png

**Action 3**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes. I moved on to a flip-disc display, 1960.
- sees: A board of yellow dots showing the time 13:50, with a little portrait beside it.
- would touch: Next object again, so I have gone past two.
- expects: A third object appears with its name at the top.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/larch/005.png

**DONE** after 3 actions. 
- said happened: yes. I have walked past the split-flap board and the flip-disc display and am now at the water curtain display, so that is two things gone past.
- sees: A frame with drops of water making blue marks, too faint for me to make out.
- would touch: Nothing more, I have done what was asked.
- expects: The next task comes.
- screen truth at the end: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}

## Task 3: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/larch/006.png
Screen truth: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Head-mounted display1968", "hallPiece": "head-mounted", "az": 0}

**Action 1**: `tap 194 465` hit [control: Step up to it]
- before it, said happened: first look
- sees: A head-mounted display from 1968: a sort of goggles on a white head, and a little round lens thing on a stalk beside it.
- would touch: Step up to it, the big white button, to get my nose closer.
- expects: The picture gets closer and bigger, and maybe I can pick a part of it.
- screen truth after: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "hallPiece": "head-mounted", "upTo": "head-mounted", "az": 28}
- picture after: /home/claude/visit/shots/larch/007.png

**Action 2**: `tap 290 724` hit [control: Look closer]
- before it, said happened: partly. It turned a bit and says Touch it to turn it, but it is not really nearer, it looks further off if anything.
- sees: The whole head with goggles on its block, and buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Look closer, because that is just what I want.
- expects: The picture comes right up to some small part of it, big enough to see.
- screen truth after: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "hallPiece": "head-mounted", "upTo": "head-mounted", "view": "kit", "az": 31}
- picture after: /home/claude/visit/shots/larch/008.png

**Action 3**: `tap 194 465` hit [control: Touch it for another look]
- before it, said happened: partly. It went close, but a big white slab of writing sits right over the picture, so I can only see a dark strip with a bit of the lens under it. And now two buttons both say Step back.
- sees: Writing about a lens and a small screen covering the thing I came to see.
- would touch: Touch it for another look, hoping the writing moves off and I see the part.
- expects: The writing goes away or shrinks and I see the lens and screen clearly.
- screen truth after: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "hallPiece": "head-mounted", "upTo": "head-mounted", "view": "worn", "az": 180}
- picture after: /home/claude/visit/shots/larch/009.png

**DONE** after 3 actions. 
- said happened: yes. The writing went and I see what is inside the goggles: coloured shapes and a clock, plain as you like.
- sees: A purple view with a grid floor, knots and balls on sticks and 13:51:48 in the middle. It is what the wearer sees, I suppose.
- would touch: Nothing more. I have seen inside it.
- expects: The next task comes.
- screen truth at the end: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Head-mounted display1968", "hallPiece": "head-mounted", "upTo": "head-mounted", "view": "worn", "az": 180}

## Task 4: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/larch/010.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 98 800` hit [control: Language]
- before it, said happened: first look
- sees: The front page again, with a button that says Language.
- would touch: Language, that is where Spanish will be.
- expects: A list of languages, with Español among them.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/larch/011.png

**Action 2**: `tap 194 468` hit [control: Español]
- before it, said happened: yes. A list of languages in big letters.
- sees: Català, Deutsch, English marked in black, Español and more.
- would touch: Español.
- expects: Everything turns into Spanish, buttons and writing.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/larch/012.png

**DONE** after 2 actions. 
- said happened: yes. It all turned into Spanish: Museo de pantallas alternativas, Entrar, Idioma.
- sees: The front page, everything in Spanish.
- would touch: Nothing, my cousin can have it.
- expects: The next task comes.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}

## Task 5: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/larch/013.png
Screen truth: {"at": "#/hall/peppers-ghost", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "az": 0}

**Action 1**: `tap 98 800` hit [control: Make it dark]
- before it, said happened: first look
- sees: Pepper's Ghost, 1862, a little theatre with red curtains and a pale ghost. Daylight in the windows.
- would touch: Make it dark, that should be night.
- expects: The windows go black and the daylight goes, and the ghost shows up brighter.
- screen truth after: {"at": "#/hall/peppers-ghost", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it light", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "az": 0}
- picture after: /home/claude/visit/shots/larch/014.png

**DONE** after 1 actions. 
- said happened: yes. It is night, the windows show town lights and the ghost glows white.
- sees: The same theatre in the dark. The button now says Make it light.
- would touch: Nothing, I have seen it.
- expects: The next task comes.
- screen truth at the end: {"at": "#/hall/peppers-ghost", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it light", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "az": 0}

## Task 6: find by name
Asked: A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: /home/claude/visit/shots/larch/015.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `tap 98 724` hit [control: Find an object]
- before it, said happened: first look
- sees: The front page in English again, with Find an object.
- would touch: Find an object, so I need not walk about hunting for the numitron.
- expects: A list or a box to type the name in.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/larch/016.png

**Action 2**: `tap 194 152` hit [control: Type a name]
- before it, said happened: yes. A find page with a box to type a name and a list with pictures.
- sees: Type a name, then split-flap, flip-disc, water curtain.
- would touch: The Type a name box.
- expects: A keyboard comes and I can type numitron.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/larch/017.png

**Action 3**: `type numitron` hit [None]
- before it, said happened: yes. The box has a red ring, so I can type.
- sees: Same list, the box lit up.
- would touch: Type numitron.
- expects: The list shrinks to show the numitron.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/larch/018.png

**Action 4**: `tap 194 302` hit [control: Numitron]
- before it, said happened: yes. Only Numitron is left.
- sees: One result with a picture of little glowing numbers.
- would touch: The Numitron result.
- expects: I am taken to the numitron in its room.
- screen truth after: {"at": "#/hall/numitron/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "hallPiece": "numitron", "upTo": "numitron", "az": 20}
- picture after: /home/claude/visit/shots/larch/019.png

**DONE** after 4 actions. 
- said happened: yes. I am at the Numitron, 1970, big and clear.
- sees: Four glass bulbs with glowing figures.
- would touch: Nothing more, I have seen it.
- expects: The next task comes.
- screen truth at the end: {"at": "#/hall/numitron/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Numitron1970", "hallPiece": "numitron", "upTo": "numitron", "az": 20}

## Task 7: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/larch/020.png
Screen truth: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "az": 0}

**Action 1**: `tap 194 424` hit [control: Step up to it]
- before it, said happened: first look
- sees: Magic lantern, a lamp box on a little table throwing a picture on a screen.
- would touch: Step up to it first, then I expect I can turn it around.
- expects: It says Touch it to turn it, like before.
- screen truth after: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "upTo": "magic-lantern", "az": 16}
- picture after: /home/claude/visit/shots/larch/021.png

**Action 2**: `tap 190 260` hit [the picture itself]
- before it, said happened: yes. It is turned a bit and says Touch it to turn it.
- sees: The lantern on its block, slightly from the side.
- would touch: Touch the lantern, as it tells me to, to bring it round.
- expects: It turns further round, maybe a quarter, each time I touch.
- screen truth after: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "upTo": "magic-lantern", "az": 106}
- picture after: /home/claude/visit/shots/larch/022.png

**Action 3**: `tap 190 260` hit [the picture itself]
- before it, said happened: yes. It swung round and now I see it from the side, with the screen edge on.
- sees: The lantern from the side, the hall behind it.
- would touch: Touch it once more to get right round the back.
- expects: It turns another quarter so I see it from behind the screen or behind the lamp.
- screen truth after: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "upTo": "magic-lantern", "az": -164}
- picture after: /home/claude/visit/shots/larch/023.png

**DONE** after 3 actions. 
- said happened: yes. I am round the back now: the back of the white screen, with the lamp beyond it facing me.
- sees: The magic lantern from behind the screen.
- would touch: Nothing more, I have seen behind.
- expects: The next task comes.
- screen truth at the end: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "upTo": "magic-lantern", "az": -164}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/larch/024.png
Screen truth: {"at": "#/hall/mechanical-television", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Mechanical television1926", "hallPiece": "mechanical-television", "az": 0}

**Action 1**: `tap 98 724` hit [control: Way out]
- before it, said happened: first look
- sees: Mechanical television, 1926, a round disc and a little screen. Buttons at the bottom include Way out.
- would touch: Way out, that should take me to the door I came in by.
- expects: I am back at the front page with Come in.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "mechanical-television", "az": 0}
- picture after: /home/claude/visit/shots/larch/025.png

**DONE** after 1 actions. 
- said happened: yes. I am back at the very first page.
- sees: The front page with Come in.
- would touch: Nothing.
- expects: The next task comes.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "mechanical-television", "az": 0}

## Task 9: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/larch/026.png
Screen truth: {"at": "#/hall/vector-display", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Vector display1951", "hallPiece": "vector-display", "az": 0}

**Action 1**: `tap 98 724` hit [control: Way out]
- before it, said happened: first look
- sees: Vector display, 1951, a green clock on a round tube. Way out at the bottom left.
- would touch: Way out, to leave.
- expects: I am outside, back at the front page.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "vector-display", "az": 0}
- picture after: /home/claude/visit/shots/larch/027.png

**DONE** after 1 actions. 
- said happened: yes. I am out, back at the front page with Come in.
- sees: The front page of the museum.
- would touch: Nothing.
- expects: The next task comes.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "vector-display", "az": 0}

## Task 10: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/larch/028.png
Screen truth: {"at": "#/hall/swept-volume", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Swept-volume display1961", "hallPiece": "swept-volume", "az": 0}

**Action 1**: `tap 290 800` hit [control: Next object]
- before it, said happened: first look
- sees: Swept-volume display, 1961, a glass dome with something white inside. Next object is the dark button.
- would touch: Next object, that is the one after it.
- expects: A different object with a new name at the top.
- screen truth after: {"at": "#/hall/swept-volume", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Static-volume display1996", "hallPiece": "static-volume", "az": 0}
- picture after: /home/claude/visit/shots/larch/029.png

**DONE** after 1 actions. 
- said happened: yes. I moved on to the next one, the static-volume display of 1996.
- sees: A box with a glowing looped line inside, and a smaller one beside it.
- would touch: Nothing more, I am at the next one.
- expects: That is the end or another task.
- screen truth at the end: {"at": "#/hall/swept-volume", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Static-volume display1996", "hallPiece": "static-volume", "az": 0}
