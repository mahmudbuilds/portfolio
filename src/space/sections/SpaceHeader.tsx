import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, ArrowUpRight, Menu, X } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { EDITORIAL_EASE } from "../../utils/motion";
import { ProfileAvatar } from "../../components/shared/ProfileAvatar";

const NAV_ITEMS = [
  { href: "#work", label: "Work" },
  { href: "#principles", label: "Principles" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export function SpaceHeader() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
      {/* Top monochrome scroll trajectory bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-white pointer-events-none"
      />

      <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3">
        <div className="mx-auto max-w-[1440px] h-14 px-2.5 sm:px-4 rounded-xl bg-black/72 backdrop-blur-xl border border-white/15 flex items-center justify-between gap-4">
          <a href="#top" className="group flex items-center gap-2.5 min-w-0">
            <ProfileAvatar
              size="sm"
              className="border-white/30 grayscale contrast-125 transition-transform duration-500 group-hover:rotate-[-8deg]"
            />
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-white whitespace-nowrap">
                {plainBio.name}
              </span>
              <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 border border-white/20 px-1.5 py-0.5 rounded">
                /space
              </span>
            </div>
          </a>

          <nav aria-label="Space sections" className="hidden lg:flex items-center gap-7 text-xs font-mono uppercase tracking-[0.12em] text-white/65">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-white/20 text-xs font-mono uppercase tracking-[0.08em] text-white/80 hover:text-white hover:border-white/50 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Earth</span>
            </a>

            <a
              href={plainBio.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white text-black text-xs font-mono uppercase tracking-[0.08em] font-medium hover:bg-white/90 transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="space-mobile-menu"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              className="lg:hidden w-9 h-9 rounded-lg border border-white/20 flex items-center justify-center text-white cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="space-mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="lg:hidden fixed inset-0 z-30 bg-black/95 backdrop-blur-xl flex flex-col justify-between px-6 pt-24 pb-10"
          >
            <nav aria-label="Mobile sections" className="flex flex-col divide-y divide-white/15 border-y border-white/15">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-5 flex items-center justify-between font-display text-3xl font-semibold tracking-[-0.03em] text-white"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-white/45 tnum">0{idx + 1}</span>
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-white/60" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 font-mono text-xs text-white/65">
              <a
                href={plainBio.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white underline underline-offset-4"
              >
                Resume PDF <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a href="/" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back to Earth
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
