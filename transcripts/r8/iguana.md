# Visitor iguana (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/iguana/001.png
Screen truth: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A museum website called Museum of Alternative Displays, with a 3D walk-through of a hall with display objects, and four buttons along the bottom: Find an object, Choose a hall, Language, About this museum. A Come in button in the middle.
- would touch: The Find an object button, or Choose a hall, since I want to look around. I would Tab to the first button in the bottom row, because that is where I can see something to press.
- expects: Tab moves the focus outline to the Find an object button, so I can see which button I am on.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/iguana/002.png

**DONE** after 1 actions. 
- said happened: yes, Tab worked: a Skip to content link appeared at the top left with a red outline, and that is the first stop of the focus. I did not expect it, but I understand what I am asked, so I am done with describing the page.
- sees: The same museum page. A small black Skip to content link now sits over the top left corner of the title, with a red focus outline. The page title is still behind it. Below: the 3D hall with the Come in button, and the four buttons at the bottom.
- would touch: I would press Tab again to get past the skip link and reach the buttons, or ignore it. I'm finished with the description task.
- expects: Nothing more is needed for this task, so the next task should come up.
- screen truth at the end: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 2: find by name
Asked: This is a new task with a new picture. It has nothing to do with the ones before. A friend told you this museum has a braille display. You want to see it. Get to it.
First picture: /home/claude/visit/shots/iguana/003.png
Screen truth: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: The museum page again, with no focus outline visible. Four buttons at the bottom: Find an object, Choose a hall, Language, About this museum. I don't see the word braille anywhere on screen.
- would touch: Find an object, since it sounds like the way to search for a braille display. I would reach it with Tab.
- expects: Tab puts the focus outline on the first element on the page, probably the Skip to content link, and then on the buttons after it.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/iguana/004.png

**Action 2**: `key Tab` hit [Come in]
- before it, said happened: yes, the Skip to content link got the focus, as I expected from the first Tab. Still no braille display in sight.
- sees: The skip link is focused again at the top left, with the red outline. Behind it the museum hall and the four buttons at the bottom. Nothing says braille.
- would touch: The Find an object button at the bottom left. The skip link is not what I want, so I move on with Tab.
- expects: The next Tab moves the outline past the skip link, to the Come in button or to the first bottom button, Find an object.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/iguana/005.png

**Action 3**: `key Tab` hit [Find an object]
- before it, said happened: yes, partly: the skip link lost the focus and the outline is now on the Come in button in the middle of the hall. I expected the bottom buttons, so I went one stop too far in the middle. The hall shifted up a little.
- sees: The hall view with an orange outline around the Come in button. The four bottom buttons are plain, with no outline. No braille on the screen.
- would touch: Find an object at the bottom left, reached with Tab. I want to search for the braille display, not walk into the hall.
- expects: Tab moves the outline down to the first bottom button, Find an object.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/iguana/006.png

