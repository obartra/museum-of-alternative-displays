# Visitor ochre (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/ochre/001.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum website, the Museum of Alternative Displays. It shows odd ways of showing pictures: flip boards, flip discs, a water curtain, an old mechanical TV and so on. There is a list of objects with little photos, and three buttons at the bottom: find an object, walk through the halls, language.
- would touch: I would Tab to one of the object cards and press Enter to see it move. It says touch, but I assume Enter does the same. I could also search, walk the halls, or change language.
- expects: Nothing more to press for this task, I am only describing it.
- screen truth at the end: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

## Task 2: find by name
Asked: A friend told you this museum has nixie tubes. You want to see it. Get to it.
First picture: /home/claude/visit/shots/ochre/002.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `key Tab` hit [Split-flap board]
- before it, said happened: first look
- sees: Same front page of the museum. Nixie tubes are not among the cards I can see. There is a Find an object button at the bottom. No outline anywhere yet.
- would touch: I want Find an object. I press Tab once to see where the outline starts.
- expects: An outline appears on the first thing on the page, probably the Split-flap board card or something near the top.
- screen truth after: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ochre/003.png

**Action 2**: `key Shift+Tab` hit [nothing]
- before it, said happened: yes, an orange outline is on the Split-flap board card
- sees: The outline is clear, on the first card. Find an object is at the bottom and there may be lots of cards between here and there.
- would touch: I try going backwards, Shift+Tab, hoping it jumps round to the bottom buttons so I do not have to Tab through every card.
- expects: The outline either goes to something above the first card, or wraps to the Language button at the bottom.
- screen truth after: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ochre/004.png

**Action 3**: `key Shift+Tab` hit [Language]
- before it, said happened: partly, the outline left the first card but now I cannot see it anywhere
- sees: Same front page, no outline visible. It may be on something invisible above, or gone to the browser.
- would touch: I press Shift+Tab again to find the outline, still hoping to reach the bottom buttons from the back.
- expects: The outline shows up on the Language button at the bottom right.
- screen truth after: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ochre/005.png

**Action 4**: `key Shift+Tab 2` hit [Find an object]
- before it, said happened: yes, the outline is now on Language at the bottom right
- sees: The bottom bar has the outline on Language. Find an object is two to the left.
- would touch: Shift+Tab twice to get to Find an object.
- expects: The outline moves to Walk through the halls and then to Find an object.
- screen truth after: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ochre/006.png

**Action 5**: `key Enter` hit [FIND AN OBJECT]
- before it, said happened: yes, outline is on Find an object
- sees: Find an object is outlined.
- would touch: Enter, to open the search.
- expects: A search box opens with the cursor in it, so I can type nixie.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/ochre/007.png

**Action 6**: `type nixie` hit [FIND AN OBJECT]
- before it, said happened: partly, a Find an object screen opened with a search box, but I see no outline or cursor in the box
- sees: A search screen: Type a name box, the list of objects, and a Close button.
- would touch: I just try typing, in case the cursor is already in the box.
- expects: The word nixie appears in the box and the list shrinks to the nixie tubes.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/ochre/008.png

**Action 7**: `key Tab` hit [Type a name]
- before it, said happened: no, nothing appeared in the box, my typing went nowhere
- sees: Same search screen, box still says Type a name, no outline anywhere.
- would touch: I press Tab to bring the outline into the box.
- expects: The outline appears around the Type a name box.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/ochre/009.png

**Action 8**: `type nixie` hit [Type a name]
- before it, said happened: yes, the outline is now round the search box
- sees: Search box outlined, ready for typing.
- would touch: Type nixie.
- expects: nixie shows in the box and only the nixie tubes card is left.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/ochre/010.png

**Action 9**: `key Tab 2` hit [Close]
- before it, said happened: yes, only Nixie tube is left
- sees: One result, Nixie tube, and a blue X in the box to clear it.
- would touch: Tab to the Nixie tube card. The X is probably first, so two Tabs.
- expects: The outline goes to the X and then to the Nixie tube card.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/ochre/011.png

