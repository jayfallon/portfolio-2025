## The problem

Airline prices change all the time, but the booking sites that show them still work like a catalog: pick a date, get a price, take it or leave it. The customer can't see why the price is what it is, can't hold it while they make up their mind and can't tell the airline what they'd pay. Comparing trips means juggling browser tabs, and the extras (a seat, a bag, a transfer) only show up at the end, when the total jumps. Goosebumps Airways asks what booking looks like if seats are treated like a market, and the price, the reasons behind it and the alternatives are visible from the start.

## What I built

A booking site, a checkout and the pricing engine behind them, in one Next.js app, for a small airline flying Houston, Fort Lauderdale and Havana.

**One screen to book.** The search form, the fares by day, the flights, ticket choices, extras and the comparison all live on one page whose state is the URL, so any search or comparison can be shared or reloaded. Book it, Option it and Bid on it are tabs on the search form. One way, return and multi-city (up to three flights) all work the same way.

**Fares by day.** A strip under the search shows the lowest fare on each day around the chosen date, drawn as bumps: the bigger the bump, the higher the fare. Tap a day, or drag across several to see their flights together. Clicking the date field opens a page-wide calendar of the next 60 days with each day's lowest fare and the cheapest day marked.

**Tickets and extras.** Three tickets, each with its rules in data: Cooked Goose ("Once it's done, it's done"), Loose Goose (change or refund it, for a fee) and Golden Goose (Premium, with two free changes, a full refund, and a Premium seat, bag and meal included). Extras are a checked bag, a meal, an airport transfer at either end and two levels of travel insurance, and each seat zone has its own price.

**Three trips, side by side.** Every flight chosen goes into one of three trips. A bar along the bottom shows each trip's all-in total, live, and opens a comparison where each trip is a ticket: flights above the perforation, money below, lined up across the cards so the prices read straight across. Each card says whether it's the lowest price, the same or how much more, and breaks the total into fares, taxes and extras for the whole group. Choose one flight and the airline fills the other two slots with its own suggestions (the cheapest nearby dates, the same days at another time, the emptiest plane nearby). Turn one down and it suggests another, never the same trip twice.

**Checkout with real seats.** Continuing holds a seat for every passenger on every flight, for 15 minutes on the demo clock. The customer picks seats on a seat map (a chosen seat costs its zone's price; a seat the airline picked is free), enters each passenger's details on a card designed like a boarding pass and pays with a demo card. If the price moved while they were deciding, nothing is charged: they see the new total and pay that. Guests can check out and keep their trips when they later create an account.

**Boarding passes.** Each booking gets a reference and a trip page with every passenger's pass, the gate (posted shortly before departure), boarding time and bag drop closing time, plus a phone-sized pass with a barcode.

**Option it.** An option is the right to one seat on one flight at today's fare. The fee starts at $50 and rises as the plane fills. Buying one sets the seats aside, so they count as taken and push the fare up for everyone else. Each option shows what it's worth now: today's fare minus the locked one. Using it opens the normal checkout at the locked fare, or at today's fare if that has fallen below it, with the fee shown as paid. If the customer leaves checkout, the seats go back to the option. If they don't use it in time, it ends 24 hours before departure and the seats go back on sale. When a customer is torn between trips, the comparison offers to lock the fare on the one they've chosen and decide later.

**The demo clock.** The whole airline runs on a clock the presenter controls. Moving it forward adds flights to the 150-day schedule, departs the ones that left, and lets simulated background demand buy seats, so planes fill and fares climb on screen. Seat holds and options expire on the same clock.

**English and Spanish.** The language is in the URL. Every string, including the airline's own data (city names, extras, seat zones), has both languages, and prices, dates and times are formatted per language, with times shown in each airport's local zone.

## Key decisions

- **Every number is data.** Routes, schedules, aircraft and seat layouts, fare curves, seasons, ticket rules, extras, taxes and the option fee curve live in seed files loaded into the database. The pricing engine only reads them, so the airline's commercial rules can change without touching code.
- **A fare is a formula you can see.** Today's fare is the route's starting fare times three multipliers: how full the plane is, how many days until it leaves and the season at the origin. A command-line tool prints any day's fares and the multipliers behind them, which made tuning the curves quick.
- **Taxes follow the route.** US security and facility fees, US arrival and customs fees and Havana's departure tax each apply by direction and country, and percentage taxes are worked out on the fare actually charged (including a locked one).
- **One clock, never the system time.** Every price, hold, expiry and countdown reads the demo clock, so a presenter can tell the whole story (buy an option, jump ahead, watch it gain value) in a few minutes.
- **The URL is the state.** The search, the active trip, the flights in each trip, extras and turned-down suggestions are all query parameters, so the back button, reloads and shared links all work, and server components render the whole screen from the URL.
- **Prices come from the server, twice.** The browser sends only choices. The trip is repriced when checkout opens and again inside the transaction that books it; if the total differs from what the customer saw, the booking stops and shows the new price.
- **A seat is sold once.** Holding, optioning and selling seats happen in database transactions with row locks (`FOR UPDATE SKIP LOCKED`), and a unique constraint on flight and seat backs it up. Holds and options that run out are released on the demo clock.
- **Options are seats, not promises.** An optioned seat is a real seat with its own status, so options raise load factor and fares like any sale, and using one moves the same seats into checkout.
- **One component library.** Every control is a HeroUI component (tabs, toggle groups, date pickers, calendars, selects, buttons), styled to the brand rather than replaced with plain HTML.

## Architecture

- Next.js 16 App Router with Cache Components: the booking screen, checkout, trips and options are server components, with everything that reads the session behind its own Suspense boundary.
- Server actions start checkout, choose seats, save passengers, pay, buy options and use them. There's no separate API apart from the live-data proxy.
- PostgreSQL with Drizzle ORM. The schema covers airports, routes, aircraft and seat layouts; flights and every seat on them; the pricing catalog (curves, seasons, ticket types, packages, extras, taxes); checkouts, bookings, passengers and booked seats; option orders and options; and the demo clock. Migrations and the seed run on every deploy.
- The pricing engine (`src/lib/pricing`) is pure TypeScript: fares, option fees, taxes and itemised quotes per passenger, with no database calls, so it's covered by unit tests.
- ElectricSQL streams seat counts and the demo clock to the browser, so open pages reprice when someone else buys. The browser never talks to Electric directly: a server proxy checks the session and fixes the table, rows and columns of every feed.
- Better Auth handles accounts, guest (anonymous) sessions that carry their trips and options over on sign-up, and roles for the airline's Control Tower.
- next-intl for routing and messages in English and Spanish; database text is stored with both languages and picked per request.
- Styling is HeroUI with Tailwind CSS and the brand's tokens (Goose Blue, Thin Air, Feather, Night and Beak orange as the accent), with the route globe and fare strip drawn in SVG.
- Vitest unit tests cover the pricing engine, schedules, seat layouts, trip state and recommendations.
- Postgres and Electric run in Docker locally. The app, database and Electric are hosted on Railway, and every push to `main` deploys automatically.

## Still to come

Bidding, with the airline answering bids and counteroffers from a Control Tower; an account area for trips, options and bids; The Pond, a market where customers buy and sell options from each other; and a scripted demo run with simulated buyers.

## What it enables

A customer sees why a fare is what it is, compares real alternatives on one screen, and can lock a price instead of gambling on it, while the airline changes its whole commercial model (curves, seasons, fees and taxes) as data and watches the effect play out on a clock it controls.
