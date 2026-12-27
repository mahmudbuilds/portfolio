import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { FileText, KeyRound, Lock, RotateCcw } from "lucide-react";

const STEP_MS = 1100;

/** Plays steps 0..last once the demo scrolls into view, and again on demand. */
function useSteps(last: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || step >= last) return;
    const id = window.setTimeout(() => setStep((s) => (reduce ? last : s + 1)), reduce ? 0 : STEP_MS);
    return () => window.clearTimeout(id);
  }, [inView, step, last, reduce]);

  return [step, { rootRef: ref, done: step >= last, replay: () => setStep(0) }] as const;
}

type Tone = "idle" | "wait" | "good" | "bad";

const TONES: Record<Tone, string> = {
  idle: "bg-[#ecebe6] text-sun-ink",
  wait: "bg-sun text-sun-ink",
  good: "bg-[#0c6b50] text-white",
  bad: "bg-[#b3261e] text-white",
};

function Lane({ icon, name, status, tone }: { icon?: ReactNode; name: string; status: string; tone: Tone }) {
  return (
    <div className={`flex items-center justify-between gap-3 min-h-14 px-4 rounded-xl font-semibold transition-colors duration-300 ${TONES[tone]}`}>
      <span className="flex items-center gap-2.5 min-w-0">
        {icon}
        {name}
      </span>
      <span className="text-right text-[15px]">{status}</span>
    </div>
  );
}

interface DemoFrameProps {
  rootRef: RefObject<HTMLDivElement | null>;
  done: boolean;
  replay: () => void;
  title: ReactNode;
  caption: string;
  children: ReactNode;
}

function DemoFrame({
  rootRef,
  done,
  replay,
  title,
  caption,
  children,
}: DemoFrameProps) {
  return (
    <div ref={rootRef} className="bg-white text-sun-ink rounded-3xl p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4 text-lg font-bold">{title}</div>
      <div className="mt-5 space-y-2.5">{children}</div>
      <div className="mt-5 flex items-center justify-between gap-4 min-h-11">
        <p aria-live="polite" className="leading-snug text-[15px] text-ink-secondary">
          {caption}
        </p>
        <button
          type="button"
          onClick={replay}
          disabled={!done}
          className="shrink-0 inline-flex items-center gap-2 h-11 px-4 rounded-full bg-sun-ink text-white text-[15px] font-semibold cursor-pointer disabled:opacity-35 disabled:cursor-default"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Replay
        </button>
      </div>
    </div>
  );
}

const lockIcon = <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />;
const keyIcon = <KeyRound className="w-4 h-4 shrink-0" aria-hidden="true" />;

/** Inventry: two orders race for one unit. */
export function LastItemDemo() {
  const [step, playback] = useSteps(4);
  const stock = step >= 3 ? 0 : 1;

  return (
    <DemoFrame
      {...playback}
      title={
        <>
          <span>Wireless headset</span>
          <span className="flex items-baseline gap-2 text-base">
            <motion.span key={stock} initial={{ y: -10 }} animate={{ y: 0 }} className="text-4xl font-extrabold leading-none tnum">
              {stock}
            </motion.span>
            in stock
          </span>
        </>
      }
      caption={
        [
          "One headset left.",
          "Two orders land in the same second.",
          "The database locks the row for order A.",
          "Order A gets the headset. Stock is now 0.",
          "Order B checks again and is told the truth.",
        ][step]
      }
    >
      <Lane
        icon={step === 2 ? lockIcon : undefined}
        name="Order A"
        status={["Not placed", "Arrived", "Has the lock", "Approved", "Approved"][step]}
        tone={(["idle", "wait", "wait", "good", "good"] as const)[step]}
      />
      <Lane
        name="Order B"
        status={["Not placed", "Arrived", "Waiting", "Checking stock", "Out of stock"][step]}
        tone={(["idle", "wait", "idle", "wait", "bad"] as const)[step]}
      />
    </DemoFrame>
  );
}

/** Resonance: a busy voice key hands over to a backup. */
export function FailoverDemo() {
  const [step, playback] = useSteps(4);

  return (
    <DemoFrame
      {...playback}
      title={<span>Make a voice clip</span>}
      caption={
        [
          "Someone presses Generate.",
          "The request goes out on the main key.",
          "The voice service says that key is over its limit.",
          "The app moves to a backup key by itself.",
          "The clip is saved. Nobody saw an error.",
        ][step]
      }
    >
      <Lane
        icon={keyIcon}
        name="Main key"
        status={["Ready", "Sending", "Limit reached", "Limit reached", "Limit reached"][step]}
        tone={(["idle", "wait", "bad", "bad", "bad"] as const)[step]}
      />
      <Lane
        icon={keyIcon}
        name="Backup key"
        status={["Ready", "Ready", "Ready", "Sending", "Clip saved"][step]}
        tone={(["idle", "idle", "idle", "wait", "good"] as const)[step]}
      />
    </DemoFrame>
  );
}

/** ResuMind: the file is read on the device and nothing goes out. */
export function LocalFileDemo() {
  const [step, playback] = useSteps(3);

  return (
    <DemoFrame
      {...playback}
      title={
        <span className="flex items-center gap-2.5 min-w-0">
          <FileText className="w-5 h-5 shrink-0" aria-hidden="true" />
          resume.pdf
        </span>
      }
      caption={
        [
          "Pick a resume.",
          "The browser reads it in memory.",
          "It compares the words with the job post.",
          "You get the score. The server got nothing.",
        ][step]
      }
    >
      <Lane
        name="Your browser"
        status={["Ready", "Reading columns", "Comparing", "88% match"][step]}
        tone={(["idle", "wait", "wait", "good"] as const)[step]}
      />
      <Lane name="Sent to a server" status="0 bytes" tone="idle" />
    </DemoFrame>
  );
}
