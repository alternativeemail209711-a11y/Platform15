# UPDATE 316 (update 315 + grid lifted slightly in SUJIKEN, FUTOSHIKI, HITORI)

The grid of the three logic-grid games sat low on the screen, so the bottom rows could be hidden behind the TikTok chat during a live session.
Now the whole puzzle block (command line, pills, hint and grid) sits about 32 px higher (about 22 px on screens shorter than 960 px), which leaves free space below the grid.

- Changed: one rule in `server/arcade/public/arcade.css` (`.lgWrap{ margin-bottom: 64px }`, `44px` on short screens). The stage centres its content, so a bottom margin of M moves the grid up by about M / 2. To move it more or less, change those two numbers (0 = the old position).
- Nothing else changed. No new files, dependencies or settings.
