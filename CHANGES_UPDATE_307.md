# UPDATE 307 (update 306 + HIDDEN INSIDE: six kinds of round, 130+ categories, real levels)
Before: one kind of round (a category word planted in a row of random letters), Difficulty only changed the word length. Now **6 kinds of round**, mixed together by default, with Easy / Medium / Hard (Mixed by default) and a Round type setting.

1. **Word in a row** (the original) - `XNIRMLINEHJPPO` -> `line`. Hard rounds use longer words and more extra letters.
2. **Hidden INSIDE a real word** - which ANIMAL / FRUIT / SPACE word hides in `MARSHAL`? -> `mars`
3. **Hidden ACROSS two words** - `DECOR ALUMINUM` hides a sea animal -> `coral` (the space is ignored; no category word sits fully inside either word)
4. **Which one is hidden? A / B / C / D** - a row of letters and 3-4 options of the same category; type the word, the letter or the number
5. **Two words glued together** - `TURNIPKIWANO`: type the FIRST (or LAST) word -> `turnip`
6. **Hidden number** - `MBOGMRBZNINEO` -> `nine` or `9` (Easy up to ten, Medium up to twenty, Hard up to a million)

- **Categories:** about 134 categories and 10,300 words - the Word Shuffle categories plus the Word Clash ones (Malaysian food, Malaysian states and cities, Southeast Asia, fruits, vegetables, spices, football clubs, scientists, landmarks, planets and space ...). Easy rounds use friendly categories (animals, food, colours, body parts, transport ...).
- **Any valid hit counts:** if a round happens to hide two category words, either one is accepted.
- **Levels:** Mixed (default) picks 🟢 / 🟡 / 🔴 each round and shows the pill; quick rounds (A / B / C / D) get shorter timers, across-two-words rounds a few extra seconds.
- **No quick repeats:** the last ~350 puzzles are remembered.
- Settings: **Difficulty** (Mixed / Easy / Medium / Hard), **Round type** (Mixed or one kind only), **Extra letters** (row rounds, default 10). How to play, Rules and the home-page card text rewritten.
- Tested: 5,400 generated rounds (6 kinds x 3 levels x 300) - the solver wins every round, junk answers never win, every round unique, no empty rounds; dictionary checked for unsuitable words.
- Changed: `server/arcade/games/pack-extra.js`, `public/index.html` (card text), new file `server/arcade/games/hiddeninside-extra.js`. Everything else is exactly update 306.
