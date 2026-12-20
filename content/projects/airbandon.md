## The problem

Short domestic hops get sold like long ones: a fare on a screen, with nothing to say why it's that fare and nothing to do about it. A traveller who could fly a day either way has no way to tell the airline, can't hold a price while they make up their mind, and sees the extras (a seat, a bag, a transfer) only at the end, when the total jumps. Airbandon asks what a small regional carrier looks like when every seat is priced in the open, and the price, the reasons behind it and the alternatives are visible from the first tap.

## What I built

A full regional airline in one Next.js app, in Thai and English, running on the same booking and pricing engine that powers Goosebumps Airways. Fly out of Surat Thani on four turboprops across 12 airports and 22 routes in southern Thailand (Betong, Chumphon, Hat Yai, Koh Samui, Krabi, Nakhon Si Thammarat, Narathiwat, Phuket, Ranong, Surat Thani, Trang and U-Tapao/Pattaya).

**Little hops across the south.** Home, Flights, Vacations, Where we fly and a page for each airport, in two languages chosen in the URL. Every number on them comes from the engine: starting fares (from ฿890 one-way), the days each route flies, flight times and distances, hotel and tour prices and a vacation's total for two.

**Fares that move with the plane.** Today's fare is the route's starting fare times how full the plane is and how many days until it leaves. A strip under the search draws the lowest fare on each day around the chosen date as bumps; a page-wide calendar marks the cheapest day.

**Book it, Option it, Bid on it.** Three tabs on the search form. Book it holds the seats at today's fare. Option it locks a seat per passenger at today's fare, with the fee that rises as the plane fills (options open 14 days after sale, close 7 days before takeoff, cover at most 10% of a plane). Bid on it names a price for any day in a range and lets the airline accept, reject or counter with another day, another class or a choice of flights, in 15 minutes.

**The Market.** Options trade between customers. A holder lists an option at a price; others bid. A sale moves the locked fare and seats to the buyer; the airline's 10% cut comes off the payout.

**Vacations.** A flight plus one of 45 partner hotels, with transfers and tours, priced by the same engine and 10% off everything but the flight. Seats, rooms and tour places are held and sold together or not at all.

**Flash sales.** When an option runs out, its seats go back on sale at today's fare less the option fee already collected: a ฿3,000 seat whose option cost ฿500 sells for ฿2,500, for 48 hours. The Control Tower lists every sale and can stop one.

**Last call.** Flights leaving within a week and under 60% full come with something free: a checked bag, a seat of your choice or the ride from the airport, picked per flight. Bids are welcome at the normal minimum: the free extra is the deal.

**Beat our price!** A passenger tells us another airline's fare, route and date. The engine prices our cheapest ticket with the same bag and seat and, if it can without going under the minimum fare, answers ฿50 under theirs, holding the seat and the fare in checkout for 15 minutes.

**Concierge desks.** A desk at every airport we fly to, as bilingual data: terminal, what it's next to, hours, phone, what to ask for, and the one or two people there. Every desk has a place on its airport page, the trip page and the boarding pass of the flight landing there.

**Cabin, fleet and crew.** A cabin page walks the 72-seat turboprop front to back from the same seat layout the booking system sells: tap a row for the view, the legroom to scale and what you can eat. The fleet tracker shows where each of the four planes is right now, worked out from the timetable on the demo clock. Named crew (chief pilot, first officer, lead flight attendant, gate agent, check-in lead, ramp chief, head of maintenance, dispatcher, head of kitchen) live on a team page and turn up where their job touches the site.

**Boarding passes and food.** Each booking gets a trip page and a phone-sized pass with a barcode, the gate, boarding time and what each passenger ordered. Food is pre-ordered from a short menu: drinks ฿45, snack boxes ฿120, with rules (orders close 24 hours out).

**Delays and the tarmac plan.** A delay moves the pass, the timeline and the gate and boarding times, and the schedule sync keeps it. A passenger whose connection no longer works, whose flight is very late, or whose flight is cancelled gets the next flights on the route, each one tap and free, or all their money back, whatever their ticket's rules. The tarmac delay plan is on the trip page and in the pass as plain text.

**Thai and English.** The language is in the URL. Every string — cities, hotels, tours, menu items, crew lines — has both languages, and prices, dates and times are formatted per language, with times shown in each airport's local zone.

## Key decisions

- **One engine, two airlines.** Airbandon shares its booking and pricing engine with Goosebumps Airways — the same TypeScript service on its own Railway service — but with its own network, fare curves, menu, hotels and brand. A new airline is a seed, not a fork.
- **Every number is data.** Routes, schedules, aircraft and seat layouts, fare curves, seasons, ticket rules, extras, taxes, hotels, tours and the menu live in seed files loaded into the database. The pricing engine only reads them, so the airline's commercial rules change without touching code.
- **A fare is a formula you can see.** Today's fare is the route's starting fare times how full the plane is and how many days until it leaves. Rooms, transfers and tours use the same curves.
- **The URL is the state.** Search, active trip, extras and language are all query parameters, so the back button, reloads and shared links work, and server components render the whole screen from the URL.
- **Prices come from the server, twice.** A trip is repriced when checkout opens and again inside the transaction that books it; if the total differs from what the customer saw, the booking stops and shows the new price. The airline's minimums never reach the browser.
- **A seat is sold once.** Holding, optioning, trading and selling seats happen in database transactions with row locks, and constraints back them up.
- **Options are seats, not promises.** An optioned seat is a real seat with its own status; using one or selling one moves the same seats. It counts toward the option fee but not the fare, so options can't push up what everyone else pays.
- **Thai first, English alongside.** Routing, formatting and database text are bilingual from the first page; the Thai home page is the canonical site, not a translation of the English one.

## Architecture

- Next.js 16 App Router with Cache Components: pages are server components, with everything that reads the session behind its own Suspense boundary. Server actions do every write.
- PostgreSQL with Drizzle ORM: the network and every seat on every flight; the pricing catalog; checkouts, bookings and trip items; options and The Market's listings, bids and trades; bids and counteroffers; customers and the outbox; the menu and food orders; the demo clock. Migrations and the seed run on every deploy.
- The booking and pricing engine is the same TypeScript service that powers Goosebumps Airways — its own application, its own private repo, a separate Railway service — called over the private network with a signed key. Airbandon's tenant has its own fare curves, routes and brand; the engine is unchanged.
- Better Auth for emailed sign-in links, guest sessions that carry their trips over, and the Control Tower acting as a passenger.
- next-intl for routing and messages in Thai and English; database text is stored in both languages and picked per request.
- Styling is HeroUI with Tailwind CSS and the brand's tokens, with the route map, the fare strip and the fleet tracker drawn in SVG.
- Tests: Vitest unit tests for the pricing engine, schedules, connections and food rules; end-to-end suites in headless Chromium for the demo story in both languages.
- Postgres and a mail catcher run in Docker locally. The website, the engine and the database are hosted on Railway, and every push to `main` deploys.

## What it enables

A traveller sees why a price is what it is on a route they already know, and can lock it, bid what they'd pay, or sell their locked price to someone else. The airline runs its whole commercial model (curves, hotels, transfers and the menu) as data, and the same engine that quotes ฿890 in Krabi quotes $190 in Fort Lauderdale on the sister site — one engine, two tenants, two brands.
