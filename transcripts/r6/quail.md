# Visitor quail (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/quail/001.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows many ways to show a picture, from flipping boards to holograms. There is a picture of a hall with long tables and clocks, and a big button that says Come in. Along the bottom there are four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing yet. I can read what the place is and what the buttons are for, so I have what I need for this question.
- expects: Nothing happens, I have only read the screen.
- screen truth at the end: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/quail/002.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 100 800` hit [control: Language]
- before it, said happened: first look
- sees: The same museum page as before. At the bottom left there is a button that says Language. I cannot see any Spanish on the page.
- would touch: The Language button at the bottom left, because it is the one that says Language and that is the only way I can see to change words.
- expects: A list of languages opens so I can pick Spanish.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/quail/003.png

**Action 2**: `tap 190 442` hit [control: Español]
- before it, said happened: yes, it did what I expected: a language list opened
- sees: A list titled Language. Catala, Deutsch, English (selected, dark), Espanol, Esperanto, Francais, and one more cut off at the bottom. A Close button at the bottom.
- would touch: Espanol, the third one in the list after English, which is the language my cousin reads.
- expects: The page changes to Spanish, or the list closes and the museum page shows Spanish.
- screen truth after: {"at": "/r6/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/quail/004.png

**DONE** after 2 actions. 
- said happened: yes, it did: the whole page is now in Spanish
- sees: The museum page is in Spanish now. Title Museo de pantallas alternativas, the description, the Entrar button and the four buttons Buscar un objeto, Elegir una sala, Idioma, Sobre este museo are all Spanish. The picture is the same hall.
- would touch: Nothing. The whole thing is in Spanish, so my cousin can use it.
- expects: Nothing more happens, the task is complete.
- screen truth at the end: {"at": "/r6/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 3: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has a neon sign. You want to see it. Get to it.
First picture: /home/claude/visit/shots/quail/005.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 195 562` hit [control: Come in]
- before it, said happened: first look: the page is in English again, not Spanish, which I did not expect but I will go on
- sees: The museum front page in English. There is a picture of a long hall with tables and clocks. A button in the middle of the picture says Come in. I do not see a neon sign on this page.
- would touch: Come in, in the middle of the picture, because the neon sign must be inside the museum and this is how to go in.
- expects: The page changes to show the inside of the museum, and I may see a neon sign.
- screen truth after: {"at": "/r6/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/quail/006.png

**Action 2**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes, it did: I am inside now, at a split-flap board, 1 of 70. No neon sign yet
- sees: A display of a split-flap board, 1956, with numbers on little flaps, labelled 1 of 70. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. No neon sign in view.
- would touch: Next object, at the bottom right, to go on to the next display and look for the neon sign.
- expects: The next display appears, counted as 2 of 70.
- screen truth after: {"at": "/r6/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/quail/007.png

**Action 3**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes, it did: now a flip-disc display, 2 of 70. Still no neon sign
- sees: A flip-disc display from 1960 with yellow dots showing 18:48, labelled 2 of 70. Buttons: Way out, Look closer, Make it dark, Next object. No neon sign yet.
- would touch: Next object again, to keep looking for the neon sign.
- expects: The third display appears, 3 of 70.
- screen truth after: {"at": "/r6/new/piece/water-curtain/", "day": "on", "lang": "en", "title": "WATER CURTAIN DISPLAY\npatent applied for in 1978 3 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/quail/008.png

**Action 4**: `tap 100 722` hit [control: Way out]
- before it, said happened: yes, it did: a water curtain display from 1978, 3 of 70. I have now gone through three displays and none is a neon sign. Seventy is a lot to click through
- sees: A water curtain display from 1978, labelled 3 of 70, with a frame of valves and water drops. Buttons: Way out, Look closer, Make it dark, Next object. No neon sign.
- would touch: Way out, at the top left of the bottom buttons. I think going through all seventy one by one will tire me out, so I want to get out and look for the neon sign from the hall.
- expects: I leave the display and go back to the hall, where I may see the neon sign.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/quail/009.png

**Action 5**: `tap 95 722` hit [control: Find an object]
- before it, said happened: yes, it did: I am back at the front of the museum. I still cannot see a neon sign
- sees: The front page of the museum in English with the hall picture and a Come in button. The buttons are Find an object, Choose a hall, Language and About this museum. The small orange sign far down the hall is too blurry for me to read.
- would touch: Find an object, at the top left of the bottom buttons, because it may let me look for a neon sign by name.
- expects: A search page opens where I can find a neon sign.
- screen truth after: {"at": "/r6/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/quail/010.png

**Action 6**: `tap 190 108` hit [control: Type a name]
- before it, said happened: yes, it did: a Find an object page opened with a box that says Type a name
- sees: A page titled Find an object. A box at the top says Type a name, and under it a list: Magic lantern, Split-flap board, Flip-disc display, Water curtain. Buttons at the bottom: Way out and More ways to search.
- would touch: The box that says Type a name, so I can type neon into it.
- expects: The box gets ready for typing, and the keyboard opens.
- screen truth after: {"at": "/r6/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/quail/011.png

**Action 7**: `type neon` hit [None]
- before it, said happened: yes, partly: the box is now outlined in red and ready, though I cannot see a keyboard in the picture
- sees: The Find an object page. The Type a name box has a red outline now, so it is selected. The list is the same as before.
- would touch: Nothing on the picture. I will type neon into the box, since it is selected.
- expects: The list changes to show only the objects that match the word neon.
- screen truth after: {"at": "/r6/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/quail/012.png

**Action 8**: `tap 190 240` hit [control: Neon sign]
- before it, said happened: yes, it did: the word neon is in the box and the list now shows Neon sign first
- sees: The list has three things: Neon sign with a red and blue picture of a clock, Nixie tube, and Plasma display panel. The first is the neon sign my friend meant.
- would touch: Neon sign, the first item in the list, with its picture.
- expects: The neon sign page opens and I can see the sign up close.
- screen truth after: {"at": "/r6/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/quail/013.png

**DONE** after 8 actions. 
- said happened: yes, it did: I am at the neon sign, 11 of 70, with the sign in front of me
- sees: The neon sign, a clock-like display with red glowing digits in a dark frame with blue edges, on a grey stand. The title in orange says NEON SIGN, 1910, 11 of 70.
- would touch: Nothing more. The neon sign is in front of me, which is what my friend told me I would find.
- expects: Nothing more happens, I have reached it.
- screen truth at the end: {"at": "/r6/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 4: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/quail/014.png
Screen truth: {"at": "/r6/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 290 722` hit [control: Look closer]
- before it, said happened: first look
- sees: A stereoscope from 1838 on a round stand, with a pair of 3D glasses in red and cyan lying on the stand in front of it. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. The words Look closer are the ones that mean seeing a small part really well.
- would touch: Look closer, at the top right of the bottom buttons, because I want to see a small part of this thing up close.
- expects: The picture zooms in on the small part so I can see it better.
- screen truth after: {"at": "/r6/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Two photographs taken a few centimetres apart. Compare the edges: near things ha", "keys": "Step back | Another look | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/quail/015.png

**DONE** after 1 actions. 
- said happened: yes, it did: the picture zoomed in, and now I can see one of the two photographs close up, a factory with a chimney
- sees: A close-up of the two photographs from the stereoscope: a brown picture of a factory with a tall chimney and a sun. The text says Two photographs taken a few centimetres apart. Compare the edges. Buttons: Step back, Another look, Make it dark, Next object.
- would touch: Nothing more. I can see the small part, the photograph, clearly enough now.
- expects: Nothing more happens, the task is complete.
- screen truth at the end: {"at": "/r6/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Two photographs taken a few centimetres apart. Compare the edges: near things ha", "keys": "Step back | Another look | Make it dark | Next object"}

## Task 5: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/quail/016.png
Screen truth: {"at": "/r6/new/piece/peppers-ghost/", "day": "on", "lang": "en", "title": "PEPPER'S GHOST\n1862 49 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 290 800` hit [control: Next object]
- before it, said happened: partly: I am on a different display from the last picture, Pepper's Ghost, 49 of 70, and I did not see how I got here. I take this as the one I have seen enough of, and I will go to the one after it
- sees: Pepper's Ghost from 1862, 49 of 70. A small theatre with a red curtain and a faint figure of a person made of light. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, at the bottom right, which should take me to the one that comes after this.
- expects: The next display appears, 50 of 70.
- screen truth after: {"at": "/r6/new/piece/lancework/", "day": "on", "lang": "en", "title": "FIREWORK SET PIECE\nportraits in fire from 1879 50 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/quail/017.png

**DONE** after 1 actions. 
- said happened: yes, it did: now I am at Firework set piece, 50 of 70, the one after Pepper's Ghost
- sees: Firework set piece from 1879, 50 of 70: a frame with a 1849 number made of small lights, with two small portraits beside it. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I am at the one that comes after the one I had seen enough of, so the task is done.
- expects: Nothing more happens, the task is complete.
- screen truth at the end: {"at": "/r6/new/piece/lancework/", "day": "on", "lang": "en", "title": "FIREWORK SET PIECE\nportraits in fire from 1879 50 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 6: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/quail/018.png
Screen truth: {"at": "/r6/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `drag 195 300 320 300` hit [the picture itself]
- before it, said happened: first look
- sees: Drone light show from 2012, 8 of 70: a dark screen with a glowing oval of small lights showing the numbers 2012, with a ground of lights below. I see no button that says the back. The buttons are Way out, Look closer, Make it dark, Next object, and the words Step up to it at the top. I cannot see a way to go round to the back.
- would touch: The picture of the drone light show itself, and I would drag it sideways to turn it round, to see what it looks like from behind.
- expects: The display turns round so I can see its back.
- screen truth after: {"at": "/r6/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/quail/019.png

**DONE** after 1 actions. 
- said happened: yes, partly: dragging turned the display, and now I see it from the side and back. The screen is a little more to the side than I expected
- sees: The drone light show seen from the side or back: a brown wooden frame standing behind the dark screen, which shows the glowing lights. The base is grey. The text at the bottom still says Every pixel is a small aircraft.
- would touch: Nothing more. I can see what it looks like from behind, a wooden frame behind the screen.
- expects: Nothing more happens, the task is complete.
- screen truth at the end: {"at": "/r6/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 7: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/quail/020.png
Screen truth: {"at": "/r6/new/#walk-cathode-ray-tube", "day": "on", "lang": "en", "title": "CATHODE RAY TUBE\n1897 10 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 100 722` hit [control: Way out]
- before it, said happened: first look
- sees: Cathode ray tube from 1897, 10 of 70: a round dark screen with the time 18:51:25 on it. Buttons: Way out, Look closer, Make it dark, Next object. I want to go back to the front page, and Way out is the button that leaves the display.
- would touch: Way out, at the bottom left, to leave this display and go back toward the front.
- expects: The hall opens again, or the front page of the museum.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/quail/021.png

**DONE** after 1 actions. 
- said happened: yes, it did: I am back on the front page of the museum, the same as my very first screen
- sees: The front page of the museum in English, with the title, the hall picture and the Come in button, and the four buttons at the bottom. It looks just as it did at the start.
- would touch: Nothing more. I am back on the front page, which is where I came in.
- expects: Nothing more happens, the task is complete.
- screen truth at the end: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 8: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/quail/022.png
Screen truth: {"at": "/r6/new/#walk-mechanical-television", "day": "on", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 100 800` hit [control: Make it dark]
- before it, said happened: first look
- sees: Mechanical television from 1926, 4 of 70: a large grey spinning disc with holes, and a small screen with a bright picture. Buttons: Way out, Look closer, Make it dark, Next object. Make it dark is the button that would show the room at night.
- would touch: Make it dark, at the bottom left, to see how it looks at night when no daylight comes in.
- expects: The room gets dark, so I can see how the display looks at night.
- screen truth after: {"at": "/r6/new/#walk-mechanical-television", "day": "off", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/quail/023.png

**DONE** after 1 actions. 
- said happened: yes, it did: the room went dark, and the button now says Make it light
- sees: The mechanical television at night: the room is dark blue, the disc and the small screen are faint, and the screen glows orange. The button at the bottom left now says Make it light.
- would touch: Nothing more. I have seen how it looks at night, so the task is done.
- expects: Nothing more happens, the task is complete.
- screen truth at the end: {"at": "/r6/new/#walk-mechanical-television", "day": "off", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 9: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/quail/024.png
Screen truth: {"at": "/r6/new/#walk-nixie-tube", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955 15 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 100 722` hit [control: Way out]
- before it, said happened: first look
- sees: Nixie tube from 1955, 15 of 70: a row of glowing orange numbers on tubes showing 185221. Buttons: Way out, Look closer, Make it dark, Next object. Way out is the one that leaves the halls.
- would touch: Way out, at the bottom left, because I have had enough and want to leave the halls.
- expects: I leave the halls and go back to the front page of the museum.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/quail/025.png

**DONE** after 1 actions. 
- said happened: yes, it did: I am out of the halls and back on the front page of the museum
- sees: The front page of the museum in English, with the Come in button and the four buttons at the bottom. I am outside the halls.
- would touch: Nothing more. I have left the halls, so the task is done.
- expects: Nothing more happens, the task is complete.
- screen truth at the end: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 10: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/quail/026.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 195 562` hit [control: Come in]
- before it, said happened: first look
- sees: The front page of the museum in English, with a picture of a hall and a Come in button in the middle. To stroll through the rooms, I need to go in.
- would touch: Come in, in the middle of the picture, to go into the rooms of the museum.
- expects: The page changes to the inside of the hall, with a display to look at.
- screen truth after: {"at": "/r6/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/quail/027.png

**Action 2**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes, it did: I am inside the rooms, at the split-flap board, 1 of 70
- sees: A split-flap board from 1956, 1 of 70, showing the numbers 185247 on its flaps. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object, to stroll on past this display to the next one, as on a real visit.
- expects: The next display appears, 2 of 70.
- screen truth after: {"at": "/r6/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/quail/028.png

**DONE** after 2 actions. 
- said happened: yes, it did: I went past a second thing, the flip-disc display, 2 of 70, so I have passed two things
- sees: A flip-disc display from 1960, 2 of 70, with yellow dots showing 18:53. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have walked into the rooms and past two displays, as a real visit would, so the task is done.
- expects: Nothing more happens, the task is complete.
- screen truth at the end: {"at": "/r6/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
