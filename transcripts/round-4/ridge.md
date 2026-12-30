# Visitor ridge (68)


## Task 1: what is it
Asked: Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done
First picture: ridge/001.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**DONE** after 0 actions. 
- said happened: first look
- sees: A museum called Museum of Alternative Displays. It shows many ways to show a picture, from flipping boards to holograms. There is a picture of a long gallery with display cases, and a button saying Come in. Four buttons at the bottom: Find an object, Choose a hall, Language, About this museum.
- would touch: The Come in button, to go into the museum. I can see it best and it is the first thing to do. Then I would read about it.
- expects: I think it takes me inside the museum hall, and I can look around the displays.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 2: the very first page
Asked: You have been looking around for a while. Go back to the very first page.
First picture: ridge/002.png
Screen truth: {"at": "/#walk-head-mounted", "day": true, "lang": "en", "title": "7 HEAD-MOUNTED DISPLAY Hall 7, Depth · 1968", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 50 805` hit [control: Way out]
- before it, said happened: first look
- sees: A display card reading Head-mounted display, Hall 7, 1968. There is a black goggle-like thing on a white stand, a small round lens, and the words the wearer has a small screen and a lens in front of each eye. At the bottom four buttons: Way out, Look closer, Make it dark, Next object. The words are a bit blurry and I can't read the last line.
- would touch: The Way out button at the bottom left, because the task says to go back to the very first page and that button sounds like it leaves this place.
- expects: I think it takes me out of this hall and back to the start of the museum, the first page with the Come in button.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ridge/003.png

**DONE** after 1 actions. 
- said happened: yes, the Way out button took me back to the first page, the Museum of Alternative Displays with the Come in button, which is what I was asked to find
- sees: The first page again: the museum name at the top, the picture of the long gallery, the Come in button, and four buttons at the bottom.
- would touch: Nothing more for this one. I would mark it finished because I am on the very first page.
- expects: I expect nothing else to happen, the task should be finished.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 3: from behind
Asked: You wonder what this thing looks like from behind. Find out.
First picture: ridge/004.png
Screen truth: {"at": "/#walk-mechanical-television", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 805` hit [control: Look closer]
- before it, said happened: first look
- sees: A card that says Mechanical television, Hall 1, 1926. There is a round grey disc with holes in a spiral, with a small square screen on a stand, and a plate with the words Mechanical television, Paul Nipkow, 1926. Under it a paragraph about a spinning disc with holes cutting the picture into lines. At the bottom four buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The Look closer button, because I can read it, and I hope it lets me turn the object to see the back.
- expects: I think the view gets bigger or closer, and maybe I can see more of the object from another side.
- screen truth after: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "2", "view": "disc", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "Thirty holes, each one hole's width nearer the centre than the last. One turn of the disc is one picture.", "scrolled": 0}
- picture after: ridge/005.png

**Action 2**: `tap 195 280` hit [the picture itself]
- before it, said happened: partly. The Look closer button brought up a close view of a round disc full of holes, with the words Thirty holes, each one hole's width nearer the centre than the last. I still cannot see the back of the television.
- sees: A close view of many round discs with holes in them, a brass disc in the middle, and a bubble that says Touch it for another look. Small text and I only read the bigger words.
- would touch: The picture itself, where it says Touch it for another look, because that may turn it round so I can see the back.
- expects: I think it turns the disc or the object so I can see a different side.
- screen truth after: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "2", "view": "sync", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "A toothed wheel turns between two coils fed by the signal. Their pull holds this disc in step with the sender's.", "scrolled": 0}
- picture after: ridge/006.png

**Action 3**: `tap 195 280` hit [the picture itself]
- before it, said happened: partly. Another tap made the picture move to a new close view, showing a toothed gold wheel, an orange piece, and red wires with two coils. I still cannot tell if this is the back, and the words are about a toothed wheel and coils.
- sees: A close-up of metal parts and red wires on a dark background. The bubble still says Touch it for another look. Some small writing I can't read.
- would touch: The picture again, to get another look, since the bubble says touch it. I am not sure I'm seeing the back yet.
- expects: I think the view changes to another side or part of the machine, maybe the back.
- screen truth after: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "2", "view": "eyepiece", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "Thirty lines of flickering neon, seen through the moving holes. Hours above, minutes below.", "scrolled": 0}
- picture after: ridge/007.png

