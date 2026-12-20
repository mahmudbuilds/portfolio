import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

type SimState = "ready" | "running" | "done";

/**
 * Piece 4 (Crop): enlarges one concrete systems problem inside Inventry.
 * Clearly labeled as an interactive sample example.
 */
export function InventryCrop() {
  const [simState, setSimState] = useState<SimState>("ready");

  const runSimulation = () => {
    setSimState("running");
    setTimeout(() => {
      setSimState("done");
    }, 320);
  };

  const resetSimulation = () => setSimState("ready");

  const stockCount = simState === "ready" ? 1 : 0;

  return (
    <section
      id="inventry"
      className="piece-4 scroll-mt-10"
      aria-labelledby="inventry-heading"
    >
      {/* Small source frame */}
      <div className="other bg-surface border border-line p-5 space-y-2">
        <p className="text-sm font-medium text-ink">
          Inventry · interactive example
        </p>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Sample warehouse item with <strong>1 unit left</strong>. Two shoppers
          click Buy at the exact same moment.
        </p>
      </div>

      {/* Enlarged detail */}
      <div className="work bg-surface-elevated border border-line p-5 sm:p-9 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
          <div className="space-y-1">
            <h2
              id="inventry-heading"
              className="text-2xl sm:text-4xl font-semibold tracking-normal text-ink"
            >
              Two orders, one item left.
            </h2>
            <p className="text-sm text-ink-muted">
              Sample simulation showing PostgreSQL row-level locking in Inventry.
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <span className="text-sm text-ink-muted block">Remaining stock</span>
            <span
              className="text-3xl sm:text-4xl font-semibold tabular-nums text-ink"
              aria-live="polite"
            >
              {stockCount}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="p-4 sm:p-5 bg-surface border border-line space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <span className="text-base font-semibold text-ink">Order A</span>
              <span className="text-sm text-ink-muted tabular-nums break-words">
                Arrived 09:14:02.110
              </span>
            </div>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {simState === "ready" && "Waiting to run."}
              {simState === "running" && "Locks item row, checks stock (1 left), lowers count to 0."}
              {simState === "done" && "Approved. Item row locked while count dropped from 1 to 0."}
            </p>
          </div>

          <div className="p-4 sm:p-5 bg-surface border border-line space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <span className="text-base font-semibold text-ink">Order B</span>
              <span className="text-sm text-ink-muted tabular-nums break-words">
                Arrived 09:14:02.110
              </span>
            </div>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {simState === "ready" && "Waiting to run."}
              {simState === "running" && "Waits briefly behind Order A's lock."}
              {simState === "done" && "Stopped cleanly. Sees 0 left and replies Out of stock."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={runSimulation}
            disabled={simState === "running"}
            className="ts-button"
          >
            {simState === "running"
              ? "Checking stock..."
              : simState === "done"
                ? "Run again"
                : "Send 2 orders at once"}
          </button>
          {simState !== "ready" && (
            <button
              type="button"
              onClick={resetSimulation}
              className="ts-button-quiet"
            >
              Reset stock to 1
            </button>
          )}
        </div>
      </div>

      {/* Inset caption */}
      <div className="context space-y-3">
        <p className="text-base text-ink-secondary leading-relaxed">
          Without a lock, both orders read 1 remaining and sell stock that does
          not exist. Serializing the checkout row adds a short wait only when
          two buyers hit the same item together, so counts never go negative.
        </p>
        <div className="flex flex-wrap gap-6">
          <a
            href="https://inventry-roan.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="ts-button-link"
          >
            <span>Open Inventry</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
          <a
            href="https://github.com/mahmudbuilds/inventry"
            target="_blank"
            rel="noopener noreferrer"
            className="ts-button-link"
          >
            <span>Read source code</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
