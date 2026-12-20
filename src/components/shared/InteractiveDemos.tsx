import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, RotateCcw, Check, ShieldCheck, ArrowRight } from "lucide-react";
import type { PlainProject } from "../../data/conceptsData";
import { SNAPPY_SPRING, TIGHT_SPRING } from "../../utils/motion";

export function ProjectMiniDemo({ projectId }: { projectId: PlainProject["id"] }) {
  switch (projectId) {
    case "rumi":
      return <RumiMiniDemo />;
    case "inventry":
      return <InventryMiniDemo />;
    case "resonance":
      return <ResonanceMiniDemo />;
    case "resumind":
      return <ResuMindMiniDemo />;
    case "vesper":
      return <VesperMiniDemo />;
    case "flow-batch-automator":
      return <FlowBatchMiniDemo />;
  }
}

function RumiMiniDemo() {
  const [paidCount, setPaidCount] = useState(2);
  const roommates = [
    { name: "Tobi", amount: "₦4,000" },
    { name: "Amina", amount: "₦4,000" },
    { name: "Dayo", amount: "₦4,000" },
  ];
  const isSettled = paidCount === roommates.length;

  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <p className="text-xs font-medium text-ink">Shared Electricity Pot · ₦12,000</p>
          <p className="text-xs text-ink-muted">
            {isSettled
              ? "Pot hit 100%. Prepaid meter token issued automatically."
              : "Tap to mark the final roommate share as verified."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaidCount(isSettled ? 2 : 3)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-ink text-xs font-medium cursor-pointer"
        >
          {isSettled ? (
            <>
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset pot</span>
            </>
          ) : (
            <>
              <Check className="w-3 h-3" aria-hidden="true" />
              <span>Pay final share</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {roommates.map((mate, idx) => {
          const paid = idx < paidCount;
          return (
            <div
              key={mate.name}
              className="rounded-lg bg-surface-elevated border border-line px-3 py-2 flex items-center justify-between gap-2 text-xs"
            >
              <span className="font-medium text-ink">
                {mate.name} · {mate.amount}
              </span>
              <span className={`font-mono text-[10px] ${paid ? "signal-green" : "text-ink-muted"}`}>
                {paid ? "Paid" : "Pending"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InventryMiniDemo() {
  const [step, setStep] = useState<"ready" | "running" | "locked" | "done">("ready");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((id) => window.clearTimeout(id));
  }, []);

  const run = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    setStep("running");
    const t1 = window.setTimeout(() => setStep("locked"), 550);
    const t2 = window.setTimeout(() => setStep("done"), 1350);
    timers.current = [t1, t2];
  };

  const stock = step === "done" ? 0 : 1;

  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <p className="text-xs font-medium text-ink">Try two people buying the last item</p>
          <p className="text-xs text-ink-muted">
            Both click Buy at the exact same moment.
          </p>
        </div>
        <button
          type="button"
          onClick={run}
          disabled={step === "running" || step === "locked"}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-ink text-xs font-medium cursor-pointer disabled:opacity-50"
        >
          {step === "ready" || step === "done" ? (
            <>
              {step === "done" ? (
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
              ) : (
                <Play className="w-3 h-3" aria-hidden="true" />
              )}
              {step === "done" ? "Run again" : "Send both orders"}
            </>
          ) : (
            "Checking…"
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="rounded-lg bg-surface-elevated border border-line p-3 space-y-1">
          <p className="text-ink-muted">Shopper A</p>
          <p className="font-medium text-ink">
            {step === "ready" && "Waiting to buy 1"}
            {step === "running" && "Sending order…"}
            {step === "locked" && "Holding item briefly"}
            {step === "done" && "Order confirmed"}
          </p>
        </div>

        <div className="rounded-lg bg-surface-elevated border border-line p-3 text-center flex flex-col justify-center">
          <p className="text-ink-muted">Stock remaining</p>
          <p className="text-xl font-semibold tabular-nums text-ink">{stock}</p>
        </div>

        <div className="rounded-lg bg-surface-elevated border border-line p-3 space-y-1">
          <p className="text-ink-muted">Shopper B</p>
          <p className={`font-medium ${step === "done" ? "signal-amber" : "text-ink"}`}>
            {step === "ready" && "Waiting to buy 1"}
            {step === "running" && "Sending order…"}
            {step === "locked" && "Waiting in line"}
            {step === "done" && "Stopped: Sold out"}
          </p>
        </div>
      </div>
    </div>
  );
}

function ResonanceMiniDemo() {
  const [simulateBusy, setSimulateBusy] = useState(true);
  const [status, setStatus] = useState<"idle" | "trying" | "switched" | "ready">("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((id) => window.clearTimeout(id));
  }, []);

  const generate = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    setStatus("trying");
    if (simulateBusy) {
      const t1 = window.setTimeout(() => setStatus("switched"), 600);
      const t2 = window.setTimeout(() => setStatus("ready"), 1350);
      timers.current = [t1, t2];
    } else {
      const t1 = window.setTimeout(() => setStatus("ready"), 650);
      timers.current = [t1];
    }
  };

  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-3.5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <label className="inline-flex items-center gap-2 text-xs text-ink-secondary cursor-pointer select-none">
          <input
            type="checkbox"
            checked={simulateBusy}
            onChange={(e) => {
              setSimulateBusy(e.target.checked);
              setStatus("idle");
            }}
            className="accent-ink w-3.5 h-3.5"
          />
          Pretend the main line is busy
        </label>
        <button
          type="button"
          onClick={generate}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-ink text-xs font-medium cursor-pointer"
        >
          <Play className="w-3 h-3" aria-hidden="true" />
          Generate clip
        </button>
      </div>

      <div className="rounded-lg bg-surface-elevated border border-line px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs">
        <span className="text-ink-muted">Status</span>
        <span className="font-medium text-ink">
          {status === "idle" && "Ready to generate narration"}
          {status === "trying" && "Calling main voice line…"}
          {status === "switched" && "Main line busy → switching to backup automatically"}
          {status === "ready" &&
            (simulateBusy
              ? "Audio ready via backup line (zero error)"
              : "Audio ready via main line")}
        </span>
      </div>
    </div>
  );
}

function ResuMindMiniDemo() {
  const [mode, setMode] = useState<"jumbled" | "clean">("clean");

  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-xs font-medium text-ink">Compare how a two-column PDF gets read</p>
        <div className="inline-flex p-0.5 rounded-lg bg-surface-elevated border border-line">
          {(["jumbled", "clean"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`relative px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                mode === item ? "text-accent-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              {mode === item && (
                <motion.span
                  layoutId="resumind-demo-pill"
                  transition={TIGHT_SPRING}
                  className="absolute inset-0 rounded-md bg-accent"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">
                {item === "jumbled" ? "Normal reader" : "ResuMind"}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === "jumbled" ? (
          <motion.div
            key="jumbled"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="rounded-lg bg-surface-elevated border border-line p-3 text-xs font-mono text-ink-muted leading-relaxed"
          >
            “Led product redesign Skills: TypeScript, React at Acme Corp Built fast web tools Education: B.Sc.”
          </motion.div>
        ) : (
          <motion.div
            key="clean"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="rounded-lg bg-surface-elevated border border-line p-3 text-xs text-ink flex items-start gap-2.5 leading-relaxed"
          >
            <ShieldCheck className="w-4 h-4 signal-green shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Experience:</strong> Led product redesign at Acme Corp. Built fast web tools.{" "}
              <strong>Skills:</strong> TypeScript, React. (Read privately on your device.)
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function VesperMiniDemo() {
  const [tab, setTab] = useState<"notes" | "shortcuts" | "offline">("notes");
  const copy = {
    notes: "Your notes open immediately with no loading spinner.",
    shortcuts: "Jump to search, create a note, or switch themes without touching a mouse.",
    offline: "Every word saves quietly in your browser. Unplug Wi-Fi and keep typing.",
  };

  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
      <div className="flex items-center gap-1.5 flex-wrap">
        {(
          [
            { id: "notes", label: "Quick note" },
            { id: "shortcuts", label: "Shortcuts" },
            { id: "offline", label: "Offline save" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`relative px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              tab === item.id ? "text-accent-ink" : "text-ink-muted hover:text-ink"
            }`}
          >
            {tab === item.id && (
              <motion.span
                layoutId="vesper-demo-pill"
                transition={SNAPPY_SPRING}
                className="absolute inset-0 rounded-lg bg-accent"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="rounded-lg bg-surface-elevated border border-line px-3.5 py-2.5 text-xs text-ink-secondary flex items-center justify-between gap-2">
        <span>{copy[tab]}</span>
        <span className="font-mono text-[10px] signal-green shrink-0">Saved</span>
      </div>
    </div>
  );
}

function FlowBatchMiniDemo() {
  const [doneCount, setDoneCount] = useState(0);
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => timers.current.forEach((id) => window.clearTimeout(id));
  }, []);

  const runQueue = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    setRunning(true);
    setDoneCount(0);
    const t1 = window.setTimeout(() => setDoneCount(1), 350);
    const t2 = window.setTimeout(() => setDoneCount(2), 750);
    const t3 = window.setTimeout(() => {
      setDoneCount(3);
      setRunning(false);
    }, 1150);
    timers.current = [t1, t2, t3];
  };

  const files = ["01_desk_setup.png", "02_product_shot.png", "03_warm_sunset.png"];

  return (
    <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-xs font-medium text-ink">Watch a sample queue save with zero pop-ups</p>
        <button
          type="button"
          onClick={runQueue}
          disabled={running}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-ink text-xs font-medium cursor-pointer disabled:opacity-50"
        >
          <span>{doneCount === 3 ? "Replay queue" : running ? "Saving…" : "Run queue"}</span>
          <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {files.map((file, idx) => {
          const isDone = idx < doneCount;
          return (
            <div
              key={file}
              className="rounded-lg bg-surface-elevated border border-line px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
            >
              <span className="font-mono text-ink truncate">{file}</span>
              {isDone ? (
                <Check className="w-3.5 h-3.5 signal-green shrink-0" aria-hidden="true" />
              ) : (
                <span className="text-ink-muted shrink-0">Waiting</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
