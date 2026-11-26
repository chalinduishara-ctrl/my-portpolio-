import type { ReactNode } from "react";
import { motion } from "framer-motion";

export interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
}

/**
 * Scroll-triggered fade-in and slide-up wrapper powered by framer-motion.
 * Uses compositor-only properties (opacity, transform) and triggers once per viewport entry.
 */
export function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  yOffset = 28,
  duration = 0.58,
}: RevealOnScrollProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
