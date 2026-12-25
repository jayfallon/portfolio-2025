## The problem

An interior designer sits down with a client and sketches a wall of shelving. Then the sketch goes to a joiner, a price comes back days later, and it turns out the shelf is too long, the drawer won't fit or the client meant oak. The conversation where the decisions were made is over by the time anyone knows what they cost, or whether they can be built.

Configurators don't help much. Most of them offer a catalog of fixed units, show a picture, and look up a price. Seljord was built to do the harder thing: let two people draw a piece for one particular wall, on an iPad, and have everything they see be something a workshop could make, at a price worked out from making it.

## What I built

Seljord is a design studio for made-to-measure shelving, benches, whole kitchens, baths and desks, at seljord.knokr.com. The company is fictional and no money is taken, but the studio, the prices, the cut sheets and the box labels all work. Anyone can open it and start drawing. Only saving, chatting, ordering, or opening a design someone sent takes a sign-in.

**One drawing you can touch.** A design opens as a drawing with its measurements, not a form. Tap a shelf, a side, a front or an opening to change it, or drag a shelf or a side to move it. Type a size and it's exact, in millimeters or inches. A piece can be up to seven bays and six meters wide, in five woods. 3D shows the same piece from any side, and **Watch it go together** takes it apart and builds it again.

**Nothing ordered that can't be built.** A change that breaks a rule is refused, with the reason and the limit: a drawer too narrow, a door too heavy, a desk with no room to work above it. A shelf being dragged simply stops at the last place it can go.

**A price built from the work.** Every change lays the parts out on full sheets, counts the cuts, edge banding, hinges and handles, packs the boxes and adds shipping. The price drawer shows all of it, including how much of the sheets is left over, and suggests a cheaper depth when there is one.

**Whole kitchens, from the room in.** A kitchen starts with its walls: one, an L, a U, or two that face each other, with the windows, doors and water where they really are. Pick the appliances, in standard sizes, and the studio places them and fills what's left with cabinets, corners and worktop. Drag one along its wall and the cabinets close up around it.

**An island.** Set its length, how deep the worktop is, how far it stands from the counter and how many stools go along it. The sink or the stove can move there, and the dishwasher follows the sink. The studio says when there's too little room to walk, or too little counter beside the stove, and when the appliances don't fit it offers ways to make them fit.

**Fitted to a person.** Put someone in the drawing, standing, seated or in a wheelchair, at their own height. The studio shows where their eyes and elbows are, so a counter, a desk or a top shelf is set for the person who'll use it.

**Baths and benches.** A bath piece hangs on the wall with a worktop and one or two basins, which stay the same distance from each end. A bench is an opening with cushions, with drawers under the seat and shelves that step back above it. Each room offers only what belongs in it.

**Shelving around a desk, or a TV.** Any bay can open down to the floor for a built-in desk, or be left empty for a free-standing one. Pick a TV size from 32 to 85 inches and the piece makes room for it: the bay widens, and the shelves above move up or go.

**Options, side by side.** A copies to B, up to four. Present hides the tools and the prices and puts the options next to each other, so the client sees the furniture and not the software.

**The client's part.** A designer keeps projects and clients, and sends a link. The client signs in with a code sent by email, looks at the design in 3D, comments and approves it. The approval belongs to that exact version. If the design changes, it needs approving again, and the designer's trade price only applies to what the client approved.

**From order to workshop.** An order comes with a cut sheet that shows every part on its sheet, and a label for each box that lists the parts inside.

**An assistant that uses the same rules.** Ask for a wall of books with room for a 55-inch TV, and a Claude assistant changes the open design while you watch. It can only make the changes the studio can make, so it can't draw something that can't be built. When a change is refused it reads the reason and tries again, up to three times, then explains. Everything it does for one message is one step to undo.

## Key decisions

- **One way to change a design.** A tap, a drag, a typed size and the assistant all go through the same function, which returns either a new design that passes every rule or the reasons it doesn't. There's no broken state to clean up later, and nothing to keep in step.
- **Kitchens can be unfinished.** Choosing appliances is a conversation, and refusing the big refrigerator halfway through would end it. So a kitchen can hold more than fits while it's being planned, with the reason on screen, but it can't be ordered until everything does.
- **One parts list.** The price, the cut sheet, the box labels and the parts in 3D are all worked out from the design by the same engine. Every part on an order appears once on the cut sheet and once on a label, and a test checks it.
- **Lengths are whole numbers.** Every length is an integer count of a tenth of a micron, so millimeters and sixteenths of an inch are both exact. The same size typed in either gives the same parts and the same price.
- **Refuse, and say why.** Quietly correcting a size is easier, but a designer has to be able to trust the number they typed. The studio keeps what was there and gives the limit.
- **The server works it out again.** The browser prices a design as it's drawn, and the server prices it again when it's ordered. If the two differ, there's no order.
- **An approval is a copy.** The version a client approves is stored whole, so what was agreed is never in question, even if the designer saves a change while the client is looking.
- **The assistant is a user, not an exception.** It has four tools and no special access. Its cost is capped by the day for everyone together, and when the cap is reached the studio carries on without it.

## Architecture

- Next.js 16 and React 19, with HeroUI and Tailwind CSS in Seljord's black and white, on Railway. Every push to `main` deploys.
- The engine (design, rules, parts, cutting, boxes, price) is plain TypeScript with no interface code and no database calls. The same code runs in the browser and on the server.
- The 2D drawing is SVG. The 3D view is React Three Fiber, built from the same parts.
- PostgreSQL through Drizzle ORM. Designs are stored whole and checked against the rules whenever they come back from a browser or the database.
- Better Auth with emailed codes and no passwords, and mail through Resend.
- The assistant runs on Claude through Anthropic's SDK, streaming its changes into the open design.
- Everything a customer reads is in English and Spanish.
- Tests: the engine's rules and prices with Node's test runner, including 500 random designs that must all stay buildable, and Playwright for the studio, client approval, checkout and the whole order in Spanish on a phone.

## What it enables

The designer and the client can finish the conversation in one sitting. They leave with a drawing, a price and an approval of the same thing, and the workshop gets its cut sheet from that, not from somebody's interpretation of it.

The engine doesn't know it's making shelves. Baths, benches and desks were added as new rules, parts and drawings. Whole kitchens, with their walls, corners and islands, are a different kind of design altogether, and they still end in the same parts list. The price, the cut sheet, the client link and checkout come from that, so they carried on as they were.
