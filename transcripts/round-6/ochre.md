# Visitor ochre (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: ochre/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows ways to show a picture, from flipping boards to holograms. There is a long hall with displays on both sides and a big button that says Come in.
- would touch: The Come in button, to go into the museum
- expects: The screen moves forward into the hall and I see the displays up close
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ochre/002.png

**Action 2**: `tap 195 125` hit [control: Step up to it]
- before it, said happened: yes, it went into the hall. I see a board with numbers in black flaps, and a card that says Split-flap board, Hall 1
- sees: A black board with white number flaps, 024008, on a grey stand. A button at the top says Step up to it, and a row of buttons is at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: The Step up to it button, to get closer to the board
- expects: The view moves up to the board and I can read or touch it better
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: ochre/003.png

**Action 3**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, I am right next to the board now. The numbers are bigger and it says Touch it to turn it
- sees: A close black board with white numbers 02:40:29 on it, on a grey block. A button in the middle says Touch it to turn it. The text under the picture is cut off.
- would touch: The Touch it to turn it button, because it is the one that moves things
- expects: The flaps on the board will flip over and the numbers will change
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: ochre/004.png

**DONE** after 3 actions. 
- said happened: no, it did not flip the numbers. It turned the board round and now I am looking at the back, and the words say You are looking at the back. I think I can see what this place is and what I can do, so I am done
- sees: The back of the black board, on the grey block. Some metal parts and wires are behind it. The words say You are looking at the back.
- would touch: Nothing more, I know enough about this place
- expects: The next task comes
- screen truth at the end: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 2: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: ochre/005.png
Screen truth: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 195 125` hit [control: Step up to it]
- before it, said happened: first look
- sees: A big glass box with a machine inside, with a white box on the left. The card says Eidophor, Hall 4, 1939. Under the card a button says Step up to it.
- would touch: The Step up to it button, to get closer to the machine
- expects: The view goes up to the machine so I can see it close, maybe the back
- screen truth after: {"at": "/piece/eidophor/", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: ochre/006.png

**Action 2**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, I am up close to the machine now, the glass box with the tall stairs and a screen with numbers on the side
- sees: A tall grey machine in a glass case, with stairs inside, a white ball on one side and a sign with numbers. The button says Touch it to turn it. This is the thing I am meant to look behind.
- would touch: The Touch it to turn it button, since last time it turned the thing round
- expects: The machine turns round and I see its back
- screen truth after: {"at": "/piece/eidophor/", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: ochre/007.png

**DONE** after 2 actions. 
- said happened: yes, it turned round. Now the words say You are looking at the back. I can see the back of the machine, a grey box with a vent on top and a white box with pipes next to it
- sees: The back of the Eidophor machine. A grey box with slats on top and a white box with pipes and a dial. The words say You are looking at the back.
- would touch: Nothing more here, I have looked behind it, so I am done
- expects: The next task comes
- screen truth at the end: {"at": "/piece/eidophor/", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 3: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: ochre/008.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 242 790` hit [control: Language]
- before it, said happened: first look
- sees: The museum front page in English, Museum of Alternative Displays, with a Come in button and four buttons at the bottom. One of them is Language, with a globe picture.
- would touch: The Language button with the globe, because the task says to change it to Spanish
- expects: A list of languages opens, and I can pick Spanish
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: ochre/009.png

**Action 2**: `tap 195 476` hit [control: Español]
- before it, said happened: yes, a list of languages opened. English is selected in black. I can see Español in the list
- sees: A list of languages: Català, Deutsch, English (selected, black), Español, Esperanto, Français. A Go back button at the bottom.
- would touch: Español, because my cousin reads only Spanish
- expects: The whole museum changes to Spanish
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: ochre/010.png

