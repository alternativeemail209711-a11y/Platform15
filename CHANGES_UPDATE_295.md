# Update 295 - WORD WORKOUT: difficulty button on the top toolbar + thousands more questions
## 1. 🎲 Difficulty button on the top toolbar
- New button on the top toolbar (same place and same look as in COUNTDOWN NUMBERS / SOLVE FOR X / COMMON LINK). The host no longer has to open Settings.
  - It shows the current choice: 🎲 Mixed (default), 🟢 Easy, 🟡 Medium or 🔴 Hard.
  - Tap it, tap a level - the menu closes and the choice is saved at once. It applies from the **next round**. Esc, tapping outside or resizing closes the menu.
  - Same setting as Settings > Difficulty: change it in either place and the other follows.
- **Mixed is the new default**: every round picks easy, medium or hard at random. In Mixed each round gets the time of its own level (easy x1.3, hard x0.8 of the "Seconds per round" setting), exactly like a fixed level does. A server that already saved "Medium" keeps it (the button shows it).
- Every question now shows a 🟢 / 🟡 / 🔴 pill so the audience sees the level.
## 2. Real difficulty levels in all six challenges
- **Spell Check / Typo Hunter:** easy = short everyday words (friend, because), medium = classic traps (necessary, definitely), hard = rare words (bureaucracy, lieutenant, onomatopoeia).
- **Right Word:** easy = 2-3 common look-alikes (see / sea, ate / eight), medium = affect / effect, principal / principle ..., hard = elicit / illicit, discreet / discrete, stake / steak ...
- **Opposites / Synonym Rush:** easy = everyday words (up / down, sad / unhappy), medium = ancient / modern, polite / courteous, hard = benevolent / malevolent, obscure words.
- **Missing Piece:** easy = small sets (days, rainbow, number words, months, odd numbers, tens); medium = planets, continents, the states of Malaysia, Roman numerals I-X, even numbers, multiples of 5; hard = star signs, Chinese zodiac animals, Greek letters, the radio alphabet, square numbers, powers of 2, multiples of 9. Bigger sets of numbers / letters at higher levels.
## 3. Many more questions
| Challenge | Before | Now (all levels) |
|---|---|---|
| Spell Check + Typo Hunter (shared spelling bank) | 76 words | **380 words** |
| Right Word | 45 sentences | **275 sentences** |
| Opposites | 56 words | **369 words** |
| Synonym Rush | 40 words | **268 words** |
| Missing Piece | 3 set types | **12 word sets + 7 number sets + number / letter / month sets + a new "number pattern" round** (counting on, counting down, doubling, tripling, squares, cubes, triangular numbers, Fibonacci-style, primes, alternating steps ...) |
- Questions are dealt from **shuffled decks** (one per challenge and level): nothing repeats until the whole deck has been used.
- In a test of 4,000 Mixed rounds about 2,800 were different questions; every correct answer was accepted, gibberish never won, and all A / B / C / D rules from update 294 (first answer only, 5 / 1 points) still work.
- Accepted answers are loose, as before: capital letters do not matter; Opposites / Synonyms accept any listed word; Malaysia states accept Penang / Pulau Pinang and Melaka / Malacca.
## Files changed (inside app.pack)
games/pack-extra.js (Word Workout definition: level setting, toolbar script, texts), public/index.html (card text). New: games/wordworkout-parts.js (the six challenges with levels + decks), games/wordworkout-bank.js and games/wordworkout-bank2.js (the new questions), public/games/wordworkout-toolbar.js (the 🎲 button). The original lists in arcade-data.js are untouched and still used (sorted into the three levels by word length / number of choices).
