# UPDATE 258 (includes UPDATE 257 and earlier)

## Two games brought over from Platform 12
- **FLAG ZOOM** (`/flagzoom/`): a hugely zoomed-in piece of a flag; the picture zooms out in 5 steps (every 8 seconds by default). Type the country: the first three viewers with it score, the earlier the more points (2 points + up to 3 extra at the most zoomed-in step). The Hint button zooms out one step. Settings: continent, zoom-out interval, extra points. Flag pictures come from flagcdn.com.
- **SOLVE FOR X** (`/algebra/`): one equation with x per round (Easy: `x + 4 = 11`, `3x = 18` / Medium: `3x + 5 = 20`, `x ÷ 4 + 2 = 6`, `2(x + 4) = 26` / Hard: `5x - 3 = 2x + 9`, `4x - 7 = 21` / Mixed). Whole-number answers; `7` and `x = 7` both count. Settings: difficulty, allow negative answers. The Hint button shows two short tips. 40,000 generated equations were checked: every one has exactly one whole-number solution.

## How they were moved
Platform 12 ran them on its old arcade engine. Both were rewritten for Platform 13's engine (same way as FLAG RUSH, COUNTDOWN ...), so they get everything the other games have: first-three winners, speed bonus, leaderboard windows, test viewers, Autopilot, HOME card, Customize, records.
- Code: `server/arcade/games/pack-geo.js` (FLAG_ZOOM), `server/arcade/games/pack-math.js` (SOLVE_FOR_X).
- New picture type for the generic screen (`ui.zoom`): `server/arcade/public/games/generic.js` + `arcade.css`.
- Registered in: HOME cards, Autopilot list, records names, theme, colours, Customize, gift/like alerts, platform sync.
- Not brought over: the Team Arena duels "Flag Zoom Duel" / "Solve for X Duel" (Platform 13's Team Arena has its own format set). Nothing else of Platform 12 was touched.
