# UPDATE 266 (update 265 + many more questions for WHERE IN THE WORLD)

## WHERE IN THE WORLD
- **About 840 famous cities instead of 157** (5x more questions), from 193 countries instead of 68. "Famous cities" now = the 157 well-known cities it already had + the 630 well-known cities GEO DETECTIVE uses + 51 new ones (capitals that were missing: Roseau, Vaduz, Andorra la Vella, Yamoussoukro, Porto-Novo, Gitega, Ngerulmud, Bujumbura, Belize City; plus historic, university and tourist cities such as Petra, Samarkand, Bukhara, Carthage, Toledo, Granada, Aachen, Chamonix, Interlaken, Ubud ...). "All cities (harder)" is unchanged (about 6,300).
- **No early repeats:** cities are dealt from a shuffled deck - every city comes once before any city comes again (separate decks for Famous / All).
- **Fairer answers:** a city name that exists in several countries accepts every one of them (London = United Kingdom or Canada, Cambridge = UK / USA / Canada / New Zealand, Toledo = Spain or Brazil ...). A few territories also accept the parent country (Nuuk: Greenland or Denmark, Cayenne: French Guiana or France, San Juan: Puerto Rico or United States, Hong Kong: Hong Kong or China ...). The answer shown after a round is unchanged.
- Settings text: "Famous cities (about 840)" / "All cities (about 6,300 - harder)". Game card text and tag updated (`public/index.html`, `pack-geo.js`).
- New file: `server/arcade/games/whereworld-extra.js` (city list, deck, accepted countries). Changed: `server/arcade/games/pack-geo.js`, `public/index.html`.
- Nothing else changed - everything else is exactly update 265. Citydle, Geo Detective and the city book are untouched.

## Checked
- A full deck of 838 cities was dealt: no repeats, every city's own country accepted, 3 clues each, all 51 new names exist in the city book.
- The pack was rebuilt in the same format; a clean first start printed `unpacked 579 files`, `Platform ready ... 51 steps ok, 0 failed`, and `/whereintheworld/` answered 200.
