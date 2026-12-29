# Evidence for "one hall"

Everything here was made on a computer, with a browser that behaves like a phone. **No person over 65 and no real phone has been involved yet. The result is provisional until the [five-minute test](five-minute-test.md) has been done with three people.**

| Here | What |
|:--|:--|
| [five-minute-test.md](five-minute-test.md) | One page: how to try it with three people over 65 |
| [moved-and-removed.md](moved-and-removed.md) | Every control that moved or went, and what does its work |
| [pictures/](pictures) and the three `sheet-*.jpg` | The same eight screens before and after, at 320, 390 and 844 sideways |
| [limits/](limits) | The limits measured on the final build, in 15 languages, and the script |
| [transcripts/](transcripts) | Every action of every simulated visitor, rounds 3 to 8 |
| [scores/](scores) | What the scorers gave, task by task, with a reason |
| [attackers/](attackers) | The attackers' orders and actions, and what was done about each finding |
| [orders/](orders), [phone/](phone) | What visitors, attackers and scorers were told, and the program they used |
| [glasses-key/](glasses-key) | The 3D glasses key in one row and in two |

Rounds 1 and 2 (the three concepts against the old site) are on the branch `interface/concepts`.

## How it was tested

Each simulated visitor is a new agent with one of five characters: 75 and rarely online, 68 with weak eyes, 45 and in a hurry, 12 and curious, 35 and on a keyboard. It sees only pictures of the screen and can only touch, drag, scroll, type or press the phone's back button. It gets ten tasks. Another agent scores from the transcript alone. No visitor or attacker was used twice.

## Results

| Round | What | Tasks done | Wrong presses a task |
|:--|:--|--:|--:|
| 3 | the new site, 10 visitors | 91 of 100 | 0.12 |
| 4 | 5 visitors, stopped early on a known fault | 43 of 50 | 0.34 |
| 5 | 10 visitors | 98 of 100 | 0.18 |
| 6 | 10 visitors | 98 of 100 | 0.14 |
| 7 | 10 visitors, 2 tasks lost when the test browser crashed | 96 of 98 | 0.11 |
| 8 | 10 visitors, with main 2b9c88b merged in | **97 of 100** | **0.11** |
| 8 | main 2b9c88b as it is, 5 visitors | 42 of 50 | 0.22 |

The old site did better here than in round 2 (42 of 50 against 36 of 50), so part of a difference between rounds is chance. Five visitors is a small group.

Round 8 by task:

| Task | New, of 10 | Presses | Wrong | Main, of 5 |
|:--|--:|--:|--:|--:|
| Say what this is and what to do | 10 | 0.5 | 0 | 5 |
| Go on to the one after | **8** | 2.0 | 1.0 | 4 |
| See it up close | 10 | 1.0 | 0 | 3 |
| Walk through a hall | 10 | 2.4 | 0 | 1 |
| See it from behind | 9 | 1.4 | 0 | 4 |
| Go back to the start | 10 | 1.0 | 0 | 5 |
| See it in the dark | 10 | 1.0 | 0 | 5 |
| Find an object by name | 10 | 2.7 | 0 | 5 |
| Leave the walk | 10 | 1.0 | 0 | 5 |
| Change the language | 10 | 2.1 | 0.1 | 5 |

## Controls on one screen, before and after

Before is main 2b9c88b. In brackets: how many were under 48 by 48 px, and how many had no visible word. After, both are 0 on every screen.

| Screen | 390 before | after | 320 before | after | 844 sideways before | after |
|:--|--:|--:|--:|--:|--:|--:|
| Front page | 17 (16, 9) | 5 | 16 | 5 | 18 | 5 |
| A hall | 18 (14, 7) | 8 | 15 | 6 | 18 | 8 |
| In the hall | 31 (27, 17) | 5 | 21 | 5 | 15 | 5 |
| An object | 23 (23, 10) | 5 | 21 | 5 | 20 | 5 |
| Up close | 21 (21, 10) | 5 | 19 | 5 | 10 | 5 |
| At night | 23 (23, 10) | 5 | 21 | 5 | 20 | 5 |
| Find | 18 (14, 7) | 8 | 16 | 8 | 17 | 7 |
| About | 13 (13, 7) | 7 | 13 | 4 | 14 | 4 |

## Limits on the final build

Each kind of screen was measured at every half screen of scrolling: 390, 320, 844 sideways, computer, double letters, German at 320 with double letters, very long words written right to left. Ten of the screens were measured in the 14 translations too, at normal and double letters. Text of 16 px, contrast of 4.5 to 1, 48 px, a word on every control, nothing cut and nothing wider than the screen hold everywhere.

Over the number of controls:

- The teachers' page of an object: 6 to 9, where 5 is the most.
- On a computer screen, where more fits at once: the list of objects up to 14, languages 13, "Who made it, and more" 10. On a computer with double letters the credits under an object bring it to 6.

One exception to 16 px: letters inside the drawings of the teachers' desk activities are 12 to 15 px.

## Which goals are met

| Goal | Round 8 | |
|:--|:--|:--|
| 95% of tasks succeed | 97% | met |
| Every task at least 90% | "the one after" 8 of 10. Over rounds 5 to 8 it is 36 of 40 | **not met** |
| No task over 3 presses | highest 2.7 (3.2 in round 6, 3.1 in round 7) | met in round 8 |
| At most 1 wrong press a task | highest 1.0 | met, just |
| 9 of 10 say what the site is and what to do | 10 of 10 | met |
| All limits hold | on every phone screen but one, the teachers' page of an object, with 6 to 9 controls where 5 is the most | **not met** |
| Two attackers in a row find nothing that holds up | all six found something real | **not met** |

Testing stopped here because rounds 5, 6, 7 and 8 brought no further gain (98, 98, 98, 97%), which is the stop rule of the brief. No goal was lowered.

The two failures in "the one after" are not alike. One visitor reached the next object with the first press, did not take it for the next one and pressed on. The other lost track of which object was meant. Each task began on a page of its own, so part of this may be the test. The same fault cost visitors in rounds 3, 5 and 6 as well, so the screen is at least partly to blame: after "Next object" too little says "this is a new one".

## Where the test is weak

- Simulated visitors read every word on the screen. People do not.
- They were all the same small model, and so was their way of failing.
- In rounds 3 to 7 the task was given once. In round 8 it was repeated on each screen, which helped them remember it and may have pushed some to go on after they had finished.
- Some testing agents were shown parts of the owner's messages about this project by the tool that starts them. None held an answer to a task.
- The "before" group in round 8 is five visitors, the "after" group ten.
