import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

const STREAM_TOKENS = [
  "Full-Stack & API Systems",
  "VisioNEX 2026 2nd Runner Up",
  "Flutter & Dart Mobile",
  "Local Qwen 32B / QLoRA",
  "Node.js · MariaDB · Cloudflare R2",
  "Three.js & WebGL2",
  "Kali Linux & System Utilities",
  "Open to Engineering Roles",
];

function wrapRange(min: number, max: number, v: number): number {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

interface ScrollVelocityMarqueeProps {
  baseVelocity?: number;
  reverse?: boolean;
}

/**
 * Velocity-reactive kinetic section divider ribbon.
 * Accelerates smoothly with user scroll speed and reverses cleanly on scroll-up,
 * running strictly on compositor transforms.
 */
export function ScrollVelocityMarquee({
  baseVelocity = -1.6,
  reverse = false,
}: ScrollVelocityMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 48,
    stiffness: 360,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.8], {
    clamp: false,
  });

  const directionRef = useRef<number>(reverse ? -1 : 1);
  const x = useTransform(baseX, (v) => `${wrapRange(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const dt = Math.min(delta, 48);
    let moveBy = directionRef.current * baseVelocity * (dt / 1000);
    const vf = velocityFactor.get();

    if (vf < -0.05) {
      directionRef.current = reverse ? 1 : -1;
    } else if (vf > 0.05) {
      directionRef.current = reverse ? -1 : 1;
    }

    moveBy += directionRef.current * moveBy * Math.min(4, Math.abs(vf));
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      aria-hidden="true"
      className="no-print relative overflow-hidden border-y border-teal-500/40 bg-gradient-to-r from-emerald-100/45 via-teal-50/35 to-sky-100/45 py-3.5 backdrop-blur-[4px] select-none"
    >
      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-6 will-change-transform"
      >
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            className="flex shrink-0 items-center gap-6 font-mono text-[11px] font-semibold tracking-wider text-slate-900 uppercase"
          >
            {STREAM_TOKENS.map((item) => (
              <span key={`${dupIdx}-${item}`} className="flex items-center gap-6">
                <span className="whitespace-nowrap transition-colors hover:text-[#0F766E]">
                  {item}
                </span>
                <span className="text-emerald-600">·</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
