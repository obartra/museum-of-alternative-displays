# Visitor lake (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: lake/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: A museum website called Museum of Alternative Displays. A 3D hallway with exhibit cases showing different displays, a Come in button, and a row of four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: I can't use a mouse, so I'd press Tab to move to the first control and look for the outline.
- expects: Focus moves to the first control, probably the Come in button or one of the bottom buttons, and an outline shows where I am.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: lake/002.png

**Action 2**: `key Enter` hit [1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956]
- before it, said happened: yes, Tab put the orange outline on the Come in button
- sees: The Come in button has an orange outline, so it has focus. The rest of the screen is the same.
- would touch: Press Enter to activate Come in.
- expects: The museum opens or the view moves inside the hall.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/003.png

**Action 3**: `key Tab` hit [Step up to it]
- before it, said happened: yes, Enter took me into the museum. I'm now at exhibit 1, a split-flap board, and the orange outline is on its title panel
- sees: A split-flap board exhibit, numbers 23 55 08 on a black display. A text panel on the right describes it. The bottom row has Way out, Look closer, Make it dark and Next object. There is a Step up to it prompt at the top.
- would touch: The Step up to it prompt is at the top and I can't see how to activate it with a keyboard. I'd press Tab to find the next control.
- expects: Focus moves to the next control, maybe Step up to it or Way out, and the outline shows it.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/004.png

**Action 4**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes, Tab moved the outline to Step up to it at the top
- sees: The Step up to it button at the top has the orange outline. The board now shows 23 55 21, so the clock is running.
- would touch: Press Enter on Step up to it, since it's the focused button and I want a closer look at the board.
- expects: The view moves closer to the board, or it moves me to the next step.
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: lake/005.png

**Action 5**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes, I'm closer to the board now. Focus is on a Touch it to turn it button
- sees: A close view of the split-flap board showing 23 55 32. The focused button says Touch it to turn it, with an orange outline. Bottom row: Step back, Look closer, Make it dark, Next object.
- would touch: Press Enter on Touch it to turn it, since it's the focused control and it sounds like it moves the board.
- expects: The flaps turn and the digits change.
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: lake/006.png

**Action 6**: `key Enter` hit [Touch it to turn it]
- before it, said happened: partly. Enter did something, but it turned the view around to the back of the board instead of changing the flaps. The panel now says You are looking at the back
- sees: The back of the split-flap board, a black panel with screws. The focus outline is still on Touch it to turn it. The label is confusing because I was expecting the digits to change.
- would touch: The button still has focus. I'd press Enter once more to see if it turns me back to the front, since I can't see the digits from here.
- expects: The view turns back to the front of the board, with the digits visible again.
- screen truth after: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: lake/007.png

