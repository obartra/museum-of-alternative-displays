# Visitor isle (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/isle/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**DONE** after 0 actions. 
- said happened: first look
- sees: A web museum called Museum of Alternative Displays, about different ways of showing a picture. There is a 3D room with windows and a split-flap clock showing the time on a concrete block marked 1, a name plate saying Split-flap board 1956, a short description, and buttons for Menu, Look closer, Make it dark and Next object.
- would touch: Nothing yet. I can go through objects with Next object, look closer, switch to dark, or open the menu. The pill says Touch it to turn it, which I can't do since I don't touch, and I see no focus outline yet.
- expects: Saying done will move me to the next task.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 2: find by name
Asked: A friend told you this museum has nixie tubes. You want to see it. Get to it.
First picture: /home/claude/visit/shots/isle/002.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: Same room with the split-flap clock. No outline anywhere yet.
- would touch: I press Tab to find where I am. I want the Menu, which probably lists the objects including nixie tubes.
- expects: A focus outline appears on the first thing I can use, maybe the Touch it to turn it pill or the Menu button.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/isle/003.png

**Action 2**: `key Tab` hit [Who made it, and sources]
- before it, said happened: yes, a clear orange outline appeared on the Touch it to turn it pill
- sees: Orange outline around the turn-it pill. The Menu button is below.
- would touch: Tab once more to move to the Menu button.
- expects: The outline moves to Menu at the bottom left.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/isle/004.png

**Action 3**: `key Tab` hit [Menu]
- before it, said happened: no, the outline did not go to Menu. The page jumped a long way down and the outline is on a Who made it, and sources button
- sees: Text about the split-flap board, good at and fails at lists, and the outlined sources button above the bottom bar.
- would touch: Tab again. The bottom bar should come after this, starting with Menu.
- expects: The outline moves to the Menu button in the bottom bar.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/isle/005.png

**Action 4**: `key Enter` hit [MENU]
- before it, said happened: yes, the outline is now on Menu
- sees: Outline on the Menu button at the bottom left.
- would touch: Press Enter on Menu to find a list of objects with nixie tubes.
- expects: A menu opens listing the museum objects or ways to get to them.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/isle/006.png

**Action 5**: `key Tab` hit [Go back to the start]
- before it, said happened: yes, a Menu page opened, but I see no outline anywhere on it
- sees: A menu: Go back to the start, Find an object, Walk through the halls, Language, About this museum, and Close.
- would touch: Find an object is what I want. I press Tab to see where the outline lands.
- expects: An outline appears on Go back to the start, the first item.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/isle/007.png

**Action 6**: `key Tab` hit [Find an object]
- before it, said happened: yes, the outline is on Go back to the start
- sees: Menu with the first item outlined.
- would touch: Tab to Find an object.
- expects: The outline moves down to Find an object.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/isle/008.png

**Action 7**: `key Enter` hit [FIND AN OBJECT]
- before it, said happened: yes, outline moved to Find an object
- sees: Find an object outlined.
- would touch: Enter to open it and look for nixie tubes.
- expects: A search box or list of objects appears, maybe with the cursor already in the box.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/isle/009.png

**Action 8**: `key Tab` hit [Type a name]
- before it, said happened: yes, Find an object opened with a name box and picture cards, but no outline shows that I am in the box
- sees: A Type a name box and a grid of objects. No nixie tubes visible in this part.
- would touch: Typing nixie would be quickest. I see no outline, so I press Tab to get into the box.
- expects: The outline appears on the Type a name box.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/isle/010.png

**Action 9**: `type nixie` hit [Type a name]
- before it, said happened: yes, the outline is on the name box
- sees: Name box outlined, objects below.
- would touch: Type nixie to filter the list.
- expects: The list narrows to a nixie tube card.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/isle/011.png

**Action 10**: `key Tab` hit [Nixie tube]
- before it, said happened: yes, only the Nixie tube card is left
- sees: Box says nixie with a small x to clear it, and one card, Nixie tube.
- would touch: Tab towards the card. The little x might take the outline first.
- expects: The outline goes to the x clear button, and one more Tab would reach the Nixie tube card.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/isle/012.png

