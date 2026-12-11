# UPDATE 305 (update 304 + ACRONYM DECODER: plenty more questions and rounds)
Before: one kind of round ("what does NASA stand for?") with 40 acronyms. Now **14 round types**, mixed together by default, about **260 acronyms** in 11 topics and three levels, and a Difficulty setting (Mixed by default) next to the Round type setting.

1. **What does it stand for?** - `GPS` -> `Global Positioning System` (easy rounds show a short clue)
2. **Full name -> acronym** - `Standard Operating Procedure` -> `SOP`
3. **Choose the right meaning** - A / B / C (D on medium and hard), wrong options come from the same topic
4. **Which acronym is it?** - A / B / C (D) for a full name
5. **Type the missing word** - `Closed ___ Television` (CCTV)
6. **What does this letter stand for?** - `In URL, what word does letter 3 (L) stand for?`
7. **Fix the wrong word** - `LA = Los Attention` -> type `Angeles`
8. **Right or wrong?** - `RAM = Long Term Evolution` -> YES / NO (also ya / betul / tak / salah / ✅ / ❌ ...)
9. **Clue -> acronym** - `The secret number for your bank card` -> `PIN`
10. **Unscramble the acronym** - `Y I D` -> `DIY`
11. **Odd one out** - which of four is NOT a tech / science / health / gaming ... term
12. **What kind of acronym?** - Tech, Health, Games & sport ... (A / B / C)
13. **Say it as a word or spell it?** - NASA (word) or FBI (letters)
14. **Count the words** in the full name

- **Acronyms:** 264 in 11 topics - Tech 61, Everyday & chat 36, Business & money 29, Malaysia & Indonesia 27 (KL, MRT, KTM, SPM, PDRM, EPF, KWSP, TNB, PLN ...), Organisations 22, Health 18, Games & sport 18, Science 16, Media & music 13, Travel 12, School 12. Levels: 59 easy, 93 medium, 112 hard.
- **Other names count:** Digital Versatile / Video Disc, Oh My God / Gosh, I Do Not / Don't Know, Thank God / Goodness It's Friday, Malaysian Ringgit / Ringgit Malaysia, Malayan Railway ... (`and`, `of`, `the`, `for`, `a`, capitals, spaces and punctuation never matter).
- **Levels:** Easy uses the common acronyms, Hard leans on the rare ones. Mixed (default) picks a level every round and shows a 🟢 / 🟡 / 🔴 pill; each question also shows its topic label (💻 Tech, 🩺 Health ...). Quick rounds (YES / NO, A / B, counting) get shorter timers, writing rounds a few extra seconds.
- **No quick repeats:** the last ~300 questions are remembered; in a test, 3,000 mixed rounds gave about 2,000 different question screens.
- **Fair wrong answers:** the "wrong word" in Fix / YES-NO rounds always starts with the same letter as the right one; topics that overlap (for example organisations and health) are never mixed in odd-one-out / kind-of-acronym rounds.
- Settings: **Difficulty** (Mixed / Easy / Medium / Hard) and **Round type** (Mixed or one kind only). How to play, Rules and the home-page card text rewritten.
- Tested: 7,200 generated rounds (every round type x every level) through the real answer-game engine - the solver wins every round, junk answers never win, no leftover template text, no duplicate options; 12 alternate-name checks and every acronym in the bank accepts its own full name (and every alternate name).
- Changed: `server/arcade/games/pack-extra.js`, `public/index.html` (card text), new file `server/arcade/games/acronymdecoder-extra.js`. Everything else is exactly update 304.
