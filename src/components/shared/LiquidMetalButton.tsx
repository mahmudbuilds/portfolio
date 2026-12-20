import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { TIGHT_SPRING } from "../../utils/motion";

interface LiquidMetalButtonProps {
  children?: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  viewMode?: "text" | "icon";
  size?: "sm" | "md";
  ariaLabel?: string;
  title?: string;
  className?: string;
}

/**
 * Tactile pill or circular icon button with a continuously orbiting
 * liquid-chrome metallic border (inspired by johuniq's Liquid Metal Button).
 */
export function LiquidMetalButton({
  children,
  onClick,
  href,
  target,
  rel,
  viewMode = "text",
  size = "md",
  ariaLabel,
  title,
  className = "",
}: LiquidMetalButtonProps) {
  const isIcon = viewMode === "icon";

  const innerSize = isIcon
    ? size === "sm"
      ? "w-9 h-9"
      : "w-11 h-11"
    : size === "sm"
      ? "px-4 h-9 text-xs"
      : "px-6 h-11 text-sm";

  const innerContent = (
    <span
      className={`liquid-metal-inner inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] whitespace-nowrap ${innerSize}`}
    >
      {children ?? (isIcon ? <Sparkles className="w-4 h-4" aria-hidden="true" /> : null)}
    </span>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        title={title}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        transition={TIGHT_SPRING}
        className={`liquid-metal-ring inline-flex items-center justify-center cursor-pointer no-underline ${className}`}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      title={title}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={TIGHT_SPRING}
      className={`liquid-metal-ring inline-flex items-center justify-center cursor-pointer ${className}`}
    >
      {innerContent}
    </motion.button>
  );
}
