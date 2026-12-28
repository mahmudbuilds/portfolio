import type { MouseEvent } from "react";
import { plainBio } from "../data/conceptsData";

/** Link props that open the viewer, while new-tab clicks still get the PDF. */
export const resumeLink = (open: () => void) => ({
  href: plainBio.resumePdfUrl,
  onClick: (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open();
  },
});