**Action 11**: `key Enter` hit [NIXIE TUBE 1955]
- before it, said happened: partly, the outline went straight to the Nixie tube card instead of the little x, which is better
- sees: Nixie tube card outlined.
- would touch: Enter to open it.
- expects: The room appears with the nixie tubes on a block, with their name and description.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}
- picture after: /home/claude/visit/shots/isle/013.png

**DONE** after 11 actions. 
- said happened: yes, the Nixie tube opened with the glowing tubes on block 2. That convinced me
- sees: Nixie tube 1955, six glowing tubes showing the time, description and bottom buttons. No outline visible, the name plate is orange.
- would touch: Nothing, I found what I wanted.
- expects: The next task comes.
- screen truth at the end: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

## Task 3: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/isle/014.png
Screen truth: {"at": "#/object/drone-show", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Drone light show2012", "az": 10}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: Now it is the Drone light show, 2012. I want the one after it. Next object is bottom right. No outline.
- would touch: Tab to find the outline and get to Next object.
- expects: An outline appears, probably on the turn-it pill first.
- screen truth after: {"at": "#/object/drone-show", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Drone light show2012", "az": 10}
- picture after: /home/claude/visit/shots/isle/015.png

**Action 2**: `key Tab 5` hit [Next object]
- before it, said happened: yes, outline is on the turn-it pill
- sees: Same order as before: pill, then last time the sources button far down, then Menu, Look closer, Make it dark, Next object.
- would touch: Tab five times to get to Next object.
- expects: The outline lands on Next object in the bottom right, maybe with the page scrolled down.
- screen truth after: {"at": "#/object/drone-show", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Drone light show2012", "az": 10}
- picture after: /home/claude/visit/shots/isle/016.png

**Action 3**: `key Enter` hit [FERROFLUID DISPLAY 1976]
- before it, said happened: yes, the outline is on Next object and the page scrolled down to the end of the text
- sees: Bottom of the drone text with Next object outlined.
- would touch: Press Enter on Next object.
- expects: The next object after Drone light show appears, shown from the top.
- screen truth after: {"at": "#/object/ferrofluid-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Ferrofluid display1976", "az": 12}
- picture after: /home/claude/visit/shots/isle/017.png

**DONE** after 3 actions. 
- said happened: yes, a new object, Ferrofluid display, opened from the top. That is the one after the drone show
- sees: Ferrofluid display 1976. No outline visible after pressing Enter.
- would touch: Nothing, I have moved on.
- expects: The next task comes.
- screen truth at the end: {"at": "#/object/ferrofluid-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Ferrofluid display1976", "az": 12}

## Task 4: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/isle/018.png
Screen truth: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}

**Action 1**: `key Tab 4` hit [Look closer]
- before it, said happened: first look
- sees: Moving-letter news sign 1928, a model building with a band of light bulbs. No outline yet. There is a Look closer button.
- would touch: Look closer. From a fresh page it was pill, sources, Menu, then Look closer, so Tab four times.
- expects: The outline lands on Look closer in the bottom bar, with the page scrolled down to the end of the text.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}
- picture after: /home/claude/visit/shots/isle/019.png

**Action 2**: `key Enter` hit [Step back]
- before it, said happened: yes, outline on Look closer, page scrolled to the end of the text
- sees: Bottom of the text with Look closer outlined. The model is off screen.
- would touch: Enter on Look closer.
- expects: The view goes back up to the model, zoomed in or in a closer view with some way to move around and see parts.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}
- picture after: /home/claude/visit/shots/isle/020.png

**Action 3**: `key ArrowUp 30` hit [Step back]
- before it, said happened: partly: the button changed to Step back, so something happened, but I still see only text, not the model
- sees: Same text, button now says Step back.
- would touch: Arrow up to get back to the top and see the model. That takes a lot of presses.
- expects: The page scrolls up towards the model, and it shows zoomed in.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}
- picture after: /home/claude/visit/shots/isle/021.png

**Action 4**: `key Shift+Tab 3` hit [Touch it for another look]
- before it, said happened: no, thirty arrow presses only moved the page up a tiny bit
- sees: Still the text, Step back outlined.
- would touch: Shift+Tab three times, back past Menu and sources to the turn-it pill, which should drag the page up to the model.
- expects: The outline is on the pill over the model and I can see whether it is zoomed in.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}
- picture after: /home/claude/visit/shots/isle/022.png

