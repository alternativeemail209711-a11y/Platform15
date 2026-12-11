# UPDATE 275 (update 274 + SOLVE FOR X: loose answer matching)
## SOLVE FOR X
- The value decides, not the unit. If a viewer's message contains exactly one number (and not much else), only that number is checked, so `7`, `x = 7`, `$7`, `RM7`, `7 years`, `7yo`, `7 cm`, `7 apples`, `it is 7 dollars` and `answer: 7kg` all count. Wrong values still fail, and messages with two or more numbers are not accepted.
- Previously only a fixed list of units (years, cm, km, weeks, months, hours, degrees, dollars, cards, visits ...) was ignored; any other unit word made the answer fail.
- Changed file: server/arcade/games/pack-math.js (the `clean` function of SOLVE_FOR_X).
