# Visitor rowan (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/rowan/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum website called Museum of Alternative Displays. A 3D room with a split-flap board clock showing 15:17:21, with a caption saying it is a 1956 split-flap board. Buttons at the bottom: Menu, Look closer, Make it dark, Next object. Touch it to turn it is written on the scene.
- would touch: Nothing yet; I would Tab to the bottom buttons and read what they do. I can tell what this place is and what I can do: look at objects, turn the display, change the theme, move to the next object.
- expects: Nothing much; I expect this is a museum of displays and I can read or move between objects.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 2: find by name
Asked: A friend told you this museum has a neon sign. You want to see it. Get to it.
First picture: /home/claude/visit/shots/rowan/002.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: yes, the first look worked and the task is shown
- sees: Same split-flap board page. Four buttons along the bottom: Menu, Look closer, Make it dark, Next object. No neon sign visible yet. The room has windows and a grey plinth with the board on it.
- would touch: I would press Tab to move focus along the buttons, and look for an outline. The Menu button is the most likely place to list the other objects, which should include a neon sign.
- expects: The focus outline moves to the Menu button, the first button in the bottom row.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/rowan/003.png

**Action 2**: `key Tab` hit [Menu]
- before it, said happened: partly. The focus outline moved, but onto the 'Touch it to turn it' button in the middle of the picture, not onto Menu. The clock also ticked on to 15:18:03.
- sees: The orange outline is around the round 'Touch it to turn it' button on the board. The bottom buttons have no outline. No neon sign is visible.
- would touch: I would press Tab once more to move the outline along to the bottom row, toward Menu.
- expects: The outline moves from the turn button to the Menu button at the bottom left.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/rowan/004.png

**Action 3**: `key Enter` hit [MENU]
- before it, said happened: yes. The outline is now on the Menu button at the bottom left, which is what I wanted.
- sees: Menu button has the orange outline. The split-flap board is still shown with its clock at 15:18:22.
- would touch: Menu, because it probably lists the objects in the museum, and the neon sign should be in that list. I press Enter to open it.
- expects: A menu or list opens showing the museum's objects, including one that might be a neon sign.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/rowan/005.png

**Action 4**: `key Tab 2` hit [Find an object]
- before it, said happened: yes. The menu opened with the heading MENU outlined. It lists Go back to the start, Find an object, Walk through the halls, Language, About this museum, and a Close button.
- sees: A menu with five options: Go back to the start, Find an object (with a magnifier icon), Walk through the halls, Language, About this museum. A Close button at the bottom. The outline is on the MENU heading, not on an option.
- would touch: Find an object, because I want the neon sign and this sounds like a search. I need to Tab down to it first.
- expects: The outline moves past Go back to the start and lands on Find an object.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/rowan/006.png

**Action 5**: `key Enter` hit [Type a name]
- before it, said happened: yes. The outline is now on Find an object, exactly where I expected.
- sees: The menu with Find an object outlined in orange, the second option. The others are Go back to the start, Walk through the halls, Language and About this museum.
- would touch: Find an object, pressing Enter to open it, since it is the one that should let me look for the neon sign.
- expects: A search screen or search box opens where I can type the name of an object, such as neon.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/rowan/007.png

**Action 6**: `type neon` hit [Type a name]
- before it, said happened: yes. A Find an object screen opened, with the search box outlined and a grid of objects with pictures, and the box says Type a name.
- sees: Find an object screen. A text box that says Type a name is outlined, and below it a grid of objects: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, Kinetic mirror, Shape display. Some may be below the edge of the screen.
- would touch: The Type a name box, since it has the outline and asks for a name. I type neon there.
- expects: The list narrows to show only the neon sign, if the museum has one.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/rowan/008.png

**Action 7**: `key Tab` hit [Neon sign]
- before it, said happened: yes. Typing neon narrowed the list to one result, a card called Neon sign with a picture of a red and blue lit display.
- sees: Find an object screen. The search box says neon and is outlined. One result below: a card called Neon sign with a picture of a red glowing sign on a plinth. There is an x in the search box to clear it.
- would touch: The Neon sign card. I press Tab to move the outline from the search box to the card, then Enter to open it.
- expects: The outline moves onto the Neon sign card.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object", "az": 22}
- picture after: /home/claude/visit/shots/rowan/009.png

