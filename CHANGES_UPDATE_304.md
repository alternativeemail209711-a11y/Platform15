# UPDATE 304 (update 303 + VERB FORMS: plenty more questions and rounds)
Before: one kind of round (55 verbs - "past simple of GO?" or "past participle of GO?"). Now **16 round types**, mixed together by default, about **195 irregular verbs** in three levels, and a Difficulty setting (Mixed by default) next to the Round type setting.

1. **Past simple** of a verb (`BRING` -> `brought`)
2. **Past participle** of a verb (`FORESEE` -> `foreseen`)
3. **Find the missing form** - `?  ->  DID  ->  DONE` (base, past simple or past participle can be hidden)
4. **Sentences, past simple** - `Last week, our neighbours ___ (sell) old books.`
5. **Sentences, past participle** - `I have already ___ (slay) the dragon.` / `had never ___` / `Have you ever ___ ...?`
6. **Back to the base form** - `HUNG` -> `hang` (words that are also a verb themselves, like lay, accept both)
7. **Choose the correct form** - A / B / C in a sentence (type the letter, the number or the word)
8. **Odd one out** - which one is NOT a past participle / NOT a past simple
9. **Fix the mistake** - `Farid and Lina have already ate a big lunch.` -> type `eaten`
10. **Same pattern** - sing - sang - sung, verbs that never change (cut - cut - cut), -ought / -aught, -ept, d -> t, -ew -> -wn, o -> o-en, -en participles ... (any matching verb counts, not just one)
11. **Both forms in one answer** - `GROW` -> `grew grown` (spaces, commas, dashes and slashes all work)
12. **Right or wrong?** - `Daniel has just come home late.` -> YES / NO (also ya / betul / tak / salah / ✅ / ❌ ...)
13. **Regular or irregular?** - which verb is IRREGULAR / REGULAR (A / B / C)
14. **Unscramble** the verb form - `N A D R W` (past participle of DRAW) -> `drawn`
15. **Count the letters** of a verb form - how many letters has `held`? -> 4
16. **Base, past simple or past participle?** - what kind of form is `THOUGHT`?

- **Verbs:** 62 easy (eat, see, buy, go ...), 63 medium (bite, hang, lead, ring, sew ...), 70 hard (strive, forsake, withstand, overthrow ...). Both forms are accepted when two exist (learnt / learned, got / gotten, dreamt / dreamed, showed / shown ...).
- **Levels:** Easy uses the common verbs, Medium adds the next group, Hard leans on the rare ones. Mixed (default) picks a level every round and shows a 🟢 / 🟡 / 🔴 pill. Sentence, fix, pattern and "both forms" rounds get 2-6 extra seconds.
- **Sentences** use 14 different subjects with the right have / has, was / were, his / her / their; the subject is written with a small letter after a comma (`Yesterday, my mother ...`). No quick repeats (the last ~250 questions are remembered).
- Answers are read loosely: capital letters, spaces and punctuation never matter (`WENT`, `went!`, `w e n t`).
- Settings: **Difficulty** (Mixed / Easy / Medium / Hard) and **Round type** (Mixed or one kind only). The old "Ask for" setting is replaced by the Round type setting (Past simple / Past participle). How to play, Rules and the home-page card text rewritten.
- Tested: about 27,000 generated questions (every round type x every level) - no leftover template text, no duplicate options, no wrong sentence agreement; 3,000 rounds through the real answer-game engine - the solver wins every round and junk answers never win; 46 typed-answer checks (YES / NO forms, option letters / numbers / words, both-forms answers, alternate spellings).
- Changed: `server/arcade/games/pack-extra.js`, `public/index.html` (card text), new file `server/arcade/games/verbforms-extra.js`. Everything else is exactly update 303.
