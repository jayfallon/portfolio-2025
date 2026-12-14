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
      <Header nav={nav} socials={socialLinks} resumeHref="/resume" />
      <main className="mx-auto max-w-container px-6 py-[clamp(56px,7vw,96px)]">
        <SectionHeader number="05" title="Where I've flown" />
        <FlightMap />
      </main>
      <Footer socials={socialLinks} />
    </>
  );
}
