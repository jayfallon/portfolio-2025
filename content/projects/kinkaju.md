## The problem

Quick-service kiosks are built for fixed menus: pick a burger, pick a size, add fries. Soft serve that's layered to order doesn't fit that model. The order of the layers matters, the same flavor can appear twice, ice cream and sorbet never share a cup, and what you're allowed to add depends on the size. Customers who find a combination they love have no way to get it back next time short of remembering it, and a kiosk that shows every choice at once overwhelms people who just want to see what's on offer.

## What I built

A touchscreen kiosk, a staff screen and an admin, all in one Next.js app.

**Browse first, order when ready.** After signing in (or continuing as a guest) the customer sees the catalog: one page each for flavors, swirls and toppings, three to a row, each drawn in a clear half pint. Nothing asks them to start an order until they tap something.

**Build it one step at a time.** Size, then the first flavor, the second flavor, a swirl and a topping. Each step moves on by itself once it's full. A picture of the cup at the top of the screen updates with every pick: flavors stacked in the order chosen, a ribbon for each swirl, each topping's pieces scattered through. After adding it, the customer goes to checkout or orders something else.

**Sizes and limits:**

| Size | Price | Flavors | Swirls | Toppings |
|---|---|---|---|---|
| ½ pint | $4.99 | 1–2 | up to 1 | up to 1 |
| Pint | $8.99 | 1–4 | up to 2 | up to 2 |
| Quart | $15.99 | 1–6 | up to 3 | up to 3 |

**Creations.** Every distinct cup is stored once, keyed by its exact picks in order. Customers can name a creation, keep it private or share it on the menu under their name, and reorder it in one tap. Signed-in customers see their usual, something made for their taste (built from what they order most) and something new to try; guests see what's popular.

**Drinks.** Espresso drinks hot, iced and blended, Harney & Sons teas and house sodas, each with sizes, a milk choice and extras. Each drink is drawn in flat layers in the vessel it's served in, like a coffee poster: a small cup for one-shot drinks, a mug for milk drinks and teas, a tall glass with ice for iced drinks.

**Loyalty and messages.** Points on every signed-in order, three levels that earn faster, rewards (money off, a free half pint, a free pint) spent at checkout, and deals by level, product or size. In-product messages tell the customer how close they are to a reward, suggest upsizing when it's a better deal, and offer something to go with the order. Managers can write their own.

**Behind the counter.** A live order queue with in-progress, ready and picked-up states, printable tickets, honey-gold cup labels that read "MADE FOR" and the customer's name, and a ready text to the customer (simulated in the demo).

**Admin.** Products with their sizes, steps and per-size limits; options and stock; categories; loyalty levels, rewards and deals; messages; and staff accounts.

## Key decisions

- **A creation is the unit, not a product.** A cup's identity is its product, size and every pick in order. Storing each distinct combination once makes "your usual", sharing, reordering and popularity all simple lookups instead of guesses.
- **Show the product, not a form.** Every flavor, swirl, topping and drink is drawn in CSS, so the customer sees their cup change as they choose and sees the same picture at checkout and on the receipt. There are no photos to shoot or keep in sync with the menu.
- **One choice per screen.** Flavors are picked one at a time and steps advance on their own. On a touchscreen this is faster than a dense form and never shows a choice that isn't allowed for the size.
- **Prices come from the server.** The browser sends only picks. Prices, deals, rewards and stock are recalculated on the server for every cart and again when the order is placed, and a reward's points are re-checked inside the same database transaction that spends them.
- **Ice cream and sorbet are separate products.** They have separate flavor lists and never mix in one cup, which matches how the machines are actually loaded.
- **Phone and PIN, no passwords.** Customers sign in with a phone number and a four-digit PIN on a large keypad; guests can order without an account at any point.
- **Built for touch.** Every tap target is at least 64px, grids are three across, and the kiosk clears itself for the next customer after an order.

## Architecture

- Next.js 16 App Router with Cache Components: catalog pages are server-rendered, and everything that reads the session or the cart sits behind its own Suspense boundary.
- Server actions handle pricing, orders, saving creations, staff updates and every admin change. There's no separate API.
- PostgreSQL with Drizzle ORM. The schema covers products, sizes, steps and per-size limits; option groups and options; creations and their picks; orders, order items and deals; points ledger, levels and rewards; messages; and users. Migrations run on every start.
- Better Auth handles customers (phone number and PIN) and staff and admins (email and password, with roles).
- The menu lives in a single `catalog.json`. A seed script loads it into an empty database, so a fresh deploy comes up with the full menu.
- The drawings are plain React and CSS: `drink-art.ts` describes each drink's vessel and layers, `topping-art.ts` each swirl's color and each topping's pieces, and `item-art.ts` turns a product and its picks into one picture, used live while ordering, at checkout and on the receipt.
- Styling is HeroUI components with Tailwind CSS and a small set of brand tokens (honey, cocoa, cream), with Outfit and DM Mono self-hosted through next/font.
- Postgres runs in Docker locally. The app and database are hosted on Railway, and every push to `main` deploys automatically.

## What it enables

A shop can offer a nearly unlimited menu without a confusing screen: customers browse first, build a cup they can see, name it, and get it back next time in one tap, while staff get clear tickets and labels and managers change the menu without touching code.
