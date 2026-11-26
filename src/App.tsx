import { Component, useCallback, useState, type ErrorInfo, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { MotionConfig as FramerMotionConfig } from "framer-motion";
import { BackgroundLaptopStage } from "./components/BackgroundLaptopStage";
import { BentoIdentitySection } from "./components/BentoIdentitySection";
import { CommandPaletteModal } from "./components/CommandPaletteModal";
import { ContactSection } from "./components/ContactSection";
import { CortexConsoleModal } from "./components/CortexConsoleModal";
import { HeroSection } from "./components/HeroSection";
import { Interactive3DLabSection } from "./components/Interactive3DLabSection";
import { ProjectDrawerModal } from "./components/ProjectDrawerModal";
import { ProjectsArchiveSection } from "./components/ProjectsArchiveSection";
import { QuantumCanvasPlane } from "./components/QuantumCanvasPlane";
import { ResumeModal } from "./components/ResumeModal";
import { RevealOnScroll } from "./components/RevealOnScroll";
import { ScrollChapterRail } from "./components/ScrollChapterRail";
import { ScrollVelocityMarquee } from "./components/ScrollVelocityMarquee";
import { SkillsTimelineSection } from "./components/SkillsTimelineSection";
import { SmoothScrollProvider, smoothScrollTo } from "./components/SmoothScrollProvider";
import { TopNav } from "./components/TopNav";
import {
  WelcomeCinemaOverlay,
  type IntroPhase,
} from "./components/WelcomeCinemaOverlay";
import { WelcomeLaptopIntro } from "./components/WelcomeLaptopIntro";

class PortfolioErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled gracefully by fallback state
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-slate-900">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#0D9488] uppercase">
            Kalahansa Hathurusinghe · Portfolio
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-950">
            Studio View Interrupted
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            The interactive 3D layer hit a browser constraint. Reload to reinitialize cleanly.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-slate-950 px-5 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#0D9488]"
          >
            Reload Workstation
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [introPhase, setIntroPhase] = useState<IntroPhase>("playing");
  const [introRunKey, setIntroRunKey] = useState(0);
  const [isExploded, setIsExploded] = useState(false);

  const handleBeginConnect = useCallback(() => {
    setIntroPhase((prev) => (prev === "playing" ? "connecting" : prev));
  }, []);

  const handleComplete = useCallback(() => {
    setIntroPhase("done");
  }, []);

  const handleSkip = useCallback(() => {
    setIntroPhase((prev) => (prev === "playing" ? "connecting" : prev));
  }, []);

  const handleReplayIntro = useCallback(() => {
    smoothScrollTo(0, 0);
    setIsExploded(false);
    setIntroPhase("playing");
    setIntroRunKey((k) => k + 1);
  }, []);

  const handleToggleExplode = useCallback(() => {
    setIsExploded((prev) => !prev);
  }, []);

  const introReady = introPhase !== "playing";

  return (
    <PortfolioErrorBoundary>
      <FramerMotionConfig reducedMotion="user">
        <MotionConfig reducedMotion="user">
        <SmoothScrollProvider>
          <div className="relative min-h-screen bg-white text-slate-900">
            {/* Plane 0: Arrival Cinema Sequence (connects physically onto the closed 3D laptop lid) */}
            <WelcomeCinemaOverlay
              phase={introPhase}
              runKey={introRunKey}
              onBeginConnect={handleBeginConnect}
              onComplete={handleComplete}
              onSkip={handleSkip}
            />

            {/* Plane 1: Ambient Architectural Field & Persistent 3D Laptop Background (pointer-events-none) */}
            <QuantumCanvasPlane />
            <BackgroundLaptopStage
              introPhase={introPhase}
              introRunKey={introRunKey}
              isExploded={isExploded}
            />

            {/* Plane 2: Foreground Portfolio Interface (z-10, pointer-events-auto) */}
            <div className="pointer-events-auto relative z-10 flex min-h-screen flex-col">
              <TopNav introReady={introReady} />
              <main className="flex-1">
                <WelcomeLaptopIntro
                  introReady={introReady}
                  isExploded={isExploded}
                  onToggleExplode={handleToggleExplode}
                  onReplayIntro={handleReplayIntro}
                />
                <HeroSection />
                <ScrollVelocityMarquee baseVelocity={-1.5} />

                <RevealOnScroll>
                  <ProjectsArchiveSection />
                </RevealOnScroll>

                <RevealOnScroll delay={0.04}>
                  <BentoIdentitySection />
                </RevealOnScroll>

                <RevealOnScroll delay={0.04}>
                  <Interactive3DLabSection />
                </RevealOnScroll>

                <ScrollVelocityMarquee baseVelocity={-1.5} reverse />

                <RevealOnScroll delay={0.04}>
                  <SkillsTimelineSection />
                </RevealOnScroll>

                <RevealOnScroll delay={0.04}>
                  <ContactSection />
                </RevealOnScroll>
              </main>
            </div>

            {/* Desktop Scroll Chapter Rail & Back-to-Top Ring */}
            <ScrollChapterRail />

            {/* Interactive Overlays */}
            <ResumeModal />
            <CortexConsoleModal />
            <ProjectDrawerModal />
            <CommandPaletteModal />
          </div>
        </SmoothScrollProvider>
        </MotionConfig>
      </FramerMotionConfig>
    </PortfolioErrorBoundary>
  );
}
