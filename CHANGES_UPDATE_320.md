# UPDATE 320 (update 319 + symmetric answer-choice layout)

Every game that shows A / B / C / D (or more) answer choices now lays them out symmetrically:
- equal-size boxes, the same number of boxes in every row, a last short row centred, round letter badges, answer text centred;
- short answers (numbers such as -12 / 118 / 1500, single words) use one row of 4 (or 3 per row for 6 choices); longer answers use 2 columns; very long answers one per row; 2 choices are always side by side;
- no more uneven "auto-fit" boxes of different widths on phones.
- Games: every arcade game with choices (Magic Square, Color Match, Country Facts, Acronym Decoder, Hidden Inside, Verb Forms, Letter Math, Word Workout ...) through the shared generic screen, and Odd One Out (its own choice boxes).
- Changed: `server/arcade/public/games/generic.js`, `server/arcade/public/arcade.css`.
