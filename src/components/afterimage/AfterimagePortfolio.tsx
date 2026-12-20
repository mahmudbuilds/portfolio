import type { Theme } from "../../hooks/useTheme";
import { OpeningSeam } from "./OpeningSeam";
import { SequenceGallery } from "./SequenceGallery";
import { ChoiceCompare } from "./ChoiceCompare";
import { InventryCrop } from "./InventryCrop";
import { LocalToolsBand } from "./LocalToolsBand";
import { ProjectIndex } from "./ProjectIndex";
import { RoleAndTools } from "./RoleAndTools";
import { RoleShortlist } from "./RoleShortlist";
import { EnquirySection, SiteFooter } from "./EnquiryFooter";

interface AfterimagePortfolioProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

/**
 * Full 9-section portfolio built on Taste Skill 2.6 `afterimage`.
 */
export function AfterimagePortfolio({
  theme,
  onToggleTheme,
  onOpenResume,
}: AfterimagePortfolioProps) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <OpeningSeam
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenResume={onOpenResume}
      />

      <div className="ts-flow">
        <SequenceGallery />
        <ChoiceCompare />
        <InventryCrop />
        <LocalToolsBand />
        <ProjectIndex />
        <RoleAndTools />
        <RoleShortlist />
        <EnquirySection onOpenResume={onOpenResume} />
      </div>

      <SiteFooter />
    </main>
  );
}
