import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { synapticBridge } from "../core/synapticReconciler";

let activeLenis: Lenis | null = null;

export function smoothScrollTo(
  target: HTMLElement | number | string,
  offset = -84
) {
  if (typeof window === "undefined") return;

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset,
      duration: 1.15,
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }

  const el =
    typeof target === "string"
      ? document.getElementById(target.replace(/^#/, ""))
      : target;
  if (!el) return;

  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
  window.scrollTo({ top: y, behavior: "smooth" });
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Physics-based smooth scrolling provider powered by Lenis.
 * Synchronizes smooth wheel inertia across sections (Projects, Bento, 3D Lab,
 * Skills, Timeline, Contact), routes #hash anchors smoothly, and pauses wheel
 * scrolling automatically when interactive modals are open.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
    });
    activeLenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    // Pause background Lenis scroll while modal dialogs are open
    const syncModalScrollLock = () => {
      const snap = synapticBridge.getSnapshot();
      const anyModalOpen =
        snap.cortexModalOpen ||
        snap.commandPaletteOpen ||
        snap.resumeModalOpen ||
        Boolean(snap.selectedProjectSlug);

      if (anyModalOpen) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const unsubSynapse = synapticBridge.subscribe(syncModalScrollLock);
    syncModalScrollLock();

    // Smoothly route all internal #anchor link navigations through Lenis
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const destination = document.getElementById(href.slice(1));
      if (!destination) return;

      event.preventDefault();
      lenis.scrollTo(destination, {
        offset: href === "#welcome" ? 0 : -84,
        duration: 1.15,
      });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      unsubSynapse();
      window.cancelAnimationFrame(rafId);
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
