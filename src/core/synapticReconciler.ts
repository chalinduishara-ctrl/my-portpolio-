/**
 * PROJECT SINGULARITY-OS // Plane 2: Synaptic Micro-Reconciler
 *
 * Reactive state bridge and Web Worker communication layer.
 * Uses SharedArrayBuffer + Atomics when crossOriginIsolated is available,
 * and falls back cleanly to zero-overhead Float64Array MessageChannel sync
 * in standard browser contexts without COOP/COEP headers.
 */

import { useSyncExternalStore } from "react";
import { quantumKernel, type QuantumUniforms } from "./quantumKernel";

export type SynapticTransportMode = "SharedArrayBuffer" | "WorkerMessageChannel";

export interface SynapticState {
  activeSection: string;
  cortexModalOpen: boolean;
  commandPaletteOpen: boolean;
  resumeModalOpen: boolean;
  selectedProjectSlug: string | null;
  transportMode: SynapticTransportMode;
  workerTicks: number;
  harmonicIndex: number;
  cursorEnergy: number;
}

// Shared ring buffer layout (Float64 slots)
// [0] normX, [1] normY, [2] velocity, [3] harmonicIndex, [4] workerTicks
const BUFFER_SLOTS = 8;

const WORKER_SCRIPT = `
let sharedView = null;
let localTicks = 0;

self.onmessage = (e) => {
  const msg = e.data;
  if (msg.type === "INIT_SAB" && msg.buffer) {
    sharedView = new Float64Array(msg.buffer);
    return;
  }
  if (msg.type === "TICK") {
    localTicks++;
    const x = msg.x;
    const y = msg.y;
    const v = msg.velocity;
    const harmonic = 1.0 + Math.sin(localTicks * 0.08) * 0.15 + Math.min(0.65, v * 0.4);
    if (sharedView) {
      sharedView[0] = x;
      sharedView[1] = y;
      sharedView[2] = v;
      sharedView[3] = harmonic;
      sharedView[4] = localTicks;
    }
    self.postMessage({
      type: "SYNAPSE_ACK",
      harmonicIndex: harmonic,
      cursorEnergy: Math.min(1, v * 0.65),
      workerTicks: localTicks,
    });
  }
};
`;

class SynapticReconciler {
  private state: SynapticState = {
    activeSection: "welcome",
    cortexModalOpen: false,
    commandPaletteOpen: false,
    resumeModalOpen: false,
    selectedProjectSlug: null,
    transportMode: "WorkerMessageChannel",
    workerTicks: 0,
    harmonicIndex: 1.0,
    cursorEnergy: 0,
  };

  private listeners = new Set<() => void>();
  private worker: Worker | null = null;
  private workerUrl: string | null = null;
  private sharedBuffer: SharedArrayBuffer | ArrayBuffer | null = null;
  private sharedView: Float64Array | null = null;
  private initialized = false;
  private lastWorkerDispatch = 0;

  private lastPointer = { x: 0.5, y: 0.5, time: 0 };
  private lastScroll = { y: 0, time: 0 };
  private sectionObserver: IntersectionObserver | null = null;

  public start(): void {
    if (this.initialized || typeof window === "undefined") return;
    this.initialized = true;

    const canUseSAB =
      typeof SharedArrayBuffer !== "undefined" && Boolean(window.crossOriginIsolated);

    if (canUseSAB) {
      this.sharedBuffer = new SharedArrayBuffer(
        BUFFER_SLOTS * Float64Array.BYTES_PER_ELEMENT
      );
      this.sharedView = new Float64Array(this.sharedBuffer);
      this.state = { ...this.state, transportMode: "SharedArrayBuffer" };
    } else {
      this.sharedBuffer = new ArrayBuffer(
        BUFFER_SLOTS * Float64Array.BYTES_PER_ELEMENT
      );
      this.sharedView = new Float64Array(this.sharedBuffer);
      this.state = { ...this.state, transportMode: "WorkerMessageChannel" };
    }

    try {
      const blob = new Blob([WORKER_SCRIPT], { type: "application/javascript" });
      this.workerUrl = URL.createObjectURL(blob);
      this.worker = new Worker(this.workerUrl);

      if (canUseSAB) {
        this.worker.postMessage({ type: "INIT_SAB", buffer: this.sharedBuffer });
      }

      this.worker.onerror = (err) => {
        err.preventDefault?.();
        this.worker = null;
      };

      this.worker.onmessage = (event: MessageEvent) => {
        const data = event.data;
        if (data?.type === "SYNAPSE_ACK") {
          this.state = {
            ...this.state,
            harmonicIndex: Number(data.harmonicIndex.toFixed(3)),
            cursorEnergy: Number(data.cursorEnergy.toFixed(3)),
            workerTicks: data.workerTicks,
          };
          // Notify discrete HUD subscribers at a gentle cadence
          if (data.workerTicks % 4 === 0) {
            this.notify();
          }
        }
      };
    } catch {
      this.worker = null;
    }

    window.addEventListener("pointermove", this.handlePointerMove, {
      passive: true,
    });
    window.addEventListener("scroll", this.handleScroll, { passive: true });
    this.observeSections();
    this.notify();
  }

