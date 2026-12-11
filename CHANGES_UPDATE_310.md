# UPDATE 310 (update 309 + LONGEST WORD with a new rule every round, from update 276)

Only the LONGEST WORD game was brought over from the 276 build. Every other game stays exactly as it is in 309.

## LONGEST WORD
Every round now comes with its own rule, shown in large text above the letters (the Mixed default never repeats a rule within the last 3 rounds): classic (longest word), starts with / ends with / must contain a letter, banned letter, no repeated letters, needs a double letter, most words, only N-letter words, long words only, Scrabble score, golden letter (x2), claim it (one viewer per word), climb (each word longer than your last), blitz (half the time, double points) and letter swap (two letters change at halftime).
- A rule is only used when the letters offer enough words for it; words that break the rule are rejected in the feed with the reason.
- New round-rules button on the top toolbar (after the hint button) and Settings > Round rules: Mixed (default) or lock one rule.
- The hint button reveals a fitting word letter by letter. Pool size varies a little with the difficulty.
- Winners are ranked by the rule's own score; prizes unchanged (1st / 2nd / 3rd).

## What was changed in 309
- New: `server/arcade/games/longestword.js`, `server/arcade/public/games/longestword-toolbar.js`.
- `server/arcade/games/pack-extra.js`: the old built-in Longest Word was removed and replaced by an import of the new file (nothing else in that file was touched).
- `public/shared/theme.js`: tagline "A NEW RULE EVERY ROUND". `server/autopilot/autopilot-config.js`: Longest Word how-to text.
- No new dependencies, no new environment variables, no other game changed.
