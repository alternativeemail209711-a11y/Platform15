# UPDATE 322 (update 321 + new game LINXICON)

**New game: LINXICON** (inspired by linxicon.com) - the chat builds ONE shared chain of meaning between two corner words.

- Two random everyday words sit in opposite corners. Viewers type words; every word is placed on the board and linked to the words it is close to in meaning (the % on a line shows how close; 40 % is the minimum, like the real game). The round is won by the word that joins the two corners.
- Scoring: every word that links = 1 point, the word that joins the corners = the game's win points (default 5), every viewer whose word is on the finished chain gets a bonus (default 3).
- Like the real game: words under 3 / over 15 letters, profanity, names and places are refused; the same word twice (dog / dogs) is refused; a word holds at most N links (default 5) and a stronger new link replaces its weakest one; a clue (first letter + length, later the whole word) appears after 25 words; board limit 50 words.
- Host settings: puzzle difficulty (Mixed / Easy / Medium / Hard), link closeness (Loose / Normal / Strict), board limit, links per word, keep-unlinked-words, clue timing, points. The 💡 button gives a clue at any time. Works in test mode (bots), AFK / autopilot, records, customize, engagement alerts and the home page (card "LINXICON", NEW tag).
- Every puzzle is checked by a solver, so the corners can always be joined. When time runs out the reveal shows one possible chain.

**How meaning is measured:** LINXICON reuses the GloVe word vectors that CONTEXTO already downloads (ONE shared engine, one download, no extra memory). The link limit was calibrated on the real vectors (Loose .45 / Normal .50 / Strict .55) and the shown % is re-scaled so the limit is always 40 %. Very general words ("though", "instead", "change" - 700 of them, `linxicon-hubs.js`) are refused as "too general" because they are close to everything; regenerate the list with `npm run build:linxicon` if the vectors ever change.

**Note:** the first LINXICON round after a server start needs the word vectors (CONTEXTO's usual ~44 MB download). Until they are loaded the game simply waits and retries.

**Files:** `server/arcade/games/linxicon.js`, `linxicon-core.js`, `linxicon-words.js`, `linxicon-hubs.js`, `server/arcade/public/games/linxicon.js` (+ CSS in arcade.css), `tools/build-linxicon-hubs.mjs`; `contexto/embeddings.js` got `getSharedEmbeddings`, used by CONTEXTO and LINXICON; the game is registered in the arcade list, home page / cards, autopilot, records, customize, theme, platform-sync and engagement lists.
