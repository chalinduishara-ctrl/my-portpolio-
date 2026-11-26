import { useEffect, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTime,
  useTransform,
} from "framer-motion";
import { Award, Bot, Code2, FolderGit2, Terminal } from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolioData";
import { synapticBridge } from "../core/synapticReconciler";
import { clampLaptopLidAngle } from "../utils/transformMath";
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
    badge: "Candidate Overview · VisioNEX 2nd Runner Up",
    headline: "Full-Stack & Applied AI",
    subline:
      "Production mobile commerce, multi-database backends, and quantized local inference.",
    cmd: "kalahansa --profile=fullstack --availability=open",
  },
  projects: {
    badge: `${PROJECTS.length} Production Repositories`,
    headline: "Nature Travels · Cortex AI · Shadow AI",
    subline:
      "End-to-end shipped apps spanning Flutter, Node.js, MariaDB, Cloudflare R2, and Python.",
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
      "Verified production delivery from hackathon podiums to multi-platform deployments.",
    cmd: "skills --verify --stack=flutter,node,python",
  },
  timeline: {
    badge: "Engineering Journey · 2025–2027",
    headline: "Shipped Systems & Milestones",
    subline:
      "Continuous progression across mobile systems, OS utilities, and local AI.",
    cmd: "git log --reverse --stat --milestones",
  },
  contact: {
    badge: "Direct Dispatch · Sri Lanka / Remote",
    headline: "Available for Engineering Roles",
    subline:
      "Open to Full-Stack, Flutter Mobile, and Applied AI engineering teams.",
    cmd: "mail chalinduishara@gmail.com --subject=Role",
  },
};

const FAN_BLADE_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30);

function clamp01(n: number) {
  return Math.max(0.08, Math.min(0.32, n));
}

/**
 * BackgroundLaptopStage
 * Persistent full-site 3D extruded aluminum workstation rendered behind all
 * sections. Engineered as a 7-layer modular hardware assembly (Bottom Unibody,
 * Dual-Cell Battery & Power Bus, Spinning Twin-Turbine Vapor Chamber, 360°-spinning
 * IK·M4 Quantum Logic Board, Torque Hinges, Keyboard Deck + Sliding Force-Touch
 * Trackpad, and Anodized Display Lid) with multi-stage holographic calibration,
 * interactive X-Ray Explode Core inspection, and scroll-driven orbital physics.
 */
