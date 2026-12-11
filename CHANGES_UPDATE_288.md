# Update 288 - COUNTDOWN NUMBERS fixed and explained
**Problem:** at the end of a round the game "revealed" `target 171` - the same number that was on screen all round - so it looked as if the answer had been given away (test mode showed the same line), and the instructions did not explain what to type.

**Fixed**
- Round end (and test-mode peek) now shows a worked solution, e.g. `One way: (9 × 4) + 6 = 42`, instead of repeating the target.
- Clear instructions: target + tiles, you do NOT need to use every tile, each tile once at most, type the whole calculation (typing just "171" is rejected), exact = instant win, otherwise closest at time-up wins. A line with a real example (built from that round's tiles) is shown on the game screen.
- Better chat feedback: "8 was already used", "171 is not one of the numbers", "= 12 (off by 30)"; a single number is no longer accepted as a calculation.
- Difficulty now really differs: Easy 4 small tiles / targets 10-60, Medium 5 tiles (1 big) / 30-250, Hard 6 tiles (2 big) / 100-999 (before, "Hard" often had small targets; big tiles could be dropped; a fallback target could be unsolvable).
- Tested: 3,000 generated puzzles, every one solvable with its stated solution.
Only `server/arcade/games/pack-math.js` changed (inside app.pack).
