import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { useLagosTime } from "../../hooks/useLagosTime";
import { EDITORIAL_EASE } from "../../utils/motion";
import { ProfileAvatar } from "../shared/ProfileAvatar";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#principles", label: "How I work" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

function RollLabel({ children }: { children: string }) {
  return (
    <>
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </>
  );
}

interface SiteHeaderProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function SiteHeader({ onOpenResume }: SiteHeaderProps) {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 34, restDelta: 0.001 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const time = useLagosTime();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 320);
    setScrolled(latest > 40);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      {/* Reading progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 z-[55] h-[3px] origin-left bg-sun pointer-events-none"
      />

      <motion.header
        initial={false}
        animate={{ y: hidden && !menuOpen ? "-130%" : "0%" }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3"
      >
        <div
          style={{ ["--d" as string]: "1300ms" }}
          className={`fade-up mx-auto max-w-[1440px] h-14 flex items-center justify-between gap-4 rounded-2xl pl-2 pr-2 sm:pr-3 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
            scrolled || menuOpen
              ? "bg-[rgba(17,17,15,0.78)] backdrop-blur-xl shadow-[0_12px_32px_-18px_rgba(0,0,0,0.9)]"
              : "bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5 min-w-0 rounded-full pr-2">
            <ProfileAvatar size="sm" className="transition-transform duration-500 group-hover:rotate-[-8deg]" />
            <span className="font-display text-[15px] font-semibold tracking-[-0.02em] whitespace-nowrap">
              Mahmud Tella
            </span>
          </a>

          <nav aria-label="Page sections" className="hidden lg:flex items-center gap-7 text-sm text-ink-secondary">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="roll-link hover:text-ink transition-colors">
                <RollLabel>{item.label}</RollLabel>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <span className="hidden md:inline font-mono text-xs text-ink-muted tnum" aria-live="off">
              Lagos {time ?? "--:--"}
            </span>
            <button
              type="button"
              onClick={(e) => onOpenResume(e.currentTarget)}
              className="group inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-sun text-sun-ink text-sm font-medium transition-transform duration-300 hover:scale-[1.04] active:scale-[0.97] cursor-pointer"
            >
              Resume
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-45"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden relative w-10 h-10 rounded-full border border-line-strong flex items-center justify-center cursor-pointer"
            >
              <motion.span
                aria-hidden="true"
                animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="absolute w-4 h-[1.5px] bg-ink rounded-full"
              />
              <motion.span
                aria-hidden="true"
                animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="absolute w-4 h-[1.5px] bg-ink rounded-full"
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="lg:hidden fixed inset-0 z-40 bg-sun text-sun-ink flex flex-col justify-end px-5 pb-10 pt-24"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV.map((item, i) => (
                <span key={item.href} className="overflow-hidden border-b border-sun-ink/15">
                  <motion.a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.7, ease: EDITORIAL_EASE, delay: 0.12 + i * 0.05 }}
                    className="flex items-center justify-between py-3 font-display text-[clamp(2.4rem,11vw,4rem)] font-semibold tracking-[-0.035em] leading-none"
                  >
                    {item.label}
                    <ArrowUpRight className="w-7 h-7" aria-hidden="true" />
                  </motion.a>
                </span>
              ))}
            </nav>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-8 font-mono text-xs tnum"
            >
              {plainBio.email} · Lagos {time ?? "--:--"}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
