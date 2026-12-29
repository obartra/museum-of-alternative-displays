# Every control today, and where it goes

Counted on 29 December 2026 at commit `f648288`, on a 390 by 844 phone. This is my own count, not the scoreboard's: `npm run score` does not exist yet.

| Screen | Controls | Under 48 px | No visible word | Limit |
|:--|--:|--:|--:|--:|
| Home | 17 | 16 | 9 | 9 |
| A hall | 18 | 14 | 7 | 9 |
| Index | 18 | 14 | 8 | 9 |
| A piece, still picture | 22 | 22 | 10 | 5 |
| A piece, live | 22 with the model | 21 | 10 | 5 |
| The walk, before it starts | 22 | 22 | 9 | 9 |
| The walk | 32 with the picture | 27 | 17 | 9 |
| The walk, close to a piece | 29 with the model | 28 | 9 | 5 |

"The same in all" means the same decision in concepts A, B and C.

## On every page

| Control | What it does | Who needs it | Decision |
|:--|:--|:--|:--|
| Museum name | Goes home | Anyone lost | Merge with the one way back at the foot of the screen |
| EN | Opens 15 languages | A reader of another language, once | Move. A: Menu. B: the door. C: the shelf |
| Daylight switch in the header | Day or night | Everyone at a piece | Merge with the second Daylight key. One key, Make it dark, beside the object |
| Hall plates 1 to 7 | Open a hall's page | Someone who knows the halls | Move. B: Choose a hall. A and C: the hall is named in the walk, and has no page of its own |
| Index | Opens the list | Someone who wants a named piece | Merge into Find an object |
| Footer: People, About, Teachers, Suggest a correction | Open those pages | Readers, teachers | Move behind Menu (A), About this museum (B), or a foot of the shelf (C) |
| Footer: Keyboard, Low power, Install | Settings | Few | Move to About this museum |

## Home

| Control | What it does | Who needs it | Decision |
|:--|:--|:--|:--|
| Exhibit of the week | Opens that piece | Returning visitors | A: can be the opening object. B and C: first on the door or the shelf |
| Its two arrows, This week | Step through the weeks | Almost nobody | Go. The list and Next object do this |
| Start in hall 1 | Opens hall 1's page | First-time visitors | Go. The first object is already there (A, C), or behind Come in (B) |
| Walk the museum | Opens the walk | The curious | Stays, one way in and not three |
| Board of halls | The hall plates again | Nobody twice | Go |
| Short visit | Three pieces in a row | Someone with three minutes | Move behind Menu or About. Not built in the concepts |
| Guided tours, and their words | Start a tour | People with time | Move behind Menu, the door or the shelf. Not built in the concepts |

## A piece

| Control | What it does | Who needs it | Decision |
|:--|:--|:--|:--|
| Start 3D | Starts the model | Nobody should have to | Go. It starts by itself |
| Dragging, pinching | Turn, zoom | Those who know it | Stay as an extra. The object says what a touch does, and Look closer brings it near |
| Whole piece, Front | Back to the usual view | Someone up close | Merge into Step back |
| The piece's own views (1 to 4) | Go to a place to look from | Everyone, one at a time | Merge into Look closer. A touch then goes to the next place |
| Daylight key on the picture | Day or night | Everyone | Becomes Make it dark, with a word |
| Picture only (eye) | Hides the controls | Few: there were many to hide | Go. Few controls are left to hide |
| Expand | Fills the screen | Few: the picture was small | Go. The picture takes the space the controls had |
| Red and cyan glasses (hall 7) | Draws for 3D glasses | Those who own glasses | Move to the words below the object |
| In your room | Shows it in the visitor's room | Some Android phones | Move to the words below the object |
| Hall number, See it in its hall | Two ways into the hall | Few | Go from the piece. The walk starts from the same object |
| Back, Next | Neighbouring pieces | Everyone | Next object stays. Back to the piece before is the phone's own back button |
| Share, Embed | Send or embed it | Some | Move to Who made it, and sources |
| People, archive pictures, sources, sounds | Read more | Readers | Move to Who made it, and sources |

## The walk

| Control | What it does | Who needs it | Decision |
|:--|:--|:--|:--|
| Start the walk | Starts the hall | Nobody should have to | Go. It starts by itself |
| Arrow keys on the picture | Next, previous piece | Everyone | Next object, with a word. Previous goes |
| Four walking keys | Walk and turn | Those who like to steer | Go from a phone. A touch on an object or the floor still walks there, and arrow keys still work |
| Plus and minus | Zoom | Few | Merge into Look closer |
| Look closer | Steps up to the piece | Everyone | A and C: opens the piece, the same screen as everywhere. B: Step up to it |
| Piece: open its page | Opens the page | Readers | Merge with the line above |
| Plan of the seven halls | Jumps to a hall | Few | Move. B: Choose a hall. A and C: not in the concept |
| Go to, Trail | Lists | Few | Merge into Find an object, and the tours |
| Faces on the wall plate | Open a person | Readers | Move to Who made it, and sources |
| Headset | Walk in a headset | Headset owners | Move to About this museum |

## What the 3D side would have to give (not touched)

- A turn by a set angle that eases by itself, so that a page need not nudge the camera frame by frame.
- Whether a piece has a back worth seeing. Some are only a block and a wall from behind.
- A small close-up picture of each piece, made with the posters. Concept C needs one, and I made them with `concepts/shots.html`.
