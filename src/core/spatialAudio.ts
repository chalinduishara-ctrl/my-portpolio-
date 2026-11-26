/**
 * Procedural Web Audio API Spatial Sound Engine (Zero external audio assets)
 * Synthesizes subtle UI feedback tones and an optional low-pass ambient harmonic pad.
 */

export type SoundCue = "hover" | "click" | "modal" | "token";

class SpatialSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private ambientNodes: {
    osc1: OscillatorNode;
    osc2: OscillatorNode;
    gain: GainNode;
  } | null = null;
  private listeners = new Set<(enabled: boolean) => void>();

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public subscribe(cb: (enabled: boolean) => void): () => void {
    this.listeners.add(cb);
    cb(this.enabled);
    return () => {
      this.listeners.delete(cb);
    };
  }

  public toggle(): boolean {
    this.ensureContext();
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.play("click");
      this.startAmbientPad();
    } else {
      this.stopAmbientPad();
    }
    this.listeners.forEach((cb) => cb(this.enabled));
    return this.enabled;
  }

  public play(type: SoundCue = "hover"): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "hover") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(1320, now);
        osc.frequency.exponentialRampToValueAtTime(1960, now + 0.04);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === "click") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(1040, now + 0.08);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === "modal") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(860, now + 0.16);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === "token") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(920 + Math.random() * 360, now);
        gain.gain.setValueAtTime(0.005, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);
        osc.start(now);
        osc.stop(now + 0.03);
      }
    } catch {
      // Ignore Web Audio restriction errors
    }
  }

  private startAmbientPad(): void {
    const ctx = this.ctx;
    if (!ctx || this.ambientNodes) return;

    try {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(55, ctx.currentTime);
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(82.41, ctx.currentTime);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(155, ctx.currentTime);

      gain.gain.setValueAtTime(0.0008, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.014, ctx.currentTime + 1.4);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      this.ambientNodes = { osc1, osc2, gain };
    } catch {
      // Ignore errors
    }
  }

  private stopAmbientPad(): void {
    const ctx = this.ctx;
    if (!ctx || !this.ambientNodes) return;
    try {
      const { osc1, osc2, gain } = this.ambientNodes;
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      setTimeout(() => {
        try {
          osc1.stop();
          osc2.stop();
        } catch {
          // Already stopped
        }
      }, 400);
      this.ambientNodes = null;
    } catch {
      this.ambientNodes = null;
    }
  }
}

export const spatialAudio = new SpatialSoundEngine();