**DONE** after 4 actions. 
- said happened: yes, the page came back up and the view is right up against the workings behind the sign, the brushes and metal letters. That is what is in it
- sees: Close-up of the brushes on a conveyor of metal letters, with a Touch it for another look pill outlined.
- would touch: Nothing, I can see the inside part well.
- expects: The next task comes.
- screen truth at the end: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "view": "brushes", "az": 157}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/isle/023.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `key Tab 3` hit [Menu]
- before it, said happened: first look
- sees: Back at the start with the split-flap board. The menu had Walk through the halls.
- would touch: Menu. It is the third Tab: pill, sources button, Menu.
- expects: The outline is on Menu, with the page scrolled to the end of the text.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/isle/024.png

**Action 2**: `key Enter` hit [MENU]
- before it, said happened: yes, outline on Menu
- sees: Menu button outlined at the bottom of the split-flap text.
- would touch: Enter to open the menu.
- expects: The menu page opens with no outline at first, with Walk through the halls third.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/isle/025.png

**Action 3**: `key Tab 3` hit [Walk through the halls]
- before it, said happened: yes, the menu opened, again without an outline
- sees: Menu with Walk through the halls third.
- would touch: Tab three times to reach Walk through the halls.
- expects: The outline lands on Walk through the halls.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/isle/026.png

**Action 4**: `key Enter` hit [nothing]
- before it, said happened: yes, outline on Walk through the halls
- sees: Walk through the halls outlined.
- would touch: Enter to go in.
- expects: A walking view of the rooms appears, with some way to move forward, maybe arrow keys.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/isle/027.png

**Action 5**: `key ArrowRight` hit [nothing]
- before it, said happened: yes, I am in the walk, in hall 1 Mechanics in front of the split-flap board
- sees: A walking view with a label Split-flap board, a Touch an object to walk to it pill, and Leave the walk, Look at it, Make it dark, Next object. No outline.
- would touch: I cannot touch an object. I try the right arrow, which is what I would expect to move me along the room.
- expects: The view moves right to the next object.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/isle/028.png

**Action 6**: `key Tab` hit [Touch an object to walk to it]
- before it, said happened: no, the right arrow did nothing, only the clock ticked
- sees: Same view in front of the split-flap board.
- would touch: Tab to find the outline, then get to Next object to walk on.
- expects: An outline appears on the walk pill.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/isle/029.png

**Action 7**: `key Tab 4` hit [Next object]
- before it, said happened: yes, outline on the walk pill
- sees: Pill outlined; bottom bar has Next object at the right.
- would touch: Tab four more times: Leave the walk, Look at it, Make it dark, Next object.
- expects: The outline lands on Next object.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/isle/030.png

**Action 8**: `key Enter` hit [Next object]
- before it, said happened: yes, outline on Next object
- sees: Next object outlined, still at the split-flap board.
- would touch: Enter to walk to the next one.
- expects: The view walks along to the second object, and the label changes. The outline stays on Next object.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/isle/031.png

**Action 9**: `key Enter` hit [Next object]
- before it, said happened: yes, I walked to the Flip-disc display and the outline stayed on Next object
- sees: Flip-disc display in the Mechanics hall with portraits on the wall.
- would touch: Enter again to walk past this one too.
- expects: I walk to the third object and the label changes.
- screen truth after: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/isle/032.png

**DONE** after 9 actions. 
- said happened: yes, I walked on to the Water curtain display, past the split-flap board and the flip-disc display
- sees: Third object in the walk, the water curtain display.
- would touch: Nothing, I have walked past two things.
- expects: The next task comes.
- screen truth at the end: {"at": "#/walk/split-flap", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "1Mechanics", "hallPiece": "water-curtain", "az": 0}

## Task 6: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/isle/033.png
Screen truth: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 16}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: Magic lantern on block 4. The pill says Touch it to turn it, no outline yet.
- would touch: I can't touch, but Tab has landed on that pill before, so I Tab to it and try keys there.
- expects: The outline lands on the turn-it pill.
- screen truth after: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 16}
- picture after: /home/claude/visit/shots/isle/034.png

