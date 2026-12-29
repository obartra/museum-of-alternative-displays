# Visitor fjord (12)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/fjord/001.png
Screen truth: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It has long white tables with pictures on them, and a hall with signs like 2 GLASS AND GLOW. There is a blue and a green line on the floor, and a Come in button.
- would touch: Nothing yet, I want to see what the picture does. I would press Come in because it is the big button and it looks like a door.
- expects: Something happens when I press it, maybe I walk inside.
- screen truth at the end: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has the camera obscura. You want to see it. Get to it.
First picture: /home/claude/visit/shots/fjord/002.png
Screen truth: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 88 790` hit [control: Find an object]
- before it, said happened: yes, the next task came, the picture is the same as before
- sees: The same museum. Along the bottom are four big buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Find an object, because it has a magnifying glass and the word find. I want to type camera obscura.
- expects: A search box opens where I can type a name.
- screen truth after: {"at": "/r5b/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/fjord/003.png

**Action 2**: `tap 194 92` hit [control: Type a name]
- before it, said happened: yes, partly: the screen opened with a box that says Type a name, and under it a list of exhibits
- sees: A list called Find an object. A box says Type a name. Below it are pictures of exhibits: Magic lantern, Split-flap board, Flip-disc display, Water curtain display. Bottom: Way out and More ways to search.
- would touch: The Type a name box, so I can write camera obscura.
- expects: The keyboard comes up and I can type in the box.
- screen truth after: {"at": "/r5b/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/fjord/004.png

**Action 3**: `type camera obscura` hit [None]
- before it, said happened: yes: the box now has an orange outline, so it is selected and ready
- sees: The same list. The Type a name box has an orange border now, and there is no keyboard showing in the picture.
- would touch: The box. I will type camera obscura into it.
- expects: The words appear in the box and the list gets shorter to show the camera obscura.
- screen truth after: {"at": "/r5b/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/fjord/005.png

**Action 4**: `tap 262 200` hit [control: Camera obscura]
- before it, said happened: yes: the words camera obscura are in the box and the list shows one result, Camera obscura
- sees: The search box says camera obscura. Under it is one picture of a wooden box with a black hood, called Camera obscura.
- would touch: The Camera obscura picture, because that is the thing my friend told me about.
- expects: The camera obscura opens or I walk to it in the museum.
- screen truth after: {"at": "/r5b/new/piece/camera-obscura/", "day": "on", "lang": "en", "title": "CAMERA OBSCURA\nabout 300 BCE", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/fjord/006.png

**DONE** after 4 actions. 
- said happened: yes: the Camera obscura opened, with its name at the top and the text about a small hole in a dark room
- sees: The Camera obscura. A wooden box with a picture of a town inside. Yellow label says CAMERA OBSCURA. Text says a small hole lets light in and the view appears upside down. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more for this task. I got to the camera obscura, which is what my friend said.
- expects: Nothing more is needed here.
- screen truth at the end: {"at": "/r5b/new/piece/camera-obscura/", "day": "on", "lang": "en", "title": "CAMERA OBSCURA\nabout 300 BCE", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 3: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/fjord/007.png
Screen truth: {"at": "/r5b/new/#walk-neon-sign", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 147 780` hit [control: Look closer]
- before it, said happened: first look
- sees: A neon sign with a red glowing number display, 1 3 : 4 5 style digits. Above it a button says Step up to it. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Look closer, the magnifier button, so I can see the small part of the sign really well.
- expects: The view comes closer to the sign so I can see the glass tubes up close.
- screen truth after: {"at": "/r5b/new/#walk-neon-sign", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "Each tube bends back through the board to an electrode. The gas glows along the ", "keys": "Step back | Another look | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/fjord/008.png

**DONE** after 1 actions. 
- said happened: yes: the view went close to the neon tubes, and I can see the glowing red glass up close
- sees: A close view of the neon tubes. Red glowing glass tubes and grey metal parts. Text says each tube bends back to an electrode and the gas glows along its length. Buttons: Step back, Another look, Make it dark, Next object.
- would touch: Nothing more. I can see the small part really well now, so I am finished.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "/r5b/new/#walk-neon-sign", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "Each tube bends back through the board to an electrode. The gas glows along the ", "keys": "Step back | Another look | Make it dark | Next object"}

