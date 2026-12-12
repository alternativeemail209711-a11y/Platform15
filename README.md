# CRAFT platform (compact deploy build of UPDATE_325)

Same layout as before: `package.json`, `start.js`, `app.pack` (the whole platform, 84 games), `.env.example`, `.gitignore`, `README.md`, plus a `data/` folder for your shipped setup file.

## Deploy (Render)
1. Upload these files to GitHub (replace the previous files).
2. Render: Build Command `npm install`, Start Command `npm start`. Environment variables are unchanged.
3. First start prints `[launcher] unpacked 641 files`, `[STARTUP] Port is open ...`, `[STARTUP] Platform ready after N s`, `[TEAMARENA] Mounted ... 36 formats`, `[HANGMAN] Mounted ...` and 51 `[...] Mounted at /<game>` lines. Saved settings under `app/data/` are never overwritten.

## What's new in 325
- **LINXICON:** sensible words and links (everyday nouns only for corners and chains, links must also pass a nearest-neighbour test), every guess is shown on the board linked or not, and the two main words are big START / GOAL plaques that look different from the audience's words. See CHANGES_UPDATE_325.md.

## Earlier: What's new in 324
- **LINXICON:** lowest memory - nothing is loaded until somebody opens the game, vectors are released after 5 idle minutes, and the loader/tables are smaller. See CHANGES_UPDATE_324.md.

## Earlier: What's new in 323
- **LINXICON:** loads instantly and no longer fails - the word vectors are now bundled in `app.pack` (no 44 MB download at runtime). See CHANGES_UPDATE_323.md.

## Earlier: What's new in 322
- **NEW GAME: LINXICON** - the chat builds one shared chain of meaning between two corner words (see CHANGES_UPDATE_322.md). Uses CONTEXTO's word vectors; first round waits for them to load.

## Earlier: 321
- **TOWNDLE:** the round's own answer is always recognised - the exact correct place name now wins even when the normal place lookup could not reach it (two places with the same name, everyday-word names, names ending in City / Island). Exact names that failed before: about 100 of 2,522. See CHANGES_UPDATE_321.md.

## Earlier: What's new in 320
- **ANSWER CHOICES:** A / B / C / D choices (Magic Square and every other game with choices, incl. Odd One Out) are now laid out symmetrically - equal boxes, same number per row, last row centred, text centred. See CHANGES_UPDATE_320.md.

## Earlier: What's new in 319
- **PROFILE PICTURES:** the exact circular TikTok profile picture of each viewer now shows next to their name and score on the **Top players** board (bottom of the game screen) and on the **high-score board** (full leaderboard window). Cause fixed: the arcade games read only a few TikTok picture fields (and could pick a `.heic` link that browsers cannot show), so many viewers had only initials. Applies to all arcade games, Hangman, Word Shuffle and the Autopilot stage card. See CHANGES_UPDATE_319.md.

## Earlier: What's new in 318
- **LANGUAGE BUTTON:** Riddle Night and Word Clash get a language button on the top toolbar (EN / MS / ID) - tap it, pick a language and it applies at once, no need to open Settings. The Wordle-style games that already had a 🌏 languages button are unchanged. See CHANGES_UPDATE_318.md.

## Earlier: What's new in 317
- **DIFFICULTY BUTTON:** every game with a difficulty setting now has one level button on the top toolbar (after the hint button) - tap it, pick Easy / Medium / Hard (or Mixed / Random where the game has it) and it applies at once, no need to open Settings. 41 arcade games and 21 Wordle-style games get it; games that already had a level button or dropdown (Solve for X, Word Workout, Countdown, Common Link, Letter Math, Sujiken, Futoshiki, Hitori, Sudoku, Memory, Blossom) are unchanged. See CHANGES_UPDATE_317.md.

## Earlier: What's new in 316
- **SUJIKEN, FUTOSHIKI, HITORI:** the grid sits slightly higher on the screen so the bottom rows are not hidden behind the TikTok chat. One CSS rule; see CHANGES_UPDATE_316.md.

## Earlier: What's new in 315
- **MAGIC SQUARE:** 16 kinds of round instead of 1 - missing number in 3x3 / 4x4 / 5x5 squares, no total shown, two missing numbers, find the magic total from one line, centre <-> total, sums inside a finished square, "every number changes - new total?", formula for 1..n*n, A / B / C / D, is it magic? YES / NO, spot and fix the wrong number, negative numbers - with Easy / Medium (default) / Hard / Mixed and a Round type setting. The original round is still one of them. Nothing else changed. See CHANGES_UPDATE_315.md.

## Earlier: What's new in 314
- **COLOR MATCH:** 81 colours (was 36) and 16 kinds of round instead of 1 - name the swatch, A / B / C / D, which basic colour, ignore the word, mixing paint, which two colours make X, opposite colours, what colour is a banana / flag / cartoon / Malaysian food, emoji colours, rainbow order, Malay <-> English colour names, finish the colour saying, odd one out, colour facts, unscramble, any colour starting with a letter - with Easy / Medium / Hard (Mixed by default), a Round type setting and shuffled decks. Nothing else changed. See CHANGES_UPDATE_314.md.

## Earlier: What's new in 310

- **LONGEST WORD:** a different rule every round (starts with / ends with / must contain a letter, banned letter, no repeated letters, most words, Scrabble score, golden letter, claim it, climb, blitz, letter swap ...), a round-rules button on the toolbar, and hints that reveal a word letter by letter. Nothing else from 276 was brought over. See CHANGES_UPDATE_310.md.

## Earlier: What's new in 309
- **SUJIKEN, FUTOSHIKI, HITORI:** the three logic-grid games from update 278 (5 levels, sizes, no time limit by default, two-step logic hints) are now in the latest platform. Nothing else from 278 was brought over. See CHANGES_UPDATE_309.md.

## Earlier: What's new in 308
- **COUNTRY FACTS:** 193 countries (was 51) and 9 kinds of round instead of 3 - currency, main language, driving side, capital city, continent, capital -> country, currency -> country, and two A / B / C / D rounds - with Easy / Medium / Hard (Mixed by default), a Round type setting, a Continent filter and a shuffled deck. See CHANGES_UPDATE_308.md.

