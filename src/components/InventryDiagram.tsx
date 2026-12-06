import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { RotateCcw, Play } from "lucide-react";
import { SNAPPY_SPRING, EDITORIAL_EASE } from "../utils/motion";

type SimPhase = "idle" | "racing" | "locked" | "resolved";

export function InventryDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.45 });
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<SimPhase>(() =>
    prefersReducedMotion ? "resolved" : "resolved"
  );
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const runSimulation = useCallback(() => {
    clearTimers();
    if (prefersReducedMotion) {
      setPhase("resolved");
      return;
    }

    setPhase("racing");
    const t1 = window.setTimeout(() => setPhase("locked"), 700);
    const t2 = window.setTimeout(() => setPhase("resolved"), 1650);
    timersRef.current = [t1, t2];
  }, [clearTimers, prefersReducedMotion]);

  // Run one authored demonstration when first scrolled into view
  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;
    const t0 = window.setTimeout(() => {
      runSimulation();
    }, 220);
    return () => {
      window.clearTimeout(t0);
      clearTimers();
    };
  }, [isInView, prefersReducedMotion, runSimulation, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  const isRunning = phase === "racing" || phase === "locked";
  const lockActive = phase === "locked" || phase === "resolved";
  const resolved = phase === "resolved";
  const currentQty = resolved ? 0 : 1;

  const statusLabel =
    phase === "racing"
      ? "2 simultaneous checkouts arrived"
      : phase === "locked"
        ? "Row locked · A writes, B queued"
        : "Invariant held · stock ≥ 0";

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-paper flex flex-col justify-between p-5 sm:p-6 select-none gap-4"
      role="region"
      aria-label="Interactive PostgreSQL concurrency simulator showing two simultaneous checkout requests serialized by SELECT FOR UPDATE so Order A commits stock to zero and Order B receives 409 Conflict"
    >
      {/* Top Telemetry + Replay Control */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono">
          <span className="text-ink-muted uppercase tracking-[0.05em] whitespace-nowrap">
            Concurrency
          </span>
          <span className="text-line-strong" aria-hidden="true">
            /
          </span>
          <motion.span
            key={currentQty}
            initial={{ y: -4, opacity: 0.4 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="tabular-nums text-[#0f766e] dark:text-[#34d399] font-medium whitespace-nowrap"
          >
            SKU-402 · qty = {currentQty}
          </motion.span>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={SNAPPY_SPRING}
          onClick={runSimulation}
          disabled={isRunning}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-line-strong hover:border-ink bg-surface text-ink text-[11px] font-mono font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-default whitespace-nowrap shrink-0"
        >
          {isRunning ? (
            <>
              <Play className="w-3 h-3 text-accent fill-current" aria-hidden="true" />
              <span>Simulating…</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-3 h-3 text-ink-muted" aria-hidden="true" />
              <span>Replay race</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Interactive Sequence SVG */}
      <svg
        viewBox="0 0 560 220"
        className="w-full h-auto max-h-[250px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Incoming Request A */}
        <g>
          <rect
            x="6"
            y="22"
            width="150"
            height="58"
            rx="8"
            className={`fill-surface transition-colors duration-300 ${
              phase === "racing" ? "stroke-ink" : "stroke-line-strong"
            }`}
            strokeWidth={phase === "racing" ? "1.6" : "1.2"}
          />
          <text
            x="18"
            y="45"
            className="fill-ink font-mono"
            fontSize="12"
            fontWeight="600"
          >
            POST /orders (A)
          </text>
          <text x="18" y="65" className="fill-ink-muted font-mono" fontSize="11.5">
            t = 0ms · qty: -1
          </text>
        </g>

        {/* Incoming Request B */}
        <g>
          <rect
            x="6"
            y="138"
            width="150"
            height="58"
            rx="8"
            className={`fill-surface transition-colors duration-300 ${
              phase === "racing" ? "stroke-ink" : "stroke-line-strong"
            }`}
            strokeWidth={phase === "racing" ? "1.6" : "1.2"}
          />
          <text
            x="18"
            y="161"
            className="fill-ink font-mono"
            fontSize="12"
            fontWeight="600"
          >
            POST /orders (B)
          </text>
          <text x="18" y="181" className="fill-ink-muted font-mono" fontSize="11.5">
            t = 0ms · qty: -1
          </text>
        </g>

        {/* Arrows into lock */}
        <path
          d="M156 51 H194 V86 H202"
          className={`transition-colors duration-300 ${
            isRunning || resolved
              ? "stroke-[#0f766e] dark:stroke-[#34d399]"
              : "stroke-ink-muted"
          } ${phase === "racing" ? "signal-flow" : ""}`}
          strokeWidth={phase === "racing" ? "2" : "1.5"}
          strokeDasharray={phase === "racing" ? "6 6" : undefined}
          strokeLinecap="round"
        />
        <path
          d="M156 167 H194 V132 H202"
          className={`transition-colors duration-300 ${
            phase === "racing"
              ? "stroke-accent signal-flow"
              : phase === "locked"
                ? "stroke-accent"
                : "stroke-ink-muted"
          }`}
          strokeWidth={phase === "racing" || phase === "locked" ? "1.8" : "1.4"}
          strokeDasharray="5 5"
          strokeLinecap="round"
        />

        {/* PostgreSQL Row Lock Box */}
        <g>
          <rect
            x="204"
            y="44"
            width="160"
            height="130"
            rx="10"
            className="fill-surface transition-all duration-300"
            stroke={lockActive ? "#0f766e" : "var(--border-strong)"}
            strokeWidth={phase === "locked" ? "2.2" : "1.5"}
          />
          <text
            x="284"
            y="70"
            textAnchor="middle"
            fill="#0f766e"
            className="font-mono dark:fill-[#34d399]"
            fontSize="11.5"
            fontWeight="600"
          >
            POSTGRESQL TXN
          </text>
          <line
            x1="220"
            y1="82"
            x2="348"
            y2="82"
            className="stroke-line"
            strokeWidth="1"
          />
          <text
            x="284"
            y="108"
            textAnchor="middle"
            className="fill-ink font-mono"
            fontSize="12"
            fontWeight="600"
          >
            SELECT FOR UPDATE
          </text>
          <text
            x="284"
            y="130"
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize="11.5"
          >
            {phase === "racing"
              ? "Acquiring row lock…"
              : phase === "locked"
                ? "A holds lock · B waits"
                : "Serializes writes"}
          </text>
          <text
            x="284"
            y="152"
            textAnchor="middle"
            className={`font-mono ${
              phase === "locked"
                ? "fill-accent font-medium"
                : "fill-ink-muted"
            }`}
            fontSize="11"
          >
            {phase === "locked" ? "LOCK ACTIVE" : "A locks · B waits"}
          </text>
        </g>

        {/* Arrows out */}
        <path
          d="M364 86 H386 V51 H402"
          className={`transition-all duration-300 ${
            resolved
              ? "stroke-[#0f766e] dark:stroke-[#34d399] opacity-100"
              : "stroke-line-strong opacity-35"
          } ${phase === "locked" ? "signal-flow opacity-100 stroke-[#0f766e]" : ""}`}
          strokeWidth="1.6"
          strokeDasharray={phase === "locked" ? "6 6" : undefined}
          strokeLinecap="round"
        />
        <path
          d="M364 132 H386 V167 H402"
          className={`transition-all duration-300 ${
            resolved
              ? "stroke-accent opacity-100"
              : "stroke-line-strong opacity-35"
          }`}
          strokeWidth="1.6"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />

        {/* Outcome A: Committed */}
        <g
          className="transition-opacity duration-300"
          style={{ opacity: resolved ? 1 : 0.32 }}
        >
          <rect
            x="404"
            y="22"
            width="150"
            height="58"
            rx="8"
            className="fill-surface"
            stroke="#0f766e"
            strokeWidth={resolved ? "1.6" : "1.1"}
          />
          <text
            x="418"
            y="45"
            fill="#0f766e"
            className="font-mono dark:fill-[#34d399]"
            fontSize="12"
            fontWeight="600"
          >
            200 COMMITTED
          </text>
          <text x="418" y="65" className="fill-ink-muted font-mono" fontSize="11.5">
            qty: 1 → 0 · ok
          </text>
        </g>

        {/* Outcome B: Rejected */}
        <g
          className="transition-opacity duration-300"
          style={{ opacity: resolved ? 1 : 0.32 }}
        >
          <rect
            x="404"
            y="138"
            width="150"
            height="58"
            rx="8"
            className="fill-surface stroke-accent"
            strokeWidth={resolved ? "1.6" : "1.1"}
          />
          <text
            x="418"
            y="161"
            className="fill-accent font-mono"
            fontSize="12"
            fontWeight="600"
          >
            409 REJECTED
          </text>
          <text x="418" y="181" className="fill-ink-muted font-mono" fontSize="11.5">
            qty = 0 · blocked
          </text>
        </g>
      </svg>

      {/* Bottom Live Status Bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap text-[11px] sm:text-xs font-mono text-ink-muted pt-2 border-t border-line/70">
        <span className="whitespace-nowrap">Django REST + PostgreSQL</span>
        <span
          className={`whitespace-nowrap ${
            resolved ? "text-ink font-medium" : "text-accent"
          }`}
        >
          {statusLabel}
        </span>
      </div>
    </div>
  );
}
