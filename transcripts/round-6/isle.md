# Visitor isle (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: isle/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays, a long hall with old and unusual screens and displays, flip boards and a glowing dot-matrix sign. Buttons at the bottom: Find an object, Choose a hall, Language, About this museum. A Come in button in the middle.
- would touch: Tab to the bottom buttons, starting with Find an object, to see what I can do here
- expects: Focus moves to the first bottom button and I can see an outline around it
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: isle/002.png
Screen truth: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · 1974", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

(test fault, not the site: Page.evaluate: Target crashed )

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A display object called Refreshable Braille Display, a grey device with braille cells in the middle, shown in a hall with a text panel on the right. Bottom buttons: Way out, Look closer, Make it dark, Next object. There is a Step up to it button at the top.
- would touch: Look closer, the magnifier button in the bottom row, so I can see the braille cells up close
- expects: I press Tab to move the outline onto the buttons, and the outline lands on Way out first, then Look closer
- screen truth after: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · 1974", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/003.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: partly, the outline is now on Step up to it at the top, not on the bottom buttons, so Tab went to the top button
- sees: The same braille display. The orange outline sits on the Step up to it button at the top of the picture. The bottom row is unchanged: Way out, Look closer, Make it dark, Next object.
- would touch: Tab again, to move down the page toward Look closer in the bottom row
- expects: The outline moves off Step up to it and lands on Way out in the bottom row
- screen truth after: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · 1974", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/004.png

**Action 3**: `key Tab` hit [Look closer]
- before it, said happened: yes, the outline moved down and now sits on Way out in the bottom row
- sees: The outline is on the Way out button, the first of the four bottom buttons. Look closer is the next one to the right.
- would touch: Tab once more to reach Look closer, the magnifier button next to Way out
- expects: The outline moves from Way out to Look closer
- screen truth after: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · 1974", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/005.png

