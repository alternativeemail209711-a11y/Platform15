# UPDATE 321 (update 320 + TOWNDLE always recognises the round's own answer)

**Problem:** some rounds' exact correct answer was not recognised. The normal guess lookup could not reach some secret places: when two places share a name only the first one answers to the plain name (the second one only as "name + state"), plain names that are everyday words are blocked, and a few names (ending in City / Island / Bandar, or containing digits) were cut by the filler-word cleaner. The typed name then pointed to a different place (or nothing) and the round was not won. About 100 of 2,522 places were affected.

**Fix (server/towndle/towns.js, towndle-server.js):**
- During a live round the SECRET place is checked first: if the typed text is any natural way of writing its name - plain name, name + state, name + district, spelling variants (Baru/Bahru, Sungai/Sg ...), without Bandar/Pekan/Pulau..., with filler words (its, lah, I think ... City), or with one small typo on long names - that guess is the answer and wins. Works for chat and for the host's typed guess.
- Strict fit can never reject the secret place.
- Every other guess is read exactly as before (tested: no other place is taken over by the secret-first check).
- Result: the exact name now wins for 2,521 of 2,522 places (before: 2,421). Only "SS15 lah" (digits plus filler) is still not read; "SS15" alone works.
