# UPDATE 274 (update 273 + SOLVE FOR X: Mixed by default, difficulty button on the toolbar)

## SOLVE FOR X
- **Mixed difficulty is now the default.** Every round picks an easy, medium or hard question at random (the level shows as a small tag on the question, as before). Question style was already "Mixed" (equations + English word problems) and stays the default.
- **New button on the top toolbar (right after the hint button) to choose the difficulty without opening Settings.** It shows the current level: 🎲 Mixed (default), 🟢 Easy, 🟡 Medium or 🔴 Hard. Tap it, pick a level, and a new round with that level starts at once. It is the same choice as Settings > Difficulty and is saved like any other setting. The hint button is unchanged.
- Settings > Difficulty now lists Mixed first. Mixed rounds last exactly the Seconds-per-round value; a fixed Easy / Hard level keeps the platform's usual time scaling (easy x1.3, hard x0.8).
- Note: a Difficulty the host already saved for Solve for X (e.g. Medium) is kept; only new / reset setups start on Mixed. Tap the new button and choose Mixed once to switch an existing setup.
- Changed: `server/arcade/games/pack-math.js`. New: `server/arcade/public/games/algebra-toolbar.js`. Everything else is exactly update 273.