**Action 8**: `key Enter` hit [NEON SIGN tubes shown in 1910, a first sign sold in 1912]
- before it, said happened: yes. The outline moved onto the Neon sign card, the only result.
- sees: Find an object screen. The Neon sign card is outlined in orange. The search box still says neon.
- would touch: The Neon sign card. Enter opens it.
- expects: The museum closes this menu and shows the neon sign in the room, or opens its page.
- screen truth after: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}
- picture after: /home/claude/visit/shots/rowan/010.png

**DONE** after 8 actions. 
- said happened: yes. The neon sign page opened, with the title NEON SIGN at the top and the sign shown in the room with red and blue lights. The text below describes a glass tube holding neon.
- sees: The Neon sign object page. Title NEON SIGN in an orange bar, the sign on a grey plinth, Touch it to turn it, and a description. The bottom buttons are Menu, Look closer, Make it dark and Next object.
- would touch: Nothing more for this task. The neon sign is what the friend wanted me to see, so I am done.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "#/object/neon-sign", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "az": 10}

## Task 3: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/rowan/011.png
Screen truth: {"at": "#/walk/head-mounted", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "7Depth", "hallPiece": "head-mounted", "az": 0}

**Action 1**: `key Tab` hit [Touch an object to walk to it]
- before it, said happened: first look
- sees: A 3D room of displays, labelled 7 Depth, with a head-mounted display in the middle on a plinth, and portraits of people on the wall. The bottom row has Leave the walk, Look at it, Make it dark and Next object. The top shows Touch an object to walk to it.
- would touch: Leave the walk, the first button at the bottom left with an X. I want out, so I Tab to it and press Enter.
- expects: The outline moves to the Touch an object button or to Leave the walk, and then Enter leaves the walk.
- screen truth after: {"at": "#/walk/head-mounted", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "7Depth", "hallPiece": "head-mounted", "az": 0}
- picture after: /home/claude/visit/shots/rowan/012.png

**Action 2**: `key Tab` hit [Leave the walk]
- before it, said happened: partly. The outline went to the 'Touch an object to walk to it' pill at the top of the picture, not to Leave the walk. Nothing else changed.
- sees: The orange outline is around Touch an object to walk to it at the top. The bottom buttons are unoutlined. Leave the walk is still at the bottom left.
- would touch: Tab once more, to reach the bottom row and Leave the walk.
- expects: The outline moves to Leave the walk at the bottom left.
- screen truth after: {"at": "#/walk/head-mounted", "day": true, "lang": "en", "chip": "Touch an object to walk to it", "keys": ["Leave the walk", "Look at it", "Make it dark", "Next object"], "title": "7Depth", "hallPiece": "head-mounted", "az": 0}
- picture after: /home/claude/visit/shots/rowan/013.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is now on Leave the walk at the bottom left, as I expected.
- sees: Depth room with the head-mounted display. The Leave the walk button at the bottom left is outlined in orange. It has an X icon.
- would touch: Leave the walk, pressing Enter to leave the walk and get out.
- expects: I leave the walk and the view changes to somewhere outside the building, or back to the start.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "hallPiece": "head-mounted", "az": 22}
- picture after: /home/claude/visit/shots/rowan/014.png

**Action 4**: `key Tab` hit [Touch it to turn it]
- before it, said happened: partly. The walk ended and I am back at the first room, the split-flap board. I am still inside the museum, though, so I have not got out of the building. The outline is on the museum title at the top.
- sees: The museum's first room with the split-flap board, the clock now reading 15:20:44. The title MUSEUM OF ALTERNATIVE DISPLAYS is outlined. The bottom buttons are Menu, Look closer, Make it dark and Next object. I see no exit or door sign.
- would touch: The Menu button, since the menu may have a way to leave the building. I Tab down to it.
- expects: The outline moves from the title to the Menu button.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "hallPiece": "head-mounted", "az": 22}
- picture after: /home/claude/visit/shots/rowan/015.png

