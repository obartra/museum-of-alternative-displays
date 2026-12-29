# Visitor quartz (35k)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: /home/claude/visit/shots/quartz/001.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**DONE** after 0 actions. 
- said happened: first look
- sees: A virtual museum called Museum of Alternative Displays: ways to show a picture, like flip boards and holograms. There is a picture of a long hall with exhibits on concrete plinths, numbered hall signs, and a Come in button. Four buttons at the bottom: Find an object, Choose a hall, Language, About this museum. No focus outline yet.
- would touch: I can walk in with Come in, search for an object, pick a hall, change language or read about it. I would Tab to Come in first. Nothing to press for this task.
- expects: The task is just to describe it, so finishing moves me to the next task.
- screen truth at the end: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

## Task 2: find by name
Asked: A friend told you this museum has nixie tubes. You want to see it. Get to it.
First picture: /home/claude/visit/shots/quartz/002.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The museum front page again with Come in and four buttons at the bottom.
- would touch: Find an object is the quickest way to nixie tubes. I press Tab to get the outline onto something.
- expects: An outline appears on the first control, probably Come in.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/quartz/003.png

**Action 2**: `key Tab` hit [Find an object]
- before it, said happened: yes, an orange outline is now on Come in.
- sees: Front page, orange ring around Come in.
- would touch: I want Find an object, which should be the next one. Tab again.
- expects: The orange outline moves to Find an object.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/quartz/004.png

**Action 3**: `key Enter` hit [FIND AN OBJECT]
- before it, said happened: yes, outline is on Find an object.
- sees: Orange ring on Find an object.
- would touch: Press Enter to search for nixie.
- expects: A search panel opens with a text box already ready for typing, or a list of objects.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/quartz/005.png

**Action 4**: `type nixie` hit [FIND AN OBJECT]
- before it, said happened: partly. A Find an object panel opened with a Type a name box and a list, but I see no orange outline and can't see a cursor, so I don't know where I am.
- sees: Search box at the top, cards of objects, Close at the bottom. Nothing outlined.
- would touch: I try typing nixie and see whether it lands in the box. If not I will Tab.
- expects: If the box is focused, nixie appears in it and the list narrows to nixie tubes. I am not sure it is.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/quartz/006.png

**Action 5**: `key Tab` hit [Type a name]
- before it, said happened: no, nothing appeared in the box and the list did not change. Typing went nowhere.
- sees: Same search panel, no outline.
- would touch: Tab once to bring the outline to the box.
- expects: The orange outline appears on the Type a name box.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/quartz/007.png

**Action 6**: `type nixie` hit [Type a name]
- before it, said happened: yes, the outline is on the search box now.
- sees: Search box outlined in orange.
- would touch: Type nixie.
- expects: nixie shows in the box and the list shrinks to nixie tubes.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/quartz/008.png

**Action 7**: `key Tab` hit [Nixie tube]
- before it, said happened: yes, only Nixie tube is left.
- sees: Box says nixie with a blue X to clear, one card: Nixie tube.
- would touch: Tab to the card. There is a small X in the box that might take the outline first.
- expects: The outline moves to the blue X, or else straight to the Nixie tube card.
- screen truth after: {"at": "#/find", "day": true, "lang": "en", "keys": ["Close"], "title": "Find an object"}
- picture after: /home/claude/visit/shots/quartz/009.png

**Action 8**: `key Enter` hit [NIXIE TUBE 1955]
- before it, said happened: yes, outline went straight to the Nixie tube card.
- sees: Nixie tube card outlined.
- would touch: Press Enter to go to it.
- expects: I am taken to the nixie tube exhibit in the hall, hall 2, seeing it up close.
- screen truth after: {"at": "#/hall/nixie-tube/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "upTo": "nixie-tube", "az": 20}
- picture after: /home/claude/visit/shots/quartz/010.png

**DONE** after 8 actions. 
- said happened: yes, I am at the Nixie tube. I see six glowing tubes and a title Nixie tube 1955.
- sees: The nixie tube exhibit up close.
- would touch: Nothing, I got there.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/nixie-tube/up", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Nixie tube1955", "hallPiece": "nixie-tube", "upTo": "nixie-tube", "az": 20}

