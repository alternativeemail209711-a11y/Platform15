# UPDATE 277 (update 276 + LETTER MATH: toolbar buttons for word length, question type and difficulty)

## LETTER MATH
- **Three new buttons on the top toolbar** (next to the 🏠 🏆 buttons) - the host no longer has to open Settings:
  - **📏 Word length** - 🎲-style Mixed (default) / Short 3-4 letters / Medium 5-6 / Long 7-9
  - **🧮 Question type** - Mixed (default) / Add up the word / Which word has this total / Highest-lowest word / Difference of two words / Two words added / Missing letter / Vowels-consonants only / Single letters
  - **🎲 Difficulty** - Mixed (default) / 🟢 Easy / 🟡 Medium / 🔴 Hard
  Tap a button, tap a choice, it applies at once (from the next round) and is saved. Each button shows the current choice (📏 / 🧮 / 🎲 = Mixed).
- **Everything is Mixed by default:** every round picks its own word length, its own difficulty level and its own question type. The same three choices are also in Settings (Word length, Question type, Difficulty).
- **What Difficulty changes** (works with every question type):
  - Easy: words with small letter totals, four-word questions whose totals are far apart, a vowel is the missing letter, mostly "vowels only", single letters = letter→number / number→letter. In Mixed type the easier question types come up more often.
  - Medium: as before.
  - Hard: words with big totals, four-word questions whose totals are only 1-2 points apart, a consonant is the missing letter, mostly "consonants only", single letters add 3 letters or subtract two letters. In Mixed type the harder question types come up more often.
- Each question shows a small level pill (🟢 Easy / 🟡 Medium / 🔴 Hard) so viewers know how hard the round is.
- Round time: long words get x1.2 of Seconds per round, short words x0.9 (on top of the question-type time factors from update 276).
- The old Settings entry "Longest word" is replaced by "Word length" (the old saved value is ignored; new default = Mixed).
- Changed: `server/arcade/games/pack-words.js`. New: `server/arcade/public/games/lettermath-toolbar.js`. Everything else is exactly update 276.
