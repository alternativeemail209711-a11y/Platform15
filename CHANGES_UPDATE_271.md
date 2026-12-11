# UPDATE 271 (update 270 + SIMON CHAT: flexible answer formats + flashes-per-round button)

## SIMON CHAT
- **Answers are read much more loosely.** All of these count as the same answer (for red-green-blue-yellow): `RGBY`, `rgby`, `R G B Y`, `r,g,b,y`, `R-G-B-Y`, `R → G → B → Y`, `R.G.B.Y`, `red green blue yellow`, `Red, Green, Blue, Yellow`, `redgreenblueyellow`, `R and G then B then Y`, `red G b yellow`, colour emojis `🔴🟢🔵🟡`, squares `🟥🟩🟦🟨` and hearts `❤️💚💙💛`. Spaces, commas, dashes, arrows, dots, "!" and capitals never matter; filler words (and, then, the, dan, lalu ...) are ignored.
- **Malay colour names and common misspellings work:** merah, hijau, biru, kuning, ungu, oren (and gren, yelow, purpel, orang ...).
- **Counting answers:** `3`, `03`, `three`, `tiga`, `3x`, `x3`, `3 times`, `it flashed 3 times`, `3 kali` all mean 3 (numbers up to 20 are understood, in English words; Malay words up to 10 and sebelas).
- **YES / NO answers:** also ya, yeah, yep, yess, betul, benar, true / tak, tidak, nope, salah, false ...
- **The spare button on the top toolbar (next to the home / leaderboard buttons) is now the "flashes per round" button.** It shows 📈 (the pattern grows every few rounds - the default) or the chosen number. Tap it, pick 📈 or any number from 4 to 20, and a new round with that many flashes starts at once. It is the same choice as Settings > Pattern > "Flashes per round" and is saved like any other setting.
- Changed: `server/arcade/games/simonchat.js`, `server/arcade/public/games/simonchat.js`, `server/arcade/public/arcade.css`. Everything else is exactly update 270.
