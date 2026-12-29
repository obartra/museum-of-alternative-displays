# Visitor ash (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/ash/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum website called Museum of Alternative Displays. A 3D view of a hall with exhibit tables and screens, a Come in button, and four menu buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: I'd press Come in to walk into the museum, since the page invites me to. I can also use the Find an object button to look for something specific.
- expects: A walk-through of the museum hall opens, and I can explore the exhibits.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

## Task 2: find by name
Asked: A friend told you this museum has a neon sign. You want to see it. Get to it.
First picture: /home/claude/visit/shots/ash/002.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: yes, the task is the same as before, so I'm starting from the first picture again
- sees: The same museum page. I don't see a neon sign in this view. There's a row of exhibit tables, a yellow dot-matrix display on the right, and a black flip display on the left. The bottom menu has Find an object, which might list the neon sign.
- would touch: I'd use the Find an object button, because it's the quickest way to locate a neon sign. I'd reach it with Tab from the top of the page.
- expects: Focus moves to the first control on the page and I can see an outline around it.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ash/003.png

**Action 2**: `key Tab` hit [Find an object]
- before it, said happened: partly. Focus went to the Come in button, with an orange outline around it. That's the first control, as I expected, though I had guessed the outline would go to the top of the page
- sees: The Come in button is highlighted with an orange outline. Below it, the four bottom buttons are still plain. The neon sign isn't visible yet.
- would touch: I want to find the neon sign, so I'll move focus to Find an object with Tab, the next control along, rather than entering the hall.
- expects: The orange outline moves from Come in to the Find an object button at the bottom left.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ash/004.png

**Action 3**: `key Enter` hit [Type a name]
- before it, said happened: yes, the orange outline is now on Find an object at the bottom left, which is what I expected
- sees: The Find an object button has the focus outline. The other three bottom buttons are unchanged, and the hall view is the same.
- would touch: I'll press Enter to open Find an object, because it's the place to look for the neon sign by name.
- expects: A search panel or box opens where I can type what I'm looking for.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/ash/005.png

**Action 4**: `type neon` hit [Type a name]
- before it, said happened: yes, Find an object opened with a search box at the top, and the box has the focus outline. I didn't expect a list of exhibits so quickly, but it's helpful
- sees: A Find an object panel with a Type a name box at the top, already outlined, and a grid of exhibits: Split-flap board, Flip-disc display, Water curtain display, Mechanical television, Kinetic mirror, Shape display. There's a Close button at the bottom. No neon sign is shown yet.
- would touch: The search box is focused, so I'll type neon into it to find the neon sign my friend mentioned.
- expects: The grid filters down to the neon sign, or to results that match the word neon.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/ash/006.png

**Action 5**: `key Tab` hit [Neon sign]
- before it, said happened: yes, the search worked. The grid now shows one result, Neon sign, with its picture
- sees: The search box says neon with a small x at the right. Below it is a single card called Neon sign, showing a red and blue lit sign on a grey plinth. The Close button is at the bottom.
- would touch: I want the Neon sign card, so I'll move focus to it with Tab and then press Enter.
- expects: Focus moves to the x clear button or to the Neon sign card, and I can see the outline on one of them.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/ash/007.png

