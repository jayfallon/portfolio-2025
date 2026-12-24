## The problem

A booking site usually stops at the airport. The trip doesn't: there's a bus, a van to a pier, a ferry with three sailings a day, and a hotel that wonders where you are. In southern Thailand, where the best places are often an island or a town with no airport, those legs are most of the journey, and each is sold by somebody else on a timetable that doesn't know about the others. AIRBANDON was built to join them up: one travel network by air, road and sea, run partly by its own planes and coaches and partly by outside partners. The aim was to learn what it takes to fit those schedules together when real travel gets in the way (a late landing, a missed ferry, a sold-out flight home), and to use the network to make new trips around places most visitors pass through.

It builds on what Goosebumps Airways taught. Goosebumps showed that fares, seats and options work well as one live market, that every rule can be data, and that a trip is easier to buy when the price and the choices are visible from the start. It also left a question: could the same engine launch another airline, in another country, language and currency, without becoming a fork? AIRBANDON answers both. It's a regional airline, Thai first and priced in baht, flying ATR 72-600 turboprops out of Surat Thani, a town most people only change buses in.

## What I built

AIRBANDON (แอร์บ้านดอน, after Ban Don, Surat Thani's old name) is a complete airline site at airbandon.com. Nothing on it is really for sale, and no money is taken. Its four ATR 72-600s fly 26 routes between 14 airports in Thailand and Malaysia, 40 flights a day. Partner airlines add 28 routes and four more airports: both of Bangkok's, Chiang Mai and Kuala Lumpur. Its own coach line, BUSBANDON, runs 17 bus lines and 9 ferries, from Chumphon to Kota Bharu across the Malaysian border and out to the islands from Koh Phi Phi and Koh Lanta to Langkawi. All of it is searched, priced, booked and changed as one trip.

**Air, road and sea on one ticket.** Bangkok to Koh Phi Phi is a flight, a taxi to the pier and a ferry, bought once and there the same day. Bangkok to Rawai is a flight and a coach. The planner works through every flight, bus and sailing, and offers only connections a person can make: time to land and collect a bag, time to check in, no long waits, and no trip that strands you overnight. Every leg has its own ticket, with its own code for the driver or the pier.

**When it goes wrong.** A flight that lands late moves everything after it. The driver waits, the ferry becomes the next sailing, and the passenger is told what changed and that there's nothing to pay. A bus holds up to 45 minutes for a late flight; if a bus is so late that the flight is missed, the passenger is offered another. The Control Tower sees every bus of the day, who's on it and how full it is, and can make one late.

**Partners in the same booking.** Thai AirAsia and Bangkok Airways are modelled as partner airlines, on one ticket with AIRBANDON's own flights. (It's a demo; neither airline is involved.) The interesting part is what a partner keeps for itself. AirAsia confirms its own seats, so passengers ask for a Basic or a Hot Seat, a group can ask to sit together, and the site handles a no. Its flights serve its own Santan meals at its own prices, while AIRBANDON's food stays on AIRBANDON's planes, all in one order.

**BUSBANDON.** 26 bus and ferry lines cover the south: all 14 provincial capitals and 13 islands. B6 runs the Gulf coast from Surat Thani airport through Nakhon Si Thammarat, Songkhla, Pattani and Narathiwat to Sungai Kolok, then over the border to Kota Bharu. Other lines go up to Chumphon and Ranong, down to Hat Yai, Yala and Betong, and to the piers. Partner boats on the same ticket go on to Koh Lanta, the Trang islands, Koh Lipe and Langkawi. Find a bus shows seats by day for the week, a board of the next buses leaving with the last seats called out, and ฿30 off any bus booked with a flight. Every line has a page with its stops, both timetables and where to change. Islands has ready-made routes, such as the whole coast from Krabi to Langkawi in ten days, with every bus and boat timed day by day. Buses are timed to landings and sold with a flight or without, so BUSBANDON is a carrier of its own on the same engine.

**Places people pass through.** Surat Thani, Ranong, Betong, Nakhon Si Thammarat and Narathiwat get the same care as Phuket. There are 22 place pages, four of them for islands and towns with no airport. Each has how to get there, where to go next, things to do, what to eat, the hotels and a Concierge desk with a person at it. Surat Thani, usually a transfer, has 14 things to do around it, from the night market to a night on Cheow Lan Lake, and most of them can be added to a trip. The rest have a first draft in one content file each, for a marketing team to finish without touching code.

**New trips from the network.** Once the legs fit together, they can be sold as something new: Koh Phi Phi in a day, the Surat Thani triangle (one plane, one flight number and a hotel at each of three stops), the Full Moon on Koh Phangan and the Half Moon in Patong, each by air or by coach, and vacations built from where you start, where you're going and how many nights.

**Everything Goosebumps does, carried over.** Book it, Option it and Bid on it; The Market, where customers sell options to each other; flash sales, Last call and Beat our price!; boarding passes, food ordered ahead, messages and alerts; the chat assistant; the Control Tower. None of it was rebuilt. It reads AIRBANDON's data and wears AIRBANDON's brand. New here are saved trips that can be shared, a contact form whose messages become numbered cases that staff can search by number, name, booking or words in the messages, and a Control Tower with a menu down the left that lands on Today and counts what's waiting.

**Thai first.** Thai is the default language, with English beside it. The engine used to store text as English and Spanish; it now stores any of an airline's languages, with English as the fallback, so Goosebumps stayed in English and Spanish while AIRBANDON added Thai. Every city, hotel, ride, tour, menu item and cabin name has both languages, and prices are in baht.

