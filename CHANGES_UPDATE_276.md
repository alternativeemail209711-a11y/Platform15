# UPDATE 276 (update 275 + LETTER MATH: more questions, English only)

## LETTER MATH
- **Eight question types, mixed by default.** Before, every round was "add up the letters of this word". Now Settings > Question type offers:
  - 🎲 **Mixed** (default) - a random type every round
  - **Add up the word** - the original question (e.g. CAT → 24)
  - **Which word has this total?** - four words, type the one worth exactly N (or A-D / 1-4)
  - **Highest / lowest word** - four words, which is worth the MOST or the LEAST? (word or A-D / 1-4)
  - **Difference between two words** - how much more is the first word worth? (e.g. MAYDAY − POLICE = 9)
  - **Two words added together** - e.g. ARM + CAT = 56
  - **Find the missing letter** - e.g. ? U I Z is worth 73 → Q (the letter, its number 17, or the full word all count)
  - **Vowels only / consonants only** - add up just the vowels (A E I O U) or just the consonants
  - **Single letters (quick)** - "What number is R?", "Which letter is number 13?", "K + D = ?"
- **New English word lists** just for Letter Math (about 500 words): Everyday Words, Number Words, Days and Months, Colours and Shapes, Action Words, School Words. On "Random category" roughly one round in three uses them; the other rounds keep using the 89 Word Shuffle categories. They can also be picked by name in Settings > Category.
- Recently used words are not repeated for a while.
- Round time: four-word and two-word questions get a little longer (x1.25-1.4 of Seconds per round), single-letter questions are shorter (x0.7-0.8). Everything else uses Seconds per round as before.
- English only - no Malay or Indonesian content was added or changed.
- Existing setups: the new Question type setting starts on Mixed; the saved category and Longest word are kept.
- Changed: `server/arcade/games/pack-words.js`. New: `server/arcade/games/lettermath-bank.js`. Everything else is exactly update 275.
