import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useSynapticState } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";
import { smoothScrollTo } from "./SmoothScrollProvider";

const CHAPTERS = [
  { id: "welcome", index: "00", label: "Intro" },
  { id: "hero", index: "01", label: "Overview" },
  { id: "projects", index: "02", label: "Work" },
  { id: "about", index: "03", label: "About" },
  { id: "three-lab", index: "04", label: "3D Lab" },
  { id: "skills", index: "05", label: "Stack" },
  { id: "timeline", index: "06", label: "Timeline" },
  { id: "contact", index: "07", label: "Hire" },
];

export function ScrollChapterRail() {
  const { activeSection } = useSynapticState();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
  });

  const [percent, setPercent] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const syncScroll = (latest?: number) => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio =
        typeof latest === "number" ? latest : window.scrollY / maxScroll;
      setPercent(Math.round(Math.min(1, Math.max(0, ratio)) * 100));
      setShowBackToTop(window.scrollY > 180 || ratio > 0.08);
    };

    syncScroll();
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      syncScroll(latest);
    });
    const onNativeScroll = () => syncScroll();
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener("scroll", onNativeScroll);
    };
  }, [scrollYProgress]);

  const jumpTo = (id: string) => {
    spatialAudio.play("click");
    if (id === "welcome") {
      smoothScrollTo(0, 0);
      return;
    }
    smoothScrollTo(id, -84);
  };

  return (
    <>
      {/* Desktop Right-Edge Chapter Navigation Rail (XL+) */}
      <aside
        aria-label="Scroll chapter navigation"
        className="no-print fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
      >
        <div className="quantum-glass-nav flex flex-col gap-1.5 rounded-2xl border border-teal-600/35 p-2.5 shadow-[0_14px_38px_rgba(13,148,136,0.14)]">
          <div className="mb-1 border-b border-slate-900/10 pb-1.5 text-center font-mono text-[10px] font-semibold text-[#0F766E] tabular-nums">
            {String(percent).padStart(2, "0")}%
          </div>

          {CHAPTERS.map((ch) => {
            const isActive = activeSection === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpTo(ch.id)}
                title={`${ch.index} · ${ch.label}`}
                aria-label={`Jump to ${ch.label}`}
                className="group relative flex items-center justify-end gap-2 rounded-lg px-2 py-1 font-mono text-[10px] transition-colors"
              >
                <span
                  className={`transition-colors ${
                    isActive
                      ? "font-semibold text-[#0D9488]"
                      : "text-slate-500 group-hover:text-slate-950"
                  }`}
                >
                  {ch.label}
                </span>
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive
                        ? "bg-[#0D9488]"
                        : "bg-slate-300 group-hover:bg-slate-600"
                    }`}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="chapterRailActiveRing"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full border border-[#0D9488]"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Scroll-Progress Back-to-Top Ring (Mobile/Tablet/Desktop) */}
      <motion.button
        type="button"
        initial={false}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          scale: showBackToTop ? 1 : 0.85,
          y: showBackToTop ? 0 : 12,
        }}
        transition={{ duration: 0.22 }}
        onClick={() => jumpTo("welcome")}
        aria-label="Scroll back to top"
        style={{
          pointerEvents: showBackToTop ? "auto" : "none",
        }}
        className="quantum-glass-nav no-print fixed right-4 bottom-4 sm:right-5 sm:bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-teal-600/35 text-slate-800 shadow-[0_12px_32px_rgba(15,23,42,0.16)] transition-colors hover:border-[#0D9488] hover:text-[#0F766E] active:scale-95"
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 44 44"
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            stroke="rgba(15,23,42,0.08)"
            strokeWidth="2"
          />
          <motion.circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            stroke="#0D9488"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ pathLength: smoothProgress }}
          />
        </svg>
        <ArrowUp className="relative z-10 h-4 w-4" aria-hidden="true" />
      </motion.button>
    </>
  );
}
