import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Search,
  ArrowUpRight,
  Copy,
  Check,
  FileText,
  Sun,
  Moon,
  Home,
  FolderOpen,
  Play,
  Mail,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import { plainBio, plainProjects, type PlainProject } from "../../data/conceptsData";
import { ProjectPreviewFrame } from "../shared/ProjectPreviewFrame";
import { ConceptSwitcher } from "../shared/ConceptSwitcher";
import { copyToClipboard } from "../../utils/clipboard";
import type { AppRoute } from "../../utils/router";
import type { Theme } from "../../hooks/useTheme";
import { TIGHT_SPRING, SNAPPY_SPRING } from "../../utils/motion";

type FilterKey = "all" | "live" | "full-stack" | "privacy";

interface CommandWorkspacePortfolioProps {
  route: AppRoute;
  onNavigate: (next: AppRoute) => void;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function CommandWorkspacePortfolio({
  route,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenResume,
}: CommandWorkspacePortfolioProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeProject, setActiveProject] = useState<PlainProject | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredProjects = plainProjects.filter((p) => {
    if (filter === "live") return Boolean(p.liveUrl);
    if (filter === "full-stack") return p.category === "Full-Stack" || p.category === "Voice & AI";
    if (filter === "privacy") return p.category === "Privacy & Tools" || p.category === "Browser Tool";
    return true;
  });

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(plainBio.email);
    if (ok) {
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2000);
    }
  };

  interface CommandItem {
    id: string;
    group: string;
    label: string;
    hint?: string;
    action: () => void;
  }

  const commands: CommandItem[] = [
    ...plainProjects.map((project) => ({
      id: `proj-${project.id}`,
      group: "Projects",
      label: `Open ${project.title}`,
      hint: project.category,
      action: () => setActiveProject(project),
    })),
    {
      id: "filter-all",
      group: "Filters",
      label: "Show all projects",
      action: () => {
        setActiveProject(null);
        setFilter("all");
      },
    },
    {
      id: "filter-live",
      group: "Filters",
      label: "Show live demos only",
      action: () => {
        setActiveProject(null);
        setFilter("live");
      },
    },
    {
      id: "filter-backend",
      group: "Filters",
      label: "Filter full-stack & voice apps",
      action: () => {
        setActiveProject(null);
        setFilter("full-stack");
      },
    },
    {
      id: "action-email",
      group: "Quick actions",
      label: `Copy email (${plainBio.email})`,
      action: () => {
        void handleCopyEmail();
      },
    },
    {
      id: "action-resume",
      group: "Quick actions",
      label: "View resume",
      action: () => onOpenResume(),
    },
    {
      id: "action-theme",
      group: "Quick actions",
      label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
      action: onToggleTheme,
    },
    {
      id: "nav-hub",
      group: "Switch design",
      label: "See all 5 portfolio concepts",
      hint: "/",
      action: () => onNavigate("/"),
    },
  ];

  const matchingCommands = commands.filter((cmd) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      cmd.label.toLowerCase().includes(q) ||
      cmd.group.toLowerCase().includes(q) ||
      (cmd.hint?.toLowerCase().includes(q) ?? false)
    );
  });

  const openPalette = () => {
    setQuery("");
    setSelectedIndex(0);
    setPaletteOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setSelectedIndex(0);
          }
          return next;
        });
        return;
      }
      if (e.key === "Escape") {
        if (paletteOpen) {
          setPaletteOpen(false);
        } else if (activeProject) {
          setActiveProject(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, activeProject]);

  useEffect(() => {
    if (paletteOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [paletteOpen]);

  const handlePaletteKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        matchingCommands.length ? (prev + 1) % matchingCommands.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        matchingCommands.length
          ? (prev - 1 + matchingCommands.length) % matchingCommands.length
          : 0
      );
    } else if (e.key === "Enter" && matchingCommands[selectedIndex]) {
      e.preventDefault();
      matchingCommands[selectedIndex].action();
      setPaletteOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-32">
      {/* Quiet desktop-app top bar with inline concept switcher */}
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm min-w-0">
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="font-medium text-ink hover:opacity-75 transition-opacity cursor-pointer truncate"
            >
              {plainBio.name}
            </button>
            {activeProject && (
              <>
                <span className="text-ink-muted" aria-hidden="true">
                  /
                </span>
                <span className="text-ink-muted truncate">{activeProject.title}</span>
              </>
            )}
          </div>

          <div className="hidden md:block">
            <ConceptSwitcher
              route={route}
              onNavigate={onNavigate}
              theme={theme}
              onToggleTheme={onToggleTheme}
              inline
            />
          </div>

          <button
            type="button"
            onClick={openPalette}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-surface hover:border-line-strong text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface-elevated border border-line text-ink-muted">
              ⌘K
            </kbd>
          </button>
        </div>
      </header>

      {/* Mobile inline concept switcher */}
      <div className="md:hidden flex justify-center px-4 pt-4">
        <ConceptSwitcher
          route={route}
          onNavigate={onNavigate}
          theme={theme}
          onToggleTheme={onToggleTheme}
          inline
        />
      </div>

      {/* Single-column quiet workspace */}
      <main className="max-w-3xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-10">
        <AnimatePresence mode="wait" initial={false}>
          {!activeProject ? (
            <motion.div
              key="workspace-list"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={SNAPPY_SPRING}
              className="space-y-9"
            >
              {/* Intro */}
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink leading-[1.1]">
                  {plainBio.headline}
                </h1>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[58ch]">
                  {plainBio.intro}
                </p>

                {/* Prominent Command Trigger Bar */}
                <button
                  type="button"
                  onClick={openPalette}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl elevated-surface hover:border-line-strong text-left transition-colors cursor-pointer group"
                >
                  <span className="inline-flex items-center gap-2.5 text-sm text-ink-muted group-hover:text-ink transition-colors min-w-0">
                    <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">Search projects or actions…</span>
                  </span>
                  <kbd className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-surface border border-line text-ink-muted shrink-0">
                    ⌘K
                  </kbd>
                </button>
              </div>

              {/* Quiet Filter Row */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface border border-line overflow-x-auto no-scrollbar max-w-full">
                    {(
                      [
                        { id: "all", label: "All" },
                        { id: "live", label: "Live demos" },
                        { id: "full-stack", label: "Full-Stack" },
                        { id: "privacy", label: "Browser & Privacy" },
                      ] as const
                    ).map((item) => {
                      const active = filter === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFilter(item.id)}
                          className={`relative px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                            active ? "text-ink" : "text-ink-muted hover:text-ink"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="workspace-filter-pill"
                              transition={TIGHT_SPRING}
                              className="absolute inset-0 rounded-md bg-surface-elevated border border-line shadow-2xs"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {filteredProjects.length} items
                  </span>
                </div>

                {/* Tight staggered list rows (18ms per row) */}
                <div className="rounded-xl border border-line bg-surface-elevated overflow-hidden divide-y divide-line">
                  {filteredProjects.map((project, index) => (
                    <motion.button
                      key={`${filter}-${project.id}`}
                      type="button"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: index * 0.018,
                        duration: 0.22,
                      }}
                      onClick={() => setActiveProject(project)}
                      className="w-full text-left px-4 sm:px-5 py-4 hover:bg-surface/70 transition-colors flex items-center justify-between gap-4 cursor-pointer group"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-sm font-medium text-ink">
                            {project.title}
                          </span>
                          <span className="text-[11px] font-mono text-ink-muted">
                            {project.category}
                          </span>
                          {project.liveUrl && (
                            <span className="text-[10px] font-mono signal-green-bg px-1.5 py-0.5 rounded">
                              Live
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-ink-secondary line-clamp-1">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-ink-muted">
                        <span className="hidden sm:inline">{project.dateLabel}</span>
                        <ChevronRight
                          className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                          aria-hidden="true"
                        />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Quiet availability footer inside workspace */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted pt-2">
                <span>
                  {plainBio.availability} · {plainBio.location}
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-ink hover:opacity-75 transition-opacity cursor-pointer"
                  >
                    {copiedToast ? (
                      <>
                        <Check className="w-3.5 h-3.5 signal-green" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{plainBio.email}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.article
              key={`detail-${activeProject.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={SNAPPY_SPRING}
              className="space-y-6"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to workspace</span>
              </button>

              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-xs font-mono text-ink-muted">
                  <span>{activeProject.category}</span>
                  <span>·</span>
                  <span>{activeProject.dateLabel}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
                  {activeProject.title}
                </h1>
                <p className="text-base text-ink-secondary leading-relaxed">
                  {activeProject.summary}
                </p>
              </div>

              <ProjectPreviewFrame
                project={activeProject}
                className="aspect-[16/10] w-full"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-line bg-surface-elevated p-5 space-y-1.5">
                  <h2 className="text-xs font-medium text-ink">What it solves</h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {activeProject.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-surface-elevated p-5 space-y-1.5">
                  <h2 className="text-xs font-medium text-ink">Key trade-off</h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {activeProject.tradeoff}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-line bg-surface-elevated p-5 space-y-3">
                <h2 className="text-xs font-medium text-ink">Highlights</h2>
                <ul className="space-y-2 text-sm text-ink-secondary">
                  {activeProject.outcomes.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="text-ink-muted mt-0.5">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-accent text-accent-ink text-sm font-medium hover:bg-accent-hover transition-colors"
                  >
                    <span>Open live demo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-line-strong text-ink text-sm font-medium hover:bg-surface transition-colors"
                >
                  <span>View source code</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </main>

      {/* Copied Toast */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={TIGHT_SPRING}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-3.5 py-2 rounded-full bg-accent text-accent-ink text-xs font-medium inline-flex items-center gap-1.5 shadow-lg"
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Email copied to clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom Dock with subtle magnetic hover tracking */}
      <MagneticDock>
        <DockButton
          label="Home"
          active={!activeProject && filter === "all"}
          onClick={() => {
            setActiveProject(null);
            setFilter("all");
          }}
        >
          <Home className="w-4 h-4" aria-hidden="true" />
        </DockButton>
        <DockButton
          label="Live demos"
          active={!activeProject && filter === "live"}
          onClick={() => {
            setActiveProject(null);
            setFilter("live");
          }}
        >
          <Play className="w-4 h-4" aria-hidden="true" />
        </DockButton>
        <DockButton
          label="Full-Stack"
          active={!activeProject && filter === "full-stack"}
          onClick={() => {
            setActiveProject(null);
            setFilter("full-stack");
          }}
        >
          <FolderOpen className="w-4 h-4" aria-hidden="true" />
        </DockButton>
        <DockButton label="Search (⌘K)" onClick={openPalette}>
          <Search className="w-4 h-4" aria-hidden="true" />
        </DockButton>
        <span className="w-px h-5 bg-line mx-0.5" aria-hidden="true" />
        <DockButton label="Copy email" onClick={() => void handleCopyEmail()}>
          {copiedToast ? (
            <Check className="w-4 h-4 signal-green" aria-hidden="true" />
          ) : (
            <Mail className="w-4 h-4" aria-hidden="true" />
          )}
        </DockButton>
        <DockButton label="Resume" onClick={() => onOpenResume()}>
          <FileText className="w-4 h-4" aria-hidden="true" />
        </DockButton>
        <DockButton
          label={theme === "dark" ? "Light mode" : "Dark mode"}
          onClick={onToggleTheme}
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4" aria-hidden="true" />
          )}
        </DockButton>
      </MagneticDock>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/45 backdrop-blur-xs"
            onClick={() => setPaletteOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -6 }}
              transition={TIGHT_SPRING}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl elevated-surface-lg overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line">
                <Search className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handlePaletteKey}
                  placeholder="Jump to a project, filter work, or copy email…"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface border border-line text-ink-muted shrink-0">
                  Esc
                </kbd>
              </div>

              <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
                {matchingCommands.length === 0 ? (
                  <p className="text-xs text-ink-muted text-center py-8">
                    No matching action for “{query}”.
                  </p>
                ) : (
                  matchingCommands.map((cmd, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <motion.button
                        key={cmd.id}
                        type="button"
                        initial={{ opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.015, duration: 0.14 }}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={() => {
                          cmd.action();
                          setPaletteOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                          active ? "bg-surface text-ink" : "text-ink-secondary hover:bg-surface/60"
                        }`}
                      >
                        <div className="min-w-0 flex items-center gap-2.5">
                          <span className="font-mono text-[10px] text-ink-muted w-20 shrink-0 truncate">
                            {cmd.group}
                          </span>
                          <span className="truncate">{cmd.label}</span>
                        </div>
                        {cmd.hint && (
                          <span className="font-mono text-[10px] text-ink-muted shrink-0">
                            {cmd.hint}
                          </span>
                        )}
                      </motion.button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MagneticDock({ children }: { children: ReactNode }) {
  return (
    <div className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
      <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl elevated-surface-lg bg-surface-elevated/92 backdrop-blur-md">
        {children}
      </div>
    </div>
  );
}

function DockButton({
  children,
  label,
  active = false,
  onClick,
}: {
  children: ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 320, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 24 });
  const scale = useTransform(springY, [-6, 0, 6], [1.08, 1, 1.04]);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    mouseX.set(dx);
    mouseY.set(dy - 2);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY, scale }}
      whileTap={{ scale: 0.94 }}
      aria-label={label}
      title={label}
      className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
        active
          ? "bg-accent text-accent-ink"
          : "text-ink-muted hover:text-ink hover:bg-surface"
      }`}
    >
      {children}
    </motion.button>
  );
}