export function BackgroundLaptopStage({
  introPhase = "done",
  introRunKey = 0,
  isExploded = false,
}: {
  introPhase?: IntroPhase;
  introRunKey?: number;
  isExploded?: boolean;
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

  // Intro Choreography Rig Deltas (Orbital Fabrication -> Dual Calibration -> Neural Boot -> Settle)
  const introDeltaYawY = useMotionValue(0);
  const introDeltaPitchX = useMotionValue(0);
  const introDeltaRollZ = useMotionValue(0);
  const introDeltaLidX = useMotionValue(0);
  const introDeltaRigY = useMotionValue(0);
  const introScaleMult = useMotionValue(1);
  const introBootPower = useMotionValue(0);
  const introKeyWave = useMotionValue(0);

  // 7-Layer Intro Explosion & Vector Convergence MotionValues
  const introBottomZ = useMotionValue(0);
  const introBatteryZ = useMotionValue(0);
  const introBatteryX = useMotionValue(0);
  const introBatteryY = useMotionValue(0);
  const introThermalZ = useMotionValue(0);
  const introThermalX = useMotionValue(0);
  const introThermalY = useMotionValue(0);
  const introCoreZ = useMotionValue(0);
  const introCoreSpinZ = useMotionValue(0);
  const introCoreTiltX = useMotionValue(0);
  const introHingeSpread = useMotionValue(0);
  const introHingeZ = useMotionValue(0);
  const introDeckX = useMotionValue(0);
  const introDeckZ = useMotionValue(0);
  const introTrackpadY = useMotionValue(0);
  const introTrackpadZ = useMotionValue(0);
  const introLidX = useMotionValue(0);
  const introLidZ = useMotionValue(0);
  const introLidY = useMotionValue(0);
  const introInternalOpacity = useMotionValue(0);

  // Interactive X-Ray Explode Core MotionValues (user-toggled inspection)
  const xrayBottomZ = useMotionValue(0);
  const xrayBottomY = useMotionValue(0);
  const xrayBatteryZ = useMotionValue(0);
  const xrayBatteryX = useMotionValue(0);
  const xrayBatteryY = useMotionValue(0);
  const xrayThermalZ = useMotionValue(0);
  const xrayThermalX = useMotionValue(0);
  const xrayThermalY = useMotionValue(0);
  const xrayCoreZ = useMotionValue(0);
  const xrayCoreSpinZ = useMotionValue(0);
  const xrayHingeSpread = useMotionValue(0);
  const xrayHingeZ = useMotionValue(0);
  const xrayDeckX = useMotionValue(0);
  const xrayDeckZ = useMotionValue(0);
  const xrayDeckY = useMotionValue(0);
  const xrayTrackpadY = useMotionValue(0);
  const xrayTrackpadZ = useMotionValue(0);
  const xrayLidX = useMotionValue(0);
  const xrayLidZ = useMotionValue(0);
  const xrayLidY = useMotionValue(0);
  const xrayInternalOpacity = useMotionValue(0);
  const xrayYawBoost = useMotionValue(0);
  const xrayPitchBoost = useMotionValue(0);
  const xrayLidTilt = useMotionValue(0);
  const xrayRigY = useMotionValue(0);
  const xrayScaleMult = useMotionValue(1);

  // Stage 2 Dual-Axis Holographic Calibration & Telemetry Rings
  const introLaserZ = useMotionValue(0);
  const introLaserOpacity = useMotionValue(0);
  const introCrossBeamX = useMotionValue("-100%");
  const introHaloOpacity = useMotionValue(0);
  const introHaloScale = useMotionValue(0.85);

  // Combined Layer Transforms (Intro + Interactive X-Ray seamlessly compose)
  const bottomZ = useTransform([introBottomZ, xrayBottomZ], ([a = 0, b = 0]: number[]) => a + b);
  const bottomY = xrayBottomY;
  const batteryZ = useTransform([introBatteryZ, xrayBatteryZ], ([a = 0, b = 0]: number[]) => a + b);
  const batteryX = useTransform([introBatteryX, xrayBatteryX], ([a = 0, b = 0]: number[]) => a + b);
  const batteryY = useTransform([introBatteryY, xrayBatteryY], ([a = 0, b = 0]: number[]) => a + b);
  const thermalZ = useTransform([introThermalZ, xrayThermalZ], ([a = 0, b = 0]: number[]) => a + b);
  const thermalX = useTransform([introThermalX, xrayThermalX], ([a = 0, b = 0]: number[]) => a + b);
  const thermalY = useTransform([introThermalY, xrayThermalY], ([a = 0, b = 0]: number[]) => a + b);
  const coreZ = useTransform([introCoreZ, xrayCoreZ], ([a = 0, b = 0]: number[]) => a + b);
  const coreSpinZ = useTransform([introCoreSpinZ, xrayCoreSpinZ], ([a = 0, b = 0]: number[]) => a + b);
  const hingeLeftX = useTransform([introHingeSpread, xrayHingeSpread], ([a = 0, b = 0]: number[]) => -(a + b));
  const hingeRightX = useTransform([introHingeSpread, xrayHingeSpread], ([a = 0, b = 0]: number[]) => a + b);
  const hingeZ = useTransform([introHingeZ, xrayHingeZ], ([a = 0, b = 0]: number[]) => a + b);
  const deckX = useTransform([introDeckX, xrayDeckX], ([a = 0, b = 0]: number[]) => a + b);
  const deckZ = useTransform([introDeckZ, xrayDeckZ], ([a = 0, b = 0]: number[]) => a + b);
  const deckY = xrayDeckY;
  const trackpadY = useTransform([introTrackpadY, xrayTrackpadY], ([a = 0, b = 0]: number[]) => a + b);
  const trackpadZ = useTransform([introTrackpadZ, xrayTrackpadZ], ([a = 0, b = 0]: number[]) => a + b);
  const lidX = useTransform([introLidX, xrayLidX], ([a = 0, b = 0]: number[]) => a + b);
  const lidZ = useTransform([introLidZ, xrayLidZ], ([a = 0, b = 0]: number[]) => a + b);
  const lidY = useTransform([introLidY, xrayLidY], ([a = 0, b = 0]: number[]) => a + b);
  const internalOpacity = useTransform(
    [introInternalOpacity, xrayInternalOpacity],
    ([a = 0, b = 0]: number[]) => Math.max(a, b)
  );

  // Continuous 60fps Hardware & Studio Physics (zero React re-renders!)
  const clockTime = useTime();
  const idleFloatY = useTransform(clockTime, (t) =>
    prefersReducedMotion ? 0 : Math.sin(t * 0.00155) * 4.2
  );
  const idleFloatRoll = useTransform(clockTime, (t) =>
    prefersReducedMotion ? 0 : Math.sin(t * 0.0011) * 0.5
  );
  const fanSpinClockwise = useTransform(clockTime, (t) =>
    prefersReducedMotion ? 0 : (t * 0.45) % 360
  );
  const fanSpinCounter = useTransform(clockTime, (t) =>
    prefersReducedMotion ? 0 : -(t * 0.45) % 360
  );
  const coreDieRingSpin = useTransform(clockTime, (t) =>
    prefersReducedMotion ? 0 : (t * 0.09) % 360
  );
  const haloRingSpinA = useTransform(clockTime, (t) =>
    prefersReducedMotion ? 0 : (t * 0.045) % 360
  );
  const haloRingSpinB = useTransform(clockTime, (t) =>
    prefersReducedMotion ? 0 : -(t * 0.032) % 360
  );
  const corePulseGlow = useTransform(clockTime, (t) =>
    prefersReducedMotion ? 0.85 : 0.72 + Math.sin(t * 0.006) * 0.28
  );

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
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro && document.body) {
      ro.observe(document.body);
    }
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      ro?.disconnect();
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

  // Interactive X-Ray Explode Core spring choreography (radial isometric fan-out)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const springEase = [0.16, 1, 0.3, 1] as const;
    if (isExploded) {
      const spreadSide = isMobile ? 105 : 225;
      const controls = [
        animate(xrayBottomZ, -75, { duration: 0.78, ease: springEase }),
        animate(xrayBottomY, 48, { duration: 0.78, ease: springEase }),
        animate(xrayBatteryZ, -18, { duration: 0.78, ease: springEase }),
        animate(xrayBatteryX, -spreadSide * 0.58, { duration: 0.78, ease: springEase }),
        animate(xrayBatteryY, 108, { duration: 0.78, ease: springEase }),
        animate(xrayThermalZ, 48, { duration: 0.78, ease: springEase }),
        animate(xrayThermalX, spreadSide * 1.12, { duration: 0.78, ease: springEase }),
        animate(xrayThermalY, 34, { duration: 0.78, ease: springEase }),
        animate(xrayCoreZ, 64, { duration: 0.82, ease: springEase }),
        animate(xrayCoreSpinZ, 360, { duration: 0.95, ease: springEase }),
        animate(xrayHingeSpread, 52, { duration: 0.75, ease: springEase }),
        animate(xrayHingeZ, 78, { duration: 0.75, ease: springEase }),
        animate(xrayDeckX, -spreadSide, { duration: 0.84, ease: springEase }),
        animate(xrayDeckZ, 32, { duration: 0.84, ease: springEase }),
        animate(xrayDeckY, 18, { duration: 0.84, ease: springEase }),
        animate(xrayTrackpadY, 46, { duration: 0.84, ease: springEase }),
        animate(xrayTrackpadZ, 28, { duration: 0.84, ease: springEase }),
        animate(xrayLidX, spreadSide * 0.72, { duration: 0.88, ease: springEase }),
        animate(xrayLidZ, 16, { duration: 0.88, ease: springEase }),
        animate(xrayLidY, 92, { duration: 0.88, ease: springEase }),
        animate(xrayInternalOpacity, 1, { duration: 0.32, ease: "easeOut" }),
        animate(xrayYawBoost, -18, { duration: 0.85, ease: springEase }),
        animate(xrayPitchBoost, -18, { duration: 0.85, ease: springEase }),
        animate(xrayLidTilt, 76, { duration: 0.88, ease: springEase }),
        animate(xrayRigY, isMobile ? 116 : 186, { duration: 0.85, ease: springEase }),
        animate(xrayScaleMult, isMobile ? 0.52 : 0.52, { duration: 0.85, ease: springEase }),
      ];
      return () => controls.forEach((c) => c.stop());
    } else {
      const controls = [
        animate(xrayBottomZ, 0, { duration: 0.65, ease: springEase }),
        animate(xrayBottomY, 0, { duration: 0.65, ease: springEase }),
        animate(xrayBatteryZ, 0, { duration: 0.65, ease: springEase }),
        animate(xrayBatteryX, 0, { duration: 0.65, ease: springEase }),
        animate(xrayBatteryY, 0, { duration: 0.65, ease: springEase }),
        animate(xrayThermalZ, 0, { duration: 0.65, ease: springEase }),
        animate(xrayThermalX, 0, { duration: 0.65, ease: springEase }),
        animate(xrayThermalY, 0, { duration: 0.65, ease: springEase }),
        animate(xrayCoreZ, 0, { duration: 0.65, ease: springEase }),
        animate(xrayCoreSpinZ, 0, { duration: 0.75, ease: springEase }),
        animate(xrayHingeSpread, 0, { duration: 0.65, ease: springEase }),
        animate(xrayHingeZ, 0, { duration: 0.65, ease: springEase }),
        animate(xrayDeckX, 0, { duration: 0.65, ease: springEase }),
        animate(xrayDeckZ, 0, { duration: 0.65, ease: springEase }),
        animate(xrayDeckY, 0, { duration: 0.65, ease: springEase }),
        animate(xrayTrackpadY, 0, { duration: 0.65, ease: springEase }),
        animate(xrayTrackpadZ, 0, { duration: 0.65, ease: springEase }),
        animate(xrayLidX, 0, { duration: 0.65, ease: springEase }),
        animate(xrayLidZ, 0, { duration: 0.65, ease: springEase }),
        animate(xrayLidY, 0, { duration: 0.65, ease: springEase }),
        animate(xrayInternalOpacity, 0, { duration: 0.45, delay: 0.2, ease: "easeOut" }),
        animate(xrayYawBoost, 0, { duration: 0.7, ease: springEase }),
        animate(xrayPitchBoost, 0, { duration: 0.7, ease: springEase }),
        animate(xrayLidTilt, 0, { duration: 0.7, ease: springEase }),
        animate(xrayRigY, 0, { duration: 0.7, ease: springEase }),
        animate(xrayScaleMult, 1, { duration: 0.7, ease: springEase }),
      ];
      return () => controls.forEach((c) => c.stop());
    }
  }, [
    isExploded,
    isMobile,
    prefersReducedMotion,
    xrayBottomZ,
    xrayBottomY,
    xrayBatteryZ,
    xrayBatteryX,
    xrayBatteryY,
    xrayThermalZ,
    xrayThermalX,
    xrayThermalY,
    xrayCoreZ,
    xrayCoreSpinZ,
    xrayHingeSpread,
    xrayHingeZ,
    xrayDeckX,
    xrayDeckZ,
    xrayDeckY,
    xrayTrackpadY,
    xrayTrackpadZ,
    xrayLidX,
    xrayLidZ,
    xrayLidY,
    xrayInternalOpacity,
    xrayYawBoost,
    xrayPitchBoost,
    xrayLidTilt,
    xrayRigY,
    xrayScaleMult,
  ]);

  // 4-Stage Precision Studio Reveal (7.2s):
  // 01 (0.00 -> 0.42): Orbital 7-Layer Hardware Fabrication & Vector Lock-In
  // 02 (0.42 -> 0.66): Dual-Axis Holographic Calibration & Keyboard Wave
  // 03 (0.66 -> 0.85): Quantum Neural Boot, Hinge Unlatch & Hero Levitation
  // 04 (0.85 -> 1.00): Poised Magnetic Settle into Resting #welcome
  useEffect(() => {
    if (prefersReducedMotion || introPhase === "done") {
      introDeltaYawY.set(0);
      introDeltaPitchX.set(0);
      introDeltaRollZ.set(0);
      introDeltaLidX.set(0);
      introDeltaRigY.set(0);
      introScaleMult.set(1);
      introBootPower.set(0);
      introKeyWave.set(0);
      introBottomZ.set(0);
      introBatteryZ.set(0);
      introBatteryX.set(0);
      introBatteryY.set(0);
      introThermalZ.set(0);
      introThermalX.set(0);
      introThermalY.set(0);
      introCoreZ.set(0);
      introCoreSpinZ.set(0);
      introCoreTiltX.set(0);
      introHingeSpread.set(0);
      introHingeZ.set(0);
      introDeckX.set(0);
      introDeckZ.set(0);
      introTrackpadY.set(0);
      introTrackpadZ.set(0);
      introLidX.set(0);
      introLidZ.set(0);
      introLidY.set(0);
      introInternalOpacity.set(0);
      introLaserZ.set(0);
      introLaserOpacity.set(0);
      introCrossBeamX.set("-100%");
      introHaloOpacity.set(0);
      introHaloScale.set(0.85);
      return;
    }

    if (introPhase === "playing") {
      // Initial exploded 3D orbital state (radial 3/4 isometric spread clear of top header)
      introDeltaYawY.set(-42);
      introDeltaPitchX.set(-14);
      introDeltaRollZ.set(-4.5);
      introDeltaLidX.set(0);
      introDeltaRigY.set(64);
      introScaleMult.set(0.68);
      introBootPower.set(0);
      introKeyWave.set(0);

      introBottomZ.set(-125);
      introBatteryZ.set(-38);
      introBatteryX.set(-105);
      introBatteryY.set(48);
      introThermalZ.set(16);
      introThermalX.set(108);
      introThermalY.set(-24);
      introCoreZ.set(64);
      introCoreSpinZ.set(-360);
      introCoreTiltX.set(12);
      introHingeSpread.set(66);
      introHingeZ.set(96);
      introDeckX.set(-96);
      introDeckZ.set(120);
      introTrackpadY.set(54);
      introTrackpadZ.set(26);
      introLidX.set(84);
      introLidZ.set(168);
      introLidY.set(-32);
      introInternalOpacity.set(1);

      introLaserZ.set(-28);
      introLaserOpacity.set(0);
      introCrossBeamX.set("-120%");
      introHaloOpacity.set(0);
      introHaloScale.set(0.82);

      const total = 7.2;
      const springOut = [0.16, 1, 0.3, 1] as const;

      const controls = [
        // 1. Bottom Anodized Unibody rises into base alignment (0 -> 0.25)
        animate(introBottomZ, [-125, 0, 0], {
          duration: total,
          times: [0, 0.25, 1],
          ease: [springOut, "linear"],
        }),

        // 2. Dual-Cell Battery Pack flies in from front-left (0.04 -> 0.29)
        animate(introBatteryZ, [-38, -38, 0, 0], {
          duration: total,
          times: [0, 0.04, 0.29, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introBatteryX, [-105, -105, 0, 0], {
          duration: total,
          times: [0, 0.04, 0.29, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introBatteryY, [48, 48, 0, 0], {
          duration: total,
          times: [0, 0.04, 0.29, 1],
          ease: ["linear", springOut, "linear"],
        }),

        // 3. Twin-Turbine Cooling Blowers & Copper Vapor Chamber fly in from right (0.08 -> 0.33)
        animate(introThermalZ, [16, 16, 0, 0], {
          duration: total,
          times: [0, 0.08, 0.33, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introThermalX, [108, 108, 0, 0], {
          duration: total,
          times: [0, 0.08, 0.33, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introThermalY, [-24, -24, 0, 0], {
          duration: total,
          times: [0, 0.08, 0.33, 1],
          ease: ["linear", springOut, "linear"],
        }),

        // 4. IK·M4 Quantum Logic Board executes 360° gyroscopic spin & seats onto copper die (0.12 -> 0.37)
        animate(introCoreZ, [64, 64, 0, 0], {
          duration: total,
          times: [0, 0.12, 0.37, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introCoreSpinZ, [-360, -360, 0, 0], {
          duration: total,
          times: [0, 0.12, 0.37, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introCoreTiltX, [12, 12, 0, 0], {
          duration: total,
          times: [0, 0.12, 0.37, 1],
          ease: ["linear", springOut, "linear"],
        }),

        // 5. Left & Right Machined Torque Hinges clamp inward onto clutch (0.16 -> 0.39)
        animate(introHingeSpread, [66, 66, 0, 0], {
          duration: total,
          times: [0, 0.16, 0.39, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introHingeZ, [96, 96, 0, 0], {
          duration: total,
          times: [0, 0.16, 0.39, 1],
          ease: ["linear", springOut, "linear"],
        }),

        // 6. Keyboard Deck descends from left-top & Force-Touch Trackpad slides into pocket (0.19 -> 0.41)
        animate(introDeckX, [-96, -96, 0, 0], {
          duration: total,
          times: [0, 0.19, 0.41, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introDeckZ, [120, 120, 0, 0], {
          duration: total,
          times: [0, 0.19, 0.41, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introTrackpadY, [54, 54, 0, 0], {
          duration: total,
          times: [0, 0.22, 0.42, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introTrackpadZ, [26, 26, 0, 0], {
          duration: total,
          times: [0, 0.22, 0.42, 1],
          ease: ["linear", springOut, "linear"],
        }),

        // 7. Display Lid descends smoothly from upper-right onto clutch hinge (0.23 -> 0.44)
        animate(introLidX, [84, 84, 0, 0], {
          duration: total,
          times: [0, 0.23, 0.44, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introLidZ, [168, 168, 0, 0], {
          duration: total,
          times: [0, 0.23, 0.44, 1],
          ease: ["linear", springOut, "linear"],
        }),
        animate(introLidY, [-32, -32, 0, 0], {
          duration: total,
          times: [0, 0.23, 0.44, 1],
          ease: ["linear", springOut, "linear"],
        }),

        // Internal hardware layers fade cleanly once sealed inside chassis
        animate(introInternalOpacity, [1, 1, 0, 0], {
          duration: total,
          times: [0, 0.39, 0.45, 1],
          ease: "easeOut",
        }),

        // Stage 2: Dual-Axis Holographic Calibration Laser & Cross-Scan Beam (0.43 -> 0.67)
        animate(introLaserZ, [-26, -26, 145, -16, 130, 130], {
          duration: total,
          times: [0, 0.43, 0.51, 0.59, 0.67, 1],
          ease: "easeInOut",
        }),
        animate(introLaserOpacity, [0, 0, 0.95, 0.92, 0, 0], {
          duration: total,
          times: [0, 0.42, 0.47, 0.63, 0.69, 1],
          ease: "easeInOut",
        }),
        animate(introCrossBeamX, ["-120%", "-120%", "140%", "-120%", "140%"], {
          duration: total,
          times: [0, 0.44, 0.55, 0.56, 0.68],
          ease: "easeInOut",
        }),

        // 3D Orbital Telemetry Rings surround chassis during fabrication & calibration (0.04 -> 0.85)
        animate(introHaloOpacity, [0, 0.92, 0.92, 0.5, 0], {
          duration: total,
          times: [0, 0.08, 0.65, 0.82, 0.94],
          ease: "easeInOut",
        }),
        animate(introHaloScale, [0.82, 1.04, 1.0, 1.08, 1.16], {
          duration: total,
          times: [0, 0.25, 0.55, 0.82, 1],
          ease: "easeOut",
        }),

        // 3-Axis Dynamic Camera & Chassis Orbit Choreography
        animate(introDeltaYawY, [-42, -14, 24, 16, -20, 10, 0], {
          duration: total,
          times: [0, 0.26, 0.45, 0.64, 0.78, 0.9, 1],
          ease: "easeInOut",
        }),
        animate(introDeltaPitchX, [-14, -9, -4, -12, -8, 0], {
          duration: total,
          times: [0, 0.25, 0.45, 0.68, 0.85, 1],
          ease: "easeInOut",
        }),
        animate(introDeltaRollZ, [-4.5, -1.2, 2.2, -2.0, 1.6, 0], {
          duration: total,
          times: [0, 0.28, 0.52, 0.72, 0.86, 1],
          ease: "easeInOut",
        }),

        // Stage 3 -> Stage 4: Lid Hinges Open (+88°), Screen Boots Clearly Below Top Text, Then Magnetic Settle
        animate(introDeltaLidX, [0, 0, 88, 86, 0], {
          duration: total,
          times: [0, 0.56, 0.74, 0.83, 1],
          ease: ["linear", [0.22, 1, 0.36, 1], "linear", [0.42, 0, 0.16, 1]],
        }),
        animate(introDeltaRigY, [64, 32, 174, 162, 0], {
          duration: total,
          times: [0, 0.42, 0.7, 0.82, 1],
          ease: "easeInOut",
        }),
        animate(introScaleMult, [0.68, 0.92, 0.76, 0.78, 1], {
          duration: total,
          times: [0, 0.4, 0.66, 0.8, 1],
          ease: "easeInOut",
        }),
        animate(introBootPower, [0, 0, 1, 1, 0.28, 0], {
          duration: total,
          times: [0, 0.58, 0.7, 0.83, 0.93, 1],
          ease: "easeInOut",
        }),
        animate(introKeyWave, [0, 0, 1, 0], {
          duration: total,
          times: [0, 0.5, 0.72, 0.92],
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
        animate(introDeltaYawY, 0, { duration: 0.65, ease: easeOut }),
        animate(introDeltaPitchX, 0, { duration: 0.65, ease: easeOut }),
        animate(introDeltaRollZ, 0, { duration: 0.65, ease: easeOut }),
        animate(introDeltaLidX, 0, { duration: 0.65, ease: easeOut }),
        animate(introDeltaRigY, 0, { duration: 0.65, ease: easeOut }),
        animate(introScaleMult, 1, { duration: 0.65, ease: easeOut }),
        animate(introBootPower, 0, { duration: 0.4, ease: "easeOut" }),
        animate(introKeyWave, 0, { duration: 0.35, ease: "easeOut" }),
        animate(introBottomZ, 0, { duration: 0.45, ease: easeOut }),
        animate(introBatteryZ, 0, { duration: 0.45, ease: easeOut }),
        animate(introBatteryX, 0, { duration: 0.45, ease: easeOut }),
        animate(introBatteryY, 0, { duration: 0.45, ease: easeOut }),
        animate(introThermalZ, 0, { duration: 0.45, ease: easeOut }),
        animate(introThermalX, 0, { duration: 0.45, ease: easeOut }),
        animate(introThermalY, 0, { duration: 0.45, ease: easeOut }),
        animate(introCoreZ, 0, { duration: 0.45, ease: easeOut }),
        animate(introCoreSpinZ, 0, { duration: 0.45, ease: easeOut }),
        animate(introCoreTiltX, 0, { duration: 0.45, ease: easeOut }),
        animate(introHingeSpread, 0, { duration: 0.45, ease: easeOut }),
        animate(introHingeZ, 0, { duration: 0.45, ease: easeOut }),
        animate(introDeckX, 0, { duration: 0.45, ease: easeOut }),
        animate(introDeckZ, 0, { duration: 0.45, ease: easeOut }),
        animate(introTrackpadY, 0, { duration: 0.45, ease: easeOut }),
        animate(introTrackpadZ, 0, { duration: 0.45, ease: easeOut }),
        animate(introLidX, 0, { duration: 0.45, ease: easeOut }),
        animate(introLidZ, 0, { duration: 0.45, ease: easeOut }),
        animate(introLidY, 0, { duration: 0.45, ease: easeOut }),
        animate(introInternalOpacity, 0, { duration: 0.3, ease: "easeOut" }),
        animate(introLaserOpacity, 0, { duration: 0.25, ease: "easeOut" }),
        animate(introHaloOpacity, 0, { duration: 0.35, ease: "easeOut" }),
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
    introKeyWave,
    introBottomZ,
    introBatteryZ,
    introBatteryX,
    introBatteryY,
    introThermalZ,
    introThermalX,
    introThermalY,
    introCoreZ,
    introCoreSpinZ,
    introCoreTiltX,
    introHingeSpread,
    introHingeZ,
    introDeckX,
    introDeckZ,
    introTrackpadY,
    introTrackpadZ,
    introLidX,
    introLidZ,
    introLidY,
    introInternalOpacity,
    introLaserZ,
    introLaserOpacity,
    introCrossBeamX,
    introHaloOpacity,
    introHaloScale,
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
    [scrollLidRotateX, introDeltaLidX, xrayLidTilt],
    ([base = -178.5, delta = 0, xTilt = 0]: number[]) =>
      clampLaptopLidAngle(base + delta + xTilt)
  );

  // Entire chassis horizontal pitch (desk plane angle) + cursor pitch + intro showcase delta + X-Ray tilt
  const scrollPitchX = useTransform(
    smoothScroll,
    [0, w08, w78, m1, m2, m3, m4, m5, 1],
    prefersReducedMotion
      ? [60, 60, 60, 60, 60, 60, 60, 60, 60]
      : [65, 64, 59, 58, 63, 66, 57, 61, 59]
  );
  const chassisPitchX = useTransform(
    [scrollPitchX, mouseY, introDeltaPitchX, xrayPitchBoost],
    ([base, my, delta, xPitch]: number[]) =>
      base + (prefersReducedMotion ? 0 : my * -2.8) + delta + xPitch
  );

  // Smooth orbital yaw across the entire page + cursor parallax + intro turntable + X-Ray boost
  const scrollYawY = useTransform(
    smoothScroll,
    [0, w08, w78, m1, m2, m3, m4, m5, 1],
    prefersReducedMotion
      ? [0, 0, 0, 0, 0, 0, 0, 0, 0]
      : [-15, -13, 8, -18, 17, -14, 24, -15, 0]
  );
  const rigRotateY = useTransform(
    [scrollYawY, mouseX, introDeltaYawY, xrayYawBoost],
    ([base, mx, delta, xBoost]: number[]) =>
      base + (prefersReducedMotion ? 0 : mx * 5.8) + delta + xBoost
  );

  // Subtle roll tilt for realistic 3-axis camera feel + intro banking delta + idle float
  const scrollRotateZ = useTransform(
    smoothScroll,
    [0, w78, m1, m2, m3, m4, 1],
    prefersReducedMotion ? [0, 0, 0, 0, 0, 0, 0] : [-1.8, 0.8, -1.6, 1.8, -1.2, 2.2, 0]
  );
  const rigRotateZ = useTransform(
    [scrollRotateZ, introDeltaRollZ, idleFloatRoll],
    ([base, delta, wave]: number[]) => base + delta + wave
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

  // Vertical compensation: shifts down smoothly as lid rises + intro levitation + X-Ray center + idle breathing
  const scrollRigY = useTransform(
    smoothScroll,
    [0, w08, w78, m2, m4, 1],
    prefersReducedMotion ? [64, 64, 64, 64, 64, 64] : [-16, -12, 74, 56, 66, 62]
  );
  const rigY = useTransform(
    [scrollRigY, introDeltaRigY, xrayRigY, idleFloatY],
    ([base, delta, xY, wave]: number[]) => base + delta + xY + wave
  );

  // Scale choreography: crisp centerpiece on arrival -> balanced background scale down-page + intro zoom + X-Ray framing
  const scrollRigScale = useTransform(
    smoothScroll,
    [0, w78, m1, m3, 1],
    prefersReducedMotion ? [0.95, 0.95, 0.95, 0.95, 0.95] : [0.96, 1.03, 0.92, 0.88, 0.94]
  );
  const rigScale = useTransform(
    [scrollRigScale, introScaleMult, xrayScaleMult],
    ([base, mult, xMult]: number[]) => base * mult * xMult
  );

  // Stay vivid and colorful across the entire site behind frosted tinted windows
  const stageOpacity = useTransform(
    smoothScroll,
    [0, w78, w95, m1, m4, 1],
    [1, 0.98, 0.9, 0.86, 0.86, 0.92]
  );

  // OLED screen boot illumination + keyboard backlight + deck bounce light
  const scrollScreenPower = useTransform(
    smoothScroll,
    [0, welcomeEnd * 0.22, welcomeEnd * 0.6],
    prefersReducedMotion ? [1, 1, 1] : [0, 0.45, 1]
  );
  const screenPower = useTransform(
    [scrollScreenPower, introBootPower, xrayInternalOpacity],
    ([s, b, x]: number[]) => Math.max(s, b, x)
  );
  const scrollKeyboardGlow = useTransform(
    smoothScroll,
    [welcomeEnd * 0.2, welcomeEnd * 0.65],
    prefersReducedMotion ? [0.85, 0.85] : [0, 0.85]
  );
  const keyboardGlowOpacity = useTransform(
    [scrollKeyboardGlow, introBootPower, introKeyWave, xrayInternalOpacity],
    ([s, b, w, x]: number[]) => Math.max(s, b * 0.95, w * 0.85, x * 0.9)
  );
  const scrollDeckBounce = useTransform(
    smoothScroll,
    [welcomeEnd * 0.28, welcomeEnd * 0.72],
    prefersReducedMotion ? [0.55, 0.55] : [0, 0.6]
  );
  const deckBounceOpacity = useTransform(
    [scrollDeckBounce, introBootPower, xrayInternalOpacity],
    ([s, b, x]: number[]) => Math.max(s, b * 0.7, x * 0.65)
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
          {/* 0. ORBITAL 3D TELEMETRY RINGS & PRECISION CALIBRATION RETICLES */}
          {/* ============================================================== */}
          <motion.div
            style={{
              opacity: introHaloOpacity,
              scale: introHaloScale,
              transform: "translateZ(-18px)",
              transformStyle: "preserve-3d",
            }}
            className="pointer-events-none absolute -inset-12 z-0 flex items-center justify-center sm:-inset-16"
          >
            {/* Outer Precision Telemetry Ring */}
            <motion.div
              style={{ rotateZ: haloRingSpinA }}
              className="absolute inset-0 rounded-full border border-dashed border-[#0D9488]/45"
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#0D9488] shadow-[0_0_10px_#0D9488]" />
              <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-sky-500" />
            </motion.div>

            {/* Inner Tilted Orbital Gyro Ring */}
            <motion.div
              style={{ rotateZ: haloRingSpinB }}
              className="absolute inset-8 rounded-full border border-[#2DD4BF]/35 shadow-[inset_0_0_24px_rgba(13,148,136,0.08)]"
            >
              <span className="absolute top-1/2 -left-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-emerald-500" />
              <span className="absolute top-1/2 -right-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyan-500" />
            </motion.div>
          </motion.div>

          {/* ============================================================== */}
          {/* 1. DISPLAY LID ASSEMBLY (Layer 7: Anchored at rear hinge edge) */}
          {/* ============================================================== */}
          <motion.div
            style={{
              x: lidX,
              y: lidY,
              z: lidZ,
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
                  transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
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

              {/* Mirror-Chrome Precision KH Emblem with subtle teal chamfer ring */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-400/65 bg-gradient-to-b from-white via-slate-100 to-slate-300 shadow-[0_8px_22px_rgba(15,23,42,0.16),0_0_0_1px_rgba(13,148,136,0.18),inset_0_1px_1px_rgba(255,255,255,1)] sm:h-16 sm:w-16">
                  <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                    KH
                  </span>
                </div>
                <span className="font-mono text-[9px] font-semibold tracking-[0.22em] text-slate-700 uppercase">
                  Kalahansa Hathurusinghe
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

            {/* 3D LID SLIM ALUMINUM EDGE WALLS (span flush from z=+2px inner glass to z=-2px outer shell) */}
            <div
              style={{
                transformOrigin: "left center",
                transform: "translateZ(2px) rotateY(90deg)",
              }}
              className="absolute inset-y-[10px] left-0 w-[4px] bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500"
            />
            <div
              style={{
                transformOrigin: "right center",
                transform: "translateZ(2px) rotateY(-90deg)",
              }}
              className="absolute inset-y-[10px] right-0 w-[4px] bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500"
            />
            <div
              style={{
                transformOrigin: "top center",
                transform: "translateZ(2px) rotateX(-90deg)",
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
                    transition={{ duration: 1.2, delay: 4.15, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-y-0 w-28 -skew-x-16 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                )}

                {/* Top OS Window Chrome */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/90" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/90" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
                    <span className="ml-2 font-mono text-[9px] text-slate-300 sm:text-[10px]">
                      kalahansa.dev — {activeSection}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[9px] font-medium text-[#5EEAD4] sm:text-[10px]">
                    <Award className="h-3 w-3" />
                    VisioNEX 2nd Runner Up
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
          {/* 2. ARTICULATED CLUTCH HINGE & DUAL TORQUE BRACKETS (Layer 5)    */}
          {/* ============================================================== */}
          <div
            style={{
              transformStyle: "preserve-3d",
              transform: "translateZ(-2px)",
            }}
            className="relative z-20 mx-auto -mb-1 flex h-2.5 w-[78%] items-center justify-between"
          >
            {/* Left Machined Steel Torque Hinge Bracket */}
            <motion.div
              style={{ x: hingeLeftX, z: hingeZ }}
              className="h-2.5 w-7 rounded-full border border-slate-500/70 bg-gradient-to-b from-slate-300 via-slate-500 to-slate-800 shadow-sm sm:w-10"
            />
            {/* Center Anodized Clutch Barrel */}
            <motion.div
              style={{ x: deckX, y: deckY, z: deckZ }}
              className="h-2.5 flex-1 mx-1 rounded-full bg-gradient-to-b from-slate-950 via-slate-700 to-slate-900 shadow-[0_2px_6px_rgba(15,23,42,0.5)]"
            />
            {/* Right Machined Steel Torque Hinge Bracket */}
            <motion.div
              style={{ x: hingeRightX, z: hingeZ }}
              className="h-2.5 w-7 rounded-full border border-slate-500/70 bg-gradient-to-b from-slate-300 via-slate-500 to-slate-800 shadow-sm sm:w-10"
            />
          </div>

          {/* ============================================================== */}
          {/* 3. MULTI-LAYER 3D UNIBODY BASE CHASSIS (Layers 1, 2, 3, 4, 6)  */}
          {/* ============================================================== */}
          <div
            style={{ transformStyle: "preserve-3d" }}
            className="relative z-10 aspect-[16/10.2] w-full"
          >
            {/* -------------------------------------------------------------- */}
            {/* LAYER 1: BOTTOM ALUMINUM UNIBODY SHELL + CNC RAILS + PORTS     */}
            {/* -------------------------------------------------------------- */}
            <motion.div
              style={{ y: bottomY, z: bottomZ, transformStyle: "preserve-3d" }}
              className="pointer-events-none absolute inset-0"
            >
              {/* Machined internal unibody tray floor + CNC mounting bosses (front-facing +Z) */}
              <div
                style={{
                  transform: "translateZ(-8px)",
                  backfaceVisibility: "hidden",
                }}
                className="absolute inset-[4px] flex flex-col justify-between rounded-[16px] border border-slate-400/55 bg-gradient-to-b from-[#CBD5E1] to-[#94A3B8] p-3"
              >
                <div className="flex justify-between opacity-65">
                  <span className="h-2 w-2 rounded-full border border-slate-700 bg-slate-400" />
                  <span className="h-1.5 w-16 rounded-full bg-slate-600/40" />
                  <span className="h-2 w-2 rounded-full border border-slate-700 bg-slate-400" />
                </div>
                <div className="mx-auto h-1/2 w-2/3 rounded-xl border border-dashed border-slate-600/35" />
                <div className="flex justify-between opacity-65">
                  <span className="h-2 w-2 rounded-full border border-slate-700 bg-slate-400" />
                  <span className="h-1.5 w-16 rounded-full bg-slate-600/40" />
                  <span className="h-2 w-2 rounded-full border border-slate-700 bg-slate-400" />
                </div>
              </div>

              {/* Detailed Bottom Anodized Floor Cover (rear-facing -Z for 360° orbit!) */}
              <div
                style={{
                  transform: "translateZ(-10px) rotateY(180deg)",
                  backfaceVisibility: "hidden",
                }}
                className="absolute inset-0 flex flex-col justify-between rounded-[18px] border border-slate-500/60 bg-gradient-to-br from-[#CBD5E1] via-[#94A3B8] to-[#64748B] p-4 shadow-inner"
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
                    Studio Unibody · KH-2026
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="h-3 w-3 rounded-full border border-slate-900/50 bg-slate-800 shadow-inner" />
                  <span className="h-3 w-3 rounded-full border border-slate-900/50 bg-slate-800 shadow-inner" />
                </div>
              </div>

              {/* Rear Anodized Thermal Exhaust Spine Wall (folds down into -Z from top edge) */}
              <div
                style={{
                  transformOrigin: "top center",
                  transform: "rotateX(-90deg)",
                }}
                className="absolute inset-x-[12px] top-0 flex h-[10px] items-center justify-center gap-2 border-t border-slate-500/80 bg-gradient-to-t from-[#334155] via-[#1E293B] to-[#0F172A]"
              >
                <span className="h-[3px] w-16 rounded-full bg-slate-950/90" />
                <span className="h-[3px] w-16 rounded-full bg-slate-950/90" />
              </div>

              {/* Front machined aluminum edge + thumb-scoop opener notch (folds down into -Z from bottom edge) */}
              <div
                style={{
                  transformOrigin: "bottom center",
                  transform: "rotateX(90deg)",
                }}
                className="absolute inset-x-[12px] bottom-0 flex h-[10px] items-end justify-center border-b border-slate-500/80 bg-gradient-to-b from-[#CBD5E1] via-[#B8C4D4] to-[#94A3B8]"
              >
                <span className="h-[5px] w-14 rounded-t-md bg-gradient-to-b from-slate-600/80 to-slate-400/50 shadow-inner" />
              </div>

              {/* Left aluminum wall with MagSafe + Dual Thunderbolt USB-C ports */}
              <div
                style={{
                  transformOrigin: "left center",
                  transform: "rotateY(90deg)",
                }}
                className="absolute inset-y-[16px] left-0 flex w-[10px] flex-col items-center justify-start gap-2.5 bg-gradient-to-r from-[#94A3B8] to-[#CBD5E1] py-4"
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
                className="absolute inset-y-[16px] right-0 flex w-[10px] flex-col items-center justify-start gap-2.5 bg-gradient-to-l from-[#94A3B8] to-[#CBD5E1] py-4"
              >
                <span className="h-4 w-[3px] rounded-sm bg-slate-950" />
                <span className="h-3 w-[3.5px] rounded-sm bg-slate-950" />
                <span className="h-2.5 w-[3px] rounded-full bg-slate-950" />
              </div>
            </motion.div>

            {/* -------------------------------------------------------------- */}
            {/* LAYER 2: DUAL-CELL LITHIUM-POLYMER BATTERY PACK & POWER BUS    */}
            {/* -------------------------------------------------------------- */}
            <motion.div
              style={{
                x: batteryX,
                y: batteryY,
                z: batteryZ,
                opacity: internalOpacity,
                transformStyle: "preserve-3d",
              }}
              className="pointer-events-none absolute inset-0 flex items-end justify-center pb-3 sm:pb-4"
            >
              <div
                style={{ transform: "translateZ(-6px)" }}
                className="relative flex h-[40%] w-[86%] items-stretch gap-1.5 rounded-xl border border-slate-700/70 bg-slate-950/90 p-1.5 shadow-[0_8px_22px_rgba(15,23,42,0.4)] sm:gap-2 sm:p-2"
              >
                {/* Glowing Teal Power Bus Bar along top of cells */}
                <div className="pointer-events-none absolute -top-1 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0D9488] via-[#5EEAD4] to-[#0284C7] shadow-[0_0_12px_rgba(45,212,191,0.8)]" />

                {[0, 1, 2, 3].map((cell) => (
                  <div
                    key={cell}
                    className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-md border border-slate-700/80 bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#090D16] p-1 sm:p-1.5"
                  >
                    <span className="h-0.5 w-full rounded-full bg-amber-500/45" />
                    <span className="text-center font-mono text-[5px] font-semibold tracking-wider text-slate-400 uppercase sm:text-[6.5px]">
                      {cell === 1 ? "99.6 Wh" : cell === 2 ? "Li-Po" : `C-0${cell + 1}`}
                    </span>
                    <span className="h-0.5 w-3/4 self-center rounded-full bg-[#2DD4BF]/35" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* -------------------------------------------------------------- */}
            {/* LAYER 3: TWIN SPINNING TURBINE FANS & COPPER VAPOR HEATPIPES   */}
            {/* -------------------------------------------------------------- */}
            <motion.div
              style={{
                x: thermalX,
                y: thermalY,
                z: thermalZ,
                opacity: internalOpacity,
                transformStyle: "preserve-3d",
              }}
              className="pointer-events-none absolute inset-0 flex items-start justify-center pt-3 sm:pt-4"
            >
              <div
                style={{ transform: "translateZ(-5px)" }}
                className="relative flex h-[44%] w-[86%] items-center justify-between rounded-xl border border-amber-500/30 bg-[#0B1220]/90 px-3 shadow-[0_10px_28px_rgba(15,23,42,0.45)] sm:px-5"
              >
                {/* Left Radial Turbine Blower Fan (Continuously Spinning) */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-slate-600 bg-slate-950 shadow-inner sm:h-16 sm:w-16">
                  <motion.div
                    style={{ rotate: fanSpinClockwise }}
                    className="relative flex h-full w-full items-center justify-center"
                  >
                    {FAN_BLADE_ANGLES.map((deg) => (
                      <span
                        key={deg}
                        style={{ transform: `rotate(${deg}deg)` }}
                        className="absolute h-[42%] w-[1.5px] origin-bottom bottom-1/2 bg-gradient-to-t from-slate-400 to-[#5EEAD4]/85"
                      />
                    ))}
                  </motion.div>
                  <span className="relative z-10 h-3.5 w-3.5 rounded-full border border-[#5EEAD4]/80 bg-slate-800 shadow-[0_0_8px_rgba(45,212,191,0.7)] sm:h-4 sm:w-4" />
                </div>

                {/* Dual Brushed Copper + Teal Cryo Vapor-Chamber Heatpipes */}
                <div className="relative mx-2 flex flex-1 flex-col items-center justify-center gap-1.5 sm:mx-4">
                  <div className="h-2 w-full rounded-full border border-amber-400/50 bg-gradient-to-r from-amber-600 via-amber-300 to-amber-600 shadow-[0_0_12px_rgba(245,158,11,0.3)] sm:h-2.5" />
                  <div className="flex h-6 w-12 items-center justify-center rounded-md border border-[#2DD4BF]/70 bg-gradient-to-br from-slate-800 to-slate-950 shadow-[0_0_16px_rgba(13,148,136,0.45)] sm:h-8 sm:w-16">
                    <span className="font-mono text-[5.5px] font-bold tracking-widest text-[#5EEAD4] uppercase sm:text-[7px]">
                      VAPOR-X
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full border border-teal-400/50 bg-gradient-to-r from-[#0F766E] via-[#5EEAD4] to-[#0284C7] shadow-[0_0_12px_rgba(45,212,191,0.4)] sm:h-2.5" />
                </div>

                {/* Right Radial Turbine Blower Fan (Counter-Rotating) */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-slate-600 bg-slate-950 shadow-inner sm:h-16 sm:w-16">
                  <motion.div
                    style={{ rotate: fanSpinCounter }}
                    className="relative flex h-full w-full items-center justify-center"
                  >
                    {FAN_BLADE_ANGLES.map((deg) => (
                      <span
                        key={deg}
                        style={{ transform: `rotate(${deg}deg)` }}
                        className="absolute h-[42%] w-[1.5px] origin-bottom bottom-1/2 bg-gradient-to-t from-slate-400 to-sky-400/85"
                      />
                    ))}
                  </motion.div>
                  <span className="relative z-10 h-3.5 w-3.5 rounded-full border border-sky-400/80 bg-slate-800 shadow-[0_0_8px_rgba(56,189,248,0.7)] sm:h-4 sm:w-4" />
                </div>
              </div>
            </motion.div>

            {/* -------------------------------------------------------------- */}
            {/* LAYER 4: OBSIDIAN LOGIC BOARD + IK·M4 QUANTUM NEURAL CORE      */}
            {/* -------------------------------------------------------------- */}
            <motion.div
              style={{
                z: coreZ,
                rotateZ: coreSpinZ,
                rotateX: introCoreTiltX,
                opacity: internalOpacity,
                transformStyle: "preserve-3d",
              }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div
                style={{ transform: "translateZ(-3px)" }}
                className="relative flex h-[54%] w-[74%] items-center justify-between overflow-hidden rounded-xl border border-[#2DD4BF]/70 bg-gradient-to-br from-[#070D19] via-[#0F172A] to-[#082F49] px-3 shadow-[0_14px_34px_rgba(13,148,136,0.36)] sm:px-5"
              >
                {/* Glowing Micro-Circuit Trace Grid */}
                <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#2DD4BF]/35" />
                <div className="pointer-events-none absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#2DD4BF]/65 to-transparent" />
                <div className="pointer-events-none absolute inset-y-3 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#38BDF8]/65 to-transparent" />

                {/* Left VRM Inductors + 32GB LPDDR5X Channel A */}
                <div className="relative z-10 flex flex-col gap-1">
                  <div className="h-4 w-7 rounded border border-slate-500/60 bg-slate-900 px-1 flex items-center justify-center sm:h-5 sm:w-10">
                    <span className="font-mono text-[4.5px] text-sky-300 sm:text-[6px]">RAM-A</span>
                  </div>
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-xs bg-amber-400/75" />
                    <span className="h-2 w-2 rounded-xs bg-amber-400/75" />
                    <span className="h-2 w-2 rounded-xs bg-teal-400/75" />
                  </div>
                </div>

                {/* Centered Elevated IK·M4 Quantum Neural Core + Spinning Energy Halo */}
                <div className="relative z-10 flex items-center justify-center">
                  <motion.div
                    style={{ rotate: coreDieRingSpin, opacity: corePulseGlow }}
                    className="absolute h-16 w-16 rounded-full border border-dashed border-[#5EEAD4]/75 sm:h-22 sm:w-22"
                  />
                  <motion.div
                    style={{ opacity: corePulseGlow }}
                    className="relative flex h-12 w-12 flex-col items-center justify-center rounded-xl border border-[#5EEAD4] bg-gradient-to-br from-[#0D9488] via-[#14B8A6] to-[#0284C7] shadow-[0_0_28px_rgba(45,212,191,0.85)] sm:h-16 sm:w-16"
                  >
                    <span className="font-mono text-[8px] font-bold tracking-widest text-white uppercase sm:text-[10px]">
                      KH·M4
                    </span>
                    <span className="font-mono text-[5.5px] tracking-wider text-teal-100 uppercase sm:text-[7px]">
                      Quantum
                    </span>
                  </motion.div>
                </div>

                {/* Right 2TB PCIe Gen5 NVMe Array + LPDDR5X Channel B */}
                <div className="relative z-10 flex flex-col items-end gap-1">
                  <div className="h-4 w-7 rounded border border-slate-500/60 bg-slate-900 px-1 flex items-center justify-center sm:h-5 sm:w-10">
                    <span className="font-mono text-[4.5px] text-emerald-300 sm:text-[6px]">NVMe</span>
                  </div>
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-xs bg-teal-400/75" />
                    <span className="h-2 w-2 rounded-xs bg-sky-400/75" />
                    <span className="h-2 w-2 rounded-xs bg-sky-400/75" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* -------------------------------------------------------------- */}
            {/* LAYER 6: BACKLIT KEYBOARD DECK & SLIDING FORCE-TOUCH TRACKPAD  */}
            {/* -------------------------------------------------------------- */}
            <motion.div
              style={{ x: deckX, y: deckY, z: deckZ, transformStyle: "preserve-3d" }}
              className="relative z-10 h-full w-full rounded-[18px] border border-slate-400/75 bg-gradient-to-b from-[#ECEFF4] via-[#E2E8F0] to-[#CBD5E1] p-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)] sm:p-3.5"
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

                {/* Recessed Anodized Black Scissor-Switch Keyboard Well */}
                <div className="relative flex flex-1 flex-col justify-between rounded-lg border border-slate-900/75 bg-[#0B111E] p-1.5 shadow-[inset_0_3px_7px_rgba(0,0,0,0.68),0_1px_0_rgba(255,255,255,0.65)] sm:p-2">
                  {/* Under-keycap ambient glow when open or during Stage 2 wave */}
                  <motion.div
                    style={{ opacity: keyboardGlowOpacity }}
                    className="pointer-events-none absolute inset-1 rounded-md bg-[radial-gradient(ellipse_82%_75%_at_50%_50%,rgba(45,212,191,0.38),rgba(56,189,248,0.2)_65%,transparent_100%)] blur-[2px]"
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

              {/* Sliding Force-Touch Glass Trackpad + Haptic Taptic Coil Reveal */}
              <div className="relative z-10 mx-auto mt-2.5 h-[33%] w-[38%] sm:mt-3">
                {/* Copper Haptic Taptic Actuator Pocket beneath Trackpad */}
                <motion.div
                  style={{ opacity: internalOpacity }}
                  className="pointer-events-none absolute inset-1 flex items-center justify-center rounded-lg border border-amber-500/40 bg-slate-900/90"
                >
                  <span className="h-3 w-8 rounded-full border border-amber-400/70 bg-gradient-to-r from-amber-600 via-amber-300 to-amber-600 sm:h-4 sm:w-12" />
                </motion.div>

                <motion.div
                  style={{ y: trackpadY, z: trackpadZ }}
                  className="relative h-full w-full rounded-xl border border-slate-400/65 bg-gradient-to-b from-[#E2E8F0] to-[#CBD5E1] shadow-[inset_0_1px_3px_rgba(15,23,42,0.16),0_1px_0_rgba(255,255,255,0.8)]"
                >
                  <div className="pointer-events-none absolute inset-0 rounded-xl bg-[linear-gradient(130deg,rgba(255,255,255,0.45)_0%,transparent_48%)]" />
                </motion.div>
              </div>
            </motion.div>

            {/* -------------------------------------------------------------- */}
            {/* STAGE 2: DUAL-AXIS HOLOGRAPHIC CALIBRATION LASER PLANES        */}
            {/* -------------------------------------------------------------- */}
            <motion.div
              style={{
                z: introLaserZ,
                opacity: introLaserOpacity,
              }}
              className="pointer-events-none absolute -inset-4 z-40 overflow-hidden rounded-3xl border border-[#2DD4BF]/85 bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.22)_0%,rgba(56,189,248,0.12)_55%,transparent_80%)] shadow-[0_0_32px_rgba(13,148,136,0.45)]"
            >
              <div className="h-full w-full rounded-3xl bg-[linear-gradient(to_bottom,transparent_46%,rgba(45,212,191,0.42)_50%,transparent_54%)]" />
              {/* Sweeping Cross-Scan Laser Beam */}
              <motion.div
                style={{ x: introCrossBeamX }}
                className="pointer-events-none absolute inset-y-0 w-20 -skew-x-12 bg-gradient-to-r from-transparent via-[#5EEAD4]/55 to-transparent"
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
