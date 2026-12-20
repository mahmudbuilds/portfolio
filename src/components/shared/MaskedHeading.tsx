import type { ReactNode } from "react";
import { motion } from "motion/react";
import { SMOOTH_EASE } from "../../utils/motion";

interface MaskedHeadingProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "h1" | "h2" | "span" | "div";
}

/**
 * Clean masked line reveal (overflow: hidden + upward translateY)
 * for hero headlines while keeping body text rock-solid.
 */
export function MaskedHeading({
  children,
  delay = 0,
  className = "",
  as = "div",
}: MaskedHeadingProps) {
  const inner = (
    <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.58, delay, ease: SMOOTH_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );

  if (as === "h1") return <h1 className={className}>{inner}</h1>;
  if (as === "h2") return <h2 className={className}>{inner}</h2>;
  if (as === "span") return <span className={`block ${className}`}>{inner}</span>;
  return <div className={className}>{inner}</div>;
}
