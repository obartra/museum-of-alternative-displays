# Visitor cypress (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/cypress/001.png
Screen truth: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

**Action 1**: `tap 200 300` hit [control: EXHIBIT OF THE WEEK No. 4.03 1659 MAGIC LANTERN In 1659 Huyg]
- before it, said happened: first look
- sees: A museum website called Museum of Alternative Displays. Seven numbered colored halls at the top, a big picture of a magic lantern in a dark room with a Start in hall 1 button and a Walk the museum button. A clock says 20:28. Says to turn pieces around and switch daylight off. Lots of big words, I like the picture.
- would touch: The big picture of the magic lantern, to see if it moves or turns around. Then the hall 1 button.
- expects: Tapping the picture of the lantern opens it or turns it around so I can see inside. Some kind of thing I can play with.
- screen truth after: {"at": "/r8/main/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nNo. 4.03 · 1659", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/002.png

**DONE** after 1 actions. 
- said happened: yes, my tap opened the Magic Lantern. It is now a big 3D model of the lantern on a grey stand, with buttons on top: Whole piece, Sit with the audience, Go close to the slide. I now know what this place is.
- sees: A museum with seven halls of old and odd screens. Each piece is a 3D thing I can turn around and zoom into. I can also go to a hall or the Index.
- would touch: Nothing more is needed for this question. I would drag the lantern to turn it, but the task just asks what the place is.
- expects: Nothing new for this task.
- screen truth at the end: {"at": "/r8/main/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nNo. 4.03 · 1659", "place": "a page of words or a list"}

## Task 2: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/cypress/003.png
Screen truth: {"at": "/r8/main/piece/kinetic-mirror/", "day": "on", "lang": "en", "title": "KINETIC MIRROR\nNo. 1.05 · 1999", "place": "a page of words or a list"}

**Action 1**: `tap 335 31` hit [control: Daylight]
- before it, said happened: first look
- sees: A new piece, Kinetic Mirror, shown as a dark octagon with a face in a grid on a grey box. A sun icon at the top right with a switch next to it. The sun icon looks like it turns the daylight off.
- would touch: The sun switch at the top right, to turn the daylight off and see how it looks at night.
- expects: The room goes dark and the piece still shows its picture, or the screen changes to night.
- screen truth after: {"at": "/r8/main/piece/kinetic-mirror/", "day": "off", "lang": "en", "title": "KINETIC MIRROR\nNo. 1.05 · 1999", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/004.png

**DONE** after 1 actions. 
- said happened: yes, mostly. The sun switch turned the room dark blue, like night outside. The mirror is dimmer and the words say: It is night and this piece makes no light of its own. So now I know how it looks at night.
- sees: The room is dark now, with a moon icon in the switch. The mirror is dark with a faint picture of a face inside. A small sentence explains that it is night.
- would touch: I would turn the switch back to daylight to compare, but the task asks only how it looks at night, so I am done with this.
- expects: Nothing more for this task.
- screen truth at the end: {"at": "/r8/main/piece/kinetic-mirror/", "day": "off", "lang": "en", "title": "KINETIC MIRROR\nNo. 1.05 · 1999", "place": "a page of words or a list"}

## Task 3: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/cypress/005.png
Screen truth: {"at": "/r8/main/#walk-stereoscope", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

**Action 1**: `tap 341 385` hit [control: Next piece]
- before it, said happened: first look
- sees: A walk-through view of the museum. I see a stereoscope, a box with two round lenses, red and blue, and a bar at the top that says Stereoscope and 3D glasses. Left and right arrows at the sides, a strip of colored boxes at the bottom with a little hand on one. I cannot tell which piece came after the mirror.
- would touch: The right arrow on the side, to step on to the next piece in the row.
- expects: The view moves on to the next piece, which should be the one after the mirror in the row.
- screen truth after: {"at": "/r8/main/#walk-stereo-glasses", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/006.png

**DONE** after 1 actions. 
- said happened: yes. The right arrow moved me on to the next piece, Glasses that pick an eye, in the same purple strip. The name is at the bottom now.
- sees: A big screen on a wooden table showing a drawing of a wire cube, with a pair of 3D glasses and red and blue lenses in front. Behind it a purple sign that says DEPTH, and a label for Glasses that pick an eye.
- would touch: Nothing more. This is the piece that comes after the stereoscope, so the task is finished.
- expects: Nothing more for this task.
- screen truth at the end: {"at": "/r8/main/#walk-stereo-glasses", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

## Task 4: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/cypress/007.png
Screen truth: {"at": "/r8/main/piece/braille-display/", "day": "on", "lang": "en", "title": "REFRESHABLE BRAILLE DISPLAY\nNo. 1.07 · 1974", "place": "a page of words or a list"}

**Action 1**: `tap 30 30` hit [control: MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: first look
- sees: A braille display, a grey box with raised dots on it, and a card that says Refreshable braille display. Top left there is the small colored museum logo with letters M U A D, and the word Museum next to it. The top bar has halls 1 to 7 and Index.
- would touch: The small museum logo at the top left. The front page was the first thing I saw, so I think the logo leads back there.
- expects: The first page with the big picture of the magic lantern and the Welcome text comes back.
- screen truth after: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/008.png

**DONE** after 1 actions. 
- said happened: yes. The logo took me back to the front page, the same one as my very first picture, with the Magic Lantern and Welcome to the museum.
- sees: The front page again. Big lantern picture, the Welcome title, and two buttons: Start in hall 1 and Walk the museum.
- would touch: Nothing more. I am back on the front page, so this task is finished.
- expects: Nothing more for this task.
- screen truth at the end: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

## Task 5: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/cypress/009.png
Screen truth: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

**Action 1**: `tap 100 602` hit [control: Start in hall 1]
- before it, said happened: first look
- sees: The front page. The big button says Start in hall 1 with an arrow, next to a button that says Walk the museum with a little walking man. Under that text about seven halls.
- would touch: The Start in hall 1 button. It says start, and I want to walk through the rooms, so I will go into hall 1 first.
- expects: The screen opens hall 1 and shows the first piece, which I can then go past to the next one.
- screen truth after: {"at": "/r8/main/hall/1/", "day": "on", "lang": "en", "title": "1\nMECHANICS\n9 pieces", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/010.png

**Action 2**: `tap 98 357` hit [control: Walk this hall]
- before it, said happened: yes, partly. I am in hall 1 now, Mechanics, with 9 pieces. I see the Split-flap board and Flip-disc display as cards. I have not gone past anything yet, I only see a list.
- sees: Hall 1 is a list of pieces with pictures: Split-flap board, Flip-disc display, and more below. A black button says Walk this hall, with a little walking man. At the bottom: Back to the entrance and Glass and glow.
- would touch: The Walk this hall button, because it sounds like strolling through the rooms like a real visit.
- expects: The view changes into a walk through the hall, where I can move past the pieces.
- screen truth after: {"at": "/r8/main/#walk-split-flap", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/011.png

**Action 3**: `tap 341 385` hit [control: Next piece]
- before it, said happened: yes. I am walking now, in front of the Split-flap board. It shows 203106 on flaps. Good, I can move around.
- sees: The Split-flap board, a flip display with black and white flaps showing numbers. Below is a strip of colored boxes and the name tag Split-flap board, Gino Valle, 1956. Left and right arrows on the sides.
- would touch: The right arrow on the side, to go past this board to the next one.
- expects: The view moves on to the next piece in hall 1, the Flip-disc display.
- screen truth after: {"at": "/r8/main/#walk-flip-disc", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/012.png

**DONE** after 3 actions. 
- said happened: yes. The arrow took me past the Split-flap board to the Flip-disc display, which shows 2031 in yellow dots. So I went past two things now: the board and the flip display.
- sees: Inside hall 1 walking. The yellow flip display is in front of me with a sign that says 1 MECH, and a card with the name Flip-disc display, Kenyon Taylor.
- would touch: Nothing more. I have walked past two pieces like a real visit, so this task is finished.
- expects: Nothing more for this task.
- screen truth at the end: {"at": "/r8/main/#walk-flip-disc", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

## Task 6: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/cypress/013.png
Screen truth: {"at": "/r8/main/piece/cathode-ray-tube/", "day": "on", "lang": "en", "title": "CATHODE RAY TUBE\nNo. 2.01 · 1897", "place": "a page of words or a list"}

**Action 1**: `drag 150 330 300 330` hit [the picture itself]
- before it, said happened: first look
- sees: A round glass tube on a stand with a clock showing 20:31:54 on the face. It is shown from the front. A line at the top says drag to turn. There are buttons: Whole piece, Sit in front, Go close to the face, Look into the neck.
- would touch: I would drag the tube sideways to turn it round, to see the back.
- expects: The tube turns around on the stand and I see the back of it.
- screen truth after: {"at": "/r8/main/piece/cathode-ray-tube/", "day": "on", "lang": "en", "title": "CATHODE RAY TUBE\nNo. 2.01 · 1897", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/014.png

**DONE** after 1 actions. 
- said happened: yes. My drag turned the tube round. Now I see its back: a skinny glass neck with a metal part and wires coming out, and the wide cone on the other side.
- sees: The tube from behind, at an angle. The thin glass neck sticks out on the left with a grey metal piece and red and green wires. The big dark cone sits on the right.
- would touch: Nothing more. I can see the back of it, so this task is finished.
- expects: Nothing more for this task.
- screen truth at the end: {"at": "/r8/main/piece/cathode-ray-tube/", "day": "on", "lang": "en", "title": "CATHODE RAY TUBE\nNo. 2.01 · 1897", "place": "a page of words or a list"}

## Task 7: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/cypress/015.png
Screen truth: {"at": "/r8/main/#walk-camera-obscura", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

**Action 1**: `tap 88 198` hit [control: Look closer]
- before it, said happened: first look
- sees: A wooden box on a floor, showing a picture of a town on a screen at the front. A card says Camera obscura, about 300 BCE. At the top left a button says Look closer with a magnifying glass. Nothing says how to go inside the box.
- would touch: The Look closer button with the magnifying glass, because it says closer and I want to see it with my nose against it.
- expects: The view zooms right in on the box or the picture, so I can see the small parts well.
- screen truth after: {"at": "/r8/main/#walk-camera-obscura", "day": "on", "lang": "en", "title": "Walk the museum", "oldClose": true, "oldWalk": "in the walk", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/016.png

**Action 2**: `tap 191 580` hit [control: Step inside]
- before it, said happened: yes. Look closer moved me up to the camera obscura. I can see the box from above, the screen on one side, and a button that says Step inside.
- sees: The camera obscura seen from close, a wooden box on a grey stand. The inside is black. Buttons below: Whole piece, Step inside, Go close to the h.
- would touch: The Step inside button, because I want to see what is inside the box.
- expects: The view goes inside the box and I can see what is in it.
- screen truth after: {"at": "/r8/main/#walk-camera-obscura", "day": "on", "lang": "en", "title": "Walk the museum", "oldClose": true, "oldPressed": ["Step inside"], "oldWalk": "in the walk", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/017.png

**DONE** after 2 actions. 
- said happened: yes. Step inside took me in the box. It says the chamber is closed and dark, and the view on the paper is upside down: sky below, town above. So I can see what is in it.
- sees: Inside the box: a picture of a town, turned upside down, with sky at the bottom and the town at the top. The text under it explains the chamber is dark.
- would touch: Nothing more. I got inside and saw what is in it, so this task is finished.
- expects: Nothing more for this task.
- screen truth at the end: {"at": "/r8/main/#walk-camera-obscura", "day": "on", "lang": "en", "title": "Walk the museum", "oldClose": true, "oldPressed": ["Step inside"], "oldWalk": "in the walk", "place": "a page of words or a list"}

## Task 8: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has a neon sign. You want to see it. Get to it.
First picture: /home/claude/visit/shots/cypress/018.png
Screen truth: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

**Action 1**: `tap 81 84` hit [control: 2]
- before it, said happened: first look
- sees: The front page again. Top bar with seven colored halls numbered 1 to 7, and Index. I have no idea where a neon sign is, but the halls are numbered and the colors may help.
- would touch: Hall 2, the red numbered tab at the top. The Cathode Ray Tube was in red hall 2, and I think the neon sign is with the glowing things.
- expects: Hall 2 opens with a list of its pieces, and I hope the neon sign is in it.
- screen truth after: {"at": "/r8/main/hall/2/", "day": "on", "lang": "en", "title": "2\nGLASS AND GLOW\n12 pieces", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/019.png

**Action 2**: `tap 287 500` hit [control: No. 2.02 NEON SIGN Georges Claude, 1910 Specialist use]
- before it, said happened: yes. Hall 2 is Glass and glow, and there is the Neon Sign card, No. 2.02, with a red and blue sign that shows 12:38.
- sees: Hall 2 with a list of pieces. The second card is a Neon sign by Georges Claude, 1910, a glowing blue and red sign showing a clock. The card is in the right column.
- would touch: The Neon Sign card, to open it and see the sign up close.
- expects: The Neon Sign piece opens and I can see it properly.
- screen truth after: {"at": "/r8/main/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\nNo. 2.02 · 1910", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/020.png

**DONE** after 2 actions. 
- said happened: yes. The card opened the Neon Sign, No. 2.02 from 1910. I can see it now: a glowing red clock showing 20:33 with a blue frame around it. That is the neon sign my friend meant.
- sees: The neon sign, a red glowing clock with a blue neon border, on a grey box in hall 2. Small text at the bottom says a glass tube bent into letters holds a little gas.
- would touch: Nothing more. I have got to the neon sign and can see it, so this task is finished.
- expects: Nothing more for this task.
- screen truth at the end: {"at": "/r8/main/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\nNo. 2.02 · 1910", "place": "a page of words or a list"}

## Task 9: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/cypress/021.png
Screen truth: {"at": "/r8/main/#walk-eidophor", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

**Action 1**: `tap 30 30` hit [control: MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: first look
- sees: A walk-through view of hall 4 with a big machine called Eidophor, a grey box with a screen. I am still inside the halls. The top bar has halls and Index. At the top left is the museum logo.
- would touch: The museum logo at the top left, because it took me out to the front page before. I want to leave the halls.
- expects: The front page comes back and I am out of the halls.
- screen truth after: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/022.png

**DONE** after 1 actions. 
- said happened: yes. The logo took me out of the halls to the front page, with the Welcome text and the lantern picture.
- sees: The front page: Welcome to the museum, the lantern picture, and the buttons Start in hall 1 and Walk the museum.
- would touch: Nothing more. I have left the halls, so this task is finished.
- expects: Nothing more for this task.
- screen truth at the end: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

## Task 10: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/cypress/023.png
Screen truth: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

**Action 1**: `tap 283 31` hit [control: Language: English EN]
- before it, said happened: first look
- sees: The front page in English. At the top right is a globe with EN and a small arrow, which looks like a language menu. Nothing on the screen is Spanish yet.
- would touch: The EN language button at the top right, with the globe, to change the language to Spanish.
- expects: A small menu opens with languages, and I can pick Spanish.
- screen truth after: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/024.png

**Action 2**: `tap 62 290` hit [control: Español Spanish]
- before it, said happened: yes. A Language menu opened with a list, and Español (Spanish) is there in the left column.
- sees: A list of languages in a box: Català, Deutsch, English, Español, Esperanto, Français, Italiano, Nederlands, and more on the right. Español is the second item in the left column, under English.
- would touch: Español, Spanish, to change the whole site to Spanish for my cousin.
- expects: The whole page changes to Spanish.
- screen truth after: {"at": "/r8/main/es/", "day": "on", "lang": "es", "title": "BIENVENIDOS AL MUSEO DE PANTALLAS ALTERNATIVAS", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/cypress/025.png

**DONE** after 2 actions. 
- said happened: yes. The whole front page changed to Spanish: the museum name, the title, the buttons and the text. The top menu now says ES.
- sees: The front page in Spanish: Museo de pantallas alternativas, Bienvenidos, the buttons Empieza por la sala 1 and Recorrer el museo, and the words Sala and Piezas at the bottom. The Lámpara mágica card is also Spanish.
- would touch: Nothing more. The site is now in Spanish, so this task is finished.
- expects: Nothing more for this task.
- screen truth at the end: {"at": "/r8/main/es/", "day": "on", "lang": "es", "title": "BIENVENIDOS AL MUSEO DE PANTALLAS ALTERNATIVAS", "place": "a page of words or a list"}
