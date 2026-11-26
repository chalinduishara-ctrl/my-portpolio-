import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Smartphone,
  Bot,
  Activity,
  Server,
  Code2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  X,
  ArrowUpRight,
  Github,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

const PORTFOLIO_CARDS = [
  {
    id: 'identity',
    index: '01',
    tag: 'CORE IDENTITY',
    title: 'M.L.C. Ishara Kalahansa',
    subtitle: 'Full-Stack, Flutter & AI Architect',
    accent: '#00F5D4',
    icon: User,
    summary:
      'Engineering cross-platform Flutter applications, autonomous AI agents, high-concurrency backend APIs, and interactive 3D web experiences.',
    metrics: [
      { label: 'GITHUB REPOS', value: '7+ Public' },
      { label: 'PRIMARY STACK', value: 'Flutter • AI • Node' },
    ],
    highlights: [
      'Full Name: M.L.C. Ishara Kalahansa Hathurusinghe',
      'Creator of Nature Travels (100+ Sri Lanka Hubs) & Shadow AI',
      'Specialized in 60FPS Mobile & Web UI/UX Architecture',
      'Available for Full-Stack, Mobile & AI Engineering Roles',
    ],
    link: 'https://github.com/chalinduishara-ctrl',
    linkText: 'VISIT GITHUB PROFILE',
  },
  {
    id: 'flutter',
    index: '02',
    tag: 'MOBILE ECOSYSTEM',
    title: 'Nature Travels App',
    subtitle: 'Flutter • Dart • Live Map Spots',
    accent: '#10B981',
    icon: Smartphone,
    summary:
      'Production-grade Flutter application showcasing Sri Lanka’s 100+ nature hubs, interactive map spots, community echo feeds, and live profiles.',
    metrics: [
      { label: 'MODULES', value: '11+ Dart Core Files' },
      { label: 'COVERAGE', value: '100+ Nature Hubs' },
    ],
    highlights: [
      'sri_lanka_100_hubs.dart & nature_hub_page.dart',
      'map_spots_page.dart & travel_directory_page.dart',
      'community_echo_page.dart & live_profile_page.dart',
      'app_theme_manager.dart & custom profile_widgets.dart',
    ],
    link: 'https://github.com/chalinduishara-ctrl/nature-travels',
    linkText: 'OPEN FLUTTER REPO',
  },
  {
    id: 'ai-core',
    index: '03',
    tag: 'NEURAL & AI',
    title: 'Shadow AI & Engine',
    subtitle: 'Autonomous AI • Model Backend',
    accent: '#38BDF8',
    icon: Bot,
    summary:
      'Next-generation AI assistant and high-speed backend inference server built for intelligent task execution and real-time streaming.',
    metrics: [
      { label: 'REPOSITORIES', value: 'shadow-ai & Ai-backend' },
      { label: 'ARCHITECTURE', value: 'Neural Microservices' },
    ],
    highlights: [
      'Shadow AI autonomous intelligent assistant workflow',
      'Scalable AI Backend API for low-latency model inference',
      'Context-aware prompt routing and streaming responses',
      'Modular full-stack integration for web & mobile clients',
    ],
    link: 'https://github.com/chalinduishara-ctrl/shadow-ai',
    linkText: 'EXPLORE SHADOW AI',
  },
  {
    id: 'system-tools',
    index: '04',
    tag: 'SYSTEM TELEMETRY',
    title: 'Monitor & Isha Cleaner',
    subtitle: 'Hardware Telemetry • OS Optimizer',
    accent: '#F59E0B',
    icon: Activity,
    summary:
      'High-precision system utilities designed to monitor real-time CPU/RAM telemetry and automate deep OS cache optimization.',
    metrics: [
      { label: 'UTILITIES', value: 'Monitor + Cleaner' },
      { label: 'TELEMETRY', value: 'Real-Time 60FPS' },
    ],
    highlights: [
      'System-Resource-Monitor: Live CPU threads & memory tracking',
      'isha_cleaner: Automated deep scan & cache purge engine',
      'Lightweight footprint with high-speed execution',
      'Built for developers & power users to maximize performance',
    ],
    link: 'https://github.com/chalinduishara-ctrl/System-Resource-Monitor',
    linkText: 'VIEW SYSTEM MONITOR',
  },
  {
    id: 'backend-apis',
    index: '05',
    tag: 'SERVER INFRASTRUCTURE',
    title: 'Enterprise Backends',
    subtitle: 'Node.js • REST APIs • Cloud Sync',
    accent: '#EC4899',
    icon: Server,
    summary:
      'Resilient backend services powering mobile and AI platforms with JWT security, fast database queries, and clean RESTful routing.',
    metrics: [
      { label: 'SERVICES', value: '3 Dedicated Repos' },
      { label: 'SECURITY', value: 'JWT + Auth Middleware' },
    ],
    highlights: [
      'nature-travels-backend: API for 100+ hubs & user profiles',
      'backend: Core enterprise server architecture & routing',
      'Ai-backend: High-concurrency AI model server gateway',
      'Optimized for scalability, security, and low response times',
    ],
    link: 'https://github.com/chalinduishara-ctrl/nature-travels-backend',
    linkText: 'INSPECT BACKEND REPO',
  },
  {
    id: 'tech-arsenal',
    index: '06',
    tag: 'TECH ARSENAL',
    title: 'Full-Stack Mastery',
    subtitle: 'Frontend • Mobile • Backend • 3D',
    accent: '#A855F7',
    icon: Code2,
    summary:
      'End-to-end product engineering combining modern reactive UI frameworks, cross-platform mobile SDKs, and cloud-ready backends.',
    metrics: [
      { label: 'EXPERIENCE', value: 'Full-Lifecycle Dev' },
      { label: 'CONTACT', value: '+94 77 424 5641' },
    ],
    highlights: [
      'Mobile & Web: Flutter, Dart, React 19, Tailwind CSS, Three.js',
      'Backend & AI: Node.js, REST APIs, LLM Integration, Python',
      'Tools & OS: Git, GitHub, Linux (Ubuntu), Firebase Hosting',
      'Direct Email: chalinduishara@gmail.com',
    ],
    link: 'https://wa.me/94774245641',
    linkText: 'CHAT ON WHATSAPP',
  },
];

