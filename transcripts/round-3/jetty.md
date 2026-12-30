# Visitor jetty (75)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: jetty/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum website called Museum of Alternative Displays. It shows a long hall with glass cases and old and odd-looking screens, and there is a big Come in button and some small pictures at the bottom: Find an object, Choose a hall, Language, About this museum. I think I can walk into the museum and look at things.
- would touch: Nothing yet, I would tap the big Come in button to go inside, because it has words on it.
- expects: I expect the picture to move me inside the museum, into the hall.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: jetty/002.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 688` hit [control: Come in]
- before it, said happened: first look, the page is the same museum front as before
- sees: The same museum page. There is a hall going far away with white stands and objects on them, and a big button that says Come in.
- would touch: The Come in button at the bottom, because it has words and an arrow and it is the only big thing I can press.
- expects: I expect the picture to change and show me inside the hall, closer to the objects.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jetty/003.png

**Action 2**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, I am inside now, the hall opened and I see a board with numbers that flip
- sees: A board with black flaps showing numbers 230433, with a sign that says Split-flap board. There are words under the picture I cannot read all of. At the bottom are four buttons: Way out, Look closer, Make it dark, and Next object.
- would touch: Next object, on the right, because I want to walk past this one and see the next thing in the museum.
- expects: I expect the picture to move on to the next object in the hall.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jetty/004.png

**Action 3**: `tap 337 790` hit [control: Next object]
- before it, said happened: yes, the picture moved on. Now I see a flip-disc display with yellow dots showing 23:04, and a sign that says Flip-disc display
- sees: A yellow digital clock on a black board, showing 23:04, with a small picture of a man and a sign with words. The buttons are the same at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Next object again, to walk on past this one too, because I want to see more of the museum before I stop.
- expects: I expect the picture to show another object in the hall.
- screen truth after: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jetty/005.png

**DONE** after 3 actions. 
- said happened: yes, the picture moved on again. I walked past the split-flap board and the flip-disc display, and now I see a water curtain display with a sign and a row of valves, so I think I have gone past two things, which is what the task asks
- sees: A grey screen made of water drops inside a frame with a black base, behind windows with hills. The writing says Water curtain display. The buttons at the bottom are still Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. I think I have done what was asked, so I would stop here.
- expects: Nothing more to happen, the task is complete.
- screen truth at the end: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 3: find by name
Asked: A friend told you this museum has the stereoscope. You want to see it. Get to it.
First picture: jetty/006.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Find an object]
- before it, said happened: first look, the page is the museum front again, the page was opened afresh
- sees: The same museum front. A friend's words say the stereoscope is here, but I do not see the word stereoscope on the screen. At the bottom there is a button with a magnifying glass that says Find an object, which might let me look for it.
- would touch: Find an object, the button with the magnifying glass, because I want to look for the stereoscope by its name.
- expects: I expect a search screen or a list, where I can type or choose something to find.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: jetty/007.png

**Action 2**: `tap 195 135` hit [control: ]
- before it, said happened: yes, the Find an object screen opened. It has a box that says Type a name, and a list of objects with pictures
- sees: A list titled Find an object. At the top there is a box that says Type a name, and under it pictures of Split-flap board, Flip-disc display, Water curtain display and Mechanical television. There is a Go back button at the bottom. I do not see stereoscope in the list yet, but the box at the top might let me type its name.
- would touch: The Type a name box, because I want to type the word stereoscope to find it.
- expects: I expect the box to open so that I can write in it, perhaps with a keyboard coming up.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: jetty/008.png

**Action 3**: `type stereoscope` hit [None]
- before it, said happened: partly yes, the Type a name box is now outlined in red, which tells me it is ready for writing, but I see no keyboard on the picture
- sees: The Find an object screen. The box that says Type a name has a red border now, so it is selected, and it is empty. The list below is the same, with split-flap, flip-disc, water curtain and mechanical television.
- would touch: I would type the word stereoscope into the box, since that is the name my friend gave me.
- expects: I expect the list below to change and show only the stereoscope, if the page can find it.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: jetty/009.png

**Action 4**: `tap 260 255` hit [control: Stereoscope and 3D glasses]
- before it, said happened: yes, the word stereoscope is in the box now, and the list shows one thing: Stereoscope and 3D glasses
- sees: The box has stereoscope written in it. Under it is one item with a picture of a brown old machine with two eyepieces, and the words Stereoscope and 3D glasses.
- would touch: The Stereoscope and 3D glasses item, because it is the one my friend meant.
- expects: I expect the picture to open the stereoscope, showing me the object and where it is in the museum.
- screen truth after: {"at": "/piece/stereoscope/", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: jetty/010.png

**DONE** after 4 actions. 
- said happened: yes, the stereoscope is on the screen now. The sign says Stereoscope and 3D glasses, Hall 7, 1838, and I am looking at it
- sees: A brown wooden machine with a black box and two round eyepieces on a stand, on a round brown base, with two flat pictures next to it, and a red and blue pair of 3D glasses. The writing says Stereoscope and 3D glasses.
- would touch: Nothing more. I have found the stereoscope, which is what my friend said, so I would stop here.
- expects: Nothing more is needed, the task is complete.
- screen truth at the end: {"at": "/piece/stereoscope/", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 4: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: jetty/011.png
Screen truth: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 148 790` hit [control: Look closer]
- before it, said happened: first look. The page shows a building-shaped sign with the word 05 in lights, called Moving-letter news sign, which is a different thing from the stereoscope, but I can see it
- sees: A small white building with lights in a band across the middle showing the number 05, and a sign that says Moving-letter news sign. At the bottom there is a button that says Look closer, with a magnifying glass, and it fits what I want to do.
- would touch: Look closer, the magnifying glass button, because I want to see the small part really well.
- expects: I expect the picture to zoom in on the sign so that I can see the lights and the words more clearly.
- screen truth after: {"at": "/piece/news-zipper/", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "2", "view": "brushes", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "Metal letters ride under a row of brushes. Where metal touches a brush, one lamp outside lights.", "scrolled": 0}
- picture after: jetty/012.png

