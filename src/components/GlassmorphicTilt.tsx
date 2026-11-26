import {
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export interface GlassmorphicTiltProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  hoverScale?: number;
  glareColor?: string;
}

const SPRING_CONFIG = {
  stiffness: 260,
  damping: 22,
  mass: 0.65,
};

/**
 * GlassmorphicTilt
 * Framer Motion 3D perspective tilt wrapper driven by MotionValues + Springs
 * (zero React re-renders per pointer frame) with an optical glass glare highlight.
 */
export function GlassmorphicTilt({
  children,
  className = "",
  maxTilt = 7.5,
  perspective = 1000,
  hoverScale = 1.015,
  glareColor = "rgba(13, 148, 136, 0.11)",
}: GlassmorphicTiltProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Normalized pointer coordinates [-0.5 .. 0.5]
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const scaleMv = useMotionValue(1);
  const glareOpacityMv = useMotionValue(0);

  const springX = useSpring(normX, SPRING_CONFIG);
  const springY = useSpring(normY, SPRING_CONFIG);
  const springScale = useSpring(scaleMv, SPRING_CONFIG);
  const springGlareOpacity = useSpring(glareOpacityMv, {
    stiffness: 220,
    damping: 26,
  });

  // Invert Y axis so moving cursor up tilts top edge away naturally
  const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const glareX = useTransform(springX, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(springY, [-0.5, 0.5], [0, 100]);
  const glareBackground = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, ${glareColor}, rgba(56, 189, 248, 0.05) 45%, transparent 75%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const y = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;

    normX.set(Math.max(-0.5, Math.min(0.5, x)));
    normY.set(Math.max(-0.5, Math.min(0.5, y)));
    scaleMv.set(hoverScale);
    glareOpacityMv.set(1);
  };

  const handleMouseLeave = () => {
    normX.set(0);
    normY.set(0);
    scaleMv.set(1);
    glareOpacityMv.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transformPerspective: perspective,
              rotateX,
              rotateY,
              scale: springScale,
              transformStyle: "preserve-3d",
            }
      }
      className={`relative rounded-2xl will-change-transform ${className}`}
    >
      {children}

      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{
            opacity: springGlareOpacity,
            background: glareBackground,
          }}
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl"
        />
      )}
    </motion.div>
  );
}
