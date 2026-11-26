import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  ExternalLink,
  FileCode,
  Layers,
  X,
} from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import { synapticBridge, useSynapticState } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";

export function ProjectDrawerModal() {
  const synaptic = useSynapticState();
  const projectIndex = PROJECTS.findIndex(
    (p) => p.slug === synaptic.selectedProjectSlug
  );
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;
  const prevProject =
    projectIndex >= 0
      ? PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    projectIndex >= 0 ? PROJECTS[(projectIndex + 1) % PROJECTS.length] : null;

  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setSelectedFileIndex(0);
    setCopiedCode(false);
  }, [synaptic.selectedProjectSlug]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") synapticBridge.inspectProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project]);

  const handleCopyCode = () => {
    if (!project?.files[selectedFileIndex]) return;
    try {
      void navigator.clipboard?.writeText(project.files[selectedFileIndex].code)?.catch?.(() => {});
    } catch {
      // Clipboard blocked in restricted context
    }
    spatialAudio.play("click");
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => synapticBridge.inspectProject(null)}
          className="no-print fixed inset-0 z-50 flex items-center justify-end bg-slate-950/40 p-2 sm:p-6 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: "100%", opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
            className="relative flex h-full w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-teal-500/45 bg-gradient-to-br from-white/96 via-emerald-50/88 to-sky-50/92 shadow-[0_24px_80px_rgba(15,23,42,0.22)] backdrop-blur-xl"
          >
            <span
              aria-hidden="true"
              className="h-[2px] w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500"
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-900/10 px-4 py-4 sm:px-6 sm:py-5">
              <div>
                <p className="font-mono text-xs font-semibold text-[#0D9488]">
                  {project.indexCode} · {project.category} · {project.status}
                </p>
                <h2
                  id="drawer-project-title"
                  className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-950"
                >
                  {project.title}
                </h2>
                <p className="mt-0.5 font-mono text-xs font-medium text-emerald-700">
                  {project.repoHandle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => synapticBridge.inspectProject(null)}
                aria-label="Close case study"
                className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/12 bg-slate-50 text-slate-600 transition-colors hover:border-[#0D9488] hover:text-slate-950"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-5 sm:space-y-6 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6">
              <div className="grid grid-cols-1 xs:grid-cols-3 gap-2.5 sm:gap-3">
                {project.metrics.map((m, idx) => (
                  <div
                    key={m.label}
                    className={`rounded-xl border p-3 sm:p-3.5 ${
                      idx % 2 === 0
                        ? "border-emerald-500/35 bg-emerald-50/75"
                        : "border-sky-500/35 bg-sky-50/75"
                    }`}
                  >
                    <div className="font-mono text-[10px] font-semibold text-slate-600 uppercase">
                      {m.label}
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-950">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-teal-500/30 bg-white/75 p-5">
                <h3 className="flex items-center gap-2 font-mono text-xs font-semibold text-[#0F766E]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  Architecture Breakdown
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-800">
                  {project.architectureBreakdown}
                </p>
              </div>

              {/* Interactive Live Code File Inspector (Dark Obsidian Contrast Frame) */}
              {project.files.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-slate-900/15 bg-[#0B1120]">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                    <div className="flex items-center gap-1.5 overflow-x-auto">
                      {project.files.map((file, idx) => (
                        <button
                          key={file.name}
                          type="button"
                          onClick={() => {
                            spatialAudio.play("click");
                            setSelectedFileIndex(idx);
                          }}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                            selectedFileIndex === idx
                              ? "border border-[#2DD4BF]/45 bg-[#2DD4BF]/15 text-[#2DD4BF]"
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          <FileCode className="h-3 w-3" aria-hidden="true" />
                          <span>{file.name}</span>
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-slate-300 hover:text-[#2DD4BF]"
                    >
                      {copiedCode ? (
                        <Check
                          className="h-3.5 w-3.5 text-emerald-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedCode ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-[#5EEAD4]">
                    <code>{project.files[selectedFileIndex]?.code}</code>
                  </pre>
                </div>
              )}

              <div className="rounded-xl border border-slate-900/10 bg-slate-50 p-5">
                <h3 className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  System Design Pipeline
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {project.diagramFlow.map((step) => (
                    <div
                      key={step.layer}
                      className="rounded-xl border border-slate-900/10 bg-white p-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold text-[#0D9488]">
                          {step.layer}
                        </span>
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-emerald-600"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-1.5 text-sm font-semibold text-slate-950">
                        {step.name}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-slate-600">
                        {step.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-900/10 bg-slate-50 p-4">
                <p className="font-mono text-[11px] text-slate-500">
                  Verified Stack Modules
                </p>
                <p className="mt-1.5 font-mono text-xs text-slate-800">
                  {project.techStack.join(" · ")}
                </p>
              </div>
            </div>

            {/* Footer with Prev / Next Project Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-t border-teal-500/25 bg-white/70 px-4 py-3 sm:px-6 sm:py-4 backdrop-blur-md">
              <div className="flex items-center gap-1.5 sm:gap-2">
                {prevProject && (
                  <button
                    type="button"
                    onClick={() => {
                      spatialAudio.play("click");
                      synapticBridge.inspectProject(prevProject.slug);
                    }}
                    aria-label={`Previous project: ${prevProject.title}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-teal-500/35 bg-white/80 px-2.5 sm:px-3 py-1.5 sm:py-2 font-mono text-xs font-semibold text-slate-800 transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                )}
                {nextProject && (
                  <button
                    type="button"
                    onClick={() => {
                      spatialAudio.play("click");
                      synapticBridge.inspectProject(nextProject.slug);
                    }}
                    aria-label={`Next project: ${nextProject.title}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-teal-500/35 bg-white/80 px-2.5 sm:px-3 py-1.5 sm:py-2 font-mono text-xs font-semibold text-slate-800 transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => synapticBridge.inspectProject(null)}
                  className="rounded-xl border border-slate-900/15 bg-white/80 px-3 py-1.5 sm:py-2 font-mono text-xs font-medium text-slate-700 hover:text-slate-950"
                >
                  Close
                </button>
              </div>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => spatialAudio.play("click")}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-slate-950 px-3.5 sm:px-5 py-2 sm:py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#0D9488]"
              >
                <span>GitHub Repo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
