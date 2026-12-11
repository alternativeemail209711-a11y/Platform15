# UPDATE 315 (update 314 + MAGIC SQUARE: 16 kinds of round)

Before: one kind of question - a 3x3 square (the Lo Shu square stretched and shifted), one number missing, the total always shown.
Now: **16 kinds of round**, 3x3 / 4x4 / 5x5 squares, free-form 3x3 squares (not just 1-9 stretched), negative numbers, a **Round type** setting, **Mixed** difficulty as an extra choice, and shuffled decks so a kind does not repeat quickly.

1. **Missing number 3x3 / 4x4 / 5x5** (total shown) - three separate round types.
2. **Missing number, total NOT shown** - add a complete line first.
3. **Two missing numbers** - type both, any order (`12 7`).
4. **Find the magic total from one line** - only one row, column or diagonal is shown.
5. **Centre <-> total** - the centre of a 3x3 is total / 3; both directions.
6. **Add up part of a finished square** - the 4 corners, all numbers, side middles, the + shape, the middle four of a 4x4 (cells are highlighted).
7. **Every number changes - new total?** - add / subtract / multiply every number (or multiply then add).
8. **Formula** - the magic total of a square that uses the numbers a ... a+n*n-1 (n from 3 to 9).
9. **A / B / C / D** - which number fits the ? (type the letter or the number).
10. **Is it a magic square? YES / NO** - ya / tak / tidak / betul / salah, ✅ / ❌ also work.
11. **Spot the wrong number** - one number was changed; type it.
12. **What should the wrong number be?** - type the fix.
13. **Negative numbers** - squares around zero (-4 ... 4 and similar).
14. **The original round** - kept exactly as before (one of the 16 kinds).

- **Levels:** Easy = 3x3, small numbers, Lo Shu squares; Medium (default, as before) = free-form 3x3 squares, 4x4, two missing, wrong-number rounds; Hard = 4x4 / 5x5, bigger numbers, multiply-then-add, formula up to 9x9. New choice **Mixed** picks a level each round and shows a pill.
- **Settings:** Difficulty (Mixed / Easy / Medium / Hard) and Round type (a mix of everything, or one kind only). Round time is scaled per kind (quick formula rounds get less, 5x5 and "two missing" more).
- **Screen:** cells with 3-4 digit numbers use a smaller font so they fit; highlighted cells for "add up part of the square". Both are tiny additions (`generic.js` is unchanged; two CSS rules in `arcade.css`).
- **Tested:** 10,200 rounds through the real answer-game engine (4 difficulty settings x 17 round-type settings x 150): the bot solver always wins, junk chat and near-miss numbers never win, every "?" grid is magic when filled with the answer, every "wrong number" round has exactly one wrong cell, every YES / NO round matches a code check; plus 6,000 independent checks of the total, sum, scale, centre and formula answers - 0 problems. About 990 different question texts in the sample alone.
- Changed: `server/arcade/games/pack-extra.js` (Magic Square definition + import), `server/arcade/public/arcade.css` (3 rules), `public/index.html` (card text), new file `server/arcade/games/magicsquare-extra.js`. Everything else is exactly update 314. No new dependencies, no new environment variables, no other game changed.
