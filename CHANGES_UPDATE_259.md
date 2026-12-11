# UPDATE 259 (includes UPDATE 258 and earlier)

## FLAG ZOOM - 290 flags, English spellings
- **More flags:** the pool grows from 197 country flags to **241** by default and **291** in all: **40 territories and special flags** (Greenland, Puerto Rico, Hong Kong, Macau, Gibraltar, Bermuda, Faroe Islands, Cayman Islands, Falkland Islands, Isle of Man, Jersey, Guernsey, Guam, Cook Islands, Aruba, Curacao, European Union, United Nations, Antarctica ...), the **4 UK nations** (England, Scotland, Wales, Northern Ireland) and the **50 US states**.
- **New setting "Which flags":** Countries + territories + UK nations (default) / Countries only / Territories & special flags only / US states only / Everything. The Continent setting still works with every choice.
- **No repeats:** flags are dealt from a shuffled deck, so none repeats until every flag of the chosen set has been shown.
- **More English answers accepted:** e.g. "Czech", "Holland", "The Netherlands", "Ivory Coast" / "Cote d'Ivoire", "Congo", "DR Congo", "Burma", "Swaziland", "Macedonia", "East Timor", "Republic of Korea", "Russian Federation", "UAE" / "Emirates", "St Kitts", "Cape Verde", "Vatican", "Macao", "Falklands", "Faroes", "BVI", "USVI" and many more. Accents are ignored (Curacao = Curaçao, Aland = Åland).
- US state flags ask "Which US state flag is this?".
- Code: `server/arcade/games/flagzoom-extra.js` (new), `server/arcade/games/pack-geo.js` (FLAG_ZOOM). Flag pictures still come from flagcdn.com.

## SOLVE FOR X - thousands of questions, English word problems
- **New equation shapes** (whole-number answers only): x on either side (`44 = 3x + 17`, `15 − x = 9`), fractions (`x ÷ 4 + 2 = 6`, `(x + 6) ÷ 3 = 5`), brackets (`3(x + 4) = 27`), brackets on both sides (`3(x + 4) = 2(x + 9)`), two brackets (`2(x + 3) + 5(x − 8) = 43`), x on both sides (`5x − 3 = 2x + 9`, `3x + 4 = 25 − 4x`), like terms (`3x + 2x = 35`), squares and roots (`x² + 7 = 56 (x > 0)`, `√x = 6`, `(x + 2)² = 49 (x > 0)`), percentages (`25% of x = 12`, `x + 20% of x = 60`), proportions (`x ÷ 4 = 15 ÷ 6`), consecutive numbers (`x + (x + 1) + (x + 2) = 48`) and more: 42 equation shapes in all.
- **English word problems** (new): 41 kinds - "I think of a number...", ages, shopping and change, savings, taxi fares, perimeters of squares / hexagons / rectangles, averages, triangle angles, sharing, speed and time, consecutive / even / odd numbers, percent increase and discounts, "gym A vs gym B" cost comparisons, ticket prices. Each has several English phrasings and random names, items and numbers.
- **New setting "Question style":** Equations + English word problems (default, about 45% word problems) / Equations only / Word problems only. Difficulty (Easy / Medium / Hard / Mixed) works for both. The question's level shows as a small pill.
- **Answers are forgiving:** `7`, `x = 7`, `x=7`, `$7`, `7 years`, `7 cm` all count. Negative answers (switch in Settings) are for equations only.
- **Hints:** the Hint button has its own two tips for word problems.
- **No repeats:** the last 600 questions are remembered, so a question does not come back soon.
- **Checked:** 120,000 generated questions were verified: each has exactly one whole-number answer, and the printed equations were re-solved from their own text.
- Code: `server/arcade/games/solve-extra.js` (new), `server/arcade/games/pack-math.js` (SOLVE_FOR_X). No other game touched.
