# UPDATE 313 (update 312 + STORY MATH: about 90 new kinds of story)

Before: 6 kinds of story (sharing, speed, shopping, recipe, ages, rectangle). Now **about 90 kinds** in 9 groups, each at three difficulty levels. Numbers are random, so there are thousands of different rounds (in a test, 10,800 rounds gave 9,200 different questions).

- **Money and shopping (13):** totals, change, discounts, saving up, unit price, sharing a bill, profit, wages, coins in sen, tickets, price drops, pocket money.
- **Time and calendar (9):** hours and minutes, weeks and days, bus journeys, library books, seconds, months, opening hours.
- **Speed, distance and time (8):** distance, time, speed, two cars meeting, fuel use, walking, "which car went further".
- **Fractions, percent, ratio and average (11):** fraction of a number, class percentages, price increases, tanks, ratios, averages, "find the whole".
- **Shapes (11):** area, perimeter, volume, triangle area, tiles, angles, painting a wall, fences.
- **Ages and sharing (8), Rates and teamwork (8), Lengths / weights / capacity (8)**
- **Logic and counting (13):** handshakes, number patterns, rope cuts, fence posts, chickens-and-goats puzzles, outfits, "think of a number".
- Every answer is a whole number (or .5 where the story says so) - viewers type just the number. Malaysian flavour: RM, sen, teh tarik, nasi lemak, Malay / Chinese / Indian names.
- No repeats: the last 400 questions are remembered.
- New setting **Kind of story** (Settings > Puzzle): Mixed (default) or one group only, including "The original six stories only". In Mixed, the 6 original stories come up in 1 round out of 8. Difficulty still works as before.
- New: `server/arcade/games/storymath-extra.js`. `server/arcade/games/pack-extra.js`: Story Math imports it, gets the Kind of story setting and a new description / rule line. The 6 original story generators are untouched.
- Tested through the real answer-game engine: every group x every level x 200 rounds all produce a question and the right number wins. Includes updates 311 and 312. No new dependencies, no new environment variables, no other game changed.
