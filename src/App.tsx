import { useState, useRef } from "react";
import { MotionConfig } from "motion/react";
import { ResumeModal } from "./components/ResumeModal";
import { ConceptHub } from "./components/concepts/ConceptHub";
import { DualModePortfolio } from "./components/concepts/DualModePortfolio";
import { InteractiveMapPortfolio } from "./components/concepts/InteractiveMapPortfolio";
import { CommandWorkspacePortfolio } from "./components/concepts/CommandWorkspacePortfolio";
import { ChangelogPortfolio } from "./components/concepts/ChangelogPortfolio";
import { ArtifactStackPortfolio } from "./components/concepts/ArtifactStackPortfolio";
import { ConceptSwitcher } from "./components/shared/ConceptSwitcher";
import { useTheme } from "./hooks/useTheme";
import { useAppRoute } from "./utils/router";

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps = {}) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { route, navigate } = useAppRoute(initialPath);

  const handleOpenResume = (trigger?: HTMLElement | null) => {
    lastTriggerRef.current = trigger ?? (document.activeElement as HTMLElement | null);
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const renderRoute = () => {
    switch (route) {
      case "/concepts":
        return (
          <ConceptHub
            onNavigate={navigate}
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenResume={handleOpenResume}
          />
        );
      case "/2":
        return <InteractiveMapPortfolio onOpenResume={handleOpenResume} />;
      case "/3":
        return (
          <CommandWorkspacePortfolio
            route={route}
            onNavigate={navigate}
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenResume={handleOpenResume}
          />
        );
      case "/4":
        return <ChangelogPortfolio onOpenResume={handleOpenResume} />;
      case "/5":
        return <ArtifactStackPortfolio onOpenResume={handleOpenResume} />;
      case "/":
      case "/1":
      default:
        return (
          <DualModePortfolio
            theme={theme}
            onToggleTheme={toggleTheme}
            onNavigate={navigate}
            onOpenResume={handleOpenResume}
          />
        );
    }
  };

  // Hide the floating concept pill on the main portfolio (/, /1), the hub (/concepts), and /3 (which has its own dock)
  const showFloatingSwitcher =
    route !== "/" && route !== "/1" && route !== "/concepts" && route !== "/3";

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink antialiased font-sans transition-colors duration-200">
        <div className={isResumeOpen ? "no-print" : ""}>
          {renderRoute()}

          {showFloatingSwitcher && (
            <ConceptSwitcher
              route={route}
              onNavigate={navigate}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
          )}
        </div>

        <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
      </div>
    </MotionConfig>
  );
}

export default App;
