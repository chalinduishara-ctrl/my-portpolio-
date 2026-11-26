import React, { useState, useEffect, Suspense, useRef, useCallback } from 'react';
import {
  motion,
  useSpring,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  AnimatePresence,
} from 'framer-motion';
import {
  Cpu,
  Sparkles,
  Layers,
  ArrowUpRight,
  Compass,
  ShieldCheck,
  Code2,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Copy,
  Check,
  Share2,
  Smartphone,
  Server,
  Bot,
  Activity,
  Terminal,
  Database,
  GitBranch,
  Zap,
  Volume2,
  VolumeX,
  Send,
  X,
  Eye,
  FileCode,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import HeroCanvas from './HeroCanvas';
import TerminalWidget from './TerminalWidget';

// ============================================================================
// 1. SOCIAL MEDIA & IDENTITY CONFIG
// ============================================================================
const SOCIAL_LINKS = {
  github: 'https://github.com/chalinduishara-ctrl',
  linkedin: 'https://linkedin.com/',
  whatsapp: 'https://wa.me/94774245641',
  whatsappDisplay: '+94 77 424 5641',
  email: 'chalinduishara@gmail.com',
};

// ============================================================================
// 2. GITHUB PROJECTS + DEEP CASE STUDY & LIVE CODE INSPECTOR DATA
// ============================================================================
const GITHUB_PROJECTS = [
  {
    id: 'nature-travels',
    name: 'Nature Travels',
    subtitle: 'Cross-Platform Flutter App',
    category: 'FLUTTER',
    repo: 'chalinduishara-ctrl/nature-travels',
    desc: 'Cross-platform Flutter mobile application featuring Sri Lanka’s 100+ nature hubs, interactive map spots, travel directory, and community echo feeds.',
    tags: ['Flutter', 'Dart', 'Mobile App', 'Sri Lanka 100 Hubs'],
    url: 'https://github.com/chalinduishara-ctrl/nature-travels',
    accent: '#10B981',
    icon: Smartphone,
    lang: 'Dart / Flutter',
    langPercent: 96,
    codeSnippet: 'lib/sri_lanka_100_hubs.dart -> runApp(NatureTravels())',
    metrics: '100+ Hubs • Live Map',
    architecture: [
      'Modular 11-file Dart architecture inside /lib with reactive state management',
      'Custom AppThemeManager for seamless dark/nature mode switching',
      'Interactive geospatial MapSpotsPage & SriLanka100Hubs directory',
      'Real-time CommunityEchoPage social feed & LiveProfilePage widgets',
    ],
    files: [
      {
        name: 'lib/main.dart',
        code: `import 'package:flutter/material.dart';
import 'app_core.dart';
import 'app_theme_manager.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await AppThemeManager.instance.initialize();
  runApp(const NatureTravelsApp());
}`,
      },
      {
        name: 'lib/sri_lanka_100_hubs.dart',
        code: `class SriLankaHubsRepository {
  static const int totalHubs = 100;

  Future<List<NatureHub>> fetchFeaturedHubs({String? province}) async {
    // Loads curated waterfalls, peaks, and biodiversity hotspots
    return NatureHubDatabase.query(province: province, limit: 100);
  }
}`,
      },
    ],
  },
  {
    id: 'nature-travels-backend',
    name: 'Nature Travels API',
    subtitle: 'Backend Infrastructure',
    category: 'BACKEND',
    repo: 'chalinduishara-ctrl/nature-travels-backend',
    desc: 'Dedicated backend server and RESTful API powering the Nature Travels platform, handling user profiles, travel hubs, and community data.',
    tags: ['Node.js', 'REST API', 'Travel Tech', 'Database'],
    url: 'https://github.com/chalinduishara-ctrl/nature-travels-backend',
    accent: '#34D399',
    icon: Database,
    lang: 'Backend API',
    langPercent: 92,
    codeSnippet: 'POST /api/v1/hubs/sync -> 200 OK (14ms)',
    metrics: 'REST API • Cloud Sync',
    architecture: [
      'High-throughput REST API endpoints for 100+ Sri Lankan nature hubs',
      'Community Echo post synchronization and media metadata storage',
      'Indexed geospatial queries for low-latency nearby spot discovery',
      'Token-authenticated user profile & bookmark synchronization',
    ],
    files: [
      {
        name: 'routes/hubs.controller.js',
        code: `router.get('/api/v1/hubs', async (req, res) => {
  const { region, category } = req.query;
  const hubs = await HubModel.find({ region, category }).lean();
  return res.status(200).json({ status: 'OK', count: hubs.length, hubs });
});`,
      },
    ],
  },
  {
    id: 'shadow-ai',
    name: 'Shadow AI',
    subtitle: 'Intelligent Neural Assistant',
    category: 'AI',
    repo: 'chalinduishara-ctrl/shadow-ai',
    desc: 'Advanced AI-powered intelligent assistant and automation engine built with modern full-stack neural architecture.',
    tags: ['AI Engine', 'Automation', 'LLM', 'Full-Stack'],
    url: 'https://github.com/chalinduishara-ctrl/shadow-ai',
    accent: '#00F5D4',
    icon: Bot,
    lang: 'AI / Neural Core',
    langPercent: 98,
    codeSnippet: 'shadow.agent.execute({ mode: "autonomous" })',
    metrics: 'AI Agent • Smart Tasks',
    architecture: [
      'Autonomous multi-step reasoning loop with context memory retention',
      'Streaming token parser with real-time code & markdown rendering',
      'Extensible tool-calling interface for system & web automation',
      'Connected directly to high-concurrency AI Backend inference gateway',
    ],
    files: [
      {
        name: 'core/shadow_agent.js',
        code: `export class ShadowAgent {
  async execute({ prompt, mode = 'autonomous' }) {
    const context = await this.memory.retrieveRelevant(prompt);
    return this.llmStream.generate({ prompt, context, mode });
  }
}`,
      },
    ],
  },
  {
    id: 'ai-backend',
    name: 'AI Backend Engine',
    subtitle: 'High-Speed Model Server',
    category: 'AI',
    repo: 'chalinduishara-ctrl/Ai-backend',
    desc: 'Scalable backend infrastructure and high-concurrency API services designed for AI processing and model integration.',
    tags: ['AI Backend', 'Microservices', 'API', 'FastInference'],
    url: 'https://github.com/chalinduishara-ctrl/Ai-backend',
    accent: '#38BDF8',
    icon: Cpu,
    lang: 'AI Server',
    langPercent: 94,
    codeSnippet: 'streamInference(model: "shadow-v2", tokens: 4096)',
    metrics: 'Low Latency • Scalable',
    architecture: [
      'Server-Sent Events (SSE) & WebSocket streaming for zero-lag AI output',
      'Rate-limiting, prompt sanitization, and intelligent request queueing',
      'Multi-model adapter layer supporting cloud and local LLM endpoints',
      'Built for horizontal scaling and microservice resilience',
    ],
    files: [
      {
        name: 'server/inference_stream.js',
        code: `export async function streamInference(req, res) {
  res.setHeader('Content-Type', 'text/event-stream');
  for await (const token of modelEngine.stream(req.body.prompt)) {
    res.write(\`data: \${JSON.stringify({ token })}\\n\\n\`);
  }
  res.end();
}`,
      },
    ],
  },
  {
    id: 'system-resource-monitor',
    name: 'System Resource Monitor',
    subtitle: 'Real-Time Hardware Telemetry',
    category: 'SYSTEM',
    repo: 'chalinduishara-ctrl/System-Resource-Monitor',
    desc: 'Real-time system performance utility to track CPU threads, RAM allocation, and live hardware resource utilization.',
    tags: ['System Tool', 'Telemetry', 'Hardware', 'Performance'],
    url: 'https://github.com/chalinduishara-ctrl/System-Resource-Monitor',
    accent: '#F59E0B',
    icon: Activity,
    lang: 'System Core',
    langPercent: 91,
    codeSnippet: 'monitor.watch({ cpu: true, memory: true, fps: 60 })',
    metrics: 'Live Graphs • 60 FPS',
    architecture: [
      'Low-overhead polling of per-core CPU frequency and load averages',
      'Real-time RAM, swap, and disk I/O throughput telemetry',
      'Process-level resource inspection and anomaly spike alerts',
      'Clean dashboard visualization built for Linux & desktop environments',
    ],
    files: [
      {
        name: 'telemetry/cpu_watcher.js',
        code: `export function sampleHardwareMetrics() {
  const cpus = os.cpus();
  const freeMem = os.freemem();
  const totalMem = os.totalmem();
  return {
    cores: cpus.length,
    memoryUsagePercent: (((totalMem - freeMem) / totalMem) * 100).toFixed(1),
  };
}`,
      },
    ],
  },
  {
    id: 'isha-cleaner',
    name: 'Isha Cleaner',
    subtitle: 'System Optimizer & Cleaner',
    category: 'SYSTEM',
    repo: 'chalinduishara-ctrl/isha_cleaner',
    desc: 'Automated system optimization and deep cleanup utility built to boost OS performance and purge temporary cache files.',
    tags: ['Optimizer', 'System Cleaner', 'Automation', 'Utility'],
    url: 'https://github.com/chalinduishara-ctrl/isha_cleaner',
    accent: '#A855F7',
    icon: Zap,
    lang: 'Automation',
    langPercent: 89,
    codeSnippet: 'cleaner.purgeCache({ deepScan: true }) // Freed 4.2GB',
    metrics: '1-Click Boost • Fast',
    architecture: [
      'Safe recursive scanner for orphaned logs, temp caches, and build artifacts',
      'Dry-run verification mode to preview reclaimable storage before deletion',
      'Automated one-click optimization pipeline for developer workstations',
      'Detailed post-cleanup storage audit report',
    ],
    files: [
      {
        name: 'cleaner/deep_purge.js',
        code: `export async function purgeSystemCache({ deepScan = true }) {
  const targets = await scanTempDirectories({ deepScan });
  const freedBytes = await safelyRemoveTargets(targets);
  return { status: 'CLEANED', freedMB: (freedBytes / 1048576).toFixed(2) };
}`,
      },
    ],
  },
  {
    id: 'backend-core',
    name: 'Core Backend Service',
    subtitle: 'Enterprise Server Architecture',
    category: 'BACKEND',
    repo: 'chalinduishara-ctrl/backend',
    desc: 'Robust server-side architecture handling JWT authentication, secure routing, and core database operations.',
    tags: ['Node.js', 'Auth', 'REST API', 'Security'],
    url: 'https://github.com/chalinduishara-ctrl/backend',
    accent: '#EC4899',
    icon: Server,
    lang: 'Server Core',
    langPercent: 95,
    codeSnippet: 'server.listen(8080, () => log("Cluster Ready"))',
    metrics: 'JWT Auth • High Uptime',
    architecture: [
      'Role-based JWT authentication & refresh token rotation middleware',
      'Modular controller-service-repository pattern for clean maintainability',
      'Centralized error handling, request validation, and security headers',
      'Production-ready cluster configuration for high availability',
    ],
    files: [
      {
        name: 'src/server.js',
        code: `import express from 'express';
import { verifyJwtMiddleware } from './middleware/auth.js';

const app = express();
app.use(express.json());
app.use('/api/secure', verifyJwtMiddleware);
app.listen(8080, () => console.log('[CORE] Cluster Ready on :8080'));`,
      },
    ],
  },
];

// ============================================================================
// 3. PROCEDURAL WEB AUDIO API SPATIAL SOUND ENGINE (Zero External Audio Files)
// ============================================================================
class SpatialSoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientNodes = null;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.init();
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.playEffect('click');
      this.startAmbientPad();
    } else {
      this.stopAmbientPad();
    }
    return this.enabled;
  }

  startAmbientPad() {
    if (!this.ctx || this.ambientNodes) return;
    try {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 Sub Drone
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(82.41, this.ctx.currentTime); // E2 Fifth

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(160, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.018, this.ctx.currentTime + 1.5);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start();
      osc2.start();
      this.ambientNodes = { osc1, osc2, gain };
    } catch {
      // Ignore audio autoplay restrictions
    }
  }

  stopAmbientPad() {
    if (!this.ambientNodes || !this.ctx) return;
    try {
      const { osc1, osc2, gain } = this.ambientNodes;
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.4);
      setTimeout(() => {
        try {
          osc1.stop();
          osc2.stop();
        } catch {}
      }, 450);
      this.ambientNodes = null;
    } catch {}
  }

  playEffect(type = 'hover') {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      if (type === 'hover') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1400, now);
        osc.frequency.exponentialRampToValueAtTime(2100, now + 0.045);
        gain.gain.setValueAtTime(0.012, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.055);
      } else if (type === 'click') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(1040, now + 0.09);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.11);
      } else if (type === 'modal') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (type === 'token') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(980 + Math.random() * 400, now);
        gain.gain.setValueAtTime(0.006, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
        osc.start(now);
        osc.stop(now + 0.03);
      }
    } catch {}
  }
}

