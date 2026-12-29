# Visitor robin (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/robin/001.png
Screen truth: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It says it shows pictures in many ways, from flipping boards to holograms. There is a picture of a hall with tables and clocks, and a white button that says Come in. Four big buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: The Come in button, to walk into the museum, because that is what this place is for.
- expects: I would be taken into the museum hall to look around.
- screen truth at the end: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/robin/002.png
Screen truth: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 98 800` hit [control: Language]
- before it, said happened: first look
- sees: Same museum page as before. At the bottom there is a button marked Language, in the left column of the lower row. I can read the word Language, so that is probably where to change the language.
- would touch: The Language button at the bottom left, because it says Language and I need Spanish for my cousin.
- expects: A list of languages opens, and I can choose Spanish from it.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/robin/003.png

**Action 2**: `tap 195 442` hit [control: Español]
- before it, said happened: yes, the Language button opened a list of languages. It shows Català, Deutsch, English (selected), Español, Esperanto, Français, and more below.
- sees: A Language list. Names of languages in boxes. English is highlighted in black. Español is the one I need for my cousin. A Close button at the bottom.
- would touch: The box that says Español, because that is Spanish, the language my cousin reads.
- expects: The museum page changes to Spanish.
- screen truth after: {"at": "/r7/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/robin/004.png

**DONE** after 2 actions. 
- said happened: yes, the page is now in Spanish. The title reads Museo de pantallas alternativas, the description and all four buttons are in Spanish too.
- sees: The museum page is now fully in Spanish. Title, description, the Entrar button and the four buttons at the bottom are all Spanish.
- would touch: Nothing. This is what I wanted.
- expects: The whole page stays in Spanish.
- screen truth at the end: {"at": "/r7/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 3: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has the magic lantern. You want to see it. Get to it.
First picture: /home/claude/visit/shots/robin/005.png
Screen truth: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 98 722` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum page again, in English. Four buttons at the bottom. The one labelled Find an object is in the upper left, and that is the one that would help me find a thing, like the magic lantern.
- would touch: Find an object, upper left, because I am looking for the magic lantern.
- expects: A search screen opens where I can type or pick the magic lantern.
- screen truth after: {"at": "/r7/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/robin/006.png

**Action 2**: `tap 260 240` hit [control: Magic lantern Exhibit of the Week]
- before it, said happened: yes, the Find an object screen opened. It has a list of objects, and the first one is Magic lantern, Exhibit of the Week.
- sees: A list titled Find an object. A box that says Type a name. Below are objects with small pictures: Magic lantern (Exhibit of the Week) at the top, then Split-flap board, Flip-disc display, Water curtain. At the bottom: Way out and More ways to search.
- would touch: The Magic lantern row at the top of the list, because that is the object my friend told me about.
- expects: The magic lantern's page opens, showing where it is and what it is.
- screen truth after: {"at": "/r7/new/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/robin/007.png

**DONE** after 2 actions. 
- said happened: yes, the Magic lantern page opened. The title reads Magic lantern, by 1659, 31 of 70, and the lantern is in the picture with its description underneath.
- sees: The Magic lantern exhibit. A brown lamp box on a small table with a picture painted on glass, and a yellow plate that says Magic lantern. The text under it starts with A lamp, a picture painted on glass and a lens.
- would touch: Nothing more. I found the magic lantern, which is what I came for.
- expects: I would see the magic lantern and its description.
- screen truth at the end: {"at": "/r7/new/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 4: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/robin/008.png
Screen truth: {"at": "/r7/new/#walk-peppers-ghost", "day": "on", "lang": "en", "title": "PEPPER'S GHOST\n1862 49 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 98 722` hit [control: Way out]
- before it, said happened: first look
- sees: A display called Pepper's ghost, 1862, 49 of 70. Under it is a picture of a ghost in a theatre box, and the text about a tilted sheet of glass. At the bottom: Way out, Look closer, Make it dark, Next object. I can read Way out clearly.
- would touch: Way out, bottom left, because I want to leave the halls.
- expects: I would leave the exhibit and go back out of the museum rooms, to the entrance or the main page.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/robin/009.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the museum front page, the one with the Come in button. I am out of the halls now.
- sees: The front page of the museum, Museum of Alternative Displays, with Come in in the middle and four buttons at the bottom. No hall pictures now.
- would touch: Nothing. I have left the halls, which is what I wanted.
- expects: I stay on this front page.
- screen truth at the end: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 5: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/robin/010.png
Screen truth: {"at": "/r7/new/piece/head-mounted/", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968 67 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 195 456` hit [control: Touch it to see the back]
- before it, said happened: first look
- sees: A head-mounted display, 1968, 67 of 70. A white head shape wears a black headset with a screen and lens. Under it is the text about the wearer having a small screen and a lens. A button in the middle says Touch it to see the back.
- would touch: The button that says Touch it to see the back, because I want to see what this looks like from behind.
- expects: The object turns around and I see its back side.
- screen truth after: {"at": "/r7/new/piece/head-mounted/", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968 67 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/robin/011.png

**DONE** after 1 actions. 
- said happened: yes, the view turned around and now shows the back of the headset on its white head. The button now says Touch it to see the front.
- sees: The back of the head-mounted display. The headset is on the white head seen from behind, with a black strap. The room is behind it. The button says Touch it to see the front.
- would touch: Nothing more. I have seen the back, which was my question.
- expects: I would see the back of this object.
- screen truth at the end: {"at": "/r7/new/piece/head-mounted/", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968 67 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 6: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/robin/012.png
Screen truth: {"at": "/r7/new/piece/plasma-panel/", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964 18 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 98 722` hit [control: Way out]
- before it, said happened: first look
- sees: A display called Plasma display panel, 1964, 18 of 70. A small old computer screen showing orange numbers 19:38:22 in a box. Under it is text about two sheets of glass. At the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, bottom left, because I want to go back to the front page where I started.
- expects: I would leave this exhibit and get back to the front page of the museum.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/robin/013.png

**DONE** after 1 actions. 
- said happened: yes, I am back on the front page of the museum, with the Come in button and the four buttons at the bottom.
- sees: The front page again, Museum of Alternative Displays, with Come in in the middle. Same as the very first picture.
- would touch: Nothing. I am back where I came in.
- expects: I stay on this front page.
- screen truth at the end: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 7: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/robin/014.png
Screen truth: {"at": "/r7/new/#walk-braille-display", "day": "on", "lang": "en", "title": "REFRESHABLE BRAILLE DISPLAY\nFrench application 1974, United States patent 1977 7 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 292 800` hit [control: Next object]
- before it, said happened: first look
- sees: A display called Refreshable braille display, French application, 1974, United States patent 1977, 7 of 70. The picture shows a grey box with a green board. The text under it starts: This display is read by touch. At the bottom: Way out, Look closer, Make it dark, and Next object, which is the black button on the right.
- would touch: Next object, bottom right, because the task says to go to the one that comes after this one.
- expects: The next object in the museum opens.
- screen truth after: {"at": "/r7/new/piece/drone-show/", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/robin/015.png

**DONE** after 1 actions. 
- said happened: yes, Next object opened the next exhibit, Drone light show, 2012, 8 of 70, which comes right after the braille display.
- sees: A display called Drone light show, 2012, 8 of 70. A dark screen with a glowing blue oval and some numbers made of lights. Text under it starts: Every pixel is a small aircraft.
- would touch: Nothing more. I have gone to the one after the braille display, as the task asked.
- expects: I would see the next object.
- screen truth at the end: {"at": "/r7/new/piece/drone-show/", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 8: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/robin/016.png
Screen truth: {"at": "/r7/new/piece/drone-show/", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 98 800` hit [control: Make it dark]
- before it, said happened: first look
- sees: The Drone light show again, 2012, 8 of 70. The lit screen with a blue oval of lights. At the bottom left a button says Make it dark, and that is what I need for seeing it at night.
- would touch: Make it dark, bottom left, because the task asks how it looks at night without daylight.
- expects: The room gets dark and I see the display lit up at night.
- screen truth after: {"at": "/r7/new/piece/drone-show/", "day": "off", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/robin/017.png

**DONE** after 1 actions. 
- said happened: yes, Make it dark turned the room dark and the button now says Make it light. The display stays lit, with a blue oval of tiny lights.
- sees: The room is dark blue. The drone display is still visible as a blue oval with scattered little white lights, but they are small and hard for me to read. The text under it is still easy to read. The button now says Make it light.
- would touch: Nothing more. I have seen how it looks at night, which is what I wanted.
- expects: I would see the display in a dark room.
- screen truth at the end: {"at": "/r7/new/piece/drone-show/", "day": "off", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 9: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/robin/018.png
Screen truth: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 195 563` hit [control: Come in]
- before it, said happened: first look
- sees: The museum front page with a picture of a long hall with display cases. A white button in the middle says Come in. I can read it clearly.
- would touch: Come in, in the middle of the picture, because the task is to go into the rooms of the museum.
- expects: I walk into the museum rooms and see the first displays.
- screen truth after: {"at": "/r7/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/robin/019.png

**Action 2**: `tap 292 800` hit [control: Next object]
- before it, said happened: yes, Come in took me into the rooms. I am at the first display, Split-flap board, 1956, 1 of 70.
- sees: The Split-flap board, 1956, 1 of 70. A black board with white letters and numbers, 194156, on flip panels. Text under it begins: A drum of hinged flaps. At the bottom, Next object is the black button on the right.
- would touch: Next object, bottom right, to walk on to the next thing in the rooms.
- expects: The next display opens, and I will have passed two things.
- screen truth after: {"at": "/r7/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/robin/020.png

**DONE** after 2 actions. 
- said happened: yes, Next object took me on to the Flip-disc display, patent applied for in 1960, 2 of 70. I have now gone past two things, the Split-flap board and this one.
- sees: The Flip-disc display, 2 of 70. A yellow board with the time 19:42 in lit dots, with a small portrait photo at its left. Text under it starts: A pulse of magnetism flips each small disc.
- would touch: Nothing more. I have walked past two displays in the rooms, as asked.
- expects: I would keep going through the rooms.
- screen truth at the end: {"at": "/r7/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 10: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/robin/021.png
Screen truth: {"at": "/r7/new/#walk-mechanical-television", "day": "on", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 290 722` hit [control: Look closer]
- before it, said happened: first look
- sees: A display called Mechanical television, 1926, 4 of 70. A large grey spinning disc with holes, a small wooden frame, and a round screen showing tiny numbers. Text under it: Early television was mechanical. At the bottom there is a button, Look closer, on the right side of the second row.
- would touch: Look closer, bottom right of the lower row... no, the upper right button, because it says I can see a part of this up close.
- expects: The view moves in close and I can see a small part of the display in detail.
- screen truth after: {"at": "/r7/new/#walk-mechanical-television", "day": "on", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Thirty holes, each one hole's width nearer the centre than the last. One turn of", "keys": "Step back | Another look | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/robin/022.png

**DONE** after 1 actions. 
- said happened: yes, Look closer zoomed in on the spinning disc. It now shows a close-up of several round pieces with holes, one with a face in it, and a gold part in the middle.
- sees: A close-up of the disc. Several round grey-white pieces with holes, one with a dark picture of a face, one gold centre piece with a round hub, and an orange piece. The text below starts: Thirty holes, each one hole's width nearer the centre than the last. I can see the parts, but the small print is too blurry for me to read.
- would touch: Nothing more. I have seen a small part of the mechanism very close up, which is what the task asked.
- expects: I would see the disc part up close.
- screen truth at the end: {"at": "/r7/new/#walk-mechanical-television", "day": "on", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Thirty holes, each one hole's width nearer the centre than the last. One turn of", "keys": "Step back | Another look | Make it dark | Next object"}
