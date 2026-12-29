# Visitor newt (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/newt/001.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A museum called Museum of Alternative Displays. A 3D hall view with signs on the walls and display stands. A 'Come in' button in the middle, and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: The 'Come in' button, because the page wants me to enter the hall first. I would press Tab to reach it, then Enter.
- expects: Pressing Enter on Come in should take me into the hall, and I should see a focus outline move as I press Tab.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/newt/002.png

**Action 2**: `key Tab` hit [Come in]
- before it, said happened: partly. The first Tab put a 'Skip to content' link at the top left, with an orange outline. I did not expect that, and it hides the page title.
- sees: The same museum page. A dark 'Skip to content' link is in the top left corner with an orange outline around it. The Come in button is not outlined.
- would touch: I would press Tab once more to move past the skip link toward Come in, then press Enter.
- expects: The orange outline should move to Come in, or to the next control after it.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/newt/003.png

**DONE** after 2 actions. 
- said happened: yes. The Tab moved the outline onto Come in, with a clear orange box around it, so I know where I am.
- sees: A museum of alternative displays: flipping boards, number displays, holograms. The hall has stands with old displays, and the page offers Come in, plus Find an object, Choose a hall, Language and About this museum at the bottom. I can enter the hall, look for an object, or choose a hall from a list.
- would touch: I would press Enter on Come in, to enter the hall. That is what this site is for.
- expects: I would like the hall to open for me to walk around.
- screen truth at the end: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has the camera obscura. You want to see it. Get to it.
First picture: /home/claude/visit/shots/newt/004.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab 2` hit [Come in]
- before it, said happened: first look
- sees: The same museum page, with no outline showing anywhere. Come in is in the middle, and four buttons are at the bottom. Find an object has a magnifying glass icon, which probably searches for an item by name.
- would touch: The Find an object button at the bottom left. A search should let me type camera obscura and get to it.
- expects: Pressing Enter on Find an object should open a search box where I can type words.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/newt/005.png

**Action 2**: `key Tab` hit [Find an object]
- before it, said happened: partly. I pressed Tab twice, I expected the outline on Find an object, but it is on Come in. The skip link was probably the first stop. Still, I know where I am.
- sees: The museum page with the outline on Come in. The Find an object button is two steps to the right, in the bottom row.
- would touch: Tab once more to move the outline to Find an object, then Enter.
- expects: The outline should move to the Find an object button at the bottom left.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/newt/006.png

**Action 3**: `key Enter` hit [Type a name]
- before it, said happened: yes. The outline is now on Find an object at the bottom left.
- sees: The Find an object button is outlined in orange. The museum page is behind it, with the hall view and Come in.
- would touch: Enter, to open the search for the camera obscura.
- expects: A search box should open, where I can type a word like camera obscura.
- screen truth after: {"at": "/r6/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/newt/007.png

**Action 4**: `type camera obscura` hit [Type a name]
- before it, said happened: yes. A Find an object page opened, and the Type a name box has the orange outline, so I can type.
- sees: A list of objects with pictures: Magic lantern, Split-flap board, Flip-disc display, Water curtain display, Mechanical television, Kinetic mirror. Each is a card. A search box is at the top, and Way out and More ways to search are at the bottom. I do not see camera obscura yet.
- would touch: Type camera obscura in the box, since that is what my friend told me.
- expects: The list should shrink to show camera obscura, or show nothing if it is not there.
- screen truth after: {"at": "/r6/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/newt/008.png

**Action 5**: `key Tab` hit [Camera obscura]
- before it, said happened: yes. The list now shows one result, Camera obscura, with a picture of a wooden box. That is what I wanted.
- sees: The search box says camera obscura, with a small blue x at its right. Below it is one card titled Camera obscura with a picture. The buttons at the bottom are Way out and More ways to search.
- would touch: I would press Tab to move onto the Camera obscura card, then Enter to open it.
- expects: The orange outline should move from the search box to the card, or to the small x first.
- screen truth after: {"at": "/r6/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/newt/009.png

**Action 6**: `key Enter` hit [CAMERA OBSCURA about 300 BCE 29 of 70 Touch it to see the ba]
- before it, said happened: yes. The outline is on the Camera obscura card now.
- sees: The Camera obscura card is outlined in orange, with its picture and title.
- would touch: Enter, to open the Camera obscura.
- expects: The museum should show me the camera obscura, probably in the 3D hall with a close view of it.
- screen truth after: {"at": "/r6/new/piece/camera-obscura/", "day": "on", "lang": "en", "title": "CAMERA OBSCURA\nabout 300 BCE 29 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/010.png

**DONE** after 6 actions. 
- said happened: yes. The Camera obscura page opened with a 3D model and a description on the right. The title is CAMERA OBSCURA, about 300 BCE.
- sees: A wooden box model with a view of a town, upside down, on a stand. Text on the right says the small hole in the wall makes an upside-down view. At the bottom are Way out, Look closer, Make it dark and Next object. A banner says Touch it to see the back, which I cannot do with a keyboard.
- would touch: I would call this done. I found the camera obscura and it is open.
- expects: Done, since I am looking at the object I searched for.
- screen truth at the end: {"at": "/r6/new/piece/camera-obscura/", "day": "on", "lang": "en", "title": "CAMERA OBSCURA\nabout 300 BCE 29 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 3: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/newt/011.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab 4` hit [Choose a hall]
- before it, said happened: first look
- sees: The museum page in English. Come in is in the middle. At the bottom are four buttons: Find an object, Choose a hall, Language with a globe icon, and About this museum. I need to change the language to Spanish.
- would touch: The Language button, which has a globe icon. I would Tab to it and press Enter.
- expects: Pressing Enter on Language should open a list of languages where I can find Español.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/newt/012.png

