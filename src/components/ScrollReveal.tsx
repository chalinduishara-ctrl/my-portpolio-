import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  xOffset?: number;
  direction?: "up" | "left" | "right" | "none";
  scaleFrom?: number;
  hoverScale?: boolean;
}

/**
 * Compositor-only (transform + opacity) scroll-triggered reveal & directional entrance.
 * Uses viewport amount "some" so tall blocks on compact viewports always reveal cleanly.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 22,
  xOffset,
  direction = "up",
  scaleFrom = 0.96,
  hoverScale = false,
}: ScrollRevealProps) {
  const resolvedX =
    xOffset ?? (direction === "left" ? -26 : direction === "right" ? 26 : 0);
  const resolvedY = direction === "none" ? 0 : yOffset;

  return (
    <motion.div
      initial={{ opacity: 0, x: resolvedX, y: resolvedY, scale: scaleFrom }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      whileHover={
        hoverScale
          ? {
              y: -4,
              scale: 1.012,
              transition: { type: "spring", stiffness: 340, damping: 22 },
            }
          : undefined
      }
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ScrollScaleStageProps {
  children: ReactNode;
  className?: string;
  tiltDepth?: boolean;
}

/**
 * Continuous scroll-linked 3D depth parallax stage for major cards and showcases.
 * Smoothly settles along Z/Y/rotateX as it enters the viewport plane (compositor-only).
 */
export function ScrollScaleStage({
  children,
  className = "",
  tiltDepth = true,
}: ScrollScaleStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 42%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 175,
    damping: 26,
    mass: 0.38,
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.955, 1]);
  const y = useTransform(smoothProgress, [0, 1], [32, 0]);
  const rotateX = useTransform(
    smoothProgress,
    [0, 1],
    tiltDepth ? [3.2, 0] : [0, 0]
  );
  const opacity = useTransform(smoothProgress, [0, 0.35, 1], [0.28, 0.85, 1]);

  return (
    <div style={{ perspective: "1200px" }} className={className}>
      <motion.div
        ref={ref}
        style={{ scale, y, rotateX, opacity, transformOrigin: "center top" }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollSectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  className?: string;
}

/**
 * Architectural section header with scroll-swept luminous hairline divider
 * and staggered display typography entrance.
 */
export function ScrollSectionHeader({
  kicker,
  title,
  subtitle,
  rightSlot,
  className = "mb-8",
}: ScrollSectionHeaderProps) {
  return (
    <div
      className={`rounded-2xl border border-teal-500/55 bg-gradient-to-r from-emerald-100/55 via-teal-50/48 to-sky-100/55 px-4 py-3.5 shadow-[0_14px_34px_rgba(14,165,233,0.14)] ring-1 ring-white/80 ring-inset backdrop-blur-[5px] sm:px-6 sm:py-5 ${className}`}
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <ScrollReveal yOffset={16} scaleFrom={0.98} className="min-w-0">
          <div>
            <p className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F766E]">
              {kicker}
            </p>
            <h2
              style={{ textWrap: "balance" }}
              className="mt-1.5 font-display text-xl xs:text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              {title}
            </h2>
          </div>
        </ScrollReveal>

        {(subtitle || rightSlot) && (
          <ScrollReveal delay={0.08} yOffset={14} scaleFrom={0.98}>
            {rightSlot ?? (
              <p className="max-w-md text-xs leading-relaxed font-medium text-slate-700 sm:text-sm">
                {subtitle}
              </p>
            )}
          </ScrollReveal>
        )}
      </div>

      {/* Scroll-drawn architectural hairline rule */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0.25 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
        className="mt-4 h-px w-full origin-left bg-gradient-to-r from-[#0D9488]/55 via-[#2563EB]/25 to-transparent"
      />
    </div>
  );
}
