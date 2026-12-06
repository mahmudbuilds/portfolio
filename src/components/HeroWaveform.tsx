import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Play, Pause, ArrowDownRight } from "lucide-react";
import { SNAPPY_SPRING, EDITORIAL_EASE } from "../utils/motion";

interface VoicePreset {
  name: string;
  locale: string;
  sampleRate: string;
  durationSec: number;
  phrase: string;
  bars: number[];
}

const PRESETS: VoicePreset[] = [
  {
    name: "Nadia",
    locale: "EN-US",
    sampleRate: "48kHz",
    durationSec: 3.2,
    phrase: "Multi-key failover · Convex actions",
    bars: [
      24, 48, 34, 78, 62, 94, 48, 86, 68, 40, 90, 72, 54, 96, 64, 42, 82, 58,
      36, 74, 52, 88, 40, 62, 46, 30, 66, 44, 76, 50, 36, 22,
    ],
  },
  {
    name: "Tomas",
    locale: "ES-ES",
    sampleRate: "48kHz",
    durationSec: 4.1,
    phrase: "Neural synthesis · 9+ languages",
    bars: [
      36, 64, 80, 50, 88, 56, 72, 44, 96, 66, 52, 78, 90, 42, 60, 84, 70, 48,
      74, 92, 54, 46, 68, 40, 54, 34, 72, 58, 42, 64, 38, 26,
    ],
  },
  {
    name: "Hana",
    locale: "JA-JP",
    sampleRate: "48kHz",
    durationSec: 2.8,
    phrase: "Live mic clone · Cached re-clone",
    bars: [
      20, 38, 56, 44, 70, 86, 62, 48, 74, 94, 80, 54, 66, 50, 88, 72, 42, 60,
      78, 46, 64, 52, 36, 48, 32, 24, 58, 70, 46, 34, 28, 18,
    ],
  },
];

export function HeroWaveform() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0.36);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const preset = PRESETS[activeIndex];

  // Pause non-essential animation loop when scrolled offscreen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth rAF playhead progression
  useEffect(() => {
    if (!isPlaying || !isVisible || prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setProgress((prev) => {
        const next = prev + dt / preset.durationSec;
        return next >= 1 ? next - 1 : next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isVisible, prefersReducedMotion, preset.durationSec]);

  const handleSelectPreset = useCallback((idx: number) => {
    setActiveIndex(idx);
    setProgress(0.18);
  }, []);

  const handleScrub = useCallback((barIdx: number, total: number) => {
    setProgress((barIdx + 0.5) / total);
  }, []);

  const elapsedSec = (progress * preset.durationSec).toFixed(1).padStart(4, "0");
  const totalSec = preset.durationSec.toFixed(1).padStart(4, "0");
  const activeBarCount = Math.floor(progress * preset.bars.length);

  return (
    <motion.aside
      ref={containerRef}
      aria-label="Interactive audio waveform inspired by Resonance"
      initial={{ y: 14 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE }}
      className="relative rounded-2xl bg-stage text-stage-ink border border-stage-line p-5 sm:p-6 flex flex-col justify-between gap-5 overflow-hidden"
    >
      {/* Top Bar: Shared-Element Spring Voice Tabs + Telemetry */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div
          role="tablist"
          aria-label="Voice signal presets"
          className="inline-flex items-center gap-0.5 rounded-lg bg-stage-surface p-1 border border-stage-line"
        >
          {PRESETS.map((item, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectPreset(idx)}
                className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  selected
                    ? "text-stage"
                    : "text-stage-muted hover:text-stage-ink"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="hero-voice-pill"
                    transition={SNAPPY_SPRING}
                    className="absolute inset-0 rounded-md bg-stage-ink"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-stage-muted tabular-nums">
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              isPlaying && !prefersReducedMotion
                ? "bg-stage-accent"
                : "bg-stage-muted/60"
            }`}
            aria-hidden="true"
          />
          <span>
            {preset.locale} · {preset.sampleRate}
          </span>
        </div>
      </div>

      {/* Interactive Scrubbable Waveform Stage */}
      <div className="space-y-3">
        <div className="flex items-center gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={SNAPPY_SPRING}
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause waveform preview" : "Play waveform preview"}
            className="w-12 h-12 rounded-full bg-stage-accent text-[#161614] hover:brightness-105 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isPlaying ? (
                <motion.span
                  key="pause"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="play"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Scrubbable Bar Field */}
          <div
            className="flex-1 flex items-center justify-between gap-[3px] h-16 cursor-pointer select-none"
            role="slider"
            aria-label="Scrub waveform playhead"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            tabIndex={0}
            onMouseLeave={() => setHoveredBar(null)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                setProgress((p) => Math.min(1, p + 0.08));
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                setProgress((p) => Math.max(0, p - 0.08));
              }
            }}
          >
            {preset.bars.map((baseHeight, idx) => {
              const isPast = idx <= activeBarCount;
              const distFromPlayhead = Math.abs(idx - activeBarCount);
              const isNearHead = isPlaying && !prefersReducedMotion && distFromPlayhead <= 2;
              const isHovered = hoveredBar === idx;

              // Subtle kinetic breathing near the active playhead
              const dynamicScale = isHovered
                ? 1.18
                : isNearHead
                  ? 1 + (3 - distFromPlayhead) * 0.07
                  : 1;

              return (
                <button
                  key={`${preset.name}-${idx}`}
                  type="button"
                  tabIndex={-1}
                  aria-label={`Jump to ${Math.round(((idx + 1) / preset.bars.length) * 100)}%`}
                  onMouseEnter={() => setHoveredBar(idx)}
                  onClick={() => handleScrub(idx, preset.bars.length)}
                  className="h-full flex-1 flex items-center justify-center group cursor-pointer focus:outline-none"
                >
                  <motion.span
                    className={`w-[3px] rounded-full block transition-colors duration-150 ${
                      isHovered
                        ? "bg-stage-ink"
                        : isPast
                          ? "bg-stage-accent"
                          : "bg-stage-line group-hover:bg-stage-muted"
                    }`}
                    initial={false}
                    animate={{
                      height: `${baseHeight}%`,
                      scaleY: dynamicScale,
                    }}
                    transition={SNAPPY_SPRING}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Playhead telemetry row */}
        <div className="flex items-center justify-between text-[11px] font-mono text-stage-muted tabular-nums">
          <AnimatePresence mode="wait">
            <motion.span
              key={preset.phrase}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="truncate"
            >
              {preset.phrase}
            </motion.span>
          </AnimatePresence>
          <span className="shrink-0 text-stage-secondary">
            {elapsedSec}s / {totalSec}s
          </span>
        </div>
      </div>

      {/* Footer Bridge to Resonance */}
      <div className="pt-4 border-t border-stage-line flex items-center justify-between gap-3 text-xs">
        <span className="text-stage-muted">
          Click bars to scrub ·{" "}
          <span className="text-stage-ink font-medium">Resonance</span>
        </span>
        <a
          href="#project-resonance"
          className="group inline-flex items-center gap-1 text-stage-accent hover:text-stage-ink font-medium transition-colors py-1"
        >
          <span>Inspect project</span>
          <ArrowDownRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </motion.aside>
  );
}