## Task 3: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: /home/claude/visit/shots/quartz/011.png
Screen truth: {"at": "#/hall/drone-show", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Drone light show2012", "hallPiece": "drone-show", "az": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: The Drone light show exhibit, with Way out, Step up to it, Make it dark and Next object at the bottom. No outline showing.
- would touch: Next object is the one that comes after. I press Tab to start finding the outline.
- expects: An outline appears on the first control on the page, maybe the button over the picture.
- screen truth after: {"at": "#/hall/drone-show", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Drone light show2012", "hallPiece": "drone-show", "az": 0}
- picture after: /home/claude/visit/shots/quartz/012.png

**Action 2**: `key Tab 4` hit [Make it dark]
- before it, said happened: yes, outline is on Step up to it over the picture.
- sees: Outline on the Step up to it button; four buttons below.
- would touch: Next object is fourth in the bottom row, so Tab four times.
- expects: The outline lands on Next object, unless there is something else in between such as a link in the text.
- screen truth after: {"at": "#/hall/drone-show", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Drone light show2012", "hallPiece": "drone-show", "az": 0}
- picture after: /home/claude/visit/shots/quartz/013.png

**Action 3**: `key Tab` hit [Next object]
- before it, said happened: partly. The outline is one short, on Make it dark. The page scrolled down, because there was another button in the text, Who made it and sources, that took one Tab.
- sees: Long text about drones, outline on Make it dark.
- would touch: One more Tab to Next object.
- expects: Outline on Next object.
- screen truth after: {"at": "#/hall/drone-show", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Drone light show2012", "hallPiece": "drone-show", "az": 0}
- picture after: /home/claude/visit/shots/quartz/014.png

**Action 4**: `key Enter` hit [Next object]
- before it, said happened: yes, outline on Next object.
- sees: Next object outlined at bottom right.
- would touch: Press Enter.
- expects: The exhibit after the drone show opens, with its own title at the top and the page back at the top.
- screen truth after: {"at": "#/hall/drone-show", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Ferrofluid display1976", "hallPiece": "ferrofluid-display", "az": 0}
- picture after: /home/claude/visit/shots/quartz/015.png

**DONE** after 4 actions. 
- said happened: partly. I moved to the Ferrofluid display, but the page did not go back to the top, so the big title is out of view and I only know from the sign at the edge of the picture.
- sees: Ferrofluid display text, scrolled down, outline still on Next object.
- would touch: Nothing more, I am on the one after. I count it done.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/drone-show", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Ferrofluid display1976", "hallPiece": "ferrofluid-display", "az": 0}

## Task 4: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: /home/claude/visit/shots/quartz/016.png
Screen truth: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "az": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: Moving-letter news sign, 1928: a little building with a band of bulbs. Step up to it buttons, no outline yet.
- would touch: Step up to it should let me get close. Tab first to get the outline; the one over the picture comes first.
- expects: Outline on the Step up to it button over the picture.
- screen truth after: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "az": 0}
- picture after: /home/claude/visit/shots/quartz/017.png

**Action 2**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes, outline on Step up to it.
- sees: Outline on the Step up to it button on the picture.
- would touch: Press Enter to get close to the sign.
- expects: The view moves closer to the model and new controls appear for zooming or looking around.
- screen truth after: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "upTo": "news-zipper", "az": -24}
- picture after: /home/claude/visit/shots/quartz/018.png

**Action 3**: `key Tab 3` hit [Look closer]
- before it, said happened: yes, I came closer and the button changed to Touch it to turn it, with Look closer at the bottom.
- sees: Model seen a bit closer, outline on Touch it to turn it.
- would touch: Look closer. Last time the Who made it button down in the text came before the bottom row, so I Tab three times.
- expects: Outline lands on Look closer, passing Who made it and Step back.
- screen truth after: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "upTo": "news-zipper", "az": -24}
- picture after: /home/claude/visit/shots/quartz/019.png

**Action 4**: `key Enter` hit [Step back]
- before it, said happened: yes, outline on Look closer, but the page scrolled so the model is out of sight.
- sees: Only text now, with Look closer outlined.
- would touch: Press Enter on Look closer.
- expects: I hope the page jumps back to the picture and it zooms in, or some choice of part appears. I cannot see the model from here.
- screen truth after: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "upTo": "news-zipper", "view": "brushes", "az": 157}
- picture after: /home/claude/visit/shots/quartz/020.png

