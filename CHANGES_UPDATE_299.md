# UPDATE 299 (update 298 + OPERATOR PUZZLE: many more puzzles)

## OPERATOR PUZZLE
Before, there was one kind of puzzle (2 to 4 numbers, type the missing signs). Now:

- **Four puzzle styles** (the round picks one at random; Settings > Puzzle style can fix one):
  1. **Find the signs** - `7 ? 3 ? 2 = 23` (as before, but now up to **6 numbers** on Hard).
  2. **Find the signs - with brackets** - `(7 ? 3) ? 2 = 20`, `6 ? (4 ? 8) = 72`, `((6 ? 14) ? 11) ? 7 = 217` ... 8 bracket shapes; the brackets always matter (the answer would be different without them).
  3. **Find the missing NUMBER** - `7 + ? × 2 = 23`: the signs are shown and viewers type the number.
  4. **Make both sides equal** - `6 ? 4 = 12 ? 2`: type the left sign first, then the right sign (3 numbers on the left at Hard).
- **Cleaner equations:** every puzzle is built from a clean solution - whole numbers all the way, nothing negative in between, no `+ + +` chains - and the same equation does not come back soon.
- **Levels:** Easy = 2-3 numbers, small numbers; Medium = 3-4 numbers; Hard = 4-6 numbers (or 4 with brackets), numbers up to 15. Longer / harder rounds get a few extra seconds automatically.
- **Signs can be typed in many ways:** `+ ×`, `+×`, `+, x`, `+ -`, `*` and `x` for ×, `/` and `:` for ÷, the words `plus minus times divide`, and the emojis ➕ ➖ ✖️ ➗.
- **Any correct answer counts** - not only the combination the puzzle was made from (it is checked with real maths: × ÷ first, brackets first).
- About 18,000 test puzzles were generated; every one accepted its own solution.
- Changed: `server/arcade/games/pack-math.js`, new file `server/arcade/games/operatorpuzzle-extra.js`. Everything else is exactly update 298.