**Action 6**: `key Enter` hit [NEON SIGN tubes shown in 1910, a first sign sold in 1912]
- before it, said happened: yes, focus went straight to the Neon sign card, which has the orange outline. The clear x isn't outlined, so the card was the next stop
- sees: The Neon sign card has the focus outline. Its picture shows a red and blue lit sign on a grey plinth. The search still says neon.
- would touch: I'll press Enter on the Neon sign card to open it, which is the thing I searched for.
- expects: The museum view moves to the neon sign, or the sign's details open.
- screen truth after: {"at": "#/hall/neon-sign/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "az": 10}
- picture after: /home/claude/visit/shots/ash/008.png

**DONE** after 6 actions. 
- said happened: yes, the neon sign opened. The page now shows a sign with red and blue lit tubes, titled Neon sign, with a description underneath
- sees: The Neon sign page with a red header and the sign shown in 3D, a Touch it to turn it prompt, and a short description of glass tubes glowing red-orange. Buttons at the bottom: Step back, Look closer, Make it dark, Next object.
- would touch: I've found the neon sign my friend meant, so I'm finished with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "#/hall/neon-sign/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "upTo": "neon-sign", "az": 10}

## Task 3: leave the walk
Asked: You are strolling through the building and have had enough of it. Get out of the building.
First picture: /home/claude/visit/shots/ash/009.png
Screen truth: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "hallPiece": "head-mounted", "az": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: yes, the Neon sign task is finished and I'm on a new screen, a Head-mounted display page
- sees: A purple-headed page about a 1968 headset on a white stand, with a Step up to it prompt and a description. At the bottom there are four buttons: Way out on the left, then Look closer, Make it dark, and Next object. I see Way out at the left, which seems to be how I leave the building.
- would touch: I want to leave, so I'll press Tab to move focus to Way out, then Enter.
- expects: Focus moves onto a button, and I can see an outline on Way out, or on the next button along.
- screen truth after: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "hallPiece": "head-mounted", "az": 0}
- picture after: /home/claude/visit/shots/ash/010.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: no, not what I expected. The focus went to the Step up to it button at the top of the picture, not to Way out. I had thought Way out would be next
- sees: The Step up to it button has the orange outline. The four buttons at the bottom are unchanged, and Way out is still at the bottom left without focus.
- would touch: I still want Way out, so I'll keep pressing Tab until the outline reaches it, and I'll skip past Step up to it.
- expects: The outline moves from Step up to it down to the bottom buttons, possibly landing on Way out.
- screen truth after: {"at": "#/hall/head-mounted", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Head-mounted display1968", "hallPiece": "head-mounted", "az": 0}
- picture after: /home/claude/visit/shots/ash/011.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, the outline is now on Way out at the bottom left. The Step up to it button no longer has it
- sees: The Way out button has the orange focus outline. The rest of the page is the headset exhibit, with the same description.
- would touch: Way out is what I want, so I'll press Enter to leave the building.
- expects: The museum exits to a view outside, or back to the main page.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "head-mounted", "az": 0}
- picture after: /home/claude/visit/shots/ash/012.png

**DONE** after 3 actions. 
- said happened: yes, I pressed Way out and the page went back to the museum front view, with the title at the top and the Come in button. That looks like leaving the exhibit, so I think I've got out
- sees: The museum's front view, the same as at the start: the title, the hall picture with Come in, and the four buttons at the bottom. The focus outline is on the page title at the top.
- would touch: I'm back where I began, out of the exhibit, so I'm finished with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "head-mounted", "az": 0}

