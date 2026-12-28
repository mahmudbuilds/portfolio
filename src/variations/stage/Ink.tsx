import { useEffect, useRef } from "react";

/** A passage that goes from grey to black, word by word, as it is scrolled through. */
export function Ink({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const node = ref.current!;
    const words = [...node.children] as HTMLElement[];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((word) => (word.style.opacity = "1"));
      return;
    }
    let frameId = 0;
    const paint = () => {
      frameId = 0;
      const box = node.getBoundingClientRect();
      const view = window.innerHeight;
      const k = (view * 0.85 - box.top) / (box.height + view * 0.35);
      words.forEach((word, i) => {
        const on = Math.max(0, Math.min(1, k * (words.length + 5) - i));
        word.style.opacity = String(0.16 + on * 0.84);
      });
    };
    const onScroll = () => {
      frameId ||= requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [text]);

  return (
    <p className="ink" ref={ref}>
      {text.split(" ").map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </p>
  );
}
