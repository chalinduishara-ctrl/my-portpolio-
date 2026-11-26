import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowRight,
  Award,
  Bot,
  Check,
  ChevronRight,
  Command,
  Copy,
  FileText,
  Github,
  Mail,
  MapPin,
  MessageCircle,
  Terminal as TerminalIcon,
} from "lucide-react";
import { PROFILE, PROJECTS, SOCIAL_LINKS } from "../data/portfolioData";
import { quantumKernel } from "../core/quantumKernel";
import { synapticBridge } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";
import { ChromaticHeadline } from "./ChromaticHeadline";
import { MagneticButton } from "./MagneticButton";
import { QuantumGlassContainer } from "./QuantumGlassContainer";
import { ScrollReveal } from "./ScrollReveal";
import { smoothScrollTo } from "./SmoothScrollProvider";

interface TerminalEntry {
  id: number;
  command?: string;
  lines: string[];
  tone?: "default" | "teal" | "emerald" | "error";
}

const INITIAL_LOGS: TerminalEntry[] = [
  {
    id: 1,
    command: "whoami",
    lines: [
      `${PROFILE.shortName} · ${PROFILE.role}`,
      `${PROFILE.school} · Target: ${PROFILE.targetUniversity} (CSE / AI)`,
    ],
    tone: "teal",
  },
  {
    id: 2,
    lines: [
      "Interactive portfolio shell ready. Try 'help', 'projects', 'resume', or press Ctrl+K.",
    ],
    tone: "default",
  },
];

const QUICK_COMMANDS = ["help", "projects", "skills", "resume", "contact"];

const HERO_BENCHMARKS = [
  {
    index: "01 · National Podium",
    metric: "2nd Runner Up — VisioNEX",
    detail: "IIT Inter-School Hackathon 2026",
  },
  {
    index: "02 · Open-Source Output",
    metric: `${PROJECTS.length} Production Systems`,
    detail: "AI, Flutter, REST APIs & OS Utilities",
  },
  {
    index: "03 · Local AI Tooling",
    metric: "Qwen 32B / QLoRA 4-Bit",
    detail: "100% local multi-model workspace",
  },
  {
    index: "04 · Academic Rigor",
    metric: "Maths Club Pres. & Prefect",
    detail: "GCE A/L Combined Maths, Physics, ICT",
  },
];

