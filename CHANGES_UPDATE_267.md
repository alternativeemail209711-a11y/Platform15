# UPDATE 267 (update 266 + WHERE IN THE WORLD clue timing / one-row names + more NEIGHBOR RUSH questions)

## WHERE IN THE WORLD
- **All clues appear before the countdown reaches 15 seconds left.** The 3 clues (continent, position, first letter + length) are spread evenly so the last one is out at least about 15 seconds before the end (25 s round: clues at 0 s, 4 s and 8 s; 60 s round: 0 s, 21 s, 43 s). Rounds shorter than about 17 s squeeze all clues into the first half. The old "new clue every N seconds" setting is not used by this game any more.
- **City names always stay on ONE row.** Long names shrink to fit instead of wrapping.
- Changed: `server/arcade/games/pack-geo.js`, `server/arcade/games/_util.js` (new optional `cluesDoneBefore` setting, only WHERE IN THE WORLD uses it).

## NEIGHBOR RUSH
- **About 230 questions instead of 112.** Countries with only 1 or 2 neighbours are now included (139 countries instead of 112; the setting "Fewest neighbours a country must have" now goes down to 1 and defaults to 2), plus 5 new region maps: **US states (47), German states (13), Malaysian states (10), Canadian provinces and territories (10), Australian states and territories (6)**.
- New setting **Map**: Mixed (default - mostly countries, with regions mixed in), Countries of the world, or one region map only.
- Questions are dealt from a shuffled deck per map, so none repeats until all have been used.
- Region answers accept common alternative names (Malacca, Pulau Pinang, Negri Sembilan, Niedersachsen, Thüringen, NSW, NWT, Newfoundland ...). Borders that only touch at a single point (e.g. Arizona and Colorado) do not count; land and river borders only.
- The name shown always stays on one row. Region questions use at least 2 neighbours.
- New file: `server/arcade/games/neighbor-extra.js`. Changed: `server/arcade/games/pack-geo.js`.
- Nothing else changed - everything else is exactly update 266.