**Action 2**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes, outline on the pill. The lantern also looks a bit turned compared with before
- sees: Pill outlined over the lantern.
- would touch: Press Enter on the pill, since it is about turning.
- expects: Something starts letting me turn it, or it turns a step so I can use the arrows.
- screen truth after: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": 106}
- picture after: /home/claude/visit/shots/isle/035.png

**Action 3**: `key Enter` hit [Touch it to turn it]
- before it, said happened: partly: Enter turned it, now I see it from one side, not yet from behind
- sees: Lantern on the left, screen on the right, a different window behind. It is a side view.
- would touch: Press Enter once more to turn it further.
- expects: It turns another step so I see it from the back, with the screen in front of the lantern.
- screen truth after: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": -164}
- picture after: /home/claude/visit/shots/isle/036.png

**DONE** after 3 actions. 
- said happened: yes, another press turned it round so I see it from behind the screen, the opposite of where I started
- sees: Back view: the white screen on its stand in front, the lantern and table hidden behind it, number 4 on the block.
- would touch: Nothing, I have seen it from behind.
- expects: The next task comes.
- screen truth at the end: {"at": "#/object/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "az": -164}

## Task 7: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/isle/037.png
Screen truth: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

**Action 1**: `key Tab 5` hit [Make it dark]
- before it, said happened: first look
- sees: Neon sign with a Make it dark button in the bottom bar. No outline yet.
- would touch: Make it dark. It is the fifth Tab: pill, sources, Menu, Look closer, Make it dark.
- expects: The outline lands on Make it dark and the page scrolls down to the end of the text.
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}
- picture after: /home/claude/visit/shots/isle/038.png

**Action 2**: `key Enter` hit [Make it light]
- before it, said happened: yes, outline on Make it dark, scrolled to the end of the text
- sees: Make it dark outlined; the model is off screen.
- would touch: Enter on it.
- expects: The page turns dark, and it may stay down at the text so I have to get back up to see the sign.
- screen truth after: {"at": "#/object/neon-sign", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}
- picture after: /home/claude/visit/shots/isle/039.png

**Action 3**: `key Shift+Tab 4` hit [Touch it to turn it]
- before it, said happened: partly: the page went dark, but I am still at the text and cannot see the sign
- sees: Dark version of the text, button now says Make it light.
- would touch: Shift+Tab four times back to the turn-it pill to bring the sign into view.
- expects: The page scrolls up to the sign in a night-time room, with the outline on the pill.
- screen truth after: {"at": "#/object/neon-sign", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}
- picture after: /home/claude/visit/shots/isle/040.png

