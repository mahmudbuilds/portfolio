import { useEffect, useState } from "react";
import { plainBio } from "../../data/conceptsData";
import { SiteHeader } from "./SiteHeader";
import { Hero } from "./Hero";
import { CrossingBands, Manifesto } from "./Bands";
import { StackedWork } from "./StackedWork";
import { Principles } from "./Principles";
import { About } from "./About";
import { Stack } from "./Stack";
import { Contact } from "./Contact";

interface CinematicPortfolioProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function CinematicPortfolio({ onOpenResume }: CinematicPortfolioProps) {
  const [curtainDone, setCurtainDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setCurtainDone(true), 1700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink relative">
      {/* Intro curtain: plays immediately via pure CSS, unmounts cleanly after lifting */}
      {!curtainDone && (
        <div aria-hidden="true" className="intro-curtain">
          <div className="overflow-hidden">
            <span className="intro-curtain__word font-display font-semibold tracking-[-0.04em] leading-[0.9] text-[clamp(3rem,12vw,11rem)] [font-stretch:88%]">
              {plainBio.name}
            </span>
          </div>
        </div>
      )}

      <SiteHeader onOpenResume={onOpenResume} />

      <main>
        <Hero />
        <CrossingBands />
        <Manifesto />
        <StackedWork />
        <Principles />
        <About />
        <Stack />
      </main>

      <Contact onOpenResume={onOpenResume} />
    </div>
  );
}
