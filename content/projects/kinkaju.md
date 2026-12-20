## The problem

Quick-service kiosks are built for fixed menus: pick a burger, pick a size, add fries. Soft serve that's layered to order doesn't fit that model. The order of the layers matters, the same flavor can appear twice, ice cream and sorbet never share a cup, and what you're allowed to add depends on the size. Customers who find a combination they love have no way to get it back next time short of remembering it, and a kiosk that shows every choice at once overwhelms people who just want to see what's on offer.

## What I built

A touchscreen kiosk, a staff screen and an admin, all in one Next.js app.

**Browse first, order when ready.** After signing in (or continuing as a guest) the customer sees the catalog: one page each for flavors, swirls and toppings, three to a row, each drawn in a clear half pint. Nothing asks them to start an order until they tap something. A tap opens a panel with the drawing, the description and every size with its price; the customer sets how many and starts there. Swirls and toppings aren't sold on their own: their panel has the description and a link to the flavors.

**Build it one step at a time.** Size, then flavors one at a time, then toppings, then swirls. A bar fixed at the bottom of the screen shows the step ("Step 2 of 3") and the one way on: Done, Next or Skip. Nothing moves on by itself, so a stray tap never skips a step. A picture of the cup at the top of the screen updates with every pick: flavors stacked in the order chosen, a ribbon for each swirl, each topping's pieces scattered through. After adding it, the customer names it if they like, then goes to checkout or orders something else.

**Kinkajú originals.** Nine house pints (Honey Bear, Night Shift, Tres Dulces and more) have their own page before the flavors. They're ordered exactly as the shop made them: pints only, with no changes, in the builder or in the cart.

**Sizes and limits:**

| Size | Price | Flavors | Swirls | Toppings |
|---|---|---|---|---|
| ½ pint | $4.99 | 1–2 | up to 1 | up to 1 |
| Pint | $8.99 | 1–4 | up to 2 | up to 2 |
| Quart | $15.99 | 1–6 | up to 3 | up to 3 |

**Creations.** Every distinct cup is stored once, keyed by its exact picks in order. Customers can name a creation, keep it private or share it on the menu under their name, and reorder it in one tap. Signed-in customers see their usual, something made for their taste (built from what they order most) and something new to try; guests see what's popular. A returning member who signs in with their PIN is welcomed back with their usual, ready to order in one tap.

**Drinks.** Espresso drinks hot, iced and blended, Harney & Sons teas and house sodas, each with sizes, a milk choice and extras. Every espresso drink starts with a choice of three roasts, each from a named grower. Each drink is drawn in flat layers in the vessel it's served in, like a coffee poster: a small cup for one-shot drinks, a mug for milk drinks and teas, a tall glass with ice for iced drinks.

**Ordering for a group.** Coffee for five people is one flow, not five. The customer sets the count in the panel and builds the first drink. Then they choose: make the rest the same as the first, or customize each, with every other drink starting blank and going through each step ("Latte 2 of 3"). Every item can carry a "Made for" name, printed on the receipt, the staff ticket and the cup label. In the cart, any line can be edited or deleted.

**Kinkajú Club (loyalty).** Honey is the club's currency: 100 Honey is $1. Members earn Honey on every dollar paid, faster as they move up three tiers (Cub, Climber, Canopy) by yearly spend, and spend it at checkout like cash. Members see Honey prices on the menu and their recent activity on their account, along with a demo Apple Wallet card showing their tier, Honey and a QR code; new members see the card right after they join. New members get welcome Honey. A guest who joins right after paying keeps the Honey from that order. A half pint is free on the member's birthday. Honey expires after a year without a purchase, with a text warning a month before.

**Club Collection.** Kinkajú mugs, hats and T-shirts can't be bought with cash or Honey; members earn each one once when their lifetime spend reaches its milestone. The receipt announces it, the account page shows what's waiting and how far the next one is, and the member adds it to any order for $0.00.

**Creation codes.** Every saved creation gets a short code (like SWOON-27) that anyone can type on the kiosk to order that exact cup. "Have a code?" is the first tile in Ice Cream and the coffee categories. When someone orders another member's creation, the creator earns Honey, and the ticket and label read "Recipe by" with their name.

