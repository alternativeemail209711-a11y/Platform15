# UPDATE 273 (update 272 + COMMON LINK: difficulty button on the top toolbar)

## COMMON LINK
- **New button on the top toolbar (next to the home / leaderboard buttons) to choose the difficulty without opening Settings.** It shows the current level: 🎲 Mixed (default), 🟢 Easy, 🟡 Medium or 🔴 Hard. Tap it, pick a level, and a new round with that level starts at once. It is the same choice as Settings > Difficulty and is saved like any other setting.
- Changed: `server/arcade/arcade-page.js` (a game can now load one extra script), `server/arcade/games/pack-words.js`, `server/arcade/public/arcade.css`. New: `server/arcade/public/games/commonlink-toolbar.js`. Everything else is exactly update 272.
