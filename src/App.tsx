import { useState, useRef } from "react";
import { MotionConfig } from "motion/react";
import { ResumeModal } from "./components/ResumeModal";
import { AfterimagePortfolio } from "./components/afterimage/AfterimagePortfolio";
import { useTheme } from "./hooks/useTheme";

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const { theme, toggleTheme } = useTheme();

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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink antialiased font-sans transition-colors duration-200">
        <div className={isResumeOpen ? "no-print" : ""}>
          <AfterimagePortfolio
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenResume={handleOpenResume}
          />
        </div>

        <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
      </div>
    </MotionConfig>
  );
}

export default App;
