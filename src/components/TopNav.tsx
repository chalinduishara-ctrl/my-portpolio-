import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Command, FileText, Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { synapticBridge, useSynapticState } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";

const NAV_LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "three-lab", label: "3D Lab", href: "#three-lab" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function TopNav({ introReady = true }: { introReady?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { activeSection } = useSynapticState();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{
        opacity: introReady ? 1 : 0,
        y: introReady ? 0 : -18,
      }}
      transition={{
        duration: introReady ? 0.6 : 0.02,
        delay: introReady ? 0.16 : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`no-print fixed top-2.5 sm:top-3 right-0 left-0 z-40 mx-auto w-full max-w-6xl px-3 sm:px-6 ${
        introReady ? "pointer-events-auto visible" : "pointer-events-none invisible"
      }`}
    >
      <div
        className={`quantum-glass-nav relative flex items-center justify-between gap-3 sm:gap-6 overflow-hidden rounded-2xl border px-3.5 py-2.5 sm:px-5 sm:py-3 transition-all duration-200 ${
          scrolled
            ? "border-teal-500/45 shadow-[0_14px_38px_rgba(14,165,233,0.14)]"
            : "border-teal-500/30 shadow-[0_8px_24px_rgba(13,148,136,0.08)]"
        }`}
      >
        {/* Zone 1: Single-line Candidate Brand Wordmark */}
        <a
          href="#welcome"
          onClick={() => spatialAudio.play("click")}
          className="inline-flex min-w-0 items-center gap-1.5 sm:gap-2 font-display text-xs xs:text-sm sm:text-base font-bold tracking-tight whitespace-nowrap text-slate-950 transition-colors hover:text-[#0D9488]"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-tr from-emerald-500 to-sky-500"
          />
          <span className="truncate">{PROFILE.displayName}</span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => spatialAudio.play("click")}
                className={`relative shrink-0 py-1 text-xs font-semibold tracking-wide whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#0F766E]"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Quick Command + Primary Resume CTA */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              spatialAudio.play("modal");
              synapticBridge.setCommandPaletteOpen(true);
            }}
            aria-label="Open quick command palette (Ctrl+K)"
            title="Quick Command Palette (Ctrl+K)"
            className="hidden h-9 shrink-0 items-center gap-1.5 rounded-xl border border-teal-500/35 bg-white/60 px-2.5 font-mono text-[11px] font-semibold whitespace-nowrap text-slate-800 transition-colors hover:border-[#0D9488] hover:bg-emerald-50/80 hover:text-[#0F766E] lg:inline-flex"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={() => {
              spatialAudio.play("modal");
              synapticBridge.setResumeModalOpen(true);
            }}
            className="hidden shrink-0 items-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-[0_6px_18px_rgba(15,23,42,0.16)] transition-colors hover:bg-[#0D9488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] md:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume / CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-teal-500/35 bg-white/60 text-slate-900 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Scroll-linked razor-thin progress accent */}
        <motion.span
          style={{ scaleX: smoothProgress }}
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500"
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="quantum-glass-cyan mt-2 max-h-[75vh] overflow-y-auto rounded-2xl border border-teal-500/45 p-3 shadow-[0_18px_48px_rgba(14,165,233,0.16)] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  spatialAudio.play("click");
                  setMobileOpen(false);
                }}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-white/50 hover:text-[#0F766E]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                spatialAudio.play("modal");
                synapticBridge.setResumeModalOpen(true);
              }}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>View Resume / CV</span>
            </button>
          </div>
        </nav>
      )}
    </motion.header>
  );
}
