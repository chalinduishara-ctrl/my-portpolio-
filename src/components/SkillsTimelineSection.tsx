import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Layers } from "lucide-react";
import {
  CAPABILITY_DOMAINS,
  SKILLS,
  TIMELINE,
} from "../data/portfolioData";
import { synapticBridge } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";
import { QuantumGlassContainer } from "./QuantumGlassContainer";
import {
  ScrollReveal,
  ScrollSectionHeader,
} from "./ScrollReveal";

const VERIFIED_STACK = [
  "Python",
  "Flutter",
  "Dart",
  "React 19",
  "TypeScript",
  "Node.js",
  "Express",
  "MariaDB",
  "Firebase Auth",
  "Cloudflare R2",
  "Socket.io",
  "Three.js / WebGL2",
  "Ollama / QLoRA",
  "PySide6 / Flet",
  "Kali Linux",
  "Docker",
  "Git",
];

const DOMAIN_KEYS = Object.keys(CAPABILITY_DOMAINS);

export function SkillsTimelineSection() {
  const [activeDomain, setActiveDomain] = useState(DOMAIN_KEYS[0]);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 58%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 155,
    damping: 26,
  });

  return (
    <>
      {/* 04. Technical Stack & Production Proof */}
      <section id="skills" className="no-print mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ScrollSectionHeader
          kicker="04. Technical Stack & Proof"
          title="Core Engineering Capabilities"
          subtitle="Select a discipline below to inspect real technologies paired with shipped repository evidence."
        />

        {/* Domain Proof Switcher */}
        <QuantumGlassContainer accent="cyan" padding="md" className="mb-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-950">
              <Layers className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
              <span>Domain Capability &amp; Shipped Evidence</span>
            </div>

            <div
              role="tablist"
              aria-label="Technical capability domains"
              className="flex flex-wrap gap-1 sm:gap-1.5 rounded-xl border border-sky-500/35 bg-white/45 p-1 backdrop-blur-[3px]"
            >
              {DOMAIN_KEYS.map((key) => {
                const selected = activeDomain === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      spatialAudio.play("click");
                      setActiveDomain(key);
                    }}
                    className={`rounded-lg px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-[10px] sm:text-[11px] font-medium whitespace-nowrap transition-colors ${
                      selected
                        ? "bg-slate-950 text-white"
                        : "text-slate-700 hover:text-slate-950"
                    }`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {CAPABILITY_DOMAINS[activeDomain].map((item, idx) => (
              <div
                key={item.name}
                className={`flex flex-col justify-between rounded-xl border p-4 backdrop-blur-[3px] transition-colors ${
                  idx % 2 === 0
                    ? "border-emerald-500/45 bg-emerald-100/40 hover:border-emerald-500/80"
                    : "border-sky-500/45 bg-sky-100/40 hover:border-sky-500/80"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
                  <span className="min-w-0 text-sm font-semibold text-slate-950">
                    {item.name}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-800">
                    {item.tier}
                  </span>
                </div>

                <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-900">
                  {item.evidence}
                </p>

                {item.projectSlug && (
                  <button
                    type="button"
                    onClick={() => {
                      spatialAudio.play("modal");
                      synapticBridge.inspectProject(item.projectSlug!);
                    }}
                    className="mt-3 inline-flex items-center gap-1 self-start font-mono text-[11px] font-semibold text-[#0F766E] hover:underline"
                  >
                    <span>Inspect Related Project</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </QuantumGlassContainer>

        {/* 8 Core Pillars Matrix */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((skill, idx) => {
            const accents = ["emerald", "cobalt", "cyan", "emerald"] as const;
            const accent = accents[idx % accents.length];
            const catColor =
              accent === "emerald"
                ? "text-emerald-800"
                : accent === "cobalt"
                  ? "text-sky-800"
                  : "text-teal-800";
            return (
              <ScrollReveal
                key={skill.name}
                delay={idx * 0.04}
                yOffset={18}
                scaleFrom={0.98}
                hoverScale
                className="min-w-0"
              >
                <QuantumGlassContainer
                  accent={accent}
                  padding="md"
                  tilt3D
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                      <h3 className="min-w-0 font-mono text-sm font-bold text-slate-950">
                        {skill.name}
                      </h3>
                      <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-800">
                        {skill.tier}
                      </span>
                    </div>
                    <p className={`mt-1 font-mono text-[11px] font-semibold ${catColor}`}>
                      {skill.category}
                    </p>
                    <p className="mt-2.5 text-xs font-medium leading-relaxed text-slate-900">
                      {skill.context}
                    </p>
                  </div>

                  {skill.projectSlug && (
                    <button
                      type="button"
                      onClick={() => {
                        spatialAudio.play("modal");
                        synapticBridge.inspectProject(skill.projectSlug!);
                      }}
                      className="mt-4 inline-flex items-center gap-1 self-start font-mono text-[11px] font-semibold text-slate-900 transition-colors hover:text-[#0F766E]"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </QuantumGlassContainer>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.08} yOffset={16} className="mt-6">
          <QuantumGlassContainer accent="cobalt" padding="md" interactive={false}>
            <p className="font-mono text-xs font-semibold text-blue-700">
              Complete production tooling &amp; environments:
            </p>
            <p className="mt-2 font-mono text-xs leading-relaxed text-slate-800">
              {VERIFIED_STACK.join(" · ")}
            </p>
          </QuantumGlassContainer>
        </ScrollReveal>
      </section>

      {/* 05. Milestones & Trajectory */}
      <section id="timeline" className="no-print mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ScrollSectionHeader
          kicker="05. Milestones & Trajectory"
          title="Execution Timeline"
          subtitle="Verified progression from national hackathon recognition and student leadership to university CSE specialization."
        />

        <div ref={timelineRef} className="relative space-y-5 pl-5 sm:pl-8">
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[2px] bg-slate-900/10"
          />
          <motion.span
            style={{ scaleY: lineScaleY }}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[2px] origin-top bg-gradient-to-b from-[#0D9488] via-[#2563EB] to-emerald-500"
          />

          {TIMELINE.map((item, idx) => (
            <ScrollReveal
              key={item.title}
              direction="right"
              delay={idx * 0.05}
              xOffset={10}
              yOffset={12}
              scaleFrom={0.98}
              hoverScale
              className="min-w-0"
            >
              <div className="relative">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0.35 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  aria-hidden="true"
                  className="absolute top-6 -left-[27px] h-3.5 w-3.5 rounded-full border-2 border-[#0D9488] bg-white sm:-left-[39px]"
                />
                <QuantumGlassContainer
                  accent={
                    idx % 3 === 0 ? "emerald" : idx % 3 === 1 ? "cobalt" : "cyan"
                  }
                  tilt3D
                  padding="md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-bold text-teal-900">
                      {item.year}
                    </span>
                    <span className="font-bold text-emerald-800">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs font-semibold text-sky-900">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-900">
                    {item.description}
                  </p>
                </QuantumGlassContainer>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
