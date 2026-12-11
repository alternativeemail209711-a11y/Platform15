# Update 292 - COUNTDOWN NUMBERS: many more different puzzles
**Why:** rounds were already endless (Settings > "Rounds per session", 0 = endless), but every puzzle was built the same way - a left-to-right chain such as ((7×2)+10)−3 - so the rounds started to feel alike.

**New**
- A second puzzle style: **two sub-calculations joined together**, e.g. `(100 + 7 + 50) × (10 ÷ 2) = 785`, `6 × (2 + 75) + 7 + 5 = 474`, `75 × 6 ÷ (8 ÷ 4) = 225`. It is mixed in with the old style at every level (about 40% of Easy, 55% of Medium, 70% of Hard rounds), so brackets now appear in roughly a quarter of Easy, a third of Medium and half of Hard puzzles, in many more shapes.
- The answer boxes under the target follow the new shapes automatically (numbers / operations / brackets), and the worked solution at round end and the test-mode "solve" bot use them too.
- Brackets are only shown where they are really needed.

**Unchanged:** the three levels (Easy 4 small tiles, targets 10-60; Medium 5 tiles incl. 1 big, 30-250; Hard 6 tiles incl. 2 big, 100-999), Mixed bag dealing, the toolbar 🎲 button (update 291), scoring and chat feedback.

**Tested:** 12,000 generated puzzles (4,000 per level) - every stated solution equals its target, uses each tile at most once, stays inside the level's target range and tile count, and the answer-box shape matches the solution. Nearly all Medium/Hard puzzles are distinct (about 3,900 of 4,000).
Only `server/arcade/games/pack-math.js` changed (inside app.pack).
