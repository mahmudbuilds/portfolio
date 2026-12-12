import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EDITORIAL_EASE } from "../utils/motion";

interface EditorialRuleProps {
  className?: string;
  delay?: number;
}

/**
 * Architectural 1px rule that draws from left to right on scroll entry.
 * Decorative-only so content remains completely legible without JS.
 */
export function EditorialRule({ className = "bg-line", delay = 0 }: EditorialRuleProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
    />
  );
}

interface MaskRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Editorial masked-line entrance for hero display typography.
 * When `immediate` is true, renders visibly on initial SSR paint for optimal LCP.
 */
export function MaskReveal({
  children,
  delay = 0,
  duration = 0.68,
  className = "",
  immediate = false,
}: MaskRevealProps) {
  if (immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0 0 100% 0)", y: 20 }}
      animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
