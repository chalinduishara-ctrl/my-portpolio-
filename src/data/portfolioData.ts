export type ProjectCategory =
  | "AI & ML"
  | "Mobile / Flutter"
  | "Backend & API"
  | "Cybersecurity & Systems";

export interface PipelineStep {
  layer: string;
  name: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCodeFile {
  name: string;
  code: string;
}

export interface PortfolioProject {
  slug: string;
  indexCode: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: string;
  year: string;
  impactHighlight: string;
  summary: string;
  architectureBreakdown: string;
  commandPreview: string;
  techStack: string[];
  metrics: ProjectMetric[];
  diagramFlow: PipelineStep[];
  files: ProjectCodeFile[];
  repoHandle: string;
  repoUrl: string;
}

export interface HubCardItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  metrics: { label: string; value: string }[];
  projectSlug?: string;
  targetSection?: string;
}

export interface SkillItem {
  name: string;
  category: string;
  tier: string;
  context: string;
  projectSlug?: string;
}

export interface CapabilityProofItem {
  name: string;
  tier: "Production" | "Core" | "Specialist";
  evidence: string;
  projectSlug?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  organization: string;
  category: string;
  description: string;
}

export const SOCIAL_LINKS = {
  github: "https://github.com/chalinduishara-ctrl",
  githubHandle: "@chalinduishara-ctrl",
  whatsapp: "https://wa.me/94774245641",
  whatsappDisplay: "+94 77 424 5641",
  email: "chalinduishara@gmail.com",
} as const;

export const PROFILE = {
  fullName: "KALAHANSA HATHURUSINGHE",
  shortName: "Kalahansa Hathurusinghe",
  displayName: "Kalahansa Hathurusinghe",
  handle: "kalahansa@portfolio",
  role: "Full-Stack, Flutter & AI Systems Engineer",
  availability: "Open to Software, Flutter & AI Engineering Roles · Remote Ready",
  school: "Saranath National College",
  grade: "Grade 12 A/L Scholar",
  subjects: ["Combined Maths", "Physics", "ICT"],
  leadership: ["President of Maths Club", "School Prefect"],
  targetUniversity: "University of Moratuwa",
  targetDegree: "Computer Science & Engineering / AI",
  award: "2nd Runner Up — VisioNEX Hackathon 2026 (IIT)",
  location: "Sri Lanka",
  email: SOCIAL_LINKS.email,
  github: SOCIAL_LINKS.github,
  bio: "Software engineer & Grade 12 A/L scholar (Combined Maths, Physics & ICT) building production cross-platform Flutter apps, scalable Node.js/MariaDB REST APIs, local Qwen 32B AI workspaces, and real-time Three.js / WebGL interfaces.",
} as const;

