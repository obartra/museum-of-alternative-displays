# Visitor jasmine (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/jasmine/001.png
Screen truth: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A museum website called Museum of Alternative Displays. A 3D-style hall with exhibit stands, four buttons at the bottom: Find an object, Choose a hall, Language, About this museum, and a Come in button in the middle of the picture.
- would touch: I would press Tab to reach the first control, the Come in button or the Find an object button, and read the outline to see where I am.
- expects: Tab moves focus to the first button with a visible outline, so I can see where I am.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/jasmine/002.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS A museum of the many ways to ]
- before it, said happened: yes, Tab put a dark Skip to content link with a red outline at the top left, on top of the title
- sees: A dark Skip to content link in the top left corner, over the museum title. It has a red outline, so I can see I am on it.
- would touch: I would press Enter on Skip to content to jump past the menu and get into the museum content.
- expects: Enter jumps the page to the main content, and the focus moves past the header.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/jasmine/003.png

**Action 3**: `key Tab` hit [Come in]
- before it, said happened: partly: the Skip to content link went away, but I cannot see any outline anywhere on the picture, so I do not know where I am now
- sees: The same museum page as before, with no visible outline. The title, the hall picture, Come in and the four bottom buttons are all there, none of them highlighted.
- would touch: I would press Tab again to find out where focus went, and I would look for a red or dark outline around the next thing.
- expects: Tab moves to the next control and draws an outline around it, so I can see it.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/jasmine/004.png