**DONE** after 1 actions. 
- said happened: yes, the picture zoomed right in on a small part. I can now see orange brushes in a row and some metal parts under them, with the words Metal letters ride under a row of brushes
- sees: A very close view of a row of orange brushes hanging down, with metal pieces under them and dark parts above. The words under the picture say that metal letters ride under the brushes. There is a button that says Touch it for another look.
- would touch: Nothing more. I can see the small part really well now, which is what I wanted, so I would stop here.
- expects: Nothing more is needed, the task is complete.
- screen truth at the end: {"at": "/piece/news-zipper/", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "2", "view": "brushes", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "Metal letters ride under a row of brushes. Where metal touches a brush, one lamp outside lights.", "scrolled": 0}

## Task 5: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: jetty/013.png
Screen truth: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `phoneback` hit [None]
- before it, said happened: first look. The screen shows an object called Eidophor, in Hall 4, with a picture of a machine and a box with a clock. I am still in the museum, inside a hall, so I am not on the first page
- sees: A grey machine with a glass globe in the middle, a clock showing 22:06:08, and a sign that says Eidophor, Fritz Fischer, 1939. At the bottom there are four buttons: Way out, Look closer, Make it dark and Next object.
- would touch: The phone's back button, because I want to go back step by step to the first page, and I do not see a button that says first page.
- expects: I expect the picture to go back to the page I was on before.
- screen truth after: {"at": "blank", "day": true, "scrolled": 0}
- picture after: jetty/014.png

**Action 2**: `phoneback` hit [None]
- before it, said happened: no, the screen went completely white and blank. There is nothing on it, no words, no pictures, no buttons
- sees: A plain white screen with nothing on it at all. I cannot see any words or any buttons, so I do not know where I am.
- would touch: The phone's back button again, because it is the only thing I know to try when a page goes blank, and I hope it brings back the museum.
- expects: I expect a page to come back, maybe the museum again, though I am not sure.
- screen truth after: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jetty/015.png

