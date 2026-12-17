## The problem

Airline prices change all the time, but the booking sites that show them still work like a catalog: pick a date, get a price, take it or leave it. The customer can't see why the price is what it is, can't hold it while they make up their mind and can't tell the airline what they'd pay. Comparing trips means juggling browser tabs, and the extras (a seat, a bag, a transfer) only show up at the end, when the total jumps. Goosebumps Airways asks what booking looks like if seats are treated like a market, and the price, the reasons behind it and the alternatives are visible from the start.

## What I built

A full airline in one Next.js app: landing pages, booking, checkout, accounts, a secondary market for options, the airline's own Control Tower and a presenter's panel to run the demo. It flies Fort Lauderdale and Houston, the two hubs, nonstop to 16 islands.

**Landing pages.** Home, Flights, Vacations and a page for each of the 18 places, built from a design handoff. Every number on them comes from the data and the pricing engine: starting fares, the days each route flies, flight times and distances, the time difference, hotel and tour prices, and a vacation's total for two. "Flying from" reprices the whole page and is remembered between pages. A base's own page is priced from the other base.

**One screen to book.** The search, the fares by day, the flights, ticket choices, extras and the comparison all live on one page whose state is the URL, so any search can be shared or reloaded. Book it, Option it and Bid on it are tabs on the search form. One way, return and multi-city all work the same way. The airport picker finds "curacao" with or without the accent and lists nonstops first, then places one stop away.

**Fares by day.** A strip under the search shows the lowest fare on each day around the chosen date, drawn as bumps: the bigger the bump, the higher the fare. Days with no flight say so and can't be picked. A page-wide calendar shows each day's lowest fare, with the cheapest day marked.

**Connections and customs.** Two islands connect through Fort Lauderdale on one ticket, at one price, with at least 90 minutes between flights and 60 more when arriving from abroad to clear customs. If nothing connects that day, it's the next morning's flight, labelled as an overnight stop, never longer. A return trip can have four flights. The route globe draws the trip as one line of orange dots, bent through the hub.

**Tickets and extras.** Three tickets, each with its rules in data: Cooked Goose ("Once it's done, it's done"), Loose Goose (change or refund it, for a fee) and Golden Goose (Premium, with two free changes, a full refund, and a Premium seat, bag and meal). Extras are a checked bag, airport rides at three levels, travel insurance and a seat from any zone.

**Three trips, side by side.** Every flight chosen goes into one of three trips. A bar along the bottom shows each trip's all-in total, live, and opens a comparison where each trip is a ticket, flights above the perforation and money below, lined up so prices read straight across. Choose one flight and the airline fills the other slots with its own suggestions (cheaper nearby dates, another time, the emptiest plane).

**Checkout with real seats.** Checkout opens as a panel over the booking screen and holds a seat for every passenger for 15 minutes on the demo clock. Seats get their own step: a chosen seat costs its zone's price; one the airline picks is free. The buyer gives an email and a demo card. If the price moved while they decided, nothing is charged; they see the new total and pay that. A declined card keeps everything they typed, and the seats stay held.

**Accounts by email.** Paying creates the account; the link in the receipt confirms it. There's no password and no sign-up form. My Nest has trips, options, bids and counteroffers, saved passengers, a data download and account deletion. Deleting removes the person but keeps the sale under a number that can't be traced back. Receipts go out in English or Spanish through Resend.

**Boarding passes and food.** Each booking gets a trip page and a phone-sized pass with a barcode, the gate, boarding time and what each passenger ordered. Food is ordered ahead from a 23-item menu with its rules in data: orders close 24 hours out, hot trays only on flights of two hours or more, a drink and a sweet are cheaper with a tray. Changing an order charges or refunds the difference, and the kitchen gets a list per flight.

**Option it.** An option locks one seat per passenger at today's fare. The fee rises as the plane fills. Optioned seats count as taken, so they push the fare up for everyone else. Each option shows what it's worth now: today's fare minus the locked one. Using it opens checkout at the locked fare. Options end 24 hours before departure, and their seats go back on sale.

**Bid on it.** A passenger names a price for any day in a range, in one or both classes. The airline accepts, rejects or counters with a new price, another class or a choice of flights, which the passenger has 15 minutes to take. Standing rules can answer bids on their own, such as accepting anything above the minimum.

**The Pond.** Options trade between customers. A holder lists a whole option at a price; others bid. A bid at or above the asking price buys it at the asking price, and a holder who comes down to a bid, or takes one, sells at the bid. The locked fares and the seats move to the buyer, who flies on them. The seller sees what the sale made against the fee they paid. The airline keeps a 5% cut, and it can buy a listed option back, which puts the seats back on sale. Each flight has a live order book.

**Vacations.** A flight plus one of 54 hotels (three levels in every place), with airport rides and tours, priced by the same engine as seats and 10% off everything but the flight. Seats, rooms and tour places are held and sold together or not at all. Vacations can be booked, optioned or bid on; the airline can counter a vacation bid with another hotel. The day plan shows on the passenger's phone.

**The Control Tower.** The airline's side: a board of every flight grouped by plane, with seats left, asking price, minimum and best bid; the bid queue; options outstanding, including what's on the Pond; editable prices, curves, seasons, fees, standing rules and the menu; takings by source with a chart; the kitchen list; customer lookups; and every email sent. Everything filters by route and airport, and updates live.

