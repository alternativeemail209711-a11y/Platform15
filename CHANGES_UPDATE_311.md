# UPDATE 311 (update 310 + SCIENCE RUSH: many more questions)

Before: the science half of SCIENCE RUSH had only 40 questions, so they came round again and again. Now it has **491 questions**.

- **451 new questions** in biology (plants, animals, cells, genetics), the human body (organs, bones, blood, senses, vitamins), chemistry (symbols, formulas, elements, acids and bases, states of matter), physics (SI units, light, sound, electricity, forces, energy), space (planets, moons, stars, missions), Earth science (rocks, plate tectonics, weather, oceans) and famous scientists / inventions.
- Same typed-answer format as before: capitals, "the" and punctuation never matter, and many questions accept several correct answers.
- The periodic-table half of the game (symbol / name / atomic number) is unchanged, and so are the Round type and Periodic table style settings.
- New: `server/arcade/games/sciencerush-extra.js` (the new questions).
- `server/arcade/games/pack-extra.js`: imports the new list and adds it to the original 40 (2 lines). The original list in `arcade-data.js` was not touched.
- No new dependencies, no new environment variables, no other game changed.
