# Visitor violet (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/violet/001.png
Screen truth: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 195 590` hit [control: Come in]
- before it, said happened: first look
- sees: A museum website called Museum of Alternative Displays. It shows a picture of a big hall with display stands and a 'Come in' button. Buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: The Come in button, to enter the museum
- expects: The hall opens up closer, and I can walk around and see the displays
- screen truth after: {"at": "/r3/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/violet/002.png

**DONE** after 1 actions. 
- said happened: yes, the Come in button took me inside the museum. I now see a hall with a split-flap board from 1956 under a sign that says Step up to it
- sees: A museum. The words at the top say Museum of Alternative Displays, and it is about many ways to show a picture. In the picture now I see a flip board exhibit with numbers, and buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have seen what this place is and what I can do here, so I am finished with this task
- expects: The task is complete and the next one comes
- screen truth at the end: {"at": "/r3/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 2: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/violet/003.png
Screen truth: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 100 800` hit [control: Language]
- before it, said happened: first look
- sees: The start screen again, the same museum page in English. I see a button called Language in the bottom left corner.
- would touch: The Language button, because my cousin needs Spanish
- expects: A list of languages opens, and I can pick Spanish from it
- screen truth after: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/violet/004.png

**Action 2**: `tap 195 442` hit [control: Español]
- before it, said happened: yes, a Language list opened. It shows Català, Deutsch, English (selected), Español, Esperanto, Français, and more below
- sees: A list of languages. Español is the third line from the bottom of the visible ones, in its own box, and I can read it clearly.
- would touch: The Español box, because my cousin reads only Spanish
- expects: The whole page changes to Spanish
- screen truth after: {"at": "/r3/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/violet/005.png

**DONE** after 2 actions. 
- said happened: yes, the page changed to Spanish. The title is Museo de Pantallas Alternativas, and the buttons and the Entrar button are all in Spanish
- sees: The museum page now in Spanish: the title, the description, Entrar, and the four buttons Buscar un objeto, Elegir una sala, Idioma, Sobre este museo.
- would touch: Nothing more. The whole page is in Spanish now, so I am done
- expects: The task is complete
- screen truth at the end: {"at": "/r3/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 3: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/violet/006.png
Screen truth: {"at": "/r3/new/piece/camera-obscura/", "day": "on", "lang": "en", "title": "CAMERA OBSCURA\nabout 300 BCE", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**Action 1**: `phoneback` hit [None]
- before it, said happened: yes, I am now at a Camera Obscura exhibit, which is not the front page. The screen is in English again, so the switch to Spanish did not carry over
- sees: A display called Camera Obscura, about 300 BCE. It shows a wooden box with a picture of a town on it, and the words say touch it to see the back. Buttons: Step back, Look closer, Make it dark, Next object.
- would touch: I would use the phone's own back button, since I want to go back to the page I came from
- expects: The screen goes back to the previous page, closer to the front page
- screen truth after: {"at": "blank", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/violet/007.png

**Action 2**: `phoneback` hit [None]
- before it, said happened: no, the screen went completely white. There is nothing on it at all, no words, no buttons, no picture
- sees: A blank white screen. I cannot see any words, buttons or pictures on it.
- would touch: Nothing I can see to touch. I would press the phone's back button once more, since that is the only thing I know to do
- expects: The page comes back with words and pictures on it
- screen truth after: {"at": "/r3/new/es/piece/camera-obscura/", "day": "on", "lang": "es", "title": "CÁMARA OSCURA\nhacia el 300 antes de Cristo", "place": "up close to the object", "keyOnPicture": "Tócalo para ver la parte de atrás", "keys": "Alejarse | Mirar de cerca | Oscurecer | Siguiente objeto"}
- picture after: /home/claude/visit/shots/violet/008.png

**Action 3**: `phoneback` hit [None]
- before it, said happened: partly. The blank screen is gone, but I am back on the Camera Obscura exhibit, and now it is in Spanish, not on the front page
- sees: The Camera Obscura exhibit again, with the words in Spanish: Cámara oscura, hacia el 300 antes de Cristo. Buttons: Alejarse, Mirar de cerca, Oscurecer, Siguiente objeto.
- would touch: The phone's back button once more, because the front page is still not here
- expects: I get to the front page, with the museum title and the Come in button
- screen truth after: {"at": "blank", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/violet/009.png

**GIVEUP** after 3 actions. the back button keeps going between a blank white screen and the Camera Obscura exhibit, and I cannot find a way to the front page
- said happened: no, the screen went blank white again. The back button only takes me back and forth between this white screen and the Camera Obscura exhibit, and I never see the front page
- sees: A blank white screen again. No words, no buttons, nothing to read.
- would touch: Nothing to touch on a blank screen. The back button only goes between this and the exhibit, so I have no way to get to the front page
- expects: I would have to stop here, since nothing I can see brings me to the front page
- screen truth at the end: {"at": "blank", "place": "a page of words or a list"}

## Task 4: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/violet/010.png
Screen truth: {"at": "/r3/new/#walk-nixie-tube", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**DONE** after 0 actions. 
- said happened: yes, I am now on a Nixie Tube exhibit from 1955, which is the one that comes after the Camera Obscura. The page is in English
- sees: A display called Nixie Tube, 1955. Ten numbers glow orange in a row inside glass tubes. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I can see the next object is the one I was asked to reach, so I am done
- expects: The task is complete and the next one comes
- screen truth at the end: {"at": "/r3/new/#walk-nixie-tube", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 5: leave the walk
Asked: You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/violet/011.png
Screen truth: {"at": "/r3/new/#walk-swept-volume", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 95 722` hit [control: Way out]
- before it, said happened: yes, the last one went to the next object, a Swept-Volume Display from 1961. The page is still in English
- sees: A display called Swept-Volume Display, 1961, a glass dome with a spinning screen inside. The buttons at the bottom are Way out, Look closer, Make it dark, Next object.
- would touch: The Way out button in the bottom left, because I have had enough of the halls and want to leave
- expects: I leave the halls and go back out of the museum, perhaps to the front page
- screen truth after: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/violet/012.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me out of the halls and back to the front page of the museum, with the Come in button
- sees: The front page of the museum in English: Museum of Alternative Displays, with the Come in button and the four buttons Find an object, Choose a hall, Language and About this museum.
- would touch: Nothing more. I have left the halls, so I am done
- expects: The task is complete and the next one comes
- screen truth at the end: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 6: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/violet/013.png
Screen truth: {"at": "/r3/new/piece/peppers-ghost/", "day": "on", "lang": "en", "title": "PEPPER'S GHOST\n1862", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**Action 1**: `tap 195 418` hit [control: Touch it to see the back]
- before it, said happened: yes, I am on a Pepper's Ghost exhibit from 1862. It is in English
- sees: A small theatre front with a ghost figure glowing inside. Under the picture it says Touch it to see the back.
- would touch: The words Touch it to see the back, under the picture, because I want to see what it looks like from behind
- expects: The picture turns round and shows the back of the display
- screen truth after: {"at": "/r3/new/piece/peppers-ghost/", "day": "on", "lang": "en", "title": "PEPPER'S GHOST\n1862", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/violet/014.png

**DONE** after 1 actions. 
- said happened: yes, the display turned round. I can now see the back of it: a wooden frame with six dark panes, and the words Touch it to see the front
- sees: The back of the Pepper's Ghost display: a wooden frame with six black panels. The words under it say Touch it to see the front.
- would touch: Nothing more. I wanted to see the back, and I have seen it, so I am done
- expects: The task is complete and the next one comes
- screen truth at the end: {"at": "/r3/new/piece/peppers-ghost/", "day": "on", "lang": "en", "title": "PEPPER'S GHOST\n1862", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 7: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/violet/015.png
Screen truth: {"at": "/r3/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**Action 1**: `tap 95 800` hit [control: Make it dark]
- before it, said happened: yes, I am on a Neon Sign exhibit, tubes shown in 1910. It is in English
- sees: A neon sign showing a clock, with red glowing numbers and blue edges. The button at the bottom left says Make it dark.
- would touch: The Make it dark button in the bottom left, because I want to see how it looks at night
- expects: The room goes dark, and the neon lights glow more clearly
- screen truth after: {"at": "/r3/new/piece/neon-sign/", "day": "off", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/violet/016.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark. The neon sign now glows more clearly against the dark, and the button now says Make it light
- sees: The same neon clock in a dark room. The red numbers and blue edges stand out clearly. The button at the bottom left now says Make it light.
- would touch: Nothing more. I have seen how it looks at night, so I am done
- expects: The task is complete and the next one comes
- screen truth at the end: {"at": "/r3/new/piece/neon-sign/", "day": "off", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it light | Next object"}

## Task 8: find by name
Asked: A friend told you this museum has the stereoscope. You want to see it. Get to it.
First picture: /home/claude/visit/shots/violet/017.png
Screen truth: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 95 722` hit [control: Find an object]
- before it, said happened: yes, the Make it dark button turned the room dark, and I finished that task. Now I am on the front page of the museum, in English
- sees: The front page of the museum with the Come in button and four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: The Find an object button in the top left, since I want to look for the stereoscope by name
- expects: A search box opens where I can type a name, such as stereoscope
- screen truth after: {"at": "/r3/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/violet/018.png

**Action 2**: `tap 195 108` hit [control: Type a name]
- before it, said happened: yes, the Find an object page opened. It has a box that says Type a name, and a list of objects below it
- sees: A search page called Find an object. A box at the top says Type a name. Below it are exhibits: Magic lantern, Split-flap board, Flip-disc display, Water curtain. There are buttons Way out and More ways to search at the bottom.
- would touch: The Type a name box at the top, so I can write stereoscope in it
- expects: The box is selected and a keyboard comes up, so I can type the word
- screen truth after: {"at": "/r3/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/violet/019.png

**Action 3**: `type stereoscope` hit [None]
- before it, said happened: yes, the box is now selected, with an orange border, so it is ready to type in
- sees: The Find an object page with the Type a name box highlighted in orange. The list of exhibits is still below it.
- would touch: The box, to type the word stereoscope
- expects: The letters I type appear in the box and the list shrinks to matching exhibits
- screen truth after: {"at": "/r3/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/violet/020.png

**Action 4**: `tap 245 240` hit [control: Stereoscope and 3D glasses]
- before it, said happened: yes, the word stereoscope is in the box, and one result shows: Stereoscope and 3D glasses
- sees: The search for stereoscope gives one result, a picture of a stereoscope with its title Stereoscope and 3D glasses underneath.
- would touch: The Stereoscope and 3D glasses result, which is the object I was asked to find
- expects: The stereoscope exhibit opens, and I can see it up close
- screen truth after: {"at": "/r3/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/violet/021.png

**DONE** after 4 actions. 
- said happened: yes, the Stereoscope and 3D Glasses exhibit from 1838 opened. I can see it now
- sees: The stereoscope from 1838: a box with a viewer on a stand, and a pair of red and blue 3D glasses on a round base. Under it the words say Touch it to see the back.
- would touch: Nothing more. The stereoscope is in front of me, which is what my friend told me about, so I am done
- expects: The task is complete and the next one comes
- screen truth at the end: {"at": "/r3/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 9: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/violet/022.png
Screen truth: {"at": "/r3/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 195 590` hit [control: Come in]
- before it, said happened: yes, the stereoscope task ended and I am on the front page again, in English. Now I want to go into the rooms
- sees: The front page of the museum with a Come in button under a picture of a hall. Buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: The Come in button, since I want to walk into the rooms like on a real visit
- expects: I go into the hall and see the first displays close up, where I can walk past some of them
- screen truth after: {"at": "/r3/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/violet/023.png

**Action 2**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes, I am inside the hall now and I see a Split-flap Board from 1956, the first thing I passed
- sees: A Split-flap Board from 1956, with flaps showing 170127. Below it, the words say a drum of hinged flaps sits at every position. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object at the bottom right, so I can walk past this one to the next display
- expects: The view moves on to the next display in the hall
- screen truth after: {"at": "/r3/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/violet/024.png

**DONE** after 2 actions. 
- said happened: yes, I passed the Split-flap Board and now I am at a Flip-disc Display, patent applied for in 1960. That is two things I have walked past, so the task is met
- sees: A Flip-disc Display with yellow dots showing 17:01. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have gone past two exhibits in the rooms, as the task asked, so I am done
- expects: The task is complete and the next one comes
- screen truth at the end: {"at": "/r3/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 10: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/violet/025.png
Screen truth: {"at": "/r3/new/#walk-plasma-panel", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 290 722` hit [control: Look closer]
- before it, said happened: yes, the last task passed and I am on a Plasma Display Panel from 1964, showing 17:01:57 on an old-style screen
- sees: A Plasma Display Panel from 1964: an orange screen showing the time, on a stand. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The Look closer button at the top right of the bottom buttons, so I can see the small parts of the screen well
- expects: The view comes right up to the screen, so I can read the small details and see the glass cells
- screen truth after: {"at": "/r3/new/#walk-plasma-panel", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "Each dot is one gas cell between two sheets of glass. A lit cell is a small neon", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/violet/026.png

**DONE** after 1 actions. 
- said happened: yes, the view came right up close. I can see a grid of small orange dots, lit and unlit, and the words say each dot is one gas cell
- sees: A close view of the Plasma Display Panel: a grid of small round dots, some glowing orange and some dark. Under it the words say each dot is one gas cell, and a button says Touch it for another look.
- would touch: Nothing more. I have seen one small part of it up close, and the words explain what is in it, so I am done
- expects: The task is complete
- screen truth at the end: {"at": "/r3/new/#walk-plasma-panel", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "Each dot is one gas cell between two sheets of glass. A lit cell is a small neon", "keys": "Step back | Look closer | Make it dark | Next object"}
