import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { quantumKernel } from "../core/quantumKernel";
import { synapticBridge } from "../core/synapticReconciler";

/**
 * Plane 1 Host: Fixed full-viewport GPU shader canvas strictly isolated
 * from foreground DOM layout calculations (fixed, inset-0, pointer-events-none).
 */
export function QuantumCanvasPlane() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    synapticBridge.start();
    void quantumKernel.mount(canvas);

    return () => {
      quantumKernel.unmount();
      synapticBridge.stop();
    };
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="no-print pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#0D9488] via-[#2563EB] to-emerald-500"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
    </>
  );
}
