# UPDATE 301 (update 300 + ROMAN RUSH: plenty more questions and rounds)
Before: two kinds of round (Roman -> number, number -> Roman). Now **15 round types**, mixed together by default, each with Easy / Medium / Hard:

1. **Roman -> number** and 2. **Number -> Roman** (as before; Easy 1-39, Medium up to 399, Hard up to 3999)
3. **Add** Roman numerals (Hard sometimes three numbers) - answer a number
4. **Subtract** Roman numerals - answer a number
5. **Multiply** Roman numerals - answer a number
6. **Roman sums** - work it out and answer in ROMAN (Hard sometimes mixes `230 + X`)
7. **Which is bigger / smaller / biggest / smallest?** - type that numeral
8. **What comes after / before?** (Medium and Hard also "two forward", "three back", "ten forward" ...)
9. **Fill the gap in a sequence** - `VII, XII, XVII, ?` (steps from 1 up to 150)
10. **Value of the letters** - value of I V X L C D M, which letter means 500, letter sums like `C + L`
11. **Fix the wrong numeral** - IIX, VV, IC, XXXX, LXXXX ... "write it correctly"
12. **Years, clocks, chapters and pages** - read a year on a building, write a year in Roman, Roman clock hours, century numbers, chapter and page numbers
13. **Count the letters** - how many letters does 38 need, how many times does X appear in LXXXIX
14. **Find the missing numeral** - `XX + ? = XXIII`, `? − LXVI = CXV`, `? × V = XXXV`
15. **Double / half / triple / ten times / a quarter** - answer in ROMAN

- Every line tells the player whether a NUMBER or a ROMAN NUMERAL is wanted. Roman answers are accepted in capitals or small letters, spaces and dashes ignored.
- Settings: **Difficulty** (Mixed by default = a different level every round; or Easy / Medium / Hard) and **Round type** (Mixed by default, or one kind of round only). In Mixed difficulty a small pill shows the level; harder / longer rounds get a few extra seconds automatically.
- No quick repeats of the same question.
- Tested: 18,000 generated questions (every type x every level) - every question has a valid answer and the game's own solver wins every round; a number typed where Roman is wanted is not accepted.
- Changed: `server/arcade/games/pack-math.js`, new file `server/arcade/games/romanrush-extra.js`. Everything else is exactly update 300. (The old "Direction" setting is replaced by "Round type".)
