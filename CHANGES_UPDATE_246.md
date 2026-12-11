# UPDATE 246 (includes UPDATE 245 and earlier)

## FINISH THE SAYING (and SENTENCE SCRAMBLE)
- **742 more English sayings: 1,395 in total** (was 653 in update 245). Both games share the same list (`SAYINGS` in `server/arcade/arcade-data.js`, one "beginning | missing end" per line).
- New material: more proverbs and sayings, "as ... as a ..." and "like a ..." comparisons, everyday idioms, famous quotes (Shakespeare, Bible, historical speeches), nursery rhymes, fairy tales and fables, word pairs ("Salt and ...", "Trial and ...") and sailing / pirate phrases. No song lyrics or film quotes.
- No duplicates: every beginning appears only once in the list.
- SENTENCE SCRAMBLE now only picks sayings of 3 to 16 words, so the very short and very long ones no longer make a poor puzzle (`SCRAMBLE_POOL` in `server/arcade/games/pack-words.js`).
- Game card text now says "1,300+ proverbs".
