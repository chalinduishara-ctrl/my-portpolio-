import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, FileText, Layers, RotateCcw, Sparkles } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { spatialAudio } from "../core/spatialAudio";
import { synapticBridge } from "../core/synapticReconciler";
import { smoothScrollTo } from "./SmoothScrollProvider";

interface WelcomeLaptopIntroProps {
  introReady?: boolean;
  isExploded?: boolean;
  onToggleExplode?: () => void;
  onReplayIntro?: () => void;
}

/**
 * WelcomeLaptopIntro
 * Transparent architectural welcome framing stage (#welcome) positioned over
 * the persistent global BackgroundLaptopStage. Displays the immediate arrival
 * greeting, an interactive laptop click-to-open target, and scroll controls.
 */
export function WelcomeLaptopIntro({
  introReady = true,
  isExploded = false,
  onToggleExplode,
  onReplayIntro,
}: WelcomeLaptopIntroProps) {
  const stageRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [statusPercent, setStatusPercent] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.55,
  });

  useEffect(() => {
    const unsub = smoothProgress.on("change", (latest) => {
      setStatusPercent(Math.min(100, Math.max(0, Math.round(latest * 128))));
    });
    return () => unsub();
  }, [smoothProgress]);

  const welcomeOpacity = useTransform(
    smoothProgress,
    [0, 0.55, 0.92, 1],
    [1, 0.98, 0.4, 0]
  );
  const welcomeY = useTransform(smoothProgress, [0, 0.85], [0, -22]);
  const controlsOpacity = useTransform(
    smoothProgress,
    [0, 0.7, 0.96],
    [1, 0.95, 0.1]
  );

  const handleOpenLaptopSmoothly = () => {
    spatialAudio.play("modal");
    const section = stageRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const openTargetY =
      sectionTop +
      Math.max(300, (section.offsetHeight - window.innerHeight) * 0.78);
    smoothScrollTo(openTargetY, 0);
  };

  const handleEnterPortfolio = () => {
    spatialAudio.play("click");
    smoothScrollTo("hero", -72);
  };

  const isOpenEnough = Boolean(prefersReducedMotion || statusPercent >= 42);

  return (
    <section
      ref={stageRef}
      id="welcome"
      aria-label="Welcome & Interactive Workstation Intro"
      className="no-print relative h-[155vh] bg-transparent text-slate-950"
    >
      {/* Sticky Welcome Framing Stage (open center window showcases BackgroundLaptopStage) */}
      <div className="sticky top-0 flex min-h-screen h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-3 pt-18 pb-4 sm:px-6 sm:pt-24 sm:pb-8">
        {/* 1. Immediate Arrival Welcome Animation */}
        <motion.div
          style={{ opacity: welcomeOpacity, y: welcomeY }}
          className={`relative z-20 mx-auto flex max-w-3xl flex-col items-center text-center ${
            prefersReducedMotion || introReady ? "visible" : "invisible"
          }`}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={
              prefersReducedMotion || introReady
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={{ duration: introReady ? 0.65 : 0.02, delay: introReady ? 0.12 : 0, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.18em] sm:tracking-[0.22em] text-[#0F766E] uppercase"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Welcome · Portfolio 2026</span>
          </motion.div>

          <motion.h1
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            animate={
              prefersReducedMotion || introReady
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            transition={{
              duration: introReady ? 0.78 : 0.02,
              delay: introReady ? 0.22 : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ textWrap: "balance" }}
            className="mt-2 font-display text-[1.6rem] xs:text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
          >
            Engineering{" "}
            <span className="font-editorial font-medium italic text-[#0D9488]">
              that ships
            </span>{" "}
            from kernel to cloud.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={
              prefersReducedMotion || introReady
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={{
              duration: introReady ? 0.68 : 0.02,
              delay: introReady ? 0.34 : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-1.5 sm:mt-2 max-w-xl px-1 text-[11px] font-medium text-slate-600 sm:text-sm"
          >
            {PROFILE.fullName} — {PROFILE.role}
          </motion.p>
        </motion.div>

        {/* 2. Open Center Viewport Window over Persistent 3D Laptop */}
        <div className="relative z-10 flex w-full max-w-[620px] flex-1 items-center justify-center">
          {!isOpenEnough && (
            <button
              type="button"
              onClick={handleOpenLaptopSmoothly}
              aria-label="Closed workstation laptop — click or scroll down to open"
              className="h-36 sm:h-56 w-full max-w-[540px] cursor-pointer rounded-3xl bg-transparent focus-visible:outline-2 focus-visible:outline-[#0D9488]"
            />
          )}
        </div>

        {/* 3. Interactive Scroll Cue & Workstation Controls */}
        <motion.div
          style={{ opacity: controlsOpacity }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={
            prefersReducedMotion || introReady
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 12 }
          }
          transition={{ duration: introReady ? 0.65 : 0.02, delay: introReady ? 0.44 : 0 }}
          className={`relative z-20 flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-2 ${
            prefersReducedMotion || introReady
              ? "pointer-events-auto visible"
              : "pointer-events-none invisible"
          }`}
        >
          {!isOpenEnough ? (
            <button
              type="button"
              onClick={handleOpenLaptopSmoothly}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-3.5 sm:px-4 py-2 sm:py-2.5 font-mono text-xs font-semibold whitespace-nowrap text-white shadow-[0_10px_28px_rgba(15,23,42,0.16)] transition-colors hover:bg-[#0D9488]"
            >
              <span>Open Workstation</span>
              <ArrowDown
                className="h-3.5 w-3.5 animate-bounce"
                aria-hidden="true"
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleEnterPortfolio}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-3.5 sm:px-4 py-2 sm:py-2.5 font-mono text-xs font-semibold whitespace-nowrap text-white shadow-[0_10px_28px_rgba(13,148,136,0.25)] transition-colors hover:bg-[#0F766E]"
            >
              <span>Continue to Portfolio</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              spatialAudio.play("modal");
              synapticBridge.setResumeModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/45 bg-emerald-100/60 px-3 sm:px-4 py-2 sm:py-2.5 font-mono text-xs font-semibold whitespace-nowrap text-slate-950 backdrop-blur-[4px] transition-colors hover:border-emerald-600 hover:bg-emerald-100/90 hover:text-emerald-950"
          >
            <FileText className="h-3.5 w-3.5 text-emerald-800" aria-hidden="true" />
            <span>ATS Resume</span>
          </button>

          <button
            type="button"
            onClick={handleEnterPortfolio}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/45 bg-sky-100/60 px-3 sm:px-4 py-2 sm:py-2.5 font-mono text-xs font-semibold whitespace-nowrap text-slate-950 backdrop-blur-[4px] transition-colors hover:border-sky-600 hover:bg-sky-100/90 hover:text-sky-950"
          >
            <span>Skip Intro ↓</span>
          </button>

          {!prefersReducedMotion && onToggleExplode && (
            <button
              type="button"
              onClick={() => {
                spatialAudio.play("modal");
                onToggleExplode();
              }}
              aria-pressed={isExploded}
              aria-label={isExploded ? "Assemble laptop layers" : "Explode internal 3D core"}
              title={isExploded ? "Assemble laptop layers" : "Explode internal 3D core"}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 sm:py-2.5 font-mono text-[11px] font-semibold whitespace-nowrap backdrop-blur-[4px] transition-colors ${
                isExploded
                  ? "border-[#0D9488] bg-[#0D9488] text-white shadow-[0_6px_18px_rgba(13,148,136,0.28)]"
                  : "border-teal-500/35 bg-white/65 text-slate-800 hover:border-[#0D9488] hover:text-[#0F766E]"
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isExploded ? "Assemble" : "X-Ray Core"}</span>
            </button>
          )}

          {!prefersReducedMotion && onReplayIntro && (
            <button
              type="button"
              onClick={() => {
                spatialAudio.play("modal");
                onReplayIntro();
              }}
              aria-label="Replay welcome animation"
              title="Replay welcome animation"
              className="inline-flex items-center gap-1.5 rounded-xl border border-teal-500/35 bg-white/65 px-2.5 py-2 sm:py-2.5 font-mono text-[11px] font-semibold whitespace-nowrap text-slate-800 backdrop-blur-[4px] transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden xs:inline">Replay</span>
            </button>
          )}

          <span className="hidden font-mono text-[11px] font-medium text-slate-700 tabular-nums sm:inline">
            Lid {statusPercent}%
          </span>
        </motion.div>
      </div>
    </section>
  );
}
