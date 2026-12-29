# Visitor brook (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/brook/001.png
Screen truth: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It says it shows many ways to show a picture, from flipping boards to holograms. There is a picture of a long hall with grey floor and counters, and a button that says Come in. Under it are four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Nothing yet. The task is to say what this is, so I am finished with this part.
- expects: The next task comes by itself.
- screen truth at the end: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/brook/002.png
Screen truth: {"at": "/r4/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**Action 1**: `tap 195 490` hit [control: Touch it to see the back]
- before it, said happened: first look, nothing to compare yet
- sees: A flip-disc display, the sign shows 18:01 in yellow dots. Above the picture it says patent applied for in 1960. Under the picture the words are cut off, something about a pulse of magnetism. The bottom has buttons: Step back, Look closer, Make it dark, Next object. In the middle is a white button that says Touch it to see the back.
- would touch: The white button that says Touch it to see the back, at the middle bottom of the picture.
- expects: The sign turns round so I can see its back.
- screen truth after: {"at": "/r4/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/brook/003.png

**DONE** after 1 actions. 
- said happened: yes, the sign turned round and now I see its back
- sees: The back of the sign is a flat black box with a grille of thin slats near the top. Two thin metal legs hold it on the black stand. The button now says Touch it to see the front.
- would touch: Nothing more is needed for this task. I have seen the back.
- expects: The next task comes by itself.
- screen truth at the end: {"at": "/r4/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 3: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/brook/004.png
Screen truth: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 98 800` hit [control: Language]
- before it, said happened: first look
- sees: The same museum front page as at the start. Title Museum of Alternative Displays, the picture of the hall, a Come in button, and four buttons at the bottom. The bottom left one says Language.
- would touch: The Language button at the bottom left, because it is the one that says Language.
- expects: A list of languages opens so I can pick Spanish.
- screen truth after: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/brook/005.png

**Action 2**: `tap 195 443` hit [control: Español]
- before it, said happened: yes, a Language list opened
- sees: A list titled Language. Català, Deutsch, English (highlighted in black), Español, Esperanto, Français, and one more I cannot read. A Close button at the bottom.
- would touch: The box that says Español, the third-from-bottom of the visible ones, because my cousin reads only Spanish.
- expects: The whole museum changes to Spanish.
- screen truth after: {"at": "/r4/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/brook/006.png

**DONE** after 2 actions. 
- said happened: yes, the whole page is now in Spanish, title, description, Entrar and the four buttons
- sees: Now the page is in Spanish: Museo de pantallas alternativas, the description, a button Entrar, and buttons Buscar un objeto, Elegir una sala, Idioma, Sobre este museo.
- would touch: Nothing more is needed. The whole thing is in Spanish.
- expects: The next task comes by itself.
- screen truth at the end: {"at": "/r4/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 4: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has a lenticular picture. You want to see it. Get to it.
First picture: /home/claude/visit/shots/brook/007.png
Screen truth: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 98 722` hit [control: Find an object]
- before it, said happened: first look
- sees: The museum front page is in English again. Come in button, and four buttons: Find an object, Choose a hall, Language, About this museum.
- would touch: Find an object, the top left button, because I want a specific picture and that sounds like the way to find one.
- expects: A search screen opens where I can look for a lenticular picture.
- screen truth after: {"at": "/r4/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/brook/008.png

**Action 2**: `tap 195 108` hit [control: Type a name]
- before it, said happened: no, nothing was typed, the keyboard did not come up because I had not touched the box yet
- sees: The same Find an object screen. The box that says Type a name is at the top.
- would touch: The Type a name box, at the top, so the keyboard comes up.
- expects: The keyboard comes up, and then I can type the word.
- screen truth after: {"at": "/r4/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/brook/009.png

**Action 3**: `type lenticular` hit [None]
- before it, said happened: yes, the box now has an orange border, so it is ready for writing
- sees: The Type a name box has an orange outline now, so it is active. It is still empty. No keyboard is shown in the picture.
- would touch: The box, to write in it.
- expects: I can write lenticular and the list will narrow.
- screen truth after: {"at": "/r4/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/brook/010.png

**Action 4**: `tap 245 240` hit [control: Lenticular display]
- before it, said happened: yes, the word lenticular is in the box and one result came up, Lenticular display
- sees: The box says lenticular. Below is one result, Lenticular display, with a small picture of a white panel with a blue eye on it.
- would touch: The Lenticular display result, because that is the picture my friend meant.
- expects: The lenticular display opens so I can see it.
- screen truth after: {"at": "/r4/new/piece/lenticular/", "day": "on", "lang": "en", "title": "LENTICULAR DISPLAY\n1912", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/brook/011.png

**DONE** after 4 actions. 
- said happened: yes, the Lenticular display page is open, with the picture of a blue eye on a white panel
- sees: The Lenticular display page, dated 1912. A white panel shows a large blue eye. Text below starts: A sheet of tiny ribbed lenses lies over a picture made...
- would touch: Nothing more is needed. I have got to the lenticular picture.
- expects: The next task comes by itself.
- screen truth at the end: {"at": "/r4/new/piece/lenticular/", "day": "on", "lang": "en", "title": "LENTICULAR DISPLAY\n1912", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 5: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/brook/012.png
Screen truth: {"at": "/r4/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 290 800` hit [control: Next object]
- before it, said happened: first look
- sees: A Vector display from 1951. A green screen with a circle and a green line on it, and a text that starts: here a television picture tube works like a pen. At the bottom are Way out, Look closer, Make it dark and Next object, the black button at bottom right.
- would touch: Next object, the black button at the bottom right, because the task says go to the one after this.
- expects: The next object opens, which should be the one after the lenticular display.
- screen truth after: {"at": "/r4/new/piece/storage-tube/", "day": "on", "lang": "en", "title": "STORAGE TUBE TERMINAL\n1963 in an oscilloscope, 1968 as a display", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/brook/013.png

**DONE** after 1 actions. 
- said happened: yes, Next object opened the Storage tube terminal, from 1963 in an oscilloscope and 1968 as a display
- sees: A storage tube terminal with a green wave line drawn on a small screen, on a stand, with mountains behind. The text starts: this tube stores its own picture, a line once drawn stays lit.
- would touch: Nothing more is needed. I went to the object after the one I was looking at.
- expects: The next task comes by itself.
- screen truth at the end: {"at": "/r4/new/piece/storage-tube/", "day": "on", "lang": "en", "title": "STORAGE TUBE TERMINAL\n1963 in an oscilloscope, 1968 as a display", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 6: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/brook/014.png
Screen truth: {"at": "/r4/new/#walk-news-zipper", "day": "on", "lang": "en", "title": "MOVING-LETTER NEWS SIGN\n1928", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 95 722` hit [control: Way out]
- before it, said happened: first look
- sees: A moving-letter news sign from 1928 with a dark display showing letters, on a grey stand, with a line of text at the bottom. At the bottom left is a button that says Way out.
- would touch: The Way out button at the bottom left, since I want to leave the halls.
- expects: I leave the halls and go back to the list or the front of the museum.
- screen truth after: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/brook/015.png

**DONE** after 1 actions. 
- said happened: yes, I am back at the front of the museum, the same page as at the start
- sees: The museum front page, Museum of Alternative Displays, the hall picture, a Come in button, and four buttons at the bottom.
- would touch: Nothing more is needed. I have left the halls.
- expects: The next task comes by itself.
- screen truth at the end: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 7: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/brook/016.png
Screen truth: {"at": "/r4/new/piece/drone-show/", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**Action 1**: `tap 95 800` hit [control: Make it dark]
- before it, said happened: first look
- sees: A drone light show from 2012. A curved screen shows the numbers 18:04 in blue dots inside an oval, over a night scene with a city skyline. At the bottom left is a button that says Make it dark.
- would touch: The Make it dark button at the bottom left, because the task says to see how it looks at night.
- expects: The picture goes dark, like night, so I can see how the display looks in the dark.
- screen truth after: {"at": "/r4/new/piece/drone-show/", "day": "off", "lang": "en", "title": "DRONE LIGHT SHOW\n2012", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/brook/017.png

**DONE** after 1 actions. 
- said happened: yes, the picture went dark, like night, and the display glows blue
- sees: The room is dark now. The drone light show still shows 18:04 in glowing blue dots, dim but clear. The button at the bottom left now says Make it light.
- would touch: Nothing more is needed. I have seen how it looks at night.
- expects: The next task comes by itself.
- screen truth at the end: {"at": "/r4/new/piece/drone-show/", "day": "off", "lang": "en", "title": "DRONE LIGHT SHOW\n2012", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it light | Next object"}

## Task 8: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/brook/018.png
Screen truth: {"at": "/r4/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `tap 195 562` hit [control: Come in]
- before it, said happened: first look
- sees: The museum front page with the hall picture and a Come in button in the middle.
- would touch: The Come in button, since it says come in and I want to stroll through the rooms.
- expects: I go into the halls, and I see the exhibits lining the path.
- screen truth after: {"at": "/r4/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/brook/019.png

**Action 2**: `tap 290 800` hit [control: Next object]
- before it, said happened: yes, I came in and I am looking at the Split-flap board from 1956, that is one thing passed
- sees: A split-flap board from 1956 showing 180519 in white flaps on a black board. The text says a drum of hinged flaps sits at every position on the board.
- would touch: Next object, the black button at the bottom right, to go past this one and on to the next.
- expects: The next object opens, a second one in the hall.
- screen truth after: {"at": "/r4/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/brook/020.png

**DONE** after 2 actions. 
- said happened: yes, Next object took me to a second thing, the Flip-disc display from 1960
- sees: A yellow flip-disc display showing 18:05, with a small portrait on the left and a grey sign on the right that says MECH. The text says a pulse of magnetism flips each small disc.
- would touch: Nothing more is needed. I have gone past two things in the halls.
- expects: The next task comes by itself.
- screen truth at the end: {"at": "/r4/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 9: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/brook/021.png
Screen truth: {"at": "/r4/new/piece/nixie-tube/", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

**Action 1**: `phoneback` hit [None]
- before it, said happened: first look
- sees: A Nixie tube from 1955 showing 180557 in orange numbers. Under it the words say ten numerals etched from thin sheet metal. The buttons are Step back, Look closer, Make it dark, and Next object. I do not see a button that says front page or Way out here.
- would touch: The phone's own back button, since this screen has no button that goes to the front page.
- expects: I go back one screen, which may take me to the front page or the hall.
- screen truth after: {"at": "blank", "place": "a page of words or a list"}
- picture after: /home/claude/visit/shots/brook/022.png

**Action 2**: `phoneback` hit [None]
- before it, said happened: no, the screen went completely white and I see nothing at all, no words and no buttons
- sees: A blank white screen. There is nothing on it, not even a button or a word.
- would touch: Nothing is visible to touch, so I press the phone's back button again.
- expects: The front page of the museum comes back.
- screen truth after: {"at": "/r4/new/piece/nixie-tube/", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/brook/023.png

**GIVEUP** after 2 actions. I cannot find the way back to the front page. The phone's back button only goes round in a loop between a blank screen and this one, and no button here leads home.
- said happened: no, the back button took me to a blank white screen and then back to the Nixie tube again. I still cannot find the front page
- sees: The Nixie tube page again, with its clock now showing 180622. There is no button here that says front page or Way out.
- would touch: Nothing on this screen takes me to the front page, so I have nothing to touch.
- expects: I would have expected a button marked front page or Way out, and there is none.
- screen truth at the end: {"at": "/r4/new/piece/nixie-tube/", "day": "on", "lang": "en", "title": "NIXIE TUBE\n1955", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Step back | Look closer | Make it dark | Next object"}

## Task 10: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/brook/024.png
Screen truth: {"at": "/r4/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `tap 290 722` hit [control: Look closer]
- before it, said happened: first look
- sees: A magic lantern from 1659, a black lamp box on a wooden table with a painted glass picture behind it. At the bottom right is a button that says Look closer.
- would touch: The Look closer button, at the bottom right, because I want to see a small part of it up close.
- expects: The picture zooms in so I can see a small part of the lantern up close.
- screen truth after: {"at": "/r4/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "The slide is painted small and upside down. The lens turns it the right way up a", "keys": "Step back | Another look | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/brook/025.png

**DONE** after 1 actions. 
- said happened: yes, the view zoomed in close on the lantern, to the black box, the lens and a slide
- sees: A close view of the lantern: a black box, a brass lens tube on the right and an orange edge. The text says the slide is painted small and upside down, and the lens turns it the right way up.
- would touch: Nothing more is needed. I have seen a small part of it close up and read what is in it.
- expects: The next task comes by itself.
- screen truth at the end: {"at": "/r4/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659", "place": "up close to the object", "keyOnPicture": "Touch it for another look", "closeUpWords": "The slide is painted small and upside down. The lens turns it the right way up a", "keys": "Step back | Another look | Make it dark | Next object"}
