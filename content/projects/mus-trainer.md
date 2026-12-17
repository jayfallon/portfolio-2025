## The problem

Mus is learned at the table, by watching. The rules are short, but the hand is four contests at once, the rankings change with the rule set (with 8 kings a 3 is a king), ties depend on where you sit, and the scoring mixes bets, declined bets and bonus points. Beginners can't tell why they lost a lance, and nobody tells them when to accept a bet.

## What I built

A trainer that teaches Mus the way the Hold'em Odds Trainer teaches poker: deal realistic hands and ask for the numbers a good player works out in their head.

1. **A quick count:** your kings, your aces, what your pares are worth, or your points.
2. **Your odds:** your team's chance to win the lance.
3. **Odds needed:** (bet − deje) ÷ (2 × bet). Envido 2 needs 25%.

Then quiero or no quiero. Feedback shows the exact odds, the cheat-sheet row, everyone's cards, who really won and why, and how many points accepting was worth on average.

**Beginner** is a face-up lesson: tap who wins grande, chica, pares and juego, who has pares and juego, count your points, and add up the score. **Play** deals whole hands against bots, asking for your odds before every lance. **Table** is a game to 40 laid out like a real table. **Drills** practise the price, juego points and who wins.

## Key decisions

- **A bet means a good hand.** Treating a bettor as holding any hand made accepting a plain envido in grande right almost every time: the wrong lesson. The trainer reads a bet as a hand that wins the lance at least 60% of the time, and the cheat sheet has a second set of tables for facing a bet.
- **A cheat sheet instead of a rule of thumb.** Mus has no "rule of 2 and 4", so the app builds one: tables of your team's chance in each lance, by a simple feature of your hand (top cards, lowest cards, pares, juego, points) and your seat or what the others declared. 3 million simulated deals per table.
- **The table and the exact answer must agree.** Hands are only dealt where the cheat sheet and the exact odds lead to the same decision, so using the table correctly is never marked wrong.
- **Odds from what you can see.** Exact odds come from simulating the unseen cards, conditioned on your seat and what the others declared for pares and juego.
- **Both rule sets.** 8 kings and 4 kings everywhere: rankings, points, tables and lessons. A small badge on each 3 and 2 shows what it plays as.
- **Count the bonus points.** In pares and juego, declining hands the bettors their points as well, so accepting is graded on the full average, not the stake alone.

## Architecture

- A static Next.js export: no server, no database.
- `lib/mus.ts`: the deck, both rule sets, lance rankings and the odds simulator.
- `lib/rules.ts` and the generated `lib/tables.ts`: the cheat sheet and the bettor model.
- `lib/game.ts`: a whole hand and a game to 40 (mus and discards, declarations, betting, deje, órdago, counting) and the bots.
- `lib/spot.ts`: trainer hands, balanced between accept, decline and close.
- React components for the lesson, the quiz, Play, the Table, drills, cheat sheet and docs, on the Hold'em app's design tokens.

## Testing

An engine test script (`npm run test:engine`) runs 98 checks: card values in both rule sets, every lance's ranking, ties to the mano, pares and juego order, odds and the price, the shape and order of every cheat-sheet table, trainer hands balanced and agreeing with the table in every level and rule set, 300 simulated hands with discards that keep all 40 cards and add the score up, a full game to 40, and the grading lines.

## What it enables

A newcomer can go from not knowing which hand wins grande to pricing a raise in pares under a clock, and then play whole games with their odds on screen.