**Running the demo.** A presenter's panel in the Control Tower puts the whole demo in one place:

- **The clock:** move it an hour, a day or a week, or jump to a date. Moving it adds flights to the schedule, departs the ones that left and lets background demand buy seats.
- **Be a passenger:** see the site as one of the demo passengers, then come back.
- **The story:** six steps, each with a Play button that plays anything it needs first, or "Play the whole story". A passenger options a Christmas flight; another bids across a week in two classes; the airline counters with three flights and one is taken; the calendar jumps and the plane fills; the option sells on the Pond at a profit and the buyer flies on it; a couple bid on a vacation and take another hotel. Each step shows what it did, with links to the option, bid, trip or pass.
- **Simulated buyers:** choose how many and what share book, option, bid or trade on the Pond, then send them in.
- **Start again:** reset everything to the seed state in one press.

**English and Spanish.** The language is in the URL. Every string, including the airline's own data (cities, hotels, tours, menu items, seat zones), has both languages, and prices, dates and times are formatted per language, with times shown in each airport's local zone.

## Key decisions

- **Every number is data.** Routes, schedules, aircraft and seat layouts, fare curves, seasons, ticket rules, extras, taxes, hotels, tours, the menu, the Pond's cut and the demo story itself live in seed files loaded into the database. The pricing engine only reads them, so the airline's commercial rules change without touching code, and the Control Tower can edit them live.
- **A fare is a formula you can see.** Today's fare is the route's starting fare times three multipliers: how full the plane is, how many days until it leaves and the season at the origin. Rooms, rides and tours use the same curves.
- **One clock, never the system time.** Every price, hold, expiry, countdown and nightly clean-up reads the demo clock, so a presenter can tell the whole story in a few minutes.
- **Times are stored as local departures and durations.** Arrivals are worked out, never stored, so a schedule survives time-zone changes, such as Havana staying on UTC-4 into 2027.
- **The URL is the state.** The search, the active trip, the flights in each trip, extras and turned-down suggestions are all query parameters, so the back button, reloads and shared links work, and server components render the whole screen from the URL.
- **Prices come from the server, twice.** The browser sends only choices. A trip is repriced when checkout opens and again inside the transaction that books it; if the total differs from what the customer saw, the booking stops and shows the new price. The airline's minimums never reach the browser.
- **A seat is sold once.** Holding, optioning, trading and selling seats happen in database transactions with row locks, and constraints back them up. A Pond trade moves the option, its locked fares and its seats in one transaction.
- **Options are seats, not promises.** An optioned seat is a real seat with its own status, so options raise load factor and fares like any sale, and using one or selling one moves the same seats.
- **The schedule checks itself.** Seeding fails if a plane is in two places at once, leaves from somewhere it didn't land, or turns around too fast.
- **Electric syncs the facts, not the prices.** ElectricSQL reads changes from Postgres's write-ahead log and serves them as resumable HTTP long-polls through a Next.js route that checks the session and fixes each feed's table, rows and columns. Only seat counts, flight status, the clock, bid and option statuses and Pond prices are synced. When one changes, the page asks the server to reprice it.
- **A reset is a seed.** The seed is a function the app can call, so "Start again" clears the activity and then runs the same code as a fresh deploy.
- **Simulated buyers can't email anyone.** They're real accounts on the reserved `.invalid` domain, and the mailer keeps their receipts without sending them.
- **One component library.** Every control is a HeroUI component, styled to the brand rather than replaced with plain HTML.

## Architecture

- Next.js 16 App Router with Cache Components: pages are server components, with everything that reads the session behind its own Suspense boundary. Server actions do every write; the only route handlers are the live-data proxy, auth, email events and data downloads.
- PostgreSQL with Drizzle ORM: the network and every seat on every flight; the pricing catalog; checkouts, bookings and trip items (flights, hotel stays, rides, tours); options and the Pond's listings, bids and trades; bids and counteroffers; customers, the outbox and an account event log; the menu and food orders; the demo clock and story. Migrations and the seed run on every deploy.
- The pricing engine (`src/lib/pricing`) is pure TypeScript with no database calls: fares, option fees, taxes, vacation parts and itemised quotes.
- Better Auth for emailed sign-in links, guest sessions that carry their trips over, roles, and the Control Tower acting as a passenger.
- next-intl for routing and messages in English and Spanish; database text is stored in both languages and picked per request.
- Styling is HeroUI with Tailwind CSS and the brand's tokens (Goose Blue, Thin Air, Feather, Night and Beak orange), with the route globe, the map, the fare strip and the charts drawn in SVG.
- Tests: Vitest unit tests for the pricing engine, schedules, connections, food rules and trip state; end-to-end suites run against the local database and in headless Chromium for every phase's milestone, including the full demo story in both languages.
- Postgres, Electric and a mail catcher run in Docker locally. The app, database and Electric are hosted on Railway, and every push to `main` deploys.

## What it enables

A customer sees why a price is what it is, compares real alternatives on one screen, and can lock a price, bid what they'd pay, or sell their locked price to someone else. The airline changes its whole commercial model (curves, seasons, fees, taxes, hotels and the menu) as data and watches the effect on a clock it controls. A presenter can show all of it, start to finish, in a few minutes, and start again.
