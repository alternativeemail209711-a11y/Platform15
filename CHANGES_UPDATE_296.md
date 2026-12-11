# UPDATE 296 (update 295 + SIMON CHAT: even looser answer reading)

## SIMON CHAT
Answers were already read loosely (update 271). This update closes the remaining gaps, so a viewer's right answer is not lost because of how it was typed.

- **Capitals / small letters, spaces, slashes and other separators never matter.** All of these are the same answer: `RGBY`, `rgby`, `R G B Y`, `r/g/b/y`, `R / G / B / Y`, `R\G\B\Y`, `R|G|B|Y`, `R_G_B_Y`, `(R)(G)(B)(Y)`, `[R, G, B, Y]`, `R;G;B;Y`, `R->G->B->Y`, `1. R 2. G 3. B 4. Y`, `red/green/blue/yellow`, `Red-Green-Blue-Yellow`, `redgreenblueyellow`, full-width `ＲＧＢＹ`, and the colour emojis `🔴/🟢/🔵/🟡`.
- **Extra words around the answer are ignored:** `mine is RGBY`, `I think RGBY`, `RGBY lol`, `@host RGBY` (an @mention is dropped), plus Malay (saya rasa, mungkin, ialah ...).
- **Stretched colour names work:** `reeed`, `greeen`, `yellllow`, `bluee` ...; more spellings: oranye, ijo, purle, pruple ...
- **Invisible characters** (zero-width spaces some phones add) are ignored.
- **Counting answers:** also `3️⃣`, `③`, `I think 3`, `3 lol`, and Malay / Indonesian `dua belas` (12), `tiga belas` (13) ... `dua puluh` (20).
- **YES / NO answers:** also `no it was not`, `tak sama`, `tidak betul`, `ya betul`, `not the same`, `ok yes`, and ✅ ❌ 👍 👎. A message that says both at once (`yes or no`, `y/n`) is ignored, not counted.
- Wrong answers still count as wrong, and chat that is not an answer at all is still ignored (no change to scoring).
- Changed: `server/arcade/games/simonchat.js` only. Everything else is exactly update 295.
