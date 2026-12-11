# UPDATE 297 (update 296 + SIMON CHAT: bigger, tidier instructions)

## SIMON CHAT
- **"How to play" and "Rules" are easier to read.** Text is slightly bigger (13 px -> 15 px, 14.5 px on very small phones) with more line spacing - clearly more readable, but not big.
- **Neat display when an instruction takes two or more rows:** the emoji sits in its own fixed column and the text lines up under itself (it does not wrap back under the emoji), each instruction has comfortable spacing, and a thin line separates one instruction from the next.
- Only SIMON CHAT changes; every other game keeps its current look.
- Changed: `server/arcade/public/arcade.css` (new SIMON CHAT-only rules at the end), `server/arcade/arcade-page.js` (stylesheet version number, so phones load the new look at once). Everything else is exactly update 296.