**Action 10**: `key Shift+Tab` hit [Nixie tube]
- before it, said happened: partly, two Tabs went past the card to Close, and the X vanished
- sees: Outline is on Close at the bottom.
- would touch: Shift+Tab once to go back to the Nixie tube card.
- expects: The outline goes onto the Nixie tube card.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/ochre/012.png

**Action 11**: `key Enter` hit [NIXIE TUBE 1955]
- before it, said happened: yes, outline is on the Nixie tube card
- sees: Nixie tube card outlined.
- would touch: Enter to open it.
- expects: A page showing the nixie tubes up close, moving or lit.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}
- picture after: /home/claude/visit/shots/ochre/013.png

**DONE** after 11 actions. 
- said happened: yes, the Nixie tube page is open with the glowing tubes on a plinth, that convinced me
- sees: The Nixie tube exhibit, 1955, with glowing numbers and buttons underneath.
- would touch: Nothing else, I can see the nixie tubes.
- expects: The task is finished.
- screen truth at the end: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

## Task 3: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/ochre/014.png
Screen truth: {"at": "#/object/drone-show", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Drone light show2012", "az": 10}

**Action 1**: `key Shift+Tab` hit [Next object]
- before it, said happened: first look
- sees: A different exhibit now, Drone light show, with a Next object button at the bottom right. No outline visible.
- would touch: I want Next object. It is the last button, so Shift+Tab should reach it from the back like before.
- expects: The outline appears on Next object.
- screen truth after: {"at": "#/object/drone-show", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Drone light show2012", "az": 10}
- picture after: /home/claude/visit/shots/ochre/015.png

**Action 2**: `key Enter` hit [FERROFLUID DISPLAY 1976]
- before it, said happened: yes, outline is on Next object
- sees: Next object outlined, with a small picture of the following exhibit.
- would touch: Enter.
- expects: The next exhibit after Drone light show opens, the one with the white board of dots.
- screen truth after: {"at": "#/object/ferrofluid-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Ferrofluid display1976", "az": 12}
- picture after: /home/claude/visit/shots/ochre/016.png

**DONE** after 2 actions. 
- said happened: yes, the next one opened, Ferrofluid display
- sees: A new exhibit, Ferrofluid display, 1976.
- would touch: Nothing, I am on the one after the last.
- expects: Task finished.
- screen truth at the end: {"at": "#/object/ferrofluid-display", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Ferrofluid display1976", "az": 12}

## Task 4: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/ochre/017.png
Screen truth: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}

**Action 1**: `key Shift+Tab 3` hit [Look closer]
- before it, said happened: first look
- sees: A new exhibit, a moving-letter news sign, with a Look closer button at the bottom showing a small close-up of brushes. No outline visible.
- would touch: Look closer. Counting from the back: Next object, Make it dark, Look closer, so Shift+Tab three times.
- expects: The outline lands on Look closer.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}
- picture after: /home/claude/visit/shots/ochre/018.png

**Action 2**: `key Enter` hit [Step back]
- before it, said happened: yes, outline is on Look closer
- sees: Look closer outlined.
- would touch: Enter.
- expects: The view zooms right in on the part in the small picture, the brushes behind the sign.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}
- picture after: /home/claude/visit/shots/ochre/019.png