**DONE** after 3 actions. 
- said happened: yes, the sign came back into view in a night-time room with a moon and city lights
- sees: Neon sign glowing in the dark.
- would touch: Nothing, I have seen it at night.
- expects: The next task comes.
- screen truth at the end: {"at": "#/object/neon-sign", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/isle/041.png
Screen truth: {"at": "#/object/kinetic-mirror", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Kinetic mirror1999", "az": 18}

**Action 1**: `key Tab 3` hit [Menu]
- before it, said happened: first look
- sees: Kinetic mirror page. I want the front page. The Menu had Go back to the start.
- would touch: Menu, the third Tab from the top.
- expects: The outline lands on Menu and the page scrolls to the end of the text.
- screen truth after: {"at": "#/object/kinetic-mirror", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Kinetic mirror1999", "az": 18}
- picture after: /home/claude/visit/shots/isle/042.png

**Action 2**: `key Enter` hit [MENU]
- before it, said happened: yes, outline on Menu
- sees: Menu button outlined.
- would touch: Enter to open the menu.
- expects: The menu opens with no outline, Go back to the start at the top.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 18}
- picture after: /home/claude/visit/shots/isle/043.png

**Action 3**: `key Tab` hit [Go back to the start]
- before it, said happened: yes, the menu opened, again with no outline
- sees: Menu with Go back to the start at the top.
- would touch: Tab once to outline Go back to the start.
- expects: The outline lands on Go back to the start.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 18}
- picture after: /home/claude/visit/shots/isle/044.png

**Action 4**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, the outline is on Go back to the start, as it was last time
- sees: Go back to the start should be outlined.
- would touch: Enter on it.
- expects: The front page appears, with the museum title and the split-flap board.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/isle/045.png

**DONE** after 4 actions. 
- said happened: yes, I am back on the front page with the museum title and split-flap board. Note: I pressed Enter before looking at the previous picture and checked it just after; it did show Go back to the start outlined
- sees: The front page, the same as the first thing I saw.
- would touch: Nothing, I am back.
- expects: The next task comes.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 9: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/isle/046.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `key Tab 3` hit [Menu]
- before it, said happened: first look
- sees: Front page in English. The Menu had a Language item.
- would touch: Menu, the third Tab.
- expects: The outline lands on Menu, with the page scrolled to the end of the text.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/isle/047.png

**Action 2**: `key Enter` hit [MENU]
- before it, said happened: yes, outline on Menu
- sees: Menu outlined.
- would touch: Enter to open it.
- expects: The menu opens with no outline, with Language fourth.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/isle/048.png

**Action 3**: `key Tab 4` hit [Language]
- before it, said happened: yes, the menu opened, no outline
- sees: Language is the fourth item.
- would touch: Tab four times to Language.
- expects: The outline lands on Language.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/isle/049.png

**Action 4**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes, outline on Language
- sees: Language outlined.
- would touch: Enter to open the list of languages.
- expects: A list of languages appears including Español.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language", "az": 22}
- picture after: /home/claude/visit/shots/isle/050.png

**Action 5**: `key Tab 4` hit [Español]
- before it, said happened: yes, the language list opened with Español in it. No outline; English is filled in black
- sees: Grid of languages, Español in the second row on the right.
- would touch: Tab four times: Català, Deutsch, English, Español.
- expects: The outline lands on Español.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language", "az": 22}
- picture after: /home/claude/visit/shots/isle/051.png

**Action 6**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes, outline on Español
- sees: Español outlined.
- would touch: Enter to choose it.
- expects: The whole site switches to Spanish and I go back to the page in Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}
- picture after: /home/claude/visit/shots/isle/052.png

**DONE** after 6 actions. 
- said happened: yes, the whole page is now in Spanish: title, description, name plate and buttons
- sees: Museo de Pantallas Alternativas, with Menú and Siguiente objeto.
- would touch: Nothing, my cousin can read it.
- expects: The next task comes.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}

## Task 10: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/isle/053.png
Screen truth: {"at": "#/walk/stereoscope", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "7Depth", "hallPiece": "stereoscope", "az": 0}

**Action 1**: `key Tab 2` hit [Leave the walk]
- before it, said happened: first look
- sees: I am in the walk, hall 7 Depth, at the stereoscope. It is in English here. There is a Leave the walk button.
- would touch: Leave the walk is how I get out. It should be the second Tab after the pill.
- expects: The outline lands on Leave the walk.
- screen truth after: {"at": "#/walk/stereoscope", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "7Depth", "hallPiece": "stereoscope", "az": 0}
- picture after: /home/claude/visit/shots/isle/054.png

**Action 2**: `key Enter` hit [STEREOSCOPE AND 3D GLASSES 1838]
- before it, said happened: yes, outline on Leave the walk
- sees: Leave the walk outlined at the bottom left.
- would touch: Enter to get out of the walk.
- expects: The walk closes and I am on a normal object page, probably the stereoscope.
- screen truth after: {"at": "#/object/stereoscope", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Stereoscope and 3D glasses1838", "hallPiece": "stereoscope", "az": -8}
- picture after: /home/claude/visit/shots/isle/055.png

**DONE** after 2 actions. 
- said happened: yes, the walk closed and I am on the normal stereoscope page. I am no longer strolling through the halls. It is a bit unclear whether this counts as outside, since the picture still shows a room, but there is nothing else that says exit
- sees: Ordinary object page for Stereoscope and 3D glasses with Menu back.
- would touch: Nothing. Leave the walk was the way out as far as I can tell.
- expects: The task list ends.
- screen truth at the end: {"at": "#/object/stereoscope", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Stereoscope and 3D glasses1838", "hallPiece": "stereoscope", "az": -8}