**Action 2**: `key Tab` hit [Language]
- before it, said happened: no. The outline is on Choose a hall, not Language. I pressed Tab four times and I expected Language, so I am one step behind. Still, Language is one step to the right.
- sees: The museum page. The orange outline is on Choose a hall, the second button at the bottom. Language is the third button, with a globe icon, just to its right.
- would touch: Tab once more to move the outline onto Language, then Enter.
- expects: The outline should move to the Language button with the globe.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/newt/013.png

**Action 3**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes. The outline is now on Language.
- sees: The Language button with the globe icon has the orange outline. The rest of the museum page is unchanged.
- would touch: Enter, to open the language list.
- expects: A list of languages should open, and I should find Español in it.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/newt/014.png

**Action 4**: `key Tab` hit [Català]
- before it, said happened: yes. The Language list opened, with English, Català, Deutsch, Español and more.
- sees: A Language list with many buttons: Català, Deutsch, English (dark, the one in use now), Español, Esperanto, Français, Italiano, Nederlands, and a Close button at the bottom. A thin orange line runs along the top edge, but no button has an outline. I cannot see where the keyboard is.
- would touch: Español, so the cousin can read it. I have to Tab to it first, and I cannot see the outline yet.
- expects: Tab should move the outline down the list, one button at a time, and I should see it land on Español after a few presses.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/newt/015.png

**Action 5**: `key Tab 3` hit [Español]
- before it, said happened: yes, as expected. The outline is on Català, the first button, and it is in the list order.
- sees: The Language list. Català has the orange outline. Deutsch is to its right, English is below Català and is dark, Español is below Deutsch.
- would touch: Español is two buttons on from Català in reading order, so I press Tab three times to reach it: Deutsch, English, then Español.
- expects: After three Tabs the outline should be on Español.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/newt/016.png

