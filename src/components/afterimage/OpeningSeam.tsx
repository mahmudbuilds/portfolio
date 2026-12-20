import { useState } from "react";
import { Check, Copy, Moon, Sun } from "lucide-react";
import { afterimageBio, seamProjects } from "../../data/afterimageData";
import { copyToClipboard } from "../../utils/clipboard";
import type { Theme } from "../../hooks/useTheme";

interface OpeningSeamProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

/**
 * Opening section built on Taste Skill 2.6 `afterimage`.
 * Leads with choice 2 (Vesper) and aligns the finished screen with the rule behind it on one seam.
 */
export function OpeningSeam({
  theme,
  onToggleTheme,
  onOpenResume,
}: OpeningSeamProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const featured = seamProjects[1]; // Choice 2: Vesper

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(afterimageBio.email);
    if (ok) {
      setCopyError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } else {
      setCopied(false);
      setCopyError(true);
    }
  };

  return (
    <section id="top" className="ts-afterimage" aria-labelledby="hero-title">
      <nav className="menu" aria-label="Main navigation">
        <a href="#top" rel="home">
          {afterimageBio.name}
        </a>
        <a href="#work">Work</a>
        <a href="#compare">Compare</a>
        <a href="#index">Index</a>
        <a href="#about">About</a>
        <button
          type="button"
          onClick={(e) => onOpenResume(e.currentTarget)}
          className="max-[820px]:min-h-[44px] max-[820px]:inline-flex max-[820px]:items-center"
        >
          Resume
        </button>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          className="inline-flex items-center justify-center gap-1.5 max-[820px]:min-w-[44px] max-[820px]:min-h-[44px]"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span className="sr-only">
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </span>
        </button>
      </nav>

      <h1 id="hero-title" className="title">
        Full-stack apps built to stay steady.
      </h1>

      <p className="context">
        Software engineer in Nigeria working remotely with product teams. Each
        project below pairs the finished screen with the rule that keeps it
        working.
      </p>

      <div className="action flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2.5">
        <button type="button" onClick={handleCopyEmail} className="ts-button">
          {copied ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Email copied</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copy email</span>
            </>
          )}
        </button>
        {copyError && (
          <span className="text-sm text-ink-muted" role="status">
            Copy failed. Email: {afterimageBio.email}
          </span>
        )}
      </div>

      {/* Left of seam: named original (what people see) */}
      <div className="work relative overflow-hidden bg-surface border border-line border-r-0 max-[820px]:border-r max-[820px]:border-b-0">
        <picture className="block w-full h-full">
          <source srcSet={featured.screenshotWebp} type="image/webp" />
          <img
            src={featured.screenshotPng}
            alt={featured.screenshotAlt}
            width={1280}
            height={800}
            className="w-full h-full object-cover object-center block"
          />
        </picture>
      </div>

      {/* Right of seam: matching rule panel (how it works inside) */}
      <div className="other bg-surface-elevated border border-line p-6 sm:p-9 flex flex-col justify-center gap-5">
        <p className="text-xl sm:text-2xl font-semibold leading-snug text-ink max-w-[34ch]">
          {featured.title}: {featured.ruleTitle.toLowerCase()}
        </p>
        <ol className="space-y-3 text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[46ch] list-decimal pl-5">
          {featured.ruleLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <div className="pt-1">
          <a href="#compare" className="ts-button-link">
            Compare all 3 apps
          </a>
        </div>
      </div>
    </section>
  );
}