**DONE** after 6 actions. 
- said happened: yes, the second Enter turned the view back to the front. The board now shows 23 55 53 and the digits are readable again. I now understand this is a museum of ways to show a picture, with exhibit 1 a split-flap board, and that I can walk up to objects, turn them and move between them
- sees: The front of the split-flap board with time digits, an orange-outlined Touch it to turn it button, and Step back, Look closer, Make it dark, Next object at the bottom.
- would touch: Nothing else to press for this task. I know what the place is and what I can do.
- expects: The task is complete.
- screen truth at the end: {"at": "/piece/split-flap/", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 2: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: lake/008.png
Screen truth: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 5` hit [Next object]
- before it, said happened: first look
- sees: A new exhibit, number 4, the Eidophor, a machine with an oil dish and a small screen. A text panel describes it. The bottom row has Way out, Look closer, Make it dark and Next object, and Step up to it is at the top. Nothing is outlined yet.
- would touch: The task says to go to the one after this, and the Next object button is the one at the bottom right. I can't click it, so I'd press Tab until it has the outline. From the start, the bottom-right button is about five Tab presses away.
- expects: After five Tab presses, the outline lands on Next object.
- screen truth after: {"at": "/#walk-eidophor", "day": true, "lang": "en", "title": "4 EIDOPHOR Hall 4, Light valves · 1939", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/009.png

**Action 2**: `key Enter` hit [Next object]
- before it, said happened: yes, the five Tabs put the orange outline on Next object at the bottom right
- sees: The Next object button is outlined in orange. The Eidophor exhibit is still on screen with the clock at 23:56:28.
- would touch: Press Enter on the outlined Next object button, since the task says to go to the one after this.
- expects: The view moves to the next exhibit, with a new number and title.
- screen truth after: {"at": "/#walk-scanned-laser", "day": true, "lang": "en", "title": "4 SCANNED LASER Hall 4, Light valves · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/010.png

**DONE** after 2 actions. 
- said happened: yes, Enter moved me on. I'm now at exhibit 4, Scanned Laser, from 1968, which is the one that comes after the Eidophor
- sees: A scanned laser exhibit with a black screen showing a clock face drawn with light, portraits on the wall, and a text panel. The Next object button has the outline.
- would touch: The task was to go to the next one, and I'm there. I'd use done.
- expects: The task is complete.
- screen truth at the end: {"at": "/#walk-scanned-laser", "day": true, "lang": "en", "title": "4 SCANNED LASER Hall 4, Light valves · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 3: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: lake/011.png
Screen truth: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 4` hit [Make it dark]
- before it, said happened: first look
- sees: The Kinetic Mirror exhibit, an octagonal wooden mirror made of tiles. Bottom row: Way out, Look closer, Make it dark, Next object. There's a Step up to it prompt at the top. Nothing is outlined yet.
- would touch: The task asks how it looks at night, and the Make it dark button is the one for that. I'd press Tab until the outline reaches it, which is about four presses from the start.
- expects: After four Tab presses, the outline lands on Make it dark.
- screen truth after: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/012.png

**Action 2**: `key Enter` hit [Make it light]
- before it, said happened: yes, four Tabs put the outline on Make it dark. The mirror looks a bit dimmer than before, but I think that's just the picture
- sees: The Make it dark button has the orange outline. The Kinetic Mirror is still lit, with the tiles showing my shape.
- would touch: Press Enter on the outlined Make it dark button to see the room at night.
- expects: The room gets dark, like a night view.
- screen truth after: {"at": "/#walk-kinetic-mirror", "day": false, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/013.png

**DONE** after 2 actions. 
- said happened: yes, Enter made the room dark. It's a night view now, with the city lights outside and the button now says Make it light
- sees: The room is dark and blue, with the city lights across the hill and the mirror dimly lit. The button reads Make it light and still has the outline.
- would touch: The task asked how it looks at night, and I've seen that. I'd use done.
- expects: The task is complete.
- screen truth at the end: {"at": "/#walk-kinetic-mirror", "day": false, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 4: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: lake/014.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab 4` hit [Language]
- before it, said happened: first look
- sees: The museum front page again, in English. Come in is at the middle bottom, and the row of four buttons is Find an object, Choose a hall, Language and About this museum.
- would touch: The cousin reads Spanish, so I'd look for the Language button and press Tab to reach it. From the start it's about four presses.
- expects: After four Tab presses, the outline lands on Language.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: lake/015.png

**Action 2**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes, four Tabs put the outline on Language
- sees: The Language button has the orange outline. The page is still in English.
- would touch: Press Enter on Language to open the list and find Spanish.
- expects: A menu of languages opens, with Spanish in it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: lake/016.png

**Action 3**: `key Tab 4` hit [Español]
- before it, said happened: yes, Enter opened the Language list. The outline is on the LANGUAGE heading at the top, and Español is further down
- sees: A language list: Català, Deutsch, English, Español and more below. The heading LANGUAGE has the orange outline. A Go back button is at the bottom.
- would touch: I want Español for the cousin, so I'd press Tab until the outline reaches it. From the heading that's about four presses.
- expects: After four Tab presses, the outline lands on Español.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: lake/017.png

**Action 4**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes, four Tabs put the outline on Español
- sees: The Español option has the orange outline. The other options are Català, Deutsch and English, and the English one is shown as selected.
- would touch: Press Enter on Español to switch the museum into Spanish.
- expects: The whole site changes to Spanish.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: lake/018.png

**DONE** after 4 actions. 
- said happened: yes, Enter switched the whole front page to Spanish. The title is now MUSEO DE PANTALLAS ALTERNATIVAS and the buttons say Entrar, Buscar un objeto, Elegir una sala, Idioma and Sobre el museo
- sees: The museum front page entirely in Spanish, with the title, description and bottom buttons all translated. The outline sits on the title.
- would touch: The cousin can read this now, so the task is done. I'd use done.
- expects: The task is complete.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 5: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: lake/019.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 2` hit [Way out]
- before it, said happened: first look
- sees: A headset exhibit, number 7, Head-Mounted Display, with a text panel. The bottom row is Way out, Look closer, Make it dark and Next object. Nothing is outlined yet.
- would touch: I want to get back to the front page. Way out looks like the exit, so I'd press Tab twice to reach it.
- expects: After two Tab presses, the outline lands on Way out.
- screen truth after: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/020.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, two Tabs put the outline on Way out at the bottom left
- sees: The Way out button is outlined in orange. The headset exhibit is still on screen.
- would touch: Press Enter on Way out to leave this hall and head back toward the first page.
- expects: The view leaves the exhibit and goes back toward the entrance or the front page.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: lake/021.png

**DONE** after 2 actions. 
- said happened: yes, Enter took me out of the hall and back to the first page, the Museum of Alternative Displays. It's in English again, though I had switched it to Spanish a moment ago in the last task, which surprised me
- sees: The front page of the museum in English, with the Come in button hidden behind the title outline. The title Museum of Alternative Displays has the orange outline.
- would touch: I'm back on the very first page, which is what the task asked for, so I'd use done.
- expects: The task is complete.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 6: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: lake/022.png
Screen truth: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 3` hit [Look closer]
- before it, said happened: first look
- sees: The Camera Obscura exhibit, a wooden box with a picture of the town upside down on a screen. The bottom row is Way out, Look closer, Make it dark and Next object. Nothing is outlined yet.
- would touch: The task wants a closer look at one small part, so I'd press Tab to reach Look closer, which is three presses from the start.
- expects: After three Tab presses, the outline lands on Look closer.
- screen truth after: {"at": "/#walk-camera-obscura", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/023.png

**Action 2**: `key Enter` hit [Look closer]
- before it, said happened: yes, three Tabs put the outline on Look closer. The screen inside the box has gone dark grey, so the picture has gone
- sees: The Look closer button is outlined in orange. The camera obscura's screen is blank grey, and the text panel is still on the right.
- would touch: I want to see the picture inside, so I'd press Enter on Look closer again to get nearer.
- expects: The view moves nearer to the screen and the picture shows again.
- screen truth after: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "2", "view": "hole", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "A brass disc turns between a small hole and a lens. The lens has the wider opening, so it lets in more light.", "scrolled": 0}
- picture after: lake/024.png

**DONE** after 2 actions. 
- said happened: yes, Enter brought the camera right up to the box. I can see a brass disc with a small hole and a lens, which is the small part the task asked about, and the text panel says what it does
- sees: A close view of the brass disc with its hole and lens, with light lines across it. The text explains the hole and lens. Step back and Touch it for another look are shown.
- would touch: I got the close look and can see what's inside, so the task is done. I'd use done.
- expects: The task is complete.
- screen truth at the end: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "2", "view": "hole", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "A brass disc turns between a small hole and a lens. The lens has the wider opening, so it lets in more light.", "scrolled": 0}

## Task 7: find by name
Asked: A friend told you this museum has a show in the sky made by drones. You want to see it. Get to it.
First picture: lake/025.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab 3` hit [Choose a hall]
- before it, said happened: first look
- sees: The museum front page in English, with Come in at the bottom and four buttons: Find an object, Choose a hall, Language and About this museum. Nothing is outlined yet.
- would touch: A show in the sky by drones sounds like a hall in the list, so I'd press Tab to reach Choose a hall, which is the third button, and open it.
- expects: After three Tab presses, the outline lands on Choose a hall.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: lake/026.png

**Action 2**: `key Enter` hit [CHOOSE A HALL]
- before it, said happened: yes, three Tabs put the outline on Choose a hall
- sees: The Choose a hall button is outlined in orange. The front page is unchanged.
- would touch: Press Enter on Choose a hall to see the list of halls and find the one with the drones.
- expects: A list of halls opens, and one of them may be about drones or the sky.
- screen truth after: {"at": "/#halls", "day": true, "lang": "en", "title": "CHOOSE A HALL", "keys": ["Go back"], "scrolled": 0}
- picture after: lake/027.png

**Action 3**: `key Tab 6` hit [6 Hall 6, Mid-air]
- before it, said happened: yes, Enter opened the hall list. I see halls 1 to 5, Mechanics, Glass and glow, Solid light, Light valves and Paper, and the list continues below the edge of the screen
- sees: A list titled CHOOSE A HALL with five halls showing numbers and small pictures. The heading has the orange outline. A Go back button is at the bottom. The list may continue below.
- would touch: None of the five visible halls sounds like drones in the sky, so I'd press Tab to move down the list and bring the lower halls into view.
- expects: The outline moves down to the sixth hall and the list scrolls to show it.
- screen truth after: {"at": "/#halls", "day": true, "lang": "en", "title": "CHOOSE A HALL", "keys": ["Go back"], "scrolled": 221}
- picture after: lake/028.png

**Action 4**: `key Enter` hit [6 PEPPER'S GHOST Hall 6, Mid-air · 1862]
- before it, said happened: yes, six Tabs moved the outline to hall 6, Mid-air, and the list scrolled down. Halls 6 and 7 are now visible, and Mid-air sounds like a show in the sky
- sees: The hall list scrolled down. Hall 6, Mid-air, has the orange outline. Hall 7, Depth, is below it.
- would touch: Mid-air sounds like the sky show, so I'd press Enter to open that hall.
- expects: The hall opens and I'm taken into the Mid-air hall, where the drone show should be.
- screen truth after: {"at": "/hall/6/", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/029.png

**Action 5**: `key Tab 4` hit [Make it dark]
- before it, said happened: partly. Enter took me into hall 6, Mid-air, but the exhibit is Pepper's Ghost, a stage with a pale figure and a chair. It's a ghost, not drones in the sky, so this isn't the show my friend meant
- sees: Pepper's Ghost in the Mid-air hall, a small theatre stage with a pale figure and a chair behind red curtains. The text describes a tilted glass sheet and buttons Sit down and Look into the pit. The title panel has the orange outline.
- would touch: The drone show is probably another exhibit in this hall, so I'd press Tab to reach Next object at the bottom right and move on.
- expects: After four Tab presses, the outline lands on Next object.
- screen truth after: {"at": "/hall/6/", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/030.png

**Action 6**: `key Tab` hit [Next object]
- before it, said happened: partly. Four Tabs put the outline on Make it dark, not Next object, so I went one button too far. The button I want is one more Tab to the right
- sees: The Make it dark button has the orange outline. Next object is the last button at the bottom right. Pepper's Ghost is still on screen.
- would touch: I'd press Tab once more to move the outline to Next object.
- expects: The outline lands on Next object.
- screen truth after: {"at": "/hall/6/", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/031.png

**Action 7**: `key Enter` hit [Next object]
- before it, said happened: yes, one more Tab put the outline on Next object
- sees: The Next object button has the orange outline. Pepper's Ghost is still shown, with the figure moving across the stage.
- would touch: Press Enter on Next object to go to the next exhibit in hall 6, hoping it's the drone show.
- expects: The view moves to the next exhibit in Mid-air.
- screen truth after: {"at": "/#walk-lancework", "day": true, "lang": "en", "title": "6 FIREWORK SET PIECE Hall 6, Mid-air · portraits in fire from 1879", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/032.png

**Action 8**: `key Enter` hit [Next object]
- before it, said happened: yes, Enter moved me to the next exhibit, Firework Set Piece, which is also in Mid-air. It's fire, not drones, so it isn't the show yet. The Next object button still has the outline
- sees: A fireworks frame showing a number in burning lances, a Mid-air sign behind it, and a text panel about fireworks. Next object still has the orange outline.
- would touch: The drone show isn't here, so I'd press Enter on Next object again to keep going through hall 6.
- expects: The view moves to the next exhibit in Mid-air.
- screen truth after: {"at": "/#walk-illusion-transmitter", "day": true, "lang": "en", "title": "6 ILLUSION TRANSMITTER Hall 6, Mid-air · 1980", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/033.png

**Action 9**: `key Enter` hit [Next object]
- before it, said happened: yes, Enter moved me on to Illusion Transmitter, also in Mid-air. It's two bulbs and a camera, not drones either. Next object still has the outline
- sees: The Illusion Transmitter exhibit with two wooden boxes, a bulb in each, and a camera on a tripod. Next object still has the orange outline.
- would touch: Still no drone show. I'd press Enter on Next object again to keep going through hall 6.
- expects: The view moves to the next exhibit in Mid-air.
- screen truth after: {"at": "/#walk-fog-screen", "day": true, "lang": "en", "title": "6 FOG SCREEN Hall 6, Mid-air · prototypes in the 1990s, first shown 2002", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/034.png

**Action 10**: `key Enter` hit [Next object]
- before it, said happened: yes, Enter moved me to Fog Screen, another Mid-air exhibit. It's a sheet of fog with a projected clock, not drones. Next object still has the outline
- sees: A fog screen with a projected digital clock reading 00:00:32, a projector on a stand, and a text panel. Next object still has the orange outline.
- would touch: Not the drone show yet. I'd press Enter on Next object again to go on through hall 6.
- expects: The view moves to the next exhibit in Mid-air.
- screen truth after: {"at": "/#walk-persistence-of-vision", "day": true, "lang": "en", "title": "6 PERSISTENCE OF VISION DISPLAY Hall 6, Mid-air · 1832", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/035.png

**Action 11**: `key Enter` hit [Next object]
- before it, said happened: yes, Enter moved me to Persistence of Vision Display, still in Mid-air. It's a spinning light bar, not drones. Next object still has the outline
- sees: A spinning rotor with lights in a spinning blue ring, showing a blurry display, and a text panel about persistence of vision. Next object still has the orange outline.
- would touch: Still no drones. I'd press Enter on Next object again.
- expects: The view moves to the next exhibit in Mid-air.
- screen truth after: {"at": "/#walk-swept-volume", "day": true, "lang": "en", "title": "6 SWEPT-VOLUME DISPLAY Hall 6, Mid-air · 1961", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/036.png

**Action 12**: `key Enter` hit [Next object]
- before it, said happened: yes, Enter moved me to Swept-Volume Display, still in Mid-air. It's a glass dome with a spiral in light, not drones. Next object still has the outline
- sees: A glass dome with a glowing spiral of light inside, a dark base, and a text panel. Next object still has the orange outline.
- would touch: Still not the drone show. I'd press Enter on Next object again.
- expects: The view moves to the next exhibit in Mid-air.
- screen truth after: {"at": "/#walk-static-volume", "day": true, "lang": "en", "title": "6 STATIC-VOLUME DISPLAY Hall 6, Mid-air · 1996", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/037.png

**Action 13**: `key Enter` hit [Next object]
- before it, said happened: yes, Enter moved me to Static-Volume Display, still in Mid-air. It's a glowing knot in a glass block, not drones. Next object still has the outline
- sees: A glass box with a glowing yellow knot drawn in light, a red-beamed glass block beside it, and a text panel. Next object still has the orange outline.
- would touch: Still no drones. I'd press Enter on Next object again.
- expects: The view moves to the next exhibit in Mid-air.
- screen truth after: {"at": "/#walk-optical-trap", "day": true, "lang": "en", "title": "6 OPTICAL TRAP DISPLAY Hall 6, Mid-air · 2018", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/038.png

**Action 14**: `key Enter` hit [Next object]
- before it, said happened: yes, Enter moved me to Optical Trap Display, still in Mid-air. It's a laser holding a speck and drawing a light loop, not drones. Next object still has the outline
- sees: A laser rig on a black base, with a glowing loop of coloured light drawn in the air above it, and a text panel. Next object still has the orange outline.
- would touch: Still no drone show. I'd press Enter on Next object again.
- expects: The view moves to the next exhibit in Mid-air.
- screen truth after: {"at": "/#walk-acoustic-levitation", "day": true, "lang": "en", "title": "6 ACOUSTIC LEVITATION DISPLAY Hall 6, Mid-air · 2019", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/039.png

**Action 15**: `key Enter` hit [Next object]
- before it, said happened: yes, Enter moved me to Acoustic Levitation Display, still in Mid-air. Sound holds a bead in the air, not drones. I've now gone through several exhibits in hall 6 and none is a drone show
- sees: A grid of ultrasound speakers with a glowing flower shape in the air, and a text panel about a bead held by sound. Next object still has the orange outline.
- would touch: I'll try Next object once more before giving up, in case the drone show is the next one.
- expects: The view moves to the next exhibit in Mid-air.
- screen truth after: {"at": "/#walk-laser-plasma", "day": true, "lang": "en", "title": "6 LASER PLASMA DISPLAY Hall 6, Mid-air · 2006", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/040.png

**GIVEUP** after 15 actions. could not find a show made by drones in the Mid-air hall, only lights, fog, fire and lasers, and I have gone through many of its exhibits
- said happened: no. I went through many exhibits in hall 6, Mid-air, including Pepper's Ghost, Fireworks, Illusion Transmitter, Fog Screen, Persistence of Vision, Swept-Volume, Static-Volume, Optical Trap, Acoustic Levitation and now Laser Plasma. None is a show of drones in the sky
- sees: A laser plasma exhibit with a glowing cube drawn in the air above a black laser unit, and a text panel. Next object still has the orange outline.
- would touch: I can't find the drone show, and I've tried many times. I'd give up here.
- expects: The task ends without the drone show found.
- screen truth at the end: {"at": "/#walk-laser-plasma", "day": true, "lang": "en", "title": "6 LASER PLASMA DISPLAY Hall 6, Mid-air · 2006", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 8: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: lake/041.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The museum front page in English, with a Come in button in the middle bottom and four buttons below it. Nothing is outlined yet.
- would touch: The task says to get in and walk past things. Come in is the first control, so I'd press Tab once to reach it.
- expects: The outline lands on Come in.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: lake/042.png

**Action 2**: `key Enter` hit [1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956]
- before it, said happened: yes, Tab put the outline on Come in
- sees: The Come in button has the orange outline. The hall ahead is the same as before.
- would touch: Press Enter on Come in to go into the museum.
- expects: I go into the museum and can move past exhibits.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/043.png

**Action 3**: `key Tab 5` hit [Next object]
- before it, said happened: yes, Enter took me into the museum. I'm at the split-flap board in hall 1, which shows 00 01 43 now, and the outline is on its title panel
- sees: The split-flap board with the digits 000143, the title panel outlined, and the bottom buttons Way out, Look closer, Make it dark and Next object.
- would touch: To walk past this and on to the next thing, I'd press Tab until the outline reaches Next object, which is five presses from the title panel.
- expects: After five Tab presses, the outline lands on Next object.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/044.png

**Action 4**: `key Enter` hit [Next object]
- before it, said happened: yes, five Tabs put the outline on Next object
- sees: The Next object button is outlined in orange. The split-flap board still shows 000159.
- would touch: Press Enter on Next object to walk past this board to the next thing.
- expects: The view moves to the next exhibit.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/045.png

**DONE** after 4 actions. 
- said happened: yes, Enter moved me past the split-flap board to the Flip-Disc Display, also in Hall 1. That's two exhibits I've walked past, as the task asked. The outline is still on Next object
- sees: A flip-disc display with yellow dots showing 00:02 on a dark board, a 1 Mechanics sign behind it, and a text panel. Next object still has the outline.
- would touch: I've walked past at least two things in the rooms, so the task is done. I'd use done.
- expects: The task is complete.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 9: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: lake/046.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab 3` hit [Look closer]
- before it, said happened: first look
- sees: The Nixie Tube exhibit, a row of glowing numeral tubes on a wooden base, with a text panel. Bottom row: Way out, Look closer, Make it dark, Next object. There is a Step up to it prompt at the top. Nothing is outlined yet.
- would touch: I want to see the back, and earlier the Look closer button turned an object for me, so I'd press Tab three times to reach Look closer.
- expects: After three Tab presses, the outline lands on Look closer.
- screen truth after: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: lake/047.png

**Action 2**: `key Enter` hit [Look closer]
- before it, said happened: yes, three Tabs put the outline on Look closer. The tubes look slightly different now, and the title panel is still outlined from before
- sees: The Look closer button has the orange outline. The Nixie tubes are shown from the front, with the numerals changing.
- would touch: I want to see the back, and Look closer is the control that moves the view, so I'd press Enter.
- expects: The view moves nearer and may turn to show the tubes from another side.
- screen truth after: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "2", "view": "stack", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "say": "Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.", "scrolled": 0}
- picture after: lake/048.png

**Action 3**: `key Tab` hit [Make it dark]
- before it, said happened: partly. Enter zoomed me very close to the mesh on the front of the tubes. I still can't see the back, and I don't see a control that turns the model
- sees: A very close view of the Nixie tubes through a wire mesh, with the numerals glowing orange. The Step back, Look closer, Make it dark and Next object buttons are at the bottom. Look closer has the outline.
- would touch: There's no visible turn button, so I'd press Tab to see whether another control on the page turns the model.
- expects: The outline moves to another control, which might be a Touch it to turn it button.
- screen truth after: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "2", "view": "stack", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "say": "Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.", "scrolled": 0}
- picture after: lake/049.png

**Action 4**: `key ArrowRight` hit [Make it dark]
- before it, said happened: no. Tab only moved the outline to Make it dark. There's still no button that turns the tubes, so I can't see the back that way
- sees: The close view of the mesh with the Make it dark button outlined. The text says to turn the model until I see a tube from the side, but there is no turn button on the page.
- would touch: I know arrow keys, so I'd press the Right arrow to see if it turns the model.
- expects: The model turns a little to the side.
- screen truth after: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "2", "view": "stack", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "say": "Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.", "scrolled": 0}
- picture after: lake/050.png

**Action 5**: `key ArrowRight 4` hit [Make it dark]
- before it, said happened: partly. The Right arrow moved the view a little sideways, so something turns, but it's slow and I still see the mesh and the front
- sees: A close view of the Nixie tube mesh shifted slightly to the side, with the numerals glowing. Make it dark still has the outline.
- would touch: The arrow key does turn the view a little, so I'd press the Right arrow several more times to come round to the back.
- expects: The view keeps turning round toward the back of the tubes.
- screen truth after: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "2", "view": "stack", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "say": "Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.", "scrolled": 0}
- picture after: lake/051.png

**DONE** after 5 actions. 
- said happened: yes, the four Right arrows turned the view all the way round. I now see the tube from the other side, with the hall visible behind it, so I've seen what it looks like from behind
- sees: The Nixie tube seen from its other side, the mesh and glowing numerals on the left and the hall with exhibit signs in the background. Make it dark is outlined.
- would touch: I've seen the back, which is what the task asked for, so I'd use done.
- expects: The task is complete.
- screen truth at the end: {"at": "/piece/nixie-tube/", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "2", "view": "stack", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "say": "Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.", "scrolled": 0}
