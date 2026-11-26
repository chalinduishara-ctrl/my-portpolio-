import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { quantumKernel } from "../core/quantumKernel";

interface MagneticButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  href?: string;
  className?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  variant = "primary",
  onClick,
  href,
  className = "",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.35 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.35 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.18);
    rawY.set(dy * 0.22);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleTrigger = (e: MouseEvent<HTMLElement>) => {
    const w = Math.max(window.innerWidth, 1);
    const h = Math.max(window.innerHeight, 1);
    quantumKernel.triggerPulse(0.95, e.clientX / w, 1 - e.clientY / h);
    onClick?.();
  };

  const isPrimary = variant === "primary";

  const innerContent = (
    <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
      {children}
    </span>
  );

  const isFullWidthMobile = className.includes("w-full");

  const sharedStyles = `group relative inline-flex min-h-[44px] max-w-full items-center justify-center overflow-hidden rounded-xl px-4 sm:px-5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] whitespace-nowrap shrink-0 ${
    isPrimary
      ? "bg-slate-950 text-white shadow-[0_10px_24px_rgba(15,23,42,0.16)] hover:bg-[#0D9488]"
      : "border border-teal-500/45 bg-white/60 text-slate-950 shadow-[0_6px_18px_rgba(13,148,136,0.12)] backdrop-blur-[4px] hover:border-emerald-500 hover:bg-emerald-100/80 hover:text-emerald-950"
  } ${className}`;

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-xl ${isFullWidthMobile ? "flex w-full sm:inline-flex sm:w-auto" : "inline-flex max-w-full"}`}
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          onClick={handleTrigger}
          className={sharedStyles}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type="button"
          aria-label={ariaLabel}
          onClick={handleTrigger}
          className={sharedStyles}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
