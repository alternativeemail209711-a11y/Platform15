# UPDATE 325 (update 324 + LINXICON: sensible words and links, every guess shown, corner words look different)

**1. Sensible puzzles, chains, clues and links**
- Problem: puzzles contained odd words (hematite, abalone, concierge, tiller), names and slang (rice > secretary, dice > con > los, lee, shin),
  plurals / inflections (causes, dozens, erected, landed, generators), fillers (former, growing, front, bit) and accidental links.
- Corner words now come ONLY from the platform's hand-made everyday noun list (CONTEXTO answers: animals, food, places, objects, jobs, feelings ...),
  minus words that are mostly a name in word-vector space (rice, apple, turkey, orange, china, jordan).
- Every word the solver / clue / test bots use in the middle of a chain comes from a new everyday-word list built from Princeton WordNet
  (`linxicon-lex.js`, ~3,000 common base nouns): no names, no plurals, no verbs / adjectives / adverbs, no vague words (bit, part, kind, amount).
- A link now needs TWO things: the closeness limit (as before) AND the nearest-neighbour test - word B must be among the closest everyday words of
  word A (or the other way round): Loose 60 / Normal 40 / Strict 25. Accidental links sit hundreds of places down, real relations (doctor - hospital,
  sparrow - owl, thread - needle) are in the first dozens. The test is used for the words the audience types, for the solver's chains and for clues
  (a clue word must really link to both sides). The % shown is unchanged.
- Measured (all 3 link rules x 3 levels): 12/12 puzzles every time, 3 links easy / 4-5 medium / 5-7 hard, creation 0-120 ms (one 870 ms outlier).
  Typical: `river > mouth > heart > soul`, `hotel > room > box > bag > knife > scissors`, `dream > reality > picture > camera`.

**2. Every guess is shown**
- New setting "Show words that link to nothing on the board" is ON by default (like the real game): any valid word is placed on the board even when
  it links to nothing yet; it uses one board place, scores 0 and a later word can still link to it. Unlinked words are drawn dashed and lighter so
  everyone sees they are not connected yet. (The setting has a new name, so an old saved "off" does not carry over.)
- Still refused (shown in the floating rejection window): the same word twice (dog / dogs), names and places, profanity, words under 3 / over 15
  letters, "too general" filler words and text that is not an English word in the 45,000-word list.

**3. The two main words look different**
- Corner words are big gradient plaques (blue-violet = START, orange-red = GOAL) with a white frame, a pulsing glow ring, a larger font and a
  START / GOAL tag; audience words stay small coloured pills with the viewer's name. Nothing slides on top of a corner plaque. Respects "reduce motion".

**Files:** `server/arcade/games/linxicon-core.js`, `linxicon-words.js`, `linxicon.js`, new `linxicon-lex.js`, `server/arcade/public/games/linxicon.js`,
`arcade.css`, new `tools/build-linxicon-lex.mjs` (dev only: `npm i --no-save wordnet-db && npm run build:linxicon-lex`).
