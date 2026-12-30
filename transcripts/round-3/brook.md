# Visitor brook (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: brook/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum web page called Museum of Alternative Displays, a 3D view of a long hall with exhibits of old flipping and lit displays. A Come in button, and a bottom bar with Find an object, Choose a hall, Language and About this museum. It says it is a museum of many ways to show a picture.
- would touch: Nothing yet. I would look for the Come in button or the bottom bar, since the page says what it is for.
- expects: The page will tell me what this museum is and what I can do, and I can get in or pick a hall.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: brook/002.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A museum exhibit about a Head-Mounted Display from 1968 in Hall 7. A headset on a dummy head, a small lens screen, text on the right, and four buttons at the bottom: Way out, Look closer, Make it dark, and Next object. A Step up to it label at the top.
- would touch: The Way out button at the bottom left, since I want to get back to the front page where I started.
- expects: Pressing Way out should take me out of this exhibit back toward the front page.
- screen truth after: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/003.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: no. Tab did not go to Way out. The outline is on the Step up to it button at the top of the picture, not on Way out.
- sees: The same headset exhibit. The orange outline is around Step up to it at the top. Way out is still unmarked at the bottom left.
- would touch: Tab again, to move the outline on from Step up to it toward the bottom buttons, where Way out is.
- expects: The outline moves to the next button, probably Way out, or onto the bottom bar.
- screen truth after: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/004.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is now on Way out at the bottom left.
- sees: The headset exhibit again. The orange outline is on Way out, the first button in the bottom bar. Step up to it is no longer outlined.
- would touch: Enter, to press Way out, which should take me out of this exhibit toward the front page.
- expects: The page leaves the headset exhibit and goes back toward the front page or hall view.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: brook/005.png

**DONE** after 3 actions. 
- said happened: yes. Way out took me back to the front page, the museum title and the Come in button are on screen again.
- sees: The front page of the Museum of Alternative Displays, the same as at the start. The orange outline is on the title, and the Come in button and the bottom bar are visible.
- would touch: Nothing more. This is where I started, so the task is finished.
- expects: The task is done and the next one comes.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 3: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: brook/006.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab 3` hit [Choose a hall]
- before it, said happened: first look
- sees: The front page of the museum again. The bottom bar has Find an object, Choose a hall, Language and About this museum. Nothing is outlined yet. The Come in button is in the middle of the picture.
- would touch: The Language button in the bottom bar, since the task is to change the whole thing into Spanish. I have to Tab over to it first.
- expects: Tab should move the outline along, and Language is the one I want to reach.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: brook/007.png

**Action 2**: `key Tab` hit [Language]
- before it, said happened: partly. I pressed Tab 3 times, and the outline is on Choose a hall, not on Language. I wanted Language.
- sees: The front page. The orange outline is on Choose a hall, the second button in the bottom bar. Language is one button to the right.
- would touch: Tab once more, to move the outline from Choose a hall onto Language.
- expects: The outline moves to Language, the third button.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: brook/008.png

**Action 3**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes. The outline is now on Language.
- sees: The front page. The orange outline is on Language, the third button in the bottom bar, with a globe icon.
- would touch: Enter, to open Language and look for Spanish.
- expects: A list of languages or a language menu opens, where I can choose Spanish.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: brook/009.png

**Action 4**: `key Tab 4` hit [Español]
- before it, said happened: yes. Enter opened the Language list, and the outline is on the heading LANGUAGE.
- sees: A list of languages: Català, Deutsch, English (highlighted dark, probably the current one), Español, and one more cut off at the bottom. A Go back button at the bottom. The outline is on the LANGUAGE heading.
- would touch: Español, which is the Spanish one, so the cousin can read it. I have to Tab down the list to reach it.
- expects: Four Tabs from the heading should reach Español, after Català, Deutsch and English.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: brook/010.png

**Action 5**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes. The outline is now on Español.
- sees: The language list. The orange outline is on Español, the fourth item. English is still shown dark as the current one. Go back is at the bottom.
- would touch: Enter, to choose Español.
- expects: The page changes to Spanish, so my cousin can read it.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: brook/011.png

**DONE** after 5 actions. 
- said happened: yes. Enter on Español changed the whole page to Spanish: the title, the Entrar button and the bottom bar all read in Spanish now.
- sees: The front page of the museum, now fully in Spanish: Museo de Pantallas Alternativas, Entrar, Buscar un objeto, Elegir una sala, Idioma and Sobre el museo. The outline is on the title.
- would touch: Nothing more. The whole thing is in Spanish, so the task is finished.
- expects: The task is done.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 4: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: brook/012.png
Screen truth: {"at": "/#walk-drone-show", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: An exhibit called Drone Light Show, Hall 1, 2012. A picture of drones lit up in the sky writing 23:15 in a ring, with text about it on the right. At the bottom: Way out, Look closer, Make it dark and Next object. A Step up to it label at the top.
- would touch: Way out at the bottom left, since I want to go back to the very first page. From the last task I learned that Way out leads back to the front page.
- expects: Way out takes me out of this exhibit toward the front page. I have to Tab to it first.
- screen truth after: {"at": "/#walk-drone-show", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/013.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: no. Tab went to Step up to it at the top, not to Way out.
- sees: The drone exhibit. The orange outline is on Step up to it at the top. Way out is not outlined.
- would touch: Tab once more, to move the outline down to Way out.
- expects: The outline moves to Way out at the bottom left.
- screen truth after: {"at": "/#walk-drone-show", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/014.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is now on Way out.
- sees: The drone exhibit. The orange outline is on Way out at the bottom left. The drone picture has changed into a ball shape.
- would touch: Enter, to press Way out and go back toward the first page.
- expects: The page leaves this exhibit and goes back to the front page.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: brook/015.png

**DONE** after 3 actions. 
- said happened: yes. Way out took me back to the very first page, the front of the museum with Come in.
- sees: The front page of the museum, in English again: Museum of Alternative Displays, Come in, and the bottom bar with Find an object, Choose a hall, Language and About this museum. The outline is on the title.
- would touch: Nothing more. I am on the very first page, so the task is finished.
- expects: The task is done.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 5: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: brook/016.png
Screen truth: {"at": "/#walk-neon-sign", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key ArrowRight` hit [nothing]
- before it, said happened: first look
- sees: A neon sign exhibit, Hall 2, Glass and glow, showing a 7-segment clock 23:45 in red neon tubes on a black board with a blue frame. Text about it on the right. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. A Step up to it label at the top.
- would touch: I would try the arrow keys, since I cannot use a mouse, to turn the sign around and see its back.
- expects: The view turns sideways or rotates, so I can see the back of the sign.
- screen truth after: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: brook/017.png

