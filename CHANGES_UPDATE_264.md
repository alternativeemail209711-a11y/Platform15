# UPDATE 264 (includes UPDATE 263 and earlier)

## ROBOT PATH and COUNT IT
- **New difficulty level: Mixed, and it is the default.** Every round draws its own level (easy, medium or hard, equal chance) and the round time follows it (about 0.75x / 1x / 1.3x of "Seconds per round"). A small pill on the screen shows the level that was drawn. Easy, Medium and Hard still work as fixed levels in Settings > Difficulty. Note: if a host already saved Medium (or Easy / Hard), that saved choice is kept - pick Mixed once in Settings.
- **Only each viewer's FIRST answer counts.** Changing the answer or spamming other answers in the same round is ignored (no points, no line in the feed). In ROBOT PATH, chat that does not look like an answer (a square like C3, a column letter or a number) is ignored and does not use up the viewer's one answer.
- **Scoring:** the first viewer with the right answer gets **1 point** and **the round ends immediately**, whatever time is left. No speed or streak bonus. The point value is editable in Settings > Scoring & fairness.
- Engine: new game flag `firstAnswerOnly` (first-answer-only + flat points + round ends at the first win), used by these two games; `server/arcade/arcade-engine.js`, `server/arcade/arcade-page.js`, `server/arcade/games/pack-math.js`. No other game touched.