## Earlier: What's new in 307
- **HIDDEN INSIDE:** 6 kinds of round instead of 1 - word in a row of letters, hidden INSIDE a real word, hidden ACROSS two words, A / B / C / D choice, two words glued together (first / last), hidden number - with about 134 categories (10,300 words incl. Malaysian food, states and cities) and Easy / Medium / Hard (Mixed by default). See CHANGES_UPDATE_307.md.

## Earlier: What's new in 306
- **LANDMARK QUEST:** 606 landmarks instead of 51 (monuments, palaces, temples, bridges, castles and natural wonders from every continent, many from Southeast Asia), three real levels - Easy 146 / Medium 248 / Hard 212 - with Mixed as the default, a shuffled deck so none repeats early, and shared landmarks (Niagara, Iguazu, Victoria Falls, Everest ...) accepting either country. See CHANGES_UPDATE_306.md.

## Earlier: What's new in 305
- **ACRONYM DECODER:** 14 kinds of round instead of 1 - what does it stand for, full name -> acronym, choose A / B / C, which acronym, missing word, what does this letter stand for, fix the wrong word, YES / NO, clue -> acronym, unscramble, odd one out, what kind of acronym, say it or spell it, count the words - with about 260 acronyms (was 40) in 11 topics (tech, science, health, business, games, school, Malaysia & Indonesia ...) and Easy / Medium / Hard (Mixed by default). See CHANGES_UPDATE_305.md.

## Earlier: What's new in 304
- **VERB FORMS:** 16 kinds of round instead of 2 - past simple, past participle, missing form, sentence gaps, back to the base form, choose A / B / C, odd one out, fix the mistake, same pattern, both forms in one answer, YES / NO, regular or irregular, unscramble, count the letters, which kind of form - with about 195 irregular verbs (was 55) in Easy / Medium / Hard (Mixed by default). See CHANGES_UPDATE_304.md.

## Earlier: What's new in 303
- **EMOJI EQUATIONS:** 10 kinds of round instead of 1 - add-up lines, emoji rows, pairs, mixed signs (+ − × ÷), build-it-up ladders, balance scales, given values, one mystery emoji, prices, counting - with 5 emoji themes, up to 4 mystery emojis and Mixed difficulty by default. Every puzzle is verified to have one answer. See CHANGES_UPDATE_303.md.

## Earlier: What's new in 302
- **ROMAN RUSH:** 8 more kinds of round (23 in all) - pair values (IV, IX, XL ...), which one is written correctly, split a numeral into parts, odd or even, months, halfway between two numerals, rounding, word problems.
- **BASE CAMP:** 24 kinds of round instead of 4 - binary <-> hex, octal, binary / hex sums, what comes next, which is bigger, count the 1s, powers of two, bits and bytes, ASCII, AND / OR / XOR / shifts, missing / illegal digit, place values, hex colours, file permissions, two's complement - Mixed difficulty by default. See CHANGES_UPDATE_302.md.

## Earlier: What's new in 301
- **ROMAN RUSH:** 15 kinds of round instead of 2 - Roman sums (add / subtract / multiply), which is bigger, what comes next, sequences, letter values, fix the wrong numeral, years / clocks / chapters, count the letters, missing numeral, double / half / triple - in Easy / Medium / Hard (Mixed by default). See CHANGES_UPDATE_301.md.

## Earlier: What's new in 300
- **OPERATOR PUZZLE:** empty answer boxes under the equation - ◯ for each sign to find, ▢ for a missing number, a | divider between left and right side in "make both sides equal" puzzles. Can be switched off in Settings ("Show the answer boxes"). See CHANGES_UPDATE_300.md.

## Earlier: What's new in 299
- **OPERATOR PUZZLE:** four puzzle styles (find the signs / with brackets / find the missing number / make both sides equal), up to 6 numbers, clean whole-number equations, no quick repeats, signs can be typed as symbols, words or emojis. See CHANGES_UPDATE_299.md.

## Earlier: What's new in 298
- **NUMBER DETECTIVE:** many more puzzles - about 45 kinds of clue (was 9), a new secret-CODE style (3-4 digit PIN), a new Expert range (up to 9,999) and a Mixed range, clues shown from general to telling, no quick repeats, every puzzle verified to have exactly one answer. See CHANGES_UPDATE_298.md.

## Earlier: What's new in 297
- **SIMON CHAT:** the How to play and Rules text is slightly bigger (15 px) and neatly laid out - emoji in its own column, text lined up when an instruction wraps to two or more rows, thin separators. Other games unchanged. See CHANGES_UPDATE_297.md.

## Earlier: What's new in 296
- **SIMON CHAT:** answers are read even more loosely - capitals or small letters, spaces, slashes, dashes and other separators never matter (`R/G/B/Y`, `red / green / blue`, `rgby`), extra words and @mentions around the answer are ignored, stretched names (reeed, yellllow) work, more counting forms (3️⃣, dua belas) and more YES / NO forms (no it was not, tak sama, ✅ ❌). See CHANGES_UPDATE_296.md.

## Earlier: What's new in 295
- **WORD WORKOUT:** a 🎲 Difficulty button on the top toolbar (Mixed / 🟢 Easy / 🟡 Medium / 🔴 Hard) so the host never needs Settings; real levels in all six challenges and thousands more questions (spelling 380, Right Word 275, Opposites 369, Synonyms 268, plus many new Missing Piece sets and number patterns). See CHANGES_UPDATE_295.md.

## Earlier: What's new in 294
- **WORD WORKOUT:** "read this backwards" removed. In the A / B / C / D questions only a viewer's first answer counts; the first correct viewer gets 5 points, every other correct viewer 1 point. See CHANGES_UPDATE_294.md.

## Earlier: What's new in 293
- **WORD WORKOUT:** question text now fits itself - one row for a word or short text, two rows for longer text, three or more only when really needed - at a comfortable size and never spilling out of its box. See CHANGES_UPDATE_293.md.

## Earlier: What's new in 292
- **COUNTDOWN NUMBERS:** many more different puzzles - a second style that joins two sub-calculations, e.g. (100 + 7 + 50) × (10 ÷ 2), mixed with the old style at every level. See CHANGES_UPDATE_292.md.