export default function TerminalWidget({ setCursorVariant, onSound }) {
  const ringRef = useRef(null);
  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const lastXRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const isHorizontalSwipeRef = useRef(false);

  const [autoSpin, setAutoSpin] = useState(true);
  const [selectedCard, setSelectedCard] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [radius, setRadius] = useState(380);

  const cardCount = PORTFOLIO_CARDS.length;
  const angleStep = 360 / cardCount;

  // Responsive 3D Ring Radius
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 480) setRadius(235);
      else if (w < 768) setRadius(285);
      else if (w < 1024) setRadius(340);
      else setRadius(410);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius, { passive: true });
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  // 60FPS GPU Physics Loop
  useEffect(() => {
    let rafId;
    const updateRing = () => {
      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.01) {
          rotationRef.current += velocityRef.current;
          velocityRef.current *= 0.94;
        } else if (autoSpin && !selectedCard) {
          rotationRef.current -= 0.18;
        }
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${rotationRef.current.toFixed(2)}deg)`;
      }

      const normalized = ((-rotationRef.current % 360) + 360) % 360;
      const currentIdx = Math.round(normalized / angleStep) % cardCount;
      setActiveIndex((prev) => (prev !== currentIdx ? currentIdx : prev));

      rafId = requestAnimationFrame(updateRing);
    };

    rafId = requestAnimationFrame(updateRing);
    return () => cancelAnimationFrame(rafId);
  }, [autoSpin, selectedCard, radius, angleStep, cardCount]);

  // Step Rotation Controls
  const rotateByStep = useCallback(
    (direction) => {
      setAutoSpin(false);
      velocityRef.current = 0;
      if (onSound) onSound('click');
      const currentSnap =
        Math.round(rotationRef.current / angleStep) * angleStep;
      const target = currentSnap + direction * angleStep;
      const diff = target - rotationRef.current;
      velocityRef.current = diff * 0.14;
    },
    [angleStep, onSound]
  );

  // WCAG Keyboard Navigation (ArrowLeft, ArrowRight, Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedCard && e.key === 'Escape') {
        setSelectedCard(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCard]);

  // Desktop Mouse Drag
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    dragDistanceRef.current = 0;
    velocityRef.current = 0;
  };

  const handleMouseMove = (e) => {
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

  // Mobile Touch Drag
  const handleTouchStart = (e) => {
    if (!e.touches || !e.touches[0]) return;
    isDraggingRef.current = true;
    isHorizontalSwipeRef.current = false;
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    lastXRef.current = e.touches[0].clientX;
    dragDistanceRef.current = 0;
    velocityRef.current = 0;
  };

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current || !e.touches || !e.touches[0]) return;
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

  const handleCardClick = (card) => {
    if (dragDistanceRef.current < 10) {
      if (onSound) onSound('modal');
      setSelectedCard(card);
    }
  };

  return (
    <div
      tabIndex={0}
      aria-label="Interactive 3D Portfolio Carousel. Use Left and Right arrow keys to rotate."
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') rotateByStep(1);
        if (e.key === 'ArrowRight') rotateByStep(-1);
      }}
      className="relative w-full select-none outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4]/60 rounded-3xl"
    >
      {/* Top Interactive HUD Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 px-3 sm:px-5 py-3 rounded-2xl bg-[#070b16]/90 border border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00F5D4] animate-pulse" />
          <span className="font-mono text-[11px] sm:text-xs text-white tracking-wider">
            ACTIVE NODE:{' '}
            <strong className="text-[#00F5D4]">
              {PORTFOLIO_CARDS[activeIndex]?.index} //{' '}
              {PORTFOLIO_CARDS[activeIndex]?.tag}
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => rotateByStep(1)}
            aria-label="Rotate Carousel Left"
            className="p-2 rounded-xl bg-white/[0.05] hover:bg-[#00F5D4] active:bg-[#00F5D4] text-white hover:text-[#050508] active:text-[#050508] border border-white/10 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (onSound) onSound('click');
              setAutoSpin((prev) => !prev);
            }}
            className={`px-3 py-1.5 rounded-xl font-mono text-[10px] sm:text-xs tracking-wider border flex items-center gap-1.5 transition-all ${
              autoSpin
                ? 'bg-[#00F5D4]/15 text-[#00F5D4] border-[#00F5D4]/50'
                : 'bg-white/[0.05] text-[#9CA3AF] border-white/10 hover:text-white'
            }`}
          >
            <RotateCw
              className={`w-3.5 h-3.5 ${autoSpin ? 'animate-spin' : ''}`}
            />
            <span>{autoSpin ? 'AUTO-SPIN ON' : 'PAUSED'}</span>
          </button>

          <button
            type="button"
            onClick={() => rotateByStep(-1)}
            aria-label="Rotate Carousel Right"
            className="p-2 rounded-xl bg-white/[0.05] hover:bg-[#00F5D4] active:bg-[#00F5D4] text-white hover:text-[#050508] active:text-[#050508] border border-white/10 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Carousel Viewport */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          perspective: '1200px',
          touchAction: 'pan-y',
        }}
        className="relative w-full h-[430px] sm:h-[470px] flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#070b16]/60 via-[#050508]/80 to-[#070b16]/60 border border-white/10 cursor-grab active:cursor-grabbing"
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(ellipse_at_bottom,rgba(0,245,212,0.15),transparent_70%)]" />

        {/* 3D Rotating Ring */}
        <div
          ref={ringRef}
          style={{
            transformStyle: 'preserve-3d',
            transform: `translateZ(${-radius}px) rotateY(0deg)`,
          }}
          className="relative w-[260px] sm:w-[310px] h-[350px] sm:h-[380px] will-change-transform"
        >
          {PORTFOLIO_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const cardAngle = idx * angleStep;

            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(card)}
                onMouseEnter={() => {
                  setCursorVariant && setCursorVariant('interactive');
                  if (onSound) onSound('hover');
                }}
                onMouseLeave={() =>
                  setCursorVariant && setCursorVariant('default')
                }
                style={{
                  transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: 'visible',
                }}
                className="absolute inset-0 rounded-3xl bg-[#080d1a]/95 border border-white/15 hover:border-[#00F5D4]/70 p-5 sm:p-6 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-colors duration-300 transform-gpu"
              >
                <div
                  className="h-1 w-full rounded-full mb-3"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)`,
                  }}
                />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold tracking-wider border"
                      style={{
                        color: card.accent,
                        borderColor: `${card.accent}45`,
                        backgroundColor: `${card.accent}15`,
                      }}
                    >
                      {card.index} // {card.tag}
                    </span>

                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${card.accent}18`,
                        borderColor: `${card.accent}50`,
                      }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{ color: card.accent }}
                      />
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-1 truncate">
                    {card.title}
                  </h3>
                  <p
                    className="font-mono text-[11px] mb-3 truncate"
                    style={{ color: card.accent }}
                  >
                    {card.subtitle}
                  </p>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed line-clamp-3">
                    {card.summary}
                  </p>
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {card.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-black/50 border border-white/[0.07] p-2"
                      >
                        <span className="block font-mono text-[9px] text-[#6B7280] uppercase">
                          {m.label}
                        </span>
                        <span className="font-mono text-[11px] text-white font-semibold truncate block">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="w-full py-2.5 px-3 rounded-xl bg-white/[0.06] hover:bg-[#00F5D4] hover:text-[#050508] border border-white/10 font-mono text-[10px] font-semibold tracking-wider text-white flex items-center justify-between transition-colors">
                    <span>TAP TO INSPECT</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Swipe/Drag Instruction Pill */}
        <div className="pointer-events-none absolute bottom-3 inset-x-0 flex justify-center">
          <div className="px-3.5 py-1 rounded-full bg-black/70 border border-white/10 font-mono text-[10px] text-[#9CA3AF] tracking-wider">
            ← SWIPE / DRAG OR USE ARROW KEYS TO SPIN 3D RING →
          </div>
        </div>
      </div>

      {/* Detailed Modal Popup when a Card is Tapped */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-[#080d1a] border border-white/20 p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              <div
                className="absolute top-0 inset-x-0 h-1.5"
                style={{ backgroundColor: selectedCard.accent }}
              />

              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span
                    className="inline-block px-3 py-1 rounded-full font-mono text-[10px] font-bold tracking-wider border mb-2"
                    style={{
                      color: selectedCard.accent,
                      borderColor: `${selectedCard.accent}50`,
                      backgroundColor: `${selectedCard.accent}15`,
                    }}
                  >
                    {selectedCard.index} // {selectedCard.tag}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {selectedCard.title}
                  </h3>
                  <p
                    className="font-mono text-xs mt-1"
                    style={{ color: selectedCard.accent }}
                  >
                    {selectedCard.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedCard(null)}
                  className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.15] text-white border border-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-[#D1D5DB] leading-relaxed mb-6">
                {selectedCard.summary}
              </p>

              <div className="space-y-2.5 mb-7">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#9CA3AF]">
                  KEY ARCHITECTURE HIGHLIGHTS:
                </div>
                {selectedCard.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] p-3 text-xs text-white"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: selectedCard.accent }}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={selectedCard.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3.5 px-5 rounded-xl bg-[#00F5D4] text-[#050508] font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,245,212,0.4)] hover:opacity-95 transition-opacity"
                >
                  <Github className="w-4 h-4" />
                  <span>{selectedCard.linkText}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => setSelectedCard(null)}
                  className="py-3.5 px-5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white font-mono text-xs border border-white/10 transition-colors"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}