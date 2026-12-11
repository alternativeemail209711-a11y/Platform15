# UPDATE 309 (update 308 + SUJIKEN, FUTOSHIKI, HITORI brought over from update 278)

Only the three logic-grid games were brought over. Every other game stays exactly as it is in 308.

| Game | Page | Chat command |
|---|---|---|
| SUJIKEN | `/sujiken/` | `A5 7` (row letter, column number, digit) |
| FUTOSHIKI | `/futoshiki/` | `B3 4` |
| HITORI | `/hitori/` | `C4` (black the cell out) |

They keep everything they had in 278: 5 difficulty levels (default 3), size button (Futoshiki 4-7, Hitori 5-9), no time limit by default (time button for 3 / 5 / 10 / 15 minutes), the two-step logic hint (look here + why, then reveal), cell points, wrong-cell penalty, free hint every N seconds, HOME modes (Offline / Test / Live), records, Customize and the AFK Autopilot.

## What was added to 308
- New files: `server/arcade/games/logicgrid.js`, `server/arcade/games/logicgrid-core.js`, `server/arcade/public/games/logicgrid.js`, `server/arcade/public/games/logicgrid-toolbar.js`.
- Registered in `server/arcade/games/index.js` (LOGIC_PACK).
- Game cards and colours: `public/index.html`, `public/home.js`, `public/home-views.js` (NEW tag), `server/shared/home-cards-store.js`.
- Lists the games appear in: `server/autopilot/autopilot-config.js` (game list + round settings), `server/engagement/engagement-hub.js`, `public/shared/platform-sync.js`, `public/shared/records-ui.js`, `public/shared/game-customize.js`, `public/shared/theme.js`.
- Styles: logic-grid block appended to `server/arcade/public/arcade.css` (cache version bumped to 308 in `server/arcade/arcade-page.js`).
- "No time limit" support the three games need, added to the 308 engine without touching its newer code: `server/arcade/arcade-engine.js` (only active for a game that sets `unlimitedKey`) and `server/arcade/public/arcade.js` (the clock shows ∞). No other game sets it, so none of them change.
- No new dependencies, no new environment variables. Saved data of all other games is untouched.