## Earlier: What's new in 291
- **COUNTDOWN NUMBERS:** a 🎲 Difficulty button on the top toolbar (Mixed / 🟢 Easy / 🟡 Medium / 🔴 Hard) so the host never needs Settings; applies from the next round. See CHANGES_UPDATE_291.md.

## Earlier: What's new in 290
- **COUNTDOWN NUMBERS:** instructions in point form, a legend for the answer boxes, and every round now uses a mixed difficulty by default. See CHANGES_UPDATE_290.md.

## Earlier: What's new in 289
- **COUNTDOWN NUMBERS:** empty answer boxes under the target (number / operation / bracket slots) so the audience knows roughly what the answer is made of; can be switched off in Settings. See CHANGES_UPDATE_289.md.

## Earlier: What's new in 288
- **COUNTDOWN NUMBERS:** clear instructions, a worked solution at round end (instead of repeating the target), clearer chat feedback and real Easy / Medium / Hard levels. See CHANGES_UPDATE_288.md.

## Earlier: What's new in 287
## Earlier: What's new in 277
- **LETTER MATH:** three new buttons on the top toolbar - 📏 word length (short / medium / long), 🧮 question type and 🎲 difficulty (easy / medium / hard) - so the host never needs Settings. Everything is Mixed by default (every round mixes word lengths, difficulty levels and question types). See CHANGES_UPDATE_277.md.

## Earlier: What's new in 276
- **LETTER MATH:** eight question types mixed together (add up a word, which word has this total, highest / lowest word, difference, two words added, missing letter, vowels / consonants only, single letters) and ~500 new English words in six new Letter Math lists. See CHANGES_UPDATE_276.md.

## Earlier: what's new in 275
- **SOLVE FOR X:** loose answer matching - only the number is checked, any unit (or none) is accepted. See CHANGES_UPDATE_275.md.

## Earlier: what's new in 274
- **SOLVE FOR X:** Mixed difficulty (a random easy / medium / hard question every round) and mixed question style (equations + English word problems) are now the defaults, and a new difficulty button on the top toolbar (🎲 Mixed / 🟢 Easy / 🟡 Medium / 🔴 Hard) lets the host change the level without opening Settings. See CHANGES_UPDATE_274.md.

## Earlier: what's new in 273
- **COMMON LINK:** a new difficulty button on the top toolbar (🎲 Mixed / 🟢 Easy / 🟡 Medium / 🔴 Hard) - no need to open Settings. See CHANGES_UPDATE_273.md.

## Earlier: what's new in 272
- **COMMON LINK:** new Difficulty setting - Mixed (default, a random easy / medium / hard puzzle every round), Easy, Medium or Hard; the default round time is now 25 seconds. See CHANGES_UPDATE_272.md.

## Earlier: what's new in 271
- **SIMON CHAT:** answers can be typed in almost any format (with or without spaces / commas / dashes, letters, colour names incl. Malay, emojis, numbers as digits or words); the spare top-toolbar button now chooses the number of flashes per round (📈 grows, or 4-20). See CHANGES_UPDATE_271.md.

## Earlier: what's new in 270
- **NEIGHBOR RUSH:** the viewer names in the end-of-round result window are slightly larger. See CHANGES_UPDATE_270.md.

## Earlier: what's new in 269
- **NEIGHBOR RUSH:** the result window at the end of each round is now a celebratory floating window listing every viewer's name with the neighbours they named; it stays 10 seconds by default. See CHANGES_UPDATE_269.md.

## Earlier: what's new in 268
- **NEIGHBOR RUSH:** every correct neighbour now scores exactly 1 point (was 2, plus a 5-point round-winner bonus). See CHANGES_UPDATE_268.md.

## Earlier: what's new in 267
- **WHERE IN THE WORLD:** all clues now appear before the countdown reaches 15 seconds left, and the city name always stays on a single row (long names shrink to fit).
- **NEIGHBOR RUSH:** about 230 questions instead of 112 - countries with 1-2 neighbours plus new maps of US, Canadian, Australian, German and Malaysian states (new setting "Map"). See CHANGES_UPDATE_267.md.

## Earlier: what's new in 266
- **WHERE IN THE WORLD:** about 840 famous cities instead of 157 (193 countries instead of 68), dealt from a shuffled deck so none repeats early; city names that exist in several countries (London, Cambridge, Toledo ...) accept every country, and a few territories also accept their parent country. See CHANGES_UPDATE_266.md.

## Earlier: what's new in 265
- **FINISH THE SAYING:** 1,854 more sayings (3,249 in total), used by this game only. See CHANGES_UPDATE_265.md.

## Earlier: what's new in 264
- **ROBOT PATH and COUNT IT:** new Mixed difficulty (default, a random level every round); only each viewer's first answer counts; the first right answer scores 1 point and ends the round at once. See CHANGES_UPDATE_264.md.

## What's new in 263
- **ROBOT PATH:** 9 round types (end square, column, row, bumps, real steps, ⭐ collected, distance, squares visited, 🌀 portals). **COUNT IT:** 13 question types (together, NOT, difference, most / rarest, border, half, row, column, diagonal, middle block ...). New settings pick the type or a mix. See CHANGES_UPDATE_263.md.

## What's new in 262
- **ROBOT PATH:** 8x8 / 10x10 / 12x12 grid with walls, 8-16 moves with repeats (➡️×3), blocked steps. **COUNT IT:** 9x9 / 11x11 / 13x13 grid with 3-7 kinds, look-alikes, 'together' and 'NOT' questions. See CHANGES_UPDATE_262.md.

## What's new in 261
- **Game removed:** TRANSLATE IT (81 games now). See CHANGES_UPDATE_261.md.

## What's new in 260
- **ESTIMATE IT:** one empty box per digit of the answer; only each viewer's FIRST answer counts; first right answer 5 points, every other right answer 1 point (editable in Settings); 210 new number / general-knowledge questions and 128 more year questions (English). See CHANGES_UPDATE_260.md.

