# UPDATE 248 (includes UPDATE 247 and earlier)

## SPEED TYPER
- **Only each viewer's FIRST answer counts.** Changing the answer or spamming other answers in the same round is ignored (no points, no line in the feed). Messages of 3 letters or fewer (e.g. "hi", "lol") are still ignored as chat and do not use up the viewer's one answer.
- **Scoring:** the first viewer with a perfect copy gets **5 points**; every other viewer with a perfect copy in the same round gets **1 point**. No speed or streak bonus on top.
- The round now runs until the timer ends (before, it ended after the first three winners), so everyone who types it correctly can still score.
- **Default time per round is now 30 seconds** (was 20). The host can still change it in Settings > Round timing. A host setup that was already saved keeps its saved value.
- **500 more English phrases** (819 in all, no repeats until all have been used): tongue twisters, proverbs, pangrams, typing and live-chat lines, fun facts, everyday sentences, tricky spellings, numbers and motivation lines. "What to type" in Settings still lets the host choose phrases, random words or both.
- The two point values are editable in Settings (Scoring & fairness: "Points for the FIRST correct answer" = 5, "Points for every other correct answer" = 1), same as TRIVIA RUSH.
- Texts updated: game card on HOME, how-to / rules, round pill, autopilot description.
- Code: `server/arcade/games/speedtyper.js` (`rushScoring: true`, `seconds: 30`), `server/arcade/arcade-data.js` (new phrase block), `server/arcade/public/games/speedtyper.js`, `server/autopilot/autopilot-config.js`, `public/index.html`.