**Action 4**: `key Enter` hit [Type a name]
- before it, said happened: yes: the outline is now on Find an object at the bottom left, as I expected.
- sees: The Find an object button has the orange outline. Its magnifier icon is above the label. The hall view is still behind.
- would touch: Press Enter on Find an object to open the search and look for braille.
- expects: Enter opens a search box or a list of objects where I can type braille.
- screen truth after: {"at": "/r8/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/iguana/007.png

**Action 5**: `type braille` hit [Type a name]
- before it, said happened: yes: the Find an object page opened with a Type a name box already outlined. I expected a search box, and there is one.
- sees: A page titled Find an object. A Type a name box with the focus outline, then a grid of objects with pictures: Magic lantern, Split-flap board, Flip-disc display, Water curtain display, Mechanical television, Kinetic mirror. At the bottom, Way out and More ways to search.
- would touch: The Type a name box, which already has the focus. I type braille there, since that is the word my friend used.
- expects: The grid narrows to objects whose names match braille, or shows none.
- screen truth after: {"at": "/r8/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/iguana/008.png

**Action 6**: `key Tab` hit [Refreshable braille display]
- before it, said happened: yes: typing braille gave one result, Refreshable braille display, with a small picture of a device. I can see the result.
- sees: The search box with braille in it and a blue x at its right end. Under it one card: Refreshable braille display, with a picture of a black device with a braille keyboard. Bottom: Way out and More ways to search.
- would touch: The Refreshable braille display card. I need to get the focus onto it with Tab, then press Enter.
- expects: Tab moves the outline from the search box to the next stop, probably the clear x, and the one after that is the card.
- screen truth after: {"at": "/r8/new/index/", "day": "on", "lang": "en", "title": "FIND AN OBJECT", "place": "a page of words or a list", "keys": "Way out | More ways to search"}
- picture after: /home/claude/visit/shots/iguana/009.png

**Action 7**: `key Enter` hit [REFRESHABLE BRAILLE DISPLAY French application 1974, United ]
- before it, said happened: yes: the Tab went past the search box and the outline is now on the Refreshable braille display card. I expected a stop on the clear x, and I did not see one, but the card has the focus now.
- sees: The result card for Refreshable braille display has the orange outline. The search box has no outline. Way out and More ways to search at the bottom.
- would touch: Press Enter on the card to open the braille display.
- expects: Enter takes me to the braille display in the hall, or shows its page.
- screen truth after: {"at": "/r8/new/piece/braille-display/", "day": "on", "lang": "en", "title": "REFRESHABLE BRAILLE DISPLAY\nFrench application 1974, United States patent 1977 7 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/010.png

**DONE** after 7 actions. 
- said happened: yes: Enter opened the Refreshable braille display. Its name, its description and a 3D model of the device are all on screen. I am at the braille display, which is what the friend said I would find.
- sees: The 3D model of a braille display on a stand, with a panel of pins and a keyboard. To the right a panel titled Refreshable braille display, with a text about how it is read by touch. At the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more. The task was to get to the display, and I am there.
- expects: Nothing further is needed for this task.
- screen truth at the end: {"at": "/r8/new/piece/braille-display/", "day": "on", "lang": "en", "title": "REFRESHABLE BRAILLE DISPLAY\nFrench application 1974, United States patent 1977 7 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 3: leave the walk
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You are strolling through the halls of this museum and have had enough of it. Leave the halls.
First picture: /home/claude/visit/shots/iguana/011.png
Screen truth: {"at": "/r8/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A 3D model of a drone light show, a dark sky with a ring of lights spelling 2031 with a globe below. A panel on the right with the title Drone light show, a text, and buttons at the bottom: Way out, Look closer, Make it dark, Next object. The Next object button is dark and I cannot tell if that means it has the focus.
- would touch: Way out at the bottom left, since it says leave. I reach it with Tab.
- expects: Tab moves the outline to the next button, which may be Way out or the one after it, Look closer.
- screen truth after: {"at": "/r8/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/012.png

**Action 2**: `key Tab` hit [Step up to it]
- before it, said happened: partly: the Tab did move the outline, but it went to the Skip to content link at the top left, not to Way out. So the focus had not been on any button before. I was wrong that the Next object button had the focus.
- sees: The drone light show page again, now with the Skip to content link at the top left in the red outline. The Step up to it button is at the top middle. The bottom buttons are Way out, Look closer, Make it dark and Next object, with no outline.
- would touch: Way out. The skip link is in my way, so I go past it with Tab to reach the buttons.
- expects: The next Tab moves the outline to Step up to it or to Way out at the bottom.
- screen truth after: {"at": "/r8/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/013.png

**Action 3**: `key Tab` hit [Way out]
- before it, said happened: partly: the outline moved past the skip link and is now on Step up to it at the top. That is not Way out, but the bottom buttons should come after it. The picture changed to a round ball of lights, so the show is moving.
- sees: The drone show is now a ball of lights in the sky. The Step up to it button has the orange outline at the top. Way out is at the bottom left with no outline.
- would touch: Way out, further along the Tab order. I press Tab once more.
- expects: The outline moves to the next control, which should be Way out at the bottom left or Look closer.
- screen truth after: {"at": "/r8/new/#walk-drone-show", "day": "on", "lang": "en", "title": "DRONE LIGHT SHOW\n2012 8 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/014.png

**Action 4**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes: the outline is now on Way out at the bottom left, as I expected.
- sees: The Way out button has the orange outline. The drone show is behind, a ball of lights, with the Step up to it button at the top.
- would touch: Press Enter on Way out to leave the halls.
- expects: Enter takes me out of the halls, to the museum's entrance or front page.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/iguana/015.png

**DONE** after 4 actions. 
- said happened: yes: Enter on Way out took me out of the halls. I am back on the front page of the museum, with the title outlined and the hall view below it. That is what leaving the halls means to me.
- sees: The museum front page: the title Museum of Alternative Displays has the focus outline, with the subtitle, the hall view with Come in, and the four bottom buttons Find an object, Choose a hall, Language and About this museum.
- would touch: Nothing more here. I am out of the halls and have what I wanted.
- expects: The next task starts.
- screen truth at the end: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 4: from behind
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/iguana/016.png
Screen truth: {"at": "/r8/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A 3D model of a stereoscope, a brown viewer on a post over a round base with red and cyan 3D glasses in front. The title on the right: Stereoscope and 3D glasses, 1838. A line on the picture says Touch it to see the back. The bottom buttons are Way out, Look closer, Make it dark and Next object.
- would touch: The model itself, since the page says to touch it to see the back. I can't touch, so I need to reach the model with the keyboard. I'd Tab and see whether the model gets the outline.
- expects: Tab moves the outline to a control, and maybe to the model, which I could then turn with the arrow keys.
- screen truth after: {"at": "/r8/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/017.png

**Action 2**: `key Tab` hit [Touch it to see the back]
- before it, said happened: yes: Tab moved the outline, to the Skip to content link at the top left, as it did on the other pages. Not the model yet.
- sees: The stereoscope page with the skip link outlined at the top left. The model, the Touch it to see the back hint, and the bottom buttons with no outline.
- would touch: The model or the Look closer button. The hint says touch and I can't touch, so I keep pressing Tab to reach the model.
- expects: The next Tab goes to Step or a button in the scene, or to the model itself.
- screen truth after: {"at": "/r8/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/018.png

**Action 3**: `key Enter` hit [Touch it to see the front]
- before it, said happened: yes: the outline is now on the Touch it to see the back button, which is the control I wanted.
- sees: The Touch it to see the back button has the orange outline, over the bottom of the model. The stereoscope is still shown from the front.
- would touch: Press Enter on the Touch it to see the back button, since it is the one that turns the model round.
- expects: The model turns round, and I see the back of the stereoscope.
- screen truth after: {"at": "/r8/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/019.png

**DONE** after 3 actions. 
- said happened: yes: Enter turned the stereoscope round. I now see its back, the side with the light panel and the wooden viewer, and the button now says Touch it to see the front.
- sees: The back of the stereoscope on its post, with a wooden viewer and a light panel. Behind it the hall with other objects. The button with the orange outline now reads Touch it to see the front. The title panel is still on the right.
- would touch: Nothing more for the back. The task is to see the back, and I have seen it.
- expects: The task is complete, so I say done.
- screen truth at the end: {"at": "/r8/new/piece/stereoscope/", "day": "on", "lang": "en", "title": "STEREOSCOPE AND 3D GLASSES\n1838 60 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the front", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 5: up close
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/iguana/020.png
Screen truth: {"at": "/r8/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A 3D scene of a magic lantern: a lamp box with a chimney on a table in front of a picture screen, with a glowing picture on the glass. Title panel on the right: Magic lantern, by 1659. Step up to it at the top, and Way out, Look closer, Make it dark, Next object at the bottom.
- would touch: Look closer, which the text says is how you see what is in it up close. I reach it with Tab.
- expects: Tab puts the outline on the first control, probably the skip link, and then on the Step up or the bottom buttons.
- screen truth after: {"at": "/r8/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/021.png

**Action 2**: `key Tab` hit [Step up to it]
- before it, said happened: yes: Tab put the outline on the Skip to content link at the top left, as on the earlier pages. I still need Look closer.
- sees: The magic lantern scene with the skip link outlined at the top left, the Step up to it button, and the bottom buttons with no outline.
- would touch: Look closer at the bottom. I keep pressing Tab to get there.
- expects: The next Tab moves the outline to Step up to it, and the one after to the bottom buttons.
- screen truth after: {"at": "/r8/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/022.png

**Action 3**: `key Tab 2` hit [Look closer]
- before it, said happened: yes: the skip link moved on and the outline is now on Step up to it at the top. Look closer is further along, so I need two more stops.
- sees: The Step up to it button has the orange outline at the top. The magic lantern scene and the bottom buttons Way out, Look closer, Make it dark, Next object, none outlined.
- would touch: Look closer. It is the second bottom button after Way out, so I press Tab twice.
- expects: Two Tabs move the outline to Way out and then to Look closer at the bottom.
- screen truth after: {"at": "/r8/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/023.png

**Action 4**: `key Enter` hit [Another look]
- before it, said happened: yes: the two Tabs put the outline on Look closer, at the bottom, as I expected.
- sees: The Look closer button has the orange outline. It has a magnifier icon. The magic lantern scene is still at normal distance behind.
- would touch: Press Enter on Look closer, to get my nose to the lantern and see what is in it.
- expects: The view zooms in on the lantern, so I see its parts up close.
- screen truth after: {"at": "/r8/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "The slide is painted small and upside down. The lens turns it the right way up a", "keys": "Step back | Another look | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/024.png

**DONE** after 4 actions. 
- said happened: yes: Enter zoomed right in. The lantern is now close up, with a dark box, a brown strip and a yellow brass tube filling the picture. The text at the top says the slide is painted small and upside down. So I got what I asked for.
- sees: A close-up of the lantern: a dark black box edge, a brown strip, a yellow brass tube and a black knob. Hard to say what each part is. At the top right the title Magic lantern, and a line of text about the slide being painted small and upside down. Bottom: Step back, Another look (outlined), Make it dark, Next object.
- would touch: Nothing more. I can see the parts of the lantern up close, and the text tells me what is in it.
- expects: The task is done.
- screen truth at the end: {"at": "/r8/new/#walk-magic-lantern", "day": "on", "lang": "en", "title": "MAGIC LANTERN\nby 1659 31 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "closeUpWords": "The slide is painted small and upside down. The lens turns it the right way up a", "keys": "Step back | Another look | Make it dark | Next object"}

## Task 6: back to the start
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/iguana/025.png
Screen truth: {"at": "/r8/new/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961 54 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab` hit [Skip to content]
- before it, said happened: first look
- sees: A 3D swept-volume display on a black base under a glass dome, with a helix shape in it and portraits on the glass. Title panel: Swept-volume display, 1961. Bottom buttons: Way out, Look closer, Make it dark, Next object.
- would touch: Way out at the bottom left. The front page is where I came in, so I go back through Way out, reaching it with Tab.
- expects: Tab moves the outline to the first control on the page, probably the skip link, and then on toward Way out.
- screen truth after: {"at": "/r8/new/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961 54 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/026.png

**Action 2**: `key Tab` hit [Touch it to see the back]
- before it, said happened: yes: Tab put the outline on the Skip to content link, as on the other object pages. Way out is still ahead.
- sees: The swept-volume display with the skip link outlined at the top left. The Touch it to see the back button over the bottom of the picture, and the four bottom buttons with no outline.
- would touch: Way out, further along. I keep pressing Tab.
- expects: The next Tab moves the outline to the Touch it to see the back button, and after that to Way out.
- screen truth after: {"at": "/r8/new/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961 54 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/027.png

**Action 3**: `key Tab` hit [Way out]
- before it, said happened: yes: the outline moved past the skip link and is now on the Touch it to see the back button. Way out is the next stop, I expect.
- sees: The Touch it to see the back button has the orange outline, over the bottom of the swept-volume display. Below it the bottom buttons, none outlined.
- would touch: Way out at the bottom left. I press Tab once more.
- expects: The outline moves to Way out at the bottom left.
- screen truth after: {"at": "/r8/new/piece/swept-volume/", "day": "on", "lang": "en", "title": "SWEPT-VOLUME DISPLAY\n1961 54 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/028.png

**Action 4**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes: the outline is on Way out at the bottom left, as I expected.
- sees: The Way out button has the orange outline at the bottom left. The swept-volume display is behind it, with its title panel on the right.
- would touch: Press Enter on Way out, to go back toward the front page.
- expects: I leave this object and go back to the hall, or straight to the front page.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/iguana/029.png

**DONE** after 4 actions. 
- said happened: yes: Way out brought me back to the front page. The title Museum of Alternative Displays has the outline, and the hall picture is the same as at the start.
- sees: The museum front page again, the same as at the very start: the title outlined, the hall view with Come in, and the four bottom buttons.
- would touch: Nothing more. I am back on the front page, where I came in.
- expects: The task is complete, and the next one starts.
- screen truth at the end: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

## Task 7: walk a hall
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/iguana/030.png
Screen truth: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab 2` hit [Come in]
- before it, said happened: first look
- sees: The museum front page: the hall picture with a Come in button in the middle, and the four bottom buttons. Nothing in the hall is outlined yet.
- would touch: Come in, which should take me into the rooms. I reach it with Tab.
- expects: Tab takes the outline to the skip link first, and the next Tab to Come in.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/iguana/031.png

**Action 2**: `key Enter` hit [SPLIT-FLAP BOARD 1956 1 of 70 Step up to it Way out Look clo]
- before it, said happened: yes: the two Tabs put the outline on Come in, as I expected.
- sees: The Come in button has the orange outline, in the middle of the hall picture. The four bottom buttons are plain.
- would touch: Press Enter on Come in, to walk into the rooms.
- expects: The view moves into the hall, past the displays.
- screen truth after: {"at": "/r8/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/032.png

**Action 3**: `key Tab` hit [Step up to it]
- before it, said happened: yes: Enter took me into the rooms. I am in front of the Split-flap board, the first object, with the flip number 205533 on it.
- sees: A split-flap board on a stand, showing the digits 2 0 5 5 3 3 on flip drums. The title panel on the right: Split-flap board, 1956, 1 of 70. Bottom buttons Way out, Look closer, Make it dark, Next object, and Step up to it at the top.
- would touch: Next object, at the bottom right, to go past this one and then the next. I reach it with Tab.
- expects: Tab moves the outline to the first control on the page, and then onward until I reach Next object.
- screen truth after: {"at": "/r8/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/033.png

**Action 4**: `key Tab 4` hit [Next object]
- before it, said happened: yes: the outline is on Step up to it at the top now, after one Tab. Next object is further along, past Way out, Look closer and Make it dark.
- sees: The Step up to it button has the orange outline at the top of the split-flap board view. The digits have changed to 205545. The bottom buttons Way out, Look closer, Make it dark and Next object have no outline.
- would touch: Next object at the bottom right. From here it is four Tabs on, past the three bottom buttons before it.
- expects: Four Tabs move the outline down to Next object.
- screen truth after: {"at": "/r8/new/#walk", "day": "on", "lang": "en", "title": "SPLIT-FLAP BOARD\n1956 1 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/034.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes: four Tabs put the outline on Next object at the bottom right, as I expected.
- sees: The Next object button has the orange outline, at the bottom right. The split-flap board is still showing, now 205557.
- would touch: Press Enter on Next object, to go past this board to the next thing in the room.
- expects: The view moves on to the next object, a different title panel on the right.
- screen truth after: {"at": "/r8/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/035.png

**DONE** after 5 actions. 
- said happened: yes: Enter moved me on. I have now gone past two objects: the Split-flap board, and now the Flip-disc display, number 2 of 70. The task said to pass at least two things, and I have done that.
- sees: The Flip-disc display, a board of yellow dots showing 20:56 on a stand. The title panel on the right: Flip-disc display, patent applied for in 1960, 2 of 70. The Next object button still has the outline at the bottom right.
- would touch: Nothing more. I have walked past two things in the rooms, which is what I was asked.
- expects: The task is complete.
- screen truth at the end: {"at": "/r8/new/piece/flip-disc/", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

## Task 8: in the dark
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/iguana/036.png
Screen truth: {"at": "/r8/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Shift+Tab` hit [Who made it, and more]
- before it, said happened: first look
- sees: A neon sign showing 20:56 in red-orange tubes inside a blue frame, on a concrete stand. Title panel: Neon sign, 11 of 70. A line says Touch it to see the back. Bottom buttons: Way out, Look closer, Make it dark, Next object. The Make it dark button has a moon icon.
- would touch: Make it dark, which is the button for switching the daylight off. I reach it by going back one step with Shift+Tab from Next object, which I think has the focus.
- expects: Shift+Tab moves the outline one button back, to Make it dark.
- screen truth after: {"at": "/r8/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/037.png

**Action 2**: `key Tab` hit [nothing]
- before it, said happened: no: Shift+Tab did not go to Make it dark. The outline jumped to a button in the text panel on the right, Who made it, and more. I expected the bottom button.
- sees: The neon sign page with the text panel scrolled down. The Who made it, and more button in the panel has the orange outline. The bottom buttons Way out, Look closer, Make it dark and Next object have no outline.
- would touch: Make it dark at the bottom, which I still want. I'm confused about the order; I'll press Tab forward to get to the bottom bar.
- expects: Tab moves the outline on from the panel button to the bottom buttons, probably Way out first.
- screen truth after: {"at": "/r8/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/038.png

**Action 3**: `key Tab` hit [Skip to content]
- before it, said happened: partly: the outline has gone from the panel button, and now I can't see any outline at all on the screen. The Next object button looks dark, but it did that before without any focus, so I can't tell where the focus is.
- sees: The neon sign page. The text panel is scrolled, its Who made it, and more button has no outline. The bottom buttons Way out, Look closer, Make it dark and Next object are all plain, and no button has the orange outline.
- would touch: Make it dark. I still want that at the bottom, so I press Tab and watch where the outline goes next.
- expects: Tab puts the outline on one of the bottom buttons, probably Way out.
- screen truth after: {"at": "/r8/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/039.png

**Action 4**: `key Tab 4` hit [Make it dark]
- before it, said happened: no, not what I wanted: Tab took the outline back to the Skip to content link at the top left. I expected the bottom bar, but the page starts the Tab order again here.
- sees: The neon sign page with the skip link outlined at the top left. The neon sign on its stand, and the four bottom buttons with no outline. The Touch it to see the back button is over the bottom of the sign.
- would touch: Make it dark, which is the fourth stop from here: Touch it, Way out, Look closer, then Make it dark. I press Tab four times.
- expects: Four Tabs move the outline to Make it dark at the bottom.
- screen truth after: {"at": "/r8/new/piece/neon-sign/", "day": "on", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/040.png

**Action 5**: `key Enter` hit [Make it light]
- before it, said happened: yes: four Tabs put the outline on Make it dark, as I expected from the skip link.
- sees: The Make it dark button has the orange outline, with a moon icon, at the bottom middle. The neon sign is still lit in daylight.
- would touch: Press Enter on Make it dark, to switch the daylight off and see the sign at night.
- expects: The room goes dark and the neon sign glows against the wall.
- screen truth after: {"at": "/r8/new/piece/neon-sign/", "day": "off", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it light | Next object"}
- picture after: /home/claude/visit/shots/iguana/041.png

**DONE** after 5 actions. 
- said happened: yes: Enter made it dark. The room is now a dark blue-purple night, and the neon sign glows red and blue against it. The button is now Make it light. This is how the thing looks at night.
- sees: The neon sign at night: the room is dark, with the red digits 20:57 and the blue frame glowing, and the panels on the right are dark too. The bottom button now reads Make it light, with the outline.
- would touch: Nothing more. I have seen how it looks at night, which is what I wanted to find out.
- expects: The task is complete.
- screen truth at the end: {"at": "/r8/new/piece/neon-sign/", "day": "off", "lang": "en", "title": "NEON SIGN\ntubes shown in 1910, a first sign sold in 1912 11 of 70", "place": "up close to the object", "keyOnPicture": "Touch it to see the back", "keys": "Way out | Look closer | Make it light | Next object"}

## Task 9: language
Asked: This is a new task with a new picture. It has nothing to do with the ones before. Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/iguana/042.png
Screen truth: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}

**Action 1**: `key Tab 5` hit [Language]
- before it, said happened: first look
- sees: The museum front page again. The four bottom buttons Find an object, Choose a hall, Language and About this museum, and Come in in the middle. There is no outline on any of them.
- would touch: Language, the globe button in the bottom row, which should change the page into Spanish. I reach it with Tab. From the start of the page, I count skip link, Come in, Find an object, Choose a hall, then Language.
- expects: Five Tabs move the outline to the Language button.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "place": "front page", "keyOnPicture": "Come in", "keys": "Find an object | Choose a hall | Language | About this museum"}
- picture after: /home/claude/visit/shots/iguana/043.png

**Action 2**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes: five Tabs put the outline on Language, as I counted.
- sees: The Language button in the bottom row has the orange outline, with a globe icon. The hall view is above it, and the title is in English.
- would touch: Press Enter on Language, to find the Spanish option.
- expects: A list of languages opens, with Español among them.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/iguana/044.png

**Action 3**: `key Tab` hit [Català]
- before it, said happened: yes: Enter opened a Language list. The languages are shown as buttons: Català, Deutsch, English, Español, Esperanto, Français, Italiano, Nederlands, with Close at the bottom. English is the one that is dark, so it is the chosen one.
- sees: A Language page with eight language buttons in two columns. English is dark, the selected one. Español is in the right column, second row. Close is at the bottom. I can't see which button has the focus, only a thin orange line at the top edge of the list.
- would touch: Español, which is the Spanish one. I need to get the focus onto it with Tab.
- expects: Tab moves the outline to the first language button, Català, and then along the list to Español.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/iguana/045.png

**Action 4**: `key Tab 3` hit [Español]
- before it, said happened: yes: Tab put the outline on Català, the first language, as I expected.
- sees: The Català button has the orange outline in the top left of the list. Deutsch is to its right, English is dark below, and Español is further down on the right.
- would touch: Español. Going in reading order, it is three Tabs on: Deutsch, English, then Español.
- expects: Three Tabs move the outline to Español.
- screen truth after: {"at": "/r8/new/", "day": "on", "lang": "en", "title": "LANGUAGE", "place": "front page", "keys": "Close"}
- picture after: /home/claude/visit/shots/iguana/046.png

**Action 5**: `key Enter` hit [Idioma]
- before it, said happened: yes: three Tabs put the outline on Español, as I expected.
- sees: The Español button has the orange outline, in the right column, second row. English is still dark, which means it is the language in use.
- would touch: Press Enter on Español to switch the museum to Spanish.
- expects: The page changes to Spanish, so the title and buttons are in Spanish.
- screen truth after: {"at": "/r8/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}
- picture after: /home/claude/visit/shots/iguana/047.png

**DONE** after 5 actions. 
- said happened: yes: Enter switched the whole site to Spanish. The title is now Museo de pantallas alternativas, the buttons read Buscar un objeto, Elegir una sala, Idioma and Sobre este museo, and the Come in button is now Entrar. The language list closed and I am back on the front page.
- sees: The museum front page entirely in Spanish: the title Museo de pantallas alternativas, the subtitle, the hall picture with an Entrar button, and the bottom buttons Buscar un objeto, Elegir una sala, Idioma (outlined) and Sobre este museo.
- would touch: Nothing more. The whole thing is in Spanish now, which was the task.
- expects: The task is complete.
- screen truth at the end: {"at": "/r8/new/es/", "day": "on", "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "place": "front page", "keyOnPicture": "Entrar", "keys": "Buscar un objeto | Elegir una sala | Idioma | Sobre este museo"}

## Task 10: the one after
Asked: This is a new task with a new picture. It has nothing to do with the ones before. You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/iguana/048.png
Screen truth: {"at": "/r8/new/#walk-flip-disc", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}

**Action 1**: `key Tab 6` hit [Next object]
- before it, said happened: first look
- sees: The Flip-disc display, showing 20:59 in yellow dots. Title panel: Flip-disc display, 2 of 70. At the bottom: Way out, Look closer, Make it dark, and Next object, the one that is dark. Step up to it at the top.
- would touch: Next object at the bottom right, since the one after this is the next object in the museum. I count Tab stops from the start of the page: skip link, Step up, Way out, Look closer, Make it dark, then Next object.
- expects: Six Tabs move the outline to Next object.
- screen truth after: {"at": "/r8/new/#walk-flip-disc", "day": "on", "lang": "en", "title": "FLIP-DISC DISPLAY\npatent applied for in 1960 2 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/049.png

**Action 2**: `key Enter` hit [Next object]
- before it, said happened: yes: six Tabs put the outline on Next object, as I expected.
- sees: The Next object button has the orange outline at the bottom right. The Flip-disc display is still showing, now 20:59 in yellow dots.
- would touch: Press Enter on Next object, to go to the object after the flip-disc display.
- expects: The view moves to the next object, which will have its own title, number 3 of 70.
- screen truth after: {"at": "/r8/new/piece/water-curtain/", "day": "on", "lang": "en", "title": "WATER CURTAIN DISPLAY\npatent applied for in 1978 3 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
- picture after: /home/claude/visit/shots/iguana/050.png

**DONE** after 2 actions. 
- said happened: yes: Enter went to the next object, Water curtain display, 3 of 70. It is the one after the flip-disc display, which is what the task asked for.
- sees: The Water curtain display: a frame with a row of valves over a basin, on a stand. Title panel: Water curtain display, patent applied for in 1978, 3 of 70. Bottom: Way out, Look closer, Make it dark, and Next object with the outline.
- would touch: Nothing more. I have gone to the object after the one I had seen.
- expects: The task is complete.
- screen truth at the end: {"at": "/r8/new/piece/water-curtain/", "day": "on", "lang": "en", "title": "WATER CURTAIN DISPLAY\npatent applied for in 1978 3 of 70", "place": "standing in the hall before the object", "keyOnPicture": "Step up to it", "keys": "Way out | Look closer | Make it dark | Next object"}
