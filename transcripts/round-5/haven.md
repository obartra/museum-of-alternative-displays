# Visitor haven (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: haven/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum website: a 3D view of a long gallery with glowing number displays and old flip-board style sign machines on white stands. Title says Museum of Alternative Displays, a museum of ways to show a picture. Buttons at the bottom: Find an object, Choose a hall, Language, About this museum. A Come in button sits over the floor.
- would touch: I would press Tab to move through the four bottom buttons and the Come in button, looking for the outline, then press Enter on Come in to walk in. The task asks me to say what the place is and what I can do, so I say it here and finish.
- expects: Nothing new is needed; the description tells me what I can do: find objects, choose a hall, change language, read about the museum, and come in.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: haven/002.png
Screen truth: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

(test fault, not the site: Page.evaluate: Target crashed )

(test fault, not the site: again: Page.wait_for_timeout: Page crashed)

(test fault, not the site: Page.evaluate: Target crashed )

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: The Eidophor exhibit: a tall machine with a glass dish of oil under a bell, a lamp house on the left, a screen on a pole showing 01:34:25, and a yellow label. Text on the right explains what to look for. Bottom buttons: Way out, Look closer, Make it dark, Next object. Step up to it is at the top.
- would touch: I want to see the small part up close, so I would go to the Look closer button with Tab and press Enter on it.
- expects: The view moves in on the machine so I can see the small parts up close.
- screen truth after: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/003.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: partly. The Tab key moved the outline to the Step up to it button at the top, not to Look closer. The outline is on the top button now.
- sees: The same Eidophor machine. The top button Step up to it has a red outline, so it has focus. The bottom row still has Way out, Look closer, Make it dark and Next object. The timer on the screen now reads 01:35:22.
- would touch: Step up to it is not the closer look I want, so I would press Tab again to move the outline down to Look closer and then press Enter.
- expects: The outline moves to the next control, probably Way out or Look closer.
- screen truth after: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/004.png

**Action 3**: `key Tab` hit [Look closer]
- before it, said happened: partly. The outline moved to Way out at the bottom left, not to Look closer. I wanted Look closer, which is one step further along.
- sees: The Eidophor machine again, timer 01:35:34. The outline is on the Way out button at the bottom left, which would take me out of the exhibit. Look closer is the next button to the right.
- would touch: Way out would leave the object, so I do not want it. I would press Tab once more to move the outline to Look closer, then press Enter.
- expects: The outline moves right onto Look closer.
- screen truth after: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/005.png

**Action 4**: `key Enter` hit [Look closer]
- before it, said happened: yes. The outline is now on Look closer, which is what I wanted.
- sees: The Eidophor machine, timer 01:35:44. The outline is on Look closer in the bottom row. Way out is to its left, Make it dark and Next object are to its right.
- would touch: Look closer is the button for seeing the small part up close, so I press Enter on it now.
- expects: The view zooms in toward the machine so I can see the small parts, like the dish of oil and the lens.
- screen truth after: {"at": "/piece/eidophor/", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "2", "view": "oil", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "A film of oil on a turning mirror. The electron beam dimples it, and only light bent by a dimple passes the bars.", "scrolled": 0}
- picture after: haven/006.png

**DONE** after 4 actions. 
- said happened: yes. The view zoomed right in on the dish of oil under the glass bell, and I can see the small part close up, with the timer and the mirror edge.
- sees: A close view of the dish of oil on a turning mirror, with a light beam running across it and the timer printed on the oil at 01:35:56. The text says a film of oil is dimpled by an electron beam. Buttons: Step back, Look closer (outlined), Make it dark, Next object. A line says Touch it to turn it.
- would touch: This is the small part up close, which is what the task asked for, so I am finished. I would not press anything else.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "/piece/eidophor/", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "2", "view": "oil", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "A film of oil on a turning mirror. The electron beam dimples it, and only light bent by a dimple passes the bars.", "scrolled": 0}

## Task 3: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: haven/007.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The museum opening page, Museum of Alternative Displays, with a 3D view of the gallery and a Come in button. Bottom row: Find an object, Choose a hall, Language with a globe icon, and About this museum. The right side has a short description.
- would touch: The task says put it into Spanish, and the globe button says Language. I would Tab to the Language button and press Enter on it.
- expects: The outline moves to one of the buttons, and I will see where it lands before going on.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: haven/008.png

