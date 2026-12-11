# UPDATE 269 (update 268 + NEIGHBOR RUSH celebratory "who found which neighbour" window)

## NEIGHBOR RUSH
- **At the end of every round the result window now shows each viewer's name with the neighbours they were first to name**, e.g. `🥇 aisyah 2 — Mozambique · Botswana`, `🥈 bob 1 — Zimbabwe`. Below it: "Nobody found: ..." lists the neighbours that were missed (up to 12).
- **Celebratory:** the window opens with the title "Neighbours found!", and party emojis (🎉 🎊 ⭐ 🧭 🗺️ ✨ 🏆) float up behind it. If nobody named a neighbour, it says so instead.
- The window stays 10 seconds by default (was 6) so the list can be read - change it in Settings > Round timing > "Seconds the result window stays on screen".
- The window no longer shows a points line for the round winner (the old "+1 point" line would have been wrong now that there is no winner bonus); it shows "@name found N" instead.
- Changed: `server/arcade/games/pack-geo.js`, `server/arcade/public/arcade.js`, `server/arcade/public/arcade.css`. The list style is the one NAME IT already used; NAME IT itself is unchanged.
- Nothing else changed - everything else is exactly update 268.
