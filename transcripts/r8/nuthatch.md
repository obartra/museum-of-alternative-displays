# Visitor nuthatch (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/nuthatch/001.png
Screen truth: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum website called Museum of Alternative Displays. Seven numbered halls across the top, an exhibit of the week (Magic Lantern), and a welcome text saying to turn pieces around and switch the daylight off.
- would touch: Nothing needed, I have the gist
- expects: Nothing, I am finished with this one
- screen truth at the end: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

## Task 2: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/nuthatch/002.png
Screen truth: {"at": "/r8/main/#walk-swept-volume", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

**Action 1**: `tap 60 30` hit [control: MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: first look
- sees: A walk-through 3D view of a museum piece called Swept-volume display, with a guided tour bar and a Trail strip at the bottom. No obvious home button in the middle, but the museum name and logo sit at the top left.
- would touch: The museum name and logo at the top left, which should lead back to the front page
- expects: The front page with the welcome text and the Start in hall 1 button comes back
- screen truth after: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/003.png

**DONE** after 1 actions. 
- said happened: yes, the logo took me back to the front page with the welcome text and the Start in hall 1 button
- sees: The front page again: exhibit of the week, the welcome text and the two buttons Start in hall 1 and Walk the museum.
- would touch: Nothing more, I am back where I started
- expects: Nothing, the task is finished
- screen truth at the end: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

## Task 3: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/nuthatch/004.png
Screen truth: {"at": "/r8/main/#walk-cathode-ray-tube", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

**Action 1**: `phoneback` hit [None]
- before it, said happened: first look
- sees: I am inside the museum walk view. A cathode ray tube with a clock face on it, a Cathode ray tube label, and a trail strip at the bottom. The walk is the only thing on screen, and there is no obvious exit button.
- would touch: The phone's back button, to get out of the walk and leave the halls
- expects: The page goes back to where I was before, the front page
- screen truth after: {"at": "blank", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/005.png

**Action 2**: `phoneback` hit [None]
- before it, said happened: no, the screen went completely blank white, with no museum and no buttons
- sees: An empty white screen. Nothing on it at all.
- would touch: The phone's back button again, since I cannot see anything to press
- expects: Something comes back, maybe the front page
- screen truth after: {"at": "/r8/main/#walk-cathode-ray-tube", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/006.png

**Action 3**: `tap 60 30` hit [control: MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: no, the back button only brought back the walk view with the cathode ray tube. I am annoyed, this is the second press that did not get me out
- sees: The walk view again, the cathode ray tube clock now says 20:30:00. The logo is at the top left, and I remember that it took me to the front page before.
- would touch: The museum logo at the top left, one last try
- expects: The front page with the welcome text comes back
- screen truth after: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/007.png

**DONE** after 3 actions. 
- said happened: yes, the logo took me out of the halls to the front page with the welcome text
- sees: The front page again: exhibit of the week, the welcome text, and the buttons Start in hall 1 and Walk the museum.
- would touch: Nothing more, I have left the halls
- expects: Nothing, the task is finished
- screen truth at the end: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

## Task 4: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/nuthatch/008.png
Screen truth: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

**Action 1**: `tap 100 602` hit [control: Start in hall 1]
- before it, said happened: first look
- sees: The front page of the museum. Two big buttons: Start in hall 1, and Walk the museum. The Start in hall 1 one looks like what I want.
- would touch: Start in hall 1, the dark button on the left
- expects: The first hall opens with pieces to look at
- screen truth after: {"at": "/r8/main/hall/1/", "day": "on", "lang": "en", "title": "1\nMECHANICS\n9 pieces", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/009.png

**Action 2**: `scroll down` hit [None]
- before it, said happened: yes, I am in hall 1, Mechanics, with 9 pieces. I can see the split-flap board and the flip-disc display
- sees: Hall 1, Mechanics, nine pieces. Two cards are visible: Split-flap board and Flip-disc display, and two more below the fold. A button says Walk this hall.
- would touch: Scroll down the list of pieces, to get past more of them
- expects: More pieces come into view further down the page
- screen truth after: {"at": "/r8/main/hall/1/", "day": "on", "lang": "en", "title": "1\nMECHANICS\n9 pieces", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/010.png

**DONE** after 2 actions. 
- said happened: yes, the scroll took me past several pieces: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, Kinetic mirror and Shape display
- sees: Hall 1 keeps going, a grid of piece cards with numbers, names, dates and small coloured tags saying Specialist use, No longer made or Laboratory only.
- would touch: Nothing more, I have walked past more than two things, so I am done
- expects: Nothing, the task is finished
- screen truth at the end: {"at": "/r8/main/hall/1/", "day": "on", "lang": "en", "title": "1\nMECHANICS\n9 pieces", "place": "a page of words or a list"}

## Task 5: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has a neon sign. You want to see it. Get to it.
First picture: /home/claude/visit/shots/nuthatch/011.png
Screen truth: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

**Action 1**: `tap 350 84` hit [control: Index]
- before it, said happened: first look
- sees: The museum front page. I do not see a neon sign on it. There are seven coloured hall tabs and a black Index button at the top right.
- would touch: The Index button, it probably lists everything, so the neon sign should be there
- expects: A list of all the pieces, where I can find the neon sign
- screen truth after: {"at": "/r8/main/index/", "day": "on", "lang": "en", "title": "INDEX", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/012.png

**Action 2**: `tap 195 237` hit [control: Look through the index]
- before it, said happened: yes, the Index opened: a full list of 70 pieces with a search box called Look through the index
- sees: The Index page, the whole collection in one list, with a search field at the top, a Show filter, and a sort menu by hall.
- would touch: The search box, to type neon and find the sign
- expects: The list narrows down to the neon sign
- screen truth after: {"at": "/r8/main/index/", "day": "on", "lang": "en", "title": "INDEX", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/013.png

**Action 3**: `type neon` hit [None]
- before it, said happened: partly, the search box is now active with an orange outline, but nothing is typed yet
- sees: The Index page with the search box highlighted and the cursor in it, ready for typing.
- would touch: Type neon into the search box
- expects: The list narrows to the neon sign
- screen truth after: {"at": "/r8/main/index/", "day": "on", "lang": "en", "title": "INDEX", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/014.png

**Action 4**: `tap 200 420` hit [control: Hall 2, 2.02 Neon sign A glass tube bent into letters holds ]
- before it, said happened: yes, the search found one piece: Neon sign, number 2.02, in hall 2
- sees: The index filtered to one result, Neon sign No. 2.02, 1910, Specialist use. It is the only match.
- would touch: The Neon sign entry, to open it and see the sign
- expects: The neon sign's own page opens, with a picture of it
- screen truth after: {"at": "/r8/main/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\nNo. 2.02 · 1910", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/015.png

**DONE** after 4 actions. 
- said happened: yes, the Neon sign page opened and the sign is on the screen: red digits showing 20:31 inside a blue neon frame
- sees: The neon sign piece, a clock-like display of red neon digits in a blue tube frame, on a concrete plinth marked 2. Buttons say Whole piece, Stand across the street and Go close to a tube.
- would touch: Nothing more, I have got to the neon sign and can see it
- expects: Nothing, the task is finished
- screen truth at the end: {"at": "/r8/main/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\nNo. 2.02 · 1910", "place": "a page of words or a list"}

## Task 6: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/nuthatch/016.png
Screen truth: {"at": "/r8/main/piece/plasma-panel/", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\nNo. 2.09 · 1964", "place": "a page of words or a list"}

**Action 1**: `tap 340 816` hit [control: Field emission display]
- before it, said happened: first look
- sees: The Plasma display panel page, number 2.09 from 1964, a computer screen showing 20:31:34 in orange. At the bottom right is a link to the next piece, Field emission display, with an arrow.
- would touch: The arrow at the bottom right that says Field emission display, because that is the one after this
- expects: The Field emission display piece opens
- screen truth after: {"at": "/r8/main/piece/field-emission/", "day": "on", "lang": "en", "title": "FIELD EMISSION DISPLAY\nNo. 2.10 · 1991", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/017.png

**DONE** after 1 actions. 
- said happened: yes, the Field emission display page opened, number 2.10 from 1991
- sees: The Field emission display piece, a glass panel with a glowing grid of tiny lights on a concrete plinth. Buttons say Whole piece, Front, Go down to the tips and Look down at the dots.
- would touch: Nothing more, I have gone to the piece that comes after the one before
- expects: Nothing, the task is finished
- screen truth at the end: {"at": "/r8/main/piece/field-emission/", "day": "on", "lang": "en", "title": "FIELD EMISSION DISPLAY\nNo. 2.10 · 1991", "place": "a page of words or a list"}

## Task 7: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/nuthatch/018.png
Screen truth: {"at": "/r8/main/#walk-news-zipper", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

**Action 1**: `tap 45 836` hit [control: Daylight]
- before it, said happened: first look
- sees: The walk view of the museum with a Moving-letter news sign showing 32 in the middle of a building. At the bottom left is a small sun icon, which probably is the daylight switch.
- would touch: The sun icon at the bottom left, to switch the daylight off and see the piece at night
- expects: The scene gets dark and I can see how the piece looks at night
- screen truth after: {"at": "/r8/main/#walk-news-zipper", "day": "off", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/019.png

**DONE** after 1 actions. 
- said happened: yes, the scene went dark, it is night mode now, and the news sign still glows with 20:32 on it
- sees: The same building in darkness, a dark blue night scene. The moving-letter news sign is lit up and still shows the time.
- would touch: Nothing more, I have seen how the piece looks at night
- expects: Nothing, the task is finished
- screen truth at the end: {"at": "/r8/main/#walk-news-zipper", "day": "off", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

## Task 8: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/nuthatch/020.png
Screen truth: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}

**Action 1**: `tap 280 32` hit [control: Language: English EN]
- before it, said happened: first look
- sees: The front page in English. At the top right, next to the daylight switch, is a language selector that says EN with a globe icon.
- would touch: The EN language selector with the globe, to change the language to Spanish
- expects: A list of languages opens, and I can choose Spanish
- screen truth after: {"at": "/r8/main/", "day": "on", "lang": "en", "title": "WELCOME TO THE MUSEUM OF ALTERNATIVE DISPLAYS", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/021.png

**Action 2**: `tap 100 290` hit [control: Español Spanish]
- before it, said happened: yes, a Language list opened, and Español (Spanish) is in it
- sees: A language menu with many choices: Català, Deutsch, English (selected), Español Spanish, Esperanto, Français and more.
- would touch: Español, Spanish, the second item in the left column
- expects: The whole site switches to Spanish
- screen truth after: {"at": "/r8/main/es/", "day": "on", "lang": "es", "title": "BIENVENIDOS AL MUSEO DE PANTALLAS ALTERNATIVAS", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/022.png

**DONE** after 2 actions. 
- said happened: yes, the whole site is now in Spanish, the header, the buttons and the welcome text all changed
- sees: The front page in Spanish: Museo de Pantallas Alternativas, Bienvenidos, the buttons Empieza por la sala 1 and Recorrer el museo, and the ES code at the top.
- would touch: Nothing more, the whole thing is in Spanish
- expects: Nothing, the task is finished
- screen truth at the end: {"at": "/r8/main/es/", "day": "on", "lang": "es", "title": "BIENVENIDOS AL MUSEO DE PANTALLAS ALTERNATIVAS", "place": "a page of words or a list"}

## Task 9: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/nuthatch/023.png
Screen truth: {"at": "/r8/main/#walk-drone-show", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

**Action 1**: `drag 60 330 320 330` hit [the picture itself]
- before it, said happened: first look
- sees: The walk view of a Drone light show, a dark sky with a 2033 sign made of drones. The hint says drag to look around.
- would touch: The picture itself, dragging it sideways to turn the view around and see the back
- expects: The view turns around and I see the back of the drone show
- screen truth after: {"at": "/r8/main/#walk-drone-show", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/024.png

**Action 2**: `drag 300 330 80 330` hit [the picture itself]
- before it, said happened: partly, the view changed, but I am now standing in a different place in the room. I see a white wall with small portraits, and the drone show is off to the right edge. I still cannot see its back
- sees: A plain white room with a wall and three small pictures, and the edge of the dark drone show at the right side. The Drone light show is off to the side now.
- would touch: Drag the view again to turn it toward the drone show and look at its back
- expects: The view turns and the back of the drone show comes into the middle
- screen truth after: {"at": "/r8/main/#walk-drone-show", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/025.png

**DONE** after 2 actions. 
- said happened: yes, now I see the back of the drone show: a dark panel with the blue lights of the drones showing through it, and the Drone light show label in front
- sees: The back of the drone show piece, a dark curved screen with the lit drone formation shown from behind, and the Drone light show plate at the bottom.
- would touch: Nothing more, I have seen what it looks like from behind
- expects: Nothing, the task is finished
- screen truth at the end: {"at": "/r8/main/#walk-drone-show", "day": "on", "lang": "en", "title": "Walk the museum", "oldWalk": "in the walk", "place": "a page of words or a list"}

## Task 10: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/nuthatch/026.png
Screen truth: {"at": "/r8/main/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\nNo. 1.02 · 1960", "place": "a page of words or a list"}

**Action 1**: `tap 195 688` hit [control: Go close to the discs]
- before it, said happened: first look
- sees: The Flip-disc display, showing 2153 in yellow dots on a board. Below it are buttons: Whole piece, Wait after dark, Wait at the stop, and Go close to the discs.
- would touch: Go close to the discs, the wide button, because I want to see the small parts up close
- expects: The camera moves in close and I can see the individual discs
- screen truth after: {"at": "/r8/main/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\nNo. 1.02 · 1960", "oldPressed": ["Go close to the discs"], "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/nuthatch/027.png

**DONE** after 1 actions. 
- said happened: yes, the close-up view opened and I can see the discs up close: yellow discs on little axles
- sees: A close view of the flip discs, yellow on one side and black on the other, with a line of text saying each disc sits on an axle and a pulse kicks it over.
- would touch: Nothing more, I have got my nose against the discs and seen what is in it
- expects: Nothing, the task is finished
- screen truth at the end: {"at": "/r8/main/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\nNo. 1.02 · 1960", "oldPressed": ["Go close to the discs"], "place": "a page of words or a list"}
