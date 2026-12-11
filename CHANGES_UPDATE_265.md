# UPDATE 265 (update 264 + extra sayings for FINISH THE SAYING)

## FINISH THE SAYING
- **1,854 more sayings** (3,249 in total, was 1,395). They are the extra sayings from update 249 (the 248 additions): more proverbs and old sayings, sayings from other cultures, Shakespeare lines, famous quotes and speeches, classic poetry lines, nursery rhymes, weather and folk sayings, word pairs and comparisons.
- **Only FINISH THE SAYING uses them.** The new list is `SAYINGS_FINISH_EXTRA` in `server/arcade/arcade-data.js`; FINISH THE SAYING draws from `SAYINGS` + `SAYINGS_FINISH_EXTRA` (`FINISH_POOL` in `server/arcade/games/pack-words.js`). SENTENCE SCRAMBLE still reads the original `SAYINGS` list only, so it is unchanged.
- Game card text now says "3,200+ proverbs" (`pack-words.js`, `public/index.html`).
- Nothing else from update 249 was brought in (the Bible-verse removal, `SAYINGS_SCRIPTURE` and every other 249 change are NOT in this build). Everything else is exactly update 264.
