import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { useLagosTime } from "../../hooks/useLagosTime";
import { EDITORIAL_EASE } from "../../utils/motion";

function formatElapsed(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function SpaceHero() {
  const lagosTime = useLagosTime();
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative min-h-[100svh] flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-28 pb-10"
    >
      {/* Top telemetry bar */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60 tnum">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-white">SECTOR 01 / ORBITAL ENTRY</span>
          <span>LAGOS {lagosTime ?? "--:--"} WAT</span>
          <span>T+{formatElapsed(elapsedSeconds)}</span>
        </div>
        <div className="flex items-center gap-2 text-white/80">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" aria-hidden="true" />
          <span>{plainBio.availability}</span>
        </div>
      </div>

      {/* Main hero block, left-weighted so the 3D wireframe planet breathes on the right */}
      <div className="max-w-[1440px] w-full mx-auto my-auto py-14 lg:py-20">
        <div className="max-w-2xl space-y-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="font-mono text-xs uppercase tracking-[0.16em] text-white/65"
          >
            {plainBio.handle} · {plainBio.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
            className="font-display font-semibold text-white tracking-[-0.045em] leading-[0.9] text-[clamp(3.2rem,9.2vw,7.4rem)]"
          >
            {plainBio.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: EDITORIAL_EASE }}
            className="text-xl sm:text-2xl text-white/90 font-normal leading-snug max-w-[34ch]"
          >
            {plainBio.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: EDITORIAL_EASE }}
            className="text-sm sm:text-base text-white/65 leading-relaxed max-w-[48ch]"
          >
            {plainBio.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
            >
              <span>Inspect 6 projects</span>
              <ArrowDown
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-white/25 bg-black/50 backdrop-blur-md text-white text-sm font-medium hover:border-white/60 transition-colors"
            >
              <span>Open a channel</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom coordinate rail */}
      <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between gap-4 border-t border-white/15 pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
        <span>6.5244° N, 3.3792° E · {plainBio.location}</span>
        <span className="inline-flex items-center gap-2 text-white/70">
          <span>Scroll to fly</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}
