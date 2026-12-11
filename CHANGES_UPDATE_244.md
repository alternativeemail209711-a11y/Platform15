# UPDATE 244 (includes UPDATE 243 and earlier)

## FINISH THE SAYING
- **309 more sayings: 364 in total** (was 55). Classic proverbs, "as ... as a ..." comparisons, everyday idioms, famous quotes and nursery rhymes ("A leopard cannot change its ...", "As cool as a ...", "Spill the ...", "Houston, we have a ..."). Dealt at random like before; hint letters still appear as the time runs down.
- Data: the SAYINGS list in `server/arcade/arcade-data.js` ("beginning | missing end", one per line - easy to extend).

## GEO DETECTIVE
- **Mystery countries: 195 instead of 76.** Every country of the flag list can now be the mystery country (before, only countries that had population / area figures were used). Facts for the missing 119 countries are in the new file `server/arcade/games/geo-detective-extra.js`.
- Clues for tiny countries are now readable (Vatican City: "about 1 thousand" people, "about 0.4 km²"), and a country without a capital simply skips the capital clue. Alternative names (Czechia, DR Congo, Ivory Coast ...) are accepted as before.
- **Mystery cities: 322 in the default "Famous cities" pool instead of 157** (about 160 well-known capitals and hubs added: Vientiane, Kathmandu, Tbilisi, Kampala, Reykjavik, Kuching, Johor Bahru, Cusco, Hobart ...). "All cities (harder)" still uses all 6,295 cities.
