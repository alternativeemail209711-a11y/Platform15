# UPDATE 262 (includes UPDATE 261 and earlier)

## ROBOT PATH - big grid, much harder rounds
- Grid: **Easy 8x8, Medium 10x10 (default), Hard 12x12** (was 4x4 / 5x5 / 6x6).
- **Walls (🧱)** are scattered on the grid (12% / 16% / 20% of the squares). A wall or the edge of the grid blocks a step: the robot stays where it is and carries on with the next step.
- **8 / 12 / 16 moves** (was 4 / 6 / 8), and a move can be repeated: `➡️×3` = three single steps to the right. A pill shows how many moves there are.
- The robot never ends where it started. Default round time is now 75 seconds (was 40).

## COUNT IT - big grid, harder questions
- Grid: **Easy 9x9 with 3 kinds, Medium 11x11 with 5 kinds (default), Hard 13x13 with 7 kinds** (was 5x5 / 6x6 / 8x8 with 3 kinds). Hard uses look-alikes (🍎 🍅 🍓 🍒 🌹 ❤️ 🔴 🍉). The kinds are not equally common.
- Medium and Hard also ask: **two kinds together** ("How many 🍎 and 🍅 together?") or **everything that is NOT one kind**. Easy always asks for one kind.
- Default round time is now 60 seconds (was 30).

Code: `server/arcade/games/pack-math.js`, `server/arcade/public/arcade.css` (wall squares). No other game touched.
