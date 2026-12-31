import Header from "@/components/design/Header";
import Footer from "@/components/design/Footer";
import Hero from "@/components/design/Hero";
import Work, {
  type FeaturedEntry,
  type FeaturedProject,
  type InactiveProject,
  type PastProject,
  type WorkProject,
} from "@/components/design/Work";
import Experience, {
  type ExperienceItem,
} from "@/components/design/Experience";
import AboutPanel from "@/components/design/AboutPanel";
import EducationGrid from "@/components/design/EducationGrid";
import portfolioData from "@/data/portfolio.json";
import coversData from "@/lib/covers.generated.json";

const firstSentence = (text: string, max = 220) => {
  const trimmed = text.trim();
  const dot = trimmed.indexOf(". ");
  if (dot > -1 && dot < max) return trimmed.slice(0, dot + 1);
  if (trimmed.length <= max) return trimmed;
  let slice = trimmed.slice(0, max);
  const lastSpace = slice.lastIndexOf(" ");
  if (lastSpace > 0) slice = slice.slice(0, lastSpace);
  return slice.replace(/[,;:.\s]+$/, "") + "…";
};

type Cover = { src: string; alt: string };
const covers = coversData as Record<string, Cover | null>;
const slugFromUrl = (url: string) => url.replace(/^\/projects\//, "");
// Prefer whatever the S3 sync discovered; fall back to the hardcoded
// image in portfolio.json only if sync didn't find anything.
const imageFor = (p: { url: string; image?: Cover }): Cover | undefined => {
  const slug = slugFromUrl(p.url);
  return covers[slug] ?? p.image;
};

export default function Home() {
  const data = portfolioData;
  const { personalInfo, sections } = data;
  const socials = personalInfo.socialLinks;

  const findProject = (title: string) =>
    sections.projects.items.find((p) => p.title === title);

  const nav = [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
  ];

  const knokr = findProject("Knokr");
  const zaaber = findProject("Zaaber");
  const holdem = findProject("Hold'em Odds Trainer");
  const mus = findProject("Mus Trainer");
  const cribbage = findProject("Cribbage Trainer");
  const goosebumps = findProject("Goosebumps Airways");
  const airbandon = findProject("AIRBANDON");
  const seljord = findProject("Seljord");
  const kinkaju = findProject("Kinkajú Kiosk System");

  const toWorkProject = (title: string): WorkProject | null => {
    const p = findProject(title);
    if (!p) return null;
    return {
      title: p.title,
      url: p.url,
      description: firstSentence(p.description, 180),
      tags: (p.technologies ?? []).slice(0, 4).map((t) => t.toLowerCase()),
      image: imageFor(p),
    };
  };

  const knokrBase = findProject("Knokr Base");
  const knokrExperiments = findProject("Knokr Experiments");

  const featured: FeaturedEntry[] = [
    {
      title: "Knokr",
      url: knokr?.url ?? "/projects/knokr",
      dates: "2024 — present",
      live: true,
      description:
        "Music-industry discovery and social platform. 60,000+ artists, 1,500+ festivals, 1,000+ venues, and 25,000+ events in one searchable surface.",
      tags: ["next.js", "postgres", "pgvector", "bullmq", "fastapi"],
      image: knokr ? imageFor(knokr) : undefined,
      stats: [
        { value: "60,000", accent: "+", label: "artists" },
        { value: "1,500", accent: "+", label: "festivals" },
        { value: "3.3", accent: "M", label: "graph edges" },
        { value: "2,800", accent: "~", accentBefore: true, label: "tests" },
      ],
    },
    {
      title: "Knokr Base",
      url: knokrBase?.url ?? "/projects/knokr-base",
      dates: "2024 — present",
      live: true,
      description:
        "The administrative backbone of the Knokr ecosystem — a multi-tenant back office managing the full lifecycle of artists, festivals, venues and events. Six-tier RBAC with three-layer route protection, four BullMQ workers, Redis-cached permissions, and a page builder with draft/publish.",
      tags: ["next.js", "postgres", "redis", "bullmq", "clerk"],
      image: knokrBase ? imageFor(knokrBase) : undefined,
      stats: [
        { value: "6", label: "RBAC tiers" },
        { value: "3", label: "route layers" },
        { value: "4", label: "BullMQ workers" },
        { value: "90–95%", label: "latency reduction" },
      ],
    },
    {
      title: "Zaaber",
      url: zaaber?.url ?? "/projects/zaaber",
      dates: "2026 — present",
      live: true,
      description:
        "Geography learning platform for schools. Pupils learn the world by finding places on a blank map — pressing, dragging, pinning, flagging. No multiple choice, no engagement mechanics, encrypted pupil names.",
      tags: ["next.js", "typescript", "postgres", "d3-geo", "heroui"],
      image: zaaber ? imageFor(zaaber) : undefined,
      stats: [
        { value: "600", accent: "+", label: "quiz sets" },
        { value: "22", label: "languages" },
        { value: "4,100", label: "tests" },
        { value: "195", accent: "k", label: "lines TS" },
      ],
    },
  ];

  const experiments: FeaturedProject[] = [
    {
      title: "Seljord",
      url: seljord?.url ?? "/projects/seljord",
      dates: "2026 — present",
      live: true,
      description:
        "A design studio for made-to-measure shelving, whole kitchens, baths and desks. Draw a piece with your client on an iPad, or ask a Claude assistant to change it in plain words; one engine refuses what can't be built, prices it from the cutting and packing, and makes the cut sheet.",
      tags: ["next.js", "typescript", "three.js", "postgres", "claude"],
      image: seljord ? imageFor(seljord) : undefined,
      stats: [
        { value: "One engine", label: "for drawing, price and cut sheet" },
        { value: "Claude", label: "edits the design in plain words" },
        { value: "0.1 µm", label: "exact in mm and inches" },
        { value: "2", label: "languages" },
      ],
    },
    {
      title: "AIRBANDON",
      url: airbandon?.url ?? "/projects/airbandon",
      dates: "2026 — present",
      live: true,
      description:
        "An air, road and sea travel network for southern Thailand: its own planes and coaches, partner airlines and ferries on one ticket, with connections that hold when a flight is late. Built on the Goosebumps Airways engine.",
      tags: ["next.js", "typescript", "postgres", "drizzle", "railway"],
      image: airbandon ? imageFor(airbandon) : undefined,
      stats: [
        { value: "18", label: "airports" },
        { value: "17", label: "bus lines" },
        { value: "One ticket", label: "by air, road and sea" },
        { value: "2", label: "languages" },
      ],
    },
    {
      title: "Goosebumps Airways",
      url: goosebumps?.url ?? "/projects/goosebumps",
      dates: "2026 — present",
      live: true,
      description:
        "An airline built as a trading system. A standalone pricing and booking engine serves a website, an iPhone app, a signed partner API and a second airline, with row-locked seat inventory, options that trade between customers, and live updates streamed from the Postgres log.",
      tags: ["next.js", "typescript", "postgres", "drizzle", "electric"],
      image: goosebumps ? imageFor(goosebumps) : undefined,
      stats: [
        { value: "4 apps", label: "on one booking engine" },
        { value: "Row locks", label: "on every seat trade" },
        { value: "WAL to UI", label: "live seats and bids" },
        { value: "Two-phase", label: "partner payments" },
      ],
    },
    {
      title: "Kinkajú Kiosk System",
      url: kinkaju?.url ?? "/projects/kinkaju",
      dates: "2026 — present",
      live: true,
      description:
        "Self-order kiosk for a premium soft serve and espresso shop. Customers build a cup one choice at a time and watch it take shape; every combination becomes a creation that can be named, saved, shared and reordered.",
      tags: ["next.js", "typescript", "postgres", "drizzle", "heroui"],
      image: kinkaju ? imageFor(kinkaju) : undefined,
      stats: [
        { value: "580 Quadrillion", label: "combinations" },
        { value: "30", label: "flavors" },
        { value: "25", label: "swirls" },
        { value: "56", label: "toppings" },
      ],
    },
    {
      title: "Cribbage Trainer",
      url: cribbage?.url ?? "/projects/cribbage-trainer",
      dates: "2026 — present",
      live: false,
      description:
        "Teaches the three skills that decide cribbage: counting a hand, choosing what to throw to the crib, and pegging without giving points away. Every throw is ranked by exact math over all 46 starters.",
      tags: ["next.js", "typescript", "react", "css"],
      image: cribbage ? imageFor(cribbage) : undefined,
      stats: [
        { value: "3", label: "skills" },
        { value: "15", label: "throws" },
        { value: "46", label: "starters" },
        { value: "121", label: "to win" },
      ],
    },
    {
      title: "Mus Trainer",
      url: mus?.url ?? "/projects/mus-trainer",
      dates: "2026 — present",
      live: true,
      description:
        "Teaches Mus, the Basque card game for two teams of two. Count your odds, price every bet, and play whole hands from mus and discards to the count, in both 8-king and 4-king rule sets.",
      tags: ["next.js", "typescript", "react", "css"],
      image: mus ? imageFor(mus) : undefined,
      stats: [
        { value: "4", label: "lances" },
        { value: "2", label: "rule sets" },
        { value: "40", label: "to win" },
        { value: "98", label: "tests" },
      ],
    },
    {
      title: "Hold'em Odds Trainer",
      url: holdem?.url ?? "/projects/holdem-odds-trainer",
      dates: "2026 — present",
      live: true,
      description:
        "Teaches the maths behind every call in Texas Hold'em. Count outs, estimate equity and price every decision from the blinds to the river, across four levels and a 6-max table.",
      tags: ["next.js", "typescript", "react", "css", "railway"],
      image: holdem ? imageFor(holdem) : undefined,
      stats: [
        { value: "4", label: "levels" },
        { value: "4", label: "play modes" },
        { value: "1 vs many", label: "opponents" },
        { value: "77", label: "tests" },
      ],
    },
    {
      title: "Knokr Experiments",
      url: knokrExperiments?.url ?? "/projects/knokr-experiments",
      dates: "2024 — present",
      live: true,
      description:
        "Standalone applications built to test emerging technologies and validate ideas before integrating them into the Knokr platform. Each experiment is scoped to a specific problem, built fast, and deployed independently.",
      tags: ["next.js", "typescript", "redis", "css", "canvas"],
      image: knokrExperiments ? imageFor(knokrExperiments) : undefined,
    },
  ];

  const active: WorkProject[] = [];

  const inDevelopmentTitles: string[] = [];
  const inDevelopment: WorkProject[] = inDevelopmentTitles
    .map((t) => findProject(t))
    .filter(Boolean)
    .map((p) => ({
      title: p!.title,
      url: p!.url,
      description: firstSentence(p!.description, 180),
      tags: (p!.technologies ?? []).slice(0, 4).map((t) => t.toLowerCase()),
      image: imageFor(p!),
    }));

  const inactiveTitles = [
    "Knokr Predictor",
    "Knokr Guestlist",
    "Knokr Media",
    "Mojo Boston",
    "Knokr Fetch",
    "Orchestra",
    "Nuncio",
    "Connections Plus",
  ];
  const yearByTitle: Record<string, string | undefined> = {
    "Knokr Predictor": "2025",
    "Knokr Guestlist": "2025",
    "Knokr Media": "2025",
    "Mojo Boston": "2025",
    "Knokr Fetch": "2024",
    Orchestra: "2024",
    Nuncio: "2024",
    "Connections Plus": "2024",
  };
  const inactive: InactiveProject[] = inactiveTitles
    .map((t) => findProject(t))
    .filter(Boolean)
    .map((p) => ({
      title: p!.title,
      url: p!.url,
      year: yearByTitle[p!.title],
      description: firstSentence(p!.description, 160),
      tagline: (p!.technologies ?? []).slice(0, 2).join(" · ").toLowerCase(),
      image: imageFor(p!),
    }));

  const pastClient: PastProject[] = [
    {
      title: "FormHealth Website",
      org: "Form Health",
      year: "2022–24",
      url: "https://www.formhealth.co",
    },
    {
      title: "SOLIDWORKS Cloud Platform",
      org: "Dassault Systèmes",
      year: "2019–23",
      url: "https://www.solidworks.com",
    },
    {
      title: "Apps for Kids Platform",
      org: "Dassault Systèmes",
      year: "2019–21",
      url: "https://www.3ds.com/products/apps-for-kids",
    },
  ];

  const experienceItems: ExperienceItem[] = sections.experience.items.map((it) => ({
    dates: it.dateRange,
    role: it.title,
    company: it.company,
    current: /present/i.test(it.dateRange),
    description: it.description,
    tags: (it.technologies ?? []).slice(0, 5).map((t) => t.toLowerCase()),
  }));

  return (
    <>
      <Header nav={nav} />
      <main>
        <Hero
          name={personalInfo.name}
          titles={personalInfo.titles}
          lead={
            <>
              Principal-level engineer who designs and operates{" "}
              <span className="text-fg">multi-service production platforms</span>{" "}
              end-to-end.
            </>
          }
          socials={socials}
          resumeHref="/resume"
        />
        <Work
          featured={featured}
          active={active}
          experiments={experiments}
          inDevelopment={inDevelopment}
          inactive={inactive}
          pastClient={pastClient}
        />
        <Experience items={experienceItems} rangeLabel="2000 → 2026" />
        <AboutPanel paragraphs={sections.about.content} />
        <EducationGrid
          items={sections.education.items.map((e) => ({
            dateRange: e.dateRange,
            degree: e.degree,
            institution: e.institution,
            institutionUrl: e.institutionUrl,
            description: e.description,
            specializations: e.specializations,
          }))}
        />
      </main>
      <Footer socials={socials} />
    </>
  );
}
