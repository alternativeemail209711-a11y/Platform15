# UPDATE 260 (includes UPDATE 259 and earlier)

## ESTIMATE IT
- **Answer boxes:** every round shows one empty box for every DIGIT of the answer (a year = 4 boxes, 206 = 3 boxes) with a small label ("4 digits"). When the round ends the boxes fill with the real answer.
- **Only each viewer's FIRST answer counts.** Changing the number or spamming other numbers in the same round is ignored (no points, no line in the feed). Normal chat that is not a number ("hi", "lol") does not use up the viewer's one answer.
- **Scoring:** the first viewer with the right number gets **5 points**; every other viewer with the right number in the same round gets **1 point**. The round runs until the timer ends so everyone can score. Both values are editable in Settings > Scoring & fairness (like TRIVIA RUSH / REVERSE TYPER).
- **What counts as right:** years and general-knowledge numbers need the exact number. Big numbers (country population in millions, area in thousand km², distance between two cities, heights, lengths) count when they are close enough. New setting *How close must big numbers be?*: Strict (5%) / Normal (10%, default) / Generous (20%, years within 2).
- **Typing:** `1912`, `1,912`, `about 1912` and `67 million` are all understood.
- **More questions (all English, whole-number answers):** 210 new "numbers & general knowledge" questions (body, animals, space, maths, sport, films, science, geography, Malaysia ...) and 128 more year-of-an-event questions (166 in all with the old ones), dealt from a shuffled deck so none repeats until all have been used. Populations / areas now use every country in the platform's country data (not just 79). New Topic choice: *Numbers & general knowledge*.
- Texts updated: HOME card, how-to / rules, ribbon, autopilot description.
- Code: `server/arcade/games/pack-geo.js` (ESTIMATE_IT), new `server/arcade/games/estimate-extra.js`, `server/arcade/public/games/generic.js` (box label "digits"), `public/index.html`, `public/shared/theme.js`, `server/autopilot/autopilot-config.js`.