const soundEngine = new SpatialSoundEngine();

// ============================================================================
// 4. CORTEX / SHADOW AI KNOWLEDGE ENGINE
// ============================================================================
function generateCortexResponse(query) {
  const q = query.toLowerCase();

  if (q.includes('nature') || q.includes('flutter') || q.includes('mobile') || q.includes('travel')) {
    return {
      text: `**Nature Travels** is M.L.C. Ishara Kalahansa's flagship cross-platform **Flutter & Dart** mobile ecosystem.\n\n• **Repository:** \`chalinduishara-ctrl/nature-travels\`\n• **Key Modules:** \`sri_lanka_100_hubs.dart\`, \`map_spots_page.dart\`, \`community_echo_page.dart\`, \`live_profile_page.dart\`, and \`app_theme_manager.dart\`.\n• **Backend:** Powered by \`nature-travels-backend\` REST API for cloud profile sync and geospatial hub discovery.`,
      code: `// lib/sri_lanka_100_hubs.dart\nfinal hubs = await SriLankaHubsRepository.loadAll(count: 100);\nNavigator.push(context, MaterialPageRoute(builder: (_) => NatureHubPage(hubs)));`,
    };
  }

  if (q.includes('shadow') || q.includes('ai') || q.includes('neural') || q.includes('llm')) {
    return {
      text: `Ishara engineered **Shadow AI** (\`chalinduishara-ctrl/shadow-ai\`) and the **AI Backend Engine** (\`chalinduishara-ctrl/Ai-backend\`).\n\n• **Shadow AI:** Autonomous neural assistant for smart task execution and developer workflows.\n• **AI Backend:** High-concurrency model inference server streaming tokens with low latency.`,
      code: `// Autonomous Neural Execution\nconst stream = await shadow.agent.execute({\n  model: "shadow-v2",\n  mode: "autonomous",\n  tokens: 4096\n});`,
    };
  }

  if (q.includes('system') || q.includes('monitor') || q.includes('cleaner') || q.includes('isha')) {
    return {
      text: `Ishara has built two dedicated OS & hardware utilities:\n\n1. **System Resource Monitor** (\`System-Resource-Monitor\`): Tracks real-time CPU threads, RAM allocation, and 60FPS hardware telemetry.\n2. **Isha Cleaner** (\`isha_cleaner\`): Automated deep-scan optimizer that purges temporary caches to boost OS performance.`,
      code: `monitor.watch({ cpu: true, memory: true, fps: 60 });\ncleaner.purgeCache({ deepScan: true }); // Freed 4.2GB`,
    };
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('whatsapp') || q.includes('email') || q.includes('phone')) {
    return {
      text: `You can reach **M.L.C. Ishara Kalahansa Hathurusinghe** directly through any of these verified channels:\n\n• **WhatsApp:** +94 77 424 5641 (Instant Chat)\n• **Email:** chalinduishara@gmail.com\n• **GitHub:** github.com/chalinduishara-ctrl\n• **Status:** Available for Full-Stack, Flutter & AI projects!`,
      code: `{\n  "developer": "M.L.C. Ishara Kalahansa Hathurusinghe",\n  "whatsapp": "+94 77 424 5641",\n  "email": "chalinduishara@gmail.com",\n  "status": "AVAILABLE_NOW"\n}`,
    };
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('who')) {
    return {
      text: `**M.L.C. Ishara Kalahansa Hathurusinghe** is a Full-Stack, Flutter & AI Developer specializing in:\n\n• **Mobile:** Flutter, Dart, Cross-Platform UI/UX\n• **Frontend & 3D:** React 19, Vite, Tailwind CSS, Three.js / WebGL, Framer Motion\n• **Backend & AI:** Node.js, REST APIs, JWT Security, LLM Agents, System Telemetry\n• **DevOps:** Linux (Ubuntu), Git/GitHub, Firebase Hosting`,
      code: `const isharaStack = ["Flutter", "React 19", "Three.js/WebGL", "Node.js", "Shadow AI"];`,
    };
  }

  return {
    text: `Here is a complete overview of **Ishara Kalahansa's 7 Public GitHub Repositories** (\`@chalinduishara-ctrl\`):\n\n1. **Nature Travels** (Flutter App - 100+ Sri Lanka Hubs)\n2. **Nature Travels API** (Backend Server)\n3. **Shadow AI** (Intelligent Neural Assistant)\n4. **AI Backend Engine** (High-Speed Model Server)\n5. **System Resource Monitor** (Real-Time Hardware Telemetry)\n6. **Isha Cleaner** (System Optimizer & Cache Cleaner)\n7. **Core Backend Service** (Enterprise JWT Server)\n\nAsk me about any specific project, tech stack, or contact details!`,
    code: `git clone https://github.com/chalinduishara-ctrl/nature-travels.git`,
  };
}

