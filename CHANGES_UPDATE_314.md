# UPDATE 314 (update 313 + COLOR MATCH: about 80 colours and 16 kinds of round)

Before: 36 colours and one kind of question (name the swatch). Difficulty only changed how many of the 36 colours were used, and a colour could come back at once.
Now: **81 colours and 16 kinds of round**, a shuffled deck for every kind and level, real Easy / Medium / Hard (**Mixed by default**, a level pill shows on screen) and a new **Round type** setting.

1. **Name this colour** - the original round, now with 81 colours (basic colours for Easy; sky blue, scarlet, chocolate ... for Medium; jade, cerulean, ochre, pistachio, amethyst ... for Hard).
2. **A / B / C / D swatch** - choose the right name; the wrong options always look clearly different from the swatch.
3. **Which basic colour is this shade closest to?** - `#00a86b` -> `green` (only shades with one clear family are asked).
4. **Ignore the word** - the swatch is blue but the word says PINK: name the swatch.
5. **Mixing paint** - 🟥 + 🟨 -> `orange` (17 recipes, from red + yellow up to red + yellow + blue).
6. **Which two colours make this one?** - `PINK` -> `red + white` (type both colours in any order).
7. **Opposite colour on the colour wheel** - red / green, blue / orange, yellow / purple.
8. **What colour is it?** - 116 things: fruit, animals, cartoons, Malaysian food (cendol, sirap bandung, teh tarik), gems, 40+ flag stripes, science (litmus, flame tests, indicator).
9. **What colour is this emoji?** - 77 emoji (🍌 🫐 🦩 🔵 🥇 ...).
10. **Rainbow order** - 35 questions (what comes after green, between orange and green, the 6th colour, which starts with V ...).
11. **Malay <-> English** - merah / red, biru tua / dark blue, merah jambu / pink ... (20 colours, both directions).
12. **Finish the colour saying** - "Once in a ___ moon", "Caught ___-handed", "Born with a ___ spoon" ... (45 sayings).
13. **Odd one out** (A / B / C / D) - not a shade of blue; not a primary colour; not a colour of the rainbow; which one is a secondary colour.
14. **Colour facts** - traffic lights, CMYK, RGB, wavelengths, Olympic rings, the Malaysian flag ... (30 questions).
15. **Unscramble the colour** - `L U B E` -> `blue`.
16. **Any colour that starts with the letter ...** - any colour in the bank (and Malay names) counts: T -> teal, tan, turquoise, tangerine ...

- **Typing:** capitals, spaces, dashes never matter. Malay / Indonesian names (merah, hijau, biru, kuning, oren / jingga, ungu, merah jambu, coklat, hitam, putih, kelabu, emas, perak) are accepted wherever the English name is. In A / B / C / D rounds type the word or its letter.
- **Levels:** Easy = basic colours and the simplest questions, Medium = more shades and all kinds, Hard = rarer shades and harder questions. Mixed (default) picks a level each round and shows the pill.
- **No quick repeats:** one shuffled deck per kind and level, plus a memory of the last 70 questions.
- **Settings:** Difficulty (Mixed / Easy / Medium / Hard) and Round type (a mix of everything, or one kind only). Hints still reveal the answer letter by letter. How to play, Rules and the home-page card text rewritten.
- **Tested:** 10,200 generated rounds (4 difficulty settings x 17 round-type settings x 150) - the right answer always wins, junk answers never win, every A / B / C / D round has 4 different options and the right letter wins, no duplicate colour names or clashing alternative names; about 4,000 different questions in that sample. Also 4,080 rounds through the real answer-game engine (`newRound` / `onMessage` / `finish` / bot solver) - 0 problems.
- Changed: `server/arcade/games/pack-extra.js` (Color Match definition + import), `public/index.html` (card text), new file `server/arcade/games/colormatch-extra.js`. Everything else is exactly update 313. No new dependencies, no new environment variables, no other game changed.
