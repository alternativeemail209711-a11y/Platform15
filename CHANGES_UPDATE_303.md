# UPDATE 303 (update 302 + EMOJI EQUATIONS: plenty more questions and rounds)
Before: one kind of puzzle (three fruits, a few "+" lines, add them up). Now **10 round types** in 3 levels (Mixed by default), **5 emoji themes** (fruit, animals, food, objects, nature), up to **4 mystery emojis**:

1. **Add up the emojis** - `🍎 + 🍎 + 🍎 = 15`, `🍎 + 🍌 + 🍌 = 14` ... then a sum, a calculation (`🍎 × 🍌 + 🍇`), one emoji, the BIGGEST or SMALLEST value, or a difference
2. **Emoji rows** - no signs, just rows of emojis: `🍎🍎🍎 = 15`
3. **Pairs puzzle** - `🍎 + 🍌 = 13`, `🍎 + 🍇 = 14`, `🍌 + 🍇 = 9` (Hard has doubles like `🐔 + 🐔 + 🐸`)
4. **Mixed signs** - lines with + − × ÷: `🍎 × 🍌 = 24`, `🍌 − 🍎 = 2`
5. **Build it up** - one emoji made from another: `🍎 = 5`, `🍌 = 🍎 + 3`, `🍇 = 🍌 × 2`
6. **Balance the scales** - `🍎 + 🍎 = 🍌 + 🍌 + 🍌` plus one number line
7. **Use the given values** - `🍎 = 3`, `🍌 = 8`, calculate `🍎 × 🍌 + 🍎`
8. **One mystery emoji** - `🍫 × 🍫 + 🍫 = 30` (what is 🍫?)
9. **What does this row cost?** - every emoji has a price, add up a whole row
10. **Count the emojis** - how many 🍎, how many are NOT 🍎, how many in all, how many MORE of one than another, how many of the most common one

- Every puzzle with several unknowns is checked by brute force: whatever values fit the lines, the answer to the last line is always the same number (and a question never just repeats one of the lines).
- Settings: **Difficulty** (Mixed by default; or Easy / Medium / Hard) and **Round type** (Mixed by default, or one kind only). Harder / longer rounds get a few extra seconds. No quick repeats.
- How to play and Rules text rewritten (same emoji = same number, × ÷ before + −, scales are equal).
- Tested: about 9,000 generated puzzles (every type x every level) and 800 simulated rounds - the game's solver wins every round, a wrong number never does.
- Changed: `server/arcade/games/pack-math.js`, new file `server/arcade/games/emojiequations-extra.js`. Everything else is exactly update 302.
