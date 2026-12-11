# UPDATE 253 (includes UPDATE 252 and earlier)

## RIDDLE NIGHT
- **Answer boxes in every round:** each riddle now shows one empty box for every letter of the answer, with a gap between words (e.g. a 4-word answer shows 4 groups of boxes). Before, riddles with long answers or more than 3 words (the trick questions) showed no boxes at all, and the host could switch the boxes off. The boxes are now always on, so the "Show how many letters the answer has" setting is gone. A small label under the boxes shows the letter count, and for multi-word answers the word count too (e.g. `17 letters · 4 words`).
- **New Difficulty level: Mixed / random, and it is the default.** Every round draws its own difficulty (easy, medium or hard, equal chance) and then picks a riddle for that level, so the audience gets a natural mix of fair, tricky and hard riddles. In Mixed mode the round timer follows the level that was drawn: with the default 20 seconds that is about 26 s (easy), 20 s (medium) or 16 s (hard), the same scaling a fixed level already used.
- Easy, Medium and Hard still work exactly as before for hosts who want one fixed level (Settings > Difficulty).
- Hint letters (automatic and the host's hint button) now work in every round, including long answers. The "how to play" list has a new line about the boxes.
- Note: if a host already saved Difficulty = Medium (or Easy / Hard) in Settings, that saved choice is kept. Pick "Mixed" once in Settings > Difficulty to switch.
- Code: `server/arcade/games/riddlenight.js` (settings and rounds), `server/arcade/public/games/riddlenight.js` (box label). No other game touched.