**Action 5**: `key Tab` hit [Menu]
- before it, said happened: partly. The outline went to the Touch it to turn it button in the picture again, the same as before. The clock is at 15:21:01. I am still in the same room, so this has not got me out.
- sees: The split-flap board room. The orange outline is on Touch it to turn it. The bottom buttons are unoutlined: Menu, Look closer, Make it dark, Next object. No door or exit is visible.
- would touch: Menu, because it is the only place I might find a way to leave. I Tab once more to reach it.
- expects: The outline moves from the picture button down to Menu at the bottom left.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "hallPiece": "head-mounted", "az": 22}
- picture after: /home/claude/visit/shots/rowan/016.png

**Action 6**: `key Enter` hit [MENU]
- before it, said happened: yes. The outline is on Menu now, as expected.
- sees: The museum's first room with Menu outlined at the bottom left. Clock at 15:21:17.
- would touch: Menu, pressing Enter to open it, to look for a way out.
- expects: The menu opens. I hope it has an option like Leave or Exit the museum.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "hallPiece": "head-mounted", "az": 22}
- picture after: /home/claude/visit/shots/rowan/017.png

**GIVEUP** after 6 actions. no exit in the menu, leave the walk only returned me to the first room, and I could not find a door or an exit anywhere
- said happened: no. The menu opened, and it has no option to leave the building. The options are Go back to the start, Find an object, Walk through the halls, Language, About this museum, and a Close button. Nothing says exit or leave the museum.
- sees: The MENU screen with five options and a Close button. None of them says exit, leave or go outside. The heading MENU is outlined.
- would touch: Nothing here gets me out. Go back to the start stays inside the museum, and Close only shuts this menu. I cannot find a way out, so I stop.
- expects: I expected a way to leave the building, which I do not see.
- screen truth at the end: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "hallPiece": "head-mounted", "az": 22}

