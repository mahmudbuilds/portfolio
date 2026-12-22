import { useState, useRef } from "react";
import { MotionConfig } from "motion/react";
import { ResumeModal } from "./components/ResumeModal";
import { SmoothScroll } from "./components/cinematic/SmoothScroll";
import { CinematicPortfolio } from "./components/cinematic/CinematicPortfolio";

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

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
      <SmoothScroll paused={isResumeOpen}>
        <div className="min-h-screen bg-paper text-ink antialiased font-sans">
          <div className={isResumeOpen ? "no-print" : ""}>
            <CinematicPortfolio onOpenResume={handleOpenResume} />
          </div>

          <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
