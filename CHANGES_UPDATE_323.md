# UPDATE 323 (update 322 + LINXICON loads instantly and no longer fails)

**Problem:** LINXICON needs word vectors (GloVe). Until now the server downloaded ~44 MB of them from Hugging Face the first time the game was
needed, kept the copy in the temporary folder (lost at every restart / redeploy / free-plan sleep), waited up to 25 s before even starting, and
after a failed download retried only every 90 s. On a slow or blocked connection the game showed "Getting the word brain ready..." for minutes
and then failed.

**Fix:**
- The word vectors now **ship inside the install** (`server/contexto/data/vectors/vectors.q8` + `vocab.txt`, ~10 MB): the first 110,000 rows of the
  same GloVe wiki-gigaword-100 vectors, 8-bit packed (one scale per word; similarity error under 0.004, link limits unchanged).
  Loading takes about 0.4 s and **needs no internet**. The old download is kept only as a fallback if these files are ever missing.
- LINXICON starts the engine immediately (no 25 s wait), warms up the playable-word table and the corner-word list 4 s after start-up, and a
  failed load retries every 15 s (was 90 s).
- CONTEXTO uses the same shared vectors, so it also starts without a download.

**Tested (full deploy booted from the new app.pack, memory capped like `npm start`):** platform ready in 4.4 s, vectors ready in 0.4 s, puzzle
creation 15-150 ms for easy / medium / hard / mixed, a complete test round played over the game's socket (bots build the chain, the corner words
join, scores and reveal appear), RSS about 210 MB.

**Files:** `server/contexto/embeddings.js` (bundled loader), `server/arcade/games/linxicon-core.js` (immediate load, warm-up, faster retry),
`server/contexto/data/vectors/vectors.q8`, `vocab.txt`.