**Action 5**: `key Shift+Tab 3` hit [Touch it for another look]
- before it, said happened: partly. Something changed: Look closer now says Step back, so it must have zoomed, but the page stayed down and I cannot see it. Now there are two buttons both called Step back, which is confusing.
- sees: Text and the bottom bar, no model.
- would touch: Shift+Tab three times back to the button on the picture, so the page scrolls up to the model.
- expects: Outline goes back to the button over the picture and the page scrolls up so I see a close view of the sign.
- screen truth after: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "upTo": "news-zipper", "view": "brushes", "az": 157}
- picture after: /home/claude/visit/shots/quartz/021.png

**DONE** after 5 actions. 
- said happened: yes. The page came back up and I am right up against the brushes and metal letters behind the sign, which is the inside of it. The button now says Touch it for another look.
- sees: A close view of the brush block over the conveyor with letter pieces.
- would touch: Nothing, this is the small part I wanted to see.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/news-zipper", "day": true, "lang": "en", "chip": "Touch it for another look", "keys": ["Step back", "Step back", "Make it dark", "Next object"], "title": "Moving-letter news sign1928", "hallPiece": "news-zipper", "upTo": "news-zipper", "view": "brushes", "az": 157}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: /home/claude/visit/shots/quartz/022.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `key Tab` hit [Come in]
- before it, said happened: first look
- sees: The front page with Come in over the hall.
- would touch: Come in, to walk the rooms. Tab first to outline it.
- expects: Orange outline on Come in.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/quartz/023.png

**Action 2**: `key Enter` hit [SPLIT-FLAP BOARD 1956]
- before it, said happened: yes, outline on Come in.
- sees: Come in outlined.
- would touch: Press Enter to walk in.
- expects: I go into hall 1 and get controls to walk forward or go to the next object.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/quartz/024.png

**Action 3**: `key Shift+Tab` hit [nothing]
- before it, said happened: yes, I am inside, at the Split-flap board. The outline is gone though.
- sees: Split-flap board with Way out, Step up to it, Make it dark, Next object.
- would touch: Next object to stroll on. Instead of tabbing through everything, Shift+Tab should jump backwards to the last button, which is Next object.
- expects: Outline on Next object.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/quartz/025.png

**Action 4**: `key Shift+Tab` hit [Next object]
- before it, said happened: no, I see no outline anywhere after Shift+Tab. I don't know where I am.
- sees: Same Split-flap board, nothing outlined.
- would touch: Press Shift+Tab once more; maybe the first one went to the browser's own bar.
- expects: Outline appears on Next object.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Split-flap board1956", "hallPiece": "split-flap", "az": 0}
- picture after: /home/claude/visit/shots/quartz/026.png

**Action 5**: `key Enter` hit [Next object]
- before it, said happened: yes, on the second go the outline appeared on Next object.
- sees: Next object outlined.
- would touch: Enter, to walk past this one to the next.
- expects: I move to the second object, Flip-disc display probably.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Flip-disc displaypatent applied for in 1960", "hallPiece": "flip-disc", "az": 0}
- picture after: /home/claude/visit/shots/quartz/027.png

**Action 6**: `key Enter` hit [Next object]
- before it, said happened: yes, now the Flip-disc display, and the outline stayed on Next object.
- sees: Flip-disc display, hall 1 Mechanics sign.
- would touch: Enter again to go past a second one.
- expects: The third object, maybe the water curtain.
- screen truth after: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}
- picture after: /home/claude/visit/shots/quartz/028.png

**DONE** after 6 actions. 
- said happened: yes. I came in and went past the split-flap board and the flip-disc display, and now I am at the water curtain.
- sees: Water curtain display.
- would touch: Nothing, I have strolled past two things.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/split-flap", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Water curtain displaypatent applied for in 1978", "hallPiece": "water-curtain", "az": 0}