## Task 4: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/rowan/018.png
Screen truth: {"at": "#/object/vector-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "az": 24}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: A museum display page titled VECTOR DISPLAY, 1951, in an orange bar. A green oscilloscope-style screen in a room with windows, showing a clock. Touch it to turn it. Bottom buttons: Menu, Look closer, Make it dark, Next object.
- would touch: Make it dark, the button with a moon icon, since I want to see the museum at night. I Tab toward it.
- expects: The outline moves from the title to the next control.
- screen truth after: {"at": "#/object/vector-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "az": 24}
- picture after: /home/claude/visit/shots/rowan/019.png

**Action 2**: `key Tab 3` hit [Make it dark]
- before it, said happened: partly. The outline went to the Touch it to turn it button on the picture, not to the bottom row. The clock hands moved.
- sees: Vector display page. Orange outline is around Touch it to turn it. The bottom buttons are plain: Menu, Look closer, Make it dark, Next object.
- would touch: Make it dark. I need to move past Menu and Look closer to reach it, so I press Tab three times.
- expects: The outline moves along Menu, then Look closer, and lands on Make it dark.
- screen truth after: {"at": "#/object/vector-display", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "az": 24}
- picture after: /home/claude/visit/shots/rowan/020.png

**Action 3**: `key Enter` hit [Make it light]
- before it, said happened: yes. The outline is now on Make it dark, the third button along, as I expected. The title bar still has an orange box, which I take as a heading highlight and ignore.
- sees: Vector display page with Make it dark outlined in orange at the bottom. The moon icon is on the button.
- would touch: Make it dark, pressing Enter, since that is what I want to see the museum at night.
- expects: The whole museum goes dark, like a night view.
- screen truth after: {"at": "#/object/vector-display", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Vector display1951", "az": 24}
- picture after: /home/claude/visit/shots/rowan/021.png

**DONE** after 3 actions. 
- said happened: yes. The whole page went dark, with a night scene outside the windows, a moon and city lights. The button now says Make it light.
- sees: The dark version of the museum. Night city view through the windows, the green vector display, and the bottom buttons now say Menu, Look closer, Make it light and Next object. Make it light is outlined.
- would touch: Nothing more. I have seen how it looks at night, so I am done.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "#/object/vector-display", "day": false, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it light", "Next object"], "title": "Vector display1951", "az": 24}

## Task 5: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/rowan/022.png
Screen truth: {"at": "#/object/eidophor", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "az": 30}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: A page titled EIDOPHOR, 1939, in a yellow bar. A grey machine on a plinth, with a glass dome and a screen on the right, in a room with windows. Touch it to turn it. Text says it is a projector that writes ripples into oil. Bottom buttons: Menu, Look closer, Make it dark, Next object.
- would touch: Look closer, the magnifier button, since I want to see one small part close up and see inside it.
- expects: The focus outline moves onto the picture or the first button.
- screen truth after: {"at": "#/object/eidophor", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "az": 30}
- picture after: /home/claude/visit/shots/rowan/023.png

**Action 2**: `key Tab 2` hit [Look closer]
- before it, said happened: partly. The outline went to Touch it to turn it on the picture, the same as on the other pages. I expected the bottom row.
- sees: Eidophor page. Orange outline on Touch it to turn it. The bottom buttons are plain: Menu, Look closer, Make it dark, Next object.
- would touch: Look closer, which is two steps on, past Menu.
- expects: The outline moves past Menu and lands on Look closer.
- screen truth after: {"at": "#/object/eidophor", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "az": 30}
- picture after: /home/claude/visit/shots/rowan/024.png

**Action 3**: `key Enter` hit [Step back]
- before it, said happened: yes. The outline is on Look closer, the magnifier button in the bottom row, as expected.
- sees: Eidophor page with Look closer outlined in orange. The title is in a yellow bar and the machine sits in the room.
- would touch: Look closer, pressing Enter to see one part of the machine up close.
- expects: The view zooms in on the machine, so I can see the small parts closely.
- screen truth after: {"at": "#/object/eidophor", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Eidophor1939", "view": "oil", "az": 23}
- picture after: /home/claude/visit/shots/rowan/025.png

**DONE** after 3 actions. 
- said happened: yes. The view zoomed in close on the machine. I can see a glass dome, a turning round mirror with a film of oil on it, and a beam hitting it. The caption explains the oil film and the electron beam.
- sees: Close view of the Eidophor's inner part: a glass dome over a green disc with a film of oil, a metal arm with a beam, and a caption about a film of oil on a turning mirror. The bottom button now says Step back, outlined.
- would touch: Nothing more. I have seen the small part up close and what is inside, so I am done.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "#/object/eidophor", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Menu", "Step back", "Make it dark", "Next object"], "title": "Eidophor1939", "view": "oil", "az": 23}

## Task 6: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/rowan/026.png
Screen truth: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: A page titled PEPPER'S GHOST, 1862, in a teal bar. A small theatre stage with red curtains and a pale figure in it, in a room with windows. Touch it to turn it. Bottom buttons: Menu, Look closer, Make it dark, Next object. I remember the first page was the split-flap board, which I came in on.
- would touch: Menu, because it may have Go back to the start, which I think is the front page. I Tab toward it.
- expects: The outline moves to the picture button or the Menu button.
- screen truth after: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/rowan/027.png

**Action 2**: `key Tab` hit [Menu]
- before it, said happened: partly. The outline went to Touch it to turn it on the picture. Nothing else changed. I still need the Menu.
- sees: Pepper's ghost page. Orange outline on Touch it to turn it. The bottom buttons are plain, and Menu is the first one.
- would touch: Menu, which is one Tab further on.
- expects: The outline moves to the Menu button at the bottom left.
- screen truth after: {"at": "#/object/peppers-ghost", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "az": 16}
- picture after: /home/claude/visit/shots/rowan/028.png

**Action 3**: `key Enter` hit [MENU]
- before it, said happened: yes. The outline is on Menu now.
- sees: Pepper's ghost page with Menu outlined at the bottom left.
- would touch: Menu, pressing Enter to open it and look for the way back to the front page.
- expects: The menu opens with an option that goes back to the start.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 16}
- picture after: /home/claude/visit/shots/rowan/029.png

**Action 4**: `key Tab` hit [Go back to the start]
- before it, said happened: yes. The menu opened, and the first option is Go back to the start.
- sees: The MENU screen. The heading is outlined. The first option is Go back to the start, with a house icon, and then Find an object, Walk through the halls, Language and About this museum.
- would touch: Go back to the start, since that sounds like the front page. I Tab once to reach it.
- expects: The outline moves from the MENU heading onto Go back to the start.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 16}
- picture after: /home/claude/visit/shots/rowan/030.png

**Action 5**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes. The outline is on Go back to the start.
- sees: The MENU screen with Go back to the start outlined in orange, the first option, with a house icon.
- would touch: Go back to the start, pressing Enter to go to the front page.
- expects: The museum returns to the first page, the split-flap board, which is where I came in.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/rowan/031.png

**DONE** after 5 actions. 
- said happened: yes. I am back on the front page, the split-flap board with the title Museum of Alternative Displays. That is the page I came in on.
- sees: The front page: MUSEUM OF ALTERNATIVE DISPLAYS title outlined, the split-flap board with its clock at 15:26:17, and the bottom buttons Menu, Look closer, Make it dark, Next object.
- would touch: Nothing more. I am back on the first page, so I am done.
- expects: Nothing more is needed.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

## Task 7: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/rowan/032.png
Screen truth: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: A page titled MOVING-LETTER NEWS SIGN, 1928, in an orange bar. A cream box with a dotted light band showing 15:26, on a grey plinth. Touch it to turn it. The text says the headlines slide round the building, and to go behind it. Bottom buttons: Menu, Look closer, Make it dark, Next object.
- would touch: Touch it to turn it, since that turns the sign round to show the back. I Tab toward it.
- expects: The outline moves onto the Touch it to turn it button.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -24}
- picture after: /home/claude/visit/shots/rowan/033.png

**Action 2**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes. The outline is on Touch it to turn it, as I expected. The sign's display now shows 15:26 in a bigger font.
- sees: Moving-letter news sign page. Orange outline on Touch it to turn it, over the sign's picture. The title is outlined too.
- would touch: Touch it to turn it, pressing Enter to turn the sign round so I can see its back.
- expects: The sign turns round and I see the back of the sign.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": 66}
- picture after: /home/claude/visit/shots/rowan/034.png

**Action 3**: `key Enter` hit [Touch it to turn it]
- before it, said happened: partly. The sign turned a little, so the side now faces me, with the headline running on it. I am not yet behind it. The button is still outlined.
- sees: Moving-letter news sign rotated part way, showing its side with the lit headline band and the window behind it. Touch it to turn it still outlined.
- would touch: Touch it to turn it again, pressing Enter once more to turn it further round.
- expects: The sign turns again and I see its back.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": 156}
- picture after: /home/claude/visit/shots/rowan/035.png

**Action 4**: `key Enter` hit [Touch it to turn it]
- before it, said happened: partly. The sign turned again. Now I see the side of it, with a small lit panel and an arm on top. Still not the back. The button is still outlined.
- sees: Moving-letter news sign at a side angle, a cream box with a lit panel on the side and a small arm on top. The window is on the right. Touch it to turn it is outlined.
- would touch: Touch it to turn it, Enter once more, to keep turning until I see the back.
- expects: The sign turns to show its back.
- screen truth after: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -114}
- picture after: /home/claude/visit/shots/rowan/036.png

