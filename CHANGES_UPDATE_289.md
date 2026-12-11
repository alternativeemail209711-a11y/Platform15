# Update 289 - COUNTDOWN NUMBERS answer boxes
Under the TARGET the screen now shows empty boxes that give the audience a rough idea of what the answer looks like:
- ▢ dashed square = a number, ◯ round = an operation (+ − × ÷), ( ) = a pair of brackets, in the order of one possible solution, e.g. `( ▢ ◯ ▢ ) ◯ ▢ ◯ ▢`.
- A line under the boxes says how many numbers / operations / bracket pairs that solution has ("other answers may exist" - any correct calculation still wins).
- Brackets are only shown where they are really needed, so the boxes match the solution revealed at the end of the round (e.g. `(9 + 3) × 4 − 7 = 41`).
- New setting "Show the answer boxes" (Puzzle section, on by default) to switch the boxes off for a harder game.
- Easy rounds now always need 3 numbers (was sometimes just 2).
- Tested on 4,500 puzzles: boxes always match the solution's numbers / operations / brackets. Files changed: games/pack-math.js, public/games/generic.js, public/arcade.css (inside app.pack).