**DONE** after 2 actions. 
- said happened: yes, it zoomed right in on the brushes and metal letters, with a line explaining them
- sees: A close-up of the brushes behind the sign, and the button now says Step back.
- would touch: Nothing more, I can see the part very well.
- expects: Task finished.
- screen truth at the end: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["All objects", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/ochre/020.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `key Shift+Tab 2` hit [Walk through the halls]
- before it, said happened: first look
- sees: Back on the front page. Walk through the halls is the middle button at the bottom. No outline yet.
- would touch: Shift+Tab twice from the back: Language, then Walk through the halls.
- expects: The outline lands on Walk through the halls.
- screen truth after: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ochre/021.png

**Action 2**: `key Enter` hit [nothing]
- before it, said happened: yes, outline is on Walk through the halls
- sees: Walk through the halls outlined.
- would touch: Enter.
- expects: A view inside a room of the museum, with some way to move forward, maybe arrow keys or buttons.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/ochre/022.png

**Action 3**: `key Shift+Tab` hit [nothing]
- before it, said happened: yes, I am in a hall looking at the Split-flap board
- sees: Room 1, Mechanics, with buttons Leave the walk, Look at it, Make it dark, Next object. No outline visible.
- would touch: Next object, to walk on. It is last, so one Shift+Tab.
- expects: The outline appears on Next object.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/ochre/023.png

**Action 4**: `key Shift+Tab` hit [Next object]
- before it, said happened: no, no outline appeared anywhere
- sees: Same hall view, only the clock changed. I do not know where I am on the page.
- would touch: Press Shift+Tab again to find the outline, as it took two presses the first time on the front page.
- expects: The outline appears on Next object.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/ochre/024.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes, outline now on Next object
- sees: Next object outlined.
- would touch: Enter to walk to the next thing.
- expects: The view moves along to the second object in the room.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/ochre/025.png

**Action 6**: `key Enter` hit [Next object]
- before it, said happened: yes, I walked to the Flip-disc display and the outline stayed on Next object
- sees: Second object, Flip-disc display, in the Mechanics room.
- would touch: Enter again to pass one more.
- expects: I walk on to a third object.
- screen truth after: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/ochre/026.png

**DONE** after 6 actions. 
- said happened: yes, now at the Water curtain display, so I have gone past the split-flap board and the flip-disc display
- sees: Third object in the hall.
- would touch: Nothing more, I walked in and went past two things.
- expects: Task finished.
- screen truth at the end: {"at": "#/walk", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}

## Task 6: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/ochre/027.png
Screen truth: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 16}

**Action 1**: `key Tab` hit [Touch it to see the back]
- before it, said happened: first look
- sees: A Magic lantern exhibit. A label over the picture says Touch it to see the back. I cannot touch. No outline visible.
- would touch: I hope that label or the picture can be reached with Tab. It is the first thing on the page, so one Tab.
- expects: An outline appears around the picture or around the Touch it to see the back label.
- screen truth after: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 16}
- picture after: /home/claude/visit/shots/ochre/028.png

**Action 2**: `key Enter` hit [Touch it to see the front]
- before it, said happened: yes, the outline is on the Touch it to see the back label
- sees: That label is really a button and it is outlined.
- would touch: Enter.
- expects: The view turns round and I see the lantern from behind.
- screen truth after: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": -164}
- picture after: /home/claude/visit/shots/ochre/029.png

**DONE** after 2 actions. 
- said happened: yes, the view turned round and I see it from behind, and the button now says see the front
- sees: The back of the screen on its poles, with the little table and lantern behind it.
- would touch: Nothing more, I have seen the back.
- expects: Task finished.
- screen truth at the end: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to see the front", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": -164}

## Task 7: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/ochre/030.png
Screen truth: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

**Action 1**: `key Shift+Tab 2` hit [Make it dark]
- before it, said happened: first look
- sees: A Neon sign exhibit with a Make it dark button at the bottom. No outline visible.
- would touch: Make it dark. It is second from the back, so Shift+Tab twice.
- expects: The outline lands on Make it dark.
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}
- picture after: /home/claude/visit/shots/ochre/031.png

**Action 2**: `key Enter` hit [Make it light]
- before it, said happened: yes, outline is on Make it dark
- sees: Make it dark outlined.
- would touch: Enter.
- expects: The room goes dark like night and the neon glows.
- screen truth after: {"at": "#/object/neon-sign", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}
- picture after: /home/claude/visit/shots/ochre/032.png