**DONE** after 4 actions. 
- said happened: yes. After three turns the sign showed its back: an open frame with a thin lit band and a small arm on a rail, which is the mechanism behind the sign. That is what the task asked me to find.
- sees: The back of the moving-letter news sign: two open panels with a small lit band and arm mounted on a rail on the plinth. Title outlined and Touch it to turn it still outlined.
- would touch: Nothing more. I have seen the back, so I am done.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "#/object/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "az": -114}

## Task 8: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/rowan/037.png
Screen truth: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: A page titled NIXIE TUBE, 1955, in an orange bar. Six glowing numeral tubes showing 180809 on a plinth in a room with windows. Touch it to turn it. Bottom buttons: Menu, Look closer, Make it dark, and Next object, which is on the right and has an arrow.
- would touch: Next object, the arrow button on the bottom right, since the task says go to the one that comes after. I Tab toward it.
- expects: The outline moves onto a control in the picture or along the bottom row.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}
- picture after: /home/claude/visit/shots/rowan/038.png

**Action 2**: `key Tab 4` hit [Next object]
- before it, said happened: partly. The outline went to Touch it to turn it on the picture again. The title is no longer outlined. Next object is still ahead of me on the bottom row.
- sees: Nixie tube page. Orange outline on Touch it to turn it. Bottom row: Menu, Look closer, Make it dark, Next object on the far right.
- would touch: Next object, which is four steps on: Menu, Look closer, Make it dark, then Next object.
- expects: The outline moves along the bottom row and lands on Next object.
- screen truth after: {"at": "#/object/nixie-tube", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "az": 20}
- picture after: /home/claude/visit/shots/rowan/039.png

