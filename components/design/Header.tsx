"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Wordmark from "./Wordmark";
import ThemeToggle from "./ThemeToggle";

type NavItem = { label: string; href: string };

export default function Header({ nav }: { nav: NavItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg-glass backdrop-blur-md">
      <div className="mx-auto flex h-header max-w-container items-center gap-7 px-6">
        <Wordmark />

        <nav className="hidden items-center gap-1 font-mono text-mono-md min-[1100px]:flex">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-btn px-2.5 py-1.5 text-fg-2 transition-colors duration-150 hover:bg-surface-2 hover:text-fg"
            >
              <span className="text-fg-3">{String(i + 1).padStart(2, "0")}.</span>
              {item.label.toLowerCase()}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        <ThemeToggle />

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="grid h-8 w-8 place-items-center rounded-btn border border-line bg-surface-1 text-fg min-[1100px]:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open ? (
        <nav
          className={cn(
            "border-t border-line px-6 pb-5 pt-2 font-mono text-[15px] min-[1100px]:hidden",
            "flex flex-col",
          )}
          aria-label="Mobile navigation"
        >
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-3 text-fg last:border-b-0"
            >
              <span className="text-fg-3">{String(i + 1).padStart(2, "0")}.</span>{" "}
              {item.label.toLowerCase()}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
