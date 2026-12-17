## The problem

Cribbage is easy to learn and slow to get good at. New players miss points when they count, and nobody can tell them why one discard beats another: the answer depends on 46 possible starters and on a crib whose other two cards you never see. Pegging has the same problem: you only learn what you gave away after it's gone.

## What I built

A trainer in the style of the Hold'em Odds Trainer: deal realistic spots and ask for the numbers a good player works out.

1. **Points now:** what the four you keep are worth before the cut.
2. **Average with the starter:** about 2½ more, more with fives and close cards.
3. **The crib:** what your two cards are worth to it, from the crib table.

Then throw. Feedback ranks all 15 throws by hand average plus or minus the crib, and says in a sentence why the best one wins. Pegging spots work the same way: each card's points now against what the opponent can score back.

**Beginner** teaches counting one category at a time. **Play** is a full game to 121 with every throw and play graded and each hand counted out at the show. **Table** is the game on a pegboard. **Drills** practise counting, pegging points and comparing throws.

## Key decisions

- **Exact where it can be.** The hand average is counted over all 46 starters, not estimated.
- **A crib table, made from realistic throws.** The other player's two cards come from a six-card hand where they keep their best four, not from random cards; the result matches the published discard tables closely (a pair of fives is worth about 8.8, king–ten about 3.1).
- **Explain, don't just grade.** Counts list every fifteen, pair and run; discards and pegging plays say how much the better choice gains and where it comes from.
- **Pegging risk from what you can see.** "What they score back" averages their best reply over the hands they could hold from the unseen cards.
- **The computer player uses the same math** it grades you by, without seeing your cards.

## Architecture

- A static Next.js export: no server, no database.
- `lib/crib.ts`: counting, pegging points, discard averages and pegging risk.
- `lib/cribTable.ts`: the generated crib table.
- `lib/game.ts`: a whole game to 121 and the computer player.
- `lib/spot.ts` and `lib/explain.ts`: trainer spots and the explanations.
- React components for the lesson, the trainer, Play and Table, drills, cheat sheet and docs, on the shared design tokens.

## Testing

An engine test script (`npm run test:engine`) checks famous hands and the flush and nobs rules, every pegging score, the discard averages against a direct count, the crib table, pegging choices and trainer spots, and plays 300 whole games between bots that must finish at exactly 121 with every point accounted for.

## What it enables

A newcomer can go from counting a hand slowly to choosing discards and pegging plays under a clock, and then play whole games with a coach at their shoulder.
