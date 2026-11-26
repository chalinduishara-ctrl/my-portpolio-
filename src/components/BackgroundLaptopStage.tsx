import { useEffect, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Award, Bot, Code2, FolderGit2, Terminal } from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolioData";
import { synapticBridge } from "../core/synapticReconciler";
import type { IntroPhase } from "./WelcomeCinemaOverlay";

interface KeyDef {
  label: string;
  flex?: number;
  align?: "left" | "right" | "center";
}

const KEYBOARD_ROWS: KeyDef[][] = [
  [
    { label: "esc", flex: 1.45, align: "left" },
    { label: "F1" },
    { label: "F2" },
    { label: "F3" },
    { label: "F4" },
    { label: "F5" },
    { label: "F6" },
    { label: "F7" },
    { label: "F8" },
    { label: "F9" },
    { label: "F10" },
    { label: "F11" },
    { label: "F12" },
    { label: "○", flex: 1.15 },
  ],
  [
    { label: "~" },
    { label: "1" },
    { label: "2" },
    { label: "3" },
    { label: "4" },
    { label: "5" },
    { label: "6" },
    { label: "7" },
    { label: "8" },
    { label: "9" },
    { label: "0" },
    { label: "-" },
    { label: "=" },
    { label: "del", flex: 1.55, align: "right" },
  ],
  [
    { label: "tab", flex: 1.45, align: "left" },
    { label: "Q" },
    { label: "W" },
    { label: "E" },
    { label: "R" },
    { label: "T" },
    { label: "Y" },
    { label: "U" },
    { label: "I" },
    { label: "O" },
    { label: "P" },
    { label: "[" },
    { label: "]" },
    { label: "\\", flex: 1.1 },
  ],
  [
    { label: "caps", flex: 1.7, align: "left" },
    { label: "A" },
    { label: "S" },
    { label: "D" },
    { label: "F" },
    { label: "G" },
    { label: "H" },
    { label: "J" },
    { label: "K" },
    { label: "L" },
    { label: ";" },
    { label: "'" },
    { label: "return", flex: 1.85, align: "right" },
  ],
  [
    { label: "shift", flex: 2.15, align: "left" },
    { label: "Z" },
    { label: "X" },
    { label: "C" },
    { label: "V" },
    { label: "B" },
    { label: "N" },
    { label: "M" },
    { label: "," },
    { label: "." },
    { label: "/" },
    { label: "shift", flex: 2.25, align: "right" },
  ],
  [
    { label: "fn" },
    { label: "ctrl" },
    { label: "opt" },
    { label: "cmd", flex: 1.35 },
    { label: "", flex: 5.2 },
    { label: "cmd", flex: 1.35 },
    { label: "opt" },
    { label: "◀" },
    { label: "▲▼" },
    { label: "▶" },
  ],
];

const CHAPTER_SCREEN_META: Record<
  string,
  { badge: string; headline: string; subline: string; cmd: string }
> = {
  welcome: {
    badge: "System Ready · Full-Stack & Local AI",
    headline: PROFILE.shortName,
    subline:
      "Shipping Flutter ecosystems, real-time Node.js/MariaDB APIs, and offline Qwen 32B AI workstations.",
    cmd: "studio boot --target=portfolio-2026 --status=ready",
  },
  hero: {
    badge: "Candidate Overview · VisioNEX 1st Place",
    headline: "Full-Stack & Applied AI",
    subline:
      "Production mobile commerce, multi-database backends, and quantized local inference.",
    cmd: "ishara --profile=fullstack --availability=open",
  },
  projects: {
    badge: `${PROJECTS.length} Production Repositories`,
    headline: "Nature Travels · Cortex AI · Bus Finder",
    subline:
      "End-to-end shipped apps spanning Flutter, Node.js, MariaDB, Cloudflare R2, and Next.js.",
    cmd: "git log --oneline --production --all",
  },
  about: {
    badge: "Systems Craft · Architectural Matrix",
    headline: "Sub-100ms APIs & Offline AI",
    subline:
      "Designed for reliability across constrained networks, Linux workstations, and cloud edge.",
    cmd: "benchmark --api=mariadb --inference=qwen-32b",
  },
  "three-lab": {
    badge: "Interactive 3D Lab · Spatial Hub",
    headline: "Orbital Systems Architecture",
    subline:
      "Hardware-accelerated 3D systems hub and interactive production repository inspection.",
    cmd: "studio --scene=systems-hub --orbit=active",
  },
  skills: {
    badge: "Stack & Domain Proof Matrix",
    headline: "Mobile · Backend · Local LLMs",
    subline:
      "Verified production delivery from competition podiums to multi-platform deployments.",
    cmd: "skills --verify --stack=flutter,node,python",
  },
  timeline: {
    badge: "Engineering Journey · 2022–2026",
    headline: "Shipped Systems & Milestones",
    subline:
      "Continuous progression across mobile commerce, security engineering, and local AI.",
    cmd: "git log --reverse --stat --milestones",
  },
  contact: {
    badge: "Direct Dispatch · Colombo / Remote",
    headline: "Available for Engineering Roles",
    subline:
      "Open to Full-Stack, Flutter Mobile, and Applied AI engineering teams.",
    cmd: "mail chalinduishara@gmail.com --subject=Role",
  },
};

