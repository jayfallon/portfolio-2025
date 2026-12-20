## The problem

Goosebumps Airways was built as one airline, but it was meant to be more: a booking and pricing engine where every rule is data, with a website on top. If that's true, a second airline in another country, with another language, currency, fleet and network, should mostly be data and a new look on the same engine, the same database server and the same hosting. If it isn't, the second airline turns into a fork, and every fix has to be made twice. AIRBANDON was built to find out. It's a regional airline in southern Thailand, Thai first and priced in baht, flying ATR 72-600 turboprops out of Surat Thani. It started as a copy of the Goosebumps website and shares all of Goosebumps' services.

## What I built

AIRBANDON (แอร์บ้านดอน, after Ban Don, Surat Thani's old name) is a complete airline site at airbandon.com. Its four ATR 72-600s fly 26 routes between 14 airports in Thailand and Malaysia, 38 flights a day, with fares from ฿890. Its coach line, BUSBANDON, runs to the Koh Phangan ferry.

**Everything Goosebumps does, carried over.** Book it, Option it and Bid on it; The Market, where customers sell options to each other; vacations with hotels, rides and tours; flash sales, Last call and Beat our price!; trips, boarding passes, food ordered ahead, messages and alerts; the chat assistant; the Control Tower and the presenter's panel. None of it was rebuilt. It reads AIRBANDON's data and wears AIRBANDON's brand.

**Thai first.** Thai is the default language, with English beside it. The engine used to store text as English and Spanish; it now stores any of an airline's languages, with English as the fallback, so Goosebumps stayed in English and Spanish while AIRBANDON added Thai. Every city, hotel, ride, tour, menu item and cabin name has both languages, and prices are in baht.

**The Khlong.** Goosebumps' loyalty program, The Flock, became The Khlong (โขลง, a herd of elephants). Its points are Nga (งา, tusks), and its levels are Calf, Tusker and Herd Leader. The ledger, earning and spending rules, partner API and upgrade pricing underneath are the same.

**A fleet with no Premium.** The ATRs have Standard seats and Up front (rows 1 and 2), and no Premium cabin. Rather than add special cases, the site asks which cabins have seats on the plane and shows only those: on the fares, the Control Tower's board and price editor, the takings, the menu, seats and meals, and the ticket list in the contract.

**The Samui triangle as one flight.** BD301 and BD311 fly Surat Thani, Koh Samui, Krabi and back to Surat Thani on the same plane. The engine keeps each leg, and one setting groups the legs under one flight number. Customers see that number on every page, email and boarding pass. A stop reads "stay on board", nobody is offered a change of planes they don't need, and a late leg makes the later legs late too.

**Islands without airports.** Koh Phangan, Koh Tao and Koh Phi Phi are places in their own right, with hotels, tours and rides at three levels: a van or car, then the ferry or a speedboat, timed to each pier's sailings. An island can be reached from more than one airport: Koh Tao from Chumphon or Koh Samui, Koh Phi Phi from Phuket or Krabi. The Vacations page flies to whichever is the shorter trip. When a flight runs late, the engine moves the passenger's boat to the next sailing and tells them.

**Full Moon packages.** One page compares every way to the Full Moon Party on Koh Phangan from Phuket, Krabi and Koh Phi Phi: by air to Surat Thani, or on BUSBANDON, AIRBANDON's own coach line, to Donsak pier. Each way is a boarding pass, with or without a hotel on Haad Rin, for one or two people, there and back or one way. Each pass opens the whole package: a description, a day-by-day timetable of estimated times, the hotel, an optional ฿300 hotel pickup with its pickup window, and the full price before you book. BUSBANDON is a second carrier on the same engine, with its own coaches and logo. The bus pays no airport taxes, and one-way trips are offered only while flights have seats.

**Across the border.** BD191 flies Surat Thani to Betong every morning and on to Penang or Langkawi on alternate days, stopping in Betong for immigration. Malaysia brought its own airport charges and no Thai VAT, all of it settings in the engine.

**The demo story.** The presenter plays seven steps from one panel. Anong in Ranong locks a fare home for Songkran. Benjarat bids on the Samui triangle and takes the airline's counteroffer. The clock jumps, and Anong's option sells on The Market at a profit. A couple book a stay on Koh Phangan on the morning flight to Samui, and a 60-minute delay moves their boat from 10:30 to 1:00 and tells them. The whole run takes a few minutes, and Start again wipes it.

## Key decisions

- **Share, don't copy.** The first plan gave AIRBANDON its own Railway project, its own copy of the engine and its own Postgres. That plan was dropped, because it would have proved nothing: AIRBANDON runs in the Goosebumps project, beside the Goosebumps services.
- **One engine, picked by key.** The booking engine was moved out of the Goosebumps site into its own service, called over HTTP with plain data. Each calling site signs with its own key. A site with its own database setting gets its own connection pool, demo clock, mailer and links, so one running engine serves both airlines without mixing them.
- **Its own database on the same server.** AIRBANDON's bookings live in their own database on the shared Postgres server. The two airlines' rows never meet, Goosebumps' tables are untouched, and resetting AIRBANDON empties only its database.
- **Engine changes are settings, not columns.** Everything the engine learned for AIRBANDON went into settings, never into new columns: more languages, the currency, partner airlines, islands, through flights and islands with several airports. Goosebumps' database needs no migration, and after each engine change Goosebumps is checked to work as before.
- **The site is a copy that's allowed to drift.** AIRBANDON started from the Goosebumps website at one commit and changes freely from there. The engine is pinned by commit, so each site chooses when it takes an engine change. Today 204 of the site's 329 code files are still identical to Goosebumps'; most of the rest is the brand, Thai and the airline's own features.
- **Show only what the plane can sell.** The cabins a fare page or Tower screen offers come from the seats on the plane, so the same code shows three cabins for Goosebumps and two for AIRBANDON.
- **Sharing has one sharp edge.** Electric streams changes from Postgres through a replication slot, and replication slots belong to the whole server, not to one database. Both airlines' Electric services claimed the default slot, and AIRBANDON's restarted in a loop until it was given its own replication stream. That was the only real cost of sharing found.

## Architecture

- Two Next.js 16 sites, goosebumps-airways.com and airbandon.com, each in its own repo and running as its own Railway service in one Railway project.
- One booking and pricing engine: a TypeScript service on Node, with `POST /v1/<area>/<function>` and a key per calling site, which picks the database, demo clock and mailer from the key. Its pricing rules are pure TypeScript with no database calls.
- One PostgreSQL server with a database per airline, through Drizzle ORM. Migrations and the seed run before every deploy, and a one-deploy flag resets the data.
- An ElectricSQL service per airline, each following its own database on its own replication stream, for live seat counts, flight status, the clock and bid and option statuses.
- Better Auth for sign-in, next-intl for Thai and English, and HeroUI with Tailwind CSS in AIRBANDON's colors, with the route map, the fare strip, the fleet drawing and the charts drawn in SVG.
- Mail through the same Resend account, from AIRBANDON's own verified domain. airbandon.com runs through Cloudflare to Railway, and every push to `main` deploys.
- Tests: Vitest for the engine's rules and services (including through flights and island rides) and for the site, plus a crawl of every page in Thai and English, signed out, as a passenger and as the Control Tower.

## What it enables

The theory held. A new airline in a new country spun up quickly, cost one more site, one more database and one more Electric service, and changed nothing about how Goosebumps runs. The engine, the database server, the mail and the hosting are shared, and every engine improvement AIRBANDON needed (Thai, baht, through flights, islands) is now there for Goosebumps too. A third airline would start where AIRBANDON did: copy the site, write the data, choose the look.