**Deals and messages.** Deals by category, product or size come off automatically at checkout. In-product messages suggest upsizing when it's a better deal, show how much Honey an order earns (a guest is asked to sign in or join), and offer something to go with the order. Managers can write their own.

**Goosebumps Airways partnership.** Kinkajú shops sit past security at the airports Goosebumps flies from, so the kiosk has a Goosebumps tab with the airline's cold boxes, Islander snack boxes and sandwiches, sweets and drinks at the same prices as on board. The menu comes from Goosebumps itself: names, prices, pictures and allergens are fetched every night and again the moment the airline changes them, and staff only enter the morning's delivery. A Club member who flies with Goosebumps taps "Link your Goosebumps account"; Goosebumps emails them, they confirm on the airline's site, and the kiosk picks it up while they wait. At checkout a linked member sees their Feathers and pays part of the order with them, 100 Feathers to the dollar, alongside Honey and money. Honey is earned only on the part paid with money, and the receipt shows Feathers as their own line. Refunds give the Feathers back to the member's Goosebumps account. Each month the admin shows the statement from Goosebumps (Feathers used at Kinkajú, which the airline pays for) matched order by order against the kiosk's own records, with anything that doesn't match flagged, next to the boxes delivered, which Kinkajú pays for, and exports both for the accountant.

**Three languages.** English, Spanish or French, picked on the start screen; the kiosk keeps the last one picked until someone changes it. Everything a customer reads is translated, from the menu's descriptions and categories to errors and the receipt, except the names of flavors, toppings, drinks and the originals. The staff screens, tickets, cup labels and admin have their own language switch.

**The receipt.** Items are grouped under "MADE FOR" and each person's name, each with its picture, size and picks. The totals, with sales tax, stay in view at the bottom with the Honey earned (or, for a guest, what they'd have earned and a Join button), Continue ordering, Print and Exit. Printed, it's just the transaction: shop, date, order number, items and totals.

**Sales tax.** Managers enter the rate as parts that add up, the way New York City combines state, city and district taxes. It's charged once per order after deals and the birthday discount. Honey can pay it, but Honey is earned only on the price before tax.

**Behind the counter.** A live order queue with in-progress, ready and picked-up states, printable tickets, honey-gold cup labels that read "MADE FOR" and the customer's name (with "Recipe by" for a shared creation, and a gold seal for Canopy members), and a ready text to the customer (simulated in the demo). With auto-print on, each new order's ticket and labels print as it arrives, once, one print at a time.

**Admin.** Products with their sizes, steps and per-size limits; options and stock; categories; Club settings and deals; the Club Collection; messages; sales tax; staff accounts; and Goosebumps: the monthly statement, the share Kinkajú pays per box, and fetching the menu on demand.

## Key decisions

- **A creation is the unit, not a product.** A cup's identity is its product, size and every pick in order. Storing each distinct combination once makes "your usual", sharing, reordering and popularity all simple lookups instead of guesses.
- **Show the product, not a form.** Every flavor, swirl, topping and drink is drawn in CSS, so the customer sees their cup change as they choose and sees the same picture at checkout and on the receipt. There are no photos to shoot or keep in sync with the menu.
- **One choice per screen, and the customer moves on.** Flavors are picked one at a time, and a permanent bottom bar with the step count and Done or Skip is the only way forward. On a touchscreen this is faster than a dense form, never shows a choice that isn't allowed for the size, and never skips a step on a stray tap.
- **Item names stay as they are.** Translation covers every word around the menu but not flavor, topping or drink names.
- **Prices come from the server.** The browser sends only picks. Prices, deals, tax, Honey and stock are recalculated on the server for every cart and again when the order is placed, and the Honey being spent is re-checked inside the same database transaction that spends it.
- **Ice cream and sorbet are separate products.** They have separate flavor lists and never mix in one cup, which matches how the machines are actually loaded.
- **No Feathers left in limbo.** Feathers are held at Goosebumps for the exact order number, the order is saved, and then they're captured. If anything fails after the hold, the Feathers are released or refunded on the spot, so nothing is left held when the kiosk resets for the next customer. Every request to Goosebumps is signed and carries an idempotency key, so a retry after a lost answer never spends Feathers twice.
- **The kiosk asks; Goosebumps never has to call in.** Notices from the airline (a member unlinked, an account deleted, the menu changed) are fetched every minute, so the kiosk needs nothing open to the internet. Only the link's id is stored, never a Goosebumps password or token.
- **Phone and PIN, no passwords.** Customers sign in with a phone number and a four-digit PIN on a large keypad; guests can order without an account at any point.
- **Built for touch.** Every tap target is at least 64px, grids are three across, every page fits an iPad in portrait, and an Exit at the bottom of every page returns to the start. The kiosk clears itself for the next customer after an order, or after a minute without a tap and a 15-second "Still there?" countdown. Sign-out happens on the server at the end of every visit, so the next person at the kiosk never sees the last one's account, and a receipt opens only for the visit that placed the order, never by guessing its number.
- **One component library, enforced.** Every control is a HeroUI component, never a plain HTML button, input or select. A test scans the source and fails if one slips in.

