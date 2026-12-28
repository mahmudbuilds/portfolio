import { useEffect, useRef } from "react";
import "./rise.css";

/** Text whose words slide up from behind a mask when it comes into view. */
export function Rise({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current!;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.in = "";
        watch.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    watch.observe(node);
    return () => watch.disconnect();
  }, []);

  return (
    <span className="rise" ref={ref}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="rise-mask">
            <span className="rise-word" style={{ transitionDelay: `${delay + i * 45}ms` }}>
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </span>
  );
}
