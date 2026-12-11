# UPDATE 249 (includes UPDATE 248 and earlier)

## REVERSE TYPER (new game)
- A copy of SPEED TYPER with a new twist: **one or two long words appear and the viewers must type them BACKWARDS**. Example: the screen shows `ADORABLE`, the right answer is `ELBARODA`.
- **Two-word rounds:** the screen shows two words (e.g. `SMILE CIRCUS`). Reverse each word (`ELIMS SUCRIC`); typing the whole line backwards (`SUCRIC ELIMS`) is accepted too. Capital letters, spaces and punctuation do not matter.
- **Only each viewer's FIRST answer counts.** Changing the answer or spamming other answers in the same round is ignored (no points, no line in the feed). Messages of 3 letters or fewer ("hi", "lol") are ignored as chat and do not use up the one answer.
- **Scoring:** the first viewer with the right spelling gets **5 points**; every other viewer with the right spelling in the same round gets **1 point**. No speed or streak bonus. The round runs until the timer ends. Both point values are editable in Settings (Scoring & fairness), like TRIVIA RUSH.
- **Default time per round: 30 seconds** (Settings > Round timing).
- **Words:** 520 long English words (7-14 letters, palindromes removed) plus 167 shorter words (5-8 letters) for the two-word rounds. No repeats until the whole bank has been used.
- **Settings (Puzzle):** *Words per round* (a mix of one and two words, always one, always two), *Where the long words come from* (built-in bank, or bank + Word Shuffle categories), *Shortest word* (default 7 letters) and *Longest word* (default 13 letters).
- The game has its own card on HOME (NEW tag), is in the Autopilot list, the Home card editor / customize lists, the records screen and the shared TikTok connection like every other game. 84 games now.
- Tested: a live round through the game's socket (first right answer 5 points, the next right answers 1 point, a changed or repeated answer ignored, typing the word forwards counted as the viewer's one wrong answer, two-word rounds accept both forms, the length settings are respected).
- Code: new `server/arcade/games/reversetyper.js`, `server/arcade/reverse-words.js`, `server/arcade/public/games/reversetyper.js`; registered in `server/arcade/games/index.js`, `server/autopilot/autopilot-config.js`, `server/shared/home-cards-store.js`, `server/engagement/engagement-hub.js`, `public/index.html`, `public/home.js`, `public/home-views.js`, `public/shared/{theme,records-ui,game-customize,platform-sync}.js`.
