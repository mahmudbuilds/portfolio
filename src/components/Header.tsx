import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import {
  Mail,
  Copy,
  Check,
  FileText,
  ArrowUpRight,
  Sun,
  Moon,
  Download,
} from "lucide-react";
import { developerBio } from "../data/portfolioData";
import type { Theme } from "../hooks/useTheme";
import { HeroWaveform } from "./HeroWaveform";
import { copyToClipboard } from "../utils/clipboard";
import { EditorialRule, MaskReveal } from "./MotionPrimitives";
import { SNAPPY_SPRING, EDITORIAL_EASE } from "../utils/motion";

const NAV_ITEMS = [
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "approach", label: "Approach" },
] as const;

interface SiteNavProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function SiteNav({ onOpenResume, theme, onToggleTheme }: SiteNavProps) {
  const [activeSection, setActiveSection] = useState<string>("");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-paper/92 backdrop-blur-md border-b border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="group inline-flex items-center gap-2 font-mono text-xs sm:text-sm tracking-[-0.01em] text-ink hover:text-accent transition-colors shrink-0 py-2"
        >
          <span
            className="w-2 h-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
            aria-hidden="true"
          />
          <span>{developerBio.handle}</span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 text-sm text-ink-secondary"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                    isActive ? "text-ink font-medium" : "hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill-desktop"
                      transition={SNAPPY_SPRING}
                      className="absolute inset-0 rounded-md bg-surface border border-line"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <span className="hidden md:inline-block h-4 w-px bg-line shrink-0" aria-hidden="true" />

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            transition={SNAPPY_SPRING}
            onClick={(e) => onOpenResume(e.currentTarget)}
            className="px-3 py-1.5 rounded-md border border-line-strong hover:border-ink hover:bg-surface text-xs sm:text-sm font-medium text-ink transition-colors cursor-pointer shrink-0 min-h-[36px]"
          >
            Resume
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={SNAPPY_SPRING}
            onClick={onToggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-md text-ink-secondary hover:text-ink hover:bg-surface transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                >
                  <Sun className="w-4 h-4" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 45, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -45, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                >
                  <Moon className="w-4 h-4" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Full-Width Section Navigation Strip (zero clipping on 390px) */}
      <nav
        aria-label="Mobile section navigation"
        className="md:hidden border-t border-line/70 px-4 py-1.5 flex items-center justify-between gap-1 text-xs text-ink-secondary"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`relative px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                isActive ? "text-ink font-medium" : "hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill-mobile"
                  transition={SNAPPY_SPRING}
                  className="absolute inset-0 rounded-md bg-surface border border-line"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Continuous Scroll-Linked Progress Hairline */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full bg-accent origin-left"
        style={{ scaleX: smoothProgress }}
      />
    </header>
  );
}

interface HeroSectionProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(developerBio.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section aria-label="Introduction" className="space-y-8 sm:space-y-10">
      {/* Poster-Scale Editorial Display Header */}
      <div className="space-y-5 sm:space-y-6">
        <MaskReveal duration={0.72}>
          <h1 className="font-serif text-[clamp(3.15rem,7.8vw,5.75rem)] leading-[0.95] tracking-[-0.032em] font-normal text-ink text-balance">
            {developerBio.name}
            <span className="text-accent" aria-hidden="true">
              .
            </span>
          </h1>
        </MaskReveal>

        <MaskReveal delay={0.1} duration={0.72}>
          <p className="font-serif text-2xl sm:text-3xl md:text-[2.15rem] leading-[1.22] tracking-[-0.02em] text-ink-secondary max-w-[36ch] font-normal text-balance">
            Full-stack software engineer building resilient web applications,
            transactional backends, and{" "}
            <em className="italic text-accent font-normal">fast interfaces</em>.
          </p>
        </MaskReveal>
      </div>

      <EditorialRule className="bg-line-strong/80" delay={0.18} />

      {/* Asymmetric 12-Column Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-12">
        <div className="lg:col-span-7 space-y-7">
          {/* Structured Architectural Facts Strip */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
            <div className="space-y-1.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted">
                Availability
              </dt>
              <dd className="flex items-center gap-2.5 text-sm sm:text-[15px] font-medium text-ink">
                <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                  <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-accent/60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
                </span>
                <span>{developerBio.availability}</span>
              </dd>
              <dd className="text-xs sm:text-[13px] font-mono text-ink-muted">
                {developerBio.location} · {developerBio.timezone}
              </dd>
            </div>

            <div className="space-y-1.5 sm:border-l sm:border-line sm:pl-8">
              <dt className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted">
                Daily Stack
              </dt>
              <dd className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                Shipping end-to-end with TypeScript, React, Next.js, Python,
                PostgreSQL, and Convex.
              </dd>
            </div>
          </dl>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <motion.a
              href={`mailto:${developerBio.email}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={SNAPPY_SPRING}
              className="group inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover text-accent-ink text-sm font-medium transition-colors min-h-[46px]"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Email me</span>
              <ArrowUpRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={SNAPPY_SPRING}
              onClick={(e) => onOpenResume(e.currentTarget)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-line-strong hover:border-ink hover:bg-surface text-ink text-sm font-medium transition-colors cursor-pointer min-h-[46px]"
            >
              <FileText className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
              <span>View resume</span>
            </motion.button>
          </div>

          {/* Secondary Utility & Social Row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-secondary">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors cursor-pointer min-h-[44px]"
              title={`Copy ${developerBio.email}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-1.5 text-accent font-medium"
                  >
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Copied email</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
                    <span>Copy email</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href={developerBio.resumePdfUrl}
              download
              className="editorial-link gap-1.5 hover:text-ink transition-colors min-h-[44px]"
            >
              <Download className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
              <span>PDF resume</span>
            </a>

            <a
              href={developerBio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link gap-1 hover:text-ink transition-colors min-h-[44px]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
            </a>

            <a
              href={developerBio.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link gap-1 hover:text-ink transition-colors min-h-[44px]"
            >
              <span>X / Twitter</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Inverted High-Contrast Interactive Instrument */}
        <div className="lg:col-span-5">
          <HeroWaveform />
        </div>
      </div>
    </section>
  );
}
