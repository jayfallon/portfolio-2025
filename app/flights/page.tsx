import type { Metadata } from "next";
import Header from "@/components/design/Header";
import Footer from "@/components/design/Footer";
import SectionHeader from "@/components/design/SectionHeader";
import portfolioData from "@/data/portfolio.json";
import FlightMap from "./FlightMap";

export const metadata: Metadata = {
  title: "Flights | Jay Fallon",
  description:
    "An interactive map of every flight I've taken since 2001 — routes, trips, and totals you can scrub through on a timeline.",
};

const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Education", href: "/#education" },
];

export default function FlightsPage() {
  const { socialLinks } = portfolioData.personalInfo;

  return (
    <>
      <Header nav={nav} />
      <main className="mx-auto max-w-container px-6 py-[clamp(56px,7vw,96px)]">
        <SectionHeader number="05" title="Where I've flown" />
        <FlightMap />
        <p className="mt-10 max-w-prose text-sm leading-relaxed text-[var(--text-3)]">
          <span className="text-[var(--text-2)]">Note:</span> flights before 2001
          aren&rsquo;t logged here. Earlier trips took me to Buffalo, the Azores,
          Lisbon, Madrid, Charleston, Atlanta, Jacksonville (NC), San Francisco,
          Norfolk, Cherry Point &rarr; Frankfurt &rarr; Brussels &rarr; Al Jubayl,
          San Bernardino, Miami, St. Thomas, and St. Croix, among others.
        </p>
      </main>
      <Footer socials={socialLinks} />
    </>
  );
}
