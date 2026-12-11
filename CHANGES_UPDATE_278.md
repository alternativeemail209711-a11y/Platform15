# UPDATE 278 (update 277 + LETTER MATH: bigger, easier-to-read question instruction)

## LETTER MATH
- The instruction line above each question (e.g. "Add up the letters (A=1 … Z=26)", "Which word is worth exactly 43?", "Which letter is missing?") was a tiny 11px all-caps label. It is now a normal-case line of about 15-20px on phones (14-18px on shorter screens) - clearly easier to read, but not big enough to crowd the word or the choices.
- All 12 Letter Math question types use it.
- Changed: `server/arcade/games/pack-words.js`, `server/arcade/public/arcade.css`, `server/arcade/arcade-page.js` (CSS cache version only). Everything else is exactly update 277.