**DONE** after 2 actions. 
- said happened: yes, it is night now with a moon and city lights, and the neon sign glows
- sees: The whole page went dark and the button says Make it light.
- would touch: Nothing more, I can see it at night.
- expects: Task finished.
- screen truth at the end: {"at": "#/object/neon-sign", "day": false, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it light", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/ochre/033.png
Screen truth: {"at": "#/object/kinetic-mirror", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Kinetic mirror1999", "az": 18}

**Action 1**: `key Shift+Tab 4` hit [All objects]
- before it, said happened: first look
- sees: A Kinetic mirror exhibit. There is an All objects button with a back arrow at the bottom left. No outline visible.
- would touch: All objects, I think it goes back to the front page list. It is fourth from the back, so Shift+Tab four times.
- expects: The outline lands on All objects.
- screen truth after: {"at": "#/object/kinetic-mirror", "day": true, "lang": "en", "chip": "Touch it to see the back", "keys": ["All objects", "Look closer", "Make it dark", "Next object"], "title": "Kinetic mirror1999", "az": 18}
- picture after: /home/claude/visit/shots/ochre/034.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, outline is on All objects
- sees: All objects outlined.
- would touch: Enter.
- expects: The front page with the museum title and the list of object cards opens.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 18}
- picture after: /home/claude/visit/shots/ochre/035.png

**DONE** after 2 actions. 
- said happened: yes, I am back on the front page with the museum title and all the objects, though no outline is showing
- sees: The same front page I saw at the start.
- would touch: Nothing more.
- expects: Task finished.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "az": 18}

## Task 9: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/ochre/036.png
Screen truth: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}

**Action 1**: `key Shift+Tab` hit [Language]
- before it, said happened: first look
- sees: The front page again, with a Language button at the bottom right. No outline visible.
- would touch: Language. It is the last button, so one Shift+Tab.
- expects: The outline lands on Language.
- screen truth after: {"day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ochre/037.png

**Action 2**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes, outline is on Language
- sees: Language outlined.
- would touch: Enter to see the languages.
- expects: A list of languages opens, including Español.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/ochre/038.png

**Action 3**: `key Tab 4` hit [Español]
- before it, said happened: yes, a list of languages opened, though I see no outline
- sees: Language list: Català, Deutsch, English (black, chosen), Español and more.
- would touch: Español. Going left to right it is the fourth one, so Tab four times.
- expects: The outline lands on Español.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/ochre/039.png

**Action 4**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes, outline is on Español
- sees: Español outlined in the language list.
- would touch: Enter.
- expects: The language changes to Spanish and I see the front page with Spanish text.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/ochre/040.png

**DONE** after 4 actions. 
- said happened: yes, everything is now in Spanish: Museo de Pantallas Alternativas, the cards and the buttons
- sees: The front page in Spanish.
- would touch: Nothing more, my cousin can read it.
- expects: Task finished.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "keys": ["Buscar un objeto", "Pasear por las salas", "Idioma"], "title": "Museo de Pantallas Alternativas"}

## Task 10: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/ochre/041.png
Screen truth: {"at": "#/walk/stereoscope", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "7Depth", "hallPiece": "stereoscope", "az": 0}

**Action 1**: `key Shift+Tab 5` hit [Touch an object to walk to it]
- before it, said happened: first look
- sees: Walking in room 7, Depth, at a stereoscope. There is a Leave the walk button at the bottom left. No outline visible.
- would touch: Leave the walk, which I take to mean getting out of the building. It is fourth from the back, but last time in the walk one press showed nothing, so Shift+Tab five times.
- expects: The outline lands on Leave the walk.
- screen truth after: {"at": "#/walk/stereoscope", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "7Depth", "hallPiece": "stereoscope", "az": 0}
- picture after: /home/claude/visit/shots/ochre/042.png

**Action 2**: `key Tab` hit [Leave the walk]
- before it, said happened: partly, the outline appeared but one step further back than I meant, on the Touch an object label
- sees: Outline on the label over the picture. Leave the walk is just after it.
- would touch: Tab once forward to Leave the walk.
- expects: The outline moves to Leave the walk.
- screen truth after: {"at": "#/walk/stereoscope", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "7Depth", "hallPiece": "stereoscope", "az": 0}
- picture after: /home/claude/visit/shots/ochre/043.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, outline is on Leave the walk
- sees: Leave the walk outlined.
- would touch: Enter.
- expects: I leave the building and go back to the front page with the list of objects.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "stereoscope"}
- picture after: /home/claude/visit/shots/ochre/044.png

**DONE** after 3 actions. 
- said happened: yes, I am out of the walk and back on the front page
- sees: The front page with the object list.
- would touch: Nothing more, I have left the building.
- expects: Task finished and the test ends.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "keys": ["Find an object", "Walk through the halls", "Language"], "title": "Museum of Alternative Displays", "hallPiece": "stereoscope"}