## Task 4: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/fjord/009.png
Screen truth: {"at": "/r5b/new/piece/nixie-tube/", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 52 785` hit [control: Way out]
- before it, said happened: yes, the next task came, and I see a Nixie tube object with a big Way out button
- sees: A Nixie tube, from 1955. Six glowing orange numbers in glass tubes, a sign with the name NIXIE TUBE. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the arrow button at the bottom left, because I want to leave this object and go back toward the front.
- expects: I leave this object and go back to the hall, or closer to the front of the museum.
- screen truth after: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/fjord/010.png

**DONE** after 1 actions. 
- said happened: yes: Way out took me back to the front page, the same picture as my very first task, with Come in at the bottom
- sees: The front page of the museum again. Title Museum of Alternative Displays, a blue and green line on the floor, and the Come in button.
- would touch: Nothing more. I am back at the front page, as the task asked.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 5: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/fjord/011.png
Screen truth: {"at": "/r5b/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 52 785` hit [control: Way out]
- before it, said happened: yes, the next task came. I see a Vector display object
- sees: A Vector Display from 1951, a green round screen with a clock-like line drawing, and knobs on the right. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the arrow button at the bottom left, because I want to leave the halls like the task says.
- expects: I leave this object and go back out of the halls, to the front page.
- screen truth after: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/fjord/012.png

**DONE** after 1 actions. 
- said happened: yes: Way out took me back to the front page, outside the halls
- sees: The front page of the museum, with the Come in button and the four buttons along the bottom.
- would touch: Nothing more. I have left the halls, so I am done.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 6: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/fjord/013.png
Screen truth: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 194 700` hit [control: Come in]
- before it, said happened: yes, the next task came. The picture is the front page again
- sees: The front page. Come in is the big button over the blue and green lines.
- would touch: Come in, because it is the way into the rooms.
- expects: I walk into the halls and see the exhibits.
- screen truth after: {"at": "/r5b/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/fjord/014.png

**Action 2**: `tap 337 785` hit [control: Next object]
- before it, said happened: yes: I went into the halls, and I am now at the Split-flap board, a sign with flaps and numbers
- sees: A Split-flap board from 1956, with the numbers 1 8 1 7 2 4 on a black board. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the arrow button on the bottom right, so I pass on to another thing in the hall.
- expects: The next object in this hall comes up on the screen.
- screen truth after: {"at": "/r5b/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/fjord/015.png

**DONE** after 2 actions. 
- said happened: yes: Next object took me to the Flip-disc display, a yellow dot screen showing 18:17. I have now passed two things in the rooms
- sees: A Flip-disc display from 1960, with yellow dots that make 18:17. Text says a pulse of magnetism flips each disc. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I walked into the rooms and passed two things, so I am done.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "/r5b/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 7: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/fjord/016.png
Screen truth: {"at": "/r5b/new/piece/eidophor/", "day": "on", "lang": "en", "title": "EIDOPHOR\n1939", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 195 587` hit [control: Touch it to see the back]
- before it, said happened: yes, the next task came. I see the Eidophor object
- sees: The Eidophor, a 1939 machine with a grey box on top of a concrete base, and a window behind it. A button says Touch it to see the back.
- would touch: The button Touch it to see the back, because the task asks what it looks like from behind.
- expects: The object turns around so I can see its back.
- screen truth after: {"at": "/r5b/new/piece/eidophor/", "day": "on", "lang": "en", "title": "EIDOPHOR\n1939", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/fjord/017.png

**DONE** after 1 actions. 
- said happened: yes: the Eidophor turned and I can see its back, a grey box with vents, a small round part and a dark screen with a dial
- sees: The back of the Eidophor. A tall grey box with slots on top, a small round glass part, and a dark screen with a dial on the right. A button now says Touch it to see the front.
- would touch: Nothing more. I found out what it looks like from behind, which is what the task asks.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "/r5b/new/piece/eidophor/", "day": "on", "lang": "en", "title": "EIDOPHOR\n1939", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 8: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/fjord/018.png
Screen truth: {"at": "/r5b/new/#walk-stereoscope", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 337 785` hit [control: Next object]
- before it, said happened: yes, the next task came. I see the Stereoscope and 3D glasses object
- sees: A stereoscope from 1838, a brown wooden viewer with two pictures and a pair of red and cyan 3D glasses below it. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the arrow button at the bottom right, to go to the one after this.
- expects: The next object in the hall comes up.
- screen truth after: {"at": "/r5b/new/piece/stereo-glasses/", "day": "on", "lang": "en", "title": "GLASSES THAT PICK AN EYE\n1853, 1922 and 1936", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/fjord/019.png

**DONE** after 1 actions. 
- said happened: yes: Next object took me to Glasses that pick an eye, the object that comes after the stereoscope
- sees: Glasses that pick an eye, 1853, 1922 and 1936. A screen shows a drawn cube with a pair of 3D glasses on a table. Text says the glasses let each eye see only its own picture. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I went to the object after the stereoscope, so I am done.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "/r5b/new/piece/stereo-glasses/", "day": "on", "lang": "en", "title": "GLASSES THAT PICK AN EYE\n1853, 1922 and 1936", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 9: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/fjord/020.png
Screen truth: {"at": "/r5b/new/piece/drone-show/", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 242 785` hit [control: Make it dark]
- before it, said happened: yes, the next task came. I see the Drone light show object
- sees: A drone light show from 2012, a night sky picture with a glowing oval of lights and a city below. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Make it dark, the moon button, because the task asks how it looks at night.
- expects: The room gets dark, like at night, and the lights of the show stand out.
- screen truth after: {"at": "/r5b/new/piece/drone-show/", "day": "off", "lang": "en", "title": "DRONE LIGHT SHOW\n2012", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/fjord/021.png

**DONE** after 1 actions. 
- said happened: yes: the room went dark, like night, and the drone show lights stand out in the dark
- sees: The Drone light show in the dark. The room is blue-black. The oval of lights glows, and the button now says Make it light.
- would touch: Nothing more. I can see how it looks at night, so I am done.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "/r5b/new/piece/drone-show/", "day": "off", "lang": "en", "title": "DRONE LIGHT SHOW\n2012", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 10: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/fjord/022.png
Screen truth: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 242 790` hit [control: Language]
- before it, said happened: yes, the next task came. The front page is showing
- sees: The front page. At the bottom is a Language button with a globe icon.
- would touch: Language, the globe button, because the task asks me to change the words to Spanish.
- expects: A list of languages opens so I can pick Spanish.
- screen truth after: {"at": "/r5b/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/fjord/023.png

**Action 2**: `tap 195 497` hit [control: Español]
- before it, said happened: yes: a Language list opened, with Català, Deutsch, English, Español and more
- sees: A list of languages. English is selected in dark. Español is in the list, under English.
- would touch: Español, because the task says my cousin reads only Spanish.
- expects: The whole page changes to Spanish.
- screen truth after: {"at": "/r5b/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/fjord/024.png

**DONE** after 2 actions. 
- said happened: yes: the whole page changed to Spanish, the title, the Entrar button and the four buttons at the bottom
- sees: The front page in Spanish. Title Museo de pantallas alternativas, a short Spanish description, a button Entrar, and buttons Buscar un objeto, Elegir una sala, Idioma and Sobre este museo.
- would touch: Nothing more. The page is in Spanish now, so my cousin can use it.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "/r5b/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
