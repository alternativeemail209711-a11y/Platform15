# UPDATE 263 (includes UPDATE 262 and earlier)

## ROBOT PATH - 9 round types (new setting "Round type", default = a mix)
Same big grid with walls and repeated moves as in 262, but each round now asks a different question:
- **Where does it end?** (square like C3), **which COLUMN** (letter), **which ROW** (number)
- **How many times does it bump** into a wall or the edge?
- **How many steps does it really move?** (blocked steps do not count)
- **How many ⭐ does it collect?** (stars on the grid, collected the first time the robot steps on them)
- **How far from the start?** (rows + columns)
- **How many different squares does it visit?**
- **Portals 🌀:** where does it end when stepping on a 🌀 sends it to the other 🌀?
Easy uses the simpler types, Medium and Hard use all of them. The moves are also generated so the robot moves more and bumps less. The host can fix one type in Settings > Round type.

## COUNT IT - 13 question types (new setting "Question type", default = a mix)
One kind, two kinds together, three kinds together, everything NOT one kind, how many MORE of one than another, the MOST common kind, the RAREST kind, only the outer border, only the top / bottom / left / right half, one row, one column (letters and numbers are shown around the grid for these), a diagonal, the middle 3×3 block. Easy uses the simple types, Medium adds more, Hard uses all 13. Answers of 0 are not asked.

Code: `server/arcade/games/pack-math.js`. No other game touched.