## Task 4: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/ash/013.png
Screen truth: {"at": "#/hall/vector-display", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "hallPiece": "vector-display", "az": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: yes, I'm on a new exhibit, Vector Display from 1951. I see the same kind of page as before
- sees: A Vector Display page with an orange header, a 1951 green screen showing a clock and a bouncing ball, and a Step up to it prompt. The bottom buttons are Way out, Look closer, Make it dark and Next object. Make it dark sounds like the night view I need.
- would touch: I'll press Tab to move focus toward Make it dark, which is the button for how it looks at night.
- expects: Focus moves to Step up to it first, then on to the bottom buttons.
- screen truth after: {"at": "#/hall/vector-display", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "hallPiece": "vector-display", "az": 0}
- picture after: /home/claude/visit/shots/ash/014.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: partly. The focus went to the Step up to it button again, which I expected by now. I'm not sure yet whether Tab goes through the bottom buttons in order
- sees: The Step up to it button has the orange outline, and the green clock on the screen has moved. The bottom buttons have no outline. Make it dark is the fourth button along, at the bottom right of the left half.
- would touch: I'll keep pressing Tab to move focus down to the bottom row, and I'll stop when the outline reaches Make it dark.
- expects: The outline moves from Step up to it to Way out on the bottom row.
- screen truth after: {"at": "#/hall/vector-display", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "hallPiece": "vector-display", "az": 0}
- picture after: /home/claude/visit/shots/ash/015.png

**Action 3**: `key Tab` hit [Look closer]
- before it, said happened: yes, the outline moved to the bottom row and is on Way out, which is the first of the bottom buttons
- sees: Way out has the orange focus outline at the bottom left. Look closer, Make it dark and Next object sit in a row to its right. The clock on the screen has moved on.
- would touch: Make it dark is two buttons to the right of Way out, so I'll press Tab once more to move to Look closer, then once more to Make it dark.
- expects: The outline moves from Way out to Look closer.
- screen truth after: {"at": "#/hall/vector-display", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "hallPiece": "vector-display", "az": 0}
- picture after: /home/claude/visit/shots/ash/016.png

**Action 4**: `key Tab` hit [Make it dark]
- before it, said happened: yes, the outline is now on Look closer, the second bottom button, as I expected
- sees: The Look closer button has the orange outline. Make it dark is the next button to its right, with no outline. The clock is still running on the screen.
- would touch: I'm one step from Make it dark, so I'll press Tab once more to move the outline across to it.
- expects: The outline moves from Look closer to Make it dark.
- screen truth after: {"at": "#/hall/vector-display", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Vector display1951", "hallPiece": "vector-display", "az": 0}
- picture after: /home/claude/visit/shots/ash/017.png

**Action 5**: `key Enter` hit [Make it light]
- before it, said happened: yes, the outline is on Make it dark now, which is what I wanted
- sees: Make it dark has the orange outline in the bottom row. Its icon is a moon. The exhibit and clock are unchanged.
- would touch: This is the button for how it looks at night, so I'll press Enter on it.
- expects: The page goes dark, the way the room would look at night, and I can see how the display looks.
- screen truth after: {"at": "#/hall/vector-display", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "title": "Vector display1951", "hallPiece": "vector-display", "az": 0}
- picture after: /home/claude/visit/shots/ash/018.png

**DONE** after 5 actions. 
- said happened: yes, the page went dark, the same as a room at night. The button now reads Make it light, and the clock glows green
- sees: A dark-blue version of the Vector Display page. The green clock glows more clearly, and the button I pressed now says Make it light, with a sun icon. The text is still readable.
- would touch: I've seen how it looks at night, which is what the task asked. I'm finished with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "#/hall/vector-display", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "title": "Vector display1951", "hallPiece": "vector-display", "az": 0}

## Task 5: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/ash/019.png
Screen truth: {"at": "#/hall/eidophor", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "hallPiece": "eidophor", "az": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: yes, I'm on a new exhibit called Eidophor, from 1939, and it's the same kind of page as before
- sees: An Eidophor page with a yellow header, a glass-and-metal projector on a stand with a clock behind it, a Step up to it prompt, and a description. The bottom row has Way out, Look closer, Make it dark and Next object. Look closer is the button for seeing a part up close, which is what the task asks for.
- would touch: I'll press Tab to start moving focus through the page, expecting to go past Step up to it and then reach Look closer.
- expects: Focus moves to the Step up to it prompt at the top, as on the last exhibits.
- screen truth after: {"at": "#/hall/eidophor", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "hallPiece": "eidophor", "az": 0}
- picture after: /home/claude/visit/shots/ash/020.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: yes, as I expected, the focus went to Step up to it at the top, with the orange outline
- sees: The Step up to it prompt has the focus outline. The projector and clock are unchanged. The bottom buttons have no outline yet.
- would touch: Look closer is two buttons along from the start of the bottom row, so I'll press Tab to move the outline down toward the bottom buttons.
- expects: The outline moves from Step up to it to Way out on the bottom row.
- screen truth after: {"at": "#/hall/eidophor", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "hallPiece": "eidophor", "az": 0}
- picture after: /home/claude/visit/shots/ash/021.png

**Action 3**: `key Tab` hit [Look closer]
- before it, said happened: yes, the outline moved to the bottom row, on Way out, as in the last exhibit
- sees: Way out has the orange outline at the bottom left. Look closer is to its right, with no outline.
- would touch: Look closer is the next button along, so I'll press Tab once more to move the outline onto it.
- expects: The outline moves from Way out to Look closer.
- screen truth after: {"at": "#/hall/eidophor", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "hallPiece": "eidophor", "az": 0}
- picture after: /home/claude/visit/shots/ash/022.png

**Action 4**: `key Enter` hit [Look closer]
- before it, said happened: yes, the outline is on Look closer now
- sees: Look closer has the orange outline in the bottom row, with its magnifying glass icon. The projector is unchanged on the screen.
- would touch: This is the button to see the machine up close and see what's inside it, so I'll press Enter.
- expects: The view zooms in close to the projector, so I can see its parts.
- screen truth after: {"at": "#/hall/eidophor", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "hallPiece": "eidophor", "upTo": "eidophor", "view": "oil", "az": 23}
- picture after: /home/claude/visit/shots/ash/023.png

**DONE** after 4 actions. 
- said happened: yes, the view zoomed in close to the oil film on the turning mirror, so I can see inside the machine
- sees: A close-up of a glass dome with a green, shiny turning disc, a metal arm pointing at it, and the text: a film of oil on a turning mirror, with the electron beam dimpling it. Buttons: Step back, Look closer (outlined), Make it dark, Next object. A Touch it for another look prompt is over the picture.
- would touch: I've looked closely at a small part and seen what's in it, which is what the task asked for, so I'm finished with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "#/hall/eidophor", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Eidophor1939", "hallPiece": "eidophor", "upTo": "eidophor", "view": "oil", "az": 23}

## Task 6: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/ash/024.png
Screen truth: {"at": "#/hall/peppers-ghost", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "az": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: yes, the last task is done and I'm now on a Pepper's Ghost page from 1862
- sees: A teal-headed page about Pepper's Ghost, with a stage picture of a pale figure behind a red curtain, a Step up to it prompt, and a description. The bottom row has Way out, Look closer, Make it dark and Next object. The front page is where I started, and Way out led me back there last time.
- would touch: I want the front page, so I'll use Way out. I'll press Tab to move focus toward it.
- expects: Focus moves to Step up to it at the top first.
- screen truth after: {"at": "#/hall/peppers-ghost", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "az": 0}
- picture after: /home/claude/visit/shots/ash/025.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: yes, the focus went to Step up to it at the top, as it did on the other exhibits
- sees: The Step up to it button has the orange outline. The bottom buttons are unchanged, and Way out is at the bottom left with no outline.
- would touch: Way out is at the bottom left, so I'll press Tab again to move the outline down to it.
- expects: The outline moves from Step up to it to Way out.
- screen truth after: {"at": "#/hall/peppers-ghost", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Pepper's ghost1862", "hallPiece": "peppers-ghost", "az": 0}
- picture after: /home/claude/visit/shots/ash/026.png

**Action 3**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, the outline is on Way out now, as I expected
- sees: Way out has the orange outline at the bottom left. The Pepper's Ghost page is otherwise the same, with the ghost figure now visible on the stage.
- would touch: Way out should take me back to the front page, so I'll press Enter.
- expects: The museum's front page comes back, with the title and Come in button.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "peppers-ghost", "az": 0}
- picture after: /home/claude/visit/shots/ash/027.png

**DONE** after 3 actions. 
- said happened: yes, Way out took me back to the front page, with the museum title and the hall picture, the same as when I first arrived
- sees: The museum front page again: the title with the outline around it, the hall picture with Come in, and the four buttons at the bottom.
- would touch: I'm back on the front page where I started, so I'm finished with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "peppers-ghost", "az": 0}

## Task 7: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/ash/028.png
Screen truth: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "az": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: yes, I'm on a new exhibit, the Moving-letter news sign from 1928, and it's the same page layout as before
- sees: A Moving-letter news sign page with an orange header, a cream-coloured sign on a stand showing a line of lit letters, a Step up to it prompt, and a description that says to go behind it. The bottom row has Way out, Look closer, Make it dark and Next object.
- would touch: The description says to go behind the sign, and the Step up to it prompt at the top probably turns the view. I'll press Tab to move focus to it.
- expects: Focus moves to the Step up to it prompt at the top.
- screen truth after: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "az": 0}
- picture after: /home/claude/visit/shots/ash/029.png

**Action 2**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes, the focus went to Step up to it at the top, with the outline on it
- sees: The Step up to it prompt has the orange outline. The sign shows the time, 15:24, on its band of lights. The description still says to go behind the sign.
- would touch: Step up to it is the control that should move me round the sign, so I'll press Enter on it.
- expects: The view moves round to the back of the sign.
- screen truth after: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "upTo": "news-zipper", "az": -24}
- picture after: /home/claude/visit/shots/ash/030.png

**Action 3**: `key Enter` hit [Touch it to turn it]
- before it, said happened: partly. The view turned, and the sign now shows from the side at an angle. It isn't quite the back yet, I can still see the lit letters on its front from this side
- sees: The sign sits on its stand at an angle, with its lit band showing the time, and a Touch it to turn it prompt is outlined over the picture. The Step back, Look closer, Make it dark and Next object buttons are at the bottom.
- would touch: I want to get right behind it, so I'll press Enter on the Touch it to turn it prompt, which is outlined, to turn it further.
- expects: The sign turns more and I see its back, with the plain panel and the stand behind it.
- screen truth after: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "upTo": "news-zipper", "az": 66}
- picture after: /home/claude/visit/shots/ash/031.png

