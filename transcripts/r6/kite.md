# Visitor kite (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/kite/001.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays, about many ways to show a picture, from flipping boards to holograms. I see a hall with glass cases and a big Come in button.
- would touch: Come in, that is the big button, it looks like the way in. I can see what I can do: come in and look.
- expects: The museum opens inside, and I can walk around the halls.
- screen truth at the end: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/kite/002.png
Screen truth: {"at": "/r6/new/#walk-head-mounted", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968 67 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 242 775` hit [control: Make it dark]
- before it, said happened: first look, nothing yet
- sees: A head-mounted display object in a museum, with a short text about a small screen and a lens for each eye. At the bottom are four buttons: Way out, Look closer, Make it dark with a moon icon, and Next object.
- would touch: Make it dark, the moon button. Night is what the task asks for, and the word dark is clear.
- expects: The room gets darker, like at night.
- screen truth after: {"at": "/r6/new/#walk-head-mounted", "day": "off", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968 67 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/kite/003.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark, the object is now in night light and the button now says Make it light
- sees: The same room, now dark blue. The object is dimmer but still visible, and the button I pressed now reads Make it light.
- would touch: Nothing more is needed. I found how it looks at night, so I am finished.
- expects: The task is done.
- screen truth at the end: {"at": "/r6/new/#walk-head-mounted", "day": "off", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968 67 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 3: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/kite/004.png
Screen truth: {"at": "/r6/new/#walk-plasma-panel", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964 18 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A plasma display panel in the museum, an old computer screen with orange glowing dots. The bottom buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Way out, the first button on the left. The word way out means leaving, which is what I want.
- expects: I leave the halls and go back out of the museum.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/kite/005.png

**DONE** after 1 actions. 
- said happened: yes, the way out took me back to the front of the museum with the Come in button
- sees: The museum entrance again, the same as at the start, with the Come in button.
- would touch: Nothing, I have left the halls, so I am done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 4: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/kite/006.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 242 790` hit [control: Language]
- before it, said happened: first look
- sees: The museum entrance. At the bottom there are four buttons: Find an object, Choose a hall, Language with a globe icon, and About this museum.
- would touch: Language, the globe. I want the cousin to read it in Spanish, and the globe is the one for languages.
- expects: A list of languages opens and I can pick Spanish.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/kite/007.png

**Action 2**: `tap 200 498` hit [control: Español]
- before it, said happened: yes, a list of languages opened
- sees: A language list: Català, Deutsch, English (selected), Español, Esperanto, and more below. At the bottom is a Close button.
- would touch: Español, the third item from the bottom of the visible list. The cousin reads Spanish, so I pick it.
- expects: The whole site changes to Spanish.
- screen truth after: {"at": "/r6/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/kite/008.png

**DONE** after 2 actions. 
- said happened: yes, the whole site is now in Spanish, title, text and buttons
- sees: The museum page entirely in Spanish: Museo de pantallas alternativas, with buttons Buscar un objeto, Elegir una sala, Idioma and Sobre este museo.
- would touch: Nothing more. The cousin can read it now, so I am done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r6/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 5: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/kite/009.png
Screen truth: {"at": "/r6/new/piece/cathode-ray-tube/", "day": "on", "lang": "en", "title": "CATHODE RAY TUBE\n1897 10 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: A cathode ray tube, a round old screen showing a clock, on a concrete base. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. Above the screen: Touch it to see the back.
- would touch: Look closer, the magnifier button. I want to see it up close, nose against it.
- expects: The camera moves in close to the object.
- screen truth after: {"at": "/r6/new/piece/cathode-ray-tube/", "day": "on", "lang": "en", "title": "CATHODE RAY TUBE\n1897 10 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Close to, the picture comes apart into horizontal lines with dark gaps between t", "keys": "Step back | Another look | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/kite/010.png

**DONE** after 1 actions. 
- said happened: yes, the camera moved in and I can see the screen up close with its lines
- sees: A close view of the cathode ray tube screen, the numbers split into horizontal lines with dark gaps. The buttons are Step back, Another look, Make it dark and Next object.
- would touch: Nothing more is needed, I have seen one part really well.
- expects: The task is complete.
- screen truth at the end: {"at": "/r6/new/piece/cathode-ray-tube/", "day": "on", "lang": "en", "title": "CATHODE RAY TUBE\n1897 10 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Close to, the picture comes apart into horizontal lines with dark gaps between t", "keys": "Step back | Another look | Make it dark | Next object"}

## Task 6: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/kite/011.png
Screen truth: {"at": "/r6/new/#walk-news-zipper", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928 20 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 195 330` hit [the picture itself]
- before it, said happened: first look
- sees: A moving-letter news sign on a little base, with a band of lights that shows headlines. The buttons are Way out, Look closer, Make it dark and Next object. A Step up to it button is at the top.
- would touch: The object itself, I will tap the sign to turn it round and see the back, as it says on other objects.
- expects: The sign turns round and shows its back.
- screen truth after: {"at": "/r6/new/#walk-news-zipper", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928 20 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/kite/012.png

**Action 2**: `tap 195 588` hit [control: Touch it to see the back]
- before it, said happened: partly: the view moved round to a side view of the sign, but I still cannot see the back. The Touch it to see the back button is now showing
- sees: The news sign seen from an angle, on its concrete base, with a Touch it to see the back button in the middle.
- would touch: The Touch it to see the back button, since the words say it does exactly what I want.
- expects: The view turns to the back of the sign.
- screen truth after: {"at": "/r6/new/#walk-news-zipper", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928 20 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/kite/013.png

**DONE** after 2 actions. 
- said happened: yes, the sign turned and I can see its back, a plain cream panel with a small orange label and a metal arm
- sees: The back of the news sign: a plain cream board, a small orange label, a little arm, with other exhibits behind it. The button now says Touch it to see the front.
- would touch: Nothing more is needed, I have seen what it looks like from behind.
- expects: The task is complete.
- screen truth at the end: {"at": "/r6/new/#walk-news-zipper", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928 20 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 7: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: /home/claude/visit/shots/kite/014.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum entrance. The bottom buttons are Find an object with a magnifier, Choose a hall, Language and About this museum.
- would touch: Find an object, the magnifier. My friend said numitron, so I want to search for it by name.
- expects: A search opens where I can type a name and find the object.
- screen truth after: {"at": "/r6/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/kite/015.png

**Action 2**: `tap 195 92` hit [control: Type a name]
- before it, said happened: yes, Find an object opened with a box that says Type a name
- sees: A Find an object list with a Type a name box at the top, then exhibits like Magic lantern and Split-flap board.
- would touch: The Type a name box, so I can type numitron into it.
- expects: The keyboard comes up and I can type the name.
- screen truth after: {"at": "/r6/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/kite/016.png

**Action 3**: `type numitron` hit [None]
- before it, said happened: yes, the Type a name box is now selected with an orange border
- sees: The Find an object list, with the name box at the top selected and ready for typing.
- would touch: The name box is selected, so I type numitron.
- expects: The list shrinks to the numitron, if the museum has it.
- screen truth after: {"at": "/r6/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/kite/017.png

**Action 4**: `tap 270 200` hit [control: Numitron]
- before it, said happened: yes, the list narrowed to one result, Numitron
- sees: A search result showing one item, Numitron, with a picture of small glowing number tubes.
- would touch: The Numitron entry, the only one there, to go to it.
- expects: The museum takes me to the Numitron.
- screen truth after: {"at": "/r6/new/piece/numitron/", "day": "on", "lang": "en", "title": "NUMITRON\n1970 17 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/kite/018.png

**DONE** after 4 actions. 
- said happened: yes, the Numitron is here, four glowing number tubes on a base
- sees: The Numitron exhibit: four glass tubes showing 1, 8, 4, 4, on a grey base, with a red label that says Numitron 1970.
- would touch: Nothing more is needed, I found the numitron, which is what my friend said I would see.
- expects: The task is complete.
- screen truth at the end: {"at": "/r6/new/piece/numitron/", "day": "on", "lang": "en", "title": "NUMITRON\n1970 17 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 8: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/kite/019.png
Screen truth: {"at": "/r6/new/piece/drone-show/", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look
- sees: A drone light show, a panel with a glowing oval of lights showing 1 8 4 4 in the sky. The bottom buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Next object, the arrow on the right. It says go to the one after, and this button is the one that does that.
- expects: The next object in the row opens.
- screen truth after: {"at": "/r6/new/piece/ferrofluid-display/", "day": "on", "lang": "en", "title": "FERROFLUID DISPLAY\n1976 9 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/kite/020.png

**DONE** after 1 actions. 
- said happened: yes, the next object opened: Ferrofluid display, number 9 of 70, right after the drone light show
- sees: The ferrofluid display, a panel of black droplets showing 4 1 6, with the same buttons along the bottom.
- would touch: Nothing more. I have gone to the one that comes after, so I am done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r6/new/piece/ferrofluid-display/", "day": "on", "lang": "en", "title": "FERROFLUID DISPLAY\n1976 9 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 9: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/kite/021.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 195 700` hit [control: Come in]
- before it, said happened: first look
- sees: The museum entrance with a Come in button at the bottom centre.
- would touch: Come in, the big button in the middle. It says come in, and that is how I get into the rooms.
- expects: I go inside the museum and can walk through the rooms.
- screen truth after: {"at": "/r6/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/kite/022.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I am in the rooms, at the split-flap board, object 1 of 70
- sees: The split-flap board, number 1 of 70, a row of flip characters 1845 25 4 on a grey base. The buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Next object, to go past this one and on to the next thing in the rooms.
- expects: The next object opens, so I have now passed a second thing.
- screen truth after: {"at": "/r6/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/kite/023.png

**DONE** after 2 actions. 
- said happened: yes, I went past a second thing, now at the flip-disc display, 2 of 70
- sees: The flip-disc display, number 2 of 70, a yellow glowing 18:45 on a dark board.
- would touch: Nothing more. I came in and walked past two things, so I am done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r6/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 10: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/kite/024.png
Screen truth: {"at": "/r6/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A vector display, a green clock drawn with lines on an old screen. The buttons are Way out, Look closer, Make it dark and Next object.
- would touch: Way out, the front page is the way out of the halls, so that is how I get back there.
- expects: I am back on the front page, the museum entrance from my first task.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/kite/025.png

**DONE** after 1 actions. 
- said happened: yes, I am back on the front page, the same screen as my first task
- sees: The museum front page, the same as at the start, in English.
- would touch: Nothing more. I am back where I started, so I am done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
