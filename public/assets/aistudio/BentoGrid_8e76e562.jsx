import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  Globe,
  Zap,
  GitBranch,
  Layers,
  Activity,
  Terminal,
  Sparkles,
  Volume2,
  Check,
  Shield
} from 'lucide-react';

/**
 * Reusable 3D Tilt + Dynamic Mouse-Tracking Spotlight Bento Card
 */
const BentoCard = ({ children, className = '', spanClass = '' }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Smooth 3D perspective tilt clamped for ergonomics
    const rotateX = ((localY - centerY) / centerY) * -5.5;
    const rotateY = ((localX - centerX) / centerX) * 5.5;

    setTilt({ rotateX, rotateY, scale: 1.012 });
    setSpotlight({ x: localX, y: localY, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${tilt.scale}, ${tilt.scale}, 1)`,
        transition:
          tilt.rotateX === 0
            ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.08s linear',
      }}
      className={`group relative rounded-2xl p-[1px] bg-white/10 overflow-hidden shadow-[0_16px_45px_rgba(0,0,0,0.75)] ${spanClass}`}
    >
      {/* Dynamic Cursor-Following Border Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(480px circle at ${spotlight.x}px ${spotlight.y}px, rgba(0, 240, 255, 0.65), rgba(16, 185, 129, 0.25) 40%, transparent 80%)`,
        }}
      />

      {/* Inner Glass Card Surface */}
      <div
        className={`relative h-full w-full rounded-[15px] bg-[#090b12]/95 backdrop-blur-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden ${className}`}
      >
        {/* Dynamic Ambient Surface Illumination */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.opacity,
            background: `radial-gradient(600px circle at ${spotlight.x}px ${spotlight.y}px, rgba(0, 240, 255, 0.08), transparent 65%)`,
          }}
        />
        {children}
      </div>
    </motion.div>
  );
};