**Action 4**: `key Enter` hit [Touch it to turn it]
- before it, said happened: partly. The view turned again and now I see the sign from the side, with the lit letters still showing on its front, and the room behind it. I still can't tell if this is its back
- sees: The sign is on a plinth in the middle right of the picture, with its lit band of letters facing toward the room. A long hall with other exhibits runs off to the left. The Touch it to turn it prompt is still outlined.
- would touch: The sign still shows its front, so I'll press Enter on Touch it to turn it once more and keep turning until I see its back.
- expects: The sign turns again, and I see its plain back panel.
- screen truth after: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "upTo": "news-zipper", "az": 156}
- picture after: /home/claude/visit/shots/ash/032.png

**DONE** after 4 actions. 
- said happened: yes, now I can see the back of the sign. It's a plain cream panel with a vent grille, and the lit letters are out of sight, so I think I've seen what it looks like from behind
- sees: The sign from behind: a plain cream back with a round vent grille on the right side of the panel, on a grey plinth, in the hall with other exhibits. The Touch it to turn it prompt and the four bottom buttons are still there.
- would touch: I've seen the back of the sign, which is what the task asked, so I'm finished with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "upTo": "news-zipper", "az": 156}

## Task 8: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/ash/033.png
Screen truth: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "az": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: yes, I'm on a new exhibit, Nixie Tube from 1955. The page has the same layout as before
- sees: A Nixie Tube page with an orange header, six glowing numeral tubes on a wooden base, a Step up to it prompt, and a description. The bottom row has Way out, Look closer, Make it dark and Next object. Next object is the one at the bottom right, which is the object that comes after this one.
- would touch: The task asks me to go to the next object, so I'll press Tab to move the focus along the page until it reaches Next object.
- expects: Focus moves to Step up to it at the top first.
- screen truth after: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "az": 0}
- picture after: /home/claude/visit/shots/ash/034.png

