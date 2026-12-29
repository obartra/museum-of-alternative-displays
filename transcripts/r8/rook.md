# Visitor rook (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/rook/001.png
Screen truth: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. Pictures of rooms with old screens and boards, and a hall number 2 Glass and Glow sign. I can come in or choose a hall.
- would touch: Nothing needed, I understand it is a museum I can walk into.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/rook/002.png
Screen truth: {"at": "/r8/new/piece/cathode-ray-tube/", "day": "on", "lang": "en", "title": "CATHODE RAY TUBE\n1897 10 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 242 780` hit [control: Make it dark]
- before it, said happened: first look
- sees: A cathode ray tube in a room with big windows, a clock face on the screen, and a card at the bottom with text. Bottom row has Way out, Look closer, Make it dark, Next object.
- would touch: Make it dark, the moon button, since the task asks about night.
- expects: The room goes dark, like at night.
- screen truth after: {"at": "/r8/new/piece/cathode-ray-tube/", "day": "off", "lang": "en", "title": "CATHODE RAY TUBE\n1897 10 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/rook/003.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark, with the city lights outside the window and a night sky. The button now says Make it light.
- sees: The same object at night: dark blue room, city lights in the window, the clock still glowing.
- would touch: Nothing more, I have seen how it looks at night.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/piece/cathode-ray-tube/", "day": "off", "lang": "en", "title": "CATHODE RAY TUBE\n1897 10 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 3: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/rook/004.png
Screen truth: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 242 790` hit [control: Language]
- before it, said happened: first look
- sees: The museum entrance again. Bottom row: Find an object, Choose a hall, Language, About this museum. The Language button is a globe.
- would touch: Language, the globe button, because I need Spanish.
- expects: A list of languages opens, and I can pick Spanish.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/rook/005.png

**Action 2**: `tap 200 497` hit [control: Español]
- before it, said happened: yes, a Language list opened with Català, Deutsch, English, Español, Esperanto, and Français cut off at the bottom.
- sees: A list of languages. English is highlighted in black. Español is the fourth one.
- would touch: Español, the box that says Español.
- expects: The whole site switches to Spanish.
- screen truth after: {"at": "/r8/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/rook/006.png

**DONE** after 2 actions. 
- said happened: yes, the whole page is now in Spanish: the title, the text, and the buttons.
- sees: The museum in Spanish: Museo de pantallas alternativas, Entrar, Buscar un objeto, Elegir una sala, Idioma, Sobre este museo.
- would touch: Nothing more, the cousin can use it in Spanish.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 4: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/rook/007.png
Screen truth: {"at": "/r8/new/piece/news-zipper/", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928 20 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A moving-letter news sign in a room with windows. Bottom row: Way out, Look closer, Make it dark, Next object. Way out has an arrow pointing left and the word Way out.
- would touch: Way out, to leave this room and go back to the front.
- expects: I go back to the museum entrance with Come in.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/rook/008.png

**DONE** after 1 actions. 
- said happened: yes, I am back on the front page, the same picture as the first task. The text is in English again, though I had set Spanish before.
- sees: The museum front page in English: the title, Come in, Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing more, I am back where I started.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 5: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/rook/009.png
Screen truth: {"at": "/r8/new/#walk-nixie-tube", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955 15 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look
- sees: A Nixie tube, a display of glowing numbers in a glass tube, on a concrete base. Bottom row: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the arrow pointing left, to leave.
- expects: I leave the hall and go back out of the halls.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/rook/010.png

**DONE** after 1 actions. 
- said happened: yes, I am out of the halls and back on the front page with Come in.
- sees: The museum front page again, the hall corridor with the sign 2 Glass and Glow in the back.
- would touch: Nothing more, I have left the halls.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 6: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/rook/011.png
Screen truth: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 194 700` hit [control: Come in]
- before it, said happened: first look
- sees: The museum front page with a button Come in at the bottom of the picture.
- would touch: Come in, the button in the middle at the bottom.
- expects: I walk into the rooms and see the objects.
- screen truth after: {"at": "/r8/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/rook/012.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I am inside, at object 1 of 70, the Split-Flap Board. That is one thing gone past.
- sees: A split-flap board with the numbers 204718 on it, in a room with windows. Bottom row: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the arrow pointing right, to go past the next thing.
- expects: I see object 2 of 70.
- screen truth after: {"at": "/r8/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/rook/013.png

**DONE** after 2 actions. 
- said happened: yes, I went past two objects: the Split-Flap Board at 1 of 70 and now the Flip-Disc Display at 2 of 70. That is enough, the task asked for two.
- sees: A flip-disc display showing 20:47 in yellow dots, with the next room sign just behind it.
- would touch: Nothing more, I have strolled past two things.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 7: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/rook/014.png
Screen truth: {"at": "/r8/new/piece/camera-obscura/", "day": "on", "lang": "en", "title": "CAMERA OBSCURA\nabout 300 BCE 29 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 195 587` hit [control: Touch it to see the back]
- before it, said happened: first look
- sees: A camera obscura, a wooden box with a picture of a town on a screen, in a room with windows. A button says Touch it to see the back.
- would touch: Touch it to see the back, the button in the middle of the picture.
- expects: The object turns round and I see its back.
- screen truth after: {"at": "/r8/new/piece/camera-obscura/", "day": "on", "lang": "en", "title": "CAMERA OBSCURA\nabout 300 BCE 29 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/rook/015.png

**DONE** after 1 actions. 
- said happened: yes, the object turned round and I see its back: a wooden box with a small round hole with a dark plate in it. The button now says Touch it to see the front.
- sees: The back of the camera obscura: a wooden side with a round hole, and the label Camera obscura at the bottom.
- would touch: Nothing more, I have seen what it looks like from behind.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/piece/camera-obscura/", "day": "on", "lang": "en", "title": "CAMERA OBSCURA\nabout 300 BCE 29 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 8: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/rook/016.png
Screen truth: {"at": "/r8/new/#walk-stereoscope", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: first look
- sees: A stereoscope, a wooden viewer with two flat pictures, and a pair of red and blue 3D glasses on a round base. Bottom row has Look closer, with a magnifying glass icon.
- would touch: Look closer, the magnifying glass, to see it up close.
- expects: The camera comes up close to the object so I can see the detail.
- screen truth after: {"at": "/r8/new/#walk-stereoscope", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Two photographs taken a few centimetres apart. Compare the edges: near things ha", "keys": "Step back | Another look | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/rook/017.png

**DONE** after 1 actions. 
- said happened: yes, the camera came close and I can see inside: two photographs of a factory side by side, with text about comparing the edges.
- sees: A close view of the two stereoscope photographs, a factory with chimneys and a sun, and a text about how near things shift more than far ones.
- would touch: Nothing more, I have seen what is in it up close.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/#walk-stereoscope", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Two photographs taken a few centimetres apart. Compare the edges: near things ha", "keys": "Step back | Another look | Make it dark | Next object"}

## Task 9: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: /home/claude/visit/shots/rook/018.png
Screen truth: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum front page. Bottom row: Find an object with a magnifying glass, Choose a hall, Language, About this museum.
- would touch: Find an object, the magnifying glass, to search for the numitron.
- expects: A search box opens where I can type numitron.
- screen truth after: {"at": "/r8/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/rook/019.png

**Action 2**: `tap 195 92` hit [control: Type a name]
- before it, said happened: yes, a Find an object list opened with a box that says Type a name.
- sees: A search screen: a box that says Type a name, and a list of objects with pictures: Magic lantern, Split-flap board, Flip-disc display, Water curtain display.
- would touch: The box that says Type a name, to type numitron.
- expects: I type numitron and the object comes up in the list.
- screen truth after: {"at": "/r8/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/rook/020.png

**Action 3**: `type numitron` hit [None]
- before it, said happened: yes, the box is now selected with an orange border, ready for typing.
- sees: The search box is active. The list below is the same: Magic lantern, Split-flap board, Flip-disc display, Water curtain display.
- would touch: Type numitron into the box.
- expects: The list shrinks to the numitron.
- screen truth after: {"at": "/r8/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/rook/021.png

**Action 4**: `tap 270 200` hit [control: Numitron]
- before it, said happened: yes, the list now shows one item: Numitron, with a picture of it.
- sees: One result: Numitron, with a small picture of the glowing numbers.
- would touch: The Numitron row, to open it.
- expects: The Numitron is shown in the room.
- screen truth after: {"at": "/r8/new/piece/numitron/", "day": "on", "lang": "en", "title": "NUMITRON\n1970 17 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/rook/022.png

**DONE** after 4 actions. 
- said happened: yes, the Numitron is on screen, 17 of 70, showing 2049 in glowing digits.
- sees: The Numitron: four glass bulbs with bright digits, labelled Numitron 1970, with a button Touch it to see the back.
- would touch: Nothing more, I have found the Numitron.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/piece/numitron/", "day": "on", "lang": "en", "title": "NUMITRON\n1970 17 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 10: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/rook/023.png
Screen truth: {"at": "/r8/new/#walk-head-mounted", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968 67 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look
- sees: A head-mounted display, a black viewer on a white stand, at 67 of 70. Bottom row: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the arrow on the right, to go to the one after it.
- expects: I see object 68 of 70, the next one.
- screen truth after: {"at": "/r8/new/piece/cave/", "day": "on", "lang": "en", "title": "CAVE\nconceived 1991, shown 1992 68 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/rook/024.png

**DONE** after 1 actions. 
- said happened: yes, I am now at 68 of 70, the CAVE, the one that comes after the head-mounted display.
- sees: The CAVE, a small room with screens for walls and floor, at 68 of 70.
- would touch: Nothing more, I have gone to the next one.
- expects: The task is done
- screen truth at the end: {"at": "/r8/new/piece/cave/", "day": "on", "lang": "en", "title": "CAVE\nconceived 1991, shown 1992 68 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
