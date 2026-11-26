import { Award, Compass, Cpu, Shield, Users } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { GlassmorphicTilt } from "./GlassmorphicTilt";
import { QuantumGlassContainer } from "./QuantumGlassContainer";
import { ScrollReveal, ScrollSectionHeader } from "./ScrollReveal";

export function BentoIdentitySection() {
  return (
    <section id="about" className="no-print mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <ScrollSectionHeader
        kicker="02. Identity & Engineering Edge"
        title="Academic Rigor Meets Production Delivery"
        subtitle="Combining GCE A/L analytical mathematics at Saranath National College with hands-on Flutter, backend, AI, and OS engineering."
      />

      <div className="grid gap-4 sm:gap-5 sm:grid-cols-6">
        <ScrollReveal
          direction="left"
          xOffset={-12}
          delay={0.04}
          className="min-w-0 sm:col-span-3"
        >
          <GlassmorphicTilt
            className="h-full"
            glareColor="rgba(5, 150, 105, 0.12)"
          >
            <QuantumGlassContainer accent="emerald" padding="lg" className="h-full">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-600/35 bg-emerald-100/90 text-emerald-700">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-mono text-xs font-semibold text-emerald-700">
                National Recognition · 2026
              </p>
              <h3 className="mt-1.5 text-lg font-semibold text-slate-950">
                1st Place in Domain — VisioNEX Hackathon
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-800 font-medium">
                Awarded 1st Place at the VisioNEX Inter-School Hackathon organized by{" "}
                <strong className="font-semibold text-slate-950">IIT</strong> for{" "}
                <em>Nature Travels (Heritage Guard)</em> — an end-to-end Flutter,
                Firebase Auth, Cloudflare R2 &amp; MariaDB platform.
              </p>
            </QuantumGlassContainer>
          </GlassmorphicTilt>
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          xOffset={12}
          delay={0.08}
          className="min-w-0 sm:col-span-3"
        >
          <GlassmorphicTilt className="h-full">
            <QuantumGlassContainer accent="cyan" padding="lg" className="h-full">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-teal-600/35 bg-teal-100/90 text-[#0F766E]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-mono text-xs font-semibold text-[#0D9488]">
                Academic Trajectory
              </p>
              <h3 className="mt-1.5 text-lg font-semibold text-slate-950">
                Target: {PROFILE.targetUniversity}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-800 font-medium">
                Pursuing GCE Advanced Level in{" "}
                <strong className="font-semibold text-slate-950">
                  Combined Maths, Physics &amp; ICT
                </strong>{" "}
                while building toward{" "}
                <span className="font-semibold text-[#0D9488]">
                  {PROFILE.targetDegree}
                </span>
                .
              </p>
            </QuantumGlassContainer>
          </GlassmorphicTilt>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="min-w-0 sm:col-span-3 md:col-span-2">
          <GlassmorphicTilt
            className="h-full"
            glareColor="rgba(37, 99, 235, 0.12)"
          >
            <QuantumGlassContainer accent="cobalt" padding="md" className="h-full">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-blue-600/35 bg-blue-100/90 text-blue-700">
                <Users className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-950">
                Maths Club President &amp; Prefect
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900">
                {PROFILE.school}. Leading analytical problem-solving initiatives,
                peer mentoring, and student governance.
              </p>
            </QuantumGlassContainer>
          </GlassmorphicTilt>
        </ScrollReveal>

        <ScrollReveal delay={0.14} className="min-w-0 sm:col-span-3 md:col-span-2">
          <GlassmorphicTilt
            className="h-full"
            glareColor="rgba(5, 150, 105, 0.12)"
          >
            <QuantumGlassContainer accent="emerald" padding="md" className="h-full">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-600/35 bg-emerald-100/90 text-emerald-700">
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-950">
                Local AI &amp; QLoRA Routing
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900">
                Building 4-bit quantized Qwen 32B/14B inference workspaces, PDF
                chunking pipelines, and autonomous developer agents.
              </p>
            </QuantumGlassContainer>
          </GlassmorphicTilt>
        </ScrollReveal>

        <ScrollReveal delay={0.18} className="min-w-0 sm:col-span-6 md:col-span-2">
          <GlassmorphicTilt
            className="h-full"
            glareColor="rgba(14, 165, 233, 0.16)"
          >
            <QuantumGlassContainer accent="cobalt" padding="md" className="h-full">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-sky-500/45 bg-sky-100/80 text-sky-800">
                <Shield className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-950">
                Linux &amp; Windows Internals
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900">
                Daily-driving Kali Linux &amp; Zorin OS while shipping Windows
                Registry backup and DPC scheduler calibration tools.
              </p>
            </QuantumGlassContainer>
          </GlassmorphicTilt>
        </ScrollReveal>
      </div>
    </section>
  );
}