**Action 2**: `key Tab` hit [Way out]
- before it, said happened: yes, the focus is on Step up to it at the top, as it has been on each exhibit
- sees: The Step up to it prompt has the orange outline. The Nixie tubes show the digits 6 2 6 2 1 2, and the bottom buttons have no outline.
- would touch: Next object is at the bottom right, so I'll keep pressing Tab to move the outline down to the bottom row.
- expects: The outline moves from Step up to it to Way out on the bottom row.
- screen truth after: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "az": 0}
- picture after: /home/claude/visit/shots/ash/035.png

**Action 3**: `key Tab` hit [Look closer]
- before it, said happened: yes, the outline moved to Way out in the bottom row, as I expected
- sees: Way out has the orange outline at the bottom left. Look closer, Make it dark and Next object are to its right, with no outline.
- would touch: Next object is three buttons along, so I'll keep pressing Tab to move the outline across the row.
- expects: The outline moves from Way out to Look closer.
- screen truth after: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "az": 0}
- picture after: /home/claude/visit/shots/ash/036.png

**Action 4**: `key Tab` hit [Make it dark]
- before it, said happened: yes, the outline is on Look closer, the second bottom button, as I expected
- sees: Look closer has the orange outline. Make it dark and Next object are still plain to its right. The tubes are lit on the screen.
- would touch: Next object is still two buttons away, so I'll press Tab again to move the outline on.
- expects: The outline moves from Look closer to Make it dark.
- screen truth after: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "az": 0}
- picture after: /home/claude/visit/shots/ash/037.png