## What's new in 259
- **FLAG ZOOM:** 291 flags instead of 197 - 40 territories and special flags, the 4 UK nations and the 50 US states (new setting "Which flags"; default is countries + territories + UK nations = 241 flags), dealt from a shuffled deck so none repeats early, and many more English spellings accepted (Czech, Holland, Ivory Coast, Burma, Swaziland, UAE, Macao ...).
- **SOLVE FOR X:** 42 equation shapes (fractions, brackets on both sides, x on both sides, squares, roots, percentages, consecutive numbers ...) and 41 kinds of **English word problems** (ages, shopping, taxi fares, perimeters, averages, number puzzles, cost comparisons ...) - thousands of different questions; new setting "Question style" (equations + word problems / equations only / word problems only); answers like `7`, `x = 7`, `$7`, `7 years` all count. 120,000 generated questions were checked. See CHANGES_UPDATE_260.md.

## What's new in 258
- **FLAG ZOOM** and **SOLVE FOR X** brought over from Platform 12 (82 games now). Flag Zoom: a zoomed-in piece of a flag that zooms out step by step - the earlier the right country, the more points. Solve for X: an equation with x, easy / medium / hard / mixed, whole-number answers. See CHANGES_UPDATE_258.md.

## What's new in 257
- **COMMON LINK:** 390 more English puzzles (453 in all), dealt from a shuffled deck so none repeats until all have been used. See CHANGES_UPDATE_257.md.

## What's new in 256
- **WORD CLASH:** more rounds - 260 letter combinations (was 40) and 47 extra categories for the letter + category rounds, plus more starting letters. See CHANGES_UPDATE_256.md.

## What's new in 255
- **Games removed:** ODD EMOJI, DATE JUMP, NUMBER WORDS and DAY FINDER (80 games now). See CHANGES_UPDATE_255.md.

## What's new in 254
- **RIDDLE NIGHT:** 403 more English riddles (906 in all; 413 fair, 344 tricky, 149 hard): everyday objects, animals, food, geography and landmarks, maths and letter puzzles, joke riddles, sports, tech, history, science, and lots about Malaysia and Southeast Asia including Kelantan. See CHANGES_UPDATE_254.md.

## What's new in 253
- **RIDDLE NIGHT:** every round now shows one empty box per letter of the answer (also for long and multi-word answers), and Difficulty has a new **Mixed / random** level that is the default (each round draws easy, medium or hard at random). See CHANGES_UPDATE_253.md.

## What's new in 252
- **RIDDLE NIGHT:** 306 more English riddles (503 in all; 228 fair, 191 tricky, 84 hard), including classic riddles, wordplay, geography, science, sports, tech and Southeast Asia. See CHANGES_UPDATE_252.md.

## What's new in 251
- **REVERSE TYPER:** the word bank grows again, from 1,528 to **2,518 long English words** (7-14 letters) and from 714 to **1,977 shorter words** for the two-word rounds. See CHANGES_UPDATE_251.md.

## What's new in 250
- **REVERSE TYPER:** the word bank grows from 520 to **1,528 long English words** (7-14 letters) and from 167 to **714 shorter words** for the two-word rounds. See CHANGES_UPDATE_250.md.

## What's new in 249
- **REVERSE TYPER (new game, a copy of SPEED TYPER):** one or two long words appear and viewers type them BACKWARDS (ADORABLE = ELBARODA). Only each viewer's first answer counts; first right answer 5 points, every other right answer 1 point. 520 long words + 167 shorter words for the two-word rounds, 30 seconds per round by default. 84 games now. See CHANGES_UPDATE_249.md.

## What's new in 248
- **SPEED TYPER:** only each viewer's first answer counts; first perfect copy 5 points, every other perfect copy 1 point (editable in Settings); default round time 30 seconds; 500 more English phrases (819 in all). See CHANGES_UPDATE_248.md.

## What's new in 247
- **FINISH THE SAYING:** only each viewer's first answer counts; first correct answer 5 points, every other correct answer in the round 1 point (editable in Settings). See CHANGES_UPDATE_247.md.

## What's new in 246
- **FINISH THE SAYING:** 742 more English sayings (1,395 in all, shared with SENTENCE SCRAMBLE, which now only uses 3-16 word sayings). See CHANGES_UPDATE_246.md.

## What's new in 245
- **FINISH THE SAYING:** 301 more sayings (653 in all). **GEO DETECTIVE:** 782 famous mystery cities (was 322); all 195 countries are mystery countries. See CHANGES_UPDATE_245.md.

## What's new in 244
- **FINISH THE SAYING:** 309 more sayings (364 in all). **GEO DETECTIVE:** 195 mystery countries (was 76) and 322 famous mystery cities (was 157). See CHANGES_UPDATE_244.md.

## What's new in 243
- **HIDDEN INSIDE:** like HIDDEN WORD of platform 12 - a category word is hidden inside a jumble of random letters, and the whole row of letters always stays on ONE line however long it is (new setting: extra letters around the word). See CHANGES_UPDATE_243.md.

## What's new in 242
- **NAME IT:** the viewer names under each found answer are a little larger; default round time is now 30 seconds. See CHANGES_UPDATE_242.md.

## What's new in 241
- **SIMON CHAT:** default round time is now 40 seconds. **CIPHER CRACK:** the A-Z keyboard sits directly under the round timer. See CHANGES_UPDATE_241.md.

## What's new in 240
- **CIPHER CRACK:** 7 more cipher types (15 in all): Morse code, NATO alphabet, neighbour swap, Pig Latin, growing shift, vowel rotation, reverse numbers. See CHANGES_UPDATE_240.md.

## What's new in 239
- **SIMON CHAT:** 20 more question types (37 in all): first 2 / last 2, backwards parts, every 3rd flash, halves, each colour once, counting colours and flashes, middle / twice / twice-in-a-row / after-the-first / before-the-last / first-to-repeat colour, and YES / NO questions. See CHANGES_UPDATE_239.md.

## What's new in 238
- **SIMON CHAT:** the outline of each coloured box lights up in its own colour while it flashes; new host setting "Flashes per round" (4 to 20 flashes every round, or the old growing pattern). See CHANGES_UPDATE_238.md.

## What's new in 237
- **CIPHER CRACK:** bigger, easier-to-read round instruction; an A-Z keyboard in two even rows of 13 keys (coded letters light up, answer turns green); 8 cipher types instead of 2 (Caesar forward / backward, ROT13, alphabet flip, letter numbers, number vowels, zig-zag, backwards + shifted) and no repeated words. See CHANGES_UPDATE_237.md.