## Task 6: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: /home/claude/visit/shots/quartz/029.png
Screen truth: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "az": 0}

**Action 1**: `key Tab` hit [Step up to it]
- before it, said happened: first look
- sees: Magic lantern, seen from one side, with a screen behind it. No outline.
- would touch: Step up to it first; then I expect a way to turn it. Tab to the button on the picture.
- expects: Outline on Step up to it over the picture.
- screen truth after: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "az": 0}
- picture after: /home/claude/visit/shots/quartz/030.png

**Action 2**: `key Enter` hit [Touch it to turn it]
- before it, said happened: yes, outline on Step up to it.
- sees: Outline on the button over the lantern.
- would touch: Press Enter to step up.
- expects: Closer view, and the button changes to something about turning it.
- screen truth after: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "upTo": "magic-lantern", "az": 16}
- picture after: /home/claude/visit/shots/quartz/031.png

**Action 3**: `key ArrowRight` hit [Touch it to turn it]
- before it, said happened: yes, closer, and the button says Touch it to turn it.
- sees: Lantern from a bit closer, outline on the turn button. I cannot touch, but maybe arrow keys turn it.
- would touch: Try the right arrow with the outline on that button.
- expects: The view swings round the lantern a step.
- screen truth after: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "upTo": "magic-lantern", "az": 28}
- picture after: /home/claude/visit/shots/quartz/032.png

**Action 4**: `key ArrowRight 10` hit [Touch it to turn it]
- before it, said happened: yes, the right arrow turned the view a little. Nothing on screen told me arrows would work.
- sees: The lantern turned a bit, camera obscura on the left.
- would touch: Keep pressing right arrow, several times, to get round to the back.
- expects: The view goes round until I see the lantern from the screen side, roughly opposite to where I started.
- screen truth after: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "upTo": "magic-lantern", "az": 148}
- picture after: /home/claude/visit/shots/quartz/033.png

**DONE** after 4 actions. 
- said happened: yes. I went right round: now the screen is in front and the lantern is behind it, the opposite side from where I started.
- sees: The back of the screen with the lantern beyond, hall 3 sign behind.
- would touch: Nothing, I have seen it from behind.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/magic-lantern", "day": true, "lang": "en", "chip": "Touch it to turn it", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "title": "Magic lanternby 1659", "hallPiece": "magic-lantern", "upTo": "magic-lantern", "az": 148}

## Task 7: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: /home/claude/visit/shots/quartz/034.png
Screen truth: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "az": 0}

**Action 1**: `key Shift+Tab 3` hit [Step up to it]
- before it, said happened: first look
- sees: Neon sign in daylight, with a Make it dark button at the bottom. No outline.
- would touch: Make it dark. Last time going backwards, the second Shift+Tab reached Next object, so three should reach Make it dark without the page scrolling.
- expects: Outline on Make it dark.
- screen truth after: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "az": 0}
- picture after: /home/claude/visit/shots/quartz/035.png

**Action 2**: `key Tab` hit [Make it dark]
- before it, said happened: partly. The outline went one button too far, onto Step up to it. This time the first Shift+Tab already counted.
- sees: Outline on the bottom Step up to it.
- would touch: Tab once forward to Make it dark.
- expects: Outline on Make it dark.
- screen truth after: {"at": "#/hall/neon-sign", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "az": 0}
- picture after: /home/claude/visit/shots/quartz/036.png

