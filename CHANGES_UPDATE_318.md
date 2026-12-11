# UPDATE 318 (update 317 + one LANGUAGE button on the top toolbar)

The host can now change the game language from the top toolbar - no need to open Settings.

- **The button** shows the current language as a short code (EN / MS / ID, MIX when several are mixed) and sits after the hint and difficulty buttons. Tap it, pick a language from the small menu and it is applied at once (a new round starts, exactly like "Apply settings"). The menu lists the same choices as Settings > Language.
- **Games that get it:** **Riddle Night** (English / Bahasa Melayu / both mixed) and **Word Clash** (English / Bahasa Indonesia / Bahasa Melayu) - the only two arcade games with a language choice. Any arcade game that gets a language setting later gets the button by itself.
- **Left as they were:** Wordle, Betweendle, Boxdle, Comparable, Expandle, Fixle, Linedle, Minedle and Shiftle already have their own 🌏 languages button (pick one or several languages); the other games have no language choice.
- Changed: new `public/shared/lang-picker.js`; one script line in `server/arcade/arcade-page.js`. No new settings, dependencies or environment variables.