**DONE** after 2 actions. 
- said happened: yes, the whole front page is now in Spanish: the title, the words, the buttons, and the hall sign says VIDRIO Y BRILLO. I think that is it, so I am done
- sees: The museum front page in Spanish: MUSEO DE PANTALLAS ALTERNATIVAS, Entrar button, Buscar un objeto, Elegir una sala, Idioma, Sobre el museo.
- would touch: Nothing more, it is all Spanish
- expects: The next task comes
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 4: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: ochre/011.png
Screen truth: {"at": "/#walk-drone-show", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A drone light show, a dark screen with a ring of lights and the numbers 02:41 in the air, on a grey stand. The sign says Drone light show, Hall 1, 2012. At the bottom are buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The Way out button, to leave this and go back toward the first page
- expects: I leave this object and I see the hall or the front page again
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ochre/012.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the front page, the Museum of Alternative Displays with the Come in button. It looks the same as the very first page, so I am done
- sees: The museum front page in English, with the title, the Come in button, and the four buttons at the bottom.
- would touch: Nothing more, I am on the first page
- expects: The next task comes
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 5: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: ochre/013.png
Screen truth: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: first look
- sees: A small old screen with a green clock drawn on it, with knobs on the right side. The card says Vector display, Hall 2, 1951. At the bottom is a button called Make it dark, with a moon picture.
- would touch: The Make it dark button, because the task is about how it looks when it is dark
- expects: The room goes dark and I can see how the screen looks at night
- screen truth after: {"at": "/#walk-vector-display", "day": false, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ochre/014.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark. The screen now glows green, with a green clock and a green line on it, and the button now says Make it light
- sees: The same green screen in a dark room. The clock and the line are bright green and everything else is dim. The button now says Make it light.
- would touch: Nothing more, I can see how it looks in the dark
- expects: The next task comes
- screen truth at the end: {"at": "/#walk-vector-display", "day": false, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 6: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: ochre/015.png
Screen truth: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A computer with a black screen showing 02:42:24 and an orange graph. The card says Plasma display panel, Hall 2, 1964. At the bottom is a button called Way out, with an arrow leaving a door.
- would touch: The Way out button, to leave this and go back toward the front page
- expects: I leave this object and I see a room or the front page
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ochre/016.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me to the front page, the Museum of Alternative Displays with the Come in button. This is the first page I saw, so I am done
- sees: The museum front page in English, with the title, the Come in button, and the four buttons at the bottom.
- would touch: Nothing more, I am back on the first page
- expects: The next task comes
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 7: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: ochre/017.png
Screen truth: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 146 790` hit [control: Look closer]
- before it, said happened: first look
- sees: A small white building with a band of little light bulbs across its front, showing a small bit of text. The card says Moving-letter news sign, Hall 2, 1928. At the bottom there is a button called Look closer, with a magnifying glass.
- would touch: The Look closer button, because I want to see a small part really close
- expects: The view zooms in close so I can see the lights or the inside of it
- screen truth after: {"at": "/piece/news-zipper/", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "2", "view": "brushes", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Metal letters ride under a row of brushes. Where metal touches a brush, one lamp outside lights.", "scrolled": 0}
- picture after: ochre/018.png

**DONE** after 1 actions. 
- said happened: yes, I am very close now. I can see a row of orange brushes and some grey metal pieces under them. The words say Metal letters ride under a row of brushes
- sees: A close view of a row of orange brushes hanging over a strip of grey metal letters. Dark bars are behind. The button says Touch it to turn it. The words under the picture are short.
- would touch: Nothing more, I can see a small part really close, so I am done
- expects: The next task comes
- screen truth at the end: {"at": "/piece/news-zipper/", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "2", "view": "brushes", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "Metal letters ride under a row of brushes. Where metal touches a brush, one lamp outside lights.", "scrolled": 0}

## Task 8: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: ochre/019.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look
- sees: Ten glowing number tubes in a row on a dark base, showing numbers in orange light. The card says Nixie tube, Hall 2, 1955. At the bottom is a button called Next object, with an arrow pointing right.
- would touch: The Next object button, to go to the one that comes after this
- expects: The next object in the museum appears
- screen truth after: {"at": "/#walk-vacuum-fluorescent", "day": true, "lang": "en", "title": "2 VACUUM FLUORESCENT DISPLAY Hall 2, Glass and glow · 1957 to 1959", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ochre/020.png

**DONE** after 1 actions. 
- said happened: yes, Next object took me to a new one, the Vacuum fluorescent display in Hall 2, 1957 to 1959. It shows the numbers 02:43:13 in blue-green. This is the one after the Nixie tube, so I am done
- sees: A flat glass box showing 02:43:13 in blue-green light. The card says Vacuum fluorescent display, Hall 2.
- would touch: Nothing more, I have gone to the one after it
- expects: The next task comes
- screen truth at the end: {"at": "/#walk-vacuum-fluorescent", "day": true, "lang": "en", "title": "2 VACUUM FLUORESCENT DISPLAY Hall 2, Glass and glow · 1957 to 1959", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: find by name
Asked: A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: ochre/021.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum front page in English, with the Come in button. At the bottom there is a button called Find an object, with a magnifying glass.
- would touch: The Find an object button, because I want to find the numitron
- expects: A search box opens where I can type a name or a list of objects comes up
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ochre/022.png

**Action 2**: `tap 195 135` hit [control: ]
- before it, said happened: yes, Find an object opened a page with a box that says Type a name, and a list of objects with pictures
- sees: A search page called Find an object. A box says Type a name. Below it is a list with pictures: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, and more under them.
- would touch: The Type a name box, so I can type numitron
- expects: The keyboard comes up and I can type the name
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ochre/023.png

**Action 3**: `type numitron` hit [None]
- before it, said happened: yes, the box is now selected with a red border, so I can type in it
- sees: The Find an object page with the Type a name box selected and empty. The list of objects is below it.
- would touch: The name box, typing numitron
- expects: The list gets shorter and shows the numitron
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ochre/024.png

**Action 4**: `tap 250 255` hit [control: Numitron]
- before it, said happened: yes, typing numitron left just one thing in the list, called Numitron, with a picture of it
- sees: The search says numitron in the box. One result: a picture of four small yellow digits on a grey base, with the name Numitron next to it.
- would touch: The Numitron row, to open it
- expects: The museum takes me to the numitron so I can see it
- screen truth after: {"at": "/piece/numitron/", "day": true, "lang": "en", "title": "2 NUMITRON Hall 2, Glass and glow · 1970", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: ochre/025.png

**DONE** after 4 actions. 
- said happened: yes, I am at the numitron now. It is in Hall 2, Glass and glow, 1970, and it shows 0243 on four glass tubes
- sees: Four glass bulbs in a row showing the numbers 0, 2, 4, 3 in yellow bars on a black base. The card says Numitron, Hall 2, 1970. It is the numitron I was looking for.
- would touch: Nothing more, I found it, so I am done
- expects: The next task comes
- screen truth at the end: {"at": "/piece/numitron/", "day": true, "lang": "en", "title": "2 NUMITRON Hall 2, Glass and glow · 1970", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 10: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: ochre/026.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look
- sees: The museum front page in English, with a long hall going away from me. Displays stand on both sides and a big button at the bottom says Come in.
- would touch: The Come in button, to go into the rooms of the museum
- expects: I go into the hall and walk past the displays
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ochre/027.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I came into the hall and I am at the Split-flap board, number 1. The board shows 02:44:02
- sees: The Split-flap board in Hall 1, Mechanics, 1956, showing 02:44:02 on black flaps. The buttons at the bottom are Way out, Look closer, Make it dark, Next object.
- would touch: The Next object button, to walk on to the next thing
- expects: The next thing in the museum comes up, and that is the second thing I pass
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ochre/028.png

**DONE** after 2 actions. 
- said happened: yes, Next object took me past the Split-flap board to the Flip-disc display in Hall 1, 1960. That is two things I have walked past, so I am done
- sees: The Flip-disc display in Hall 1, showing 02:44 in yellow dots on a black board.
- would touch: Nothing more, I have passed two things
- expects: The task is complete and the end comes
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