**Action 5**: `key Tab` hit [Next object]
- before it, said happened: yes, the outline is on Make it dark now, and Next object is the next button along
- sees: Make it dark has the orange outline. Next object, with its arrow, is to its right and not outlined yet.
- would touch: Next object is one more button along, so I'll press Tab once more to move the outline onto it.
- expects: The outline moves from Make it dark to Next object.
- screen truth after: {"at": "#/hall/nixie-tube", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "az": 0}
- picture after: /home/claude/visit/shots/ash/038.png

**Action 6**: `key Enter` hit [Next object]
- before it, said happened: yes, the outline is on Next object at the bottom right
- sees: Next object has the orange outline, in the dark bottom-right button with its arrow. The Nixie tubes still show digits and the page is otherwise the same.
- would touch: This is the one that comes after this exhibit, which is what the task asks for, so I'll press Enter.
- expects: The page changes to the next object in the museum.
- screen truth after: {"at": "#/hall/vacuum-fluorescent", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Vacuum fluorescent display1957 to 1959", "hallPiece": "vacuum-fluorescent", "az": 0}
- picture after: /home/claude/visit/shots/ash/039.png

**DONE** after 6 actions. 
- said happened: yes, Next object took me to the Vacuum Fluorescent Display from 1957 to 1959, which is the exhibit that comes after the Nixie Tube
- sees: A Vacuum Fluorescent Display page, with a green glass box showing the time 12:38:56 in glowing blue-green digits. Next object still has the focus outline at the bottom right.
- would touch: I've moved on to the object after the one I was looking at, so I'm finished with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "#/hall/vacuum-fluorescent", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Vacuum fluorescent display1957 to 1959", "hallPiece": "vacuum-fluorescent", "az": 0}

## Task 9: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/ash/040.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: yes, I'm back on the front page, the same one I started on. I can see the hall picture and the Come in button
- sees: The front page of the museum: the title, the hall picture with exhibit tables and screens, the Come in button over the floor, and four bottom buttons. The hall runs away from me, toward a room marked 2 Glass and Glow.
- would touch: I want to walk into the rooms, so I'll press Tab to move focus to Come in, then press Enter on it.
- expects: The outline moves onto Come in.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ash/041.png

**Action 2**: `key Enter` hit [SPLIT-FLAP BOARD 1956]
- before it, said happened: yes, the outline is on Come in, as I expected
- sees: Come in has the orange outline over the floor of the hall picture. The bottom buttons are unchanged.
- would touch: Come in will walk me into the rooms, so I'll press Enter on it.
- expects: The view moves forward into the hall, past the exhibit tables.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/ash/042.png

**Action 3**: `key Tab` hit [Step up to it]
- before it, said happened: yes, I walked in and I'm now in front of a Split-flap board from 1956, showing the time 15:27:52 on flaps. That's the first thing I've gone past, since I walked in from the hall
- sees: A Split-flap board page, with a grey header, a board of flip flaps showing 15:27:52, a Step up to it prompt, and a description. The bottom buttons are Way out, Look closer, Make it dark and Next object.
- would touch: The task asks me to go past at least two things, so I'll move on to the next object. I'll press Tab to move focus toward Next object at the bottom right.
- expects: Focus moves to Step up to it at the top first.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/ash/043.png

**Action 4**: `key Tab` hit [Way out]
- before it, said happened: yes, the focus went to Step up to it at the top, as it has each time
- sees: The Step up to it prompt has the orange outline. The board now shows 15:28:06. The bottom buttons have no outline.
- would touch: Next object is at the bottom right, so I'll keep pressing Tab to move the outline down.
- expects: The outline moves from Step up to it to Way out at the bottom.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/ash/044.png

**Action 5**: `key Tab` hit [Look closer]
- before it, said happened: yes, the outline is on Way out at the bottom left, as before
- sees: Way out has the orange outline. Look closer, Make it dark and Next object are to its right, with no outline. The board now shows 15:28:15.
- would touch: Next object is further along the row, so I'll keep pressing Tab.
- expects: The outline moves from Way out to Look closer.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/ash/045.png

**Action 6**: `key Tab` hit [Make it dark]
- before it, said happened: yes, the outline is on Look closer, the second bottom button
- sees: Look closer has the orange outline. Make it dark and Next object are still plain to its right. The board shows 15:28:25.
- would touch: Next object is two buttons along, so I'll keep pressing Tab.
- expects: The outline moves from Look closer to Make it dark.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/ash/046.png

**Action 7**: `key Tab` hit [Next object]
- before it, said happened: yes, the outline is on Make it dark now
- sees: Make it dark has the orange outline. Next object is the button to its right, not outlined. The board shows 15:28:34.
- would touch: Next object is one more step along, so I'll press Tab once more.
- expects: The outline moves from Make it dark to Next object.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/ash/047.png

**Action 8**: `key Enter` hit [Next object]
- before it, said happened: yes, the outline is on Next object at the bottom right
- sees: Next object has the orange outline, with its arrow. The Split-flap board is still showing, with the time 15:28:43.
- would touch: Next object takes me to the next thing in the museum, which is one more thing gone past, so I'll press Enter.
- expects: The view moves to the next exhibit in the museum.
- screen truth after: {"at": "#/hall/flip-disc", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/ash/048.png

**DONE** after 8 actions. 
- said happened: yes, Next object took me past the Split-flap board to a Flip-disc display from 1960, showing 15:28 in yellow dots. I've now gone past two things in the rooms, the Split-flap board and this one
- sees: A Flip-disc display page with a grey header, a yellow dot board showing 15:28, a Step up to it prompt, and a description. The bottom buttons are Way out, Look closer, Make it dark and Next object, with Next object outlined.
- would touch: The task asked for at least two things, and I've gone past two, so I'm finished with this task.
- expects: The next task starts.
- screen truth at the end: {"at": "#/hall/flip-disc", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 0}

## Task 10: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/ash/049.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: yes, I'm back on the front page, with the hall picture and the four bottom buttons, the same as the first time
- sees: The front page of the museum: its title and short description, the hall picture with Come in, and four bottom buttons: Find an object, Choose a hall, Language and About this museum. Language is the one that changes the words on the page.
- would touch: The task is to change the whole thing into Spanish, so I'll press Tab to move focus to Language, through the buttons along the bottom.
- expects: Focus moves to Come in first, as it did before.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ash/050.png

**Action 2**: `key Tab` hit [Find an object]
- before it, said happened: yes, the focus went to Come in, as it did at the start of the last task
- sees: Come in has the orange outline over the hall picture. The four bottom buttons have no outline.
- would touch: Language is along the bottom row, so I'll keep pressing Tab. It's the third button along from Find an object, so I'll need a few presses.
- expects: The outline moves from Come in down to Find an object at the bottom.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ash/051.png

**Action 3**: `key Tab` hit [Choose a hall]
- before it, said happened: yes, the outline is on Find an object at the bottom left, as I expected
- sees: Find an object has the orange outline at the bottom left. Choose a hall, Language and About this museum sit to its right, with no outline.
- would touch: Language is two buttons along, so I'll press Tab once more to move the outline on.
- expects: The outline moves from Find an object to Choose a hall.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ash/052.png

**Action 4**: `key Tab` hit [Language]
- before it, said happened: yes, the outline is on Choose a hall, the second button, as I expected
- sees: Choose a hall has the orange outline. Language is to its right, with its globe icon, and has no outline yet.
- would touch: Language is the next button along, so I'll press Tab once more.
- expects: The outline moves from Choose a hall to Language.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/ash/053.png

**Action 5**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes, the outline is on Language now, with its globe icon
- sees: Language has the orange outline in the bottom row. The other buttons are plain, and the page is still in English.
- would touch: This is the Language button, which should let me change the whole page into Spanish, so I'll press Enter.
- expects: A list of languages opens, and I can choose Spanish from it.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/ash/054.png

**Action 6**: `key Tab` hit [Català]
- before it, said happened: yes, the Language list opened, with options for Català, Deutsch, English, Español and more. English is highlighted as the current one. The outline seems to be around the Language heading, not on a language yet
- sees: A Language panel with a list of languages in two columns: Català, Deutsch, English (highlighted in black, the current one), Español, Esperanto, Français, Italiano, Nederlands, and a Close button at the bottom. The outline is around the heading.
- would touch: Español is the Spanish option, so I'll press Tab to move the outline down the list toward it.
- expects: The outline moves onto Català, the first language in the list.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/ash/055.png

**Action 7**: `key Tab` hit [Deutsch]
- before it, said happened: yes, the outline moved onto Català, the first language in the list
- sees: Català has the orange outline in the top left of the list. Deutsch is beside it, then English and Español on the row below.
- would touch: Español is in the second row on the right, so I'll keep pressing Tab, stepping past Deutsch and English.
- expects: The outline moves from Català to Deutsch.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/ash/056.png

**Action 8**: `key Tab` hit [English]
- before it, said happened: yes, the outline moved to Deutsch, the next in the top row, as I expected
- sees: Deutsch has the orange outline, top right. English is the black button on the left of the second row, and Español is beside it on the right.
- would touch: Español is on the second row, to the right of English, so I'll press Tab again to move the outline on past Deutsch.
- expects: The outline moves from Deutsch to English.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/ash/057.png

**Action 9**: `key Tab` hit [Español]
- before it, said happened: yes, the outline is on English now, the black button on the left of the second row
- sees: English has the orange outline. Español is directly to its right, with no outline.
- would touch: Español is the one to pick, so I'll press Tab once more to move the outline onto it.
- expects: The outline moves from English to Español.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/ash/058.png

**Action 10**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes, the outline is on Español now, on the right of the second row
- sees: Español has the orange outline. English is still the highlighted current language.
- would touch: Español is the Spanish option, which is what my cousin needs, so I'll press Enter.
- expects: The whole page changes into Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/ash/059.png

**DONE** after 10 actions. 
- said happened: yes, the whole page is now in Spanish: the title reads Museo de pantallas alternativas, the description, Entrar, and the bottom buttons are all in Spanish
- sees: The museum front page, now entirely in Spanish: the title Museo de pantallas alternativas, the hall picture with Entrar, and the buttons Buscar un objeto, Elegir una sala, Idioma and Sobre este museo.
- would touch: The whole site is now in Spanish, so my cousin can use it. I'm finished with this task.
- expects: The test is over, or the next task starts.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}