## What's new in 229
- **SURVEY SAYS:** 133 more survey questions in update 233 (789 in all; 153 were added in 231, 182 in 230, 290 in 229), dealt without repeats, with a more forgiving answer matcher.
- **MATH FRENZY:** only each viewer's first answer counts; first right answer 5 points, every other right answer 1 point (update 232).
- **NAME IT:** the round recap shows the words every viewer found next to their name; thousands of valid answers and alternative names added, tolerant matching (plurals, short names, typos). See CHANGES_UPDATE_229.md.

## What's new in 228
- **MATH FRENZY:** picture questions (shapes, angles, 3-D boxes, charts, Venn diagrams, magic squares, number pyramids, clocks, balance scales, counting puzzles ...), many more question types, and **no difficulty levels by default**: every round draws a random level and every question family has the same chance. See CHANGES_UPDATE_228.md.

## What's new in 227
- **SCIENCE RUSH** = Science Rush + Element Rush in one game (every round a science question or a periodic-table question; Settings > Round type).
- **MATH FRENZY** = Math Frenzy + Pattern Master + Convert It + Time Warp + Percent Power + Fraction Fun + Prime Time + Order It + Make Change in one game (new entries in Settings > Question types).
- **WORD WORKOUT** (new) = Spell Check + Typo Hunter + Missing Piece + Right Word + Opposites + Synonym Rush + Mirror Words in one game (Settings > Challenge).
- Old links (/elementrush/, /patternmaster/, /spellcheck/ ... 16 in all) forward to the merged games; saved Autopilot setups carry over. 83 games now. See CHANGES_UPDATE_227.md.

## What's new in 226
- **GEO DETECTIVE** = Country Detective + Mystery City in one game (every round a mystery country or city; Settings > Mystery type).
- **WORD CLASH** = Word Bomb + Alphabet Category in one game (every round letters-inside or letter + category; Settings > Round type).
- Old links (/countrydetective/, /mysterycity/, /wordbomb/, /alphabetcategory/) forward to the new games; saved Autopilot setups carry over. 98 games now. See CHANGES_UPDATE_226.md.

## What's new in 225
- **TRIVIA RUSH:** only each viewer's FIRST answer counts (changing or spamming answers is ignored); the first viewer with the right answer gets 5 points, every other right answer in the same round gets 1 point; the round runs until the timer ends. See CHANGES_UPDATE_225.md.

## What's new in 224
- **ODD ONE OUT:** 336 more questions (1,098 in total), every category you can think of: cities, countries, Malaysia / Indonesia, science, animals, cartoons and films, festivals, language, sports, Malay words, numbers, everyday objects. Details: `CHANGES_UPDATE_224.md`.

## Still included from 223
## (older) What's new in 223
- **ODD ONE OUT:** 256 more questions (762 in total). Details: `CHANGES_UPDATE_223.md`.

## What's new in 222
- **Israel flag removed** from Flagle, Flag Rush, Team Arena Flagle Showdown, Shapedle and Emoji Decoder. Details: `CHANGES_UPDATE_223.md`.

## What's new in 221
- **WORD SEARCH:** has its own categories and hidden words now (58 categories, ~690 words); it is no longer limited to the Word Shuffle categories.
- **ODD ONE OUT:** the choices are 4 random, unordered letters each round (e.g. R N J D) instead of A B C D, and the bank grows from 283 to **506 questions**. Details: `CHANGES_UPDATE_223.md`.

## FIX (EMOJI DECODER)
- Flag puzzles no longer show letters (e.g. "MY") on devices without a flag emoji font: flags are drawn as pictures. Details: `CHANGES_FIX_EMOJI_FLAGS.md`.

## What's new in 219
- **TRIVIA RUSH:** the upgrades from the 209 folder are merged in: 15 trivia categories, 655 new questions in easy / medium / hard tiers, a new "Trivia category" setting (Mixed / All categories / one category) and the Difficulty setting now picks the tier. Nothing else from 209 was taken. Details: `CHANGES_UPDATE_219.md`, `CHANGES_UPDATE_209_TRIVIA_RUSH.md`.

## Still included from 218
## (older) What's new in 218
- **MATH FRENZY:** the spare toolbar button is now a difficulty button (🟢 🟡 🟠 🔴): tap it and pick Easy / Medium / Hard / Insane without opening Settings. Details: `CHANGES_UPDATE_219.md`.

## Still included from 217
## (older) What's new in 217
- **MATH FRENZY:** the "🧠 level · type the number" label is removed; the question is always on one single row (it only uses 2 rows, at most 3, when one row would be too small to read). Details: `CHANGES_UPDATE_219.md`.

## Still included from 216
## (older) What's new in 216
- **FINDLE:** the dashed letter-length lines (under the letter grid) are moved up toward the puzzle box by 50% of the empty space between them. Details: `CHANGES_UPDATE_219.md`.

## Still included from 215
## (older) What's new in 215
- **CITYDLE, TOWNDLE and FIXLE:** the guess tiles are now 30% bigger than in 214.
- **HANGMAN:** the answer (question) tiles are moved up by 50% of the empty space between the hanging man and the tiles. Details: `CHANGES_UPDATE_215.md`.

## Still included from 214
## (older) What's new in 214
- **CITYDLE, TOWNDLE and FIXLE:** the guess tiles are now 50% smaller. Details: `CHANGES_UPDATE_214.md`.

## Still included from 213
## (older) What's new in 213
- **HANGMAN:** the green letters (found) and the red letters (wrong) are now 50% larger. Details: `CHANGES_UPDATE_213.md`.

## Still included from 212
## (older) What's new in 212
- **MISSING VOWELS:** the bottom of the letter tiles is no longer cut off; the letter-count line under the tiles and the icon before the category name are removed. Details: `CHANGES_UPDATE_212.md`.

## Still included from 211
## (older) What's new in 211
- **MISSING VOWELS:** the category name is 50% larger; the sentences "PUT THE VOWELS BACK" and "A E I O U ARE MISSING" are removed. Details: `CHANGES_UPDATE_212.md`.

