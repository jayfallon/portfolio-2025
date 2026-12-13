## The problem

Poker odds are usually taught as a table to memorise: a flush draw is 9 outs, multiply by 2 or 4, compare to the pot. Players who learn it that way still freeze at a real table, because real hands don't arrive labelled. You don't know what your opponents hold, some of your "outs" only pair the board, and the price changes with every bet and caller. Most trainers either show you the answer or quiz you on abstract numbers, so the habit never forms.

## What I built

A practice table that deals realistic hands and asks for the same three numbers a good player works out in their head:

1. **Outs:** how many unseen cards improve your hand.
2. **Equity:** your chance to win, using the rule of 2 and 4.
3. **Equity needed:** the call divided by the final pot.

Then you fold or call. Feedback shows the right answer for each step, every out card grouped by the hand it makes, the cards that look like outs but aren't (and why), and, once the opponents' cards turn over, which outs would really have won.

**Four levels:**

| Level | How it works |
|---|---|
| Beginner | A guided lesson on every hand, heads-up, with every card face-up. Tap the cards that win, see the chance as a picture of the deck, the price as a picture of the pot. |
| Middler | Opponents' cards are hidden. You enter all three numbers yourself, with hints. 1–4 opponents. |
| Advanced | Same, in dollars, with up to 5 opponents. |
| Expert | Up to 6 opponents, no hints, against the clock, tighter grading. |

Alongside the table: a pot-odds speed drill (including river bluffs: how often must your opponent fold for you to win?), an outs-to-percent drill, a cheat sheet and in-app documentation. Stats and streaks are saved in the browser.

## Key decisions

- **Grade on what you can see.** On the hidden levels, outs are only the cards that improve your own hand. Cards that only pair the board don't count, and weaker pairs that a higher board card could beat are shown separately: either count is accepted. You're never marked wrong for not knowing an opponent's hidden cards; the real result is shown afterwards for learning only.
- **The rule and the exact answer must agree.** Players use the quick rule (outs × 2 or × 4), not a solver. The generator only deals hands where the rule and the exact equity lead to the same decision, so applying the rule correctly is never marked wrong.
- **Balanced answers.** Each hand picks its answer first (call about 45%, fold 45%, too close to matter 10%) and then sizes the bet to fit. Early versions dealt mostly folds, which trained people to fold every flop.
- **Your odds are always on screen.** Your chance of winning sits in the middle of the table and above the Fold / Call buttons. The equity you need is left for you to work out.
- **Plain language for first-time learners.** No jargon without a glossary entry; every explanation says which cards and why.

## Architecture

- A static Next.js export: no server, no database. The whole app is HTML and JavaScript served from a CDN.
- `lib/poker.ts` holds the engine: a 5–7 card hand evaluator, exact equity by enumerating every remaining card, outs detection, and the hand generator that sets up the table, positions, blinds and betting so the action closes on you.
- `lib/levels.ts` describes each level as data: table sizes, streets, money units, hints, timer and grading tolerances.
- React components render the oval table with seats, dealer button, chips and action, the guided Beginner lesson, the quiz for the other levels, the drills, the cheat sheet and the documentation.
- Hosted as a free static Railway Website; every push to `main` deploys automatically.

## Testing

An engine test script (`npm run test:engine`) runs 52 checks:

- Hand rankings and the frequency of each 7-card hand category against known values.
- Known draws give the right outs: flush draw 9, open-ended straight draw 8, pocket pair to a set 2, two overcards 6.
- Visible-outs rules on paired and unpaired boards, including weaker pairs counted and strict counts.
- Every level's generator: answers stay balanced between call and fold, the rule and exact answer agree on every decision, and the number of opponents in the hand matches the number picked.

## What it enables

A beginner can go from never having counted an out to pricing multiway calls under a clock, practising the exact routine a strong player uses at the table, with feedback that explains every mistake instead of just marking it.
