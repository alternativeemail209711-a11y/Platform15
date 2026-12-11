# UPDATE 243 (includes UPDATE 242 and earlier)

## HIDDEN INSIDE
- Works like **HIDDEN WORD of platform 12**: a word from the shown category is planted between random letters, and viewers have to spot it in the jumble and type it (before: a real word that contained a shorter category word, e.g. SCATTER -> CAT).
- **The whole letter row of every round is shown on ONE single line**, however long it is: the letters shrink automatically until the entire row fits the screen (no wrapping, no scrolling). It is re-fitted when the window size changes.
- New host setting **Extra letters around the word** (4 to 30, default 10, same idea as HIDDEN WORD in platform 12). Difficulty now sets the length of the hidden word: Easy 3-5, Medium 4-6, Hard 5-8 letters.
- Any word of the category that happens to appear in the row is accepted, not only the planted one. Hint letters (blanks with the letter count, letters revealed as the time runs down) work as in the other word games. Default round time is now 45 seconds (was 30); a saved host setup keeps its saved value.
- Code: `server/arcade/games/pack-extra.js` (HIDDEN_INSIDE), `server/arcade/public/games/generic.js` (single-row fit), end of `server/arcade/public/arcade.css`, game-card text in `public/index.html`.
