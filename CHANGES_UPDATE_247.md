# UPDATE 247 (includes UPDATE 246 and earlier)

## FINISH THE SAYING
- **Only each viewer's FIRST answer counts.** Changing the answer or spamming other answers in the same round is ignored (no points, no line in the feed).
- **Scoring:** the first viewer with the right ending gets **5 points**; every other viewer with the right ending in the same round gets **1 point**. No speed or streak bonus on top.
- The round now runs until the timer ends, so everyone who knows the saying can still score (before, it ended after the first three winners). Hint letters still appear as the time runs down.
- The two point values are editable in Settings (Scoring & fairness: "Points for the FIRST correct answer" = 5, "Points for every other correct answer" = 1), same as TRIVIA RUSH.
- Texts updated: game card, how-to / rules, autopilot description.
- Code: `rushScoring: true` on FINISH_SAYING in `server/arcade/games/pack-words.js` (the engine already supported it since update 225).
