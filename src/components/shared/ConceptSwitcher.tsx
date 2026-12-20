import { motion } from "motion/react";
import { LayoutGrid, Sun, Moon } from "lucide-react";
import type { AppRoute } from "../../utils/router";
import type { Theme } from "../../hooks/useTheme";
import { TIGHT_SPRING } from "../../utils/motion";

const ROUTES: { path: AppRoute; label: string; title: string }[] = [
  { path: "/concepts", label: "All", title: "All 5 layouts" },
  { path: "/", label: "1", title: "Main portfolio (Simple / Details)" },
  { path: "/2", label: "2", title: "Interactive Project Map" },
  { path: "/3", label: "3", title: "Command-First Workspace" },
  { path: "/4", label: "4", title: "Living Ship Log" },
  { path: "/5", label: "5", title: "Artifact Stack" },
];

interface ConceptSwitcherProps {
  route: AppRoute;
  onNavigate: (next: AppRoute) => void;
  theme: Theme;
  onToggleTheme: () => void;
  inline?: boolean;
}

export function ConceptSwitcher({
  route,
  onNavigate,
  theme,
  onToggleTheme,
  inline = false,
}: ConceptSwitcherProps) {
  const pill = (
    <nav
      aria-label="Portfolio layouts"
      className="inline-flex items-center gap-0.5 p-1 rounded-full elevated-surface bg-surface-elevated/90 backdrop-blur-md"
    >
      {ROUTES.map((item) => {
        const active =
          route === item.path || (item.path === "/" && route === "/1");
        return (
          <button
            key={item.path}
            type="button"
            title={item.title}
            onClick={() => onNavigate(item.path)}
            aria-current={active ? "page" : undefined}
            className={`relative px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              active ? "text-accent-ink" : "text-ink-muted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={inline ? "switcher-pill-inline" : "switcher-pill-float"}
                transition={TIGHT_SPRING}
                className="absolute inset-0 rounded-full bg-accent"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1">
              {item.path === "/concepts" ? (
                <>
                  <LayoutGrid className="w-3 h-3" aria-hidden="true" />
                  <span className="hidden sm:inline">{item.label}</span>
                </>
              ) : (
                <span className="font-mono">{item.label}</span>
              )}
            </span>
          </button>
        );
      })}

      <span className="w-px h-4 bg-line mx-1" aria-hidden="true" />

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={theme === "dark" ? "Light mode" : "Dark mode"}
        className="w-7 h-7 rounded-full flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface transition-colors cursor-pointer"
      >
        {theme === "dark" ? (
          <Sun className="w-3.5 h-3.5" aria-hidden="true" />
        ) : (
          <Moon className="w-3.5 h-3.5" aria-hidden="true" />
        )}
      </button>
    </nav>
  );

  if (inline) return pill;

  return (
    <div className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
      {pill}
    </div>
  );
}