## Still included from 210
## (older) What's new in 210
- **MISSING VOWELS:** the letter tiles never overflow. One or two words are always on ONE single row (the tiles shrink to fit); three or more words use one row if readable, otherwise 2 rows, and at most 3 rows; a word is never split between rows. Other games are unchanged. Details: `CHANGES_UPDATE_212.md`.

## Still included from 209
## (older) What's new in 209
- **MISSING VOWELS:** the round-end windows (winner, answer, top scorer, leaderboard) are now compact like BLINDLE's: max 380 px wide, always inside the phone screen, fonts that follow the screen height, long names / answers wrap or shrink, and no overflow or sideways scrolling. Other games are unchanged. Details: `CHANGES_UPDATE_212.md`.

## Still included from 208
## (older) What's new in 208
- **HANGMAN:** the A-Z letter keys are OFF by default (the host can switch them on in Settings > Tiles & screen). The letters the audience found that are in the answer now show in green, in their own row above the red wrong letters. Details: `CHANGES_UPDATE_208.md`.

## Still included from 207
## (older) What's new in 207
- **HANGMAN:** no box around the letter tiles; the "oops - tries are unlimited" counter is removed; the category banner shows only the centred category name. Details: `CHANGES_UPDATE_207.md`.

## Still included from 206 / 205 / 204 / 203
- HANGMAN: no time limit by default, one-row category, 2 x 13 keys (206); tile area half height (205); tile size S, one-row answers, new host rules (204). EMOJI DECODER: clue letters only if the host allows (203).

## Still included from 202
## (older) What's new in 202
- **EMOJI DECODER:** all the emojis of a puzzle are always shown on ONE single row, shrinking to fit the screen when there are many. Details: `CHANGES_UPDATE_202.md`.

## What's new in 201
- **New Autopilot defaults:** first game = random from the games that can be voted for; voting 45 s; 15 minutes per game, and when the time is up the running round is finished before the vote starts; the most-voted game starts after a 5 s countdown. Saved setups keep their own values (use Reset to defaults once). Details: `CHANGES_UPDATE_201.md`.

## What's new in 200
- **EMOJI DECODER:** the box around the emojis is gone - the emojis stand on their own.
- **Every game now has an Appearance (palette) button in the top toolbar**, so the host can change colors / looks without opening Settings. Same choices as Settings > Appearance (10 plain colors + 30 looks), shared by the whole platform. TEAM ARENA now follows the chosen appearance too. Details: `CHANGES_UPDATE_200.md` inside the pack.

## Still included from 199 (repair Part 8, division 3: Blossom + Boxdle)
- **Both games: a word inside a chat line now counts** ("its flower", "flower lol", "#flower", "flower 🔥"). A line with two real words or a long sentence is still ignored.
- **Boxdle:** Disconnect / leaving Live mode / pressing Connect again now really cancels a running connect (before, retries kept going and two could run at once); every failed attempt is closed.
- **Blossom:** the last failed TikTok attempt is closed too. Details: `CHANGES_UPDATE_199.md` inside the pack. Test file: `autopilot-tests/part8/div3-blossom-boxdle.mjs`.

## What's new in 198 (result windows close - games 30-100)
- **Every round-end window (answer / winner / leaderboard) now has an X at the top right, and a tap or click anywhere on it closes it** (Esc too). Closed means closed: it no longer pops back up within a fraction of a second, and the leaderboard that would follow it in that round stays away too. The next round shows its windows again.
- **Automatic closing follows your settings**: the winner/answer window after "Seconds the result window stays on screen", the leaderboard after its own seconds (it no longer stays through the break).
- Covers Word Shuffle, Hangman and all 66 arcade games, plus Blossom (new X + tap anywhere) and Memory (tap anywhere). Details: `CHANGES_UPDATE_198.md` inside the pack.
- **Default round timer is now 20 seconds** for Word Shuffle, Emoji Decoder, Missing Vowels, Odd One Out, Math Frenzy, Speed Typer, Simon Chat, Riddle Night, Name It and Trivia Rush (a setting you already saved as default still wins).

## What's new in 195 (repair Part 8, division 2: Word Shuffle + Hangman)
- **Both games: the answer inside a chat line now wins.** "its pizza", "i think pizza", "guess: pizza", "pizza lol", "pizza lah", "#pizza", "pizza 🔥" were all wrong before (only the exact text counted). Lines with another real word ("pizza pasta") or long sentences are still ignored. In **Hangman** a single letter still counts only when the whole message is that letter; a message that was just a digit ("5") is no longer counted as a wrong letter.
- **Word Shuffle:** another answer of the same category made of the same letters now wins (LEMON / MELON, HERA / RHEA, ASMARA / SAMARA - 866 groups in 33 categories), as long as it fits the shown puzzle (same word lengths; same first letter when "keep the first letter" is on). The winner window shows the word that was typed. Categories and data are unchanged.
- **Hangman:** update 177's "one category per answer" rule was checked on the running game's real database - it works (160 categories, 0 shared answers), so nothing was changed there; a test now guards it.
- **Both games: a failed TikTok attempt is closed.** Before, while you were not live, a new attempt started every 15 s and the old ones stayed open; a connection that finished after it was given up could show "connected". Details: `CHANGES_UPDATE_195.md`. Tests: `autopilot-tests/part8/div2-wordshuffle-hangman.mjs`.

## Still included from 194 (repair Part 8, division 1: Sudoku + Memory)
- **Sudoku:** every puzzle now has exactly one solution. Before, most puzzles had several (11 of 40 very easy ... 40 of 40 hard and harder), so a viewer could type a digit that fits and still be marked wrong. Extreme and Extremely hard use the fewest clues that keep the puzzle fair (usually 21-25 instead of 23 / 20). The puzzle bank fills in the background so start-up stays fast. Viewer chat is now ignored unless the mode is Live (before, an open connection in Test / Offline still changed the board).
- **Memory:** only short card lines flip cards - "1 5", "card 1 and 5", "no. 3 & 8", "#3 #8". Ordinary chat ("I have 2 cats and 3 dogs", "3:45 pm", "20 + 5", "1 2 3") no longer flips real cards.
- **Both games:** Disconnect now cancels a waiting TikTok retry (before, a second attempt started by itself), the quick retries after a failed first attempt now really run (before the screen said "Retry 1 of 3" but nothing happened), failed attempts are closed, and a connection that finishes after Disconnect is closed. Details: `CHANGES_UPDATE_194.md`. Tests: `autopilot-tests/part8/div1-sudoku-memory.mjs`.