**Action 3**: `key Enter` hit [VACUUM FLUORESCENT DISPLAY 1957 to 1959]
- before it, said happened: yes. The outline is on Next object at the bottom right, as expected.
- sees: Nixie tube page with Next object outlined in orange at the bottom right. Clock digits show 1844.
- would touch: Next object, pressing Enter to go to the next object in the museum.
- expects: The museum moves to the object that comes after the Nixie tube.
- screen truth after: {"at": "#/object/vacuum-fluorescent", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Vacuum fluorescent display1957 to 1959", "az": 18}
- picture after: /home/claude/visit/shots/rowan/040.png

**DONE** after 3 actions. 
- said happened: yes. The museum moved on to the next object, VACUUM FLUORESCENT DISPLAY, 1957 to 1959, with a green display showing 15:28:57. That is the object after the Nixie tube.
- sees: Vacuum fluorescent display page, title in an orange bar, a green glowing clock on a plinth, Touch it to turn it, and the bottom buttons Menu, Look closer, Make it dark, Next object.
- would touch: Nothing more. I went to the object after the Nixie tube, so I am done.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "#/object/vacuum-fluorescent", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Vacuum fluorescent display1957 to 1959", "az": 18}

## Task 9: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/rowan/041.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: The museum front page with the split-flap board and its clock at 15:29:13. Bottom buttons Menu, Look closer, Make it dark and Next object. Nothing is outlined yet.
- would touch: Next object, the arrow on the bottom right, since it moves me past one thing at a time. I Tab toward it.
- expects: The outline moves onto the first control on the page.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/rowan/042.png

**Action 2**: `key Tab 4` hit [Next object]
- before it, said happened: partly. The outline went to Touch it to turn it on the picture, not to a bottom button. The clock ticked to 15:29:25.
- sees: Front page. Orange outline on Touch it to turn it. The bottom buttons are plain: Menu, Look closer, Make it dark, Next object.
- would touch: Next object, four steps on along the bottom row.
- expects: The outline moves along to Next object at the bottom right.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/rowan/043.png

**Action 3**: `key Enter` hit [FLIP-DISC DISPLAY patent applied for in 1960]
- before it, said happened: yes. The outline is on Next object at the bottom right.
- sees: Split-flap board page with Next object outlined in orange at the bottom right. Clock at 15:29:37.
- would touch: Next object, pressing Enter to go past this object to the next one.
- expects: The museum moves on to the next object.
- screen truth after: {"at": "#/object/flip-disc", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "az": 20}
- picture after: /home/claude/visit/shots/rowan/044.png

**Action 4**: `key Tab 5` hit [Next object]
- before it, said happened: yes. I passed the split-flap board and I am now at the FLIP-DISC DISPLAY, patent applied for in 1960, with a yellow clock showing 15:29. The title bar is outlined.
- sees: Flip-disc display page. Title bar outlined in orange. A yellow dot clock on a grey plinth, Touch it to turn it, and the bottom buttons Menu, Look closer, Make it dark, Next object.
- would touch: Next object again, to go past this one as well. From the title I Tab along to it, which is five steps.
- expects: The outline moves along the picture and the bottom row until it lands on Next object.
- screen truth after: {"at": "#/object/flip-disc", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "az": 20}
- picture after: /home/claude/visit/shots/rowan/045.png

**Action 5**: `key Enter` hit [WATER CURTAIN DISPLAY patent applied for in 1978]
- before it, said happened: yes. The outline is on Next object at the bottom right, as expected.
- sees: Flip-disc display page with Next object outlined in orange at the bottom right. Clock at 15:30.
- would touch: Next object, pressing Enter to go past this object too.
- expects: The museum moves to the next object after the flip-disc display.
- screen truth after: {"at": "#/object/water-curtain", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "az": -14}
- picture after: /home/claude/visit/shots/rowan/046.png

**DONE** after 5 actions. 
- said happened: yes. I went past the split-flap board and the flip-disc display, and now I am at the WATER CURTAIN DISPLAY, patent applied for in 1978. That is two things passed, so the task asks for at least two.
- sees: Water curtain display page, title bar outlined in orange. A grey screen with blue dots on a plinth, Touch it to turn it, and the bottom buttons Menu, Look closer, Make it dark, Next object.
- would touch: Nothing more. I have walked past two objects through the museum rooms, so I am done.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "#/object/water-curtain", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "az": -14}

