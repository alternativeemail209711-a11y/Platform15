# UPDATE 298 (update 297 + NUMBER DETECTIVE: many more puzzles)

## NUMBER DETECTIVE
Before, every puzzle was built from only 9 kinds of clue, so rounds started to feel the same. Now:

- **About 45 kinds of clue (150+ different sentences)** instead of 9. New kinds include: digit sum (even / odd / more than / less than / prime), the first / last / tens / hundreds digit, biggest and smallest digit, how many even digits, digits multiply to ..., "no digit is repeated", "the digits go UP / DOWN", "contains / does NOT contain the digit 7", first + last digit add up to ..., "the first digit is twice the last", "the middle digit is the sum of the others", leftovers ("divide it by 7 and 3 is left over"), rounding ("rounded to the nearest 10 it becomes 340"), square root between two whole numbers, number of factors, perfect square / cube, triangular, Fibonacci, power of 2, palindrome, "written backwards it becomes bigger / smaller", "lies between ... and ...", half of it is odd / even.
- **Two puzzle styles:** the classic **secret number**, and a new **secret code** (a 3 or 4 digit PIN with clues about its digits - "Open the safe - find the code"). The code shows how many digits it has (???? and "4-digit code").
- **Bigger ranges:** new **Expert (100 - 9,999)** and a **Mixed** option where every round picks its own range. Easy / Medium / Hard are unchanged.
- **Settings > Puzzle:** "Range" (now with Mixed and Expert) and the new "Puzzle style" (Mixed = default, Secret number only, Secret code only).
- **Better clue order:** the clues now appear from the most general to the most telling (before they came in random order, so the first clue could already give it away). Only the clues that are really needed are used (3 to 8).
- **No repeats:** a secret that was used recently does not come back soon.
- **Always fair:** every puzzle is checked by computer - exactly ONE number in the range fits all the clues (about 4,800 test puzzles, none failed).
- Points, timing, hints, the "earlier = more points" rule and answer typing (spaces, 03, etc.) are exactly as before.
- Changed: `server/arcade/games/pack-math.js`, new file `server/arcade/games/numberdetective-extra.js`. Everything else is exactly update 297.
