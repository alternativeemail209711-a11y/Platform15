# UPDATE 308 (update 307 + COUNTRY FACTS: ~190 countries, 9 kinds of round, real levels)
Before: 51 countries and 3 kinds of question (currency, main language, driving side), Difficulty did nothing, a country could repeat at once.
Now: **193 countries and 9 kinds of round**, mixed by default, with Easy / Medium / Hard (Mixed by default), a Round type setting and a Continent filter.

1. **Currency** of a country - `Thailand` -> `baht`
2. **Main language** - `Brazil` -> `portuguese`
3. **Driving side** - left or right (kiri / kanan also accepted)
4. **Capital city** - `Kenya` -> `nairobi`
5. **Continent** - `Peru` -> `south america` (Turkey, Russia, Georgia, Azerbaijan, Cyprus accept both continents)
6. **Capital -> country** - `Canberra` -> `australia`
7. **Currency -> country** - `RUPIAH` -> `indonesia` (only currencies used by ONE country; dollar / peso / euro / franc are never asked this way)
8. **Which of these drives on the LEFT?** A / B / C / D - type the country or its letter
9. **What is the capital of X?** A / B / C / D - options from the same continent, type the city or its letter

- **Data:** Southeast Asia, East / South / West / Central Asia, all of Europe, Africa, the Americas and Oceania. Every country has several accepted currency / language / capital spellings (ringgit, singapore dollar or dollar; Kyiv or Kiev; Sucre or La Paz; Czechia ...). Country answers accept every usual spelling (USA, UAE, Czechia, East Timor, DR Congo ...).
- **Levels:** Easy = famous countries, Medium = all, Hard = smaller countries. Mixed (default) picks a level each round and shows the pill.
- **Shuffled deck + memory:** a country is not repeated until the deck is used up, and the last 60 country/question pairs are remembered.
- Countries without a clear single capital question (Singapore, Monaco, Luxembourg, San Marino, Djibouti, Sao Tome, Israel) are skipped for capital rounds.
- Settings: Difficulty, Round type, Continent. How to play, Rules and the home-page card text rewritten.
- Tested: 4,800 generated rounds (4 difficulty settings x 10 round types x 3 continent settings x 40) - the solver wins every round, junk answers never win, no duplicate countries or capitals in the bank, 1,100+ distinct questions in that sample.
- Changed: `server/arcade/games/pack-extra.js`, `public/index.html` (card text), new file `server/arcade/games/countryfacts-extra.js`. Everything else is exactly update 307.
