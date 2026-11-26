import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { synapticBridge } from "../core/synapticReconciler";

let activeLenis: Lenis | null = null;

export function smoothScrollTo(
  target: HTMLElement | number | string,
  offset = -84
) {
  if (typeof window === "undefined") return;

  let resolvedTarget: HTMLElement | number | null = null;
  let resolvedOffset = offset;

  if (typeof target === "number") {
    resolvedTarget = target;
  } else if (typeof target === "string") {
    const cleanId = target.replace(/^#/, "");
    if (cleanId === "welcome" || cleanId === "top") {
      resolvedTarget = 0;
      resolvedOffset = 0;
    } else {
      resolvedTarget = document.getElementById(cleanId);
    }
  } else {
    resolvedTarget = target;
  }

  if (resolvedTarget === null) return;

  if (activeLenis) {
    activeLenis.start();
    activeLenis.scrollTo(resolvedTarget, {
      offset: resolvedOffset,
      duration: 1.05,
      force: true,
    });
    return;
  }

  if (typeof resolvedTarget === "number") {
    window.scrollTo({ top: Math.max(0, resolvedTarget), behavior: "smooth" });
    return;
  }

  const y = Math.max(
    0,
    resolvedTarget.getBoundingClientRect().top + window.scrollY + resolvedOffset
  );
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

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo(0, 0);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
    });
    activeLenis = lenis;
    lenis.scrollTo(0, { immediate: true, force: true });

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

      const cleanId = href.slice(1);
      if (cleanId === "welcome" || cleanId === "top") {
        event.preventDefault();
        lenis.scrollTo(0, {
          duration: 1.05,
          force: true,
        });
        return;
      }

      const destination = document.getElementById(cleanId);
      if (!destination) return;

      event.preventDefault();
      lenis.scrollTo(destination, {
        offset: -84,
        duration: 1.05,
        force: true,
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