**Action 2**: `key Tab 3` hit [Language]
- before it, said happened: partly. The outline landed on Come in in the middle of the picture, not on Language. I expected the bottom row first.
- sees: The opening page again. The outline is on the Come in button over the floor of the gallery. The bottom row is Find an object, Choose a hall, Language and About this museum, in that order from left to right.
- would touch: Language is third along the bottom row, so I would press Tab three more times to reach it, then Enter.
- expects: The outline moves past Find an object and Choose a hall and stops on Language.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: haven/009.png

**Action 3**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes. The outline is on Language now, the globe button in the bottom row.
- sees: The opening page. The outline sits on the Language button with the globe icon, third from the left along the bottom. Come in is no longer outlined.
- would touch: Language is the button that changes the words on the page, so I press Enter to open it and look for Spanish.
- expects: A list of languages opens, and I should be able to pick Spanish from it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: haven/010.png

**Action 4**: `key Tab 4` hit [Español]
- before it, said happened: yes. The language list opened. The outline is on the LANGUAGE heading at the top, not on a language yet.
- sees: A list of languages: Català, Deutsch, English (dark, probably the one in use now), Español, and one more below, which I cannot read. A Go back button is at the bottom. The outline is on the heading.
- would touch: I want Español, which is the fourth item, so I press Tab four times to move down the list to it. Then Enter.
- expects: The outline moves down through the list one item at a time and stops on Español.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: haven/011.png

**Action 5**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes. The outline is on Español now.
- sees: The language list. The outline is on Español, the fourth item. English is dark and shows the current language. A Go back button is at the bottom.
- would touch: Español is the one my cousin needs, so I press Enter on it.
- expects: The page changes to Spanish, so the words I see should now be in Spanish.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: haven/012.png

**DONE** after 5 actions. 
- said happened: yes. The whole page is in Spanish now: the title, the description, the Entrar button and the bottom buttons all read in Spanish.
- sees: The opening page in Spanish. Museo de pantallas alternativas is the title, with the outline on it. The button says Entrar, and the bottom row says Buscar un objeto, Elegir una sala, Idioma and Sobre el museo.
- would touch: The task was to change the whole thing into Spanish, and it is done, so I would not press anything else.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

(test fault, not the site: Page.wait_for_timeout: Page crashed)

(test fault, not the site: Page.wait_for_timeout: Page crashed)

## Task 4: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: haven/013.png
Screen truth: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

(test fault, not the site: Keyboard.press: Target crashed )

(test fault, not the site: again: Page.screenshot: Target crashed 
Call log:
  - taking page screenshot
  -)

(test fault, not the site: Page.evaluate: Target crashed )

(test fault, not the site: again: Page.wait_for_timeout: Page crashed)

(test fault, not the site: Page.evaluate: Target crashed )

(test fault, not the site: again: Page.wait_for_timeout: Page crashed)

(test fault, not the site: Page.evaluate: Target crashed )

**Action 2**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: Plasma display panel exhibit, orange screen, buttons Way out, Look closer, Make it dark, Next object.
- would touch: I would Tab to Way out and press Enter to leave the object.
- expects: The outline moves to a button.
- screen truth after: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/014.png