## Still included from 193 (repair Part 7, division 4: Twistle + Contexto)
- **Contexto:** the guess is now found inside a short chat line - "its ocean", "i think sea", "wow ocean", "!g sea" all read as the right word (before only the FIRST word was read, so "its ocean" counted as "its" and could not win). Greetings alone ("hello", "hi", "lol", "hi everyone") are no longer guesses unless they are the secret word. If the next round cannot be built, Auto next round retries every 10 s (up to 6 times) instead of leaving the stream on the finished round.
- **Twistle:** "crane lah", "its crane", "i think crane", "guess: crane", "crane lol" now count (before only a single word did); the secret word is never treated as filler. A failed TikTok connect attempt is closed before the retry. The host's "set secret word" must be a real word. Details: `CHANGES_UPDATE_193.md`. Tests: `autopilot-tests/geography/div4-twistle-contexto.mjs`.

## Still included from 192 (repair Part 7, division 3: Findle + Crossdle)
- **Crossdle:** about 25 secret words (first, maybe, other, about, every, think ...) could never be solved from chat - fixed. "guess: apple", "maybe plant", "I think plant" now work. Everyday chat words (love, this, nice, yang, bukan ...) no longer become guesses at 4 / 6+ letters. If the online word list cannot be downloaded, the game now uses the ~275,000-word list bundled with the install and retries the download every 3 minutes (before: only ~3,400 words until the next restart).
- **Findle:** "Mango!", "mango 🔥", "mango lah", "its mango" now find MANGO (before only the exact word counted). The grid stays at the chosen size far more often (before, about 1 round in 10 was bigger). Disconnect now cancels a waiting TikTok retry, and a connection that drops during a LIVE reconnects by itself. Details: `CHANGES_UPDATE_192.md`. Tests: `autopilot-tests/geography/div3-findle-crossdle.mjs`.

## Still included from 191 (repair Part 7, division 2: Citydle + Towndle)
- **Citydle:** everyday chat words ("man", "are", "hit", "la" ...) no longer count as city guesses (type them with the country, e.g. "man ivory coast"); cities that were listed twice (Lexington, Lincoln, Burlington, Jackson, Aurangabad, Ushuaia) are now one city so the plain name can win; "I think paris" / "its paris lah" are understood.
- **Towndle:** **KB** (Kota Bharu) and **KT** (Kuala Terengganu) work; filler words around a place name are ignored ("ipoh lah", "kuantan ke?", "its ipoh", "i think kota bharu"). Details: `CHANGES_UPDATE_191.md`. Tests: `autopilot-tests/geography/`.

## Still included from 190 (repair Part 7, division 1: Flagle + Travle)
- **Flagle:** a correct answer inside a sentence is no longer read as the wrong country ("north korea" was South Korea, "papua new guinea" was Guinea), and switching mode during the pause between rounds no longer starts a second round that replaces the new one.
- **Travle:** chat guesses with punctuation, accents, emoji or a few extra words now count ("germany!", "it's germany", "Türkiye", "holland"); the longest name wins ("south sudan" is never "sudan"); a failed TikTok connect attempt is closed before the retry. Details: `CHANGES_UPDATE_190.md`. Tests: `autopilot-tests/geography/`.

## Still included from 189 (repair Part 6: the 12 word-clue games + shared word lists)
- **"Word idea" hints now always fit the board** in Wordle, Codedle, Rangedle, Shapedle, Forbackle and Shiftle (before, most suggestions were rejected when typed).
- **English word list:** the bundled `word-list` package is now an offline fallback (~275,000 words) and the GitHub list is retried every 3 minutes, so a failed download no longer leaves the games with only ~8,600 words.
- **Textle** accepts its own long answers as guesses; **tiny difficulty tiers** no longer repeat the same few answers. Details: `CHANGES_UPDATE_189.md`. Tests: `autopilot-tests/word-games/`.

## Still included from 188 (repair Part 5: health check + self-test)
- **`/api/autopilot/health`**: one page that says whether the autopilot is ready - start-up state, games switched on, stage page open, TikTok link, a real disk-write test (and whether the disk survives redeploys), and the English / Crossdle word lists (loaded, downloading or built-in fallback). Each line is `ok`, `warn` or `bad`. It also answers while the server is still starting and contains no keys or usernames.
- **Test harness in the new `autopilot-tests/` folder** (commit it next to `start.js`): `node autopilot-tests/run.mjs` tests the code in `app.pack` offline; add `--url https://YOUR-SITE.onrender.com` to also check the running server. Run it after every update. Details: `CHANGES_UPDATE_188.md` and `autopilot-tests/README.md`.

## Still included from 187 (repair Part 4: Stage page)
- **A dead game frame no longer stays on the stream.** The stage notices when the game page failed to load (server error page, blank page, never finished loading, platform script never started), shows "reloading (1/3)..." and reloads it up to 3 times with a growing wait.
- **After 3 failed reloads the server skips the game** (logged in plain words in the autopilot log) and the game is kept out of the choices for 10 minutes. Details: `CHANGES_UPDATE_187.md`.

## Still included from 186 (repair Part 3: Autopilot control panel)
- **No more blank panel while the server wakes up.** The panel shows "Server starting..." and retries by itself (with a **Retry now** button and a link to the server status), instead of staying empty.
- **Live updates reconnect by themselves.** If the connection drops or the server restarts, a banner says so and the panel reconnects; a quiet "ping" from the server detects connections that died silently.
- **Offline handling and clear messages.** A banner shows when the device is offline; buttons say what is wrong in plain words instead of "Failed to fetch". Unsaved changes are kept. Details: `CHANGES_UPDATE_186.md`.