**Action 4**: `key Enter` hit [Look closer]
- before it, said happened: yes, the outline is on Look closer now
- sees: The outline is on the Look closer button, the magnifier, second from the left in the bottom row.
- would touch: Enter, to press Look closer and see the braille cells up close
- expects: The view zooms in on the braille display so I can see its cells and pins
- screen truth after: {"at": "/piece/braille-display/", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · 1974", "steps_near": "2", "view": "cell", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "The last cell, taken out and enlarged. A strip of piezo crystal bends under each dot and lifts its pin.", "scrolled": 0}
- picture after: isle/006.png

**DONE** after 4 actions. 
- said happened: yes, the view zoomed in on one braille cell with its pins and the piezo strips, and the text says it is the last cell, taken out and enlarged
- sees: A close-up of one braille cell: rows of white pins on a dark plate, with green circuit board strips underneath, and a line of text on the right describing it.
- would touch: Done with this task, I have seen the small part up close
- expects: The next task appears
- screen truth at the end: {"at": "/piece/braille-display/", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · 1974", "steps_near": "2", "view": "cell", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "The last cell, taken out and enlarged. A strip of piezo crystal bends under each dot and lifts its pin.", "scrolled": 0}

## Task 3: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: isle/007.png
Screen truth: {"at": "/#walk-neon-sign", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · 1910", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A neon sign showing a clock with seven-segment digits, one of them lit red-orange, on a stand. The panel on the right says it is a neon sign from 1910 in Hall 2. Bottom buttons: Way out, Look closer, Make it dark, Next object. Step up to it is at the top.
- would touch: Make it dark, the moon button in the bottom row, so I can see how the sign looks at night
- expects: The focus outline appears on Step up to it at the top first, and I need more Tabs to reach Make it dark
- screen truth after: {"at": "/#walk-neon-sign", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · 1910", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/008.png

**Action 2**: `key Tab 3` hit [Make it dark]
- before it, said happened: yes, the outline is on Step up to it at the top, as I expected, and the sign now shows a time, 02:42
- sees: The neon sign, lit now in red-orange with the time 02:42. The orange outline is on the Step up to it button at the top. Bottom row: Way out, Look closer, Make it dark, Next object.
- would touch: Make it dark, which is third in the bottom row. I need to Tab down past Way out and Look closer
- expects: Three Tabs move the outline from Step up to it through Way out and Look closer to Make it dark
- screen truth after: {"at": "/#walk-neon-sign", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · 1910", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/009.png

**Action 3**: `key Enter` hit [Make it light]
- before it, said happened: yes, the outline is on Make it dark now
- sees: The outline is on the Make it dark button, third in the bottom row. The sign is still lit as before, 02:42, in daylight.
- would touch: Enter, to press Make it dark and see the sign at night
- expects: The room goes dark and the neon sign glows against the dark wall
- screen truth after: {"at": "/#walk-neon-sign", "day": false, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · 1910", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/010.png

**DONE** after 3 actions. 
- said happened: yes, the room went dark and the neon sign glows red-orange on the dark wall, and the button now says Make it light
- sees: The room is dark. The neon sign's red-orange digits, 02:42, glow clearly, and the blue border around the sign stays lit. The button now says Make it light.
- would touch: Done with this task, I have seen how the sign looks at night
- expects: The next task appears
- screen truth at the end: {"at": "/#walk-neon-sign", "day": false, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · 1910", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 4: find by name
Asked: A friend told you this museum has the camera obscura. You want to see it. Get to it.
First picture: isle/011.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The museum's front screen, with a Come in button over a hall view and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: Find an object, the search button at the bottom left, because I want to look up the camera obscura by name
- expects: The focus outline goes to Come in first, and I need Tab to reach Find an object
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: isle/012.png

**Action 2**: `key Tab` hit [Find an object]
- before it, said happened: partly, the outline went to Come in in the middle of the hall, not to Find an object
- sees: The outline is on the Come in button over the hall. The four bottom buttons are below it, Find an object first on the left.
- would touch: Tab once more to move from Come in to Find an object
- expects: The outline moves to Find an object at the bottom left
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: isle/013.png

**Action 3**: `key Enter` hit [INPUT]
- before it, said happened: yes, the outline is on Find an object now
- sees: The outline is on Find an object, the magnifier button at the bottom left.
- would touch: Enter, to open Find an object and search for the camera obscura
- expects: A search box opens where I can type a name
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: isle/014.png

**Action 4**: `type camera obscura` hit [INPUT]
- before it, said happened: yes, Find an object opened, and the outline is in the Type a name box
- sees: A Find an object page with a Type a name box, which has the outline in it, and a list of objects below: Split-flap board, Flip-disc display, and more I cannot see. A Go back button at the bottom.
- would touch: Type camera obscura in the name box, to search for it
- expects: The list narrows to the camera obscura
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: isle/015.png

**Action 5**: `key Tab` hit [Camera obscura]
- before it, said happened: yes, the search shows one result, Camera obscura, with its picture
- sees: The search now shows one result, Camera obscura, a wooden box with a picture inside on a concrete base. The outline is still in the name box.
- would touch: Tab to the Camera obscura result, then press Enter to go to it
- expects: The outline moves from the name box onto the Camera obscura result
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: isle/016.png

**Action 6**: `key Enter` hit [4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE]
- before it, said happened: yes, the outline is on the Camera obscura result
- sees: The outline is on the Camera obscura result, the only item in the list.
- would touch: Enter, to open the Camera obscura
- expects: The page goes to the camera obscura in the museum
- screen truth after: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: isle/017.png

**DONE** after 6 actions. 
- said happened: yes, Enter took me to the Camera obscura, number 4 in Hall 4, with its picture of the town shown upside down on the paper
- sees: The Camera obscura, a wooden box with a black inside and a picture of a town upside down on a screen. The text on the right describes a small hole that lets light in. Buttons at the bottom: Step back, Look closer, Make it dark, Next object.
- would touch: Done, I am at the camera obscura, which is what my friend said I would find
- expects: I have reached the object
- screen truth at the end: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 5: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: isle/018.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab 4` hit [Language]
- before it, said happened: first look
- sees: The museum front screen with the Come in button over the hall, and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: Language, the globe button, so I can switch the whole site to Spanish for my cousin
- expects: The outline starts on Come in, and it takes about four Tabs to reach Language
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: isle/019.png

**Action 2**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes, the outline is on Language now
- sees: The outline is on the Language button, the globe, third of the four bottom buttons.
- would touch: Enter, to open the language choices
- expects: A list of languages opens where I can pick Spanish
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: isle/020.png

**Action 3**: `key Tab 4` hit [Español]
- before it, said happened: yes, the Language list opened, and the outline is on the Language heading at the top
- sees: A Language list: Català, Deutsch, English (currently selected, dark), Español, and one more below. The outline is on the LANGUAGE heading. Go back is at the bottom.
- would touch: Español, the fourth choice, which my cousin reads
- expects: Tab moves the outline down through Català, Deutsch and English to Español, so four Tabs
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: isle/021.png

**Action 4**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes, the outline is on Español
- sees: The outline is on the Español choice in the Language list.
- would touch: Enter, to choose Español
- expects: The site switches to Spanish
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: isle/022.png

**DONE** after 4 actions. 
- said happened: yes, the whole site is now in Spanish: Museo de pantallas alternativas, Entrar, Buscar un objeto, Elegir una sala, Idioma, Sobre el museo
- sees: The museum front screen, now entirely in Spanish, with the title Museo de pantallas alternativas and the buttons in Spanish. The outline is on the title.
- would touch: Done, my cousin can read the site in Spanish now
- expects: The next task appears
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 6: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: isle/023.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The museum front screen with a Come in button over the hall, and four buttons at the bottom.
- would touch: Come in, the button in the middle of the hall, to walk into the rooms
- expects: The outline goes to Come in first, one Tab from the start
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: isle/024.png

**Action 2**: `key Enter` hit [1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956]
- before it, said happened: yes, the outline is on Come in now
- sees: The outline is on the Come in button over the hall.
- would touch: Enter, to walk into the museum
- expects: I am inside the hall and can move along it
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/025.png

**Action 3**: `key Tab` hit [Step up to it]
- before it, said happened: yes, I am in Hall 1 looking at the Split-flap board, and the outline is on its title card at the top right
- sees: The Split-flap board, number 1 in Hall 1, Mechanics, 1956, showing 024422 on flaps. The outline is on the title card. Bottom buttons: Way out, Look closer, Make it dark, Next object, which is the one I want to pass on to.
- would touch: Next object, the arrow at the bottom right, to walk on to the next thing in the hall
- expects: Tab moves the outline down from the card, and it takes a few Tabs to reach Next object
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/026.png

**Action 4**: `key Tab 4` hit [Next object]
- before it, said happened: partly, the outline went to Step up to it at the top, not to Next object
- sees: The same Split-flap board, now showing 024433. The outline is on the Step up to it button at the top. The bottom row: Way out, Look closer, Make it dark, and Next object at the far right.
- would touch: Next object, which is four Tabs on from here
- expects: Four Tabs move the outline through Way out, Look closer and Make it dark to Next object
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/027.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes, the outline is on Next object at the bottom right
- sees: The outline is on the Next object button, at the bottom right.
- would touch: Enter, to go on to the next thing in the hall
- expects: The view moves on to the next object in the hall
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/028.png

**DONE** after 5 actions. 
- said happened: yes, Next object took me past the Split-flap board to the Flip-disc display in Hall 1, so I have passed two things now
- sees: The Flip-disc display, number 1 in Hall 1, Mechanics, 1960, showing time in yellow dots on a dark board. The outline is on Next object.
- would touch: Done, I have strolled in and walked past two things
- expects: The next task appears
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 7: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: isle/029.png
Screen truth: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 5` hit [Next object]
- before it, said happened: first look
- sees: The Magic Lantern, number 4 in Hall 4, Light valves, 1659, a lamp and a glass slide throwing a picture on a wall. Bottom buttons: Way out, Look closer, Make it dark, Next object. Step up to it is at the top.
- would touch: Next object, the arrow at the bottom right, to go on to the next object after this one
- expects: Tab moves the outline from Step up to it along the bottom row, so about five Tabs to Next object
- screen truth after: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/030.png

**Action 2**: `key Enter` hit [Next object]
- before it, said happened: yes, the outline went to Next object, the five Tabs took me there as I expected
- sees: The outline is on Next object at the bottom right, with the Magic Lantern still on screen.
- would touch: Enter, to go to the next object after the Magic Lantern
- expects: The view moves to the object that comes after the Magic Lantern
- screen truth after: {"at": "/#walk-liquid-crystal", "day": true, "lang": "en", "title": "4 LIQUID CRYSTAL DISPLAY Hall 4, Light valves · 1970", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/031.png

**DONE** after 2 actions. 
- said happened: yes, I am now at the Liquid crystal display, the one that comes after the Magic Lantern in Hall 4
- sees: The Liquid crystal display, number 4 in Hall 4, Light valves, 1970, showing 02:45:20 in yellow on a blue screen. Next object is still outlined at the bottom right.
- would touch: Done, I have gone to the object after the one I had seen enough of
- expects: The next task appears
- screen truth at the end: {"at": "/#walk-liquid-crystal", "day": true, "lang": "en", "title": "4 LIQUID CRYSTAL DISPLAY Hall 4, Light valves · 1970", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: isle/032.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 3` hit [Look closer]
- before it, said happened: first look
- sees: The Head-mounted display, number 7 in Hall 7, 1968, a black headset on a dummy head with the parts for one eye beside it. Bottom buttons: Way out, Look closer, Make it dark, Next object. Step up to it at the top.
- would touch: Look closer, the magnifier in the bottom row, because it should let me turn the headset round to see its back
- expects: Tab goes through Step up to it and Way out, so three Tabs reach Look closer
- screen truth after: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/033.png

**Action 2**: `key Enter` hit [Look closer]
- before it, said happened: yes, the outline is on Look closer
- sees: The outline is on the Look closer button in the bottom row. The headset is still shown from the front.
- would touch: Enter, to press Look closer and turn the headset round to see its back
- expects: The view changes so I can see the headset from another side, perhaps its back
- screen truth after: {"at": "/piece/head-mounted/", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "2", "view": "kit", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "A lens and the small screen it looks at. The picture on the panel is drawn bulging, so that the lens shows it straight.", "scrolled": 0}
- picture after: isle/034.png

**Action 3**: `key ArrowRight` hit [Look closer]
- before it, said happened: partly, the view is now close to the lens and screen from the side, but it is the eye parts, not the headset, and it says Touch it to turn it, which I cannot do with a mouse
- sees: A close view of the lens and the small screen behind it, shown from an angle. The screen shows a blue grid with the word Look on it. The prompt says Touch it to turn it.
- would touch: ArrowRight, to try turning the object with the keyboard and see the back of it
- expects: The object turns a little to the right, so I can see the side or back of the headset
- screen truth after: {"at": "/piece/head-mounted/", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: isle/035.png

**DONE** after 3 actions. 
- said happened: yes, ArrowRight turned the view, and now I can see the headset from the side and back, with its strap going over the dummy head
- sees: The headset on the dummy head seen from the back-left, its black strap going around the head. The eye lens and screen stand on the table to the left, and another display is in the room behind.
- would touch: Done, I can see what it looks like from behind
- expects: The next task appears
- screen truth at the end: {"at": "/piece/head-mounted/", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 9: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: isle/036.png
Screen truth: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 2` hit [Way out]
- before it, said happened: first look
- sees: The Flip-disc display, number 1 in Hall 1, showing 02:46 in yellow dots. Bottom buttons: Way out, Look closer, Make it dark, Next object. Step up to it is at the top.
- would touch: Way out, the first bottom button, which should take me back out toward the museum's first page
- expects: Tab goes to Step up to it first, then Way out, so two Tabs
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/037.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, the outline is on Way out now
- sees: The outline is on Way out, the first button in the bottom row.
- would touch: Enter, to go out of this hall back toward the first page
- expects: The view leaves the hall and goes back toward the museum's front page
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: isle/038.png

**DONE** after 2 actions. 
- said happened: yes, Way out took me back to the museum's very first page, the front screen with the title and Come in
- sees: The museum front screen again, with the title Museum of Alternative Displays, the Come in button over the hall, and the four bottom buttons. The outline is on the title.
- would touch: Done, I am back on the very first page
- expects: The next task appears
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 10: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: isle/039.png
Screen truth: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 2` hit [Way out]
- before it, said happened: first look
- sees: The Mechanical television, number 1 in Hall 1, Mechanics, 1926, a spinning disc with holes and a small screen. Bottom buttons: Way out, Look closer, Make it dark, Next object. Step up to it is at the top.
- would touch: Way out, the first bottom button, which should take me back to the front page I came in by
- expects: Tab moves past Step up to it onto Way out, so two Tabs
- screen truth after: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: isle/040.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, the outline is on Way out
- sees: The outline is on the Way out button, bottom left.
- would touch: Enter, to go out of the hall toward the front page
- expects: The view goes back to the museum's front page
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: isle/041.png

**DONE** after 2 actions. 
- said happened: yes, I am back on the front page, with the title and Come in, the same page I came in by
- sees: The museum front page with the title Museum of Alternative Displays, the Come in button and the four bottom buttons. The outline is on the title.
- would touch: Done, I am back on the front page I came in by
- expects: The task is complete and THE END comes
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