  public stop(): void {
    if (!this.initialized) return;
    this.initialized = false;
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("scroll", this.handleScroll);
    if (this.sectionObserver) {
      this.sectionObserver.disconnect();
      this.sectionObserver = null;
    }

    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    if (this.workerUrl) {
      URL.revokeObjectURL(this.workerUrl);
      this.workerUrl = null;
    }
  }

  public subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  public getSnapshot = (): SynapticState => {
    return this.state;
  };

  public setActiveSection(section: string): void {
    if (this.state.activeSection === section) return;
    this.state = { ...this.state, activeSection: section };
    this.notify();
  }

  public setCortexModalOpen(open: boolean): void {
    this.state = {
      ...this.state,
      cortexModalOpen: open,
      commandPaletteOpen: open ? false : this.state.commandPaletteOpen,
      resumeModalOpen: open ? false : this.state.resumeModalOpen,
    };
    quantumKernel.triggerPulse(open ? 1.1 : 0.55, 0.5, 0.5);
    this.notify();
  }

  public setCommandPaletteOpen(open: boolean): void {
    this.state = {
      ...this.state,
      commandPaletteOpen: open,
      cortexModalOpen: open ? false : this.state.cortexModalOpen,
      resumeModalOpen: open ? false : this.state.resumeModalOpen,
    };
    if (open) {
      quantumKernel.triggerPulse(0.75, 0.5, 0.5);
    }
    this.notify();
  }

  public setResumeModalOpen(open: boolean): void {
    this.state = {
      ...this.state,
      resumeModalOpen: open,
      cortexModalOpen: open ? false : this.state.cortexModalOpen,
      commandPaletteOpen: open ? false : this.state.commandPaletteOpen,
    };
    if (open) {
      quantumKernel.triggerPulse(0.8, 0.5, 0.5);
    }
    this.notify();
  }

  public toggleCommandPalette(): void {
    this.setCommandPaletteOpen(!this.state.commandPaletteOpen);
  }

  public inspectProject(slug: string | null): void {
    this.state = { ...this.state, selectedProjectSlug: slug };
    if (slug) {
      quantumKernel.triggerPulse(0.95, 0.5, 0.5);
    }
    this.notify();
  }

  public modulateKernel(partial: Partial<QuantumUniforms>): void {
    quantumKernel.setUniforms(partial);
    quantumKernel.triggerPulse(0.85, 0.5, 0.5);
  }

  private notify(): void {
    this.listeners.forEach((l) => l());
  }

  private handlePointerMove = (e: PointerEvent): void => {
    const w = Math.max(window.innerWidth, 1);
    const h = Math.max(window.innerHeight, 1);
    const normX = e.clientX / w;
    const normY = e.clientY / h;

    const now = performance.now();
    const dt = Math.max(1, now - this.lastPointer.time);
    const dist = Math.hypot(
      normX - this.lastPointer.x,
      normY - this.lastPointer.y
    );
    const velocity = Math.min(2.0, (dist / dt) * 18);

    this.lastPointer = { x: normX, y: normY, time: now };

    // Bridge directly to sub-DOM GPU kernel (zero React render)
    quantumKernel.setCursor(normX, normY, velocity);

    if (this.sharedView) {
      this.sharedView[0] = normX;
      this.sharedView[1] = normY;
      this.sharedView[2] = velocity;
    }

    // Throttle Worker sync to ~30Hz
    if (this.worker && now - this.lastWorkerDispatch > 32) {
      this.lastWorkerDispatch = now;
      try {
        this.worker.postMessage({
          type: "TICK",
          x: normX,
          y: normY,
          velocity,
        });
      } catch {
        this.worker = null;
      }
    }
  };

  private handleScroll = (): void => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const y = window.scrollY;
    const now = performance.now();
    const dt = Math.max(8, now - this.lastScroll.time);
    const scrollVelocity = Math.min(2.5, (Math.abs(y - this.lastScroll.y) / dt) * 1.4);
    this.lastScroll = { y, time: now };

    const progress = y / maxScroll;
    quantumKernel.setScrollProgress(progress, scrollVelocity);
  };

  private observeSections(): void {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = [
      "welcome",
      "hero",
      "projects",
      "about",
      "three-lab",
      "skills",
      "timeline",
      "contact",
    ];
    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    requestAnimationFrame(() => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) this.sectionObserver?.observe(el);
      });
    });
  }
}

export const synapticBridge = new SynapticReconciler();

export function useSynapticState(): SynapticState {
  return useSyncExternalStore(
    synapticBridge.subscribe,
    synapticBridge.getSnapshot,
    synapticBridge.getSnapshot
  );
}
