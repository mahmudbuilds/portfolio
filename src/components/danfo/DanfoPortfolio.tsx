import { About } from "./About";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { Principles } from "./Principles";
import { SiteHeader } from "./SiteHeader";
import { Stack } from "./Stack";
import { Work } from "./Work";
import "./danfo.css";

interface DanfoPortfolioProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function DanfoPortfolio({ onOpenResume }: DanfoPortfolioProps) {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:z-[70] focus:top-2 focus:left-2 focus:px-4 focus:py-3 focus:rounded-full focus:bg-sun-ink focus:text-white"
      >
        Skip to the work
      </a>
      <SiteHeader onOpenResume={onOpenResume} />
      <main>
        <Hero />
        <Work />
        <Principles />
        <About />
        <Stack />
      </main>
      <Contact onOpenResume={onOpenResume} />
    </>
  );
}