**Action 3**: `key Tab` hit [Way out]
- before it, said happened: partly. The outline is on Step up to it at the top, not on Way out.
- sees: The plasma display panel, timer 01:39:14. The outline is on Step up to it at the top. Way out is the first button along the bottom row.
- would touch: Way out is the one that leads back, so I press Tab once more to move the outline down to it.
- expects: The outline moves to Way out at the bottom left.
- screen truth after: {"at": "/#walk-plasma-panel", "day": true, "lang": "en", "title": "2 PLASMA DISPLAY PANEL Hall 2, Glass and glow · 1964", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/015.png

**Action 4**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is on Way out now.
- sees: The plasma display panel, timer 01:39:22. The outline is on Way out at the bottom left.
- would touch: Way out leaves this object and takes me back toward the hall, so I press Enter.
- expects: The view leaves the object and shows the hall, and I keep going back until I reach the first page.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: haven/016.png

**DONE** after 4 actions. 
- said happened: yes. Way out took me back to the very first page, the Museum of Alternative Displays opening, in English.
- sees: The opening page. The title Museum of Alternative Displays has the outline. Come in is in the middle, and the bottom row is Find an object, Choose a hall, Language, About this museum.
- would touch: This is the very first page, so the task is done. I would press nothing else.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 5: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: haven/017.png
Screen truth: {"at": "/#walk-neon-sign", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · 1910", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: Neon sign exhibit with a sign showing 01:39 in red tubes, a label Neon Sign, Hall 2, and text on the right. Bottom buttons: Way out, Look closer, Make it dark, Next object. The task says go to the one after this one, so the Next object button is the way.
- would touch: Next object is at the bottom right. I cannot click, so I would Tab along the controls until the outline is on Next object, then press Enter.
- expects: The outline moves to the first control, probably Step up to it at the top.
- screen truth after: {"at": "/#walk-neon-sign", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · 1910", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/018.png

**Action 2**: `key Tab 4` hit [Next object]
- before it, said happened: partly. The outline is on Step up to it at the top, as it was before, so I know the Tab order starts there.
- sees: The neon sign, with the outline on Step up to it at the top. Along the bottom Way out, Look closer, Make it dark and Next object follow in that order.
- would touch: Next object is the fourth button after Step up to it, so I would Tab four times to reach it.
- expects: The outline moves through Way out, Look closer and Make it dark, and stops on Next object.
- screen truth after: {"at": "/#walk-neon-sign", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · 1910", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/019.png

**Action 3**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is on Next object at the bottom right.
- sees: The neon sign, clock showing 01:40. The outline is on the dark Next object button at the bottom right, with an arrow icon.
- would touch: Next object is the one that comes after this exhibit, so I press Enter.
- expects: The next exhibit in the museum opens, a different object with its own picture and label.
- screen truth after: {"at": "/#walk-colour-wheel-television", "day": true, "lang": "en", "title": "2 COLOUR-WHEEL TELEVISION Hall 2, Glass and glow · 1940", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/020.png

**DONE** after 3 actions. 
- said happened: yes. Next object took me to the exhibit after the neon sign: Colour-Wheel Television, Hall 2, 1940.
- sees: The Colour-Wheel Television exhibit. A spinning wheel of filters in front of a small screen showing 01:40 with colour bars. The label says Colour-Wheel Television, and text on the right explains it. The outline is still on Next object at the bottom right.
- would touch: I have reached the one after the neon sign, which is what the task asked, so I stop here.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "/#walk-colour-wheel-television", "day": true, "lang": "en", "title": "2 COLOUR-WHEEL TELEVISION Hall 2, Glass and glow · 1940", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 6: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: haven/021.png
Screen truth: {"at": "/#walk-drone-show", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: A drone light show: a dark dusk sky with a lit ring showing 01:40 made of small lights, a field of drones and a label Drone Light Show by Horst Hörtner. Buttons: Way out, Look closer, Make it dark, Next object. A Step up to it button is at the top. I cannot see a back of the thing from here.
- would touch: To see the back I would first try the Step up to it button at the top, since it is the first control, and see whether it moves me round the object. I press Tab to reach it.
- expects: The outline lands on Step up to it at the top, and I see whether that changes the view.
- screen truth after: {"at": "/#walk-drone-show", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/022.png

**Action 2**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes, the outline is on Step up to it, as I expected.
- sees: The drone light show, clock 01:40 in the drone sky. The outline is on Step up to it at the top. I do not see a back view yet.
- would touch: Step up to it is the only way to move closer, and I want to see behind the thing, so I press Enter on it to try.
- expects: The view moves me up to the show, and maybe I can walk round to see the back.
- screen truth after: {"at": "/piece/drone-show/", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: haven/023.png

**Action 3**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes. The view moved up to the show, and the outline now sits on a button that says Touch it to turn it.
- sees: The drone show seen from a closer angle, with the globe of lights in the sky and the field below. The bottom says Touch it to turn it, outlined. Buttons are Step back, Look closer, Make it dark and Next object.
- would touch: Touch it to turn it is the way to turn the model round to see its back, so I press Enter on it.
- expects: The model turns round, and I should see the other side of the show.
- screen truth after: {"at": "/piece/drone-show/", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: haven/024.png

**DONE** after 3 actions. 
- said happened: yes. The text now says You are looking at the back, so I found the back of the drone show.
- sees: The back of the drone show: a plain brown wooden back panel on a grey plinth, with the label Drone Light Show seen from behind. The text on the right says You are looking at the back.
- would touch: I found what the thing looks like from behind, which was the task, so I stop here.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "/piece/drone-show/", "day": true, "lang": "en", "title": "1 DRONE LIGHT SHOW Hall 1, Mechanics · 2012", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 7: find by name
Asked: A friend told you this museum has nixie tubes. You want to see it. Get to it.
First picture: haven/025.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab 2` hit [Find an object]
- before it, said happened: first look
- sees: The museum opening page. A title Museum of Alternative Displays, a Come in button over the floor, and four bottom buttons: Find an object, Choose a hall, Language and About this museum.
- would touch: I want the nixie tubes, and Find an object is a search, so I would Tab to Find an object and press Enter, then type nixie.
- expects: The outline lands on Come in first and then on Find an object, and I check which one has it.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: haven/026.png

**Action 2**: `key Enter` hit [INPUT]
- before it, said happened: yes. The outline is on Find an object at the bottom left.
- sees: The opening page. The outline is on Find an object, the magnifying glass button at the bottom left.
- would touch: Find an object is the search, so I press Enter to open it and type nixie.
- expects: A search box opens where I can type a word and look for nixie.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: haven/027.png

**Action 3**: `type nixie` hit [INPUT]
- before it, said happened: yes. A Find an object page opened with a Type a name box, and the outline is in that box.
- sees: The Find an object page. A Type a name box with the outline in it, and below it a list of objects with pictures: Split-flap board, Flip-disc display, and more I cannot see yet.
- would touch: The box is focused, so I type nixie to search for the nixie tubes.
- expects: The list narrows down to the nixie item, or shows nothing if there is no match.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: haven/028.png

**Action 4**: `key Tab` hit [Nixie tube]
- before it, said happened: yes. The list now shows one result, Nixie tube, with a picture of the tubes.
- sees: The Find an object page with nixie typed in the box. One result below it: a picture of glowing nixie tubes on a stand, labelled Nixie tube. The outline is still in the search box.
- would touch: The result is the one I want, so I press Tab to move the outline down onto Nixie tube, then press Enter.
- expects: The outline moves from the search box onto the Nixie tube result.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: haven/029.png

**Action 5**: `key Enter` hit [2 NIXIE TUBE Hall 2, Glass and glow · 1955]
- before it, said happened: yes. The outline is on the Nixie tube result now.
- sees: The Find an object page with nixie in the box. The Nixie tube result has the outline, with its picture on the left.
- would touch: This is the nixie result, so I press Enter to go to it.
- expects: The view takes me to the nixie tubes in the museum.
- screen truth after: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: haven/030.png

**DONE** after 5 actions. 
- said happened: yes. The Nixie Tube exhibit opened, with the tubes in a row on a wooden bar.
- sees: The Nixie Tube exhibit: six glowing tubes with numerals on a wooden base, a label Nixie Tube, Hall 2, 1955, and text on the right. Buttons: Step back, Look closer, Make it dark, Next object. A Touch it to turn it button sits on the sign.
- would touch: I found the nixie tubes, which was the task, so I stop here.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 8: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: haven/031.png
Screen truth: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 4` hit [Make it dark]
- before it, said happened: first look
- sees: The Kinetic Mirror exhibit: an eight-sided panel of wooden tiles showing a head and shoulders, a label Kinetic Mirror, Daniel Rozin, 1999, and text on the right. Buttons: Way out, Look closer, Make it dark, Next object. Step up to it is at the top.
- would touch: To see it at night, with no daylight, the button Make it dark is the one. I would Tab to it and press Enter. The first Tab lands on Step up to it at the top, so I need four Tabs to reach Make it dark.
- expects: The outline moves along the controls and stops on Make it dark after four presses.
- screen truth after: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/032.png

**Action 2**: `key Enter` hit [Make it light]
- before it, said happened: yes. The outline is on Make it dark now.
- sees: The Kinetic Mirror exhibit. The outline is on Make it dark, the moon icon in the bottom row, third from the left.
- would touch: Make it dark turns off the daylight so I can see it at night, which is what I want, so I press Enter.
- expects: The room goes dark and I can see how the mirror looks with no daylight.
- screen truth after: {"at": "/#walk-kinetic-mirror", "day": false, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/033.png

**DONE** after 2 actions. 
- said happened: yes. The room went dark and the button now says Make it light.
- sees: The Kinetic Mirror in the dark. The room is night blue, and the mirror shows a dim head and shoulders with the lit tiles. The button now reads Make it light, outlined.
- would touch: I have seen how it looks at night, which was the task, so I am finished.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "/#walk-kinetic-mirror", "day": false, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: haven/034.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The museum opening page. The title Museum of Alternative Displays, a view down the gallery with rows of display machines, and a Come in button over the floor. Bottom row: Find an object, Choose a hall, Language, About this museum.
- would touch: I want to walk through the rooms as on a real visit, so I would go in. The Come in button is the first control, so I press Tab to reach it and then Enter.
- expects: The outline lands on Come in, and I then walk into the museum.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: haven/035.png

**Action 2**: `key Enter` hit [1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956]
- before it, said happened: yes. The outline is on Come in.
- sees: The museum opening page. The outline is on the Come in button over the floor.
- would touch: Come in is what takes me into the rooms, so I press Enter.
- expects: I walk into the museum and the view moves into the gallery, where I can go past exhibits.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/036.png

**Action 3**: `key Tab` hit [Step up to it]
- before it, said happened: yes. I am in the museum now, at the Split-flap Board exhibit, the first thing I passed.
- sees: The Split-flap Board exhibit with the numbers 014315 on flaps. The label Split-Flap Board, Hall 1, 1956, and text on the right. Buttons: Way out, Look closer, Make it dark, Next object. The outline is on the title card on the right.
- would touch: I want to go past at least two things, and Next object takes me on to the next one. The outline is on the card, so I press Tab to move to Next object.
- expects: The outline moves from the card toward the buttons, and I check where it lands.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/037.png

**Action 4**: `key Tab 4` hit [Next object]
- before it, said happened: partly. The outline went to Step up to it at the top, not to Next object.
- sees: The Split-flap Board, with the outline on Step up to it at the top. The bottom row is Way out, Look closer, Make it dark and Next object, in that order.
- would touch: Next object is four Tabs along from Step up to it, so I press Tab four times to reach it.
- expects: The outline moves through Way out, Look closer and Make it dark, and stops on Next object.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/038.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is on Next object.
- sees: The Split-flap Board with the clock at 014336. The outline is on Next object at the bottom right.
- would touch: Next object takes me past this one to the next exhibit, so I press Enter.
- expects: The next exhibit comes up, and it will be a different object from the split-flap board.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/039.png

**Action 6**: `key Enter` hit [Next object]
- before it, said happened: yes. Next object took me past the split-flap board to the Flip-disc Display, Hall 1, 1960.
- sees: The Flip-disc Display: a yellow dot board showing 01:43 with a portrait of its inventor beside it, and a label Flip-Disc Display. The outline is still on Next object at the bottom right.
- would touch: I have passed one thing and I want to pass a second, so I press Enter on Next object again.
- expects: The next exhibit comes up after the flip-disc display, so I will have passed two things.
- screen truth after: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/040.png

**DONE** after 6 actions. 
- said happened: yes. I walked past the split-flap board and the flip-disc display, and now I am at the Water Curtain Display, Hall 1, 1978. That is two things passed.
- sees: The Water Curtain Display: a metal frame with water valves above a basin, a label Water Curtain Display, and text on the right. The outline is on Next object at the bottom right.
- would touch: I have gone past at least two things as the task asked, so I stop here.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 10: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: haven/041.png
Screen truth: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 2` hit [Way out]
- before it, said happened: first look
- sees: Pepper's Ghost exhibit: a stage with a pale ghost figure and a chair behind glass, a label Pepper's Ghost, Hall 6, 1862, and text on the right. Buttons: Way out, Look closer, Make it dark, Next object. Step up to it is at the top.
- would touch: The first page is where I started, and Way out takes me back out to the front. I would Tab past Step up to it to Way out and press Enter.
- expects: The outline lands on Step up to it first, then on Way out.
- screen truth after: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: haven/042.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is on Way out now.
- sees: Pepper's Ghost with the ghost figure on the stage. The outline is on Way out at the bottom left.
- would touch: Way out takes me back toward the front, so I press Enter.
- expects: The view leaves this object and goes back, toward the front page.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: haven/043.png

**DONE** after 2 actions. 
- said happened: yes. Way out took me back to the front page, the Museum of Alternative Displays opening, the same page I saw in my first task.
- sees: The front page: the museum title with the outline on it, the gallery view, a Come in button, and the four bottom buttons.
- would touch: This is the front page I came in by, so the task is done. I would press nothing else.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
