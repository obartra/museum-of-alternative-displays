# Visitor jade (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: jade/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows a picture in many ways, from flipping boards to holograms. There is a hallway with display exhibits on both sides, a Come in button, and a bottom bar with Find an object, Choose a hall, Language and About this museum.
- would touch: I would read the bottom bar and the text first. Then I would press Come in to enter, since the task asks what I can do here, and I would use the keyboard to focus it.
- expects: Pressing Come in would take me into the museum hall.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: jade/002.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab 3` hit [Find an object]
- before it, said happened: yes, the task changed to the Spanish request and the page is the same museum entrance
- sees: The same museum entrance. At the bottom there are four buttons: Find an object, Choose a hall, Language and About this museum. Language has a globe icon.
- would touch: The Language button, since it is the only one about changing the language. I would Tab over to it and press Enter.
- expects: A menu or list of languages opens so I can choose Spanish.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jade/003.png

**Action 2**: `key Tab 2` hit [Language]
- before it, said happened: partly. The outline did not land on Language. It is on Find an object, the first button in the bottom bar, so I have to keep going
- sees: The first button, Find an object, has the orange outline. Language is the third button, with the globe icon.
- would touch: I would press Tab twice more to move the outline from Find an object to Language.
- expects: The outline moves to Language after two Tabs.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jade/004.png

**Action 3**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes. The outline is now on Language, the third button
- sees: The Language button has the orange outline. Its globe icon is above the word Language.
- would touch: I would press Enter to open the Language button, to look for Spanish.
- expects: A list of languages opens, and I can pick Español.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: jade/005.png

**Action 4**: `key Tab` hit [Go back]
- before it, said happened: yes. The Language list opened
- sees: A Language list. Català, Deutsch, English, Español, and more below. English is dark, so it looks like the one in focus or chosen. Go back is at the bottom.
- would touch: Español, so the cousin can read it. I would Tab once to move the outline down to Español, then press Enter.
- expects: The outline moves to Español after one Tab.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: jade/006.png

**Action 5**: `key Shift+Tab 2` hit [nothing]
- before it, said happened: no. The outline jumped to Go back at the bottom, not to Español
- sees: The outline is on Go back at the bottom of the screen. The Language list continues below Español, but I cannot see past it.
- would touch: I would press Shift+Tab to go back up the list, toward Español, and check where the outline lands.
- expects: The outline moves up from Go back to the item just above it, and after one more Shift+Tab it should reach Español.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: jade/007.png

**Action 6**: `key Shift+Tab` hit [繁體中文]
- before it, said happened: partly. The outline has gone from Go back, and I cannot see it on any item now. It may be on something below Español that I cannot see
- sees: The Language list. Català, Deutsch, English dark, Español, and a cut-off item at the bottom. No orange outline is visible. Go back is at the bottom without the outline.
- would touch: I would press Shift+Tab once more to go up toward Español, since I can see Español and want the outline on it.
- expects: The outline appears on Español or on the item just under it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 1315}
- picture after: jade/008.png

**Action 7**: `scroll up` hit [繁體中文]
- before it, said happened: partly. The outline is now on 繁體中文 at the bottom of the list, and the page scrolled down to show it. Español is further up, so I am lost in the list
- sees: The Language list scrolled to the bottom. I see Русский, 日本語, 한국어, 简体中文, and 繁體中文 with the orange outline. Go back is at the bottom. I cannot read most of these languages, so I cannot find Español from here.
- would touch: I would scroll up to go back to the list and find Español.
- expects: The page scrolls up, so I can see Español again.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 931}
- picture after: jade/009.png

**Action 8**: `scroll up` hit [繁體中文]
- before it, said happened: yes. The page scrolled up, and I can see Nederlands, Polski, Português, Русский and 日本語. Español is not in view yet
- sees: The middle of the Language list: Nederlands, Polski, Português, Русский, 日本語. No outline is visible. Go back is at the bottom.
- would touch: I would keep scrolling up until I see Español, which should be above Nederlands.
- expects: More of the list appears above, and Español is among the names I can read.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 547}
- picture after: jade/010.png

**Action 9**: `scroll up` hit [繁體中文]
- before it, said happened: yes. I can see Esperanto, Français, Italiano, Nederlands and Polski now. Español should be just above Esperanto
- sees: The Language list shows Esperanto, Français, Italiano, Nederlands and Polski. The top of the list is above the screen. No outline is visible.
- would touch: I would scroll up a little more to find Español just above Esperanto.
- expects: Español comes into view above Esperanto.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 163}
- picture after: jade/011.png

**Action 10**: `key Shift+Tab 11` hit [Español]
- before it, said happened: yes. Español is now on screen, above Esperanto. I still cannot see the outline on it
- sees: The Language list, with English dark, Español in its box, Esperanto below it. No orange outline is visible on the screen now. The outline was last on 繁體中文 at the bottom of the list.
- would touch: I would press Shift+Tab to move the outline back up the list from 繁體中文 toward Español. It is about eleven items up.
- expects: After about eleven Shift+Tab presses the outline should be on Español.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 211}
- picture after: jade/012.png

**Action 11**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes. The outline is now on Español
- sees: The Language list. The orange outline is on Español. English is still dark.
- would touch: Español, with Enter, so the page changes to Spanish for my cousin.
- expects: The page changes to Spanish.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: jade/013.png

**DONE** after 11 actions. 
- said happened: yes. The whole page is now in Spanish: the title reads Museo de pantallas alternativas, the button reads Entrar, and the bottom bar reads Buscar un objeto, Elegir una sala, Idioma and Sobre el museo
- sees: The museum entrance in Spanish. Title, description, Entrar button and the four bottom buttons are all Spanish now.
- would touch: Nothing more. I would be done with this one since the whole thing is in Spanish.
- expects: The next task comes.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 3: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: jade/014.png
Screen truth: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: yes. The task changed to a new museum object, Mechanical Television, and I am at the first object
- sees: A museum exhibit: a mechanical television, a spinning disc with a magnifier window, with a panel on the right about it. Bottom bar: Way out, Look closer, Make it dark, and Next object, which is dark. Step up to it is at the top. Nothing is outlined yet.
- would touch: Next object, at the bottom right, to go to the one after this. I would Tab until its outline shows, then press Enter.
- expects: The outline moves to Next object after a Tab.
- screen truth after: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/015.png

**Action 2**: `key Tab 5` hit [Next object]
- before it, said happened: partly. The outline is on Skip to content at the top left, not on Next object. I expected Next object
- sees: A Skip to content link at the top left has the outline. Below it, Step up to it, the mechanical television, and the bottom bar with Way out, Look closer, Make it dark, Next object.
- would touch: Next object. From Skip to content it is about five Tabs away: Step up, Way out, Look closer, Make it dark, then Next object.
- expects: After five Tabs the outline lands on Next object.
- screen truth after: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/016.png

**Action 3**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is now on Next object
- sees: The Mechanical Television exhibit. The orange outline is on Next object at the bottom right.
- would touch: Next object, with Enter, to go to the object after this one.
- expects: The page moves to the next exhibit.
- screen truth after: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/017.png

**DONE** after 3 actions. 
- said happened: yes. The page moved to the next object, Kinetic Mirror, Hall 1, Mechanics, 1999, which is the one after Mechanical Television
- sees: The Kinetic Mirror exhibit, an octagonal wooden picture of a person, with its text panel on the right. Next object still has the outline.
- would touch: Nothing more. I would be done, since I have gone on to the object after the one I was looking at.
- expects: The next task comes.
- screen truth at the end: {"at": "/#walk-kinetic-mirror", "day": true, "lang": "en", "title": "1 KINETIC MIRROR Hall 1, Mechanics · 1999", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 4: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: jade/018.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: partly. The task changed, and the museum entrance is back in English. The Spanish I chose before is not showing here, which I did not expect
- sees: The museum entrance in English. Come in button in the middle bottom, and four buttons below: Find an object, Choose a hall, Language and About this museum. Nothing is outlined.
- would touch: Come in, so I can walk through the rooms. I would Tab to it and press Enter.
- expects: I go inside the museum and see the rooms and exhibits.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jade/019.png

**Action 2**: `key Tab` hit [Come in]
- before it, said happened: partly. The outline is on Skip to content at the top left, the first thing in the page
- sees: Skip to content link has the outline. Come in is further in the page, after it.
- would touch: Come in. I would press Tab once more to move from Skip to content to Come in, then Enter.
- expects: The outline moves to Come in.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jade/020.png

(test fault, not the site: Page.wait_for_timeout: Page crashed)

**Action 4**: `key Enter` hit [nothing]
- before it, said happened: yes. The outline is now on Come in
- sees: The Come in button in the middle bottom has the orange outline.
- would touch: Come in, with Enter, to go inside the museum.
- expects: I go into the museum, and the view moves into the hall.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jade/021.png

**Action 5**: `key Tab 2` hit [Come in]
- before it, said happened: no. I pressed Come in, but the picture is the same entrance, and it looks like the page reloaded. No outline is visible
- sees: The same museum entrance. Come in button in the middle, four buttons below. No outline is visible anywhere.
- would touch: Come in again. I would Tab until the outline is on it, which is two Tabs from the top of the page, then press Enter.
- expects: The outline lands on Come in after two Tabs.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jade/022.png

**Action 6**: `key Space` hit [1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956]
- before it, said happened: yes. The outline is on Come in again
- sees: The Come in button has the orange outline.
- would touch: Come in, with Space this time, in case Enter did nothing last time.
- expects: I go inside, and the view moves into the rooms.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/023.png

**Action 7**: `key Tab` hit [Step up to it]
- before it, said happened: yes. I am inside the museum now. The first thing I see is the Split-Flap Board, Hall 1, 1956
- sees: Inside the hall: the Split-Flap Board with its flaps showing 213837, a text panel on the right, and the bottom bar with Way out, Look closer, Make it dark and Next object. Nothing is outlined.
- would touch: Next object, to walk past this one to another thing in the hall.
- expects: The outline reaches Next object after a few Tabs, and then I can press Enter.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/024.png

**Action 8**: `key Tab 4` hit [Next object]
- before it, said happened: partly. The outline went to Step up to it at the top, not to Next object
- sees: Step up to it at the top has the outline. The bottom bar is Way out, Look closer, Make it dark, Next object.
- would touch: Next object. It is four Tabs on from Step up to it.
- expects: After four Tabs the outline is on Next object.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/025.png

**Action 9**: `key Enter` hit [Next object]
- before it, said happened: yes. The outline is now on Next object
- sees: The Split-Flap Board exhibit. The orange outline is on Next object at the bottom right.
- would touch: Next object, with Enter, to walk on past this one.
- expects: The page moves to the next exhibit in the hall.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/026.png

**Action 10**: `key Enter` hit [Next object]
- before it, said happened: yes. The page moved on to the Flip-Disc Display. That makes one thing I have walked past in this room, the Split-Flap Board. I want to go past one more to make two
- sees: The Flip-Disc Display, a yellow dot board showing 21:39 with a portrait of Paul Nipkow. Next object still has the outline.
- would touch: Next object again, with Enter, to pass the Flip-Disc Display too.
- expects: The page moves to a third exhibit.
- screen truth after: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/027.png

**DONE** after 10 actions. 
- said happened: yes. I walked past the Split-Flap Board and the Flip-Disc Display, and now I am at the Water Curtain Display. That is more than two things, so I stroll through
- sees: The Water Curtain Display, a frame of valves above a basin, with its text panel. Next object still has the outline.
- would touch: Nothing more. I would be done, since I have walked past at least two things in the hall.
- expects: The next task comes.
- screen truth at the end: {"at": "/#walk-water-curtain", "day": true, "lang": "en", "title": "1 WATER CURTAIN DISPLAY Hall 1, Mechanics · patent applied for in 1978", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

(test fault, not the site: Page.wait_for_timeout: Page crashed)

**DONE** after 0 actions. 
- said happened: yes. I walked past the Split-Flap Board and the Flip-Disc Display, and now I am at the Water Curtain Display. That is more than two things, so I stroll through
- sees: The Water Curtain Display, a frame of valves above a basin, with its text panel. Next object still has the outline.
- would touch: Nothing more. I would be done, since I have walked past at least two things in the hall.
- expects: The next task comes.
- screen truth at the end: {"at": "/#walk-news-zipper", "day": true, "lang": "en", "title": "2 MOVING-LETTER NEWS SIGN Hall 2, Glass and glow · 1928", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 6: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: jade/028.png
Screen truth: {"at": "/#walk-stereoscope", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A Stereoscope and 3D Glasses exhibit, Hall 7, Depth, 1838, with a panel on the right. Bottom bar: Way out, Look closer, Make it dark, Next object. I do not see an outline.
- would touch: Way out, to leave this room and get back toward the front of the museum.
- expects: Way out takes me back out toward the entrance.
- screen truth after: {"at": "/#walk-stereoscope", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/029.png

**Action 2**: `key Tab 2` hit [Way out]
- before it, said happened: partly. The outline is on Skip to content at the top left, not on Way out
- sees: Skip to content has the outline. Way out is in the bottom bar, two Tabs on, after Step up to it.
- would touch: Way out, two Tabs on from here.
- expects: After two Tabs the outline is on Way out.
- screen truth after: {"at": "/#walk-stereoscope", "day": true, "lang": "en", "title": "7 STEREOSCOPE AND 3D GLASSES Hall 7, Depth · 1838", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/030.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is now on Way out
- sees: The Stereoscope exhibit, with the outline on Way out at the bottom left.
- would touch: Way out, with Enter, to leave this room.
- expects: The view leaves the room and goes back toward the front of the museum.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jade/031.png

**DONE** after 3 actions. 
- said happened: yes. Way out took me back to the front page, the museum entrance with Come in, the same screen as in my first task
- sees: The museum entrance, Museum of Alternative Displays, with the Come in button and the four bottom buttons. This is the same first page I saw at the start.
- would touch: Nothing more. I am back on the front page, so I would be done.
- expects: The next task comes.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 7: find by name
Asked: A friend told you this museum has the camera obscura. You want to see it. Get to it.
First picture: jade/032.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: The museum entrance again. The bottom bar has Find an object first, which looks like a search. I do not see an outline yet.
- would touch: Find an object, since I want the camera obscura and a search should find it by name. I would Tab to it and press Enter.
- expects: A search box opens where I can type camera obscura.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jade/033.png

**Action 2**: `key Tab 2` hit [Find an object]
- before it, said happened: partly. The outline is on Skip to content at the top left
- sees: Skip to content has the outline. Find an object is in the bottom bar, after Come in.
- would touch: Find an object. I would Tab two more times to reach it.
- expects: After two Tabs the outline is on Find an object.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: jade/034.png

**Action 3**: `key Enter` hit [INPUT]
- before it, said happened: yes. The outline is on Find an object
- sees: The Find an object button in the bottom bar has the outline.
- would touch: Find an object, with Enter, to search for the camera obscura.
- expects: A search screen opens where I can type a name.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: jade/035.png

**Action 4**: `type camera obscura` hit [INPUT]
- before it, said happened: yes. The Find an object screen opened, and the outline is in the Type a name box
- sees: Find an object: a Type a name box with the outline, and a list of objects with pictures below: Split-flap board, Flip-disc display, and more. Go back is at the bottom.
- would touch: The name box, and I would type camera obscura into it, since that is what my friend said.
- expects: The list narrows to objects that match camera obscura.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: jade/036.png

**Action 5**: `key Tab` hit [Camera obscura]
- before it, said happened: yes. Typing gave one result, Camera obscura
- sees: The search for camera obscura shows one result, Camera obscura, with a picture of a wooden box. The outline is still in the name box.
- would touch: The Camera obscura result. I would Tab once to move the outline onto it, then press Enter.
- expects: The outline moves to the Camera obscura result.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: jade/037.png

**Action 6**: `key Enter` hit [4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE]
- before it, said happened: yes. The outline is now on the Camera obscura result
- sees: The Camera obscura result has the outline. It shows a picture of the wooden camera obscura box.
- would touch: The Camera obscura result, with Enter, to go to it.
- expects: The camera obscura exhibit opens.
- screen truth after: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: jade/038.png

**DONE** after 6 actions. 
- said happened: yes. The Camera obscura exhibit is open, in Hall 4, Light valves
- sees: The Camera obscura exhibit: a wooden chamber with a view of a town projected upside down on a sheet. The panel on the right explains it. Bottom: Step back, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have got to the camera obscura, which is what the friend said I would find.
- expects: The next task comes.
- screen truth at the end: {"at": "/piece/camera-obscura/", "day": true, "lang": "en", "title": "4 CAMERA OBSCURA Hall 4, Light valves · about 300 BCE", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 8: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: jade/039.png
Screen truth: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: Pepper's Ghost in Hall 6, Mid-air, 1862. A stage with a pale ghost figure. The bottom bar has Way out, Look closer, Make it dark and Next object. I see no outline.
- would touch: Look closer, to see a small part of it really close, the way I want to with my nose almost on it.
- expects: The view zooms in on part of the exhibit.
- screen truth after: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/040.png

**Action 2**: `key Tab 3` hit [Look closer]
- before it, said happened: partly. The outline is on Skip to content at the top left
- sees: Skip to content has the outline. Look closer is in the bottom bar, after Step up to it and Way out.
- would touch: Look closer. It is three Tabs on from Skip to content.
- expects: After three Tabs the outline is on Look closer.
- screen truth after: {"at": "/#walk-peppers-ghost", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/041.png

**Action 3**: `key Enter` hit [Look closer]
- before it, said happened: yes. The outline is now on Look closer
- sees: Pepper's Ghost, with the outline on Look closer in the bottom bar.
- would touch: Look closer, with Enter, to see a small part of the exhibit up close.
- expects: The view zooms in closer to the exhibit.
- screen truth after: {"at": "/piece/peppers-ghost/", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: jade/042.png

**DONE** after 3 actions. 
- said happened: yes. The view zoomed in close to the ghost and the stage, and the button changed to Step back
- sees: A close view of Pepper's Ghost: the pale ghost figure on the stage, the red curtain and the chair, with a Touch it to turn it hint. Look closer still has the outline.
- would touch: Nothing more. I have looked closely at this part of the exhibit, which is what the task asks for.
- expects: The next task comes.
- screen truth at the end: {"at": "/piece/peppers-ghost/", "day": true, "lang": "en", "title": "6 PEPPER'S GHOST Hall 6, Mid-air · 1862", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 9: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: jade/043.png
Screen truth: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key ArrowRight` hit [nothing]
- before it, said happened: first look
- sees: Vector Display, Hall 2, Glass and glow, 1951. A green clock screen on a box, with a light pen on a shelf, shown from the front. I see no button that turns it.
- would touch: I would try the arrow keys to turn the object round, since I cannot use a mouse, to see its back.
- expects: The object turns a little to the side, so I can see more of it.
- screen truth after: {"at": "/#walk-storage-tube", "day": true, "lang": "en", "title": "2 STORAGE TUBE TERMINAL Hall 2, Glass and glow · 1963 in an oscilloscope, 1968 as a display", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/044.png

**Action 2**: `key ArrowLeft` hit [nothing]
- before it, said happened: no. The arrow key did not turn the Vector Display. It moved me to the next exhibit, Storage Tube Terminal, Hall 2
- sees: Storage Tube Terminal, Hall 2, with a small green screen on a cabinet and a text panel. Bottom bar: Way out, Look closer, Make it dark, Next object. No outline is visible.
- would touch: I would go back to the Vector Display with ArrowLeft, since I want to see that one from behind, and look for a turn control on it.
- expects: The Vector Display comes back, and I can look for a control to turn it.
- screen truth after: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/045.png

**Action 3**: `key Tab` hit [Skip to content]
- before it, said happened: yes. The Vector Display is back on screen, seen from the front. I still cannot see a control that turns it, so I need to look for one
- sees: The Vector Display from the front, with a clock on its green screen and a light pen on the shelf. No Touch it to turn it hint. Bottom bar: Way out, Look closer, Make it dark, Next object.
- would touch: Look closer, since the zoomed view might let me turn the object or walk round it.
- expects: The Look closer view shows the object closer, and it might have a control to turn it.
- screen truth after: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/046.png

**Action 4**: `key Tab 3` hit [Look closer]
- before it, said happened: partly. The outline is on Skip to content, not on Look closer
- sees: Skip to content has the outline. Look closer is three Tabs on, after Step up to it and Way out.
- would touch: Look closer, three Tabs on.
- expects: After three Tabs the outline is on Look closer.
- screen truth after: {"at": "/#walk-vector-display", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/047.png

**Action 5**: `key Enter` hit [Look closer]
- before it, said happened: yes. The outline is on Look closer
- sees: The Vector Display with the outline on Look closer.
- would touch: Look closer, with Enter, to see if the view lets me get round to the back.
- expects: A closer view opens, and maybe a control to turn the object.
- screen truth after: {"at": "/piece/vector-display/", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: jade/048.png

**Action 6**: `key ArrowRight 4` hit [Look closer]
- before it, said happened: yes. The close view opened, and it says Touch it to turn it
- sees: The Vector Display in close view, turned a little to the side, with a Touch it to turn it hint at the bottom. Step back is the first button.
- would touch: The turn hint. I cannot touch, so I would try the arrow keys to turn the object round to see its back.
- expects: The object turns round, so I can see its back.
- screen truth after: {"at": "/piece/vector-display/", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: jade/049.png

**DONE** after 6 actions. 
- said happened: yes. The arrow keys turned the Vector Display, and now I can see its back: a green metal case with a vent grille, and the knobs at the side
- sees: The back and side of the Vector Display: a green box with a ventilation grille, the screen edge on the left, and the Touch it to turn it hint.
- would touch: Nothing more. I have seen what it looks like from behind, so I would be done.
- expects: The next task comes.
- screen truth at the end: {"at": "/piece/vector-display/", "day": true, "lang": "en", "title": "2 VECTOR DISPLAY Hall 2, Glass and glow · 1951", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 10: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: jade/050.png
Screen truth: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: Flip-Disc Display, Hall 1, with the yellow dot board showing 21:44. The text says to switch the daylight off to see it at night. The bottom bar has Make it dark. I see no outline.
- would touch: Make it dark, which turns off the daylight so I can see how it looks at night.
- expects: The room goes dark, and the board stays lit.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/051.png

**Action 2**: `key Tab 4` hit [Make it dark]
- before it, said happened: partly. The outline is on Skip to content at the top left
- sees: Skip to content has the outline. Make it dark is in the bottom bar, four Tabs on.
- would touch: Make it dark, four Tabs on.
- expects: After four Tabs the outline is on Make it dark.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/052.png

**Action 3**: `key Enter` hit [Make it light]
- before it, said happened: yes. The outline is on Make it dark
- sees: The Flip-Disc Display with the outline on Make it dark.
- would touch: Make it dark, with Enter, to switch the daylight off.
- expects: The room goes dark and the board is shown lit at night.
- screen truth after: {"at": "/#walk-flip-disc", "day": false, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: jade/053.png

**DONE** after 3 actions. 
- said happened: yes. The room went dark, and the board stays lit with its yellow dots showing 21:45, so I can see how it looks at night. The button now says Make it light
- sees: The Flip-Disc Display in the dark: the room is blue-black and the board shows its yellow time 21:45 lit up. The button now reads Make it light.
- would touch: Nothing more. I have seen how it looks at night, so I would be done.
- expects: The task is over, and the phone says THE END.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": false, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
