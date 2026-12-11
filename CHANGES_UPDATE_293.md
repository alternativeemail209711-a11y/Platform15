# Update 293 - WORD WORKOUT: question text fitted to rows (no spill-over)
**Problem:** the question text used fixed font sizes per question type, so a long sentence or a list (missing number / letter / month) could wrap into many small rows, and a long word could be too big for its box.

**Now** the main question text of every Word Workout challenge (Spell Check, Missing Piece, Right Word, Opposites, Synonym Rush, Mirror Words) is fitted automatically to the width of the screen:
- **One row** for a single word or short text - as large as is comfortable (capped, so a short word is never huge).
- **Two rows** when the text is longer and one row would make it too small to read comfortably.
- **Three rows or more only when really needed** (e.g. the 11-month list or the 25-number list on a narrow phone). The size is always the largest that fits, never below a comfortable minimum for that number of rows.
- **No spill-over:** text can never leave its box; words are never cut (a last-resort break is used only if a word could not fit even at the smallest size). It re-fits by itself when the screen is resized or the font finishes loading.
- In the month list each "·" separator now stays attached to the month before it (no separator alone at the start of a row).
- Typo Hunter (the four-option round) has no big text and is unchanged.

**Tested** with the real page code in a headless browser: all 613 different questions the game produced (1,500 rounds) at screen widths 320 / 360 / 390 / 768 / 1100 px - zero spill-over, every one-word question on exactly one row, sizes between 19 px (very long list on the narrowest phone) and 64 px (short word).
Files changed (inside app.pack): games/_util.js, games/pack-extra.js, public/games/generic.js, public/arcade.css, arcade-page.js (cache version 293 so browsers load the new files). Other games using the shared screen are unaffected - the fitting only applies to Word Workout's question text.