**Action 6**: `key Enter` hit [Idioma]
- before it, said happened: yes. The outline is on Español now.
- sees: The Español button has the orange outline in the right column, second row. English next to it is still dark, which shows the current language.
- would touch: Enter, to switch the whole museum to Spanish.
- expects: The page should switch to Spanish, and I should see Spanish words for the buttons and the title.
- screen truth after: {"at": "/r6/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/newt/017.png

**DONE** after 6 actions. 
- said happened: yes. The whole page is in Spanish now: the title, the subtitle, Entrar, Buscar un objeto, Elegir una sala, Idioma and Sobre este museo. The outline went back to Idioma, so I know where I am.
- sees: The museum page in Spanish. The title reads MUSEO DE PANTALLAS ALTERNATIVAS. The hall and the bottom buttons are in Spanish too.
- would touch: Nothing more. The cousin can use this page now.
- expects: Done.
- screen truth at the end: {"at": "/r6/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 4: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/newt/018.png
Screen truth: {"at": "/r6/new/#walk-swept-volume", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961 54 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key ArrowLeft` hit [nothing]
- before it, said happened: first look
- sees: The Swept-volume display, from 1961, with a round glass dome on a black base. The dome has a spiral figure inside. The right panel says: turn the model all the way round to see the spiral. Buttons at the bottom: Way out, Look closer, Make it dark, Next object. A button at the top says Step up to it.
- would touch: I want to turn the model, so I would try the arrow keys on it. Arrow keys are how I would rotate something with a keyboard.
- expects: Pressing ArrowLeft should turn the display a little so I can see the back.
- screen truth after: {"at": "/r6/new/#walk-swept-volume", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961 54 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/019.png

**Action 2**: `key ArrowLeft 3` hit [nothing]
- before it, said happened: partly. The view moved and now I see the display from the side, with the dome and the spiral. The panel now shows Step back, and it still says Touch it to see the back, which I cannot do with a keyboard. I am not sure yet whether the arrow key turns the object or the view.
- sees: The display seen from a side angle, on a concrete stand with a 6 on it. A sign says Touch it to see the back. The buttons are Step back, Look closer, Make it dark, Next object.
- would touch: I would press ArrowLeft a few more times, to turn the display round and see the back.
- expects: The display should keep turning, and then I should see the back, with the spiral and the back panel.
- screen truth after: {"at": "/r6/new/#walk-swept-volume", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961 54 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/020.png

**Action 3**: `key ArrowLeft 4` hit [nothing]
- before it, said happened: partly. The arrow keys move my view around the display, not the display itself. Now I see it from another side, with the spiral and the portraits on the walls behind it. I still do not see the back, and the sign still says Touch it to see the back.
- sees: The display from another angle. A portrait of a woman and a man are seen through the dome. The stand has the 6 on it. The same buttons at the bottom: Step back, Look closer, Make it dark, Next object.
- would touch: I will keep going round with ArrowLeft until I come to the back of the display.
- expects: After a few more presses the view should be the back of the display.
- screen truth after: {"at": "/r6/new/#walk-swept-volume", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961 54 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/021.png

**DONE** after 3 actions. 
- said happened: yes. The hint now says Touch it to see the front, which tells me I am on the back of the display. I can see the spiral from behind, through the dome, and the neighbouring displays in the next row.
- sees: The back of the swept-volume display, with its dome and the spiral visible inside. Other displays stand behind it, and the hall wall with portraits is on the left. The buttons at the bottom are still Step back, Look closer, Make it dark and Next object.
- would touch: Nothing more. I found the back, which is what I wanted.
- expects: Done.
- screen truth at the end: {"at": "/r6/new/#walk-swept-volume", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961 54 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 5: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/newt/022.png
Screen truth: {"at": "/r6/new/piece/plasma-panel/", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964 18 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab 4` hit [Look closer]
- before it, said happened: first look, and I am confused. The task says to go to the one after the one I just saw, but this screen shows the Plasma display panel, number 18 of 70, not the swept-volume display.
- sees: The Plasma display panel from 1964: a classroom computer terminal with an orange glowing screen that shows a clock. On the right is the description. At the bottom: Way out, Look closer, Make it dark, and Next object, which is the dark button on the right.
- would touch: Next object, the dark button at the bottom right, because the task asks for the object that comes next. I would Tab to it.
- expects: Next object should take me to the following object in the museum, number 19 of 70 or so.
- screen truth after: {"at": "/r6/new/piece/plasma-panel/", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964 18 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/023.png

**Action 2**: `key Tab 2` hit [Next object]
- before it, said happened: no. I expected the outline on Next object, but it is on Look closer, the second button. The clock on the screen has changed, so the page is live. I need two more Tabs for Next object.
- sees: The plasma panel. The outline is on Look closer, at the bottom left. Make it dark is next to it, and Next object is at the right end of the row.
- would touch: Next object. I will Tab twice more to reach it.
- expects: After two Tabs the outline should be on Next object.
- screen truth after: {"at": "/r6/new/piece/plasma-panel/", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964 18 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/024.png

**Action 3**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is on Next object at the bottom right.
- sees: The Next object button is outlined in orange, in the bottom right corner, next to Make it dark. The plasma panel is still on screen.
- would touch: Enter, to go to the next object.
- expects: The page should show the next object, with a different title and a number one higher than 18.
- screen truth after: {"at": "/r6/new/piece/field-emission/", "day": "on", "lang": "en", "title": "FIELD EMISSION DISPLAY\n1991 19 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/025.png

**DONE** after 3 actions. 
- said happened: partly. I pressed Next object and now the Field emission display is on screen, 1991, number 19 of 70. It is the one after the plasma panel, but the plasma panel was not the one I was asked about before. The Next object button stayed in the same place and worked.
- sees: The Field emission display: a glass box with rows of tiny pins and a grid, with three small portraits on top. The title is orange, the description is on the right. At the bottom: Way out, Look closer, Make it dark, Next object, which has the outline.
- would touch: I would call this done, since I am on the object that comes after the one I saw. I am not sure it is the one the test meant, so I would say so.
- expects: Done, with the note that the object before this one was the plasma panel.
- screen truth at the end: {"at": "/r6/new/piece/field-emission/", "day": "on", "lang": "en", "title": "FIELD EMISSION DISPLAY\n1991 19 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 6: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/newt/026.png
Screen truth: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab 2` hit [Come in]
- before it, said happened: first look. The page is back at the entrance and in English, which surprised me since I had chosen Spanish. Still, the task is to walk through the rooms.
- sees: The museum entrance in English, with Come in in the middle and four buttons at the bottom.
- would touch: Come in, so I can walk into the rooms. I would Tab to it and press Enter.
- expects: Enter on Come in should put me into the hall, where I can walk forward with arrow keys or the Come in and Next keys.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/newt/027.png

**Action 2**: `key Enter` hit [SPLIT-FLAP BOARD 1956 1 of 70 Step up to it Way out Look clo]
- before it, said happened: yes. The outline is on Come in.
- sees: The Come in button is outlined in orange in the middle of the hall view. The hall stretches ahead with displays on both sides.
- would touch: Enter, to come into the hall.
- expects: The view should move into the hall, and I should be able to walk past the displays.
- screen truth after: {"at": "/r6/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/028.png

**Action 3**: `key Tab 4` hit [Make it dark]
- before it, said happened: yes, I am in. Coming in did not give me a walk through the hall. It put me straight at the first object, the Split-flap board from 1956, number 1 of 70, with a button at the top that says Step up to it. I cannot see where the keyboard focus is.
- sees: The split-flap board: a black case with white numbers showing 18:45:55 on flaps, on a stand. The right panel describes it. At the bottom: Way out, Look closer, Make it dark, and Next object. Nothing is outlined.
- would touch: Next object, so I can pass more things in the hall. I would Tab to it.
- expects: After a few Tabs the outline should be on Next object, and Enter should move me to the next object.
- screen truth after: {"at": "/r6/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/029.png

**Action 4**: `key Tab` hit [Next object]
- before it, said happened: partly. The outline is on Make it dark, the third button, not Next object. The board's numbers have changed. One more Tab should reach Next object.
- sees: The split-flap board. Make it dark has the orange outline. Next object is the last button at the right.
- would touch: Tab once more to Next object, then Enter.
- expects: The outline should move to Next object.
- screen truth after: {"at": "/r6/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/030.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is on Next object.
- sees: Next object is outlined in orange at the bottom right. The split-flap board is still in view.
- would touch: Enter, to move on to the next object and walk past it.
- expects: The next object should appear with its number 2 of 70.
- screen truth after: {"at": "/r6/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/031.png

**DONE** after 5 actions. 
- said happened: yes. The Flip-disc display, number 2 of 70, is on screen now. I have gone past two things: the split-flap board and this one. The outline stayed on Next object, so I can keep going.
- sees: The flip-disc display showing 19:46 in yellow dots on a black board, with a portrait next to it. The right panel describes it. Next object still has the outline at the bottom right.
- would touch: Nothing more. I walked past two things, as the task asked.
- expects: Done.
- screen truth at the end: {"at": "/r6/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 7: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/newt/032.png
Screen truth: {"at": "/r6/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Shift+Tab` hit [Who made it, and more]
- before it, said happened: first look
- sees: The Vector display from 1951, a green-screen monitor with a clock drawn on it and knobs on the side. The right panel describes it. At the bottom: Way out, Look closer, Make it dark, and Next object. I want the night view, so I need Make it dark.
- would touch: Make it dark, the third button. Last time I pressed Next object, so the outline should still be on it, and Shift+Tab should move me back one to Make it dark.
- expects: Shift+Tab should move the outline to Make it dark, the button just before Next object.
- screen truth after: {"at": "/r6/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/033.png

**Action 2**: `key Tab` hit [nothing]
- before it, said happened: no. Shift+Tab did not go to Make it dark. The panel on the right scrolled, and the outline is now on a button called Who made it, and more, at the end of the description. So my focus was not where I thought it was.
- sees: The vector display, with the right panel scrolled down to its end. The button Who made it, and more has the orange outline. The bottom bar still shows Way out, Look closer, Make it dark, and Next object, which I cannot see outlined.
- would touch: Make it dark. I need to get the outline back down to the bottom bar, so I would press Tab and see where it goes.
- expects: Tab should move on from this button to the next control, probably in the bottom bar, perhaps Way out first.
- screen truth after: {"at": "/r6/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/034.png

**Action 3**: `key Tab` hit [Skip to content]
- before it, said happened: no. The outline has gone. I cannot see it on any button now, not on Make it dark, not on Next object, not on Who made it. I do not know where the keyboard is.
- sees: The vector display, same as before. The right panel is still scrolled to the bottom, the Who made it, and more button has no outline. The bottom bar shows Way out, Look closer, Make it dark and Next object, with none outlined.
- would touch: I would press Tab again and look for the outline, because I cannot tell where I am.
- expects: The outline should show up on one of the buttons in the bottom bar.
- screen truth after: {"at": "/r6/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/035.png

**Action 4**: `key Tab 4` hit [Make it dark]
- before it, said happened: partly. The outline came back, but on Skip to content at the top left. The Tab went round to the top of the page. I can see it now, so I can go on.
- sees: The vector display. Skip to content is at the top left with the orange outline. Step up to it is next to it. In the bottom bar, Way out, Look closer, Make it dark and Next object, with none outlined.
- would touch: Make it dark. I will Tab forward past Step up to it, Way out and Look closer.
- expects: After a few Tabs the outline should land on Make it dark.
- screen truth after: {"at": "/r6/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/036.png

**Action 5**: `key Enter` hit [Make it light]
- before it, said happened: yes. The outline is on Make it dark.
- sees: Make it dark, with the orange outline in the bottom bar, third button. The vector display behind it is lit as in the daylight.
- would touch: Enter, to see the display at night.
- expects: The hall should go dark, and the display should show only its glowing lines.
- screen truth after: {"at": "/r6/new/#walk-vector-display", "day": "off", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/newt/037.png

**DONE** after 5 actions. 
- said happened: yes. The hall is dark now, and the button has changed to Make it light. The vector display shows its green clock and bright lines, and the rest of the display is dim.
- sees: The vector display at night. The screen glows green with the clock. The room is dark blue-black. The button now reads Make it light, with the outline still on it.
- would touch: Nothing more. I can see how it looks at night, which is what I wanted.
- expects: Done.
- screen truth at the end: {"at": "/r6/new/#walk-vector-display", "day": "off", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 8: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/newt/038.png
Screen truth: {"at": "/r6/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look. The screen now shows the Magic lantern, number 31 of 70, not the vector display. I did not expect that, and I cannot see where the keyboard focus is.
- sees: The magic lantern: a lamp in a black box with a chimney, a painted glass slide on a frame, and a table. The bottom bar has Way out, Look closer, Make it dark and Next object. Nothing is outlined.
- would touch: Way out, which is the first button at the bottom left. It should take me back to the front page. I will Tab to it.
- expects: Tab should put the outline on Skip to content or Step up to it first, and then on Way out.
- screen truth after: {"at": "/r6/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/039.png

**Action 2**: `key Tab 2` hit [Way out]
- before it, said happened: yes, the outline is on Skip to content at the top left, as I expected for the first Tab. I can see it.
- sees: Skip to content has the orange outline at the top left. Step up to it is beside it, and Way out is at the bottom left.
- would touch: Way out, two Tabs on, so I press Tab twice.
- expects: The outline should land on Way out.
- screen truth after: {"at": "/r6/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/040.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is on Way out at the bottom left.
- sees: Way out is outlined in orange, with the magic lantern still behind it.
- would touch: Enter, to go back out to the front page.
- expects: The front page of the museum should come back, with the title and Come in.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/newt/041.png

**DONE** after 3 actions. 
- said happened: yes. I am back on the front page, the same as the first picture I saw, with the title outlined this time.
- sees: The front page, the Museum of Alternative Displays, with the title outlined in orange. Come in is in the middle, with the four buttons at the bottom.
- would touch: Nothing more. This is the front page again.
- expects: Done.
- screen truth at the end: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 9: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/newt/042.png
Screen truth: {"at": "/r6/new/#walk-flip-disc", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab 3` hit [Way out]
- before it, said happened: first look. This is the Flip-disc display, number 2 of 70, which I already passed earlier. I cannot see any focus outline.
- sees: The flip-disc display with 16:49 in yellow dots. The bottom bar has Way out at the left, Look closer, Make it dark and Next object. A Step up to it button is at the top.
- would touch: Way out, the first button at the bottom left, which takes me out of the halls. I will Tab to it.
- expects: Tab should go to Skip to content first, then Step up to it, and then Way out.
- screen truth after: {"at": "/r6/new/#walk-flip-disc", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/043.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is on Way out at the bottom left, the first try landed right.
- sees: Way out is outlined in orange at the bottom left. The flip-disc display is still on screen.
- would touch: Enter, to leave the halls.
- expects: The front page of the museum should come back.
- screen truth after: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/newt/044.png

**DONE** after 2 actions. 
- said happened: yes. I am out of the halls and back on the front page.
- sees: The front page of the museum with the title outlined. Come in and the four buttons are at the bottom.
- would touch: Nothing more. I have left the halls.
- expects: Done.
- screen truth at the end: {"at": "/r6/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 10: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/newt/045.png
Screen truth: {"at": "/r6/new/piece/news-zipper/", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928 20 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab 4` hit [Look closer]
- before it, said happened: first look
- sees: The Moving-letter news sign from 1928, a box with a glowing letter band on a stand. A text on the right describes it. At the bottom: Way out, Look closer, Make it dark, Next object. The sign says Touch it to see the back.
- would touch: Look closer, the second button at the bottom. It should bring me nose-to-the-glass to see the letters and the bulbs.
- expects: Enter on Look closer should zoom me in close to the sign.
- screen truth after: {"at": "/r6/new/piece/news-zipper/", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928 20 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/046.png

**Action 2**: `key Enter` hit [Another look]
- before it, said happened: yes. The outline is on Look closer, and the sign's letters now show a time, 18:51.
- sees: Look closer has the orange outline. The sign is still at normal distance, with its letters glowing on the band.
- would touch: Enter, to move in close and see the bulbs and letters.
- expects: The view should move close to the sign, so that the bulbs are easy to see.
- screen truth after: {"at": "/r6/new/piece/news-zipper/", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928 20 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Metal letters ride under a row of brushes. Where metal touches a brush, one lamp", "keys": "Step back | Another look | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/newt/047.png

**DONE** after 2 actions. 
- said happened: yes. The view moved close in. I can see the metal letters running under a row of brushes, with a description line above the text.
- sees: A close view of the sign's inner mechanism: letters on a track under orange brushes, with a dark arm above. The buttons are Step back, Another look, Make it dark and Next object. The one with the outline is Another look.
- would touch: Nothing more. I looked closely at a small part of it and I can see what is inside, which is what the task asked.
- expects: Done.
- screen truth at the end: {"at": "/r6/new/piece/news-zipper/", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928 20 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "Metal letters ride under a row of brushes. Where metal touches a brush, one lamp", "keys": "Step back | Another look | Make it dark | Next object"}
