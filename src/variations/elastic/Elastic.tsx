import { useEffect, useRef } from "react";
import { startStretch } from "./stretch";

/** Words set as wide as the page, one per line. Screen readers get plain text. */
export function Elastic({ lines, label = lines.join(" ") }: { lines: string[]; label?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let stops: (() => void)[] = [];
    let cancelled = false;
    // Letters are measured, so the typeface has to be there first.
    const ready = Promise.race([
      document.fonts.load('800 100px "Archivo"'),
      new Promise((resolve) => window.setTimeout(resolve, 1500)),
    ]);
    ready.finally(() => {
      if (cancelled) return;
      stops = [...ref.current!.querySelectorAll<HTMLElement>(".line")].map(startStretch);
    });
    return () => {
      cancelled = true;
      stops.forEach((stop) => stop());
    };
  }, []);

  return (
    <>
      <span className="sr">{label}</span>
      <span className="elastic" ref={ref} aria-hidden="true">
        {lines.map((line) => (
          <span className="line" key={line}>
            <span className="word">
              {[...line].map((letter, i) => (
                <span key={i}>{letter === " " ? "\u00a0" : letter}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
