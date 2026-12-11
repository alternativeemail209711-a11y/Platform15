# Update 291 - COUNTDOWN NUMBERS: Difficulty button on the top toolbar
- **New 🎲 button on the top toolbar** (between 🏆 and ⏭️, same place and same look as the one in SOLVE FOR X). The host no longer has to open Settings to change the level.
  - The button shows the current choice: 🎲 Mixed (default), 🟢 Easy, 🟡 Medium or 🔴 Hard.
  - Tap it, tap a level - the menu closes and the choice is saved at once. It applies from the **next round** (the round on screen is not changed). Esc, tapping outside or resizing closes the menu.
  - Each option explains itself: Easy = 4 small tiles, targets 10-60; Medium = 5 tiles (1 big), targets 30-250; Hard = 6 tiles (2 big), targets 100-999; Mixed = a different level every round.
  - It is the same setting as Settings > Difficulty: change it in either place and the other follows (the button re-checks every 0.6 s).
- The game's "How to play" rules now mention the button.
- Note: Mixed is still the default; a level already saved on your server is kept (the button will show it).
Files changed (inside app.pack): games/pack-math.js (`extraScript: "countdown-toolbar"` + one rules line). New: public/games/countdown-toolbar.js. Everything else is exactly update 290.