## Architecture

- Next.js 16 App Router with Cache Components: catalog pages are server-rendered, and everything that reads the session or the cart sits behind its own Suspense boundary.
- Server actions handle pricing, orders, saving creations, staff updates and every admin change. There's no separate API.
- PostgreSQL with Drizzle ORM. The schema covers products, sizes, steps and per-size limits; option groups and options; creations and their picks; orders, order items and deals; tax rates; the Honey ledger, Club settings, Club Collection awards and members' birthdays; messages; and users. Migrations run on every start.
- The Goosebumps partner API is called from the server only, every request signed with HMAC-SHA256 using Kinkajú's partner key (Node's crypto, no SDK). `goosebumps-api.ts` is the client, `goosebumps-pay.ts` holds, captures and gives back Feathers around an order, `goosebumps-sync.ts` fetches notices and the menu (with its ETag) from the same startup job as Honey expiry, and `goosebumps-statement.ts` builds the month. Without a partner key the kiosk runs the whole flow in demo mode.
- Better Auth handles customers (phone number and PIN) and staff and admins (email and password, with roles).
- Translations are JSON dictionaries (`src/i18n/en.json`, `es.json`, `fr.json`) plus a table of the catalog's own text keyed by its English. The kiosk's language is a cookie read on the server, so pages arrive already in it and server actions answer in it; the staff screens and admin use a second cookie of their own, remembered on each device.
- The menu lives in a single `catalog.json`. A seed script loads it into an empty database, so a fresh deploy comes up with the full menu.
- The drawings are plain React and CSS: `drink-art.ts` describes each drink's vessel and layers, `topping-art.ts` each swirl's color and each topping's pieces, and `item-art.ts` turns a product and its picks into one picture, used live while ordering, at checkout and on the receipt.
- Styling is HeroUI components with Tailwind CSS and a small set of brand tokens (honey, cocoa, cream), with Outfit and DM Mono self-hosted through next/font.
- Honey lives in a ledger: every earn, spend, bonus, creator reward, refund and expiry is an entry, and a balance is their sum. An hourly job started from `instrumentation.ts` sends expiry warnings and expires balances.
- Playwright end-to-end tests cover ordering, groups, cart edits, Honey, the Club Collection, the Wallet card, receipts, the idle reset, languages (kiosk, staff and admin), the staff screen (queue, printing, auto-print), sign-out, the HeroUI-only rule, and the Goosebumps flow end to end against a local Goosebumps: link, pay $13 with 500 Feathers and $8, Honey on the $8 only, and unlink, checked in both databases. Tests that create accounts run only locally; the rest also run against the live site after each deploy.
- Postgres runs in Docker locally. The app and database are hosted on Railway, and every push to `main` deploys automatically.

## What it enables

A shop can offer a nearly unlimited menu without a confusing screen: customers browse first, build a cup they can see, name it, and get it back next time in one tap, while staff get clear tickets and labels and managers change the menu without touching code. And a partner's loyalty points work at the kiosk like its own: an airline passenger links once and pays with Feathers, while the airline's menu and the money between the two companies stay in sync on their own.
