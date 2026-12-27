import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { EDITORIAL_EASE } from "../../utils/motion";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#principles", label: "How I work" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

/** Follows which section sits under the header, for aria-current and the nav highlight. */
function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" }
    );
    for (const id of ["top", ...NAV.map((item) => item.href.slice(1))]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

interface SiteHeaderProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function SiteHeader({ onOpenResume }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const busX = useTransform(scrollYProgress, (value) => `calc(${value} * (100vw - 36px))`);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 text-sun-ink">
      <div className="relative z-10 bg-sun border-b-[6px] border-sun-ink">
        <div className="max-w-[1440px] mx-auto h-[58px] px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <a href="#top" onClick={() => setMenuOpen(false)} className="font-display text-xl sm:text-2xl leading-none whitespace-nowrap">
            <span className="carve">{plainBio.name}</span>
          </a>

          <nav aria-label="Page sections" className="hidden lg:flex items-center gap-1 text-[15px] font-semibold">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === item.href ? "true" : undefined}
                className="px-3.5 py-2 rounded-full hover:bg-sun-ink/10 aria-[current]:bg-sun-ink aria-[current]:text-sun transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={(e) => onOpenResume(e.currentTarget)}
              className="h-11 px-4 rounded-full text-[15px] font-semibold underline decoration-2 underline-offset-4 hover:bg-sun-ink hover:text-sun hover:no-underline transition-colors cursor-pointer"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden grid place-items-center w-11 h-11 -mr-2.5 cursor-pointer"
            >
              {menuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Reading progress: a small danfo driving along the stripe */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 46 24"
        style={{ x: busX }}
        className="absolute z-20 left-0 bottom-[4px] w-9 h-[19px] pointer-events-none"
      >
        <path d="M2 19V6q0-4 4-4h26l8 8q4 1 4 5v4Z" fill="#ffc21a" stroke="#14110a" strokeWidth="2.5" />
        <path d="M7 6h6v5H7ZM16 6h6v5h-6ZM25 6h6l4 5H25Z" fill="#fff" />
        <path d="M2 14.5h42" stroke="#14110a" strokeWidth="2" />
        <circle cx="12" cy="19.5" r="4" fill="#14110a" />
        <circle cx="35" cy="19.5" r="4" fill="#14110a" />
      </motion.svg>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="lg:hidden absolute inset-x-0 top-0 h-[100dvh] bg-sun pt-[64px] flex flex-col justify-center px-5"
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 border-b-[5px] border-sun-ink last:border-0 font-display text-[clamp(2rem,10vw,3.6rem)] leading-none"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
