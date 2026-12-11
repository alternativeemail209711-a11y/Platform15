# Update 294 - WORD WORKOUT: "read this backwards" removed + first-answer-only scoring for A / B / C / D questions
## 1. "Read this backwards" (Mirror Words) is removed from Word Workout
- Word Workout now has six challenges: Spell Check, Typo Hunter, Missing Piece, Right Word, Opposites, Synonym Rush. "Mixed" (default) uses all six.
- The three Mirror Words settings (Category, Shortest / Longest mirror word) are gone from Settings. A "Round type" saved earlier as Mirror Words simply falls back to the normal mix.
- Old links to the separate Mirror Words page still lead to Word Workout, as before.

## 2. Multiple-choice (A / B / C / D) questions: first answer only, 5 points for the first, 1 point for the rest
This applies to the two multiple-choice challenges - **Typo Hunter** (A-D) and **Right Word** (A-C). Typed challenges keep their normal rules.
- **Only a viewer's FIRST answer counts.** Changing it, or spamming other letters, in the same round is ignored (no points, no chat line). A new round starts fresh.
- **First correct viewer = 5 points. Every other correct viewer in that round = 1 point each.** (Both numbers can be changed in Settings > Scoring & fairness: "A / B / C / D rounds: points for the FIRST correct answer" / "...for every other correct answer".)
- The round now runs until the timer ends, so everybody who is right can score (it no longer stops after 3 winners). No speed or streak bonus is added on top, so the points are exactly what is set.
- **Ordinary chat does not use up the one answer:** only a real choice counts as an answer - a letter (A, B, C, D, any case), a number (1-4) or the option word itself. "hi", "lol" etc. are ignored.
- A small "☝️ First answer only" tag shows above these questions.
- The game's how-to-play and description now explain this.
## 3. Fixed along the way
- Typo Hunter showed options labelled A-D but only accepted the word or a number 1-4 - typing the letter was marked wrong. Letters (A-D), numbers (1-4) and the word are now all accepted. Right Word now also accepts the number as well as the letter.

## Tested through the real game engine (fake viewers)
First correct = 5; a viewer who answered wrong first and then changed = 0; correct by number / by word / after chatting first = 1 each; spamming after a correct answer keeps just that 1 point; round stays open after 6 correct answers; a viewer can answer again in the next round; the same checks on Right Word; typed rounds still allow a retry after a wrong answer and still end after 3 winners; 400 mixed rounds contained no "read this backwards"; Trivia Rush (the other game with this scoring) behaves exactly as before.
Files changed (inside app.pack): games/pack-extra.js, games/pack-words.js, games/_util.js, arcade-engine.js (the 5 / 1 scoring can now apply to a single round instead of a whole game), arcade-page.js, public/index.html (description).
