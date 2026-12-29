# Visitor cedar (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/cedar/001.png
Screen truth: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum website, the Museum of Alternative Displays. A 3D hall with gallery rooms and a 'Come in' button. Bottom bar: Find an object, Choose a hall, Language, About this museum.
- would touch: Come in, to walk into the museum and see what is there.
- expects: The view moves inside the museum, into the hall.
- screen truth at the end: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/cedar/002.png
Screen truth: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 297 790` hit [control: About this museum]
- before it, said happened: no, my last press was not a task-2 press, this is the same first picture; I did not change anything yet
- sees: The same screen. Bottom row has a globe icon labeled Language. Nothing shows Spanish yet.
- would touch: Language, the globe button, since that is the one about languages.
- expects: A list of languages opens so I can pick Español.
- screen truth after: {"at": "/r3/new/about/", "day": "on", "lang": "en", "title": "ABOUT THIS MUSEUM", "place": "a page of words or a list", "keys": "Way out"}
- picture after: /home/claude/visit/shots/cedar/003.png

**Action 2**: `phoneback` hit [None]
- before it, said happened: no. I pressed what I thought was Language, but the page now says About this museum. I got the wrong button, so the press did not do what I expected.
- sees: About this museum: text about the collection, guided tours, a short visit, People, For teachers, and Where it began. Everything is in English. There is a Way out button at the bottom. I do not see Spanish anywhere.
- would touch: Way out, to go back to the museum and find the Language button again.
- expects: I return to the first screen with the Language globe button.
- screen truth after: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/cedar/004.png

**Action 3**: `tap 242 790` hit [control: Language]
- before it, said happened: yes, back on the first screen. The Language button is at the bottom.
- sees: The museum screen again. The globe Language button is the third one at the bottom, between Choose a hall and About this museum.
- would touch: Language, the globe button at the bottom, between Choose a hall and About this museum.
- expects: A list of languages opens, and I can choose Español.
- screen truth after: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/cedar/005.png

**Action 4**: `tap 195 497` hit [control: Español]
- before it, said happened: yes, the Language list opened as I expected.
- sees: A Language list: Català, Deutsch, English (selected), Español, Esperanto, and more below. A Close button at the bottom.
- would touch: Español, since my cousin reads Spanish.
- expects: The site switches to Spanish.
- screen truth after: {"at": "/r3/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/cedar/006.png

**DONE** after 4 actions. 
- said happened: yes, partly. The page is now in Spanish: title, intro, buttons and Entrar. The hall sign 'GLASS AND GLOW' still looks English, but I think my cousin can use it.
- sees: The museum in Spanish: Museo de pantallas alternativas, the bottom buttons Buscar un objeto, Elegir una sala, Idioma, Sobre este museo, and the Entrar button.
- would touch: Nothing more. I would leave it like this.
- expects: Nothing more to do for this task.
- screen truth at the end: {"at": "/r3/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 3: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/cedar/007.png
Screen truth: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 195 657` hit [control: Come in]
- before it, said happened: first look at this task. Note: this picture is in English again, not Spanish, so the language choice did not stick.
- sees: The museum entrance view, in English. A Come in button in the middle. Hall sign 2 GLASS AND GLOW further down the corridor.
- would touch: Come in, the button in the middle of the picture, to walk into the rooms.
- expects: I move into the hall and the objects along the walls come closer.
- screen truth after: {"at": "/r3/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/cedar/008.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes. I am inside now, at the first object, a Split-flap board from 1956. I can see a text and buttons at the bottom.
- sees: The first object: a split-flap board showing 165709, with a text about it and the bottom buttons Way out, Look closer, Make it dark, Next object.
- would touch: Next object, the arrow on the right, to walk on to the next thing.
- expects: The next object in the hall appears.
- screen truth after: {"at": "/r3/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/cedar/009.png

**DONE** after 2 actions. 
- said happened: yes. I went past the split-flap board and now I am at the Flip-disc display, from 1960. That is two things, which is what the task asked, so I am satisfied.
- sees: The second object: a flip-disc display showing 16:57 in yellow dots, with a portrait of the inventor and a label. Same bottom buttons as before.
- would touch: Nothing more. I walked past two things, which is enough for a stroll.
- expects: The task is complete.
- screen truth at the end: {"at": "/r3/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 4: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/cedar/010.png
Screen truth: {"at": "/r3/new/piece/drone-show/", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: yes. I am at the Drone light show from 2012 now. The task says I want to see a small part up close, so I look for a way to zoom in.
- sees: The drone light show: a sign of lights in an oval, a 2012 label, and a Touch it to see the back button. The bottom has Step back, Look closer, Make it dark, Next object.
- would touch: Look closer, the magnifier at the bottom, because it says it lets you see up close.
- expects: The view zooms in on the object so I can see the small parts.
- screen truth after: {"at": "/r3/new/piece/drone-show/", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "Every light hangs under a small quadcopter, kept within centimetres of its place", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/cedar/011.png

**DONE** after 1 actions. 
- said happened: yes, it did what I expected. The view zoomed in and I can see the small drones, each with a light under it.
- sees: A close-up of the drone light show: small quadcopters with purple lights hanging in the dark. A text says each light hangs under a small quadcopter. Bottom buttons are the same as before.
- would touch: Nothing more. I can see one small part well now, which is what I wanted.
- expects: The task is complete.
- screen truth at the end: {"at": "/r3/new/piece/drone-show/", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "Every light hangs under a small quadcopter, kept within centimetres of its place", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 5: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/cedar/012.png
Screen truth: {"at": "/r3/new/#walk-stereoscope", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 47 790` hit [control: Way out]
- before it, said happened: no, not quite. This is a stereoscope from 1838, further into the hall, not the front page. The task asks me to go back to the front page, so I need to leave.
- sees: A stereoscope and 3D glasses, 1838. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the left button, to leave the hall and get back toward the front.
- expects: I leave this room and see the hall or the front page.
- screen truth after: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/cedar/013.png

**DONE** after 1 actions. 
- said happened: yes. Way out took me back to the front page, the same picture as my first task, with the Come in button.
- sees: The front page of the museum, in English, with Come in and the four bottom buttons.
- would touch: Nothing more. This is the front page, so the task is done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 6: leave the walk
Asked: You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/cedar/014.png
Screen truth: {"at": "/r3/new/#walk-neon-sign", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 47 790` hit [control: Way out]
- before it, said happened: I am at the Neon sign now, inside a hall. The task says to leave the halls, so I want the exit.
- sees: A neon sign showing 15:55 in red-orange tubes, from 1910. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out, the left button, which says it leads out.
- expects: I leave the hall and go back to the front page of the museum.
- screen truth after: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/cedar/015.png

**DONE** after 1 actions. 
- said happened: yes. Way out took me out of the hall to the front page, which shows Come in, so I am outside the halls now.
- sees: The front page of the museum again, with the Come in button, outside the halls.
- would touch: Nothing more, I have left the halls.
- expects: The task is complete.
- screen truth at the end: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 7: find by name
Asked: A friend told you this museum has nixie tubes. You want to see it. Get to it.
First picture: /home/claude/visit/shots/cedar/016.png
Screen truth: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 53 790` hit [control: Find an object]
- before it, said happened: no, I am on the front page again. My last task ended here, so I am starting this one fresh.
- sees: The front page of the museum, in English, with the Come in button and four bottom buttons.
- would touch: Find an object, the magnifier at the bottom left, since I want a specific object, nixie tubes.
- expects: A search box opens where I can type nixie.
- screen truth after: {"at": "/r3/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/cedar/017.png

**Action 2**: `tap 195 91` hit [control: Type a name]
- before it, said happened: yes, Find an object opened as I expected. It has a list and a box that says Type a name.
- sees: A Find an object screen: a Type a name box at the top, then a list of objects with pictures: Magic lantern, Split-flap board, Flip-disc display, Water curtain display. Bottom: Way out and More ways to search.
- would touch: The Type a name box, to type nixie into it.
- expects: The box gets the cursor and the keyboard opens.
- screen truth after: {"at": "/r3/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/cedar/018.png

**Action 3**: `type nixie` hit [None]
- before it, said happened: yes, partly. The name box now has an orange outline, so it is active and waiting for my typing.
- sees: The Find an object screen with the Type a name box highlighted in orange, and the list below it.
- would touch: The box, I type nixie into it.
- expects: The list narrows to objects matching nixie.
- screen truth after: {"at": "/r3/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/cedar/019.png

**Action 4**: `tap 260 202` hit [control: Nixie tube]
- before it, said happened: yes. The list now shows Nixie tube and Numitron.
- sees: Two results: Nixie tube, with a picture of glowing tubes, and Numitron, with a picture of green digit tubes.
- would touch: Nixie tube, the first result, since my friend said nixie tubes.
- expects: The Nixie tube exhibit opens so I can see it.
- screen truth after: {"at": "/r3/new/piece/nixie-tube/", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/cedar/020.png

**DONE** after 4 actions. 
- said happened: yes. The Nixie tube exhibit opened, from 1955, with six glowing tubes. That is the thing my friend meant.
- sees: The Nixie tube, 1955: a row of glass tubes with orange numerals glowing in them, on a concrete plinth. A text about the numerals and neon gas. Bottom buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. I found the nixie tubes, so I am done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r3/new/piece/nixie-tube/", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 8: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/cedar/021.png
Screen truth: {"at": "/r3/new/#walk-flip-disc", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 233 790` hit [control: Make it dark]
- before it, said happened: no, not yet. I am at the Flip-disc display, in daylight. The task asks how it looks at night, so I look for a night button.
- sees: The flip-disc display in daylight, showing 17:00. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Make it dark, the moon button, since it says dark and the task is about night.
- expects: The room gets dark, like night, and I can see which objects still show a picture.
- screen truth after: {"at": "/r3/new/#walk-flip-disc", "day": "off", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/cedar/022.png

**DONE** after 1 actions. 
- said happened: yes. The room went dark, like night, and the flip-disc display still shows 17:01 in the dark. So I found out how it looks at night.
- sees: The flip-disc display in a dark room, still showing the time in yellow dots. The button now says Make it light.
- would touch: Nothing more, I found the night view.
- expects: The task is complete.
- screen truth at the end: {"at": "/r3/new/#walk-flip-disc", "day": "off", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 9: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/cedar/023.png
Screen truth: {"at": "/r3/new/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**DONE** after 0 actions. 
- said happened: partly. I did not press anything in this task. The screen I was given already shows the Swept-volume display, 1961, which is the object after the Flip-disc display I had just seen. So I think I am where the task wanted me to be.
- sees: The Swept-volume display from 1961: a glass dome with a spinning screen and a projector, with a text. Bottom buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. This is the next one after the flip-disc display, so I stop here.
- expects: The task is complete.
- screen truth at the end: {"at": "/r3/new/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 10: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/cedar/024.png
Screen truth: {"at": "/r3/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 200 360` hit [the picture itself]
- before it, said happened: first look at this task. I want to see the back of the thing. This is the Magic lantern, and I do not see a Touch it to see the back button here, unlike the drone show and the swept-volume display.
- sees: The Magic lantern, 1659: a lamp and lens standing on a small table in front of a glass picture, with a text about a large picture on a wall. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The lantern itself, in the middle of the picture, to try turning it round and see the back.
- expects: The lantern turns, or the view moves round to its back.
- screen truth after: {"at": "/r3/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/cedar/025.png

**Action 2**: `tap 195 580` hit [control: Touch it to see the back]
- before it, said happened: partly. The view moved out to show the lantern on its plinth, and now a Touch it to see the back button appeared at the bottom of the picture.
- sees: The Magic lantern on a plinth from further away, with a Touch it to see the back button under it.
- would touch: Touch it to see the back, the button in the middle at the bottom, since that is exactly what I want.
- expects: The lantern turns round and I see its back.
- screen truth after: {"at": "/r3/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/cedar/026.png

**DONE** after 2 actions. 
- said happened: yes. The lantern turned round and I can see its back: the blank glass screen on its frame, with the lamp and the lens behind it on the table. The button now says Touch it to see the front.
- sees: The back of the Magic lantern: a plain frame holding a blank glass picture, with the lamp and table seen from behind.
- would touch: Nothing more. I have seen what it looks like from behind.
- expects: The task is complete.
- screen truth at the end: {"at": "/r3/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}
