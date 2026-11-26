import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  Printer,
  X,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  SOCIAL_LINKS,
  TIMELINE,
} from "../data/portfolioData";
import { synapticBridge, useSynapticState } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";

const PLAIN_TEXT_RESUME = `${PROFILE.fullName}
${PROFILE.role}
Location: ${PROFILE.location} | Email: ${SOCIAL_LINKS.email} | WhatsApp: ${SOCIAL_LINKS.whatsappDisplay}
GitHub: ${SOCIAL_LINKS.github}

SUMMARY
${PROFILE.bio}

RECOGNITION & LEADERSHIP
- 2nd Runner Up — VisioNEX Hackathon 2026 (Informatics Institute of Technology)
- President of Maths Club & School Prefect — Saranath National College
- GCE A/L Scholar: Combined Maths, Physics, ICT | Target: University of Moratuwa (CSE / AI)

SELECTED SYSTEMS
${PROJECTS.slice(0, 6)
  .map(
    (p) => `- ${p.title} (${p.techStack.join(", ")}): ${p.summary}`
  )
  .join("\n")}

CORE TECHNICAL STACK
- Mobile & Frontend: Flutter, Dart, React 19, TypeScript, Tailwind CSS, Three.js, WebGL2
- Backend & Data: Node.js, Express, Socket.io, REST APIs, MariaDB, Firebase Auth, Cloudflare R2
- AI & Local LLMs: Python, Ollama, QLoRA 4-bit (Qwen 32B/14B), PySide6, Flet, SSE Streaming
- Systems & Linux: Kali Linux, Zorin OS, Docker, Git, Windows Registry & DPC Calibration`;

export function ResumeModal() {
  const { resumeModalOpen } = useSynapticState();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!resumeModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") synapticBridge.setResumeModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resumeModalOpen]);

  const handleCopyPlainText = () => {
    try {
      void navigator.clipboard?.writeText(PLAIN_TEXT_RESUME)?.catch?.(() => {});
    } catch {
      // Clipboard blocked in restricted context
    }
    spatialAudio.play("click");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handlePrintPdf = () => {
    spatialAudio.play("click");
    window.print();
  };

  return (
    <AnimatePresence>
      {resumeModalOpen && (
        <motion.div
          key="resume-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => synapticBridge.setResumeModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-2 sm:p-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="print-resume-sheet relative flex max-h-[92vh] sm:max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-900/12 bg-white shadow-[0_32px_90px_rgba(15,23,42,0.22)]"
          >
            {/* Modal Toolbar (hidden when printing PDF) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-slate-900/10 bg-slate-50 px-4 py-3 sm:px-6 sm:py-3.5">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-sm font-bold text-slate-950 sm:text-base"
                >
                  Curriculum Vitae — {PROFILE.shortName}
                </h2>
                <p className="font-mono text-[10px] sm:text-[11px] text-slate-500">
                  Print-ready ATS layout · Save cleanly as PDF
                </p>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={handleCopyPlainText}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-900/12 bg-white px-2.5 sm:px-3 font-mono text-xs text-slate-700 transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden xs:inline">Copy Text</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-slate-950 px-3 sm:px-3.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#0D9488]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span><span className="hidden xs:inline">Print / Save </span>PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => synapticBridge.setResumeModalOpen(false)}
                  aria-label="Close resume viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/12 bg-white text-slate-600 hover:border-[#0D9488] hover:text-slate-950"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Paper Resume Sheet */}
            <div className="overflow-y-auto bg-white p-4 text-slate-900 sm:p-10">
              <div className="mx-auto max-w-3xl space-y-6">
                {/* Header */}
                <header className="border-b border-slate-200 pb-4">
                  <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    {PROFILE.fullName}
                  </h1>
                  <p className="mt-1 text-sm font-semibold text-teal-700">
                    {PROFILE.role}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-600">
                    <span>{PROFILE.location}</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      className="underline decoration-slate-300 hover:text-teal-700"
                    >
                      {SOCIAL_LINKS.email}
                    </a>
                    <span aria-hidden="true">·</span>
                    <span>{SOCIAL_LINKS.whatsappDisplay}</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={SOCIAL_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline decoration-slate-300 hover:text-teal-700"
                    >
                      <span>github.com/chalinduishara-ctrl</span>
                      <ExternalLink className="no-print h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </header>

                {/* Summary */}
                <section>
                  <h3 className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Engineering Summary
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {PROFILE.bio}
                  </p>
                </section>

                {/* Recognition & Education */}
                <section className="grid gap-4 border-y border-slate-200 py-4 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase">
                      Education &amp; Leadership
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-slate-900">
                      {PROFILE.school}
                    </p>
                    <p className="text-xs text-slate-600">
                      {PROFILE.grade} ({PROFILE.subjects.join(", ")})
                    </p>
                    <p className="mt-1 text-xs text-slate-700">
                      {PROFILE.leadership.join(" · ")}
                    </p>
                    <p className="mt-1 text-xs font-medium text-teal-700">
                      Target: {PROFILE.targetUniversity} — {PROFILE.targetDegree}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase">
                      Honors &amp; Core Focus
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-slate-900">
                      {PROFILE.award}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {TIMELINE[0].description}
                    </p>
                  </div>
                </section>

                {/* Technical Skills */}
                <section>
                  <h3 className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Technical Stack
                  </h3>
                  <div className="mt-2 grid gap-2 text-xs text-slate-700 sm:grid-cols-2">
                    <p>
                      <strong className="text-slate-950">Mobile &amp; UI:</strong>{" "}
                      Flutter, Dart, React 19, TypeScript, Tailwind CSS, Three.js, WebGL2
                    </p>
                    <p>
                      <strong className="text-slate-950">Backend &amp; Data:</strong>{" "}
                      Node.js, Express, Socket.io, REST APIs, MariaDB, Firebase Auth, Cloudflare R2
                    </p>
                    <p>
                      <strong className="text-slate-950">AI &amp; ML Tooling:</strong>{" "}
                      Python, Ollama, QLoRA 4-Bit (Qwen 32B/14B), PySide6, Flet, SSE Streaming
                    </p>
                    <p>
                      <strong className="text-slate-950">Systems &amp; DevOps:</strong>{" "}
                      Kali Linux, Zorin OS, Docker, Git, Windows Registry &amp; DPC Calibration
                    </p>
                  </div>
                </section>

                {/* Key Projects */}
                <section>
                  <h3 className="font-mono text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Selected Production Systems
                  </h3>
                  <div className="mt-2.5 space-y-3">
                    {PROJECTS.slice(0, 6).map((proj) => (
                      <div key={proj.slug} className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-sm font-bold text-slate-950">
                            {proj.title}{" "}
                            <span className="font-normal text-slate-500">
                              — {proj.subtitle}
                            </span>
                          </h4>
                          <span className="font-mono text-[11px] text-teal-700">
                            {proj.status} · {proj.year}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700">
                          {proj.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
