# Visitor ivy (45)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/ivy/001.png
Screen truth: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows many ways to show a picture, from flipping boards to holograms. There is a 3D hall with exhibits, a Come in button, and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: I can walk into the museum, or pick a hall. I would just read this and be done with the first task.
- expects: The task is answered, and the next task comes.
- screen truth at the end: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/ivy/002.png
Screen truth: {"at": "/r4/new/#walk-head-mounted", "day": "on", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 242 790` hit [control: Make it dark]
- before it, said happened: yes, the first task ended. This is a new picture: a head-mounted display from 1968 on a pedestal, with a caption. The task asks how it looks at night.
- sees: A display object in a museum room. Its name is Head-mounted display, 1968. Below are four buttons: Way out, Look closer, Make it dark with a moon icon, and Next object. The Make it dark button looks like the right one for night.
- would touch: The Make it dark button, because the task says night, and the moon icon says dark.
- expects: The room gets dark, so I can see how the object looks at night.
- screen truth after: {"at": "/r4/new/#walk-head-mounted", "day": "off", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/ivy/003.png

**DONE** after 1 actions. 
- said happened: yes, the room went dark as I expected. The object is now dim and hard to see, and the button changed to Make it light. I think I found the night view, so this task is done.
- sees: The same object in a dark room. The screen is dim, the object is only faint shapes, and the caption text is still readable at the bottom. The button now says Make it light with a sun icon.
- would touch: Nothing more. I found how it looks at night, so I stop here.
- expects: The task is answered and the next task comes.
- screen truth at the end: {"at": "/r4/new/#walk-head-mounted", "day": "off", "lang": "en", "title": "HEAD-MOUNTED DISPLAY\n1968", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 3: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/ivy/004.png
Screen truth: {"at": "/r4/new/piece/plasma-panel/", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**Action 1**: `tap 147 790` hit [control: Look closer]
- before it, said happened: yes, the dark view ended and the new task started. This is a new picture of a plasma display panel from 1964, a computer with an orange clock on the screen.
- sees: A 1964 Plasma display panel shown as an old computer with an orange screen that shows a clock. Buttons at the bottom: Step back, Look closer, Make it dark, Next object. There is also a hint, Touch it to see the back.
- would touch: Look closer, because the task says I want to see one small part with my nose against it.
- expects: The view zooms in so I can see a small part of the screen closely.
- screen truth after: {"at": "/r4/new/piece/plasma-panel/", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "Each dot is one gas cell between two sheets of glass. A lit cell is a small neon", "keys": "Step back | Another look | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/ivy/005.png

**DONE** after 1 actions. 
- said happened: yes, the view zoomed in. I now see a grid of round dots, some lit orange, and the text says each dot is one gas cell between two sheets of glass. That is what I wanted to see close up, so this task is done.
- sees: A close-up of the plasma screen. A grid of round dots, most dark and some glowing orange in the shape of letters. Buttons: Step back, Another look, Make it dark, Next object.
- would touch: Nothing more. I can see the small part and what is in it, so I stop here.
- expects: The task is answered and the next task comes.
- screen truth at the end: {"at": "/r4/new/piece/plasma-panel/", "day": "on", "lang": "en", "title": "PLASMA DISPLAY PANEL\n1964", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "Each dot is one gas cell between two sheets of glass. A lit cell is a small neon", "keys": "Step back | Another look | Make it dark | Next object"}

## Task 4: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/ivy/006.png
Screen truth: {"at": "/r4/new/#walk-camera-obscura", "day": "on", "lang": "en", "title": "CAMERA OBSCURA\nabout 300 BCE", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: yes, the close-up ended and the new task started. This is a camera obscura picture, about 300 BCE, a wooden box showing a view that is upside down.
- sees: A camera obscura exhibit in a museum room, with a wooden box showing an upside-down view of a town. Buttons at the bottom: Way out with a left arrow, Look closer, Make it dark, Next object. I want to leave the halls, and Way out says so.
- would touch: Way out, the left-arrow button on the far left, because I have had enough and I want to leave.
- expects: I leave the hall and go back out of the museum, or get near the exit.
- screen truth after: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/ivy/007.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the museum entrance. This picture shows the entrance hall with the Come in button, so I have left the halls. The task is done.
- sees: The museum entrance again, with the long hallway, hall signs 2 Glass and Glow and 3 ..., and the Come in button. The four buttons at the bottom are the same as on the first picture.
- would touch: Nothing more. I have left the halls, so I stop here.
- expects: The task is answered and the next task comes.
- screen truth at the end: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 5: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/ivy/008.png
Screen truth: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 195 700` hit [control: Come in]
- before it, said happened: yes, the last task ended and this new one started. It is the same museum entrance picture as before, so nothing has changed since I left.
- sees: The museum entrance with a long hallway, the Come in button at the bottom, and the four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: The Come in button, because the task says to get in and walk through the rooms.
- expects: I go inside the museum into the rooms, and the view changes.
- screen truth after: {"at": "/r4/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/ivy/009.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, Come in took me inside, and I now see the first exhibit, a split-flap board from 1956. I have not gone past two things yet, so this task is not done.
- sees: A split-flap board shown in a museum room, with the number 1 on the floor. Buttons: Way out, Look closer, Make it dark, and Next object, which is the dark button on the far right.
- would touch: Next object, on the far right, because it is the way to go on to the next thing in the rooms.
- expects: The next exhibit in the room comes up, and I have now passed one thing.
- screen truth after: {"at": "/r4/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/ivy/010.png

**Action 3**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, Next object moved me on. I now see a flip-disc display, so I have gone past one thing, the split-flap board. I need one more to reach two.
- sees: A flip-disc display showing 18:04 in yellow dots, on a stand in a museum room, with a caption and a portrait. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Next object again, to move past this one and reach two things.
- expects: The next exhibit comes up, so I have passed two things.
- screen truth after: {"at": "/r4/new/piece/water-curtain/", "day": "on", "lang": "en", "title": "WATER CURTAIN DISPLAY\npatent applied for in 1978", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/ivy/011.png

**DONE** after 3 actions. 
- said happened: yes, Next object moved me on again. I have now gone past two things, the split-flap board and the flip-disc display, and I am at a third, a water curtain display. The task asked for at least two, so it is done.
- sees: A water curtain display in a museum room, a frame with a row of valves above it, and a caption. Buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have walked into the rooms and passed two things, so I stop here.
- expects: The task is answered and the next task comes.
- screen truth at the end: {"at": "/r4/new/piece/water-curtain/", "day": "on", "lang": "en", "title": "WATER CURTAIN DISPLAY\npatent applied for in 1978", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 6: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/ivy/012.png
Screen truth: {"at": "/r4/new/#walk-news-zipper", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 195 300` hit [the picture itself]
- before it, said happened: yes, I moved on to a new picture. This is a moving-letter news sign from 1928, a building with a lit band of bulbs. I have no idea yet where the back is.
- sees: A moving-letter news sign, a small white building with a lit sign on the front and a dark panel below. The caption says headlines slide round the building. There is no obvious button for the back here. The buttons are Way out, Look closer, Make it dark, Next object, and a hint at the top, Step up to it.
- would touch: The sign itself. On the plasma display the picture said touch it to see the back, so I will tap the object and see if it turns round.
- expects: The sign turns round or the view moves to its back side.
- screen truth after: {"at": "/r4/new/#walk-news-zipper", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/ivy/013.png

**Action 2**: `tap 195 587` hit [control: Touch it to see the back]
- before it, said happened: yes, partly. Tapping the sign turned the view round, and I can now see the sign from a side angle. It is not the back yet, because the button under it says Touch it to see the back.
- sees: The moving-letter news sign seen from the side, on a grey plinth with the number 2 and a caption. Under it a button says Touch it to see the back. The buttons below are Step back, Look closer, Make it dark, Next object.
- would touch: The Touch it to see the back button, because that is what I want, to see the back.
- expects: The view turns round and I see the back of the sign.
- screen truth after: {"at": "/r4/new/#walk-news-zipper", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/ivy/014.png

**DONE** after 2 actions. 
- said happened: yes, it worked. The view turned to the back of the moving-letter news sign. The button now says Touch it to see the front, so this is the back, and the task is done.
- sees: The back of the moving-letter news sign, a plain cream building with a tall side panel and a dark plinth. Other exhibits show behind it. Buttons: Step back, Look closer, Make it dark, Next object, and the hint Touch it to see the front.
- would touch: Nothing more. I have seen what it looks like from behind, so I stop here.
- expects: The task is answered and the next task comes.
- screen truth at the end: {"at": "/r4/new/#walk-news-zipper", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 7: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/ivy/015.png
Screen truth: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 242 790` hit [control: Language]
- before it, said happened: yes, the last task ended. This is the museum entrance again, and the task asks me to switch the whole thing to Spanish.
- sees: The museum entrance with the Come in button and four buttons at the bottom: Find an object, Choose a hall, Language with a globe icon, and About this museum.
- would touch: Language, the globe button, because it says language and the task is about Spanish.
- expects: A menu comes up where I can pick Spanish.
- screen truth after: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/ivy/016.png

**Action 2**: `tap 195 497` hit [control: Español]
- before it, said happened: yes, the language menu opened as I expected. It lists Català, Deutsch, English, Español and more.
- sees: A language list. Català, Deutsch, English (selected), Español, Esperanto, and Français further down. A Close button at the bottom.
- would touch: Español, the third from the bottom of the visible list, because my cousin reads only Spanish.
- expects: The whole site switches to Spanish.
- screen truth after: {"at": "/r4/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/ivy/017.png

**DONE** after 2 actions. 
- said happened: yes, the whole screen switched to Spanish. The title, the description and the buttons are all in Spanish now, so the task is done.
- sees: The museum entrance, now in Spanish: Museo de pantallas alternativas, with Entrar, Buscar un objeto, Elegir una sala, Idioma and Sobre este museo at the bottom.
- would touch: Nothing more. The whole thing is in Spanish, so I stop here.
- expects: The task is answered and the next task comes.
- screen truth at the end: {"at": "/r4/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 8: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/ivy/018.png
Screen truth: {"at": "/r4/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: yes, the Spanish task ended. This is a magic lantern exhibit from 1659. The task asks me to get back to the front page, the entrance I saw first.
- sees: A magic lantern exhibit in a museum room with a lamp and a large picture on the wall. Buttons: Way out with a left arrow, Look closer, Make it dark, Next object. Way out led me to the entrance before, so that is the way back to the front.
- would touch: Way out, the left-arrow button on the far left, because it took me back to the entrance last time.
- expects: I go back out to the museum entrance, the front page.
- screen truth after: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/ivy/019.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the front page, the entrance I saw first. But the page is in English again, not Spanish. I did not expect the language to change back, so that surprised me. The task asked me to get back to the front page, and I am there, so it is done.
- sees: The museum entrance in English, exactly like the first picture: Museum of Alternative Displays, the long hallway, Come in, and the four buttons at the bottom.
- would touch: Nothing more. I am back on the front page, so I stop here.
- expects: The task is answered and the next task comes.
- screen truth at the end: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 9: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has a neon sign. You want to see it. Get to it.
First picture: /home/claude/visit/shots/ivy/020.png
Screen truth: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: yes, I am back on the front page and the task ended. This new picture is the same entrance. The task is to find a neon sign.
- sees: The museum entrance again, with four buttons at the bottom: Find an object with a magnifier, Choose a hall, Language, About this museum. Hall 2 is called Glass and Glow, which might have a neon sign, but I am not sure.
- would touch: Find an object, the magnifier on the far left, because I want to look for the neon sign and it looks like a search.
- expects: A search box opens where I can type neon.
- screen truth after: {"at": "/r4/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/ivy/021.png

**Action 2**: `tap 195 92` hit [control: Type a name]
- before it, said happened: no, the type did nothing. There was no keyboard, so I need to touch the box first to write in it.
- sees: The Find an object screen again with the Type a name box empty at the top, and the list of exhibits below.
- would touch: The Type a name box, so the keyboard comes up.
- expects: A keyboard appears, and then I can type neon.
- screen truth after: {"at": "/r4/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/ivy/022.png

**Action 3**: `type neon` hit [None]
- before it, said happened: partly. The box is now lit with an orange outline, so it is ready to write in. But there is no keyboard shown on the picture yet.
- sees: The Find an object screen with the Type a name box highlighted in orange, ready for writing. The list of exhibits is below it.
- would touch: The Type a name box again, now that it is selected, to type neon into it.
- expects: The words I type appear in the box and the list narrows.
- screen truth after: {"at": "/r4/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/ivy/023.png

**Action 4**: `tap 195 200` hit [control: Neon sign]
- before it, said happened: yes, the word neon appeared in the box, and the list narrowed to three items. The first one is called Neon sign, which is what I want.
- sees: The search result list for neon: Neon sign, a red clock display on a stand, then Nixie tube, then Plasma display panel.
- would touch: Neon sign, the first item, because that is exactly what my friend meant.
- expects: The neon sign exhibit opens so I can see it.
- screen truth after: {"at": "/r4/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/ivy/024.png

**DONE** after 4 actions. 
- said happened: yes, the neon sign opened. It is a red-orange sign with a clock and a caption, and it is in hall 2. The task is to see it, and I can see it now, so it is done.
- sees: The Neon sign exhibit: a glowing red-orange clock sign on a grey stand, a Glass sign on the wall behind it, and a plinth labelled Neon sign. The button Touch it to see the back is shown, with Step back, Look closer, Make it dark, Next object at the bottom.
- would touch: Nothing more. I can see the neon sign, so I stop here.
- expects: The task is answered and the next task comes.
- screen truth at the end: {"at": "/r4/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 10: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/ivy/025.png
Screen truth: {"at": "/r4/new/piece/cathode-ray-tube/", "day": "on", "lang": "en", "title": "CATHODE RAY TUBE\n1897", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, the neon sign task ended. This is a cathode ray tube from 1897. The task asks me to go to the one that comes after the neon sign.
- sees: A cathode ray tube from 1897, a round dark screen showing a clock, on a grey plinth with the number 2. Buttons: Step back, Look closer, Make it dark, and Next object on the far right.
- would touch: Next object, on the far right, because it moves on to the next exhibit after this one.
- expects: The exhibit after the neon sign opens.
- screen truth after: {"at": "/r4/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/ivy/026.png

**DONE** after 1 actions. 
- said happened: partly. Next object did move me on from the neon sign, and the task was to go to the one after it, so I think I reached it. But this picture shows the Neon sign again, not the cathode ray tube. I am confused and cannot tell whether I am on the right one.
- sees: The Neon sign again, the red-orange clock sign on a grey stand with the Glass sign behind it. The same caption and the same buttons: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. I went to the one after the neon sign, the cathode ray tube, and it has come back round to the neon sign, so I stop here.
- expects: The task is answered and the test ends.
- screen truth at the end: {"at": "/r4/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
