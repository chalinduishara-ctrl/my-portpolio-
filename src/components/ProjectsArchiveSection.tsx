import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  Eye,
  Search,
  Terminal,
} from "lucide-react";
import { PROJECTS, type ProjectCategory } from "../data/portfolioData";
import { synapticBridge } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";
import { QuantumGlassContainer } from "./QuantumGlassContainer";
import { ScrollSectionHeader } from "./ScrollReveal";

type FilterOption = "All" | ProjectCategory;

const FILTER_TABS: FilterOption[] = [
  "All",
  "Mobile / Flutter",
  "AI & ML",
  "Backend & API",
  "Cybersecurity & Systems",
];

const CATEGORY_ACCENT: Record<
  ProjectCategory,
  "emerald" | "cyan" | "cobalt"
> = {
  "Mobile / Flutter": "emerald",
  "AI & ML": "cyan",
  "Backend & API": "cobalt",
  "Cybersecurity & Systems": "emerald",
};

const CATEGORY_TEXT_COLOR: Record<ProjectCategory, string> = {
  "Mobile / Flutter": "text-emerald-800",
  "AI & ML": "text-teal-800",
  "Backend & API": "text-sky-800",
  "Cybersecurity & Systems": "text-emerald-800",
};

export function ProjectsArchiveSection() {
  const [activeTab, setActiveTab] = useState<FilterOption>("All");
  const [query, setQuery] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      All: PROJECTS.length,
      "Mobile / Flutter": 0,
      "AI & ML": 0,
      "Backend & API": 0,
      "Cybersecurity & Systems": 0,
    };
    for (const p of PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const catMatch = activeTab === "All" || project.category === activeTab;
      const queryMatch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.repoHandle.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [activeTab, query]);

  const handleCopyCommand = (slug: string, command: string) => {
    try {
      void navigator.clipboard?.writeText(command)?.catch?.(() => {});
    } catch {
      // Clipboard blocked in restricted context
    }
    spatialAudio.play("click");
    setCopiedSlug(slug);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === slug ? null : prev));
    }, 1800);
  };

  return (
    <section id="projects" className="no-print mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <ScrollSectionHeader
        kicker="01. Selected Engineering Work"
        title={`Shipped Systems & Repositories (${PROJECTS.length})`}
        rightSlot={
          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="project-filter-search" className="sr-only">
              Filter systems by technology or keyword
            </label>
            <input
              id="project-filter-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by tech (Flutter, Node.js, QLoRA)..."
              className="w-full rounded-xl border border-sky-500/45 bg-white/55 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-950 placeholder-slate-600 shadow-xs backdrop-blur-[4px] transition-colors focus:border-[#0D9488] focus:bg-white/80 focus:outline-none"
            />
          </div>
        }
      />

      {/* Interactive Filter Segmented Tabs with Live Counts */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-1.5 sm:gap-2"
      >
        {FILTER_TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                spatialAudio.play("click");
                setActiveTab(tab);
              }}
              className={`relative max-w-full rounded-xl border px-3 sm:px-4 py-1.5 sm:py-2 font-mono text-[11px] sm:text-xs font-semibold whitespace-nowrap tabular-nums transition-colors ${
                active
                  ? "border-slate-950 text-white"
                  : "border-emerald-500/45 bg-emerald-100/50 text-slate-950 backdrop-blur-[4px] hover:border-sky-500/70 hover:bg-sky-100/60 hover:text-sky-900"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="activeProjectFilter"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-slate-950"
                />
              )}
              {tab} ({categoryCounts[tab]})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <QuantumGlassContainer padding="lg" className="text-center">
          <p className="font-mono text-sm text-slate-600">
            No systems matched &ldquo;{query}&rdquo;. Clear the search filter to
            view all {PROJECTS.length} repositories.
          </p>
        </QuantumGlassContainer>
      ) : (
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 2) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => spatialAudio.play("hover")}
                className="min-w-0 will-change-transform"
              >
                <QuantumGlassContainer
                  as="article"
                  accent={CATEGORY_ACCENT[project.category]}
                  tilt3D
                  padding="lg"
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-medium text-slate-700">
                      <span className={CATEGORY_TEXT_COLOR[project.category]}>
                        {project.indexCode} · {project.category}
                      </span>
                      <span className="font-semibold text-emerald-700">
                        {project.status} · {project.year}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-slate-950">
                      {project.title}
                    </h3>
                    <p
                      className={`mt-0.5 font-mono text-xs font-semibold ${CATEGORY_TEXT_COLOR[project.category]}`}
                    >
                      {project.repoHandle} · {project.impactHighlight}
                    </p>

                    <p className="mt-3 text-sm font-medium leading-relaxed text-slate-900">
                      {project.summary}
                    </p>

                    {/* Copyable Entrypoint / Command Snippet (Obsidian Code Contrast Strip) */}
                    <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-slate-900/15 bg-[#0B1120] px-3.5 py-2.5 font-mono text-[11px] text-emerald-300">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Terminal
                          className="h-3.5 w-3.5 shrink-0 text-[#2DD4BF]"
                          aria-hidden="true"
                        />
                        <span className="truncate">{project.commandPreview}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyCommand(project.slug, project.commandPreview)
                        }
                        aria-label={`Copy command for ${project.title}`}
                        title="Copy command"
                        className="shrink-0 rounded-md p-1 text-slate-400 transition-colors hover:bg-white/[0.08] hover:text-[#2DD4BF]"
                      >
                        {copiedSlug === project.slug ? (
                          <Check
                            className="h-3.5 w-3.5 text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <p className="mt-4 font-mono text-xs font-semibold text-slate-900">
                      {project.techStack.join(" · ")}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 border-t border-slate-900/15 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        spatialAudio.play("modal");
                        synapticBridge.inspectProject(project.slug);
                      }}
                      className="inline-flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-xl border border-teal-500/40 bg-white/55 px-3 sm:px-4 py-2.5 font-mono text-xs font-semibold whitespace-nowrap text-slate-950 backdrop-blur-[3px] transition-colors hover:border-[#0D9488] hover:bg-emerald-100/80 hover:text-emerald-900"
                    >
                      <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">Inspect Architecture<span className="hidden xs:inline"> &amp; Code</span></span>
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => spatialAudio.play("click")}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-slate-950 px-3.5 sm:px-4 py-2.5 font-mono text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0D9488]"
                    >
                      <span>GitHub</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </QuantumGlassContainer>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