**Action 3**: `tap 52 790` hit [control: Way out]
- before it, said happened: no, the blank page went away and I am back on the Eidophor object in Hall 4, so the back button only went back one step, and I am still inside the museum
- sees: The Eidophor machine again, with a clock now showing 23:07:30. I am still inside a hall. The button on the left at the bottom says Way out, with an arrow leaving a door, and that seems to be the way to leave the hall.
- would touch: Way out, the button on the bottom left with the door and arrow, because I want to leave this room and go back toward the start.
- expects: I expect the picture to take me out of the hall, back toward the museum front or entrance.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jetty/016.png

**DONE** after 3 actions. 
- said happened: yes, Way out took me back out, and now I see the museum front page with the title Museum of Alternative Displays and the big Come in button, the same as the very first page
- sees: The museum front page again, with the title, the long hall with glass cases, the Come in button, and the four buttons at the bottom.
- would touch: Nothing more. I am back on the very first page, which is what the task asked, so I would stop here.
- expects: Nothing more is needed, the task is complete.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 6: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: jetty/017.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 242 790` hit [control: Language]
- before it, said happened: first look, the museum front page is shown again
- sees: The museum front page. At the bottom there is a button with a globe and the word Language, which is the one that could change the words on the page.
- would touch: Language, the globe button, because it says Language and the task is to change the whole thing into Spanish.
- expects: I expect a list of languages to open, where I can choose Spanish.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: jetty/018.png

**Action 2**: `tap 195 476` hit [control: Español]
- before it, said happened: yes, the Language list opened with the names of languages, one under the other
- sees: A list titled Language: Català, Deutsch, English, which is dark because it is chosen now, Español, Esperanto and Français. The Español one is in the list, and the cousin reads Spanish.
- would touch: Español, the fourth button, because it is the word Spanish in Spanish, and my cousin reads only Spanish.
- expects: I expect the whole page to change into Spanish.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: jetty/019.png

**DONE** after 2 actions. 
- said happened: yes, the whole page changed into Spanish: the title is Museo de pantallas alternativas, the button says Entrar, and the other buttons are in Spanish too
- sees: The museum front page, now in Spanish, with the title, the description, the Entrar button, and the four buttons at the bottom: Buscar un objeto, Elegir una sala, Idioma and Sobre el museo.
- would touch: Nothing more. The whole thing is in Spanish now, which is what I was asked, so I would stop here.
- expects: Nothing more is needed, the task is complete.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 7: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: jetty/020.png
Screen truth: {"at": "/#walk-swept-volume", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 247 790` hit [control: Make it dark]
- before it, said happened: first look. I am on a Swept-volume display object in Hall 6, with a clear glass dome and some faces around it
- sees: A glass dome on a black base with some faces on little pictures around it. At the bottom there are four buttons: Way out, Look closer, Make it dark with a moon, and Next object.
- would touch: Make it dark, the button with the moon, because I want to see how it looks at night, when no daylight comes in.
- expects: I expect the picture to become dark, like night, so I can see how the display looks.
- screen truth after: {"at": "/#walk-swept-volume", "day": false, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jetty/021.png

**DONE** after 1 actions. 
- said happened: yes, the picture went dark like night. Now I can see a glowing purple and blue shape inside the glass dome, and the button now says Make it light
- sees: A dark room picture. Inside the glass dome there is a glowing coloured shape, like a spinning light, and the rest is nearly black. The button at the bottom says Make it light, with a sun.
- would touch: Nothing more. Now I have seen how it looks at night, which is what I wanted to find out, so I would stop here.
- expects: Nothing more is needed, the task is complete.
- screen truth at the end: {"at": "/#walk-swept-volume", "day": false, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: jetty/022.png
Screen truth: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 337 790` hit [control: Next object]
- before it, said happened: first look. I am on the Flip-disc display in Hall 1, showing 23:08 in yellow dots
- sees: A yellow digital clock on a black board, showing 23:08, with a sign that says Flip-disc display. At the bottom are the buttons Way out, Look closer, Make it dark and Next object.
- would touch: Next object, on the bottom right with the arrow, because this is the one I have seen enough of, and I want to go to the one after it.
- expects: I expect the picture to move on to the next object after the flip-disc display, which I think is the water curtain display.
- screen truth after: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jetty/023.png

**DONE** after 1 actions. 
- said happened: yes, the picture moved on to the next object, which is the Water curtain display in Hall 1, and I can see a faint pattern of dots on the water
- sees: A grey water screen in a frame, with some faint dots spelling marks on it, and a sign that says Water curtain display. The buttons are the same: Way out, Look closer, Make it dark and Next object.
- would touch: Nothing more. This is the one that comes after the one I had seen enough of, so I would stop here.
- expects: Nothing more is needed, the task is complete.
- screen truth at the end: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: jetty/024.png
Screen truth: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 195 380` hit [the picture itself]
- before it, said happened: first look. I am looking at a Vector display in Hall 2, a green screen with a clock face on it, from the front
- sees: A small old monitor with a round green screen showing a clock face with hands, some knobs on the right side, and a sign that says Vector display 1951. At the top there is a button that says Step up to it, and at the bottom the same four buttons as before. I cannot see the back of it from here.
- would touch: The monitor itself, by tapping it, because I want to see whether it turns round to show me the back. I do not see any button that says back or turn.
- expects: I expect something to happen on the monitor, maybe it turns, or maybe nothing at all.
- screen truth after: {"at": "/piece/vector-display/", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: jetty/025.png

**Action 2**: `tap 195 622` hit [control: Touch it to turn it]
- before it, said happened: yes, partly. Tapping the monitor turned it a little, so it is now seen from the side, and a button appeared that says Touch it to turn it
- sees: The green monitor now seen from the side and a bit from the left, with the clock face, knobs and a vent on the right. The button at the bottom says Touch it to turn it, with two round arrows, which is the one that plainly says turn.
- would touch: The button Touch it to turn it, because it says turn, and I want to turn it round to see the back.
- expects: I expect the monitor to turn further, so that I can see more of its back.
- screen truth after: {"at": "/piece/vector-display/", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: jetty/026.png

**DONE** after 2 actions. 
- said happened: yes, the monitor turned all the way round, and the words under the picture say: You are looking at the back. I can see the back of it now
- sees: The back of the green monitor, a box with vents in its top and a plain label on its side, with some black cables and knobs coming out at the bottom. The words say: You are looking at the back.
- would touch: Nothing more. I can see what it looks like from behind, which is what I wanted to find out, so I would stop here.
- expects: Nothing more is needed, the task is complete.
- screen truth at the end: {"at": "/piece/vector-display/", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 10: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: jetty/027.png
Screen truth: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 52 790` hit [control: Way out]
- before it, said happened: first look. I am on a Camera obscura in Hall 4, a wooden box with a picture of a town hanging upside down inside it
- sees: A wooden box with a picture of hills and a town on its front, upside down, and a sign that says Camera obscura. The buttons at the bottom are Way out, Look closer, Make it dark and Next object.
- would touch: Way out, the bottom left button with the door and arrow, because it worked before to take me out of a hall, and I want to get back to the front page.
- expects: I expect the picture to take me out of the hall, back to the museum front page where I came in.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jetty/028.png

**DONE** after 1 actions. 
- said happened: yes, Way out took me back to the museum front page in English, with the title Museum of Alternative Displays and the Come in button, which is where I came in at the start
- sees: The museum front page, the same as the very first one I saw, with the title, the hall, the Come in button and the four buttons at the bottom.
- would touch: Nothing more. I am back at the front page where I came in, which is what the task asked, so I would stop here.
- expects: Nothing more is needed, the task is complete.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
