## The problem

Poker odds are usually taught as a table to memorise: a flush draw is 9 outs, multiply by 2 or 4, compare to the pot. Players who learn it that way still freeze at a real table, because real hands don't arrive labelled. You don't know what your opponents hold, some of your "outs" only pair the board, and the price changes with every bet and caller. Most trainers either show you the answer or quiz you on abstract numbers, so the habit never forms.

## What I built

A practice table that deals realistic hands and asks for the same three numbers a good player works out in their head:

1. **Outs:** how many unseen cards improve your hand.
2. **Equity:** your chance to win, using the rule of 2 and 4.
3. **Equity needed:** the call divided by the final pot.

Then you fold or call. Feedback shows the right answer for each step, every out card grouped by the hand it makes, the cards that look like outs but aren't (and why), and, once the opponents' cards turn over, which outs would really have won.

**River hands.** With all five cards out there are no outs left, so the question changes: which hands beat you? The app counts every one of the 990 hands an opponent could hold, groups the ones that beat you ("a flush: any two ♥", "a straight: J-9 or 9-6"), and turns that into your odds of winning, multiplied once for each opponent. Everyone checks to you; you check, bet for value or bluff, and pick a size. Feedback shows how often each size must work as a bluff and what a caller needs.

**Play: a whole hand.** One hand from the blinds to the river against computer opponents. On every street you type your odds of winning first; the buttons unlock once you have. Then you fold, check, call, bet or raise in turn. After each choice you see your real odds, how close you were, your out cards, whether the play was right and why, and the next card is dealt for the same hand. The opponents are simple bots that play by hand strength with some randomness and the odd bluff. At the end, a table shows every street: what you said, your real odds, your play and the right play.

**Table: a real-looking game.** A 6-max table drawn the way a player sees it: an oval felt, five computer opponents in their seats with face-down cards, bet chips in front of them, the pot and board in the middle and your cards at the bottom. The bots act one at a time, the button moves every hand, and stacks carry over (a busted player rebuys). You fold, call, check, bet or raise with Min, ½ pot, Pot, All-in presets or a slider. Your odds of winning sit by your cards on every street, from the blinds to the river, and update when someone folds. Nothing is graded: it's the step from the trainer to a real table.

**Four levels:**

| Level | How it works |
|---|---|
| Beginner | A guided lesson on every hand, heads-up, with every card face-up. Pick the winning cards with rank and suit buttons, work out the chance and the price step by step, then decide. On the river: tap the kinds of hand that beat you. |
| Middler | Opponents' cards are hidden. You enter all three numbers yourself, with hints. 1–4 opponents. |
| Advanced | Same, in dollars, with up to 5 opponents. |
| Expert | Up to 6 opponents, no hints, 30 seconds per decision (time's up counts as a fold), tighter grading. |

Each level mixes flop, turn and river hands, or you can pick one street. Alongside the table: a pot-odds speed drill (including river bluffs: how often must your opponent fold for you to win?), an outs-to-percent drill, a cheat sheet and in-app documentation. Stats and streaks are saved in the browser.

## Key decisions

- **Grade on what you can see.** On the hidden levels, outs are only the cards that improve your own hand. Cards that only pair the board don't count, and weaker pairs that a higher board card could beat are shown separately: either count is accepted. You're never marked wrong for not knowing an opponent's hidden cards; the real result is shown afterwards for learning only.
- **The rule and the exact answer must agree.** Players use the quick rule (outs × 2 or × 4), not a solver. The generator only deals hands where the rule and the exact equity lead to the same decision, so applying the rule correctly is never marked wrong.
- **Balanced answers.** Each hand picks its answer first (call about 45%, fold 45%, too close to matter 10%) and then sizes the bet to fit. Early versions dealt mostly folds, which trained people to fold every flop.
- **Your odds are always on screen in the trainer.** Your chance of winning sits in the middle of the table and above the Fold / Call buttons. The equity you need is left for you to work out. In Play mode it's the other way round: you calculate your odds on every street before you act, and see them only after.
- **River odds by counting hands, not outs.** On the river the app enumerates all 990 hands an opponent could hold and describes the ones that beat you in the shortest true terms: "any 7" only when every hand holding a 7 wins, exact cards for straight flushes. Bets are graded on simple lines (value at 60%, big bets above 80%, bluff only heads-up below 25%).
- **Preflop graded against an average hand.** Before the flop there are no outs, so Play compares your two cards with an average hand against the same number of players, rather than with the price of the call.
- **Grade on the numbers you see.** Odds and prices are rounded to the whole percent shown before grading, so a 55% line is never judged against a hidden 54.5%.
- **Mobile-first, then laptop.** The redesign started from a phone layout (bottom tabs, action bar in the thumb zone, bottom sheets) and adds a two-column layout from 1024px: the table on the left, your answers and feedback on the right.
- **Plain language for first-time learners.** No jargon without a glossary entry; every explanation says which cards and why.

## Architecture

- A static Next.js export: no server, no database. The whole app is HTML and JavaScript served from a CDN.
- `lib/poker.ts` holds the engine: a 5–7 card hand evaluator, exact equity by enumerating every remaining card, outs detection, and the hand generator that sets up the table, positions, blinds and betting so the action closes on you.
- `lib/poker.ts` also counts river hands: every two-card hand an opponent could hold, how many beat you, and the groups they fall into.
- `lib/game.ts` runs whole hands: blinds, betting rounds with raises and all-ins, showdowns and split pots, Monte Carlo equity, the bots, and the grading of each decision and each odds estimate.
- `lib/levels.ts` describes each level as data: table sizes, streets, money units, hints, timer and grading tolerances.
- React components render the table (seats, dealer button, board, pot, action log), the guided Beginner lesson, the quiz for the other levels, river hands, Play, the Table, the drills, the cheat sheet and the documentation. A small design-token stylesheet drives light and dark themes; fonts are self-hosted at build time.
- Hosted as a free static Railway Website; every push to `main` deploys automatically.

## Testing

An engine test script (`npm run test:engine`) runs 77 checks:

- Hand rankings and the frequency of each 7-card hand category against known values.
- Known draws give the right outs: flush draw 9, open-ended straight draw 8, pocket pair to a set 2, two overcards 6.
- Visible-outs rules on paired and unpaired boards, including weaker pairs counted and strict counts.
- Every level's generator: answers stay balanced between call and fold, the rule and exact answer agree on every decision, and the number of opponents in the hand matches the number picked.
- River hands: a quads board ties all 990 hands, a royal flush beats them all, verdicts at the value, check and bluff lines, and group descriptions ("any 9" only when it's true).
- Full hands: 400 simulated games with random choices all finish, chips always add up, no stack goes negative, and every street is reached; equity matches known results (AA vs KK ≈ 82%).
- Table mode: names, button and stacks carry from hand to hand, a busted player rebuys, and 30 hands in a row at one table all finish with the chips adding up.

## What it enables

A beginner can go from never having counted an out to pricing multiway calls under a clock and playing whole hands street by street, practising the exact routine a strong player uses at the table, with feedback that explains every mistake instead of just marking it.