**Action 3**: `key Enter` hit [Make it light]
- before it, said happened: yes, outline on Make it dark.
- sees: Make it dark outlined.
- would touch: Press Enter.
- expects: The room goes dark as at night and the neon glows brighter.
- screen truth after: {"at": "#/hall/neon-sign", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it light", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "az": 0}
- picture after: /home/claude/visit/shots/quartz/037.png

**DONE** after 3 actions. 
- said happened: yes, everything went dark and the neon glows. The button now says Make it light.
- sees: Neon sign in the dark.
- would touch: Nothing, I have seen it at night.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/neon-sign", "day": false, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it light", "Next object"], "title": "Neon signtubes shown in 1910, a first sign sold in 1912", "hallPiece": "neon-sign", "az": 0}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: /home/claude/visit/shots/quartz/038.png
Screen truth: {"at": "#/hall/kinetic-mirror", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Kinetic mirror1999", "hallPiece": "kinetic-mirror", "az": 0}

**Action 1**: `key Shift+Tab 4` hit [Way out]
- before it, said happened: first look
- sees: Kinetic mirror exhibit, with Way out at the bottom left. No outline.
- would touch: Way out should lead to the front page. It is the fourth button counting from the end, so Shift+Tab four times.
- expects: Outline on Way out.
- screen truth after: {"at": "#/hall/kinetic-mirror", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Kinetic mirror1999", "hallPiece": "kinetic-mirror", "az": 0}
- picture after: /home/claude/visit/shots/quartz/039.png

**Action 2**: `key Enter` hit [MUSEUM OF ALTERNATIVE DISPLAYS]
- before it, said happened: yes, outline on Way out.
- sees: Way out outlined.
- would touch: Press Enter to leave.
- expects: I am back at the front page with Museum of Alternative Displays and Come in.
- screen truth after: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "kinetic-mirror", "az": 0}
- picture after: /home/claude/visit/shots/quartz/040.png

**DONE** after 2 actions. 
- said happened: yes, I am back on the very first page, title and Come in there.
- sees: The front page.
- would touch: Nothing.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays", "hallPiece": "kinetic-mirror", "az": 0}

## Task 9: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: /home/claude/visit/shots/quartz/041.png
Screen truth: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}

**Action 1**: `key Shift+Tab 2` hit [Language]
- before it, said happened: first look
- sees: Front page in English with a Language button, no outline.
- would touch: Language. It is second from the end, so Shift+Tab twice.
- expects: Outline on Language.
- screen truth after: {"day": true, "lang": "en", "chip": "Come in", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "title": "Museum of Alternative Displays"}
- picture after: /home/claude/visit/shots/quartz/042.png

**Action 2**: `key Enter` hit [LANGUAGE]
- before it, said happened: yes, outline on Language.
- sees: Language outlined.
- would touch: Enter to see the languages.
- expects: A list of languages including Español appears.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/quartz/043.png

**Action 3**: `key Tab 4` hit [Español]
- before it, said happened: yes, a language list opened with Español. But again no outline at first; the dark English box is just the current language, not where I am.
- sees: Grid of languages and Close at the bottom.
- would touch: Tab to Español, the fourth box reading left to right.
- expects: Four Tabs put the outline on Español.
- screen truth after: {"at": "#/lang", "day": true, "lang": "en", "keys": ["Close"], "title": "Language"}
- picture after: /home/claude/visit/shots/quartz/044.png

**Action 4**: `key Enter` hit [MUSEO DE PANTALLAS ALTERNATIVAS]
- before it, said happened: yes, outline is on Español.
- sees: Español outlined, English still dark.
- would touch: Press Enter.
- expects: The page changes to Spanish.
- screen truth after: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}
- picture after: /home/claude/visit/shots/quartz/045.png

**DONE** after 4 actions. 
- said happened: yes, the page is in Spanish: Museo de pantallas alternativas, Entrar, Idioma. The sign painted in the hall picture still says GLASS AND GLOW in English.
- sees: Front page in Spanish.
- would touch: Nothing more; the buttons and text are Spanish.
- expects: Next task.
- screen truth at the end: {"at": "#/", "day": true, "lang": "es", "chip": "Entrar", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre este museo"], "title": "Museo de Pantallas Alternativas"}

(test fault, not the site: Page.wait_for_timeout: Page crashed)

**DONE** after 0 actions. 
- said happened: yes, the page is in Spanish: Museo de pantallas alternativas, Entrar, Idioma. The sign painted in the hall picture still says GLASS AND GLOW in English.
- sees: Front page in Spanish.
- would touch: Nothing more; the buttons and text are Spanish.
- expects: Next task.
- screen truth at the end: {"at": "#/hall/stereoscope", "day": true, "lang": "en", "chip": "Step up to it", "keys": ["Way out", "Step up to it", "Make it dark", "Next object"], "title": "Stereoscope and 3D glasses1838", "hallPiece": "stereoscope", "az": 0}
