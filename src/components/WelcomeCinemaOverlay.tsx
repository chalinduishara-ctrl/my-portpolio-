import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "../data/portfolioData";
import { spatialAudio } from "../core/spatialAudio";

export type IntroPhase = "playing" | "connecting" | "done";

interface WelcomeCinemaOverlayProps {
  phase: IntroPhase;
  runKey: number;
  onBeginConnect: () => void;
  onComplete: () => void;
  onSkip: () => void;
}

/**
 * WelcomeCinemaOverlay
 * Minimalist, transparent studio framing around the LIVE 3D laptop.
 * Keeps the entire center viewport unobstructed so the modular silicon assembly,
 * holographic calibration sweep, lid boot, and magnetic settle shine
 * before handing directly off to the #welcome screen.
 */
export function WelcomeCinemaOverlay({
  phase,
  runKey,
  onBeginConnect,
  onComplete,
  onSkip,
}: WelcomeCinemaOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stageLabel, setStageLabel] = useState("01 // MODULAR SILICON ASSEMBLY");

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    setStageLabel("01 // ORBITAL HARDWARE FABRICATION");

    const stage2Timer = window.setTimeout(() => {
      setStageLabel("02 // DUAL-AXIS HOLOGRAPHIC CALIBRATION");
    }, 3000);

    const stage3Timer = window.setTimeout(() => {
      setStageLabel("03 // QUANTUM NEURAL BOOT");
    }, 4650);

    const stage4Timer = window.setTimeout(() => {
      setStageLabel("04 // STUDIO READY");
    }, 6150);

    const connectTimer = window.setTimeout(() => {
      onBeginConnect();
    }, 7050);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 7750);

    const onWheelOrTouch = () => {
      onSkip();
    };

    window.addEventListener("wheel", onWheelOrTouch, { passive: true, once: true });
    window.addEventListener("touchmove", onWheelOrTouch, { passive: true, once: true });

    return () => {
      window.clearTimeout(stage2Timer);
      window.clearTimeout(stage3Timer);
      window.clearTimeout(stage4Timer);
      window.clearTimeout(connectTimer);
      window.clearTimeout(completeTimer);
      window.removeEventListener("wheel", onWheelOrTouch);
      window.removeEventListener("touchmove", onWheelOrTouch);
    };
  }, [runKey, prefersReducedMotion, onBeginConnect, onComplete, onSkip]);

  // Allow Escape, Enter, or Space to skip gracefully while playing
  useEffect(() => {
    if (prefersReducedMotion || phase !== "playing") return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (
        e.key === "Escape" ||
        e.key === "Enter" ||
        e.key === " " ||
        e.code === "Space"
      ) {
        e.preventDefault();
        spatialAudio.play("click");
        onSkip();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, prefersReducedMotion, onSkip]);

  // Clean finish timer when user skips early during "playing"
  useEffect(() => {
    if (phase !== "connecting") return;
    const t = window.setTimeout(() => {
      onComplete();
    }, 750);
    return () => window.clearTimeout(t);
  }, [phase, onComplete]);

  if (prefersReducedMotion || phase === "done") {
    return null;
  }

  const isConnecting = phase === "connecting";

  return (
    <motion.div
      key={runKey}
      role="region"
      aria-label="3D workstation arrival reveal"
      initial={{ opacity: 0 }}
      animate={{ opacity: isConnecting ? 0 : 1 }}
      transition={{ duration: isConnecting ? 0.65 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-between overflow-hidden px-4 pt-10 pb-6 sm:px-6 sm:pt-12 sm:pb-8 select-none"
    >
      {/* Top Minimalist Studio Header (clear of the 3D laptop below) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isConnecting ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center"
      >
        <p className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#0F766E] uppercase sm:text-[11px]">
          {PROFILE.fullName}
        </p>
        <h2 className="mt-1.5 font-display text-xl xs:text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          Full-Stack &amp;{" "}
          <span className="font-editorial font-medium italic text-[#0D9488]">
            Applied AI
          </span>
        </h2>
        <p className="mt-1.5 font-mono text-[9.5px] font-medium tracking-[0.22em] text-slate-500 uppercase sm:text-[10px]">
          {stageLabel}
        </p>
      </motion.div>

      {/* Open Center Stage — 100% unobstructed view of the live 3D laptop */}
      <div className="flex-1" />

      {/* Bottom Calibrated Hairline & Discreet Skip */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={isConnecting ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-3"
      >
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-slate-900/10 sm:w-52">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 7.0, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#0D9488] via-emerald-500 to-sky-500"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            spatialAudio.play("click");
            onSkip();
          }}
          className="pointer-events-auto font-mono text-[11px] font-medium tracking-widest text-slate-500 uppercase transition-colors hover:text-[#0D9488]"
        >
          Skip Intro
        </button>
      </motion.div>
    </motion.div>
  );
}
