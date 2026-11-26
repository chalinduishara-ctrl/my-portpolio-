import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  Bot,
  RotateCcw,
  Send,
  Sliders,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import {
  quantumKernel,
  type QuantumTelemetry,
  type QuantumUniforms,
} from "../core/quantumKernel";
import { synapticBridge, useSynapticState } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";
import { SOCIAL_LINKS } from "../data/portfolioData";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  code?: string;
}

const QUICK_AI_PROMPTS = [
  "Why hire Ishara?",
  "Nature Travels (1st Place)",
  "Backend & AI Stack",
  "How to contact / CV?",
];

function generateCortexReply(query: string): { text: string; code: string } {
  const q = query.toLowerCase();

  if (
    q.includes("why hire") ||
    q.includes("summary") ||
    q.includes("strength") ||
    q.includes("candidate")
  ) {
    return {
      text: `Why hire M.L.C. Ishara Kalahansa Hathurusinghe?\n\n• Proven Hackathon Winner: 1st Place at VisioNEX 2026 (IIT) leading full-stack Flutter + geospatial backend delivery.\n• Full-Stack Ownership: Ships mobile apps (Dart/Flutter), real-time Node/Express + Socket.io APIs, local AI pipelines (Ollama Qwen 32B QLoRA), and OS utilities.\n• Leadership & Academic Rigor: President of Maths Club & School Prefect at Saranath National College (Combined Maths, Physics, ICT).`,
      code: `Candidate: M.L.C. Ishara Kalahansa Hathurusinghe\nAvailability: Internships · Junior Full-Stack / Mobile / AI Roles\nLocation: Kuliyapitiya, Sri Lanka (Remote & On-site)`,
    };
  }

  if (
    q.includes("nature") ||
    q.includes("flutter") ||
    q.includes("mobile") ||
    q.includes("heritage")
  ) {
    return {
      text: `Nature Travels (Heritage Guard) is Ishara's VisioNEX 2026 1st Place Flutter & Dart mobile ecosystem.\n\n• Repository: chalinduishara-ctrl/nature-travels\n• Key Modules: sri_lanka_100_hubs.dart, map_spots_page.dart, community_echo_page.dart, live_profile_page.dart\n• Backend: nature-travels-backend REST API + Firebase Auth + Cloudflare R2 + MariaDB`,
      code: `// lib/sri_lanka_100_hubs.dart\nfinal hubs = await SriLankaHubsRepository.loadAll(count: 100);\nNavigator.push(context, MaterialPageRoute(builder: (_) => NatureHubPage(hubs)));`,
    };
  }

  if (
    q.includes("backend") ||
    q.includes("api") ||
    q.includes("socket") ||
    q.includes("database") ||
    q.includes("mariadb")
  ) {
    return {
      text: `Backend & Real-Time APIs built by Ishara:\n\n• Nature Travels API: Express REST gateway integrating MariaDB, Firebase token verification, and Cloudflare R2 media uploads.\n• Core Backend & DashBurd: JWT-authenticated API paired with live Socket.io telemetry channels.\n• AI Backend Engine: High-concurrency FastAPI/Express SSE token-streaming router with sub-40ms queue dispatch.`,
      code: `app.use("/api/v1/spots", verifyFirebaseToken, spotsRouter);\nio.on("connection", (socket) => socket.join("telemetry-live"));`,
    };
  }

  if (
    q.includes("cortex") ||
    q.includes("shadow") ||
    q.includes("ai") ||
    q.includes("qlora") ||
    q.includes("llm") ||
    q.includes("stack")
  ) {
    return {
      text: `Ishara engineered Cortex AI (NetroCortex), Shadow AI, and the AI Backend Engine.\n\n• Cortex AI: 100% offline local Qwen 32B/14B studio via Ollama & 4-bit NF4 QLoRA quantization with PySide6 / Flet desktop UI.\n• Shadow AI: Autonomous multi-step reasoning assistant for developer workflows.\n• AI Backend: Production SSE & WebSocket token streaming server.`,
      code: `const stream = await shadow.agent.execute({\n  model: "qwen-32b-q4",\n  mode: "local-autonomous"\n});`,
    };
  }

  if (
    q.includes("education") ||
    q.includes("school") ||
    q.includes("moratuwa") ||
    q.includes("saranath") ||
    q.includes("skills")
  ) {
    return {
      text: `Academic & Technical Background:\n\n• School: Saranath National College — Grade 12 (Combined Maths, Physics, ICT)\n• Leadership: President of the Maths Club & School Prefect\n• University Goal: University of Moratuwa (B.Sc. Computer Science / AI)\n• Stack: Flutter/Dart, TypeScript/React, Node.js/Express, Python, MariaDB, Three.js, Linux`,
      code: `Core Domains:\n1. Mobile & Spatial UI (Flutter, React 19, Three.js)\n2. Backend & Real-Time APIs (Node, Socket.io, MariaDB)\n3. Applied Local AI (Python, Ollama, QLoRA)\n4. Systems & OS Tooling (Linux, DPC/Registry Tuning)`,
    };
  }

  if (
    q.includes("system") ||
    q.includes("monitor") ||
    q.includes("cleaner") ||
    q.includes("isha")
  ) {
    return {
      text: `Ishara built two dedicated OS & telemetry utilities:\n\n1. System Resource Monitor: Real-time CPU core load, RAM allocation & 60 FPS hardware telemetry.\n2. Isha Cleaner & God-Mode v4.0: Automated temp cache purging, DPC latency trimming & Registry restore snapshots.`,
      code: `monitor.watch({ cpu: true, memory: true, fps: 60 });\ncleaner.purgeCache({ deepScan: true, registryBackup: true });`,
    };
  }

  if (
    q.includes("contact") ||
    q.includes("hire") ||
    q.includes("whatsapp") ||
    q.includes("email") ||
    q.includes("cv") ||
    q.includes("resume")
  ) {
    return {
      text: `Direct channels for M.L.C. Ishara Kalahansa Hathurusinghe:\n\n• Email: ${SOCIAL_LINKS.email}\n• WhatsApp: ${SOCIAL_LINKS.whatsappDisplay}\n• GitHub: github.com/chalinduishara-ctrl\n• Printable ATS CV: Click "Resume / CV" in the top bar (or press Ctrl+K → Open Resume / CV).`,
      code: `{\n  "developer": "M.L.C.I.K. Hathurusinghe",\n  "email": "${SOCIAL_LINKS.email}",\n  "whatsapp": "${SOCIAL_LINKS.whatsappDisplay}"\n}`,
    };
  }

  return {
    text: `Overview of M.L.C.I.K. Hathurusinghe's 8 Production Systems:\n\n1. Nature Travels (Heritage Guard) — VisioNEX 1st Place Flutter\n2. Cortex AI (NetroCortex) — Local Qwen 32B QLoRA\n3. Shadow AI — Autonomous Neural Agent\n4. AI Backend Engine — SSE Streaming Gateway\n5. Nature Travels API — Geospatial REST Backend\n6. Core Backend & DashBurd — JWT + Socket.io\n7. System Resource Monitor — 60 FPS Hardware Telemetry\n8. Isha Cleaner & God-Mode — OS & Registry Optimizer`,
    code: `git clone https://github.com/chalinduishara-ctrl/nature-travels.git`,
  };
}

