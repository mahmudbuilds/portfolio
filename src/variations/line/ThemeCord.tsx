import { useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "../../hooks/useTheme";

/** A light cord hanging from the top of the page. Pulling it changes the theme. */
export function ThemeCord() {
  const { theme, toggleTheme } = useTheme();
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0c0c0e" : "#ffffff");
  }, [theme]);

  const pull = () => {
    const button = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      toggleTheme();
      return;
    }
    button.firstElementChild!.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(16px)", offset: 0.22, easing: "cubic-bezier(0.2, 0, 0.2, 1)" },
        { transform: "translateY(-7px)", offset: 0.48 },
        { transform: "translateY(3px)", offset: 0.72 },
        { transform: "translateY(0)" },
      ],
      { duration: 700, easing: "ease-out" }
    );
    if (!document.startViewTransition) {
      toggleTheme();
      return;
    }
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.bottom - 12;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const change = document.startViewTransition(() => flushSync(toggleTheme));
    change.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 750, easing: "cubic-bezier(0.65, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      // A second pull cancels the first change, which still applies.
      .catch(() => {});
  };

  return (
    <button
      ref={ref}
      type="button"
      className="cord"
      onClick={pull}
      aria-label={theme === "dark" ? "Turn the lights on" : "Turn the lights off"}
    >
      <svg viewBox="0 0 44 72" width="44" height="72" aria-hidden="true">
        <path d="M22 -40V49" />
        <circle cx="22" cy="57" r="8" />
      </svg>
    </button>
  );
}