export const PROJECTS: PortfolioProject[] = [
  {
    slug: "nature-travels-heritage-guard",
    indexCode: "01",
    title: "Nature Travels (Heritage Guard)",
    subtitle: "Flutter · Dart · 100+ Sri Lanka Hubs",
    category: "Mobile / Flutter",
    status: "2nd Runner Up · IIT",
    year: "2026",
    impactHighlight: "VisioNEX 2026 2nd Runner Up",
    summary:
      "VisioNEX 2026 2nd Runner Up Flutter mobile application uniting 100+ Sri Lankan eco-heritage sites, interactive map discovery, community echo feeds, and authenticated field uploads.",
    architectureBreakdown:
      "Modular 11-file Dart architecture inside /lib combining Flutter client views (SriLanka100Hubs, MapSpotsPage, CommunityEchoPage, LiveProfilePage) with Firebase Auth, Cloudflare R2 media storage, and MariaDB synchronization.",
    commandPreview: "lib/sri_lanka_100_hubs.dart -> runApp(NatureTravelsApp())",
    techStack: ["Flutter", "Dart", "Firebase Auth", "Cloudflare R2", "MariaDB"],
    metrics: [
      { label: "Recognition", value: "2nd Runner Up" },
      { label: "Coverage", value: "100+ Hubs" },
      { label: "Media Pipeline", value: "Cloudflare R2" },
    ],
    diagramFlow: [
      { layer: "CLIENT", name: "Flutter Mobile", detail: "11-module Dart UI" },
      { layer: "AUTH", name: "Firebase JWT", detail: "Verified steward sessions" },
      { layer: "MEDIA", name: "Cloudflare R2", detail: "Presigned geo-photo upload" },
      { layer: "LEDGER", name: "MariaDB Core", detail: "100+ hubs & audit logs" },
    ],
    files: [
      {
        name: "lib/main.dart",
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
        name: "lib/sri_lanka_100_hubs.dart",
        code: `class SriLankaHubsRepository {
  static const int totalHubs = 100;

  Future<List<NatureHub>> fetchFeaturedHubs({String? province}) async {
    return NatureHubDatabase.query(province: province, limit: 100);
  }
}`,
      },
    ],
    repoHandle: "chalinduishara-ctrl/nature-travels",
    repoUrl: "https://github.com/chalinduishara-ctrl/nature-travels",
  },
  {
    slug: "cortex-ai-netrocortex",
    indexCode: "02",
    title: "Cortex AI (NetroCortex)",
    subtitle: "Qwen 32B/14B · QLoRA 4-bit",
    category: "AI & ML",
    status: "Active Research",
    year: "2026",
    impactHighlight: "100% Offline Local Inference",
    summary:
      "Local-first AI engineering workspace combining multi-model semantic routing, PDF document indexing, and an embedded PySide6/Flet code studio with zero cloud data leakage.",
    architectureBreakdown:
      "Built on Ollama local model orchestration and custom QLoRA 4-bit NF4 quantized adapters for Qwen 32B/14B. Features a dual-plane prompt router separating fast local retrieval from deep code generation.",
    commandPreview: 'cortex.router.infer({ model: "qwen-32b-q4", mode: "local" })',
    techStack: ["Python", "Ollama", "QLoRA 4-bit", "PySide6", "Flet"],
    metrics: [
      { label: "Quantization", value: "4-Bit NF4" },
      { label: "Data Privacy", value: "100% Local" },
      { label: "Model Tier", value: "Qwen 32B / 14B" },
    ],
    diagramFlow: [
      { layer: "INGEST", name: "PDF & Repo Indexer", detail: "Chunking + local embeddings" },
      { layer: "ROUTER", name: "Semantic Classifier", detail: "Task complexity dispatch" },
      { layer: "ENGINE", name: "Ollama QLoRA Core", detail: "4-bit NF4 VRAM streaming" },
      { layer: "STUDIO", name: "PySide6 / Flet IDE", detail: "Token stream & diff apply" },
    ],
    files: [
      {
        name: "core/model_router.py",
        code: `class CortexModelRouter:
    def select_adapter(self, prompt_tokens: int, requires_code: bool) -> str:
        if requires_code or prompt_tokens > 1200:
            return "qwen2.5-coder:32b-instruct-q4_K_M"
        return "qwen2.5:14b-instruct-q4_K_M"`,
      },
      {
        name: "studio/pdf_pipeline.py",
        code: `def index_document_chunks(pdf_path: str, chunk_size: int = 512) -> list[str]:
    text = extract_clean_text(pdf_path)
    return [text[i:i + chunk_size] for i in range(0, len(text), chunk_size)]`,
      },
    ],
    repoHandle: "chalinduishara-ctrl/cortex-ai",
    repoUrl: "https://github.com/chalinduishara-ctrl",
  },
  {
    slug: "shadow-ai",
    indexCode: "03",
    title: "Shadow AI",
    subtitle: "Autonomous Agent & Context Memory",
    category: "AI & ML",
    status: "Shipped",
    year: "2026",
    impactHighlight: "Multi-Step Tool Execution",
    summary:
      "Autonomous neural assistant engineered with persistent context memory, incremental SSE code streaming, and modular tool execution connected to the AI Backend gateway.",
    architectureBreakdown:
      "Implements an autonomous planning loop with semantic context lookup, real-time markdown and code token parsing, and a clean TypeScript tool-calling contract.",
    commandPreview: 'shadow.agent.execute({ mode: "autonomous" })',
    techStack: ["TypeScript", "AI Agents", "SSE Streaming", "Automation"],
    metrics: [
      { label: "Execution", value: "Multi-Step Loop" },
      { label: "Delivery", value: "Streaming SSE" },
      { label: "Integration", value: "AI Backend" },
    ],
    diagramFlow: [
      { layer: "MEMORY", name: "Context Store", detail: "Semantic history lookup" },
      { layer: "PLANNER", name: "Shadow Agent", detail: "Multi-step reasoning loop" },
      { layer: "STREAM", name: "Token Parser", detail: "Incremental code chunks" },
      { layer: "TOOLS", name: "Action Bridge", detail: "System & web automation" },
    ],
    files: [
      {
        name: "core/shadow_agent.ts",
        code: `export class ShadowAgent {
  async execute({ prompt, mode = "autonomous" }: AgentInput) {
    const context = await this.memory.retrieveRelevant(prompt);
    return this.llmStream.generate({ prompt, context, mode });
  }
}`,
      },
    ],
    repoHandle: "chalinduishara-ctrl/shadow-ai",
    repoUrl: "https://github.com/chalinduishara-ctrl/shadow-ai",
  },
  {
    slug: "ai-backend",
    indexCode: "04",
    title: "AI Backend Engine",
    subtitle: "High-Concurrency Inference Gateway",
    category: "AI & ML",
    status: "Shipped",
    year: "2026",
    impactHighlight: "Zero-Lag Token Streaming",
    summary:
      "Scalable Node.js backend gateway handling Server-Sent Events (SSE) token streams, request queueing, prompt validation, and multi-model routing for cloud and local models.",
    architectureBreakdown:
      "Delivers Server-Sent Events (SSE) and WebSocket token streaming with request queueing, prompt sanitization, rate limiting, and a clean multi-model adapter layer.",
    commandPreview: 'streamInference(model: "shadow-v2", tokens: 4096)',
    techStack: ["Node.js", "SSE Streaming", "Microservices", "REST API"],
    metrics: [
      { label: "Transport", value: "SSE / WS" },
      { label: "Throughput", value: "Queued Worker Pool" },
      { label: "Routing", value: "Cloud + Local" },
    ],
    diagramFlow: [
      { layer: "INGRESS", name: "Rate Limiter", detail: "Prompt validation & guard" },
      { layer: "QUEUE", name: "Worker Pool", detail: "Async batch dispatch" },
      { layer: "ADAPTER", name: "Model Bridge", detail: "Cloud + local routing" },
      { layer: "EGRESS", name: "SSE Stream", detail: "Chunked token delivery" },
    ],
    files: [
      {
        name: "server/inference_stream.js",
        code: `export async function streamInference(req, res) {
  res.setHeader("Content-Type", "text/event-stream");
  for await (const token of modelEngine.stream(req.body.prompt)) {
    res.write(\`data: \${JSON.stringify({ token })}\\n\\n\`);
  }
  res.end();
}`,
      },
    ],
    repoHandle: "chalinduishara-ctrl/Ai-backend",
    repoUrl: "https://github.com/chalinduishara-ctrl/Ai-backend",
  },
  {
    slug: "nature-travels-backend",
    indexCode: "05",
    title: "Nature Travels API",
    subtitle: "Geospatial Travel REST API",
    category: "Backend & API",
    status: "Shipped",
    year: "2026",
    impactHighlight: "100+ Indexed Eco-Hubs",
    summary:
      "Production REST API powering Nature Travels — serving indexed provincial hub queries, authenticated steward profiles, and real-time community echo synchronization.",
    architectureBreakdown:
      "Provides indexed geospatial queries for nearby discovery, token-authenticated profile and bookmark sync, and community echo post metadata pipelines.",
    commandPreview: "POST /api/v1/hubs/sync -> 200 OK (14ms)",
    techStack: ["Node.js", "Express", "REST API", "MariaDB"],
    metrics: [
      { label: "Avg Query", value: "14ms Sync" },
      { label: "Contract", value: "REST v1" },
      { label: "Dataset", value: "100+ Hubs" },
    ],
    diagramFlow: [
      { layer: "AUTH", name: "Token Guard", detail: "Bearer session verification" },
      { layer: "ROUTER", name: "Hubs API", detail: "Province & category filter" },
      { layer: "QUERY", name: "Indexed Store", detail: "Geospatial radius lookup" },
      { layer: "SYNC", name: "Echo Feed", detail: "Real-time community posts" },
    ],
    files: [
      {
        name: "routes/hubs.controller.js",
        code: `router.get("/api/v1/hubs", async (req, res) => {
  const { region, category } = req.query;
  const hubs = await HubModel.find({ region, category }).lean();
  return res.status(200).json({ status: "OK", count: hubs.length, hubs });
});`,
      },
    ],
    repoHandle: "chalinduishara-ctrl/nature-travels-backend",
    repoUrl: "https://github.com/chalinduishara-ctrl/nature-travels-backend",
  },
  {
    slug: "core-backend-dashburd",
    indexCode: "06",
    title: "Core Backend & DashBurd",
    subtitle: "JWT Auth · Socket.io · Cloudflare R2",
    category: "Backend & API",
    status: "Shipped",
    year: "2025",
    impactHighlight: "Zero-Proxy R2 Media Pipeline",
    summary:
      "Modular Express + Socket.io backend service featuring role-based JWT rotation, low-latency room fanout, and presigned direct-to-object-storage R2 file uploads.",
    architectureBreakdown:
      "Follows a clean controller-service-repository layout with role-based JWT authentication, WebSocket room fanout, and zero-proxy binary uploads to Cloudflare R2.",
    commandPreview: "WS /socket.io -> 101 Switching Protocols (14ms)",
    techStack: ["Node.js", "Socket.io", "Express", "JWT", "Cloudflare R2"],
    metrics: [
      { label: "Security", value: "JWT Rotation" },
      { label: "Realtime", value: "Socket.io Rooms" },
      { label: "Deploy", value: "Railway Edge" },
    ],
    diagramFlow: [
      { layer: "UPGRADE", name: "JWT Gatekeeper", detail: "Token validation on connect" },
      { layer: "BROKER", name: "Socket.io Mesh", detail: "Room-scoped event fanout" },
      { layer: "ASSETS", name: "Presigned R2 URL", detail: "Zero-proxy binary stream" },
      { layer: "CLUSTER", name: "Express Core", detail: "Error & security middleware" },
    ],
    files: [
      {
        name: "src/server.js",
        code: `import express from "express";
import { verifyJwtMiddleware } from "./middleware/auth.js";

const app = express();
app.use(express.json());
app.use("/api/secure", verifyJwtMiddleware);
app.listen(8080, () => console.log("[CORE] Cluster Ready on :8080"));`,
      },
    ],
    repoHandle: "chalinduishara-ctrl/backend",
    repoUrl: "https://github.com/chalinduishara-ctrl/backend",
  },
  {
    slug: "system-resource-monitor",
    indexCode: "07",
    title: "System Resource Monitor",
    subtitle: "Low-Overhead OS Telemetry Utility",
    category: "Cybersecurity & Systems",
    status: "Shipped",
    year: "2025",
    impactHighlight: "Per-Core Hardware Diagnostics",
    summary:
      "Lightweight diagnostic monitor sampling per-core CPU frequency, RAM/swap headroom, and disk I/O throughput in real time without burdening host workloads.",
    architectureBreakdown:
      "Uses low-overhead OS sampling to surface per-core CPU load averages, memory allocation deltas, disk I/O throughput, and process-level anomaly spikes.",
    commandPreview: "monitor.watch({ cpu: true, memory: true, fps: 60 })",
    techStack: ["Python", "Node.js", "OS Telemetry", "Linux"],
    metrics: [
      { label: "Sampling", value: "Low-Overhead" },
      { label: "Refresh", value: "60 Hz Loop" },
      { label: "Scope", value: "CPU / RAM / I/O" },
    ],
    diagramFlow: [
      { layer: "PROBE", name: "OS Collector", detail: "Per-core CPU & RAM read" },
      { layer: "DELTA", name: "Throughput Calc", detail: "Disk & network I/O diff" },
      { layer: "GUARD", name: "Spike Detector", detail: "Process anomaly alerts" },
      { layer: "VIEW", name: "Live Telemetry", detail: "Real-time hardware gauges" },
    ],
    files: [
      {
        name: "telemetry/cpu_watcher.js",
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
    repoHandle: "chalinduishara-ctrl/System-Resource-Monitor",
    repoUrl: "https://github.com/chalinduishara-ctrl/System-Resource-Monitor",
  },
  {
    slug: "isha-cleaner-esports-godmode",
    indexCode: "08",
    title: "Isha Cleaner & God-Mode",
    subtitle: "Windows Internals & Registry Suite",
    category: "Cybersecurity & Systems",
    status: "v4.0 Stable",
    year: "2025",
    impactHighlight: "Deterministic Hive Backup",
    summary:
      "Automated OS deep-cleanup and Windows internals tuning utility (v2.4 & v4.0) with pre-flight Registry backups, safe temp-cache sweeping, and DPC timer calibration.",
    architectureBreakdown:
      "Combines safe recursive temp-cache purging with Windows kernel timer resolution, MMCSS priorities, and pre-flight Registry hive snapshots for deterministic rollback.",
    commandPreview: "cleaner.purgeCache({ deepScan: true, registryBackup: true })",
    techStack: ["Python", "Windows Registry", "PowerShell", "Kali Linux"],
    metrics: [
      { label: "Releases", value: "v2.4 & v4.0" },
      { label: "Rollback", value: "Auto-Snapshot" },
      { label: "Focus", value: "Cache & DPC" },
    ],
    diagramFlow: [
      { layer: "SNAPSHOT", name: "RegBack Guard", detail: "Pre-flight hive backup" },
      { layer: "SCAN", name: "Cache Auditor", detail: "Orphaned temp & log sweep" },
      { layer: "TUNE", name: "Scheduler Patch", detail: "MMCSS & I/O priority" },
      { layer: "VERIFY", name: "Telemetry Check", detail: "Storage & latency delta" },
    ],
    files: [
      {
        name: "cleaner/deep_purge.js",
        code: `export async function purgeSystemCache({ deepScan = true }) {
  const targets = await scanTempDirectories({ deepScan });
  const freedBytes = await safelyRemoveTargets(targets);
  return { status: "CLEANED", freedMB: (freedBytes / 1048576).toFixed(2) };
}`,
      },
    ],
    repoHandle: "chalinduishara-ctrl/isha_cleaner",
    repoUrl: "https://github.com/chalinduishara-ctrl/isha_cleaner",
  },
];

export const HUB_3D_CARDS: HubCardItem[] = [
  {
    id: "flutter",
    index: "01",
    tag: "VisioNEX 2nd Runner Up",
    title: "Nature Travels App",
    subtitle: "Flutter · Dart · 100+ Hubs",
    summary:
      "VisioNEX 2026 2nd Runner Up Flutter ecosystem connecting 100+ Sri Lanka nature hubs, interactive map spots, and Cloudflare R2 media sync.",
    metrics: [
      { label: "MODULES", value: "11+ Dart Files" },
      { label: "AWARD", value: "2nd Runner Up" },
    ],
    projectSlug: "nature-travels-heritage-guard",
  },
  {
    id: "cortex",
    index: "02",
    tag: "Local AI Engineering",
    title: "Cortex AI (NetroCortex)",
    subtitle: "Qwen 32B · QLoRA 4-Bit",
    summary:
      "100% local-first AI workspace uniting multi-model semantic routing, PDF knowledge studio, and PySide6/Flet IDE integration.",
    metrics: [
      { label: "QUANTIZATION", value: "4-Bit NF4" },
      { label: "PRIVACY", value: "Zero Cloud" },
    ],
    projectSlug: "cortex-ai-netrocortex",
  },
  {
    id: "shadow",
    index: "03",
    tag: "Autonomous Agents",
    title: "Shadow AI & Gateway",
    subtitle: "TypeScript · SSE Streaming",
    summary:
      "Context-aware autonomous assistant paired with a scalable Node.js SSE inference server for zero-lag token delivery.",
    metrics: [
      { label: "AGENT", value: "Multi-Step" },
      { label: "TRANSPORT", value: "SSE / WS" },
    ],
    projectSlug: "shadow-ai",
  },
  {
    id: "backend-apis",
    index: "04",
    tag: "Backend Architecture",
    title: "Enterprise REST & WS",
    subtitle: "Node.js · JWT · MariaDB",
    summary:
      "Production backend infrastructure featuring JWT rotation, Socket.io real-time rooms, indexed geospatial queries, and R2 presigned uploads.",
    metrics: [
      { label: "QUERY", value: "14ms Avg" },
      { label: "STORAGE", value: "Cloudflare R2" },
    ],
    projectSlug: "core-backend-dashburd",
  },
  {
    id: "system-tools",
    index: "05",
    tag: "System Internals",
    title: "Monitor & Isha Cleaner",
    subtitle: "Hardware Telemetry · Windows",
    summary:
      "Real-time per-core CPU/RAM telemetry monitor and Windows Registry deep-clean suite with pre-flight rollback protection.",
    metrics: [
      { label: "UTILITIES", value: "Monitor + v4.0" },
      { label: "SAFETY", value: "Auto-Snapshot" },
    ],
    projectSlug: "isha-cleaner-esports-godmode",
  },
  {
    id: "connect",
    index: "06",
    tag: "Hire & Collaborate",
    title: "Engineering Readiness",
    subtitle: "Sri Lanka · Remote Ready",
    summary:
      "Available for software engineering roles, Flutter/full-stack product builds, and AI architecture collaborations.",
    metrics: [
      { label: "WHATSAPP", value: "+94 77 424 5641" },
      { label: "EMAIL", value: "Direct Reply" },
    ],
    targetSection: "contact",
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: "Python & Local LLMs",
    category: "AI & Inference",
    tier: "Production",
    context: "Ollama orchestration, QLoRA 4-bit fine-tuning (Qwen 32B/14B), PDF RAG pipelines in Cortex AI.",
    projectSlug: "cortex-ai-netrocortex",
  },
  {
    name: "Flutter & Dart",
    category: "Mobile Systems",
    tier: "Production",
    context: "VisioNEX 2026 2nd Runner Up app (Nature Travels) backed by Firebase Auth, R2, and MariaDB.",
    projectSlug: "nature-travels-heritage-guard",
  },
  {
    name: "TypeScript & React 19",
    category: "Frontend Architecture",
    tier: "Production",
    context: "Strict TypeScript web apps, Three.js / WebGL scenes, and autonomous agent interfaces.",
    projectSlug: "shadow-ai",
  },
  {
    name: "Node.js, Express & Socket.io",
    category: "Backend & APIs",
    tier: "Production",
    context: "JWT authentication, SSE AI streaming gateways, and real-time WebSocket room services.",
    projectSlug: "core-backend-dashburd",
  },
  {
    name: "MariaDB & Cloudflare R2",
    category: "Data & Object Storage",
    tier: "Production",
    context: "Indexed geospatial REST schemas and presigned zero-egress binary media uploads.",
    projectSlug: "nature-travels-backend",
  },
  {
    name: "Kali Linux, Zorin & Docker",
    category: "OS & DevOps",
    tier: "Daily Driver",
    context: "Hardened Linux daily workflows, reproducible containers, Git internals, and diagnostics.",
    projectSlug: "system-resource-monitor",
  },
  {
    name: "Windows Registry & DPC",
    category: "System Internals",
    tier: "Specialist",
    context: "Kernel timer calibration, MMCSS scheduler tuning, and deterministic hive snapshot rollback.",
    projectSlug: "isha-cleaner-esports-godmode",
  },
  {
    name: "Combined Maths & Physics",
    category: "Analytical Foundation",
    tier: "A/L Stream",
    context: "Linear algebra, vector calculus, mechanics, and algorithmic problem solving (Maths Club President).",
  },
];

export const CAPABILITY_DOMAINS: Record<string, CapabilityProofItem[]> = {
  "Full-Stack & APIs": [
    {
      name: "React 19, TypeScript & Tailwind CSS",
      tier: "Production",
      evidence: "Interactive UI systems, 3D WebGL viewports, strict typing",
      projectSlug: "shadow-ai",
    },
    {
      name: "Node.js, Express & REST API Design",
      tier: "Production",
      evidence: "Nature Travels API (14ms indexed queries) & AI Backend",
      projectSlug: "nature-travels-backend",
    },
    {
      name: "Socket.io & JWT Role Authentication",
      tier: "Production",
      evidence: "Core Backend & DashBurd room fanout engine",
      projectSlug: "core-backend-dashburd",
    },
    {
      name: "MariaDB & Cloudflare R2 Storage",
      tier: "Production",
      evidence: "Geospatial schemas & presigned zero-egress uploads",
      projectSlug: "nature-travels-heritage-guard",
    },
  ],
  "Mobile & Graphics": [
    {
      name: "Flutter & Dart State Architecture",
      tier: "Production",
      evidence: "VisioNEX 2026 2nd Runner Up Nature Travels (11+ Dart modules)",
      projectSlug: "nature-travels-heritage-guard",
    },
    {
      name: "Three.js, WebGL2 & Custom Shaders",
      tier: "Core",
      evidence: "PBR 3D studio scene + WebGPU/GLSL tensor canvas",
      projectSlug: "shadow-ai",
    },
    {
      name: "Firebase Auth & Offline Caching",
      tier: "Production",
      evidence: "Mobile session verification & resilient field sync",
      projectSlug: "nature-travels-heritage-guard",
    },
    {
      name: "PySide6 & Flet Desktop UIs",
      tier: "Core",
      evidence: "Native Python studio shell for Cortex AI",
      projectSlug: "cortex-ai-netrocortex",
    },
  ],
  "AI & Local LLMs": [
    {
      name: "Ollama & QLoRA 4-Bit (Qwen 32B/14B)",
      tier: "Production",
      evidence: "100% local multi-model routing in Cortex AI",
      projectSlug: "cortex-ai-netrocortex",
    },
    {
      name: "Autonomous Tool-Calling Agents",
      tier: "Production",
      evidence: "Context memory & planning workflows in Shadow AI",
      projectSlug: "shadow-ai",
    },
    {
      name: "Server-Sent Events (SSE) Streaming",
      tier: "Production",
      evidence: "Low-latency chunked LLM token delivery in AI Backend",
      projectSlug: "ai-backend",
    },
    {
      name: "Semantic Document Chunking & RAG",
      tier: "Core",
      evidence: "Local PDF & codebase indexer in Cortex Studio",
      projectSlug: "cortex-ai-netrocortex",
    },
  ],
  "Systems & Linux": [
    {
      name: "Kali Linux, Zorin OS & Shell Tooling",
      tier: "Specialist",
      evidence: "Daily-driver OS workflows & hardware diagnostics",
      projectSlug: "system-resource-monitor",
    },
    {
      name: "Per-Core OS Telemetry & Node OS APIs",
      tier: "Core",
      evidence: "System Resource Monitor 60Hz sampling utility",
      projectSlug: "system-resource-monitor",
    },
    {
      name: "Windows Registry & DPC Calibration",
      tier: "Specialist",
      evidence: "Isha Cleaner v4.0 with automated hive rollback",
      projectSlug: "isha-cleaner-esports-godmode",
    },
    {
      name: "Docker Containers & Git Internals",
      tier: "Core",
      evidence: "Reproducible service builds across 8+ repositories",
      projectSlug: "core-backend-dashburd",
    },
  ],
};

export const TIMELINE: TimelineItem[] = [
  {
    year: "2026",
    title: "2nd Runner Up — VisioNEX Hackathon",
    organization: "Informatics Institute of Technology (IIT)",
    category: "National Podium",
    description:
      "Led engineering of Nature Travels (Heritage Guard), earning 2nd Runner Up at IIT with a complete Flutter, Firebase Auth, Cloudflare R2, and MariaDB system.",
  },
  {
    year: "2025 — 2026",
    title: "Lead Architect — Cortex AI & Shadow AI",
    organization: "Independent AI & Backend Research",
    category: "AI Systems",
    description:
      "Designed local multi-model routing workspaces running Qwen 32B/14B via 4-bit QLoRA quantization alongside Shadow AI agents and an SSE inference gateway.",
  },
  {
    year: "2025",
    title: "President of Maths Club & School Prefect",
    organization: "Saranath National College",
    category: "Leadership",
    description:
      "Appointed School Prefect and elected President of the Mathematics Club while pursuing GCE A/L Combined Maths, Physics, and ICT.",
  },
  {
    year: "2027 Target",
    title: "B.Sc. Engineering — Computer Science & Engineering",
    organization: "University of Moratuwa",
    category: "Academic Goal",
    description:
      "Advancing mathematical rigor, distributed systems engineering, and AI architecture toward CSE / Artificial Intelligence specialization.",
  },
];
