# UPDATE 324 (update 323 + LINXICON uses as little memory as possible)

Goal: LINXICON must be light on a free Render plan (512 MB), and cost nothing while nobody plays it.

**Nothing is loaded while the game is unused.**
- Before: the word vectors were loaded at every server start (the game builds a round at start-up) and stayed in memory forever.
- Now: with no screen connected to LINXICON the game shows a light standby round - no vectors, no puzzle, no CPU. The moment somebody opens the
  game the real round starts (about 0.6 s, with a fresh full round clock).
- When nobody has had the game open for 5 minutes the vectors and every table built from them are released (they reload in under a second).
  Never released while CONTEXTO is using the same vectors. A standby round never counts as an "idle round" for "Stop after N rounds nobody answers".

**Smaller while it runs.**
- Loading reads the bundled vector file in small chunks and expands only the 45,000 kept words: no 38 MB temporary matrix, no 10 MB file buffer.
- The 275,000-word dictionary used to filter the vectors (~20 MB) is dropped right after loading.
- The puzzle pool no longer keeps a second 5 MB copy of its vectors; the link cache is capped at 1,200 entries (was 6,000).
- The background puzzle maker uses about 10 % of one CPU instead of about 75 % until a puzzle is ready, and only starts after a real round exists.

**Measured (full server, `--max-old-space-size=340`):** no viewer: LINXICON adds nothing; a viewer playing: about +25 MB; wake-up 0.6 s;
vectors released again after the idle time. Puzzle creation still 15-230 ms.

**Files:** `server/arcade/games/linxicon.js`, `linxicon-core.js`, `server/arcade/arcade-engine.js` (`ctx.viewers()`, `restartClock`, standby rounds are
not idle rounds), `server/contexto/embeddings.js` (chunked loader, `unload()`, `pinned`), `server/contexto/contexto-server.js` (marks the vectors as in use).
Optional env for tests: `LINXICON_IDLE_RELEASE_MS`.