**Action 4**: `drag 100 250 300 250` hit [the picture itself]
- before it, said happened: partly. The picture now shows a round screen with neon numbers 23 and 56 flickering through holes, and the words Thirty lines of flickering neon, hours above, minutes below. This is the glowing screen side, not clearly the back, so I still have not found the back.
- sees: A round window with a gold rim and a grey-green glass, and two columns of orange numbers 23 and 56. The bubble says Touch it for another look.
- would touch: I'll try to turn the whole object by swiping across the picture, because the bubble of tapping only zooms in on parts and I want to see the object from behind.
- expects: I think the object turns a little, and I might see its back side.
- screen truth after: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "2", "view": "eyepiece", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "Thirty lines of flickering neon, seen through the moving holes. Hours above, minutes below.", "scrolled": 0}
- picture after: ridge/008.png

**Action 5**: `tap 45 805` hit [control: Step back]
- before it, said happened: no. The swipe did nothing, the picture still shows the round glowing screen with 23 and 56, and the same words.
- sees: The same round screen with the numbers 23 and 56 and the bubble Touch it for another look. Nothing has turned. I am tired of tapping and I can't see the back of the machine anywhere.
- would touch: The Step back button at the bottom left, to get out of this close view and see the whole machine again, to look for a way round to its back.
- expects: I think it goes back to the earlier view, the whole machine on its stand, so I can look for a way round it.
- screen truth after: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: ridge/009.png

**Action 6**: `tap 200 230` hit [the picture itself]
- before it, said happened: yes, partly. Step back showed the whole machine on its stand again, and a new bubble says Touch it to turn it, so I can turn it round now.
- sees: The whole machine: a grey disc with holes, a small glowing screen on a stand, sitting on a wooden base on a grey plinth. The bubble says Touch it to turn it.
- would touch: The machine itself, where it says Touch it to turn it, because that is what I need to do to see its back.
- expects: I think the machine turns round on its base, so I see the side I have not seen yet, the back.
- screen truth after: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}
- picture after: ridge/010.png

**DONE** after 6 actions. 
- said happened: yes. Tapping the machine turned it round, and the words under the picture say You are looking at the back. That is what I was asked to find out.
- sees: The back of the machine: the grey disc behind, black wiring and a dark tower, red wires on a wooden base, and the words You are looking at the back.
- would touch: Nothing more. I have seen the back, so I would mark this finished.
- expects: Nothing else needs to happen for this task.
- screen truth at the end: {"at": "/piece/mechanical-television/", "day": true, "lang": "en", "title": "1 MECHANICAL TELEVISION Hall 1, Mechanics · 1926", "steps_near": "1", "side": "back", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "say": "You are looking at the back.", "scrolled": 0}

