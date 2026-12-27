import { useCallback, useRef } from "react";

/** Two short honks, synthesised on demand so the page ships no audio file. */
export function useHorn() {
  const ctxRef = useRef<AudioContext | null>(null);

  return useCallback(() => {
    if (typeof AudioContext === "undefined") return;
    const ctx = (ctxRef.current ??= new AudioContext());
    void ctx.resume();

    for (const start of [0, 0.2]) {
      const at = ctx.currentTime + start;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(0.05, at + 0.015);
      gain.gain.setValueAtTime(0.05, at + 0.11);
      gain.gain.linearRampToValueAtTime(0, at + 0.15);
      gain.connect(ctx.destination);

      for (const frequency of [392, 494]) {
        const osc = ctx.createOscillator();
        osc.type = "square";
        osc.frequency.value = frequency;
        osc.connect(gain);
        osc.start(at);
        osc.stop(at + 0.16);
      }
    }
  }, []);
}