// ============================================================================
// 5. 3D HOLOGRAPHIC PROJECT CARD WITH CASE STUDY INSPECTOR TRIGGER
// ============================================================================
function HolographicProjectCard({
  project,
  index,
  setCursorVariant,
  onInspect,
  onSound,
}) {
  const Icon = project.icon;
  const cardRef = useRef(null);
  const [isTouched, setIsTouched] = useState(false);

  const mouseX = useMotionValue(150);
  const mouseY = useMotionValue(150);
  const rotateX = useSpring(0, { stiffness: 220, damping: 24, mass: 0.5 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 24, mass: 0.5 });

  const updateCardTilt = useCallback(
    (clientX, clientY) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      mouseX.set(x);
      mouseY.set(y);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      rotateX.set(((y - centerY) / centerY) * -8);
      rotateY.set(((x - centerX) / centerX) * 8);
    },
    [mouseX, mouseY, rotateX, rotateY]
  );

  const handleMouseMove = (e) => updateCardTilt(e.clientX, e.clientY);
  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      updateCardTilt(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
    setIsTouched(false);
    setCursorVariant('default');
  };

  const spotlightBg = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, ${project.accent}28, transparent 80%)`;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 45, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      viewport={{ once: false, amount: 0.12, margin: '0px 0px -40px 0px' }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        setCursorVariant('interactive');
        onSound('hover');
      }}
      onMouseLeave={resetTilt}
      onTouchStart={(e) => {
        setIsTouched(true);
        if (e.touches && e.touches[0]) {
          updateCardTilt(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchMove={handleTouchMove}
      onTouchEnd={resetTilt}
      className="group relative rounded-3xl bg-[#070b16]/95 lg:bg-[#070b16]/90 backdrop-blur-md lg:backdrop-blur-xl border border-white/10 hover:border-white/30 overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-colors duration-300 transform-gpu will-change-transform"
    >
      {/* Interactive Neon Spotlight */}
      <motion.div
        style={{ background: spotlightBg }}
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ${
          isTouched ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      />

      {/* Top Glowing Accent Bar */}
      <div
        className="h-1 w-full transition-all duration-500 group-hover:h-1.5"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
        }}
      />

      <div className="relative z-10 p-5 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          {/* VISUAL HOLOGRAPHIC BANNER HEADER */}
          <div className="relative h-36 w-full rounded-2xl mb-6 overflow-hidden border border-white/10 bg-[#04070e] p-4 flex flex-col justify-between">
            <div
              className="absolute inset-0 opacity-25 group-hover:opacity-45 transition-opacity duration-500"
              style={{
                backgroundImage: `radial-gradient(${project.accent} 1px, transparent 1px)`,
                backgroundSize: '16px 16px',
              }}
            />

            <div
              className="pointer-events-none absolute -right-6 -top-6 w-28 h-28 rounded-full blur-2xl opacity-35 group-hover:opacity-60 transition-opacity duration-500 transform-gpu"
              style={{ backgroundColor: project.accent }}
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
                <span className="ml-1.5 font-mono text-[10px] text-white/50">
                  0{index + 1} // {project.category}
                </span>
              </div>

              <span
                className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold tracking-wider border flex items-center gap-1.5 shrink-0"
                style={{
                  color: project.accent,
                  borderColor: `${project.accent}50`,
                  backgroundColor: `${project.accent}15`,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: project.accent }}
                />
                {project.metrics}
              </span>
            </div>

            <div className="relative z-10 flex items-center justify-between my-auto">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center border shadow-lg group-hover:scale-110 transition-transform duration-300"
                  style={{
                    backgroundColor: `${project.accent}20`,
                    borderColor: `${project.accent}60`,
                    boxShadow: `0 0 20px ${project.accent}30`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: project.accent }} />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#9CA3AF]">
                    {project.subtitle}
                  </div>
                  <div className="font-mono text-xs text-white font-semibold flex items-center gap-1">
                    <GitBranch className="w-3 h-3 text-[#00F5D4]" />
                    <span>main</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 rounded-lg bg-black/70 border border-white/[0.07] px-2.5 py-1.5 font-mono text-[10px] text-[#D1D5DB] truncate flex items-center gap-2">
              <Terminal
                className="w-3 h-3 shrink-0"
                style={{ color: project.accent }}
              />
              <span className="truncate">{project.codeSnippet}</span>
            </div>
          </div>

          {/* Project Title & GitHub Path */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#00F5D4] transition-colors">
              {project.name}
            </h3>
            <Github className="w-5 h-5 text-white/40 group-hover:text-white transition-colors shrink-0 mt-1" />
          </div>

          <p
            className="font-mono text-xs mb-4 truncate"
            style={{ color: project.accent }}
          >
            {project.repo}
          </p>

          <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed mb-5">
            {project.desc}
          </p>
        </div>

        <div>
          {/* Animated Tech Architecture Bar */}
          <div className="mb-5">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#9CA3AF] mb-1.5">
              <span>{project.lang}</span>
              <span style={{ color: project.accent }}>{project.langPercent}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: project.langPercent / 100 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                className="h-full w-full origin-left rounded-full transform-gpu"
                style={{
                  backgroundColor: project.accent,
                  boxShadow: `0 0 10px ${project.accent}`,
                }}
              />
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-white/[0.04] group-hover:bg-white/[0.08] border border-white/10 font-mono text-[10px] text-[#D1D5DB] transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Dual Action Buttons: Live Code Inspector + Direct GitHub Link */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onSound('modal');
                onInspect(project);
              }}
              className="py-3 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-white flex items-center justify-center gap-1.5 transition-all"
            >
              <Eye className="w-3.5 h-3.5 text-[#00F5D4]" />
              <span>INSPECT CODE</span>
            </button>

            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => onSound('click')}
              className="py-3 px-3 rounded-xl bg-[#00F5D4]/15 hover:bg-[#00F5D4] active:bg-[#00F5D4] border border-[#00F5D4]/40 hover:border-[#00F5D4] font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#00F5D4] hover:text-[#050508] active:text-[#050508] flex items-center justify-center gap-1 transition-all duration-300"
            >
              <span>GITHUB</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [activeNav, setActiveNav] = useState('core');
  const [cursorVariant, setCursorVariant] = useState('default');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeFilter, setActiveFilter] = useState('ALL');

  // Spatial Audio State
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Interactive Case Study Modal State
  const [inspectedProject, setInspectedProject] = useState(null);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // Cortex AI Neural Assistant State
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      text: "Greetings! I am **Cortex AI** (powered by Ishara's Shadow AI neural architecture). Ask me anything about M.L.C. Ishara Kalahansa's 7 GitHub projects, Flutter apps, backend architecture, or contact info!",
      code: `// Ready for queries // Type or tap a prompt chip below`,
    },
  ]);
  const chatEndRef = useRef(null);

  const triggerSound = useCallback((type) => {
    soundEngine.playEffect(type);
  }, []);

  const handleToggleSound = () => {
    const nextState = soundEngine.toggle();
    setSoundEnabled(nextState);
  };

  // Scroll Progress & Parallax Animations
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const heroY = useTransform(scrollY, [0, 650], [0, 90]);
  const heroOpacity = useTransform(scrollY, [0, 550], [1, 0.2]);

  // Spring-driven custom magnetic cursor (Desktop Only)
  const cursorX = useSpring(-100, { stiffness: 500, damping: 32, mass: 0.4 });
  const cursorY = useSpring(-100, { stiffness: 500, damping: 32, mass: 0.4 });

  useEffect(() => {
    const isDesktop = window.matchMedia('(pointer: fine)').matches;
    if (!isDesktop) return;

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', moveCursor, { passive: true });
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  // Dynamic RAF-Throttled Scroll Spy
  useEffect(() => {
    const sectionIds = ['core', 'terminal', 'projects', 'connect'];
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + window.innerHeight * 0.32;
          let currentSection = 'core';

          for (const id of sectionIds) {
            const el = document.getElementById(id);
            if (el && scrollPosition >= el.offsetTop) {
              currentSection = id;
            }
          }

          setActiveNav((prev) => (prev !== currentSection ? currentSection : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-scroll Cortex AI chat
  useEffect(() => {
    if (aiOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, aiOpen]);

  // Stream AI Response Token-by-Token
  const handleSendAiQuery = useCallback(
    (customPrompt) => {
      const promptText = (customPrompt ?? aiInput).trim();
      if (!promptText || isStreaming) return;

      triggerSound('click');
      setAiInput('');
      setIsStreaming(true);

      const fullAnswer = generateCortexResponse(promptText);

      setAiMessages((prev) => [
        ...prev,
        { role: 'user', text: promptText },
        { role: 'assistant', text: '', code: '' },
      ]);

      let charIndex = 0;
      const totalText = fullAnswer.text;
      const streamInterval = setInterval(() => {
        charIndex += 5;
        if (charIndex % 25 === 0) triggerSound('token');

        if (charIndex >= totalText.length) {
          clearInterval(streamInterval);
          setAiMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = {
              role: 'assistant',
              text: totalText,
              code: fullAnswer.code,
            };
            return updated;
          });
          setIsStreaming(false);
        } else {
          setAiMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = {
              role: 'assistant',
              text: totalText.slice(0, charIndex),
              code: '',
            };
            return updated;
          });
        }
      }, 18);
    },
    [aiInput, isStreaming, triggerSound]
  );

  const handleCopyEmail = (e) => {
    e.preventDefault();
    triggerSound('click');
    navigator.clipboard.writeText(SOCIAL_LINKS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const navItems = [
    { id: 'core', label: '01. HOME', icon: Sparkles, href: '#core' },
    { id: 'terminal', label: '02. 3D PORTFOLIO', icon: Layers, href: '#terminal' },
    { id: 'projects', label: '03. PROJECTS', icon: Code2, href: '#projects' },
    { id: 'connect', label: '04. CONNECT', icon: Share2, href: '#connect' },
  ];

  const filterCategories = [
    { id: 'ALL', label: 'ALL PROJECTS (7)' },
    { id: 'FLUTTER', label: 'FLUTTER & MOBILE' },
    { id: 'AI', label: 'AI & NEURAL' },
    { id: 'BACKEND', label: 'BACKEND & API' },
    { id: 'SYSTEM', label: 'SYSTEM TOOLS' },
  ];

  const filteredProjects =
    activeFilter === 'ALL'
      ? GITHUB_PROJECTS
      : GITHUB_PROJECTS.filter((p) => p.category === activeFilter);

  const directChannels = [
    {
      id: 'github',
      name: 'GitHub',
      handle: '@chalinduishara-ctrl',
      desc: 'Explore my open-source projects, Flutter apps, AI tools, and backend repositories.',
      href: SOCIAL_LINKS.github,
      icon: Github,
      accent: '#00F5D4',
      actionText: 'VIEW GITHUB PROFILE',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'Professional Network',
      desc: 'Connect with me professionally for software engineering roles, collaborations, and updates.',
      href: SOCIAL_LINKS.linkedin,
      icon: Linkedin,
      accent: '#38BDF8',
      actionText: 'CONNECT ON LINKEDIN',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      handle: SOCIAL_LINKS.whatsappDisplay,
      desc: 'Send me a direct message on WhatsApp for quick discussions, freelance inquiries, or projects.',
      href: SOCIAL_LINKS.whatsapp,
      icon: MessageCircle,
      accent: '#10B981',
      actionText: 'START WHATSAPP CHAT',
    },
    {
      id: 'email',
      name: 'Direct Email',
      handle: SOCIAL_LINKS.email,
      desc: 'Reach out via email for job opportunities, official proposals, or project consultations.',
      href: `mailto:${SOCIAL_LINKS.email}`,
      icon: Mail,
      accent: '#A855F7',
      actionText: 'SEND AN EMAIL',
      isEmail: true,
    },
  ];

  const quickAiPrompts = [
    'Show all 7 GitHub Projects',
    'Tell me about Nature Travels Flutter App',
    'Explain Shadow AI & Backend',
    'How to contact Ishara?',
  ];

  return (
    <div className="relative min-h-screen bg-[#050508] text-[#F3F4F6] selection:bg-[#00F5D4] selection:text-[#050508] overflow-x-hidden scroll-smooth">
      {/* TOP NEON SCROLL PROGRESS BAR */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00F5D4] via-[#38BDF8] to-[#A855F7] origin-left z-[9999] shadow-[0_0_20px_#00F5D4] transform-gpu"
      />

      {/* =====================================================================
          GLOBAL 3D WEBGL SHADER BACKGROUND
         ===================================================================== */}
      <div className="fixed top-0 left-0 z-0 w-screen h-[100lvh] overflow-hidden pointer-events-none lg:pointer-events-auto transform-gpu [&>div]:!w-full [&>div]:!h-full [&>div]:!absolute [&>div]:!inset-0 [&_canvas]:!w-full [&_canvas]:!h-full">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[#6B7280]">
              INITIALIZING QUANTUM WEBGL PIPELINE...
            </div>
          }
        >
          <HeroCanvas />
        </Suspense>
      </div>

      {/* Subtle Radial Vignette */}
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_25%,rgba(5,5,8,0.82)_95%)]" />

      {/* Ambient Scanline & Glow Overlay */}
      <div className="pointer-events-none fixed inset-0 z-[2] bg-scanlines opacity-20" />

      {/* Custom Spring Physics Cursor (Desktop Only) */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorVariant === 'interactive' ? 68 : 28,
          height: cursorVariant === 'interactive' ? 68 : 28,
          backgroundColor:
            cursorVariant === 'interactive'
              ? 'rgba(0, 245, 212, 0.14)'
              : 'rgba(0, 245, 212, 0.04)',
          borderColor:
            cursorVariant === 'interactive'
              ? 'rgba(0, 245, 212, 0.85)'
              : 'rgba(255, 255, 255, 0.28)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className="pointer-events-none fixed top-0 left-0 z-[999] hidden lg:flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        <div
          className={`rounded-full transition-all duration-200 ${
            cursorVariant === 'interactive'
              ? 'w-2 h-2 bg-[#00F5D4] shadow-[0_0_12px_#00F5D4]'
              : 'w-1 h-1 bg-white/80'
          }`}
        />
      </motion.div>

      {/* Top Floating Glassmorphic Navigation Bar */}
      <header className="fixed top-3 sm:top-5 inset-x-0 z-50 mx-auto max-w-7xl px-3 sm:px-8">
        <nav className="glass-panel rounded-2xl px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-md lg:backdrop-blur-xl bg-[#050508]/85 lg:bg-black/40 transform-gpu">
          <div className="flex items-center justify-between w-full md:w-auto">
            {/* Brand Identity */}
            <a
              href="#core"
              onMouseEnter={() => {
                setCursorVariant('interactive');
                triggerSound('hover');
              }}
              onMouseLeave={() => setCursorVariant('default')}
              className="flex items-center gap-2.5 sm:gap-3 group"
            >
              <div className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-white/[0.04] border border-white/15 group-hover:border-[#00F5D4]/60 transition-colors">
                <Cpu className="w-4 h-4 text-[#00F5D4]" />
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5D4] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00F5D4]"></span>
                </span>
              </div>
              <div>
                <span className="font-mono text-[11px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] text-white font-semibold block">
                  M.L.C. ISHARA <span className="text-[#00F5D4]">// PORTFOLIO</span>
                </span>
                <span className="font-mono text-[9px] sm:text-[10px] text-[#6B7280] tracking-widest block">
                  ISHARA KALAHANSA HATHURUSINGHE
                </span>
              </div>
            </a>

            {/* Mobile Quick Controls (Audio + AI) */}
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label="Toggle Spatial Sound"
                className={`p-2 rounded-xl border font-mono text-[10px] transition-all ${
                  soundEnabled
                    ? 'bg-[#00F5D4]/20 border-[#00F5D4] text-[#00F5D4]'
                    : 'bg-white/[0.05] border-white/15 text-[#9CA3AF]'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerSound('modal');
                  setAiOpen(true);
                }}
                className="rounded-xl bg-[#00F5D4]/15 border border-[#00F5D4]/50 px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-[#00F5D4] flex items-center gap-1"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>AI</span>
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center justify-between md:justify-center gap-1 overflow-x-auto no-scrollbar rounded-xl bg-black/50 p-1 border border-white/[0.06]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    triggerSound('click');
                    setActiveNav(item.id);
                  }}
                  onMouseEnter={() => {
                    setCursorVariant('interactive');
                    triggerSound('hover');
                  }}
                  onMouseLeave={() => setCursorVariant('default')}
                  className={`relative px-2.5 sm:px-3.5 py-1.5 rounded-lg font-mono text-[10px] sm:text-xs transition-all flex items-center gap-1.5 shrink-0 ${
                    isActive
                      ? 'text-[#050508] font-semibold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navBubble"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                      className="absolute inset-0 rounded-lg bg-[#00F5D4] shadow-[0_0_16px_rgba(0,245,212,0.45)]"
                    />
                  )}
                  <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 relative z-10" />
                  <span className="relative z-10 tracking-wider">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Desktop Right Controls: Spatial Audio Toggle + Cortex AI + Contact */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleSound}
              onMouseEnter={() => setCursorVariant('interactive')}
              onMouseLeave={() => setCursorVariant('default')}
              title="Toggle Procedural Spatial Audio"
              className={`rounded-xl px-3 py-2 font-mono text-xs border transition-all flex items-center gap-1.5 ${
                soundEnabled
                  ? 'bg-[#00F5D4]/15 border-[#00F5D4]/60 text-[#00F5D4] shadow-[0_0_15px_rgba(0,245,212,0.25)]'
                  : 'bg-white/[0.04] border-white/15 text-[#9CA3AF] hover:text-white'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 animate-pulse" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span>{soundEnabled ? 'SOUND ON' : 'SOUND'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                triggerSound('modal');
                setAiOpen(true);
              }}
              onMouseEnter={() => {
                setCursorVariant('interactive');
                triggerSound('hover');
              }}
              onMouseLeave={() => setCursorVariant('default')}
              className="rounded-xl bg-[#00F5D4]/15 hover:bg-[#00F5D4] text-[#00F5D4] hover:text-[#050508] border border-[#00F5D4]/50 px-3.5 py-2 font-mono text-xs font-semibold tracking-wider transition-all flex items-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>CORTEX AI</span>
            </button>

            <a
              href="#connect"
              onClick={() => triggerSound('click')}
              onMouseEnter={() => {
                setCursorVariant('interactive');
                triggerSound('hover');
              }}
              onMouseLeave={() => setCursorVariant('default')}
              className="rounded-xl bg-white/[0.06] hover:bg-[#00F5D4] hover:text-[#050508] border border-white/15 hover:border-[#00F5D4] px-3.5 py-2 font-mono text-xs tracking-wider text-white transition-all duration-300 flex items-center gap-1.5 shadow-sm"
            >
              <span>CONTACT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>
      </header>

      {/* SECTION 01: FULL-VIEWPORT HERO CONTENT WITH SCROLL PARALLAX */}
      <section
        id="core"
        className="relative z-10 min-h-screen w-full flex flex-col justify-between pt-36 sm:pt-28 pb-12 px-4 sm:px-8"
      >
        <div className="max-w-7xl mx-auto w-full pt-2 sm:pt-4" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="max-w-7xl mx-auto w-full my-auto py-8 sm:py-12 transform-gpu will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 mb-6 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#00F5D4] animate-pulse" />
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#00F5D4]">
                FULL-STACK, FLUTTER & AI DEVELOPER
              </span>
            </motion.div>

            <h1 className="font-display font-bold tracking-tight text-4xl sm:text-6xl lg:text-7xl leading-[1.02] sm:leading-[0.98] mb-6">
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="block text-white"
              >
                ISHARA KALAHANSA
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="block kinetic-iridescent-text mt-2"
              >
                HATHURUSINGHE.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="text-[#9CA3AF] text-sm sm:text-lg max-w-2xl font-normal leading-relaxed mb-8 sm:mb-10"
            >
              Welcome to the official interactive quantum portfolio of{' '}
              <span className="text-white font-medium">
                M.L.C. Ishara Kalahansa Hathurusinghe
              </span>
              . Engineering cross-platform Flutter apps, autonomous AI systems,
              scalable backend architectures, and WebGL 3D experiences.
            </motion.p>

            {/* Primary CTA + Ask Cortex AI + Quick Social Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <a
                href="#projects"
                onClick={() => triggerSound('click')}
                onMouseEnter={() => {
                  setCursorVariant('interactive');
                  triggerSound('hover');
                }}
                onMouseLeave={() => setCursorVariant('default')}
                className="group relative inline-flex items-center gap-3 rounded-xl bg-[#00F5D4] px-5 sm:px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#050508] shadow-[0_0_30px_rgba(0,245,212,0.35)] hover:shadow-[0_0_45px_rgba(0,245,212,0.65)] transition-all"
              >
                <Code2 className="w-4 h-4" />
                <span>EXPLORE MY 7+ PROJECTS</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={() => {
                  triggerSound('modal');
                  setAiOpen(true);
                }}
                onMouseEnter={() => {
                  setCursorVariant('interactive');
                  triggerSound('hover');
                }}
                onMouseLeave={() => setCursorVariant('default')}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#00F5D4]/40 px-5 py-3.5 font-mono text-xs font-semibold tracking-wider text-white transition-all"
              >
                <Bot className="w-4 h-4 text-[#00F5D4]" />
                <span>LAUNCH CORTEX AI</span>
              </button>

              {/* Direct Social Media Quick Bar */}
              <div className="flex items-center gap-2.5">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                  onMouseEnter={() => {
                    setCursorVariant('interactive');
                    triggerSound('hover');
                  }}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md hover:bg-[#00F5D4]/20 border border-white/10 hover:border-[#00F5D4] text-white hover:text-[#00F5D4] transition-all hover:-translate-y-1"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn"
                  onMouseEnter={() => {
                    setCursorVariant('interactive');
                    triggerSound('hover');
                  }}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md hover:bg-[#38BDF8]/20 border border-white/10 hover:border-[#38BDF8] text-white hover:text-[#38BDF8] transition-all hover:-translate-y-1"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  title="WhatsApp"
                  onMouseEnter={() => {
                    setCursorVariant('interactive');
                    triggerSound('hover');
                  }}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md hover:bg-[#10B981]/20 border border-white/10 hover:border-[#10B981] text-white hover:text-[#10B981] transition-all hover:-translate-y-1"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  title="Send Email"
                  onMouseEnter={() => {
                    setCursorVariant('interactive');
                    triggerSound('hover');
                  }}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md hover:bg-[#A855F7]/20 border border-white/10 hover:border-[#A855F7] text-white hover:text-[#A855F7] transition-all hover:-translate-y-1"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Hero Highlights Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.55 }}
          className="max-w-7xl mx-auto w-full pt-6 sm:pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 sm:gap-6 text-xs font-mono text-[#6B7280]"
        >
          <div className="flex items-center gap-6 sm:gap-8 flex-wrap">
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#6B7280]">
                CORE STACK
              </span>
              <span className="text-[#00F5D4]">
                REACT 19 • FLUTTER • NODE.JS • GLSL 3D
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#6B7280]">
                GITHUB
              </span>
              <span className="text-white">@chalinduishara-ctrl</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#6B7280]">
                NEURAL AGENT
              </span>
              <span className="text-[#10B981]">CORTEX AI ONLINE</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#9CA3AF]">
            <Compass className="w-4 h-4 text-[#00F5D4] animate-spin" />
            <span>SCROLL DOWN FOR HOLOGRAPHIC SHOWCASE</span>
          </div>
        </motion.div>
      </section>

      {/* SECTION 02: 3D ROTATING PORTFOLIO CARDS */}
      <section
        id="terminal"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-24 border-t border-white/[0.07]"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6 transform-gpu"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00F5D4] mb-3">
              <Layers className="w-4 h-4" />
              <span>02 // INTERACTIVE 3D PORTFOLIO</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Explore My 3D Hub
            </h2>
          </div>
          <p className="font-mono text-xs text-[#9CA3AF] max-w-md leading-relaxed">
            Drag horizontally, swipe on touch screens, or use your keyboard
            arrow keys to spin the 3D card ring. Tap any card to inspect.
          </p>
        </motion.div>

        <TerminalWidget
          setCursorVariant={setCursorVariant}
          onSound={triggerSound}
        />
      </section>

      {/* SECTION 03: HOLOGRAPHIC 3D TILT GITHUB PROJECTS + CASE STUDY INSPECTOR */}
      <section
        id="projects"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-24 border-t border-white/[0.07]"
      >
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6 transform-gpu"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00F5D4] mb-3">
              <Code2 className="w-4 h-4" />
              <span>03 // HOLOGRAPHIC REPOSITORY SHOWCASE</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Featured GitHub Projects ({GITHUB_PROJECTS.length})
            </h2>
          </div>

          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => triggerSound('click')}
            onMouseEnter={() => {
              setCursorVariant('interactive');
              triggerSound('hover');
            }}
            onMouseLeave={() => setCursorVariant('default')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-[#00F5D4] text-white hover:text-[#050508] border border-white/10 font-mono text-xs font-semibold tracking-wider transition-all shadow-lg self-start md:self-auto"
          >
            <Github className="w-4 h-4" />
            <span>VIEW ALL ON GITHUB</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10 sm:mb-12 transform-gpu"
        >
          {filterCategories.map((cat) => {
            const isSelected = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  triggerSound('click');
                  setActiveFilter(cat.id);
                }}
                onMouseEnter={() => {
                  setCursorVariant('interactive');
                  triggerSound('hover');
                }}
                onMouseLeave={() => setCursorVariant('default')}
                className={`relative px-3.5 sm:px-4 py-2 rounded-xl font-mono text-[11px] sm:text-xs tracking-wider transition-all border ${
                  isSelected
                    ? 'bg-[#00F5D4] text-[#050508] border-[#00F5D4] font-bold shadow-[0_0_25px_rgba(0,245,212,0.4)]'
                    : 'bg-white/[0.03] text-[#9CA3AF] border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        {/* 3D Tilt Holographic Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <HolographicProjectCard
                key={project.id}
                project={project}
                index={index}
                setCursorVariant={setCursorVariant}
                onSound={triggerSound}
                onInspect={(proj) => {
                  setSelectedFileIndex(0);
                  setInspectedProject(proj);
                }}
              />
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 04: SCROLL-ANIMATED SOCIAL MEDIA & DIRECT CONTACT HUB */}
      <section
        id="connect"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-24 border-t border-white/[0.07]"
      >
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 transform-gpu"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00F5D4] mb-3">
              <Share2 className="w-4 h-4" />
              <span>04 // DIRECT SOCIAL & CONTACT LINKS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Connect With Me Directly
            </h2>
          </div>
          <p className="font-mono text-xs text-[#9CA3AF] max-w-md leading-relaxed">
            Reach out instantly via WhatsApp, Email, LinkedIn, or check out my
            code repositories on GitHub.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {directChannels.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <motion.div
                key={channel.id}
                initial={{ opacity: 0, y: 45, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => {
                  setCursorVariant('interactive');
                  triggerSound('hover');
                }}
                onMouseLeave={() => setCursorVariant('default')}
                className="group relative rounded-3xl bg-[#080d1a]/95 lg:bg-[#080d1a]/85 backdrop-blur-md lg:backdrop-blur-xl border border-white/10 hover:border-[#00F5D4]/60 p-6 sm:p-7 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden transform-gpu will-change-transform"
              >
                <div
                  className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-20 group-hover:opacity-50 transition-opacity"
                  style={{ backgroundColor: channel.accent }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${channel.accent}15`,
                        borderColor: `${channel.accent}45`,
                      }}
                    >
                      <Icon
                        className="w-6 h-6"
                        style={{ color: channel.accent }}
                      />
                    </div>

                    {channel.isEmail && (
                      <button
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 font-mono text-[10px] text-[#D1D5DB] transition-all"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#10B981]" />
                            <span className="text-[#10B981]">COPIED!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#9CA3AF]" />
                            <span>COPY EMAIL</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white mb-1">
                    {channel.name}
                  </h3>
                  <p
                    className="font-mono text-xs font-medium mb-4 truncate"
                    style={{ color: channel.accent }}
                  >
                    {channel.handle}
                  </p>

                  <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed mb-6">
                    {channel.desc}
                  </p>
                </div>

                <a
                  href={channel.href}
                  target={channel.isEmail ? '_self' : '_blank'}
                  rel="noreferrer"
                  onClick={() => triggerSound('click')}
                  className="relative z-10 w-full py-3 px-4 rounded-xl bg-white/[0.05] group-hover:bg-[#00F5D4] active:bg-[#00F5D4] border border-white/10 group-hover:border-[#00F5D4] font-mono text-xs font-semibold tracking-wider text-white group-hover:text-[#050508] active:text-[#050508] flex items-center justify-between transition-all duration-300"
                >
                  <span>{channel.actionText}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          BESPOKE CASE STUDY & LIVE CODE INSPECTOR MODAL
         ===================================================================== */}
      <AnimatePresence>
        {inspectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectedProject(null)}
            className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 24, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#070b16] border border-white/20 p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.95)] max-h-[90vh] overflow-y-auto"
            >
              <div
                className="absolute top-0 inset-x-0 h-1.5"
                style={{ backgroundColor: inspectedProject.accent }}
              />

              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span
                    className="inline-block px-3 py-1 rounded-full font-mono text-[10px] font-bold tracking-wider border mb-2"
                    style={{
                      color: inspectedProject.accent,
                      borderColor: `${inspectedProject.accent}50`,
                      backgroundColor: `${inspectedProject.accent}15`,
                    }}
                  >
                    CASE STUDY // {inspectedProject.category}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {inspectedProject.name}
                  </h3>
                  <p
                    className="font-mono text-xs mt-1"
                    style={{ color: inspectedProject.accent }}
                  >
                    {inspectedProject.repo}
                  </p>
                </div>

                <button
                  onClick={() => setInspectedProject(null)}
                  className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.15] text-white border border-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#D1D5DB] leading-relaxed mb-5">
                {inspectedProject.desc}
              </p>

              {/* Architecture Highlights */}
              <div className="mb-6 space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#9CA3AF]">
                  SYSTEM ARCHITECTURE & HIGHLIGHTS:
                </div>
                {inspectedProject.architecture?.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2 rounded-xl bg-white/[0.03] border border-white/[0.07] p-2.5 text-xs text-white"
                  >
                    <ChevronRight
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: inspectedProject.accent }}
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Interactive Code File Tabs */}
              {inspectedProject.files && inspectedProject.files.length > 0 && (
                <div className="mb-6 rounded-2xl bg-[#04060c] border border-white/10 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.02]">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                      {inspectedProject.files.map((file, idx) => (
                        <button
                          key={file.name}
                          type="button"
                          onClick={() => setSelectedFileIndex(idx)}
                          className={`px-2.5 py-1 rounded-lg font-mono text-[10px] flex items-center gap-1.5 transition-colors ${
                            selectedFileIndex === idx
                              ? 'bg-[#00F5D4]/20 text-[#00F5D4] border border-[#00F5D4]/40'
                              : 'text-[#9CA3AF] hover:text-white'
                          }`}
                        >
                          <FileCode className="w-3 h-3" />
                          <span>{file.name}</span>
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const codeToCopy =
                          inspectedProject.files[selectedFileIndex]?.code || '';
                        navigator.clipboard.writeText(codeToCopy);
                        setCopiedSnippet(true);
                        setTimeout(() => setCopiedSnippet(false), 2000);
                      }}
                      className="font-mono text-[10px] text-[#9CA3AF] hover:text-white flex items-center gap-1"
                    >
                      {copiedSnippet ? (
                        <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedSnippet ? 'COPIED' : 'COPY'}</span>
                    </button>
                  </div>

                  <pre className="p-4 font-mono text-[11px] text-[#00F5D4] overflow-x-auto leading-relaxed">
                    <code>
                      {inspectedProject.files[selectedFileIndex]?.code}
                    </code>
                  </pre>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={inspectedProject.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3.5 px-5 rounded-xl bg-[#00F5D4] text-[#050508] font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,245,212,0.4)]"
                >
                  <Github className="w-4 h-4" />
                  <span>OPEN FULL GITHUB REPOSITORY</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setInspectedProject(null)}
                  className="py-3.5 px-5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white font-mono text-xs border border-white/10"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          FLOATING CORTEX / SHADOW AI NEURAL ASSISTANT WIDGET
         ===================================================================== */}
      <div className="fixed bottom-5 right-5 z-[950]">
        {!aiOpen && (
          <motion.button
            type="button"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              triggerSound('modal');
              setAiOpen(true);
            }}
            className="group flex items-center gap-2.5 rounded-2xl bg-[#070b16]/95 border border-[#00F5D4]/60 px-4 py-3 shadow-[0_0_30px_rgba(0,245,212,0.3)] backdrop-blur-xl"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5D4] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00F5D4]" />
            </span>
            <Bot className="w-4 h-4 text-[#00F5D4]" />
            <span className="font-mono text-xs font-bold tracking-wider text-white">
              CORTEX AI
            </span>
          </motion.button>
        )}

        <AnimatePresence>
          {aiOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="w-[92vw] sm:w-[400px] h-[510px] rounded-3xl bg-[#070b16]/95 border border-[#00F5D4]/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)] backdrop-blur-2xl flex flex-col overflow-hidden"
            >
              {/* AI Header */}
              <div className="px-5 py-3.5 border-b border-white/10 bg-black/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#00F5D4]/15 border border-[#00F5D4]/50 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-[#00F5D4]" />
                  </div>
                  <div>
                    <div className="font-mono text-xs font-bold text-white flex items-center gap-1.5">
                      <span>CORTEX AI</span>
                      <span className="px-1.5 py-0.5 rounded bg-[#00F5D4]/20 text-[#00F5D4] text-[9px]">
                        SHADOW-V2
                      </span>
                    </div>
                    <div className="font-mono text-[10px] text-[#9CA3AF]">
                      Ishara’s Neural Portfolio Assistant
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    title="Reset Conversation"
                    onClick={() =>
                      setAiMessages([
                        {
                          role: 'assistant',
                          text: 'Neural memory cleared. Ask me about Ishara’s 7 GitHub projects, Flutter apps, or contact details!',
                          code: '',
                        },
                      ])
                    }
                    className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] text-[#9CA3AF] hover:text-white"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAiOpen(false)}
                    className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Chat Messages Feed */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
                {aiMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-[#00F5D4] text-[#050508] font-medium'
                          : 'bg-white/[0.05] border border-white/10 text-[#E5E7EB]'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.code && (
                      <pre className="mt-1.5 max-w-[92%] w-full rounded-xl bg-black/80 border border-white/10 p-2.5 font-mono text-[10px] text-[#00F5D4] overflow-x-auto">
                        <code>{msg.code}</code>
                      </pre>
                    )}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Preset Prompt Chips */}
              <div className="px-3 py-2 border-t border-white/[0.06] bg-black/30 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {quickAiPrompts.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleSendAiQuery(chip)}
                    className="shrink-0 px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-[#00F5D4]/20 border border-white/10 hover:border-[#00F5D4]/40 font-mono text-[10px] text-[#D1D5DB] hover:text-[#00F5D4] transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendAiQuery();
                }}
                className="p-3 border-t border-white/10 bg-black/60 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask Cortex AI about projects, skills..."
                  className="flex-1 bg-white/[0.05] border border-white/10 focus:border-[#00F5D4] rounded-xl px-3 py-2 font-mono text-xs text-white placeholder-[#6B7280] outline-none"
                />
                <button
                  type="submit"
                  disabled={isStreaming}
                  className="p-2.5 rounded-xl bg-[#00F5D4] text-[#050508] hover:opacity-90 disabled:opacity-40 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Minimal Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#040407]/90 backdrop-blur-md py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-[#6B7280]">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <ShieldCheck className="w-4 h-4 text-[#00F5D4] shrink-0" />
            <span>
              © {new Date().getFullYear()} M.L.C. ISHARA KALAHANSA HATHURUSINGHE
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00F5D4] transition-colors"
            >
              GITHUB
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00F5D4] transition-colors"
            >
              LINKEDIN
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00F5D4] transition-colors"
            >
              WHATSAPP
            </a>
            <span className="text-white/20">|</span>
            <a href="#core" className="text-[#00F5D4] hover:underline">
              TOP ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}