export function HeroSection() {
  const [rightTab, setRightTab] = useState<"brief" | "cli">("brief");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [logs, setLogs] = useState<TerminalEntry[]>(INITIAL_LOGS);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.4,
  });
  const heroScale = useTransform(smoothScroll, [0, 1], [1, 0.97]);
  const heroY = useTransform(smoothScroll, [0, 1], [0, 20]);
  const heroOpacity = useTransform(smoothScroll, [0, 0.85, 1], [1, 0.9, 0.58]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, rightTab]);

  const handleCopyEmail = () => {
    try {
      void navigator.clipboard?.writeText(SOCIAL_LINKS.email)?.catch?.(() => {});
    } catch {
      // Clipboard blocked in restricted context
    }
    spatialAudio.play("click");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const appendLog = (
    command: string | undefined,
    lines: string[],
    tone: TerminalEntry["tone"] = "default"
  ) => {
    setLogs((prev) => [
      ...prev.slice(-24),
      { id: Date.now() + Math.random(), command, lines, tone },
    ]);
  };

  const executeDirective = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    spatialAudio.play("click");

    if (cmd === "clear") {
      setLogs([]);
      return;
    }

    if (cmd === "help") {
      appendLog(
        trimmed,
        [
          "Available commands:",
          "  about      Candidate profile, school leadership & award",
          "  projects   List all 8 repositories & scroll to Selected Work",
          "  skills     View core engineering stack & jump to Matrix",
          "  resume     Open print-ready ATS Resume / CV modal",
          "  ask        Launch Portfolio AI Assistant",
          "  contact    Navigate to direct hiring channels",
          "  clear      Clear terminal output",
        ],
        "teal"
      );
      return;
    }

    if (cmd === "about" || cmd === "whoami") {
      appendLog(
        trimmed,
        [
          `${PROFILE.fullName}`,
          `Role       : ${PROFILE.role}`,
          `School     : ${PROFILE.school} (${PROFILE.leadership.join(" & ")})`,
          `Recognition: ${PROFILE.award}`,
          `Target     : ${PROFILE.targetUniversity} — ${PROFILE.targetDegree}`,
        ],
        "emerald"
      );
      return;
    }

    if (cmd === "projects") {
      quantumKernel.triggerPulse(1.0, 0.5, 0.5);
      appendLog(
        trimmed,
        [
          ...PROJECTS.map(
            (p) => `  [${p.indexCode}] ${p.title} (${p.status} · ${p.year})`
          ),
          "Scrolling to #projects...",
        ],
        "emerald"
      );
      smoothScrollTo("projects");
      return;
    }

    if (cmd === "skills") {
      appendLog(
        trimmed,
        [
          "Mobile & UI  : Flutter, Dart, React 19, TypeScript, Three.js, WebGL2",
          "Backend/Data : Node.js, Express, Socket.io, MariaDB, Cloudflare R2",
          "AI & Systems : Python, Ollama, QLoRA 4-Bit, Kali Linux, Docker",
          "Scrolling to #skills...",
        ],
        "teal"
      );
      smoothScrollTo("skills");
      return;
    }

    if (cmd === "resume" || cmd === "cv") {
      synapticBridge.setResumeModalOpen(true);
      appendLog(trimmed, ["Opened Resume / CV sheet."], "emerald");
      return;
    }

    if (cmd === "ask" || cmd === "cortex" || cmd === "ai") {
      synapticBridge.setCortexModalOpen(true);
      appendLog(trimmed, ["Opened Portfolio AI Assistant."], "teal");
      return;
    }

    if (cmd === "contact" || cmd === "hire") {
      smoothScrollTo("contact");
      appendLog(
        trimmed,
        [`Email: ${SOCIAL_LINKS.email} | WhatsApp: ${SOCIAL_LINKS.whatsappDisplay}`],
        "teal"
      );
      return;
    }

    appendLog(
      trimmed,
      [`Command not recognized: '${trimmed}'. Type 'help' to see options.`],
      "error"
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeDirective(input);
    setInput("");
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="no-print relative mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 lg:pt-20 lg:pb-16"
    >
      <motion.div
        style={{ scale: heroScale, y: heroY, opacity: heroOpacity }}
        className="grid items-stretch gap-6 sm:gap-8 will-change-transform lg:grid-cols-12"
      >
        {/* Left Column: Candidate Value Proposition & Immediate Hiring CTAs */}
        <div className="min-w-0 lg:col-span-6">
          <QuantumGlassContainer
            accent="cobalt"
            padding="lg"
            className="flex h-full flex-col justify-center"
          >
            <p className="font-mono text-[11px] sm:text-xs font-semibold tracking-wide text-[#0F766E]">
              {PROFILE.availability}
            </p>

            <ChromaticHeadline
              text={PROFILE.fullName}
              className="mt-3.5 text-[1.45rem] xs:text-[1.72rem] leading-[1.1] sm:text-4xl lg:text-[2.6rem]"
            />

            <p className="mt-3 font-mono text-xs font-semibold tracking-wide text-slate-900 sm:text-sm">
              {PROFILE.shortName} · {PROFILE.role}
            </p>

            <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
              {PROFILE.bio}
            </p>

          {/* Clean unboxed capability line */}
          <div className="mt-5 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 border-y border-slate-900/10 py-3 font-mono text-xs text-slate-700">
            <span>Flutter &amp; Dart Mobile</span>
            <span className="text-slate-300" aria-hidden="true">
              /
            </span>
            <span>Node.js · MariaDB · REST</span>
            <span className="text-slate-300" aria-hidden="true">
              /
            </span>
            <span>Python &amp; Local LLMs</span>
          </div>

          {/* Primary Recruiter CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-3.5">
            <MagneticButton
              href="#projects"
              variant="primary"
              ariaLabel="Explore Selected Engineering Work"
              className="w-full sm:w-auto"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              onClick={() => {
                spatialAudio.play("modal");
                synapticBridge.setResumeModalOpen(true);
              }}
              ariaLabel="View Printable Resume and CV"
              className="w-full sm:w-auto"
            >
              <FileText className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
              <span>View Resume / CV</span>
            </MagneticButton>
          </div>

          {/* Direct Recruiter Quick Channels & Portfolio AI */}
          <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title={`GitHub (${SOCIAL_LINKS.githubHandle})`}
              onClick={() => spatialAudio.play("click")}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/15 bg-white/45 text-slate-900 shadow-xs backdrop-blur-[3px] transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp direct chat"
              title={`WhatsApp (${SOCIAL_LINKS.whatsappDisplay})`}
              onClick={() => spatialAudio.play("click")}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/15 bg-white/45 text-slate-900 shadow-xs backdrop-blur-[3px] transition-colors hover:border-emerald-700 hover:text-emerald-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              title={`Copy email: ${SOCIAL_LINKS.email}`}
              className="inline-flex h-10 min-w-0 max-w-full items-center gap-2 rounded-xl border border-slate-900/15 bg-white/45 px-3 font-mono text-[11px] font-medium whitespace-nowrap text-slate-900 shadow-xs backdrop-blur-[3px] transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span className="truncate text-emerald-800">Email Copied</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                  <span className="truncate">{SOCIAL_LINKS.email}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                spatialAudio.play("modal");
                synapticBridge.setCortexModalOpen(true);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-900/15 bg-white/45 px-3 font-mono text-[11px] font-medium whitespace-nowrap text-slate-900 shadow-xs backdrop-blur-[3px] transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
            >
              <Bot className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>Ask AI</span>
            </button>

            <button
              type="button"
              onClick={() => {
                spatialAudio.play("modal");
                synapticBridge.setCommandPaletteOpen(true);
              }}
              aria-label="Open quick command palette"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-900/15 bg-white/75 px-3 font-mono text-[11px] font-medium whitespace-nowrap text-slate-800 shadow-xs transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ctrl+K</span>
            </button>
          </div>
          </QuantumGlassContainer>
        </div>

        {/* Right Column: Candidate Hiring Dossier & Interactive CLI */}
        <div className="min-w-0 lg:col-span-6">
          <QuantumGlassContainer
            accent="cyan"
            padding="none"
            className="flex h-full flex-col justify-between"
          >
            {/* Header Tab Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/12 bg-white/30 px-3 py-2.5 sm:px-4 sm:py-3">
              <div
                role="tablist"
                aria-label="Hero inspection view"
                className="flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-slate-900/12 bg-white/45 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={rightTab === "brief"}
                  onClick={() => {
                    spatialAudio.play("click");
                    setRightTab("brief");
                  }}
                  className={`rounded-md px-2.5 sm:px-3 py-1 font-mono text-[10px] sm:text-[11px] font-medium whitespace-nowrap transition-colors ${
                    rightTab === "brief"
                      ? "bg-slate-950 text-white"
                      : "text-slate-800 hover:text-slate-950"
                  }`}
                >
                  Candidate Brief
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={rightTab === "cli"}
                  onClick={() => {
                    spatialAudio.play("click");
                    setRightTab("cli");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 sm:px-3 py-1 font-mono text-[10px] sm:text-[11px] font-medium whitespace-nowrap transition-colors ${
                    rightTab === "cli"
                      ? "bg-slate-950 text-white"
                      : "text-slate-800 hover:text-slate-950"
                  }`}
                >
                  <TerminalIcon className="h-3 w-3" aria-hidden="true" />
                  <span>Interactive CLI</span>
                </button>
              </div>

              <span className="font-mono text-[11px] font-medium text-slate-800">
                <MapPin className="mr-1 inline h-3 w-3 text-[#0F766E]" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            {rightTab === "brief" ? (
              <div className="flex flex-1 flex-col justify-between gap-4 sm:gap-5 p-4 sm:p-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-semibold text-[#0D9488]">
                        Recruiter Snapshot
                      </p>
                      <h2 className="mt-1 font-display text-lg font-bold text-slate-950">
                        Built for Production Impact
                      </h2>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      VisioNEX 2nd Runner Up
                    </span>
                  </div>

                  {/* Clean Structured Spec Grid */}
                  <dl className="grid gap-3 border-y border-slate-900/12 py-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[10px] font-semibold text-slate-700 uppercase">
                        Primary Disciplines
                      </dt>
                      <dd className="mt-1 font-semibold text-slate-950">
                        Flutter Mobile · Node.js APIs · Local AI
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-semibold text-slate-700 uppercase">
                        Academic &amp; Leadership
                      </dt>
                      <dd className="mt-1 font-semibold text-slate-950">
                        {PROFILE.school} · Prefect
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-semibold text-slate-700 uppercase">
                        Core Stack
                      </dt>
                      <dd className="mt-1 font-mono text-[11px] font-medium text-slate-900">
                        TypeScript · Python · Dart · MariaDB
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-semibold text-slate-700 uppercase">
                        Target Degree
                      </dt>
                      <dd className="mt-1 font-semibold text-slate-950">
                        {PROFILE.targetUniversity} (CSE / AI)
                      </dd>
                    </div>
                  </dl>

                  {/* Top 3 Quick Case-Study Launchers */}
                  <div>
                    <p className="mb-2.5 font-mono text-[11px] font-semibold text-slate-700">
                      Inspect Top Shipped Systems:
                    </p>
                    <div className="space-y-2">
                      {PROJECTS.slice(0, 3).map((proj, i) => (
                        <button
                          key={proj.slug}
                          type="button"
                          onClick={() => {
                            spatialAudio.play("modal");
                            synapticBridge.inspectProject(proj.slug);
                          }}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left backdrop-blur-[3px] transition-colors ${
                            i % 2 === 0
                              ? "border-emerald-500/40 bg-emerald-100/40 hover:border-emerald-500/80 hover:bg-emerald-100/65"
                              : "border-sky-500/40 bg-sky-100/40 hover:border-sky-500/80 hover:bg-sky-100/65"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="truncate text-xs font-bold text-slate-950">
                              {proj.title}
                            </div>
                            <div className="truncate font-mono text-[11px] font-medium text-slate-800">
                              {proj.subtitle}
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] font-bold text-teal-800">
                            Case Study →
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Direct Contact Action Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-4 font-mono text-xs">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-w-0 max-w-full items-center gap-1.5 text-slate-700 transition-colors hover:text-[#0D9488]"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    )}
                    <span className="truncate">{copiedEmail ? "Copied Email!" : SOCIAL_LINKS.email}</span>
                  </button>

                  <a
                    href="#contact"
                    onClick={() => spatialAudio.play("click")}
                    className="shrink-0 font-semibold text-[#0D9488] hover:underline"
                  >
                    Schedule / Contact →
                  </a>
                </div>
              </div>
            ) : (
              /* Tab 2: High-Contrast Dark Obsidian Interactive CLI */
              <div className="flex flex-1 flex-col justify-between bg-[#0B1120] text-slate-100">
                <div
                  ref={scrollRef}
                  role="log"
                  aria-live="polite"
                  aria-label="Portfolio interactive shell"
                  className="h-64 space-y-2.5 overflow-y-auto p-3.5 sm:p-5 font-mono text-xs leading-relaxed sm:h-72"
                >
                  {logs.map((entry) => (
                    <div key={entry.id} className="space-y-1">
                      {entry.command && (
                        <div className="flex items-center gap-2 text-slate-100">
                          <span className="text-[#2DD4BF]">❯</span>
                          <span>{entry.command}</span>
                        </div>
                      )}
                      {entry.lines.map((line, i) => (
                        <div
                          key={i}
                          className={
                            entry.tone === "error"
                              ? "text-rose-400"
                              : entry.tone === "emerald"
                                ? "text-emerald-300"
                                : entry.tone === "teal"
                                  ? "text-[#2DD4BF]"
                                  : "text-slate-400"
                          }
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div>
                  <form
                    onSubmit={handleSubmit}
                    className="flex items-center gap-2 border-t border-white/10 bg-[#070B12]/90 px-4 py-2.5 font-mono text-xs"
                  >
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                    <label htmlFor="portfolio-cli-input" className="sr-only">
                      Run portfolio command
                    </label>
                    <input
                      id="portfolio-cli-input"
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Type 'help', 'projects', 'resume'..."
                      autoComplete="off"
                      spellCheck={false}
                      className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none"
                    />
                  </form>

                  <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-white/[0.03] px-4 py-2.5">
                    {QUICK_COMMANDS.map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => executeDirective(cmd)}
                        className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#2DD4BF]/50 hover:text-[#2DD4BF]"
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </QuantumGlassContainer>
        </div>
      </motion.div>

      {/* Full-Width 4-Column Key Metrics Strip Below Hero Split */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HERO_BENCHMARKS.map((item, idx) => {
          const accents = ["emerald", "cobalt", "cyan", "cobalt"] as const;
          const accent = accents[idx % accents.length];
          const labelColor =
            accent === "emerald"
              ? "text-emerald-800"
              : accent === "cobalt"
                ? "text-sky-800"
                : "text-teal-800";
          return (
            <ScrollReveal
              key={item.index}
              delay={idx * 0.05}
              yOffset={16}
              scaleFrom={0.98}
              hoverScale
              className="min-w-0"
            >
              <QuantumGlassContainer accent={accent} padding="sm" className="h-full">
                <p className={`font-mono text-[11px] font-bold ${labelColor}`}>
                  {item.index}
                </p>
                <p className="mt-1.5 font-display text-base font-bold text-slate-950 tabular-nums">
                  {item.metric}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-900">
                  {item.detail}
                </p>
              </QuantumGlassContainer>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