export default function BentoGrid() {
  const [activeSkillCategory, setActiveSkillCategory] = useState('GRAPHICS');
  const [shaderMode, setShaderMode] = useState('RAYMARCHING');
  const [synthActive, setSynthActive] = useState(true);

  const skillCategories = {
    GRAPHICS: [
      { name: 'Three.js / R3F', level: '99%' },
      { name: 'Custom GLSL / WebGPU', level: '96%' },
      { name: 'Post-Processing Pipelines', level: '95%' },
      { name: 'Instanced Physics Sims', level: '94%' },
    ],
    ARCHITECTURE: [
      { name: 'React 19 / Next.js App Router', level: '99%' },
      { name: 'TypeScript Strict Systems', level: '98%' },
      { name: 'Rust + WebAssembly', level: '92%' },
      { name: 'High-Frequency WebSockets', level: '95%' },
    ],
    MOTION: [
      { name: 'Framer Motion Layout Orchestration', level: '99%' },
      { name: 'Spring Kinematics & Damping', level: '97%' },
      { name: 'Spatial Micro-Interactions', level: '98%' },
      { name: 'WCAG AAA Motion Accessibility', level: '95%' },
    ],
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 auto-rows-auto">
      {/* =======================================================
          CARD 1: FLAGSHIP PROJECT (SPAN 2x2)
      ======================================================= */}
      <BentoCard spanClass="md:col-span-2 lg:col-span-2 lg:row-span-2">
        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-widest bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              FLAGSHIP ARCHITECTURE // 01
            </span>
            <span className="font-mono text-xs text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              PRODUCTION v4.2
            </span>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
              AETHERIA // Distributed WebGL Render Engine
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
              A browser-native spatial node editor and real-time raymarching viewport capable of rendering 2.4M instanced polygons at 60FPS with collaborative CRDT state synchronization.
            </p>
          </div>

          {/* Interactive Shader Pipeline Selector */}
          <div className="p-4 rounded-xl bg-slate-950/90 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">
                ACTIVE RENDER PASS:
              </span>
              <div className="flex gap-1.5">
                {['RAYMARCHING', 'WIREFRAME', 'SDF_VOXEL'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setShaderMode(mode)}
                    data-magnetic="true"
                    className={`px-2.5 py-1 rounded font-mono text-[10px] transition-all ${
                      shaderMode === mode
                        ? 'bg-cyan-400 text-slate-950 font-bold shadow-[0_0_12px_#00f0ff]'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Viewport Telemetry Bar */}
            <div className="grid grid-cols-3 gap-3 pt-1 font-mono text-xs">
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                <div className="text-[10px] text-slate-500">DRAW CALLS</div>
                <div className="text-cyan-300 font-semibold mt-0.5">
                  {shaderMode === 'RAYMARCHING' ? '1 (FULLSCREEN QUAD)' : shaderMode === 'WIREFRAME' ? '14 INSTANCED' : '8 OCTREE'}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                <div className="text-[10px] text-slate-500">FRAME TIME</div>
                <div className="text-emerald-400 font-semibold mt-0.5">
                  {shaderMode === 'RAYMARCHING' ? '4.8 ms' : shaderMode === 'WIREFRAME' ? '2.1 ms' : '3.4 ms'}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                <div className="text-[10px] text-slate-500">VRAM BUFFER</div>
                <div className="text-slate-200 font-semibold mt-0.5">38.4 MB</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {['Three.js', 'Custom GLSL', 'WebGPU', 'Rust WASM', 'WebRTC'].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-white/5 text-slate-300 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href="#terminal"
            data-magnetic="true"
            data-cursor-label="LAUNCH"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-emerald-400 transition-colors font-semibold"
          >
            <span>INSPECT CASE STUDY</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </BentoCard>

      {/* =======================================================
          CARD 2: INTERACTIVE SKILL ARSENAL MATRIX (SPAN 2x1)
      ======================================================= */}
      <BentoCard spanClass="md:col-span-1 lg:col-span-2">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-300">
                TECHNICAL ARSENAL // TELEMETRY
              </h3>
            </div>

            <div className="flex gap-1 bg-slate-950 p-1 rounded-lg border border-white/10">
              {Object.keys(skillCategories).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveSkillCategory(cat)}
                  data-magnetic="true"
                  className={`px-2.5 py-1 rounded-md font-mono text-[10px] tracking-wider transition-all ${
                    activeSkillCategory === cat
                      ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {skillCategories[activeSkillCategory].map((skill) => (
              <div
                key={skill.name}
                className="p-3 rounded-xl bg-slate-950/70 border border-white/5 space-y-2"
              >
                <div className="flex justify-between items-center font-mono text-xs">
                  <span className="text-slate-200 font-medium">{skill.name}</span>
                  <span className="text-cyan-400">{skill.level}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden">
                  <motion.div
                    key={skill.name}
                    initial={{ width: 0 }}
                    animate={{ width: skill.level }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </BentoCard>

      {/* =======================================================
          CARD 3: HYPERION RUST + WASM ORDERBOOK (SPAN 1x1)
      ======================================================= */}
      <BentoCard spanClass="md:col-span-1 lg:col-span-1">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Zap className="w-4 h-4" />
            </span>
            <span className="font-mono text-[11px] text-slate-400">0.4ms LATENCY</span>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
              HYPERION // WASM Engine
            </h3>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Zero-allocation Rust + WebAssembly financial liquidity depth visualizer processing 120,000 ticks/sec on a single Canvas2D/WebGL worker thread.
            </p>
          </div>
        </div>

        <div className="relative z-10 pt-4 mt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px]">
          <span className="text-cyan-300">Rust • WASM • WebWorkers</span>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
        </div>
      </BentoCard>

      {/* =======================================================
          CARD 4: LIVE GITHUB & PRODUCTION PULSE (SPAN 1x1)
      ======================================================= */}
      <BentoCard spanClass="md:col-span-1 lg:col-span-1">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <GitBranch className="w-4 h-4" />
            </span>
            <span className="font-mono text-[11px] text-emerald-400 flex items-center gap-1">
              <Activity className="w-3 h-3 animate-pulse" />
              99.99% SLA
            </span>
          </div>

          <div>
            <div className="text-3xl font-extrabold text-white font-mono tracking-tight">
              2,840+
            </div>
            <div className="text-xs font-mono text-slate-400 mt-1">
              ANNUAL PRODUCTION COMMITS &amp; SHADER STUDIES
            </div>
          </div>

          {/* Mini Commit Matrix Graphic */}
          <div className="grid grid-cols-12 gap-1 pt-1">
            {Array.from({ length: 36 }).map((_, idx) => {
              const intensity = (idx * 7 + 3) % 4;
              const colors = [
                'bg-slate-800/70',
                'bg-cyan-500/30',
                'bg-cyan-400/60',
                'bg-emerald-400 shadow-[0_0_6px_#10b981]',
              ];
              return (
                <div
                  key={idx}
                  className={`h-2.5 rounded-[2px] ${colors[intensity]}`}
                />
              );
            })}
          </div>
        </div>

        <div className="relative z-10 pt-4 mt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>OPEN SOURCE CORE</span>
          <span className="text-cyan-300">42.8k ★</span>
        </div>
      </BentoCard>

      {/* =======================================================
          CARD 5: NEUROSYNTH SPATIAL AUDIO SYNTHESIZER (SPAN 2x1)
      ======================================================= */}
      <BentoCard spanClass="md:col-span-2 lg:col-span-2">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 h-full">
          <div className="space-y-3 max-w-md">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded font-mono text-[10px] bg-emerald-400/10 text-emerald-400 border border-emerald-400/30">
                WEB AUDIO API + GLSL
              </span>
              <span className="font-mono text-xs text-slate-400">// PROJECT 03</span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
              NEUROSYNTH // Spatial Audio-Reactive Shader Synth
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Real-time Fast Fourier Transform (FFT) spectral analyzer feeding frequency bins directly into fragment shader uniforms for zero-latency audiovisual synthesis.
            </p>
          </div>

          {/* Interactive Frequency Equalizer Visualizer */}
          <div className="shrink-0 p-4 rounded-xl bg-slate-950/90 border border-white/10 flex flex-col items-center gap-3 min-w-[190px]">
            <div className="w-full flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>FFT SPECTRUM</span>
              <button
                onClick={() => setSynthActive(!synthActive)}
                data-magnetic="true"
                className="text-cyan-400 hover:text-emerald-400 flex items-center gap-1"
              >
                <Volume2 className="w-3 h-3" />
                <span>{synthActive ? 'ACTIVE' : 'MUTED'}</span>
              </button>
            </div>

            <div className="flex items-end gap-1.5 h-16 px-2">
              {[45, 80, 60, 95, 70, 50, 88, 65, 40, 75, 55, 90].map((height, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    height: synthActive
                      ? [`${height * 0.35}%`, `${height}%`, `${height * 0.5}%`]
                      : '15%',
                  }}
                  transition={{
                    duration: 0.9 + (idx % 4) * 0.2,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                  }}
                  className="w-2 rounded-t bg-gradient-to-t from-cyan-500 to-emerald-400"
                />
              ))}
            </div>
          </div>
        </div>
      </BentoCard>

      {/* =======================================================
          CARD 6: GLOBAL EDGE ARCHITECTURE & SECURITY (SPAN 2x1)
      ======================================================= */}
      <BentoCard spanClass="md:col-span-3 lg:col-span-2">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 h-full">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
              <Globe className="w-4 h-4" />
              <span>DESIGN SYSTEM &amp; PERFORMANCE GUARANTEE</span>
            </div>
            <h3 className="text-xl font-bold text-white">
              Zero-Compromise Production Engineering
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 font-mono text-xs text-slate-300">
              {[
                '100/100 Lighthouse Core Web Vitals',
                'Adaptive DPR & GPU Battery Guard',
                'Strict TypeScript + Automated E2E',
                'Bespoke Design Tokens & Shaders',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <a
            href="mailto:kael@nexus-core.dev"
            data-magnetic="true"
            data-cursor-label="HIRE"
            className="shrink-0 px-5 py-3.5 rounded-xl bg-cyan-400/10 hover:bg-cyan-400 text-cyan-300 hover:text-slate-950 border border-cyan-400/40 font-mono text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 shadow-[0_0_25px_rgba(0,240,255,0.2)]"
          >
            <Shield className="w-4 h-4" />
            <span>INITIATE CONTRACT</span>
          </a>
        </div>
      </BentoCard>
    </div>
  );
}