## Task 4: language
Asked: Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.
First picture: ridge/011.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 85 805` hit [control: Language]
- before it, said happened: first look
- sees: The first page of the Museum of Alternative Displays again, with the Come in button and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum. I can read the big words but not the small ones.
- would touch: The Language button, bottom left, because the task is about changing the language for my cousin.
- expects: I think a list of languages appears, and I should be able to pick Spanish from it.
- screen truth after: {"at": "/#language", "day": true, "lang": "en", "title": "LANGUAGE", "keys": ["Go back"], "scrolled": 0}
- picture after: ridge/012.png

**Action 2**: `tap 195 660` hit [control: Español]
- before it, said happened: yes. The Language button opened a list: Català, Deutsch, English (which is dark, so it is the one chosen now), Español, and more below. Español is the one I can read as Spanish.
- sees: A list of languages with big boxes. English is the highlighted one. Español is the fourth box, and a Go back button at the bottom.
- would touch: The Español box, because the task is to put the whole thing into Spanish for my cousin.
- expects: I think the whole page switches to Spanish words.
- screen truth after: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}
- picture after: ridge/013.png

**DONE** after 2 actions. 
- said happened: yes. The whole page is now in Spanish: the title says Museo de pantallas alternativas, the button says Entrar, and the buttons say Buscar un objeto, Elegir una sala, Idioma and Sobre el museo. That is what my cousin needs.
- sees: The museum page with Spanish words throughout, the same gallery picture, and the buttons in Spanish.
- would touch: Nothing more. The whole thing is in Spanish, so I would mark it finished.
- expects: Nothing else needs to happen for this task.
- screen truth at the end: {"at": "/es/", "day": true, "lang": "es", "title": "MUSEO DE PANTALLAS ALTERNATIVAS", "keys": ["Buscar un objeto", "Elegir una sala", "Idioma", "Sobre el museo"], "chip": "Entrar", "scrolled": 0}

## Task 5: walk a hall
Asked: You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.
First picture: ridge/014.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 195 675` hit [control: Come in]
- before it, said happened: first look
- sees: The first page of the museum, with the Come in button over the picture of a long gallery with display cases on both sides. Four buttons at the bottom.
- would touch: The Come in button in the middle of the bottom of the picture, to walk into the rooms like a real visit.
- expects: I think I walk into the gallery, and I can then move past the displays.
- screen truth after: {"at": "/#walk-split-flap", "day": true, "lang": "en", "title": "1 SPLIT-FLAP BOARD Hall 1, Mechanics · 1956", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ridge/015.png

**Action 2**: `tap 345 805` hit [control: Next object]
- before it, said happened: yes. Come in took me into the rooms, and the first display is a Split-flap board, Hall 1, Mechanics, 1956, with the number 235721 on it. That is one thing I have gone to.
- sees: A board of black flaps with white numbers 2 3 5 7 2 1, a plate reading Split-flap board, and text about a drum of hinged flaps. Four buttons at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: The Next object button at the bottom right, to move on to the next thing, as on a real visit, to get past a second display.
- expects: I think the next display in the rooms comes up on the screen.
- screen truth after: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ridge/016.png

**DONE** after 2 actions. 
- said happened: yes. Next object moved me on to a second display, the Flip-disc display, Hall 1, with yellow dots showing 23:57. So I have now gone past two things, the Split-flap board and this one.
- sees: A panel of yellow dots making the numbers 23:57, a plate reading Flip-disc display, and text about a pulse of magnetism flipping discs. The buttons are Way out, Look closer, Make it dark, Next object.
- would touch: Nothing more is needed for this task. I walked in and went past two things, so I would mark it finished.
- expects: Nothing else needs to happen for this task.
- screen truth at the end: {"at": "/#walk-flip-disc", "day": true, "lang": "en", "title": "1 FLIP-DISC DISPLAY Hall 1, Mechanics · patent applied for in 1960", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 6: find by name
Asked: A friend told you this museum has the numitron. You want to see it. Get to it.
First picture: ridge/017.png
Screen truth: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

**Action 1**: `tap 95 740` hit [control: Find an object]
- before it, said happened: first look
- sees: The first page of the museum, with the Come in button and four buttons at the bottom: Find an object, Choose a hall, Language, About this museum. My friend told me about a numitron, which I don't know, and the buttons say find an object, so that could help.
- would touch: The Find an object button, bottom left, to look for the numitron by name.
- expects: I think a search box opens where I can type or pick a name, and I hope the numitron comes up.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ridge/018.png

**Action 2**: `tap 195 175` hit [control: ]
- before it, said happened: yes. Find an object opened a page with a box that says Type a name, and a list of displays: Split-flap board, Flip-disc display, Water curtain display, and more below. The numitron is not in the first three I can see.
- sees: A search page: a box labelled Type a name, then pictures with names. I can read Split-flap board, Flip-disc display and Water curtain display. I can't see a numitron yet.
- would touch: The Type a name box, at the top, so I can tap in it and write numitron.
- expects: I think the box gets ready for me to type, with a keyboard coming up.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ridge/019.png

**Action 3**: `type numitron` hit [None]
- before it, said happened: yes. The Type a name box now has an orange border, so it is ready for writing. There is no keyboard picture, but the box is clearly active.
- sees: The same search page with the box at the top now outlined in orange, empty, and the list of displays below it. Split-flap board, Flip-disc display, Water curtain display.
- would touch: The Type a name box, which is now active, so I write numitron in it.
- expects: I think the letters I type go into the box and the list shortens to matching things.
- screen truth after: {"at": "/index/", "day": true, "lang": "en", "title": "FIND AN OBJECT", "keys": ["Go back"], "scrolled": 0}
- picture after: ridge/020.png

**Action 4**: `tap 195 320` hit [control: Numitron]
- before it, said happened: yes. The word numitron is in the box and the list now shows one result: Numitron, with a small picture of black number tiles. That is the one my friend told me about.
- sees: The search box with numitron typed in, and one result below it, a picture of small black number tiles and the word Numitron.
- would touch: The Numitron result, the one picture with the word Numitron beside it, to open it and see it.
- expects: I think the page opens the numitron display, with a picture and some words about it.
- screen truth after: {"at": "/piece/numitron/", "day": true, "lang": "en", "title": "2 NUMITRON Hall 2, Glass and glow · 1970", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}
- picture after: ridge/021.png

**DONE** after 4 actions. 
- said happened: yes. The Numitron opened and I can see it: Numitron, Hall 2, Glass and glow, 1970, with four glowing digits 2, 3, 5, 8 in glass bulbs. I have got to it, which is what I was asked to do.
- sees: Four glass bulbs with black and gold numbers 2 3 5 8, a plate that says Numitron 1970, and words about one glass bulb holding seven tiny lamp filaments.
- would touch: Nothing more. I have found the numitron and can see it, so I would mark this finished.
- expects: Nothing else needs to happen for this task.
- screen truth at the end: {"at": "/piece/numitron/", "day": true, "lang": "en", "title": "2 NUMITRON Hall 2, Glass and glow · 1970", "steps_near": "1", "side": "front", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it to turn it", "scrolled": 0}

## Task 7: up close
Asked: You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.
First picture: ridge/022.png
Screen truth: {"at": "/#walk-neon-sign", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 147 805` hit [control: Look closer]
- before it, said happened: first look
- sees: A neon sign showing 23:58 in red-orange glowing tubes, with a blue frame, a plate that says Neon sign, and words about a glass tube bent into letters that holds a little neon. Four buttons at the bottom: Way out, Look closer, Make it dark, Next object.
- would touch: The Look closer button, because it sounds like getting my nose right up to it, so I can see the tubes and what is inside.
- expects: I think the picture zooms in close to the glass tubes so I can see inside them.
- screen truth after: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "2", "view": "tube", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "Each tube bends back through the board to an electrode. The gas glows along the whole length between its two ends.", "scrolled": 0}
- picture after: ridge/023.png

**Action 2**: `tap 195 280` hit [the picture itself]
- before it, said happened: yes. Look closer zoomed in right up to the neon tubes. I can see red-orange glowing tubes bending and the text says each tube bends back through the board to an electrode, and the gas glows along its whole length.
- sees: A close picture of red-orange glowing tubes on a black background, with grey pipes behind, and the bubble that says Touch it for another look.
- would touch: The picture again, to get another look, because I want to see more of what is inside the tubes.
- expects: I think it turns or zooms to show more of the glass and gas inside.
- screen truth after: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "2", "view": "street", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "From here each tube reads as one even line of light. When the minute changes, the tubes switch one by one.", "scrolled": 0}
- picture after: ridge/024.png

**DONE** after 2 actions. 
- said happened: yes. The close look showed the glowing tubes, and this next look is back at the whole sign, reading 23:58 in red-orange lines. I saw one small part really close and what is in the tubes, which is what I was asked to do.
- sees: The neon sign again, red-orange digits 23 58 in a blue frame, with the words that each tube reads as one even line of light.
- would touch: Nothing more. I have looked at a small part very closely and seen inside the tubes, so I would mark it finished.
- expects: Nothing else needs to happen for this task.
- screen truth at the end: {"at": "/piece/neon-sign/", "day": true, "lang": "en", "title": "2 NEON SIGN Hall 2, Glass and glow · tubes shown in 1910, a first sign sold in 1912", "steps_near": "2", "view": "street", "keys": ["Step back", "Look closer", "Make it dark", "Next object"], "chip": "Touch it for another look", "say": "From here each tube reads as one even line of light. When the minute changes, the tubes switch one by one.", "scrolled": 0}

## Task 8: back to the start
Asked: You came in by the front page, the very first thing you saw in your first task. Get back there.
First picture: ridge/025.png
Screen truth: {"at": "/#walk-braille-display", "day": true, "lang": "en", "title": "1 REFRESHABLE BRAILLE DISPLAY Hall 1, Mechanics · French application 1974, United States patent 1977", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 50 805` hit [control: Way out]
- before it, said happened: first look
- sees: A display called Refreshable braille display, Hall 1, Mechanics. There is a grey box with a small green board on it, and text about rows of pins rising and falling to spell a line of braille. The words at the bottom are small and I can't read them all. Four buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The Way out button at the bottom left, which took me back to the front page last time, the first thing I saw.
- expects: I think it leaves this display and takes me back to the museum's front page with the Come in button.
- screen truth after: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}
- picture after: ridge/026.png

**DONE** after 1 actions. 
- said happened: yes. The Way out button took me back to the front page, the Museum of Alternative Displays with the Come in button, the same as the very first thing I saw.
- sees: The front page of the museum again, with the title, the picture of the gallery, the Come in button and the four buttons at the bottom.
- would touch: Nothing more. I am back at the front page, so I would mark this finished.
- expects: Nothing else needs to happen for this task.
- screen truth at the end: {"at": "/", "day": true, "lang": "en", "title": "MUSEUM OF ALTERNATIVE DISPLAYS", "keys": ["Find an object", "Choose a hall", "Language", "About this museum"], "chip": "Come in", "scrolled": 0}

## Task 9: in the dark
Asked: You wonder how this thing looks at night, when no daylight comes in. Find out.
First picture: ridge/027.png
Screen truth: {"at": "/#walk-nixie-tube", "day": true, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 245 805` hit [control: Make it dark]
- before it, said happened: first look
- sees: A Nixie tube display, Hall 2, Glass and glow, 1955. Six glowing orange numbers in glass tubes on a brown base, and text about ten numerals etched from thin sheet metal sitting in neon gas. Four buttons: Way out, Look closer, Make it dark, Next object.
- would touch: The Make it dark button, which I think makes the room dark like at night, so I can see how the tubes look without daylight.
- expects: I think the screen gets darker and the glowing numbers stand out more, like at night.
- screen truth after: {"at": "/#walk-nixie-tube", "day": false, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ridge/028.png

**DONE** after 1 actions. 
- said happened: yes. The room went dark like night, and the Nixie tube's glowing numbers 23:59:36 now stand out clearly against the dark. The button changed to Make it light.
- sees: A dark blue room, with the orange glowing numbers 23 59 36 in tubes, much brighter than before. The bottom button now says Make it light.
- would touch: Nothing more is needed for the night view. I have seen how it looks at night, so I would mark this finished.
- expects: Nothing else needs to happen for this task.
- screen truth at the end: {"at": "/#walk-nixie-tube", "day": false, "lang": "en", "title": "2 NIXIE TUBE Hall 2, Glass and glow · 1955", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it light", "Next object"], "chip": "Step up to it", "scrolled": 0}

## Task 10: the one after
Asked: You have seen enough of this one. Go to the one that comes after it.
First picture: ridge/029.png
Screen truth: {"at": "/#walk-magic-lantern", "day": true, "lang": "en", "title": "4 MAGIC LANTERN Hall 4, Light valves · by 1659", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}

**Action 1**: `tap 345 805` hit [control: Next object]
- before it, said happened: first look
- sees: A display called Magic lantern, Hall 4, Light valves, by 1659. A lamp, a picture painted on glass, and a lens making a large picture on the wall. Four buttons at the bottom: Way out, Look closer, Make it dark, Next object. The screen opened on this one, not the Nixie tube I was looking at before.
- would touch: The Next object button at the bottom right, because the one that comes after the one I have seen enough of is reached by Next object.
- expects: I think the next display in the museum comes up on the screen.
- screen truth after: {"at": "/#walk-liquid-crystal", "day": true, "lang": "en", "title": "4 LIQUID CRYSTAL DISPLAY Hall 4, Light valves · 1970", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
- picture after: ridge/030.png

**DONE** after 1 actions. 
- said happened: yes. Next object moved me on to the Liquid crystal display, Hall 4, 1970, which shows 23:59:57 on a blue screen. That is the one that comes after the Magic lantern, so I have gone to the next one.
- sees: A flat screen with blue background and yellow digits 23:59:57, a plate reading Liquid crystal display, and text about a thin layer of liquid crystal twisting light.
- would touch: Nothing more. I have gone on to the one after, so I would mark this finished.
- expects: Nothing else needs to happen for this task.
- screen truth at the end: {"at": "/#walk-liquid-crystal", "day": true, "lang": "en", "title": "4 LIQUID CRYSTAL DISPLAY Hall 4, Light valves · 1970", "steps_near": "0", "keys": ["Way out", "Look closer", "Make it dark", "Next object"], "chip": "Step up to it", "scrolled": 0}