**Action 2**: `key ArrowRight 2` hit [nothing]
- before it, said happened: yes, partly. The arrow key turned the view, and now I see the side of the sign at an angle, not the back yet.
- sees: The neon sign seen from the side, with its stand and a black base, the hall behind it, and a green box machine. The label says Touch it to turn it at the bottom. The buttons are Step back, Look closer, Make it dark and Next object.
- would touch: Keep turning with the arrow key, to get further round to the back of the sign.
- expects: Another ArrowRight turns the sign further, and I should see its back.
- screen truth after: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: brook/018.png

**DONE** after 2 actions. 
- said happened: yes. Two arrow key presses turned the sign all the way round. The page now says You are looking at the back.
- sees: The back of the neon sign: a dark black board on two grey poles, a grey box with cables on the base, and the hall behind. The text says You are looking at the back.
- would touch: Nothing more. I can see the back, which is what I wanted, so the task is finished.
- expects: The task is done.
- screen truth at the end: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 6: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: brook/019.png
Screen truth: {"at": "/#walk-stereoscope", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 4` hit [Make it dark]
- before it, said happened: first look
- sees: A stereoscope and 3D glasses exhibit, Hall 7, 1838, by Charles Wheatstone. A wooden viewer on a post with a card, and red and cyan 3D glasses below it, a window and mountains behind. At the bottom: Way out, Look closer, Make it dark, Next object. A Step up to it label at the top.
- would touch: Make it dark, the button in the bottom bar, since I want to see how it looks at night with no daylight. I have to Tab to it, past Step up to it, Way out and Look closer.
- expects: After four Tabs the outline should land on Make it dark.
- screen truth after: {"at": "/#walk-stereoscope", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/020.png

**Action 2**: `key Enter` hit [Make it light]
- before it, said happened: yes. The outline is on Make it dark.
- sees: The stereoscope exhibit in daylight. The orange outline is on Make it dark, the third button in the bottom bar with a moon icon.
- would touch: Enter, to press Make it dark and see how the exhibit looks at night.
- expects: The room goes dark, like night with no daylight.
- screen truth after: {"at": "/#walk-stereoscope", "day": false, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/021.png

**DONE** after 2 actions. 
- said happened: yes. The room went dark, like night, and the button now says Make it light.
- sees: The stereoscope exhibit at night: the room is dark blue, the city lights and mountains show through the windows, and the viewer and cards are dimly lit. The button under the outline now reads Make it light.
- would touch: Nothing more. I can see how it looks at night, so the task is finished.
- expects: The task is done.
- screen truth at the end: {"at": "/#walk-stereoscope", "day": false, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 7: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: brook/022.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The front page of the museum: a long hall with exhibits on both sides and a big Come in button in the middle at the bottom. Title on the right. Bottom bar: Find an object, Choose a hall, Language, About this museum.
- would touch: Come in, since that is how a real visit starts, then I can walk past exhibits.
- expects: Come in takes me into the hall, where I can move along past the exhibits.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: brook/023.png

**Action 2**: `key Enter` hit [1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956]
- before it, said happened: yes. The outline is now on the Come in button.
- sees: The front page. The orange outline is on Come in at the bottom middle of the hall picture.
- would touch: Enter, to press Come in and walk into the museum.
- expects: I go into the hall, and the view moves forward past the exhibits.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/024.png

**Action 3**: `key Tab` hit [Step up to it]
- before it, said happened: yes. Come in took me into Hall 1, to the Split-flap board, 1956.
- sees: A split-flap board showing 23:18:08 in a black case with white flaps, on a stand, with mountains and city behind a window. The outline is on the title panel on the right. Bottom bar: Way out, Look closer, Make it dark, Next object. Step up to it at the top.
- would touch: Next object, which takes me on to the next thing in the museum, so I can go past several things.
- expects: Next object moves me on to the next exhibit in the hall.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/025.png

**Action 4**: `key Tab 4` hit [Next object]
- before it, said happened: no. Tab went to Step up to it at the top, not to Next object.
- sees: The split-flap board, now showing 23:18:20. The outline is on Step up to it at the top. Next object is the dark button at the bottom right.
- would touch: Next object at the bottom right, which is four Tabs on from Step up to it.
- expects: Four more Tabs should put the outline on Next object.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/026.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is on Next object at the bottom right.
- sees: The split-flap board, now showing 23:18:30. The orange outline is on Next object, the dark button at the bottom right.
- would touch: Enter, to press Next object and go on to the next thing in the hall.
- expects: The view moves on to the next exhibit, so I have now passed one thing.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/027.png

**Action 6**: `key Enter` hit [Next object]
- before it, said happened: yes. Next object moved me past the split-flap board, and now I am at the Flip-disc display. The outline is still on Next object.
- sees: The Flip-disc display in Hall 1, showing 23:18 in yellow dots on a dark board, with a portrait label and a 1 Mechanics sign behind. The outline is still on Next object at the bottom right.
- would touch: Enter again, on Next object, to move past the flip-disc display too.
- expects: The view moves on to another exhibit, so I will have passed two things.
- screen truth after: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/028.png

**DONE** after 6 actions. 
- said happened: yes. Next object took me past the flip-disc display, and now I am at the Water curtain display in Hall 1. I have gone past the split-flap board and the flip-disc display, so two things.
- sees: The Water curtain display: a metal frame with a row of water drips, a basin under it, and mountains behind a window. The outline is still on Next object at the bottom right.
- would touch: Nothing more. I have walked through the rooms and passed at least two things, so the task is finished.
- expects: The task is done.
- screen truth at the end: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: brook/029.png
Screen truth: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 5` hit [Next object]
- before it, said happened: first look
- sees: The Plasma display panel in Hall 2, 1964: an old orange-on-black screen on a classroom terminal, showing 23:19:07 and a small graph. Text on the right. Bottom bar: Way out, Look closer, Make it dark, Next object. Step up to it at the top.
- would touch: Next object at the bottom right, since I have seen enough of this one and want the one that comes after it.
- expects: Next object takes me to the next exhibit in the museum order.
- screen truth after: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/030.png

**Action 2**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is on Next object.
- sees: The Plasma display panel, now showing 23:19:19. The orange outline is on Next object at the bottom right.
- would touch: Enter, to press Next object and go to the one that comes after this one.
- expects: The view moves to the next exhibit in the museum.
- screen truth after: {"at": "/#walk-field-emission", "day": true, "lang": "en", "title": "2 FIELD EMISSION DISPLAY Hall 2, Glass and glow · 1991", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/031.png

**DONE** after 2 actions. 
- said happened: yes. Next object took me to the Field emission display, the one that comes after the Plasma display panel.
- sees: The Field emission display in Hall 2, 1991: a flat glass panel opened up, with layers of tips, gates and spacers, and portraits on the wall behind. The outline is still on Next object.
- would touch: Nothing more. I went to the one after the one I had seen enough of, so the task is finished.
- expects: The task is done.
- screen truth at the end: {"at": "/#walk-field-emission", "day": true, "lang": "en", "title": "2 FIELD EMISSION DISPLAY Hall 2, Glass and glow · 1991", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: find by name
Asked: A friend told you this museum has a stage trick called Pepper's ghost. You want to see it. Get to it.
First picture: brook/032.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab 2` hit [Find an object]
- before it, said happened: first look
- sees: The front page of the museum. Bottom bar: Find an object, Choose a hall, Language, About this museum. Come in in the middle of the hall picture. Nothing is outlined yet.
- would touch: Find an object, since I want to find Pepper's ghost by name and the search should get me straight to it.
- expects: Find an object opens a search box where I can type Pepper's ghost.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: brook/033.png

**Action 2**: `key Enter` hit [INPUT]
- before it, said happened: yes. The outline is on Find an object.
- sees: The front page. The orange outline is on Find an object, the first button in the bottom bar with a magnifying glass.
- would touch: Enter, to open Find an object and search for Pepper's ghost.
- expects: A search box opens where I can type words to find an exhibit.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: brook/034.png

**Action 3**: `type Pepper's ghost` hit [INPUT]
- before it, said happened: yes. The Find an object page opened with a Type a name box, and the outline is in it.
- sees: The Find an object page. A Type a name box with the outline in it, and under it a list of objects with pictures: Split-flap board, Flip-disc display, and more below.
- would touch: The Type a name box, so I can type Pepper's ghost into it.
- expects: After typing, the list narrows to objects matching Pepper's ghost.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: brook/035.png

**Action 4**: `key Tab` hit [Pepper's ghost]
- before it, said happened: yes. Typing Pepper's ghost gave one result, Pepper's ghost, with a picture of the stage.
- sees: The Find an object page. The search box has Pepper's ghost in it, with a small blue x to its right. Under it, one result: a picture of the stage trick, a box with a red curtain and a white ghost figure, and the name Pepper's ghost. The outline is still in the search box.
- would touch: The Pepper's ghost result, so I can open it. I need to Tab down from the search box to reach it.
- expects: One Tab moves the outline down to the result, or onto the x first.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: brook/036.png

**Action 5**: `key Enter` hit [6 PEPPER'S GHOST Hall 6, Mid-air · 1862]
- before it, said happened: yes. The outline is on the Pepper's ghost result.
- sees: The Find an object page with one result, Pepper's ghost, outlined. The search box above it says Pepper's ghost.
- would touch: Enter, to open the Pepper's ghost result and go to the exhibit.
- expects: The page goes to the Pepper's ghost exhibit.
- screen truth after: {"at": "/piece/peppers-ghost/", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: brook/037.png

**DONE** after 5 actions. 
- said happened: yes. Enter opened the Pepper's ghost exhibit in Hall 6, 1862. I can see the stage with the pale figure.
- sees: The Pepper's ghost exhibit: a stage with red curtains and white pillars, a pale ghost figure standing on the stage, a chair beside it, and the text on the right. The label Pepper's ghost is at the bottom. Buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have got to Pepper's ghost, which is what the friend said to see, so the task is finished.
- expects: The task is done.
- screen truth at the end: {"at": "/piece/peppers-ghost/", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 10: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: brook/038.png
Screen truth: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 3` hit [Look closer]
- before it, said happened: first look
- sees: The Magic lantern exhibit, Hall 4, by Christiaan Huygens, 1659. A lamp and a lens in a black box on a table, with a picture on glass on a frame in front. At the bottom: Way out, Look closer, Make it dark, Next object. Step up to it at the top.
- would touch: Look closer, the button in the bottom bar, so I can get my nose right up to the small part and see what is inside.
- expects: Look closer brings the view in close, so I can see the small parts well.
- screen truth after: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: brook/039.png

**Action 2**: `key Enter` hit [Look closer]
- before it, said happened: yes. The outline is on Look closer.
- sees: The Magic lantern exhibit. The orange outline is on Look closer, the second button in the bottom bar, with a magnifying glass.
- would touch: Enter, to press Look closer and get nearer to the small parts.
- expects: The view moves in close, so I can see the inside of the lantern.
- screen truth after: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "2", "view": "slide", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The slide is painted small and upside down. The lens turns it the right way up and makes it large on the sheet.", "scrolled": 0}
- picture after: brook/040.png

**DONE** after 2 actions. 
- said happened: yes. Look closer put my nose right up to the lantern. The text says the slide is painted small and upside down and the lens turns it the right way up.
- sees: A close-up of the Magic lantern: the yellow and black metal body, a round lens part, and a brown slide holder in the foreground. The button under the outline now reads Look closer and says Touch it for another look.
- would touch: Nothing more. I can see one small part very close and read what is in it, so the task is finished.
- expects: The task is done.
- screen truth at the end: {"at": "/piece/magic-lantern/", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "2", "view": "slide", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "The slide is painted small and upside down. The lens turns it the right way up and makes it large on the sheet.", "scrolled": 0}