## Task 10: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/rowan/047.png
Screen truth: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}

**Action 1**: `key Tab` hit [Touch it to turn it]
- before it, said happened: first look
- sees: The front page of the museum, the split-flap board, clock at 15:30:35. Nothing is outlined. Buttons along the bottom: Menu, Look closer, Make it dark, Next object. The page is in English, and the task says my cousin needs Spanish.
- would touch: Menu, since the language setting is probably in there. I Tab toward it.
- expects: The outline moves to the first control on the page, probably the Touch it to turn it button.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/rowan/048.png

**Action 2**: `key Tab` hit [Menu]
- before it, said happened: partly. The outline went to Touch it to turn it on the picture, as it did before. Menu is two steps on.
- sees: Front page. Orange outline on Touch it to turn it. Bottom buttons Menu, Look closer, Make it dark, Next object, none outlined.
- would touch: Menu, which is the next control along, after the picture button.
- expects: The outline moves from the picture to Menu at the bottom left.
- screen truth after: {"day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Menu", "Look closer", "Make it dark", "Next object"], "title": "Museum of Alternative Displays", "az": 22}
- picture after: /home/claude/visit/shots/rowan/049.png

**Action 3**: `key Enter` hit [MENU]
- before it, said happened: yes. The outline is on Menu now.
- sees: Front page with Menu outlined at the bottom left. Clock at 15:30:55.
- would touch: Menu, pressing Enter to open it and find the language setting.
- expects: The menu opens with a Language option.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/rowan/050.png

**Action 4**: `key Tab 4` hit [Language]
- before it, said happened: yes. The menu opened with a Language option in the list.
- sees: The MENU screen with the heading outlined. Options: Go back to the start, Find an object, Walk through the halls, Language with a globe icon, and About this museum.
- would touch: Language, the fourth option, since it has a globe icon. I Tab four times to reach it.
- expects: The outline moves from the heading down to Language.
- screen truth after: {"at": "#/menu", "day": true, "lang": "en", "keys": ["Close"], "title": "Menu", "az": 22}
- picture after: /home/claude/visit/shots/rowan/051.png

**Action 5**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes. The outline is on Language.
- sees: The MENU screen with Language outlined in orange, the fourth option, with a globe icon.
- would touch: Language, pressing Enter to open the language choice.
- expects: A list of languages opens, and I can pick Spanish.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language", "az": 22}
- picture after: /home/claude/visit/shots/rowan/052.png

**Action 6**: `key Tab 4` hit [Español]
- before it, said happened: yes. A language list opened, with Català, Deutsch, English (selected), Español, Esperanto, Français, Italiano and Nederlands.
- sees: LANGUAGE screen. A grid of language buttons: Català, Deutsch, English (dark, currently selected), Español, Esperanto, Français, Italiano, Nederlands. Heading outlined.
- would touch: Español, in the second row on the right. From the heading I Tab four times to reach it.
- expects: The outline moves from the heading to Español, the fourth one.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language", "az": 22}
- picture after: /home/claude/visit/shots/rowan/053.png

**Action 7**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes. The outline is on Español.
- sees: LANGUAGE screen with Español outlined in orange, in the second row on the right.
- would touch: Español, pressing Enter to switch the museum to Spanish.
- expects: The museum changes to Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}
- picture after: /home/claude/visit/shots/rowan/054.png

**DONE** after 7 actions. 
- said happened: yes. The whole museum is now in Spanish. The title reads MUSEO DE PANTALLAS ALTERNATIVAS, the description and the buttons (Menú, Ver más de cerca, Oscurecer, Siguiente objeto) are in Spanish, and the object panel reads PANEL DE LÁMINAS.
- sees: Front page in Spanish with the title outlined. Buttons: Menú, Ver más de cerca, Oscurecer, Siguiente objeto. Touch-to-turn label reads Tócalo para girarlo.
- would touch: Nothing more. My cousin can now use it in Spanish, so I am done.
- expects: Nothing more is needed for this task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Tócalo para girarlo", "keys": ["Menú", "Ver más de cerca", "Oscurecer", "Siguiente objeto"], "title": "Museo de Pantallas Alternativas", "az": 22}
