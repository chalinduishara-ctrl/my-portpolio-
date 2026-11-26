import {
  useRef,
  type ReactNode,
  type MouseEvent,
  type TouchEvent,
} from "react";

export interface QuantumGlassContainerProps {
  children: ReactNode;
  className?: string;
  accent?: "cyan" | "emerald" | "cobalt" | "amber" | "neutral";
  interactive?: boolean;
  tilt3D?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  as?: "div" | "section" | "article";
}

const PADDING_MAP = {
  none: "",
  sm: "p-3 sm:p-4 md:p-5",
  md: "p-3.5 sm:p-5 md:p-6",
  lg: "p-4 sm:p-6 md:p-8",
} as const;

const SURFACE_CLASS_MAP = {
  cyan: "quantum-glass-cyan",
  emerald: "quantum-glass-emerald",
  cobalt: "quantum-glass-cobalt",
  amber: "quantum-glass-amber",
  neutral: "quantum-glass",
} as const;

const ACCENT_BORDER_MAP = {
  cyan: "border-teal-500/60 hover:border-teal-500/90 shadow-[0_14px_38px_rgba(20,184,166,0.18)]",
  emerald:
    "border-emerald-500/60 hover:border-emerald-500/90 shadow-[0_14px_38px_rgba(16,185,129,0.18)]",
  cobalt:
    "border-sky-500/60 hover:border-sky-500/90 shadow-[0_14px_38px_rgba(14,165,233,0.18)]",
  amber:
    "border-teal-500/60 hover:border-sky-500/90 shadow-[0_14px_38px_rgba(13,148,136,0.16)]",
  neutral:
    "border-sky-500/50 hover:border-emerald-500/80 shadow-[0_14px_36px_rgba(14,165,233,0.14)]",
} as const;

const TOP_HIGHLIGHT_MAP = {
  cyan: "via-teal-400/95",
  emerald: "via-emerald-400/95",
  cobalt: "via-sky-400/95",
  amber: "via-cyan-400/95",
  neutral: "via-sky-400/80",
} as const;

const REFLECTION_GRADIENT_MAP = {
  cyan: "radial-gradient(360px circle at var(--glass-x, 50%) var(--glass-y, 50%), rgba(45, 212, 191, 0.22), rgba(56, 189, 248, 0.08) 45%, transparent 72%)",
  emerald:
    "radial-gradient(360px circle at var(--glass-x, 50%) var(--glass-y, 50%), rgba(52, 211, 153, 0.22), rgba(45, 212, 191, 0.08) 45%, transparent 72%)",
  cobalt:
    "radial-gradient(360px circle at var(--glass-x, 50%) var(--glass-y, 50%), rgba(56, 189, 248, 0.22), rgba(96, 165, 250, 0.08) 45%, transparent 72%)",
  amber:
    "radial-gradient(360px circle at var(--glass-x, 50%) var(--glass-y, 50%), rgba(52, 211, 153, 0.18), rgba(56, 189, 248, 0.1) 45%, transparent 72%)",
  neutral:
    "radial-gradient(360px circle at var(--glass-x, 50%) var(--glass-y, 50%), rgba(45, 212, 191, 0.18), rgba(56, 189, 248, 0.08) 45%, transparent 72%)",
} as const;

export function QuantumGlassContainer({
  children,
  className = "",
  accent = "neutral",
  interactive = true,
  tilt3D = false,
  padding = "md",
  as = "div",
}: QuantumGlassContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const updateOpticalField = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el || !interactive) return;

    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const pctX = (x / Math.max(rect.width, 1)) * 100;
    const pctY = (y / Math.max(rect.height, 1)) * 100;

    el.style.setProperty("--glass-x", `${pctX.toFixed(1)}%`);
    el.style.setProperty("--glass-y", `${pctY.toFixed(1)}%`);
    el.style.setProperty("--glass-opacity", "1");

    if (tilt3D) {
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((y - cy) / Math.max(cy, 1)) * -4.2;
      const ry = ((x - cx) / Math.max(cx, 1)) * 4.2;
      el.style.transition = "transform 0.08s linear, border-color 0.2s ease";
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.008, 1.008, 1)`;
    }
  };

  const resetOpticalField = () => {
    const el = containerRef.current;
    if (!el || !interactive) return;
    el.style.setProperty("--glass-opacity", "0");
    if (tilt3D) {
      el.style.transition =
        "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease";
      el.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    updateOpticalField(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: TouchEvent<HTMLElement>) => {
    if (e.touches?.[0]) {
      updateOpticalField(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const Tag = as;

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetOpticalField}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={resetOpticalField}
      className={`${SURFACE_CLASS_MAP[accent]} group relative overflow-hidden rounded-2xl border ring-1 ring-white/80 ring-inset transition-colors duration-200 will-change-transform ${ACCENT_BORDER_MAP[accent]} ${PADDING_MAP[padding]} ${className}`}
    >
      {/* Top specular architectural edge */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-4 top-0 h-[2px] bg-gradient-to-r from-transparent ${TOP_HIGHLIGHT_MAP[accent]} to-transparent`}
      />

      {/* Subtle cursor-tracked optical reflection */}
      {interactive && (
        <span
          aria-hidden="true"
          style={{
            opacity: "var(--glass-opacity, 0)",
            background: REFLECTION_GRADIENT_MAP[accent],
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        />
      )}

      <div className="relative z-10 h-full min-w-0">{children}</div>
    </Tag>
  );
}