## Still included from 185 (repair Part 2: saved autopilot setup)
- **Your autopilot setup now survives redeploys.** Two ways (details: `CHANGES_UPDATE_185.md`):
  1. **Persistent disk (best):** in Render add a Disk mounted at `/var/data` and set `PERSIST_DIR=/var/data` (detected by itself when the folder exists). Autopilot setup, Records, game defaults and HOME cards all survive.
  2. **Shipped setup file:** in `/autopilot/` -> Setups -> Download my setup file, rename it `autopilot-setup.json` and put it in the **`data/` folder next to `start.js`** in GitHub. (Before 185 this file was never read - this is the bug fixed.) Settings you save on the server after that are lost at the next redeploy unless you use the disk.
- The log line `[autopilot] setup loaded from: ...` tells you which one was used.

## Still included from 184 (repair Part 1: start-up)
- **No more error page while the server wakes up.** The port now opens first; pages show a "Server starting..." screen that reloads by itself, and `GET /api/startup-status` (or `/healthz`) shows exactly what is loading.
- **Word lists load in the background.** Start-up waits at most `WORDLIST_WAIT_SECONDS` (default 20, `0` = never wait) for them instead of the old 1-2 minutes; built-in lists answer until the full lists arrive.
- **One broken game can no longer stop the platform.** Each game loads in its own guarded step; a failed one is skipped, logged, and shows a "could not start" page while the others run. Details: `CHANGES_UPDATE_184.md`.

## Still included from 183
- **One display size on every Android phone (HONOR X9D / X9B / 600S and others).** A shared `device-fit.js` (loaded first on every game, the HOME page and the shell) gives every phone the same layout: same proportions whatever the screen shape or Android "Display size", and the same compact / roomy layout mode in every game. One viewport tag everywhere (no pinch-zoom or shrink-to-fit), and the shell no longer changes scale 1.5 s late. Landscape, tablets and computers are unchanged; if a browser ignores the fixed width the old behaviour comes back by itself.
  Host tools (add to the address once): `?fitdebug=1` shows a small size read-out on the phone, `?fitw=400` forces the layout width (smaller = bigger game), `?fitw=auto` resets, `?fit=off` / `?fit=on` switch it off / on. Use the in-game full-screen button and keep Chrome's "Desktop site" OFF for the most consistent result. Details: `CHANGES_UPDATE_183.md`.

## Still included from 182
- **Riddle Night: 326 riddles, now also in Bahasa Melayu (Malaysia).** 197 English riddles (was 55) and 129 new Malay riddles (Malaysian food, places, folk tales, traditions, word play and logic). No two riddles share an answer, nothing repeats until the whole bank has been used, and three challenge tiers (fair / tricky / hard) follow the Difficulty setting. New **Riddle language** setting: English / Bahasa Melayu / Both. Malay answers accept *-lah* and *seekor / si / sebuah*. Details: `CHANGES_UPDATE_182.md`.

## Still included from 181
- **Simon Chat: 18 question types.** After the pads flash, the game asks something about the pattern - type it backwards, only the last 3, which colour flashed most, how many times red flashed, which colour never flashed... Patterns are never trivial and never repeat; new **Question types** setting (Mixed / Questions only / Plain). Details: `CHANGES_UPDATE_181.md`.

## Still included from 180
- Speed Typer: 319 unique phrases (see `CHANGES_UPDATE_180.md`).

## (older) What's new in 180
- **Speed Typer: 319 unique phrases** (was 39) - tongue twisters, sayings, fun facts, tricky spellings, numbers, pangrams, palindromes and live-chat lines. No duplicates or near-copies, mostly 6-12 words, apostrophes no longer matter. Details: `CHANGES_UPDATE_180.md`.

## Still included from 179
- **Math Frenzy: many more questions and operations.** 17 question families (about 135 question shapes) instead of just + - x /: powers, roots and factorials, percentages and fractions, brackets / order of operations, missing numbers and algebra, number theory and counting (primes, HCF, LCM, remainders), geometry, negative numbers, averages and series, and word problems - plus 22 number-pattern types. Every family scales over Easy / Medium / Hard / Insane, answers are always whole numbers, and the new **Question types** setting lets the host pick one family or Mixed. Default round time for new installs is 25 s. Details: `CHANGES_UPDATE_179.md`.

## Still included from 178
- **Odd One Out: 283 hand-made questions, no overlapping words, three challenge tiers (fair / tricky / hard) that follow the Difficulty setting, and the answer window now explains why the word is the intruder.** Details: `CHANGES_UPDATE_178.md`.

## Still included from 177 (175 build + Hangman improvements from the 176 package)
- **Rope fixed**: the rope hangs straight down from the beam onto the head of the figure, in Hangman and in the Team Arena "Hangman Showdown" format.
- **48 new Hangman categories, 3,332 new answers**, and **no overlap**: an answer lives in exactly one category (160 playable categories, 0 shared answers). Host-made "My Puzzles" are untouched.
- **Emoji Decoder**: 388 new / rebuilt puzzles in 14 categories - emojis that make sense but never give the answer away (think-sideways style). Details in `CHANGES_UPDATE_178.md`.
- **Missing Vowels**: 45 new categories / 1,687 new words, no answer repeated under two categories, never a one-letter giveaway.
- Everything from 175 is kept: rebuilt Customize section for Hangman and the 66 arcade games, real Odd One Out difficulty, and the browser-tested host buttons / Team Arena host panel / result windows.

Details: `CHANGES_UPDATE_179.md` and `CHANGES_UPDATE_178.md` (in `app/` after the first start).

## What changed in 220
- AUTOPILOT: one game session now lasts **10 minutes** by default (was 15). The host can still change it in the AUTOPILOT panel.
- HANGMAN: the answer tiles are twice as big and sit higher; a single word is always one row, a long answer of 2-3 words uses two rows. Details: `CHANGES_UPDATE_223.md` inside the app.
- HANGMAN: the "Shortest / Longest answer (letters)" fields are removed; fixed rule instead: at least 5 letters, single word up to 20, 2-3 word answers may be longer and 1,280 new answers (9 new categories plus additions to existing ones) are added.
- EMOJI DECODER: about 735 new puzzles (1,100+ in total) in 12 new categories (actors, singers, songs, TV, books, games, geography, science, brands, Malaysia, cartoons, history) and a fair category rotation (no category favoured, none twice in a row).
