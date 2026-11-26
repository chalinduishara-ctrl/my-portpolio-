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
import { SmoothScrollProvider } from "./components/SmoothScrollProvider";
import { TopNav } from "./components/TopNav";
import { WelcomeLaptopIntro } from "./components/WelcomeLaptopIntro";

export default function App() {
  return (
    <FramerMotionConfig reducedMotion="user">
      <MotionConfig reducedMotion="user">
        <SmoothScrollProvider>
          <div className="relative min-h-screen bg-white text-slate-900">
            {/* Plane 1: Ambient Architectural Field & Persistent 3D Laptop Background (pointer-events-none) */}
            <QuantumCanvasPlane />
            <BackgroundLaptopStage />

            {/* Plane 2: Foreground Portfolio Interface (z-10, pointer-events-auto) */}
            <div className="pointer-events-auto relative z-10 flex min-h-screen flex-col">
              <TopNav />
              <main className="flex-1">
                <WelcomeLaptopIntro />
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
  );
}