export function CortexConsoleModal() {
  const synaptic = useSynapticState();
  const [activeTab, setActiveTab] = useState<"assistant" | "kernel">(
    "assistant"
  );
  const [telemetry, setTelemetry] = useState<QuantumTelemetry>(() =>
    quantumKernel.getTelemetry()
  );
  const [soundOn, setSoundOn] = useState(() => spatialAudio.isEnabled());

  // Streaming chat state
  const [aiInput, setAiInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Portfolio AI Assistant ready. Ask about Ishara's availability, VisioNEX 1st-place Nature Travels app, backend APIs, local AI systems, or direct contact channels.",
      code: "// Select a quick prompt below or type any recruiter / technical question",
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const streamTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const unsubSound = spatialAudio.subscribe(setSoundOn);
    return unsubSound;
  }, []);

  useEffect(() => {
    if (!synaptic.cortexModalOpen) return;
    const unsub = quantumKernel.subscribeTelemetry(setTelemetry);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") synapticBridge.setCortexModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unsub();
      window.removeEventListener("keydown", onKey);
    };
  }, [synaptic.cortexModalOpen]);

  useEffect(() => {
    if (synaptic.cortexModalOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, synaptic.cortexModalOpen, activeTab]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) window.clearInterval(streamTimerRef.current);
    };
  }, []);

  const handleSendQuery = useCallback(
    (customPrompt?: string) => {
      const promptText = (customPrompt ?? aiInput).trim();
      if (!promptText || isStreaming) return;

      spatialAudio.play("click");
      quantumKernel.triggerPulse(0.85, 0.5, 0.5);
      setAiInput("");
      setIsStreaming(true);

      const full = generateCortexReply(promptText);
      setMessages((prev) => [
        ...prev,
        { role: "user", text: promptText },
        { role: "assistant", text: "", code: "" },
      ]);

      let idx = 0;
      streamTimerRef.current = window.setInterval(() => {
        idx += 6;
        if (idx % 24 === 0) spatialAudio.play("token");

        if (idx >= full.text.length) {
          if (streamTimerRef.current) {
            window.clearInterval(streamTimerRef.current);
            streamTimerRef.current = null;
          }
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = {
              role: "assistant",
              text: full.text,
              code: full.code,
            };
            return next;
          });
          setIsStreaming(false);
        } else {
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = {
              role: "assistant",
              text: full.text.slice(0, idx),
            };
            return next;
          });
        }
      }, 16);
    },
    [aiInput, isStreaming]
  );

  const updateUniform = (key: keyof QuantumUniforms, value: number) => {
    quantumKernel.setUniforms({ [key]: value });
  };

  const applyPreset = (preset: "nominal" | "overdrive" | "calm") => {
    spatialAudio.play("click");
    if (preset === "overdrive") {
      synapticBridge.modulateKernel({
        tensorFrequency: 4.1,
        turbulence: 1.45,
        photonDensity: 1.65,
        energyBoost: 2.1,
      });
    } else if (preset === "calm") {
      synapticBridge.modulateKernel({
        tensorFrequency: 1.5,
        turbulence: 0.35,
        photonDensity: 0.75,
        energyBoost: 0.65,
      });
    } else {
      synapticBridge.modulateKernel({
        tensorFrequency: 2.35,
        turbulence: 0.68,
        photonDensity: 1.05,
        energyBoost: 1.0,
      });
    }
  };

  return (
    <AnimatePresence>
      {synaptic.cortexModalOpen && (
        <motion.div
          key="cortex-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => synapticBridge.setCortexModalOpen(false)}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-2 sm:p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cortex-modal-title"
            className="relative flex max-h-[92vh] sm:max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-teal-500/45 bg-gradient-to-br from-white/96 via-emerald-50/88 to-sky-50/92 shadow-[0_32px_90px_rgba(15,23,42,0.22)] backdrop-blur-xl"
          >
            <span
              aria-hidden="true"
              className="h-[2px] w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500"
            />

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-slate-900/10 px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-[#0D9488]/25 bg-teal-50 text-[#0D9488]">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="cortex-modal-title"
                    className="font-display text-sm sm:text-base font-bold text-slate-950"
                  >
                    Portfolio AI Assistant
                  </h2>
                  <p className="font-mono text-[10px] sm:text-[11px] text-slate-500">
                    {telemetry.backend} · {telemetry.fps} FPS ·{" "}
                    {synaptic.transportMode}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => spatialAudio.toggle()}
                  aria-label="Toggle spatial sound"
                  className={`inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-xl border px-2.5 sm:px-3 font-mono text-[10px] sm:text-[11px] transition-colors ${
                    soundOn
                      ? "border-[#0D9488]/40 bg-teal-50 text-[#0D9488]"
                      : "border-slate-900/12 bg-slate-50 text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {soundOn ? (
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {soundOn ? "Sound On" : "Sound"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => synapticBridge.setCortexModalOpen(false)}
                  aria-label="Close Portfolio AI Assistant"
                  className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-slate-900/12 bg-slate-50 text-slate-600 transition-colors hover:border-[#0D9488] hover:text-slate-950"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-900/10 bg-slate-50 px-4 py-2 sm:px-6">
              <button
                type="button"
                onClick={() => setActiveTab("assistant")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  activeTab === "assistant"
                    ? "bg-slate-950 text-white"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                <Bot className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Recruiter &amp; Technical Q&amp;A</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("kernel")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  activeTab === "kernel"
                    ? "bg-slate-950 text-white"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                <Sliders className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Ambient Controls</span>
              </button>
            </div>

            {/* Tab 1: Portfolio AI Assistant */}
            {activeTab === "assistant" ? (
              <div className="flex h-[380px] sm:h-[440px] flex-col">
                <div className="flex-1 space-y-3 overflow-y-auto bg-white p-5 text-xs sm:px-6">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex flex-col ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed whitespace-pre-line ${
                          msg.role === "user"
                            ? "bg-slate-950 font-medium text-white"
                            : "border border-slate-900/10 bg-slate-50 text-slate-800"
                        }`}
                      >
                        {msg.text}
                      </div>
                      {msg.code && (
                        <pre className="mt-1.5 w-full max-w-[90%] overflow-x-auto rounded-xl border border-slate-900/15 bg-[#0B1120] p-3 font-mono text-[11px] text-[#5EEAD4]">
                          <code>{msg.code}</code>
                        </pre>
                      )}
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 bg-slate-50 px-5 py-2.5 sm:px-6">
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_AI_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleSendQuery(prompt)}
                        className="rounded-lg border border-slate-900/12 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700 transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    title="Reset chat"
                    onClick={() =>
                      setMessages([
                        {
                          role: "assistant",
                          text: "Conversation reset. Ask about Ishara's 8 production systems, Flutter apps, backend architecture, or hiring availability.",
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 hover:text-slate-950"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset
                  </button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendQuery();
                  }}
                  className="flex items-center gap-2 border-t border-slate-900/10 bg-white px-5 py-3 sm:px-6"
                >
                  <label htmlFor="cortex-chat-input" className="sr-only">
                    Ask Portfolio AI Assistant
                  </label>
                  <input
                    id="cortex-chat-input"
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="Ask about Nature Travels, backend APIs, skills, education, or hiring..."
                    className="flex-1 rounded-xl border border-slate-900/15 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-950 placeholder-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isStreaming}
                    aria-label="Send query"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white transition-colors hover:bg-[#0D9488] disabled:opacity-45"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            ) : (
              /* Tab 2: Ambient Shader Controls */
              <div className="space-y-5 overflow-y-auto bg-white p-6">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-mono text-xs font-semibold text-[#0D9488]">
                    <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
                    Live Architectural Background Uniforms
                  </h3>
                  <button
                    type="button"
                    onClick={() => applyPreset("nominal")}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 hover:text-slate-950"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset
                  </button>
                </div>

                <div className="grid gap-4 rounded-xl border border-slate-900/10 bg-slate-50 p-4 font-mono text-xs sm:grid-cols-2">
                  <label className="block">
                    <div className="mb-1 flex justify-between text-slate-700 tabular-nums">
                      <span>Tensor Frequency</span>
                      <span className="font-semibold text-[#0D9488]">
                        {telemetry.uniforms.tensorFrequency.toFixed(2)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.8}
                      max={5.5}
                      step={0.05}
                      value={telemetry.uniforms.tensorFrequency}
                      onChange={(e) =>
                        updateUniform(
                          "tensorFrequency",
                          Number.parseFloat(e.target.value)
                        )
                      }
                      className="h-1.5 w-full accent-[#0D9488]"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-1 flex justify-between text-slate-700 tabular-nums">
                      <span>Field Turbulence</span>
                      <span className="font-semibold text-[#0D9488]">
                        {telemetry.uniforms.turbulence.toFixed(2)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.1}
                      max={2.0}
                      step={0.05}
                      value={telemetry.uniforms.turbulence}
                      onChange={(e) =>
                        updateUniform(
                          "turbulence",
                          Number.parseFloat(e.target.value)
                        )
                      }
                      className="h-1.5 w-full accent-[#0D9488]"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-1 flex justify-between text-slate-700 tabular-nums">
                      <span>Photon Density</span>
                      <span className="font-semibold text-[#0D9488]">
                        {telemetry.uniforms.photonDensity.toFixed(2)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.3}
                      max={2.0}
                      step={0.05}
                      value={telemetry.uniforms.photonDensity}
                      onChange={(e) =>
                        updateUniform(
                          "photonDensity",
                          Number.parseFloat(e.target.value)
                        )
                      }
                      className="h-1.5 w-full accent-[#0D9488]"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-1 flex justify-between text-slate-700 tabular-nums">
                      <span>Temporal Velocity</span>
                      <span className="font-semibold text-emerald-700">
                        {telemetry.uniforms.energyBoost.toFixed(2)}x
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.4}
                      max={2.6}
                      step={0.05}
                      value={telemetry.uniforms.energyBoost}
                      onChange={(e) =>
                        updateUniform(
                          "energyBoost",
                          Number.parseFloat(e.target.value)
                        )
                      }
                      className="h-1.5 w-full accent-emerald-600"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => applyPreset("calm")}
                      className="rounded-lg border border-slate-900/12 bg-slate-50 px-3 py-1.5 font-mono text-[11px] text-slate-700 hover:border-slate-900/30 hover:text-slate-950"
                    >
                      Calm Lattice
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset("overdrive")}
                      className="rounded-lg border border-[#0D9488]/30 bg-teal-50 px-3 py-1.5 font-mono text-[11px] font-medium text-[#0D9488] hover:bg-teal-100"
                    >
                      High-Energy Field
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        spatialAudio.play("click");
                        quantumKernel.triggerPulse(1.4, 0.5, 0.5);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-600/30 bg-emerald-50 px-3 py-1.5 font-mono text-[11px] font-medium text-emerald-700 hover:bg-emerald-100"
                    >
                      <Zap className="h-3 w-3" aria-hidden="true" />
                      Emit Pulse
                    </button>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-[11px] text-slate-600 tabular-nums">
                    <span>{telemetry.frameTimeMs} ms</span>
                    <span>{telemetry.resolution}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                      <Activity className="h-3 w-3" aria-hidden="true" />
                      {synaptic.workerTicks} ticks
                    </span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