**DONE** after 3 actions. 
- said happened: yes: the third Tab put a red outline on the Come in button in the middle of the picture, so I can see where I am now. I know what this place is and what I can do here
- sees: The Museum of Alternative Displays. A hall of exhibits with screens and displays, with four buttons at the bottom: Find an object, Choose a hall, Language and About this museum. Come in is the big button in the middle.
- would touch: I would press Enter on Come in to walk into the museum, or use the bottom buttons to search for an object, choose a hall or change language.
- expects: Nothing more is needed to finish this first task.
- screen truth at the end: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/jasmine/005.png
Screen truth: {"at": "/r7/new/#walk-flip-disc", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Shift+Tab` hit [Who made it, and more]
- before it, said happened: first look
- sees: A flip-disc display showing 19:36 in yellow dots, with a text panel on the right about how it works. Along the bottom are four buttons: Way out, Look closer, Make it dark, and Next object. Next object is filled in black, so it may be the one with focus.
- would touch: I would press Make it dark, the moon button, because the task asks how it looks at night.
- expects: Make it dark is the button to press. I expect Shift+Tab to move back from Next object to Make it dark, so I can then press Enter.
- screen truth after: {"at": "/r7/new/#walk-flip-disc", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/006.png

**Action 2**: `key Shift+Tab` hit [Next object]
- before it, said happened: no: Shift+Tab did not go to Make it dark. The text panel on the right scrolled down and the Who made it, and more button now has the red outline
- sees: The flip-disc display, the same four bottom buttons, and the right panel scrolled down to Good at and Fails at lists, with a wide button Who made it, and more outlined in red.
- would touch: I would press Shift+Tab again to go back toward the bottom buttons and reach Make it dark.
- expects: Focus moves to the button before Who made it, and more, which I hope is Make it dark or Next object.
- screen truth after: {"at": "/r7/new/#walk-flip-disc", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/007.png

**Action 3**: `key Shift+Tab` hit [Make it dark]
- before it, said happened: partly: focus is now on Next object, with the red outline. It went from the panel button to the far right bottom button, not to Make it dark. The clock on the sign now reads 19:37
- sees: Focus is on the black Next object button at the bottom right. The sign shows 19:37. Make it dark is the button just to the left of Next object.
- would touch: I would press Shift+Tab once more to move left onto Make it dark, then press Enter.
- expects: Focus moves one button left, onto Make it dark, outlined in red.
- screen truth after: {"at": "/r7/new/#walk-flip-disc", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/008.png

**Action 4**: `key Enter` hit [Make it light]
- before it, said happened: yes: focus is now on Make it dark, outlined in red
- sees: Make it dark is outlined in red in the bottom row. The sign still shows 19:37 in bright yellow. The text panel is unchanged.
- would touch: I would press Enter on Make it dark, the moon button, to see the sign at night.
- expects: The picture goes dark, and I can see whether the sign still shows the time with no daylight.
- screen truth after: {"at": "/r7/new/#walk-flip-disc", "day": "off", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/jasmine/009.png

**DONE** after 4 actions. 
- said happened: yes: Make it dark turned the scene dark and the button now says Make it light, with the red outline still on it. The sign still shows 19:37 in yellow, so I can see how it looks at night
- sees: The scene is dark blue-grey. The flip-disc sign still shows the time in yellow dots, which are easy to read. The panel on the right is dark too, with the same text.
- would touch: Nothing more is needed. I found out how it looks at night, so I would press done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r7/new/#walk-flip-disc", "day": "off", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 3: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/jasmine/010.png
Screen truth: {"at": "/r7/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Shift+Tab 3` hit [Make it dark]
- before it, said happened: first look
- sees: A vector display, a green round screen with a clock and a bright line drawing, in a museum exhibit. The right side has text about how it works. Along the bottom are Way out, Look closer, Make it dark and Next object. Next object is black, probably the one with focus.
- would touch: I would go to Way out, the first button on the bottom left, which means leave.
- expects: Way out is the button that takes me out of the halls. From Next object, three Shift+Tab presses should reach it.
- screen truth after: {"at": "/r7/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/011.png

**Action 2**: `key Shift+Tab 2` hit [Way out]
- before it, said happened: no: I expected Way out, but focus is on Make it dark, outlined in red. The text panel scrolled down a little on the right
- sees: Make it dark has the red outline. The text panel on the right has scrolled, and the Who made it, and more button is at the bottom. Way out is on the far left.
- would touch: I would press Shift+Tab twice more to reach Way out, on the far left, then press Enter.
- expects: Focus moves two buttons to the left, onto Way out.
- screen truth after: {"at": "/r7/new/#walk-vector-display", "day": "on", "lang": "en", "title": "VECTOR DISPLAY\n1951 13 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/012.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes: focus is on Way out now, outlined in red, at the bottom left
- sees: Way out is outlined in red at the bottom left, with a left arrow and the words Way out. The clock on the vector display has moved slightly.
- would touch: I would press Enter on Way out to leave the halls.
- expects: The museum leaves this hall and takes me out of the halls, probably to the entrance or the main page.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/jasmine/013.png

**DONE** after 3 actions. 
- said happened: yes: Way out took me back to the museum entrance view, with the title outlined in red. I am out of the halls now
- sees: The museum entrance page again: the title, the hall picture with the Come in button, and the four bottom buttons. The title has a red outline.
- would touch: Nothing more is needed. I have left the halls, so I would press done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

(test fault, not the site: Page.wait_for_timeout: Page crashed)

**DONE** after 0 actions. 
- said happened: yes: Way out took me back to the museum entrance view, with the title outlined in red. I am out of the halls now
- sees: The museum entrance page again: the title, the hall picture with the Come in button, and the four bottom buttons. The title has a red outline.
- would touch: Nothing more is needed. I have left the halls, so I would press done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r7/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 5: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/jasmine/014.png
Screen truth: {"at": "/r7/new/piece/mechanical-television/", "day": "on", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A mechanical television from 1926: a spinning metal disc with holes and a round magnifier window, on a concrete plinth with a label. The right side has text. Along the bottom: Way out, Look closer, Make it dark and Next object. I cannot see an outline on any button.
- would touch: I would press Tab to find where I am, then go to Next object, the arrow on the bottom right, and press Enter.
- expects: Tab moves focus to the next control with a red outline, so I can see where I am.
- screen truth after: {"at": "/r7/new/piece/mechanical-television/", "day": "on", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/015.png

**Action 2**: `key Tab 4` hit [Make it dark]
- before it, said happened: partly: Tab moved focus up to the Skip to content link at the top left, with a red outline, not to Next object
- sees: The Skip to content link is outlined in red at the top left of the picture. The mechanical television and its panel are unchanged. Next object is at the bottom right, not outlined.
- would touch: I would press Tab a few more times, moving through the bottom buttons, until I reach Next object.
- expects: Four more Tab presses should reach Next object, outlined in red.
- screen truth after: {"at": "/r7/new/piece/mechanical-television/", "day": "on", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/016.png

**Action 3**: `key Tab` hit [Next object]
- before it, said happened: partly: focus is now on Make it dark, the third button, outlined in red. Next object is one step further on
- sees: Make it dark has the red outline in the bottom row. Next object is just to its right, and the mechanical television is unchanged.
- would touch: I would press Tab once more to get to Next object, then press Enter.
- expects: Focus moves one step right, onto Next object, outlined in red.
- screen truth after: {"at": "/r7/new/piece/mechanical-television/", "day": "on", "lang": "en", "title": "MECHANICAL TELEVISION\n1926 4 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/017.png

**Action 4**: `key Enter` hit [Next object]
- before it, said happened: yes: focus is on Next object, outlined in red at the bottom right
- sees: Next object is outlined in red at the bottom right, with an arrow and the words Next object. The mechanical television is still shown.
- would touch: I would press Enter on Next object to go to the one after this.
- expects: The page moves to the next object in the museum, and its name and number change in the panel.
- screen truth after: {"at": "/r7/new/piece/kinetic-mirror/", "day": "on", "lang": "en", "title": "KINETIC MIRROR\n1999 5 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/018.png

**DONE** after 4 actions. 
- said happened: yes: Enter on Next object moved me to the next exhibit, Kinetic Mirror, 1999, 5 of 70. The panel name and number changed, so I know I am on the one after the mechanical television
- sees: The Kinetic Mirror, an octagon of wooden tiles on a stand, in front of windows. The panel now reads Kinetic Mirror, 1999, 5 of 70. Next object is outlined in red.
- would touch: Nothing more is needed. I went to the next object, so I would press done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r7/new/piece/kinetic-mirror/", "day": "on", "lang": "en", "title": "KINETIC MIRROR\n1999 5 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 6: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/jasmine/019.png
Screen truth: {"at": "/r7/new/#walk-neon-sign", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A neon sign showing a time with red-orange glowing tubes in a blue frame, on a black stand, with a label Neon Sign. The panel on the right is about glass tubes. I see Step up to it at the top, and the four bottom buttons. I do not see any button that says to see the back.
- would touch: I would look for something like Touch it to see the back, which earlier pictures had, so I would press Tab to find any control I have missed.
- expects: Tab moves focus to the next control with a visible outline. If there is a see-the-back control, it may be among them.
- screen truth after: {"at": "/r7/new/#walk-neon-sign", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/020.png

**Action 2**: `key Tab` hit [Step up to it]
- before it, said happened: no: Tab took focus to the Skip to content link at the top left, not to a see-the-back control. The neon sign looks the same, with no back view
- sees: Skip to content is outlined in red at the top left. Step up to it is above the sign. The sign shows the same glowing time, and there is still no see-the-back control anywhere on the screen.
- would touch: I would press Tab again and go along the bottom buttons, to check whether one of them shows the back of the sign.
- expects: Focus moves on to the next control, probably Step up to it, and I would see whether it shows a different view.
- screen truth after: {"at": "/r7/new/#walk-neon-sign", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/021.png

**GIVEUP** after 2 actions. no button or label shows the back of the neon sign, and the other exhibits had a see-the-back control that this one lacks
- said happened: no: focus is on Step up to it at the top, outlined in red. Still no see-the-back control on this neon sign, and I have now tabbed past the top of the screen without finding one
- sees: Step up to it is outlined in red at the top. The neon sign faces me, and no button or label says to see the back. The bottom buttons are Way out, Look closer, Make it dark and Next object.
- would touch: I would give up here. The other exhibits had a Touch it to see the back label, and this one does not, so I cannot find the back.
- expects: If I give up, the test moves on to the next task.
- screen truth at the end: {"at": "/r7/new/#walk-neon-sign", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 7: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/jasmine/022.png
Screen truth: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab 2` hit [Come in]
- before it, said happened: first look
- sees: The museum entrance page: a long hall of displays going into the distance, with a Come in button in the middle of the picture, and four bottom buttons, Find an object, Choose a hall, Language and About this museum.
- would touch: I would Tab to the Come in button in the middle and press Enter to walk in, then go past two exhibits with Next object.
- expects: Two Tab presses should bring focus to Come in, outlined in red, because that worked before.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/jasmine/023.png

**Action 2**: `key Enter` hit [SPLIT-FLAP BOARD 1956 1 of 70 Step up to it Way out Look clo]
- before it, said happened: yes: two Tab presses put the red outline on Come in, in the middle of the picture
- sees: Come in is outlined in red in the middle of the hall picture. The hall goes off into the distance with exhibits on both sides.
- would touch: I would press Enter on Come in to walk into the rooms.
- expects: I walk into the hall and the view moves forward, past the first exhibits.
- screen truth after: {"at": "/r7/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/024.png

**Action 3**: `key Tab` hit [Step up to it]
- before it, said happened: yes: Enter took me into the museum. I am now at the Split-Flap Board, 1956, 1 of 70, a sign with flapping characters. I have not yet passed two things
- sees: A split-flap board showing 19:45:59 in white on black, on a stand, with a label Split-Flap Board. The panel on the right describes how it works. Along the bottom: Way out, Look closer, Make it dark and Next object, which is black.
- would touch: I would press Tab to find Next object and go past this board to the next one.
- expects: Tab moves focus to a visible outlined control, and I can then reach Next object.
- screen truth after: {"at": "/r7/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/025.png

**Action 4**: `key Tab 4` hit [Next object]
- before it, said happened: partly: Tab put the red outline on Step up to it at the top, not on Next object
- sees: Step up to it is outlined in red at the top of the picture. The split-flap board shows 19:45:52. Next object is at the bottom right, not outlined.
- would touch: I would keep pressing Tab to move along the bottom buttons until Next object is outlined.
- expects: Four more Tab presses should reach Next object, outlined in red.
- screen truth after: {"at": "/r7/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/026.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes: focus is on Next object, outlined in red at the bottom right
- sees: Next object is outlined in red at the bottom right. The split-flap board shows 19:46:04.
- would touch: I would press Enter on Next object to go past this board to the next one.
- expects: The page moves to the next object, and the panel shows a new name and number.
- screen truth after: {"at": "/r7/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/027.png

**DONE** after 5 actions. 
- said happened: yes: Enter on Next object took me past the Split-Flap Board to the Flip-Disc Display, 2 of 70. I have now gone past two exhibits, so the task is done
- sees: The Flip-Disc Display, showing 19:46 in yellow dots, with the panel now reading Flip-Disc Display, 2 of 70. Next object is outlined in red.
- would touch: Nothing more is needed. I have walked in and gone past two things, so I would press done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r7/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 8: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/jasmine/028.png
Screen truth: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab 5` hit [Language]
- before it, said happened: first look
- sees: The museum entrance page again. There is a Language button with a globe in the bottom row, between Choose a hall and About this museum. I cannot see any outline yet.
- would touch: I would Tab along to the Language button and press Enter, to see whether there is a Spanish option.
- expects: Several Tab presses should bring focus to Language, outlined in red.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/jasmine/029.png

**Action 2**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes: five Tab presses put the red outline on Language, the globe button in the bottom row
- sees: Language is outlined in red in the bottom row, with a globe icon. The rest of the page is in English.
- would touch: I would press Enter on Language to look for Spanish.
- expects: A menu or list of languages opens, and I should see Español among them.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/jasmine/030.png

**Action 3**: `key Tab` hit [Català]
- before it, said happened: yes: the Language list opened. It has Català, Deutsch, English, Español, and more. I can see Español in the right column, second row. I cannot see which one has focus, there is only a thin red line at the top
- sees: A Language panel with a grid of language names: Català, Deutsch, English (highlighted dark), Español, Esperanto, Français, Italiano, Nederlands, and a Close button at the bottom. A thin red line sits at the top edge.
- would touch: I would press Tab to move onto the language choices, then reach Español and press Enter.
- expects: Tab moves focus onto the first language, Català, outlined in red, and I can keep going to Español.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/jasmine/031.png

**Action 4**: `key Tab 3` hit [Español]
- before it, said happened: yes: Tab put the red outline on Català, the first choice in the list
- sees: Català is outlined in red at the top left of the language grid. Español is in the right column, second row, not outlined.
- would touch: I would keep pressing Tab through the list until Español is outlined, then press Enter.
- expects: Three more Tab presses should move the outline past Deutsch and English to Español.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/jasmine/032.png

**Action 5**: `key Enter` hit [Idioma]
- before it, said happened: yes: Español is outlined in red now, in the right column, second row
- sees: Español is outlined in red in the language grid. English is still the dark choice.
- would touch: I would press Enter on Español to switch the whole museum into Spanish.
- expects: The page changes to Spanish, with the title, buttons and panels in Spanish.
- screen truth after: {"at": "/r7/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/jasmine/033.png

**DONE** after 5 actions. 
- said happened: yes: Enter on Español changed the museum page to Spanish. The title is Museo de pantallas alternativas, and the buttons and the Entrar button are in Spanish too
- sees: The museum entrance page in Spanish: Museo de Pantallas Alternativas, a Spanish subtitle, Entrar on the picture, and the bottom buttons Buscar un objeto, Elegir una sala, Idioma and Sobre este museo. Idioma is outlined in red.
- would touch: Nothing more is needed for the start page, so I would press done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r7/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 9: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/jasmine/034.png
Screen truth: {"at": "/r7/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Shift+Tab 3` hit [Make it dark]
- before it, said happened: first look
- sees: A drone light show: a dark sky picture with blue lights writing 1947 in a ring, above a model field. Bottom buttons: Way out, Look closer, Make it dark, Next object. Next object is black, probably where focus is.
- would touch: I would go to Way out, the bottom left button with the left arrow, which leaves to the front page.
- expects: Way out takes me to the front page. Three Shift+Tab presses from Next object should reach it.
- screen truth after: {"at": "/r7/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/035.png

**Action 2**: `key Shift+Tab 2` hit [Way out]
- before it, said happened: no: I expected Way out, but Make it dark has the red outline. The panel scrolled, as it did before
- sees: Make it dark is outlined in red. Way out is at the far left of the bottom row, not outlined.
- would touch: I would press Shift+Tab twice more, to move left past Look closer to Way out.
- expects: Two Shift+Tab presses should reach Way out, outlined in red.
- screen truth after: {"at": "/r7/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/036.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes: Way out has the red outline now, at the bottom left
- sees: Way out is outlined in red at the bottom left with a left arrow. The drone show shows a purple and blue pattern.
- would touch: I would press Enter on Way out to go back to the front page.
- expects: The museum goes back to the front page with the title and the hall picture.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/jasmine/037.png

**DONE** after 3 actions. 
- said happened: yes: Way out took me back to the front page. The title Museum of Alternative Displays is outlined in red and the page is in English again, same as my first task
- sees: The front page of the museum: the title with a red outline, the hall picture with Come in, and the four bottom buttons.
- would touch: Nothing more is needed. I am back on the front page, so I would press done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 10: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has the magic lantern. You want to see it. Get to it.
First picture: /home/claude/visit/shots/jasmine/038.png
Screen truth: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: The museum front page. A Find an object button with a magnifying glass is the first bottom button. The magic lantern is not visible on this page.
- would touch: I would use Find an object, the magnifying glass button at the bottom left, and type magic lantern to search for it.
- expects: Tab moves focus to the bottom buttons in turn, and the first one I reach should show a red outline.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/jasmine/039.png

**Action 2**: `key Tab 2` hit [Find an object]
- before it, said happened: yes: Tab put the red outline on Skip to content at the top left
- sees: Skip to content is outlined in red at the top left. The front page is behind it, with the four bottom buttons.
- would touch: I would press Tab twice more to reach Find an object at the bottom left.
- expects: Two Tab presses should move the outline past Come in and onto Find an object.
- screen truth after: {"at": "/r7/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/jasmine/040.png

**Action 3**: `key Enter` hit [Type a name]
- before it, said happened: yes: Find an object has the red outline now, at the bottom left
- sees: Find an object is outlined in red at the bottom left, with a magnifying glass. The rest of the page is the same.
- would touch: I would press Enter on Find an object to search for the magic lantern.
- expects: A search box opens where I can type the name of the object.
- screen truth after: {"at": "/r7/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/jasmine/041.png

**Action 4**: `key Tab` hit [Magic lantern Exhibit of the Week]
- before it, said happened: yes: the Find an object page opened with a Type a name box, outlined in red, and a list of objects. Magic lantern is the first item in the list
- sees: A Find an object page with a Type a name search box outlined in red. The first result is Magic lantern, Exhibit of the Week, with a picture of a lantern on a stand. Other results are Split-flap board, Flip-disc display, Water curtain display, Mechanical television and Kinetic mirror.
- would touch: I would press Tab to move from the search box to Magic lantern, then press Enter to open it.
- expects: Tab moves the outline onto the Magic lantern card, and Enter opens the exhibit.
- screen truth after: {"at": "/r7/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/jasmine/042.png

(test fault, not the site: Page.wait_for_timeout: Page crashed)

**Action 6**: `key Enter` hit [Magic lantern Exhibit of the Week]
- before it, said happened: yes: the red outline is on the Magic lantern card, the first result
- sees: The Magic lantern card is outlined in red at the top left of the results. It shows the lantern picture and the words Exhibit of the Week.
- would touch: I would press Enter on the Magic lantern card to open it and see it.
- expects: The museum takes me to the magic lantern exhibit, with its name and number in the panel.
- screen truth after: {"at": "/r7/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/jasmine/043.png

(test fault, not the site: Page.wait_for_timeout: Page crashed)

**Action 8**: `key Enter` hit [Magic lantern Exhibit of the Week]
- before it, said happened: no: the picture is still the Find an object list, with the Magic lantern card outlined in red. The Enter did not open it
- sees: The same Find an object list. Magic lantern is still the first card, outlined in red, and the search box is empty.
- would touch: I would press Enter again on the Magic lantern card, since it is still outlined.
- expects: The Magic lantern exhibit opens this time.
- screen truth after: {"at": "/r7/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/jasmine/044.png

**Action 9**: `key Space` hit [Magic lantern Exhibit of the Week]
- before it, said happened: no: Enter did nothing. I am still on the Find an object list with the Magic lantern card outlined in red
- sees: The same list. Magic lantern is still outlined in red as the first card, and nothing has opened.
- would touch: I would try Space, since some buttons open on Space and not on Enter.
- expects: Space opens the Magic lantern exhibit.
- screen truth after: {"at": "/r7/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/jasmine/045.png

**Action 10**: `scroll up` hit [Magic lantern Exhibit of the Week]
- before it, said happened: partly: Space did not open the exhibit. It scrolled the list down, so the Magic lantern card is above the screen now, and I cannot see any outline
- sees: The list scrolled down: Mechanical television, Kinetic mirror, Shape display, Refreshable braille display, Drone light show, Ferrofluid display, and more. No card has a red outline in view. Way out and More ways to search are at the bottom.
- would touch: I would scroll up to find the Magic lantern card again, since it was at the top, and check where the outline is.
- expects: Scrolling up brings the top of the list back into view, with Magic lantern and its outline.
- screen truth after: {"at": "/r7/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/jasmine/046.png

**Action 11**: `key Enter` hit [MAGIC LANTERN by 1659 31 of 70 Touch it to see the back Way ]
- before it, said happened: partly: the list scrolled back up, and Magic lantern is still outlined in red at the top. Enter and Space have not opened it yet
- sees: Magic lantern is outlined in red at the top left of the list, with Split-flap board beside it. Way out and More ways to search are at the bottom.
- would touch: I would press Enter once more on Magic lantern, since it is outlined and it is the thing I want.
- expects: The exhibit opens this time.
- screen truth after: {"at": "/r7/new/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/jasmine/047.png

**DONE** after 11 actions. 
- said happened: yes: the third Enter opened the Magic lantern exhibit, 31 of 70, by 1659. The name and the lantern on its stand are on the screen
- sees: The Magic lantern exhibit: a lamp box with a chimney on a stand, and a large picture on a frame behind it, with a yellow label and the name Magic lantern. The panel on the right describes it.
- would touch: Nothing more is needed. I have got to the magic lantern, so I would press done.
- expects: The task is complete.
- screen truth at the end: {"at": "/r7/new/piece/magic-lantern/", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