function clamp01(n: number) {
  return Math.max(0.08, Math.min(0.32, n));
}

/**
 * BackgroundLaptopStage
 * Persistent full-site 3D extruded aluminum workstation rendered behind all
 * sections. Starts closed at the top of the crisp white studio canvas, opens
 * realistically with weighted hinge physics during the welcome scroll, and
 * gracefully orbits through architectural angles across the entire portfolio.
 */
export function BackgroundLaptopStage({
  introPhase = "done",
  introRunKey = 0,
}: {
  introPhase?: IntroPhase;
  introRunKey?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [welcomeEnd, setWelcomeEnd] = useState(0.18);
  const [activeSection, setActiveSection] = useState<string>("welcome");
  const [lidIsOpen, setLidIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 92,
    damping: 24,
    mass: 0.65,
  });

  // Smooth cursor parallax for realistic studio camera response
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 75, damping: 24 });
  const mouseY = useSpring(rawMouseY, { stiffness: 75, damping: 24 });

  // Intro 360° Turntable & Lid-Peek Choreography Deltas (additive over resting scroll values)
  const introDeltaYawY = useMotionValue(0);
  const introDeltaPitchX = useMotionValue(0);
  const introDeltaRollZ = useMotionValue(0);
  const introDeltaLidX = useMotionValue(0);
  const introDeltaRigY = useMotionValue(0);
  const introScaleMult = useMotionValue(1);
  const introBootPower = useMotionValue(0);

  // Measure the exact ratio of the #welcome scroll runway vs full document scroll & viewport width
  useEffect(() => {
    const measure = () => {
      setIsMobile(window.innerWidth < 640);
      const welcomeEl = document.getElementById("welcome");
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (welcomeEl) {
        const welcomeRunway = Math.max(
          window.innerHeight * 0.65,
          welcomeEl.offsetHeight - window.innerHeight * 0.45
        );
        setWelcomeEnd(clamp01(welcomeRunway / maxScroll));
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Track cursor for subtle camera orbit + specular light shift
  useEffect(() => {
    if (prefersReducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      rawMouseX.set(nx);
      rawMouseY.set(ny);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [prefersReducedMotion, rawMouseX, rawMouseY]);

  // Sync live laptop screen chapter state infrequently on section change
  useEffect(() => {
    const unsub = synapticBridge.subscribe(() => {
      const next = synapticBridge.getSnapshot().activeSection;
      setActiveSection((prev) => (prev === next ? prev : next));
    });
    return () => unsub();
  }, []);

  // Track whether lid has passed opening threshold for camera LED dot
  useEffect(() => {
    const syncLed = () => {
      setLidIsOpen(
        Boolean(
          prefersReducedMotion ||
            smoothScroll.get() >= welcomeEnd * 0.25 ||
            introDeltaLidX.get() > 14
        )
      );
    };
    const unsub1 = smoothScroll.on("change", syncLed);
    const unsub2 = introDeltaLidX.on("change", syncLed);
    return () => {
      unsub1();
      unsub2();
    };
  }, [smoothScroll, introDeltaLidX, welcomeEnd, prefersReducedMotion]);

  // Keynote 3.85s studio reveal on the live 3D laptop: razor-thin horizon rise -> camera swoop & lid open/boot -> slow magnetic close into #welcome
  useEffect(() => {
    if (prefersReducedMotion || introPhase === "done") {
      introDeltaYawY.set(0);
      introDeltaPitchX.set(0);
      introDeltaRollZ.set(0);
      introDeltaLidX.set(0);
      introDeltaRigY.set(0);
      introScaleMult.set(1);
      introBootPower.set(0);
      return;
    }

    if (introPhase === "playing") {
      introDeltaYawY.set(-24);
      introDeltaPitchX.set(14);
      introDeltaRollZ.set(-2);
      introDeltaLidX.set(0);
      introDeltaRigY.set(18);
      introScaleMult.set(0.86);
      introBootPower.set(0);

      // Total keynote reveal: 3.85s
      // 0.00 -> 0.22 (0.85s): Sleek horizon-profile closed silhouette hovers in + catches rim light
      // 0.22 -> 0.56 (1.30s): Camera swoops overhead while lid opens smoothly (+98°) & OLED/keyboard ignite
      // 0.56 -> 1.00 (1.70s): Slow, poised magnetic close & settle directly into resting #welcome view
      const total = 3.85;
      const controls = [
        animate(introDeltaYawY, [-24, -18, 16, 0], {
          duration: total,
          times: [0, 0.22, 0.58, 1],
          ease: ["easeOut", "easeInOut", [0.22, 1, 0.36, 1]],
        }),
        animate(introDeltaLidX, [0, 0, 98, 94, 0], {
          duration: total,
          times: [0, 0.2, 0.48, 0.62, 1],
          ease: ["linear", [0.22, 1, 0.36, 1], "linear", [0.42, 0, 0.16, 1]],
        }),
        animate(introDeltaPitchX, [14, 10, -12, -8, 0], {
          duration: total,
          times: [0, 0.2, 0.5, 0.72, 1],
          ease: "easeInOut",
        }),
        animate(introDeltaRollZ, [-2, -1.5, 2, 0], {
          duration: total,
          times: [0, 0.22, 0.6, 1],
          ease: "easeInOut",
        }),
        animate(introDeltaRigY, [18, 8, 34, 28, 0], {
          duration: total,
          times: [0, 0.22, 0.5, 0.68, 1],
          ease: "easeInOut",
        }),
        animate(introScaleMult, [0.86, 0.98, 1.06, 1.04, 1], {
          duration: total,
          times: [0, 0.22, 0.5, 0.72, 1],
          ease: "easeInOut",
        }),
        animate(introBootPower, [0, 0, 1, 1, 0.28, 0], {
          duration: total,
          times: [0, 0.24, 0.44, 0.66, 0.86, 1],
          ease: "easeInOut",
        }),
      ];

      return () => {
        controls.forEach((c) => c.stop());
      };
    }

    if (introPhase === "connecting") {
      const easeOut = [0.22, 1, 0.36, 1] as const;
      const controls = [
        animate(introDeltaYawY, 0, { duration: 0.75, ease: easeOut }),
        animate(introDeltaPitchX, 0, { duration: 0.75, ease: easeOut }),
        animate(introDeltaRollZ, 0, { duration: 0.75, ease: easeOut }),
        animate(introDeltaLidX, 0, { duration: 0.75, ease: easeOut }),
        animate(introDeltaRigY, 0, { duration: 0.75, ease: easeOut }),
        animate(introScaleMult, 1, { duration: 0.75, ease: easeOut }),
        animate(introBootPower, 0, { duration: 0.45, ease: "easeOut" }),
      ];
      return () => {
        controls.forEach((c) => c.stop());
      };
    }
  }, [
    introPhase,
    introRunKey,
    prefersReducedMotion,
    introDeltaYawY,
    introDeltaPitchX,
    introDeltaRollZ,
    introDeltaLidX,
    introDeltaRigY,
    introScaleMult,
    introBootPower,
  ]);

  // Normalized milestones calibrated to welcomeEnd -> 1.0
  const w08 = welcomeEnd * 0.08;
  const w24 = welcomeEnd * 0.26;
  const w78 = welcomeEnd * 0.78;
  const w95 = welcomeEnd * 0.96;
  const m1 = Math.min(0.95, w95 + (1 - w95) * 0.16);
  const m2 = Math.min(0.96, w95 + (1 - w95) * 0.36);
  const m3 = Math.min(0.97, w95 + (1 - w95) * 0.56);
  const m4 = Math.min(0.98, w95 + (1 - w95) * 0.74);
  const m5 = Math.min(0.99, w95 + (1 - w95) * 0.88);

  // Lid hinge angle: -178.5deg (physically shut flush) -> -74deg (ergonomic 106deg open) + intro peek delta
  const scrollLidRotateX = useTransform(
    smoothScroll,
    [0, w08, w24, w78, m2, m4, 1],
    prefersReducedMotion
      ? [-75, -75, -75, -75, -75, -75, -75]
      : [-178.5, -172, -138, -74, -72, -76, -78]
  );
  const lidRotateX = useTransform(
    [scrollLidRotateX, introDeltaLidX],
    ([base, delta]: number[]) => base + delta
  );

  // Entire chassis horizontal pitch (desk plane angle) + cursor pitch + intro showcase delta
  const scrollPitchX = useTransform(
    smoothScroll,
    [0, w08, w78, m1, m2, m3, m4, m5, 1],
    prefersReducedMotion
      ? [60, 60, 60, 60, 60, 60, 60, 60, 60]
      : [65, 64, 59, 58, 63, 66, 57, 61, 59]
  );
  const chassisPitchX = useTransform(
    [scrollPitchX, mouseY, introDeltaPitchX],
    ([base, my, delta]: number[]) =>
      base + (prefersReducedMotion ? 0 : my * -2.6) + delta
  );

  // Smooth orbital yaw across the entire page + cursor parallax + 360° intro turntable delta
  const scrollYawY = useTransform(
    smoothScroll,
    [0, w08, w78, m1, m2, m3, m4, m5, 1],
    prefersReducedMotion
      ? [0, 0, 0, 0, 0, 0, 0, 0, 0]
      : [-15, -13, 8, -18, 17, -14, 24, -15, 0]
  );
  const rigRotateY = useTransform(
    [scrollYawY, mouseX, introDeltaYawY],
    ([base, mx, delta]: number[]) =>
      base + (prefersReducedMotion ? 0 : mx * 5.2) + delta
  );

  // Subtle roll tilt for realistic 3-axis camera feel + intro banking delta
  const scrollRotateZ = useTransform(
    smoothScroll,
    [0, w78, m1, m2, m3, m4, 1],
    prefersReducedMotion ? [0, 0, 0, 0, 0, 0, 0] : [-1.8, 0.8, -1.6, 1.8, -1.2, 2.2, 0]
  );
  const rigRotateZ = useTransform(
    [scrollRotateZ, introDeltaRollZ],
    ([base, delta]: number[]) => base + delta
  );

  // Screen-space horizontal sweep so laptop weaves cleanly behind sections (dampened on mobile)
  const rigXPercent = useTransform(
    smoothScroll,
    [0, w78, m1, m2, m3, m4, m5, 1],
    prefersReducedMotion
      ? ["0%", "0%", "0%", "0%", "0%", "0%", "0%", "0%"]
      : isMobile
        ? ["0%", "0%", "3%", "-3%", "2%", "-2%", "1%", "0%"]
        : ["0%", "0%", "11%", "-10%", "8%", "-8%", "6%", "0%"]
  );

  // Vertical compensation: shifts down smoothly as lid rises + intro levitation delta
  const scrollRigY = useTransform(
    smoothScroll,
    [0, w08, w78, m2, m4, 1],
    prefersReducedMotion ? [64, 64, 64, 64, 64, 64] : [-16, -12, 74, 56, 66, 62]
  );
  const rigY = useTransform(
    [scrollRigY, introDeltaRigY],
    ([base, delta]: number[]) => base + delta
  );

  // Scale choreography: crisp centerpiece on arrival -> balanced background scale down-page + intro zoom
  const scrollRigScale = useTransform(
    smoothScroll,
    [0, w78, m1, m3, 1],
    prefersReducedMotion ? [0.95, 0.95, 0.95, 0.95, 0.95] : [0.96, 1.03, 0.92, 0.88, 0.94]
  );
  const rigScale = useTransform(
    [scrollRigScale, introScaleMult],
    ([base, mult]: number[]) => base * mult
  );

  // Stay vivid and colorful across the entire site behind frosted tinted windows
  const stageOpacity = useTransform(
    smoothScroll,
    [0, w78, w95, m1, m4, 1],
    [1, 0.98, 0.9, 0.86, 0.86, 0.92]
  );

  // OLED screen boot illumination + keyboard backlight + deck bounce light (active during scroll OR intro lid-peek)
  const scrollScreenPower = useTransform(
    smoothScroll,
    [0, welcomeEnd * 0.22, welcomeEnd * 0.6],
    prefersReducedMotion ? [1, 1, 1] : [0, 0.45, 1]
  );
  const screenPower = useTransform(
    [scrollScreenPower, introBootPower],
    ([s, b]: number[]) => Math.max(s, b)
  );
  const scrollKeyboardGlow = useTransform(
    smoothScroll,
    [welcomeEnd * 0.2, welcomeEnd * 0.65],
    prefersReducedMotion ? [0.85, 0.85] : [0, 0.85]
  );
  const keyboardGlowOpacity = useTransform(
    [scrollKeyboardGlow, introBootPower],
    ([s, b]: number[]) => Math.max(s, b * 0.95)
  );
  const scrollDeckBounce = useTransform(
    smoothScroll,
    [welcomeEnd * 0.28, welcomeEnd * 0.72],
    prefersReducedMotion ? [0.55, 0.55] : [0, 0.6]
  );
  const deckBounceOpacity = useTransform(
    [scrollDeckBounce, introBootPower],
    ([s, b]: number[]) => Math.max(s, b * 0.7)
  );

  // Glass specular reflection sweep across display & lid
  const glassSweepX = useTransform(
    smoothScroll,
    [welcomeEnd * 0.16, welcomeEnd * 0.88, 1],
    ["-55%", "95%", "135%"]
  );

  // Ground contact shadow dynamics
  const shadowScale = useTransform(
    smoothScroll,
    [0, w78, m2, 1],
    [0.9, 1.08, 1.02, 1.05]
  );
  const shadowOpacity = useTransform(
    smoothScroll,
    [0, w78, w95, 1],
    [0.24, 0.34, 0.2, 0.24]
  );

  const screenMeta =
    CHAPTER_SCREEN_META[activeSection] ?? CHAPTER_SCREEN_META.welcome;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[1] flex items-center justify-center overflow-hidden select-none"
    >
      {/* 3D Camera Perspective Stage */}
      <motion.div
        style={{
          opacity: stageOpacity,
          x: rigXPercent,
          y: rigY,
          scale: rigScale,
          perspective: "1850px",
          perspectiveOrigin: "50% 42%",
        }}
        className="relative flex w-full max-w-[780px] items-center justify-center will-change-transform"
      >
        {/* Realistic Two-Stage Studio Floor Contact Shadow */}
        <motion.div
          style={{ scale: shadowScale, opacity: shadowOpacity }}
          className="pointer-events-none absolute top-[54%] h-24 w-[82%] max-w-[580px] rounded-[100%] bg-[radial-gradient(closest-side,rgba(15,23,42,0.48),rgba(15,23,42,0.14)_56%,transparent_100%)] blur-2xl"
        />

        {/* Unified 3-Axis Laptop Chassis Rig */}
        <motion.div
          style={{
            rotateX: chassisPitchX,
            rotateY: rigRotateY,
            rotateZ: rigRotateZ,
            transformStyle: "preserve-3d",
          }}
          className="relative w-[min(78vw,270px)] xs:w-[310px] sm:w-[440px] md:w-[520px] lg:w-[600px] xl:w-[640px] will-change-transform"
        >
          {/* ============================================================== */}
          {/* 1. DISPLAY LID ASSEMBLY (Anchored at rear hinge edge: bottom 100%) */}
          {/* ============================================================== */}
          <motion.div
            style={{
              rotateX: lidRotateX,
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
            }}
            className="absolute bottom-full left-0 z-30 aspect-[16/10.3] w-full will-change-transform"
          >
            {/* OUTER ANODIZED ALUMINUM SHELL (Visible when closed: -178.5deg + 180deg = upright!) */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg) translateZ(2px)",
              }}
              className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[18px] border border-slate-400/80 bg-gradient-to-br from-[#F1F5F9] via-[#DCE4EE] to-[#B8C4D4] p-5 shadow-[0_22px_50px_rgba(15,23,42,0.22),inset_0_1px_1px_rgba(255,255,255,0.95)]"
            >
              {/* Brushed CNC anisotropic studio reflection */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(255,255,255,0.86)_0%,rgba(255,255,255,0.18)_36%,transparent_54%,rgba(100,116,139,0.28)_100%)]" />
              {/* Arrival & Connect Metallic Lid Specular Sweeps */}
              {!prefersReducedMotion && introPhase === "playing" && (
                <motion.div
                  key={`play-gleam-${introRunKey}`}
                  initial={{ x: "-130%", opacity: 0.9 }}
                  animate={{ x: "210%", opacity: 0 }}
                  transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute inset-y-0 w-24 -skew-x-18 bg-gradient-to-r from-transparent via-white/95 to-transparent"
                />
              )}
              {!prefersReducedMotion && introPhase === "connecting" && (
                <motion.div
                  initial={{ x: "-130%", opacity: 0.9 }}
                  animate={{ x: "210%", opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute inset-y-0 w-24 -skew-x-18 bg-gradient-to-r from-transparent via-white/95 to-transparent"
                />
              )}
              {/* Subtle micro-chamfer inner perimeter ring */}
              <div className="pointer-events-none absolute inset-[3px] rounded-[15px] border border-white/75" />

              {/* Rear Hinge Trim Bar (sits at top when closed & inverted) */}
              <div className="relative z-10 flex w-full items-center justify-between px-4">
                <span className="h-[2px] w-12 rounded-full bg-slate-500/45" />
                <span className="font-mono text-[8px] font-semibold tracking-[0.22em] text-slate-600 uppercase">
                  Workstation Pro
                </span>
                <span className="h-[2px] w-12 rounded-full bg-slate-500/45" />
              </div>

              {/* Mirror-Chrome Precision IK Emblem with subtle teal chamfer ring */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-400/65 bg-gradient-to-b from-white via-slate-100 to-slate-300 shadow-[0_8px_22px_rgba(15,23,42,0.16),0_0_0_1px_rgba(13,148,136,0.18),inset_0_1px_1px_rgba(255,255,255,1)] sm:h-16 sm:w-16">
                  <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                    IK
                  </span>
                </div>
                <span className="font-mono text-[9px] font-semibold tracking-[0.26em] text-slate-700 uppercase">
                  Ishara Kalahansa
                </span>
              </div>

              {/* Front Finger-Scoop Lip Indicator */}
              <div className="relative z-10 flex flex-col items-center gap-1">
                <span className="h-1 w-14 rounded-full bg-slate-400/60" />
                <span className="font-mono text-[8px] tracking-widest text-slate-500 uppercase">
                  Scroll to unlatch
                </span>
              </div>
            </div>

            {/* 3D LID SLIM ALUMINUM EDGE WALLS (gives lid real physical thickness at 3/4 & 360° yaw) */}
            <div
              style={{
                transformOrigin: "left center",
                transform: "rotateY(90deg) translateZ(0px)",
              }}
              className="absolute inset-y-[10px] left-0 w-[4px] bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500"
            />
            <div
              style={{
                transformOrigin: "right center",
                transform: "rotateY(-90deg) translateZ(0px)",
              }}
              className="absolute inset-y-[10px] right-0 w-[4px] bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500"
            />
            <div
              style={{
                transformOrigin: "top center",
                transform: "rotateX(90deg) translateZ(0px)",
              }}
              className="absolute inset-x-[10px] top-0 h-[4px] bg-gradient-to-r from-slate-300 via-slate-200 to-slate-400"
            />

            {/* INNER GLASS DISPLAY FACE (Obsidian Glass Bezel + Camera Notch + Live Illuminated Screen) */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "translateZ(2px)",
              }}
              className="absolute inset-0 flex flex-col overflow-hidden rounded-[18px] border-[2px] border-slate-300/95 bg-[#060911] p-[7px] shadow-[0_26px_60px_rgba(15,23,42,0.24),inset_0_0_0_1px_rgba(255,255,255,0.14)] sm:p-[9px]"
            >
              {/* Authentic Centered Camera / Ambient Sensor Notch */}
              <div className="pointer-events-none absolute top-0 left-1/2 z-30 flex h-3.5 w-16 -translate-x-1/2 items-center justify-center gap-1.5 rounded-b-md bg-[#060911] shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-800 ring-1 ring-slate-600/70" />
                <span
                  className={`h-1 w-1 rounded-full transition-colors duration-300 ${
                    lidIsOpen ? "bg-emerald-400 shadow-[0_0_6px_#34d399]" : "bg-slate-800"
                  }`}
                />
              </div>

              {/* Active High-DPI Midnight Aurora Display Panel */}
              <motion.div
                style={{ opacity: screenPower }}
                className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[10px] border border-white/12 bg-gradient-to-br from-[#0A1322] via-[#0E2036] to-[#0B2534] p-3 text-left text-slate-100 sm:p-5"
              >
                {/* Luminous Teal & Cobalt Aurora Glow */}
                <div className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#2DD4BF]/25 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#3B82F6]/25 blur-2xl" />

                {/* Sweeping glass studio reflection (scroll-driven + keynote boot sweep) */}
                <motion.div
                  style={{ left: glassSweepX }}
                  className="pointer-events-none absolute inset-y-0 w-32 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
                />
                {!prefersReducedMotion && introPhase === "playing" && (
                  <motion.div
                    key={`screen-sweep-${introRunKey}`}
                    initial={{ x: "-140%", opacity: 0 }}
                    animate={{ x: "230%", opacity: [0, 0.9, 0] }}
                    transition={{ duration: 1.15, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-y-0 w-28 -skew-x-16 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                )}

                {/* Top OS Window Chrome */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/90" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/90" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
                    <span className="ml-2 font-mono text-[9px] text-slate-300 sm:text-[10px]">
                      ishara.dev — {activeSection}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[9px] font-medium text-[#5EEAD4] sm:text-[10px]">
                    <Award className="h-3 w-3" />
                    VisioNEX 1st Place
                  </span>
                </div>

                {/* Live Chapter-Aware Screen Content */}
                <div className="relative z-10 my-auto py-1.5">
                  <p className="font-mono text-[8px] font-medium tracking-widest text-[#5EEAD4] uppercase sm:text-[10px]">
                    {screenMeta.badge}
                  </p>
                  <h2 className="mt-1 font-display text-sm font-bold tracking-tight text-white sm:text-xl">
                    {screenMeta.headline}
                  </h2>
                  <p className="mt-0.5 line-clamp-2 max-w-md text-[9px] leading-relaxed text-slate-300 sm:text-[11px]">
                    {screenMeta.subline}
                  </p>

                  {/* 3 Miniature System Tiles */}
                  <div className="mt-2.5 hidden grid-cols-3 gap-2 sm:grid">
                    <div className="rounded-lg border border-emerald-400/20 bg-white/[0.06] p-2">
                      <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-300">
                        <FolderGit2 className="h-3 w-3" />
                        <span>{PROJECTS.length} Repos</span>
                      </div>
                      <div className="mt-0.5 truncate text-[11px] font-semibold text-white">
                        Nature Travels
                      </div>
                    </div>

                    <div className="rounded-lg border border-teal-400/20 bg-white/[0.06] p-2">
                      <div className="flex items-center gap-1 font-mono text-[9px] text-[#5EEAD4]">
                        <Bot className="h-3 w-3" />
                        <span>Local AI</span>
                      </div>
                      <div className="mt-0.5 truncate text-[11px] font-semibold text-white">
                        Cortex Qwen 32B
                      </div>
                    </div>

                    <div className="rounded-lg border border-sky-400/20 bg-white/[0.06] p-2">
                      <div className="flex items-center gap-1 font-mono text-[9px] text-sky-300">
                        <Code2 className="h-3 w-3" />
                        <span>Backend</span>
                      </div>
                      <div className="mt-0.5 truncate text-[11px] font-semibold text-white">
                        Node · MariaDB
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Terminal Status Footer inside Display */}
                <div className="relative z-10 flex items-center justify-between rounded-md border border-white/10 bg-[#060A14]/85 px-2.5 py-1.5 font-mono text-[8px] text-slate-300 sm:text-[9px]">
                  <span className="flex items-center gap-1.5 truncate text-emerald-300">
                    <Terminal className="h-2.5 w-2.5 shrink-0" />
                    <span className="truncate">{screenMeta.cmd}</span>
                  </span>
                  <span className="shrink-0 text-[#5EEAD4]">active</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ============================================================== */}
          {/* 2. MACHINED CLUTCH HINGE BARREL                                */}
          {/* ============================================================== */}
          <div className="relative z-20 mx-auto -mb-1 h-2.5 w-[76%] rounded-full bg-gradient-to-b from-slate-950 via-slate-700 to-slate-900 shadow-[0_2px_6px_rgba(15,23,42,0.5)]" />

          {/* ============================================================== */}
          {/* 3. EXTRUDED 3D ALUMINUM UNIBODY BASE DECK                      */}
          {/* ============================================================== */}
          <div
            style={{ transformStyle: "preserve-3d" }}
            className="relative z-10 aspect-[16/10.2] w-full rounded-[18px] border border-slate-400/75 bg-gradient-to-b from-[#ECEFF4] via-[#E2E8F0] to-[#CBD5E1] p-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)] sm:p-3.5"
          >
            {/* Dynamic Screen Light Bounce illuminating palm-rest & keyboard when open */}
            <motion.div
              style={{ opacity: deckBounceOpacity }}
              className="pointer-events-none absolute inset-0 rounded-[18px] bg-[radial-gradient(ellipse_75%_55%_at_50%_18%,rgba(45,212,191,0.16),rgba(56,189,248,0.08)_45%,transparent_75%)]"
            />

            {/* Keyboard + Acoustic Side Speaker Grilles Row */}
            <div className="relative z-10 mx-auto flex h-[58%] w-full items-stretch gap-1.5 sm:gap-2">
              {/* Left Laser-Drilled Acoustic Speaker Grille */}
              <div
                className="hidden w-[6%] rounded-md opacity-45 sm:block"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(15,23,42,0.72) 0.7px, transparent 0.7px)",
                  backgroundSize: "3px 3px",
                }}
              />

              {/* Recessed Anodized Black Scissor-Switch Keyboard Well (authentic MacBook Pro contrast) */}
              <div className="relative flex flex-1 flex-col justify-between rounded-lg border border-slate-900/75 bg-[#0B111E] p-1.5 shadow-[inset_0_3px_7px_rgba(0,0,0,0.68),0_1px_0_rgba(255,255,255,0.65)] sm:p-2">
                {/* Warm-white / teal under-keycap ambient glow when open */}
                <motion.div
                  style={{ opacity: keyboardGlowOpacity }}
                  className="pointer-events-none absolute inset-1 rounded-md bg-[radial-gradient(ellipse_82%_75%_at_50%_50%,rgba(45,212,191,0.34),rgba(56,189,248,0.16)_65%,transparent_100%)] blur-[2px]"
                />

                {KEYBOARD_ROWS.map((row, rIdx) => (
                  <div
                    key={rIdx}
                    className="relative z-10 flex w-full gap-[2px] sm:gap-[3px]"
                  >
                    {row.map((keyDef, kIdx) => (
                      <div
                        key={`${rIdx}-${kIdx}`}
                        style={{ flex: keyDef.flex ?? 1 }}
                        className={`flex h-2.5 items-center rounded-[2.5px] border border-slate-950 bg-gradient-to-b from-[#243044] to-[#121926] px-1 text-[4.5px] font-medium text-slate-200/90 shadow-[0_1px_0_rgba(255,255,255,0.16),0_1.5px_2px_rgba(0,0,0,0.6)] sm:h-3.5 sm:text-[5.5px] ${
                          keyDef.align === "left"
                            ? "justify-start"
                            : keyDef.align === "right"
                              ? "justify-end"
                              : "justify-center"
                        }`}
                      >
                        <span className="hidden truncate sm:inline">
                          {keyDef.label}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Right Laser-Drilled Acoustic Speaker Grille */}
              <div
                className="hidden w-[6%] rounded-md opacity-45 sm:block"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(15,23,42,0.72) 0.7px, transparent 0.7px)",
                  backgroundSize: "3px 3px",
                }}
              />
            </div>

            {/* Chamfered Force-Touch Glass Trackpad */}
            <div className="relative z-10 mx-auto mt-2.5 h-[33%] w-[38%] rounded-xl border border-slate-400/65 bg-gradient-to-b from-[#E2E8F0] to-[#CBD5E1] shadow-[inset_0_1px_3px_rgba(15,23,42,0.16),0_1px_0_rgba(255,255,255,0.8)] sm:mt-3">
              <div className="pointer-events-none absolute inset-0 rounded-xl bg-[linear-gradient(130deg,rgba(255,255,255,0.45)_0%,transparent_48%)]" />
            </div>

            {/* === 3D EXTRUDED ALUMINUM CHASSIS DEPTH FACES (10px slab) === */}
            {/* Detailed Bottom Anodized Floor Cover (visible during 360° orbit!) */}
            <div
              style={{ transform: "translateZ(-10px) rotateY(180deg)" }}
              className="pointer-events-none absolute inset-0 flex flex-col justify-between rounded-[18px] border border-slate-500/60 bg-gradient-to-br from-[#CBD5E1] via-[#94A3B8] to-[#64748B] p-4 shadow-inner"
            >
              <div className="flex justify-between">
                <span className="h-3 w-3 rounded-full border border-slate-900/50 bg-slate-800 shadow-inner" />
                <span className="h-3 w-3 rounded-full border border-slate-900/50 bg-slate-800 shadow-inner" />
              </div>
              <div className="mx-auto flex flex-col items-center gap-1.5 opacity-80">
                <div className="flex gap-1.5">
                  <span className="h-1 w-10 rounded-full bg-slate-900/55" />
                  <span className="h-1 w-10 rounded-full bg-slate-900/55" />
                </div>
                <span className="font-mono text-[7px] font-bold tracking-[0.24em] text-slate-900/80 uppercase">
                  Studio Unibody · IK-2026
                </span>
              </div>
              <div className="flex justify-between">
                <span className="h-3 w-3 rounded-full border border-slate-900/50 bg-slate-800 shadow-inner" />
                <span className="h-3 w-3 rounded-full border border-slate-900/50 bg-slate-800 shadow-inner" />
              </div>
            </div>

            {/* Rear Anodized Thermal Exhaust Spine Wall */}
            <div
              style={{
                transformOrigin: "top center",
                transform: "rotateX(90deg)",
              }}
              className="pointer-events-none absolute inset-x-[12px] top-0 flex h-[10px] items-center justify-center gap-2 border-t border-slate-500/80 bg-gradient-to-t from-[#334155] via-[#1E293B] to-[#0F172A]"
            >
              <span className="h-[3px] w-16 rounded-full bg-slate-950/90" />
              <span className="h-[3px] w-16 rounded-full bg-slate-950/90" />
            </div>

            {/* Front machined aluminum edge + thumb-scoop opener notch */}
            <div
              style={{
                transformOrigin: "bottom center",
                transform: "rotateX(-90deg)",
              }}
              className="pointer-events-none absolute inset-x-[12px] bottom-0 flex h-[10px] items-start justify-center border-b border-slate-500/80 bg-gradient-to-b from-[#CBD5E1] via-[#B8C4D4] to-[#94A3B8]"
            >
              <span className="h-[5px] w-14 rounded-b-md bg-gradient-to-b from-slate-600/80 to-slate-400/50 shadow-inner" />
            </div>

            {/* Left aluminum wall with MagSafe + Dual Thunderbolt USB-C ports */}
            <div
              style={{
                transformOrigin: "left center",
                transform: "rotateY(90deg)",
              }}
              className="pointer-events-none absolute inset-y-[16px] left-0 flex w-[10px] flex-col items-center justify-start gap-2.5 bg-gradient-to-r from-[#94A3B8] to-[#CBD5E1] py-4"
            >
              <span className="h-3.5 w-[4px] rounded-full bg-slate-900" />
              <span className="h-2.5 w-[3px] rounded-full bg-slate-950" />
              <span className="h-2.5 w-[3px] rounded-full bg-slate-950" />
              <span className="h-1.5 w-[3px] rounded-full bg-slate-950" />
            </div>

            {/* Right aluminum wall with SDXC + HDMI + Thunderbolt USB-C ports */}
            <div
              style={{
                transformOrigin: "right center",
                transform: "rotateY(-90deg)",
              }}
              className="pointer-events-none absolute inset-y-[16px] right-0 flex w-[10px] flex-col items-center justify-start gap-2.5 bg-gradient-to-l from-[#94A3B8] to-[#CBD5E1] py-4"
            >
              <span className="h-4 w-[3px] rounded-sm bg-slate-950" />
              <span className="h-3 w-[3.5px] rounded-sm bg-slate-950" />
              <span className="h-2.5 w-[3px] rounded-full bg-slate-950" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
