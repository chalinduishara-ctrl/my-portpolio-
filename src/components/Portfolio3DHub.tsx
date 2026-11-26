import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";
import {
  Activity,
  ArrowUpRight,
  Bot,
  ChevronLeft,
  ChevronRight,
  Code2,
  Layers,
  RotateCw,
  Server,
  Smartphone,
} from "lucide-react";
import { HUB_3D_CARDS, type HubCardItem } from "../data/portfolioData";
import { quantumKernel } from "../core/quantumKernel";
import { synapticBridge } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";
import {
  computeActiveRingIndex,
  shortestAngleDeltaDeg,
} from "../utils/transformMath";
import { QuantumGlassContainer } from "./QuantumGlassContainer";
import { smoothScrollTo } from "./SmoothScrollProvider";

function HubCardIcon({ id }: { id: string }) {
  switch (id) {
    case "flutter":
      return (
        <Smartphone className="h-4 w-4 text-emerald-700" aria-hidden="true" />
      );
    case "cortex":
    case "shadow":
      return <Bot className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />;
    case "system-tools":
      return (
        <Activity className="h-4 w-4 text-sky-700" aria-hidden="true" />
      );
    case "backend-apis":
      return <Server className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />;
    default:
      return <Code2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />;
  }
}

export function Portfolio3DHub() {
  const ringRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);
  const targetRotationRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const lastXRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const isHorizontalSwipeRef = useRef(false);

  const [autoSpin, setAutoSpin] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [radius, setRadius] = useState(395);

  const cardCount = HUB_3D_CARDS.length;
  const angleStep = 360 / cardCount;

  // Responsive 3D Ring Radius for all viewport widths
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 360) setRadius(175);
      else if (w < 440) setRadius(205);
      else if (w < 640) setRadius(245);
      else if (w < 768) setRadius(290);
      else if (w < 1024) setRadius(340);
      else if (w < 1440) setRadius(400);
      else setRadius(440);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius, { passive: true });
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  // 60FPS Delta-Time Normalized GPU 3D Ring Loop with Smooth Spring Snap Target
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateRing = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!isDraggingRef.current) {
        if (targetRotationRef.current !== null) {
          const diff = targetRotationRef.current - rotationRef.current;
          const alpha = 1 - Math.exp(-9.5 * dt);
          rotationRef.current += diff * alpha;
          if (Math.abs(diff) < 0.05) {
            rotationRef.current = targetRotationRef.current;
            targetRotationRef.current = null;
          }
        } else if (Math.abs(velocityRef.current) > 0.01) {
          rotationRef.current += velocityRef.current * (dt * 60);
          velocityRef.current *= Math.pow(0.035, dt);
          if (Math.abs(velocityRef.current) < 0.015) {
            velocityRef.current = 0;
          }
        } else if (autoSpin && !prefersReducedMotion) {
          rotationRef.current -= 9.5 * dt;
        }
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(0, 0, ${-radius}px) rotateY(${rotationRef.current.toFixed(3)}deg)`;
      }

      const currentIdx = computeActiveRingIndex(rotationRef.current, cardCount);
      setActiveIndex((prev) => (prev !== currentIdx ? currentIdx : prev));

      rafId = requestAnimationFrame(updateRing);
    };

    rafId = requestAnimationFrame(updateRing);
    return () => cancelAnimationFrame(rafId);
  }, [autoSpin, radius, cardCount]);

  const rotateByStep = useCallback(
    (direction: 1 | -1) => {
      setAutoSpin(false);
      velocityRef.current = 0;
      spatialAudio.play("click");
      quantumKernel.triggerPulse(0.65, 0.5, 0.5);
      const baseAngle = targetRotationRef.current ?? rotationRef.current;
      const snapped = Math.round(baseAngle / angleStep) * angleStep;
      targetRotationRef.current = snapped + direction * angleStep;
    },
    [angleStep]
  );

  const focusNodeIndex = useCallback(
    (idx: number) => {
      setAutoSpin(false);
      velocityRef.current = 0;
      spatialAudio.play("click");
      quantumKernel.triggerPulse(0.65, 0.5, 0.5);

      const current = rotationRef.current;
      const delta = shortestAngleDeltaDeg(current, idx, cardCount);
      targetRotationRef.current = current + delta;
    },
    [cardCount]
  );

  const handleMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    targetRotationRef.current = null;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    dragDistanceRef.current = 0;
    velocityRef.current = 0;
  };

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    dragDistanceRef.current += Math.abs(deltaX);
    rotationRef.current += deltaX * 0.38;
    velocityRef.current = deltaX * 0.25;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (!e.touches?.[0]) return;
    isDraggingRef.current = true;
    targetRotationRef.current = null;
    isHorizontalSwipeRef.current = false;
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    lastXRef.current = e.touches[0].clientX;
    dragDistanceRef.current = 0;
    velocityRef.current = 0;
  };

  const handleTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !e.touches?.[0]) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const totalDeltaX = Math.abs(currentX - startXRef.current);
    const totalDeltaY = Math.abs(currentY - startYRef.current);

    if (!isHorizontalSwipeRef.current) {
      if (totalDeltaX > 6 && totalDeltaX > totalDeltaY) {
        isHorizontalSwipeRef.current = true;
      } else if (totalDeltaY > 12) {
        isDraggingRef.current = false;
        return;
      }
    }

    const deltaX = currentX - lastXRef.current;
    lastXRef.current = currentX;
    dragDistanceRef.current += Math.abs(deltaX);
    rotationRef.current += deltaX * 0.52;
    velocityRef.current = deltaX * 0.32;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
    isHorizontalSwipeRef.current = false;
  };

  // Directly open the matching Project Case Study Drawer or jump to Contact!
  const handleCardAction = (card: HubCardItem) => {
    if (dragDistanceRef.current >= 10) return;
    spatialAudio.play("modal");
    quantumKernel.triggerPulse(0.95, 0.5, 0.5);
    if (card.projectSlug) {
      synapticBridge.inspectProject(card.projectSlug);
    } else if (card.targetSection) {
      smoothScrollTo(card.targetSection);
    }
  };

  const activeNode = HUB_3D_CARDS[activeIndex] ?? HUB_3D_CARDS[0];

  return (
    <div
      tabIndex={0}
      aria-label="Interactive 3D Systems Hub. Use Left and Right arrow keys to rotate."
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          rotateByStep(1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          rotateByStep(-1);
        }
      }}
      className="rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
    >
      {/* Telemetry & Orbit Controls Bar */}
      <QuantumGlassContainer
        accent="cyan"
        padding="sm"
        interactive={false}
        className="mb-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <Layers
              className="h-3.5 w-3.5 text-[#0D9488]"
              aria-hidden="true"
            />
            <span className="text-slate-500">Active System:</span>
            <span className="font-semibold text-[#0D9488]">
              {activeNode.index} · {activeNode.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => rotateByStep(1)}
              aria-label="Rotate 3D ring left"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/15 bg-white/45 text-slate-900 transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                spatialAudio.play("click");
                targetRotationRef.current = null;
                setAutoSpin((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-[11px] font-semibold whitespace-nowrap transition-colors ${
                autoSpin
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-900/15 bg-white/45 text-slate-900 hover:text-slate-950"
              }`}
            >
              <RotateCw
                className={`h-3.5 w-3.5 ${autoSpin ? "animate-spin" : ""}`}
                style={{ animationDuration: "4.5s" }}
                aria-hidden="true"
              />
              <span>{autoSpin ? "Auto-Orbit On" : "Paused"}</span>
            </button>

            <button
              type="button"
              onClick={() => rotateByStep(-1)}
              aria-label="Rotate 3D ring right"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/15 bg-white/45 text-slate-900 transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </QuantumGlassContainer>

      {/* 3D Carousel Stage */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          perspective: "1300px",
          touchAction: "pan-y",
        }}
        className="relative flex h-[395px] xs:h-[420px] sm:h-[455px] w-full cursor-grab items-center justify-center overflow-hidden rounded-2xl border border-teal-600/30 bg-teal-50/35 select-none active:cursor-grabbing"
      >
        <div
          ref={ringRef}
          style={{
            transformStyle: "preserve-3d",
            transform: `translate3d(0, 0, ${-radius}px) rotateY(0deg)`,
          }}
          className="relative h-[315px] w-[232px] xs:h-[335px] xs:w-[260px] sm:h-[360px] sm:w-[300px] will-change-transform"
        >
          {HUB_3D_CARDS.map((card, idx) => {
            const cardAngle = idx * angleStep;
            const isFront = idx === activeIndex;
            const glassTone =
              idx % 3 === 0
                ? "quantum-3d-emerald"
                : idx % 3 === 1
                  ? "quantum-3d-cobalt"
                  : "quantum-3d-cyan";
            return (
              <div
                key={card.id}
                onClick={() => handleCardAction(card)}
                onMouseEnter={() => spatialAudio.play("hover")}
                style={{
                  transform: `rotateY(${cardAngle}deg) translate3d(0, 0, ${radius}px)`,
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
                className={`${glassTone} absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border p-3 xs:p-4 sm:p-5 transition-[border-color,opacity] duration-200 ${
                  isFront
                    ? "border-[#0D9488]/70 opacity-100 shadow-[0_20px_52px_rgba(13,148,136,0.16)]"
                    : "border-slate-900/15 opacity-90 shadow-[0_14px_38px_rgba(15,23,42,0.08)] hover:border-[#0D9488]/45 hover:opacity-100"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#0D9488]/50 to-transparent"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[10px] xs:text-[11px] font-semibold text-[#0F766E]">
                      {card.index} · {card.tag}
                    </span>
                    <span className="flex h-7 w-7 xs:h-8 xs:w-8 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-white/85">
                      <HubCardIcon id={card.id} />
                    </span>
                  </div>

                  <h3 className="mt-2 xs:mt-3 truncate font-display text-base xs:text-lg sm:text-xl font-bold text-slate-950">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 truncate font-mono text-[10px] xs:text-[11px] font-semibold text-emerald-700">
                    {card.subtitle}
                  </p>
                  <p className="mt-2 xs:mt-3 line-clamp-2 xs:line-clamp-3 text-[11px] xs:text-xs font-medium leading-relaxed text-slate-900">
                    {card.summary}
                  </p>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                    {card.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="min-w-0 rounded-xl border border-sky-500/35 bg-white/75 p-2 sm:p-2.5"
                      >
                        <div className="truncate font-mono text-[8.5px] sm:text-[9px] font-bold text-slate-800 uppercase">
                          {m.label}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[10.5px] sm:text-[11px] font-bold text-slate-950">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardAction(card);
                    }}
                    className="flex w-full items-center justify-between rounded-xl bg-slate-950 px-3 sm:px-3.5 py-2 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#0D9488]"
                  >
                    <span>
                      {card.projectSlug ? "Open Case Study" : "Go to Contact"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="pointer-events-none absolute inset-x-3 bottom-2.5 text-center font-mono text-[9.5px] sm:text-[10px] tracking-wider text-slate-500">
          ← Drag or swipe<span className="hidden sm:inline">, or press Left / Right keys</span> to inspect systems →
        </p>
      </div>

      {/* Direct 6-Node Orbital Selector Strip */}
      <div
        role="tablist"
        aria-label="Jump directly to 3D system card"
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {HUB_3D_CARDS.map((card, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={card.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => focusNodeIndex(idx)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left font-mono text-[11px] transition-colors ${
                selected
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-900/10 bg-white text-slate-600 hover:border-slate-900/30 hover:text-slate-950"
              }`}
            >
              <span className="shrink-0 font-bold tabular-nums">
                {card.index}
              </span>
              <span className="truncate">{card.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
