# UPDATE 319 (update 318 + exact circular TikTok profile pictures on the Top players board and the high-score board)

- **Cause:** the arcade engine read the viewer's picture from only a few TikTok fields and could pick a `.heic` link (does not display in browsers), so many viewers showed only their initials.
- **Fix:** `server/arcade/arcade-engine.js` now searches every picture field TikTok sends (profilePicture, avatarLarger / Medium / Thumb ...), skips `.heic`, and keeps the photo with the viewer's name and score (same method Hangman and Word Shuffle already used).
- **Top players board (bottom of the game screen):** the photo is an exact circle next to the name and score, slightly larger (26 px). **High-score board (full leaderboard window):** exact circle, 40 px. Initials in a coloured circle are still shown until the photo has loaded or for viewers without one.
- Applies to all arcade games, Hangman and Word Shuffle (CSS), and the Autopilot stage "Top players" card (circle + hides itself if a picture fails).
- Changed: `server/arcade/arcade-engine.js`, `server/arcade/public/arcade.css`, `server/hangman/public/style.css`, `server/wordshuffle/public/style.css`, `public/autopilot/stage.css`, `public/autopilot/stage.js`.
