import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bot,
  Code2,
  Compass,
  Copy,
  FileText,
  Github,
  Mail,
  MessageCircle,
  Search,
  Sliders,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { PROJECTS, SOCIAL_LINKS } from "../data/portfolioData";
import { quantumKernel } from "../core/quantumKernel";
import { synapticBridge, useSynapticState } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";
import { smoothScrollTo } from "./SmoothScrollProvider";

interface PaletteCommand {
  id: string;
  group: "Navigate" | "Systems" | "Controls" | "Connect";
  label: string;
  hint: string;
  keywords: string;
  icon: typeof Compass;
  run: () => void;
}

export function CommandPaletteModal() {
  const { commandPaletteOpen } = useSynapticState();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [soundOn, setSoundOn] = useState(() => spatialAudio.isEnabled());
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return spatialAudio.subscribe(setSoundOn);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        spatialAudio.play("modal");
        synapticBridge.toggleCommandPalette();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  useEffect(() => {
    if (!commandPaletteOpen) {
      setQuery("");
      setActiveIndex(0);
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [commandPaletteOpen]);

  const commands = useMemo<PaletteCommand[]>(() => {
    const scrollSection = (id: string) => {
      synapticBridge.setCommandPaletteOpen(false);
      window.setTimeout(() => {
        smoothScrollTo(id, id === "welcome" ? 0 : -84);
      }, 45);
    };

    const base: PaletteCommand[] = [
      {
        id: "open-resume-cv",
        group: "Connect",
        label: "Open Printable Resume / CV (ATS PDF)",
        hint: "Resume",
        keywords: "resume cv pdf print download hire candidate",
        icon: FileText,
        run: () => synapticBridge.setResumeModalOpen(true),
      },
      {
        id: "nav-welcome",
        group: "Navigate",
        label: "00. Welcome Studio & Opening Laptop Reveal",
        hint: "#welcome",
        keywords: "welcome laptop intro start top",
        icon: Compass,
        run: () => scrollSection("welcome"),
      },
      {
        id: "nav-hero",
        group: "Navigate",
        label: "Top Overview & Candidate CLI",
        hint: "#hero",
        keywords: "top home hero terminal brief",
        icon: Compass,
        run: () => scrollSection("hero"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "01. Selected Engineering Work (8 Projects)",
        hint: "#projects",
        keywords: "projects archive repos code work portfolio",
        icon: Compass,
        run: () => scrollSection("projects"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "02. Identity & Engineering Edge",
        hint: "#about",
        keywords: "about identity school maths prefect moratuwa visionex",
        icon: Compass,
        run: () => scrollSection("about"),
      },
      {
        id: "nav-three-lab",
        group: "Navigate",
        label: "03. Interactive 3D Systems Lab",
        hint: "#three-lab",
        keywords: "three threejs 3d hub orbital systems architecture",
        icon: Compass,
        run: () => scrollSection("three-lab"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        label: "04. Technical Stack & Proof",
        hint: "#skills",
        keywords: "skills domains stack python flutter backend",
        icon: Compass,
        run: () => scrollSection("skills"),
      },
      {
        id: "nav-timeline",
        group: "Navigate",
        label: "05. Execution Timeline",
        hint: "#timeline",
        keywords: "timeline milestones trajectory",
        icon: Compass,
        run: () => scrollSection("timeline"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "06. Hire & Direct Connect",
        hint: "#contact",
        keywords: "contact email whatsapp github dispatch hire",
        icon: Compass,
        run: () => scrollSection("contact"),
      },
      ...PROJECTS.map((proj) => ({
        id: `proj-${proj.slug}`,
        group: "Systems" as const,
        label: `Inspect ${proj.title}`,
        hint: `${proj.indexCode} · ${proj.category}`,
        keywords: `${proj.title} ${proj.subtitle} ${proj.techStack.join(" ")} ${proj.repoHandle}`,
        icon: Code2,
        run: () => {
          synapticBridge.setCommandPaletteOpen(false);
          synapticBridge.inspectProject(proj.slug);
        },
      })),
      {
        id: "kernel-cortex",
        group: "Controls",
        label: "Launch Portfolio AI Assistant",
        hint: "Ask AI",
        keywords: "cortex ai assistant shader uniform controls",
        icon: Bot,
        run: () => synapticBridge.setCortexModalOpen(true),
      },
      {
        id: "kernel-pulse",
        group: "Controls",
        label: "Emit Radial Background Pulse",
        hint: "WebGPU / GL2",
        keywords: "pulse wave shader gpu field",
        icon: Zap,
        run: () => {
          quantumKernel.triggerPulse(1.4, 0.5, 0.5);
          synapticBridge.setCommandPaletteOpen(false);
        },
      },
      {
        id: "kernel-overdrive",
        group: "Controls",
        label: "Amplify Ambient Field",
        hint: "4.10 Hz",
        keywords: "boost overdrive shader uniform",
        icon: Sliders,
        run: () => {
          synapticBridge.modulateKernel({
            tensorFrequency: 4.1,
            turbulence: 1.45,
            photonDensity: 1.65,
            energyBoost: 2.1,
          });
          synapticBridge.setCommandPaletteOpen(false);
        },
      },
      {
        id: "kernel-audio",
        group: "Controls",
        label: soundOn ? "Mute UI Sound Feedback" : "Enable UI Sound Feedback",
        hint: soundOn ? "SFX On" : "Muted",
        keywords: "audio sound mute sfx web audio",
        icon: soundOn ? Volume2 : VolumeX,
        run: () => {
          spatialAudio.toggle();
          synapticBridge.setCommandPaletteOpen(false);
        },
      },
      {
        id: "connect-copy-email",
        group: "Connect",
        label: `Copy Email (${SOCIAL_LINKS.email})`,
        hint: "Clipboard",
        keywords: "copy email mail clipboard",
        icon: Copy,
        run: () => {
          try {
            void navigator.clipboard?.writeText(SOCIAL_LINKS.email)?.catch?.(() => {});
          } catch {
            // Clipboard blocked in restricted context
          }
          setCopiedNotice(true);
          window.setTimeout(() => {
            setCopiedNotice(false);
            synapticBridge.setCommandPaletteOpen(false);
          }, 700);
        },
      },
      {
        id: "connect-github",
        group: "Connect",
        label: `Open GitHub (${SOCIAL_LINKS.githubHandle})`,
        hint: "External",
        keywords: "github profile repo",
        icon: Github,
        run: () => {
          synapticBridge.setCommandPaletteOpen(false);
          window.open(SOCIAL_LINKS.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "connect-whatsapp",
        group: "Connect",
        label: `Open WhatsApp (${SOCIAL_LINKS.whatsappDisplay})`,
        hint: "External",
        keywords: "whatsapp chat phone",
        icon: MessageCircle,
        run: () => {
          synapticBridge.setCommandPaletteOpen(false);
          window.open(SOCIAL_LINKS.whatsapp, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "connect-mailto",
        group: "Connect",
        label: `Email ${SOCIAL_LINKS.email}`,
        hint: "Mail Client",
        keywords: "mailto send email",
        icon: Mail,
        run: () => {
          synapticBridge.setCommandPaletteOpen(false);
          window.location.href = `mailto:${SOCIAL_LINKS.email}`;
        },
      },
    ];

    return base;
  }, [soundOn]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!commandPaletteOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        synapticBridge.setCommandPaletteOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        spatialAudio.play("click");
        filtered[activeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandPaletteOpen, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          key="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => synapticBridge.setCommandPaletteOpen(false)}
          className="no-print fixed inset-0 z-50 flex items-start justify-center bg-slate-950/40 px-4 pt-20 backdrop-blur-sm sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio Command Palette"
            className="relative flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-teal-500/45 bg-gradient-to-br from-white/95 via-emerald-50/90 to-sky-50/92 shadow-[0_32px_90px_rgba(15,23,42,0.22)] backdrop-blur-xl"
          >
            <span
              aria-hidden="true"
              className="h-[2px] w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500"
            />

            <div className="flex items-center gap-3 border-b border-slate-900/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
              <label htmlFor="command-palette-input" className="sr-only">
                Search sections, projects, resume, or actions
              </label>
              <input
                ref={inputRef}
                id="command-palette-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open Resume / CV, or inspect a project..."
                className="w-full bg-transparent font-mono text-xs text-slate-950 placeholder-slate-400 focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => synapticBridge.setCommandPaletteOpen(false)}
                aria-label="Close command palette"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-900/12 bg-slate-50 text-slate-500 hover:text-slate-950"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {copiedNotice ? (
                <div className="px-4 py-8 text-center font-mono text-xs font-medium text-emerald-700">
                  Copied {SOCIAL_LINKS.email} to clipboard.
                </div>
              ) : filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-slate-500">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        spatialAudio.play("click");
                        cmd.run();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? "border border-[#0D9488]/30 bg-teal-50/75 text-slate-950"
                          : "border border-transparent text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-[#0D9488]" : "text-slate-400"
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-medium sm:text-sm">
                            {cmd.label}
                          </div>
                          <div className="font-mono text-[10px] text-slate-500">
                            {cmd.group}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-slate-500">
                        {cmd.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-900/10 bg-slate-50 px-4 py-2 font-mono text-[10px] text-slate-500">
              <span>↑↓ Navigate · Enter Execute · Esc Close</span>
              <span className="font-semibold text-[#0D9488]">Ctrl / Cmd + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
