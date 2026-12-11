# UPDATE 268 (update 267 + NEIGHBOR RUSH scoring: 1 point per correct answer)

## NEIGHBOR RUSH
- **Every correct neighbour now scores exactly 1 point** (it was 2 points per neighbour, plus a round-winner bonus of 5 points for the viewer who found the most). A viewer's score for a round is now simply the number of neighbours they were first to name.
- The extra round-winner bonus is removed. The viewer who found the most is still shown as the round winner, but gets no bonus points.
- The "Round-winner bonus" setting under Scoring & fairness is no longer used by this game (label says so); the rules text now says "scores 1 point".
- Changed: `server/arcade/games/pack-geo.js` only. Everything else is exactly update 267.
