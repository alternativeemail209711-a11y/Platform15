# UPDATE 272 (update 271 + COMMON LINK: Mixed difficulty, 25-second rounds)

## COMMON LINK
- **New Difficulty setting (Settings > Difficulty): Mixed (default), Easy, Medium, Hard.** In Mixed every round picks an easy, medium or hard puzzle at random, and a small "Level: ..." tag shows which one it is. The host can still choose a single level at any time.
- **The default round time is now 25 seconds** (was 30). Change it under Seconds per round. Mixed rounds always last exactly that many seconds; a fixed Easy / Hard level keeps the platform's usual time scaling (easy x1.3, hard x0.8).
- All 453 puzzles are graded (159 easy, 158 medium, 136 hard) by how many of the three words form a plain one-word compound with the link (football, sunlight ...) plus long or unusual words. Each level has its own shuffled deck, so no puzzle repeats until all puzzles of that level have been used. A puzzle added later without a grade counts as medium.
- Note: a Seconds-per-round value the host already saved for Common Link is kept; only new / reset setups get 25.
- Changed: `server/arcade/games/pack-words.js`. New: `server/arcade/games/commonlink-levels.js`. Everything else is exactly update 271.