**The Khlong.** Goosebumps' loyalty program, The Flock, became The Khlong (โขลง, a herd of elephants). Its points are Nga (งา, tusks), and its levels are Calf, Tusker and Herd Leader. The ledger, earning and spending rules, partner API and upgrade pricing underneath are the same.

**A fleet with no Premium.** The ATRs have Standard seats and Up front (rows 1 and 2), and no Premium cabin. Rather than add special cases, the site asks which cabins have seats on the plane and shows only those: on the fares, the Control Tower's board and price editor, the takings, the menu, seats and meals, and the ticket list in the contract.

**The triangle as one flight.** BD301 and BD311 fly Surat Thani, Koh Samui, Krabi and back to Surat Thani on the same plane. The engine keeps each leg, and one setting groups the legs under one flight number. Customers see that number on every page, email and boarding pass. A stop reads "stay on board", nobody is offered a change of planes they don't need, and a late leg makes the later legs late too.

**Islands without airports.** Koh Phangan, Koh Tao and Koh Phi Phi are places in their own right, with hotels, tours and rides at three levels: a van or car, then the ferry or a speedboat, timed to each pier's sailings. An island can be reached from more than one airport: Koh Tao from Chumphon or Koh Samui, Koh Phi Phi from Phuket or Krabi. The Vacations page flies to whichever is the shorter trip. When a flight runs late, the engine moves the passenger's boat to the next sailing and tells them.

**Party packages.** One page compares every way to the Full Moon Party on Koh Phangan, and another does the same for the Half Moon in Patong: by air, or on BUSBANDON, with or without a hotel, for one or two people, there and back or one way. Each opens the whole package: a description, a day-by-day timetable, the hotel, an optional hotel pickup and the full price before you book. The bus pays no airport taxes, and one-way trips are offered only while flights have seats.

**Across the border.** BD191 flies Surat Thani to Betong every morning and on to Penang or Langkawi on alternate days, stopping in Betong for immigration. Malaysia brought its own airport charges and no Thai VAT, all of it settings in the engine.

**Staff without passwords.** Staff sign in on a page linked from nowhere with a one-time code emailed to the airline, and the site runs on the real time: there are no demo accounts, no presenter panel and no clock to move.

## Key decisions

- **Share, don't copy.** The first plan gave AIRBANDON its own Railway project, its own copy of the engine and its own Postgres. That plan was dropped, because it would have proved nothing: AIRBANDON runs in the Goosebumps project, beside the Goosebumps services.
- **One engine, picked by key.** The booking engine was moved out of the Goosebumps site into its own service, called over HTTP with plain data. Each calling site signs with its own key. A site with its own database setting gets its own connection pool, mailer and links, so one running engine serves both airlines without mixing them.
- **Its own database on the same server.** AIRBANDON's bookings live in their own database on the shared Postgres server. The two airlines' rows never meet, Goosebumps' tables are untouched, and resetting AIRBANDON empties only its database.
- **A connection is a promise, so it needs rules.** How long after landing a bus can leave, how long a driver waits, how early the ferry home must be: each is a rule in one place, used when a trip is searched, booked, changed and delayed. Search never offers a trip that checkout or a delay would then refuse.
- **Sell the trip, not its parts.** The Koh Phi Phi ferry is never sold alone, and Koh Phi Phi is a package instead of an airport in the search. The legs are only worth buying when they meet, so they're sold when they do.
- **Let partners be different.** A partner airline keeps its own seats, food and prices, and the booking adapts to it. Treating every carrier alike would have been simpler, and wrong the first time a partner said no.
- **Engine changes are settings first.** Languages, the currency, partner airlines, islands, through flights and buses' flat fares went into the engine as settings. Bigger things, such as saved trips and seats a partner confirms, added tables of their own. After each change, the engine's own tests have to pass.

## Architecture

- Two Next.js 16 sites, goosebumps-airways.com and airbandon.com, each in its own repo and running as its own Railway service in one Railway project.
- One booking and pricing engine: a TypeScript service on Node, with `POST /v1/<area>/<function>` and a key per calling site, which picks the database and mailer from the key. Its pricing rules are pure TypeScript with no database calls.
- One PostgreSQL server with a database per airline, through Drizzle ORM. Migrations and the seed run before every deploy, and a one-deploy flag resets the data.
- An ElectricSQL service per airline, each following its own database on its own replication stream, for live seat counts, flight status, bus delays and bid and option statuses.
- Better Auth for sign-in, next-intl for Thai and English, and HeroUI with Tailwind CSS in AIRBANDON's colors, with the route map, the bus map, the fare strip and the fleet drawing in SVG.
- Mail through the same Resend account, from AIRBANDON's own verified domain. airbandon.com runs through Cloudflare to Railway, and every push to `main` deploys.
- Tests: Vitest for the engine's rules and services (including through flights and island rides) and for the site (bus and ferry connections, late legs, partner menus, place content), plus a crawl of every page in Thai and English, signed out, as a passenger and as the Control Tower.

## What it enables

The network is the product. Once flights, coaches and ferries share one timetable and one set of rules, a new experience is mostly a matter of choosing the legs, and a town like Ranong or Betong can be a destination instead of a stop. The hard part turned out not to be drawing connections but keeping them: deciding who waits, who moves and who gets told when something runs late.

The Goosebumps theory held too. A second airline in another country cost one more site, one more database and one more Electric service, on the same engine, server, mail and hosting. What AIRBANDON added to the engine (Thai, baht, through flights, islands, partner airlines) is there for the next airline, which would start where this one did: copy the site, write the data, choose the look.
