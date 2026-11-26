/**
 * PROJECT SINGULARITY-OS // Plane 1: Sub-DOM WebGPU / WebGL2 Quantum Core
 *
 * Autonomous GPU tensor-field simulator decoupled from React layout & DOM.
 * Prioritizes WebGPU with a deterministic, high-precision WebGL2 (GLSL 300 es)
 * pipeline and graceful 2D canvas fallback for constrained environments.
 */

export interface QuantumUniforms {
  tensorFrequency: number; // 1.0 .. 6.0 (default 2.4)
  turbulence: number; // 0.1 .. 2.0 (default 0.65)
  photonDensity: number; // 0.3 .. 2.0 (default 1.0)
  aberrationStrength: number; // 0.0 .. 2.5 (default 0.85)
  energyBoost: number; // 0.5 .. 3.0 (default 1.0)
}

export interface QuantumTelemetry {
  backend: "WebGPU" | "WebGL2" | "Canvas2D" | "Initializing";
  fps: number;
  frameTimeMs: number;
  resolution: string;
  dpr: number;
  pulseEnergy: number;
  uniforms: QuantumUniforms;
}

export interface QuantumKernelAPI {
  mount: (canvas: HTMLCanvasElement) => Promise<void>;
  unmount: () => void;
  setUniforms: (partial: Partial<QuantumUniforms>) => void;
  getUniforms: () => QuantumUniforms;
  triggerPulse: (intensity?: number, normX?: number, normY?: number) => void;
  setCursor: (normX: number, normY: number, velocity: number) => void;
  setScrollProgress: (progress: number, velocity?: number) => void;
  getTelemetry: () => QuantumTelemetry;
  subscribeTelemetry: (cb: (telemetry: QuantumTelemetry) => void) => () => void;
}

declare global {
  interface Window {
    __QUANTUM_KERNEL__?: QuantumKernelAPI;
  }
}

const DEFAULT_UNIFORMS: QuantumUniforms = {
  tensorFrequency: 2.35,
  turbulence: 0.68,
  photonDensity: 1.05,
  aberrationStrength: 0.85,
  energyBoost: 1.0,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

const GPU_BUFFER_USAGE = {
  COPY_DST: 0x0008,
  UNIFORM: 0x0040,
} as const;

interface WebGPUDeviceLike {
  createShaderModule: (desc: { code: string }) => unknown;
  createRenderPipeline: (desc: unknown) => WebGPURenderPipelineLike;
  createBuffer: (desc: { size: number; usage: number }) => WebGPUBufferLike;
  createBindGroup: (desc: {
    layout: unknown;
    entries: Array<{ binding: number; resource: { buffer: WebGPUBufferLike } }>;
  }) => WebGPUBindGroupLike;
  createCommandEncoder: () => WebGPUCommandEncoderLike;
  queue: {
    writeBuffer: (
      buffer: WebGPUBufferLike,
      offset: number,
      data: ArrayBufferView
    ) => void;
    submit: (commands: unknown[]) => void;
  };
}

interface WebGPURenderPipelineLike {
  getBindGroupLayout: (index: number) => unknown;
}

interface WebGPUBufferLike {
  destroy: () => void;
}

type WebGPUBindGroupLike = unknown;

interface WebGPURenderPassLike {
  setPipeline: (pipeline: WebGPURenderPipelineLike) => void;
  setBindGroup: (index: number, group: WebGPUBindGroupLike) => void;
  draw: (vertexCount: number) => void;
  end: () => void;
}

interface WebGPUCommandEncoderLike {
  beginRenderPass: (desc: unknown) => WebGPURenderPassLike;
  finish: () => unknown;
}

interface WebGPUCanvasContextLike {
  configure: (config: {
    device: WebGPUDeviceLike;
    format: string;
    alphaMode?: string;
  }) => void;
  getCurrentTexture: () => { createView: () => unknown };
}

interface WebGPUAdapterLike {
  requestDevice: () => Promise<WebGPUDeviceLike>;
}

interface NavigatorGPU {
  requestAdapter: (opts?: {
    powerPreference?: string;
  }) => Promise<WebGPUAdapterLike | null>;
  getPreferredCanvasFormat: () => string;
}

// WGSL Shader for WebGPU Backend
const WGSL_SHADER = /* wgsl */ `
struct Uniforms {
  resolution: vec2<f32>,
  cursor: vec2<f32>,
  time: f32,
  velocity: f32,
  tensorFreq: f32,
  turbulence: f32,
  photonDensity: f32,
  pulse: f32,
  pulseOrigin: vec2<f32>,
  scroll: f32,
  energyBoost: f32,
  pad0: vec2<f32>,
};

@group(0) @binding(0) var<uniform> u: Uniforms;

struct VertexOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) idx: u32) -> VertexOut {
  var positions = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>(3.0, -1.0),
    vec2<f32>(-1.0, 3.0)
  );
  var out: VertexOut;
  let p = positions[idx];
  out.pos = vec4<f32>(p, 0.0, 1.0);
  out.uv = p * 0.5 + 0.5;
  return out;
}

fn hash21(p: vec2<f32>) -> f32 {
  var p3 = fract(vec3<f32>(p.x, p.y, p.x) * 0.1031);
  p3 += vec3<f32>(dot(p3, p3.yzx + vec3<f32>(33.33)));
  return fract((p3.x + p3.y) * p3.z);
}

fn noise(p: vec2<f32>) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u2 = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2<f32>(0.0, 0.0)), hash21(i + vec2<f32>(1.0, 0.0)), u2.x),
    mix(hash21(i + vec2<f32>(0.0, 1.0)), hash21(i + vec2<f32>(1.0, 1.0)), u2.x),
    u2.y
  );
}

@fragment
fn fs_main(in: VertexOut) -> @location(0) vec4<f32> {
  let aspect = u.resolution.x / max(u.resolution.y, 1.0);
  var p = (in.uv - 0.5) * vec2<f32>(aspect, 1.0);
  let cursorP = (u.cursor - 0.5) * vec2<f32>(aspect, 1.0);
  let pulseP = (u.pulseOrigin - 0.5) * vec2<f32>(aspect, 1.0);

  let dCursor = length(p - cursorP);
  let attract = exp(-dCursor * 3.1) * (0.18 + u.velocity * 0.25);
  let dir = normalize(p - cursorP + vec2<f32>(0.0001, 0.0001));
  p += vec2<f32>(-dir.y, dir.x) * attract;

  let t = u.time * 0.22 * u.energyBoost + u.scroll * 1.4;
  var q = p * u.tensorFreq;
  let n1 = noise(q + vec2<f32>(t * 0.6, -t * 0.4));
  let n2 = noise(q * 1.85 - vec2<f32>(t * 0.5, t * 0.7) + n1 * u.turbulence);
  let field = sin(q.x * 2.2 + n2 * 6.2831 + t) * cos(q.y * 2.2 - n1 * 6.2831 - t * 0.8);

  let filament = pow(max(0.0, 1.0 - abs(field) * 3.4), 3.0) * u.photonDensity;
  let harmonic = pow(max(0.0, 1.0 - abs(sin(n2 * 10.0 - t * 1.6)) * 4.5), 2.5);

  let dPulse = length(p - pulseP);
  let ring = exp(-abs(dPulse - (1.0 - u.pulse) * 1.35) * 18.0) * u.pulse;

  let paper = vec3<f32>(0.992, 0.994, 0.998);
  let teal = vec3<f32>(0.051, 0.580, 0.533);
  let softBlue = vec3<f32>(0.145, 0.388, 0.922);

  var col = paper;
  col = mix(col, vec3<f32>(0.955, 0.975, 0.992), n2 * 0.45 + attract * 0.5);
  col = mix(col, teal, filament * 0.08 + harmonic * 0.05 + ring * 0.16);
  col = mix(col, softBlue, filament * n1 * 0.06);

  let vignette = smoothstep(1.38, 0.22, length(p));
  col = mix(paper, col, 0.45 + 0.55 * vignette);
  return vec4<f32>(col, 1.0);
}
`;

// GLSL 300 es Shaders for WebGL2 Backend
const GLSL_VERTEX = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](
  vec2(-1.0, -1.0),
  vec2(3.0, -1.0),
  vec2(-1.0, 3.0)
);
out vec2 v_uv;
void main() {
  vec2 p = POS[gl_VertexID];
  gl_Position = vec4(p, 0.0, 1.0);
  v_uv = p * 0.5 + 0.5;
}
`;

const GLSL_FRAGMENT = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_resolution;
uniform vec2 u_cursor;
uniform float u_time;
uniform float u_velocity;
uniform float u_tensorFreq;
uniform float u_turbulence;
uniform float u_photonDensity;
uniform float u_pulse;
uniform vec2 u_pulseOrigin;
uniform float u_scroll;
uniform float u_energyBoost;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (v_uv - 0.5) * vec2(aspect, 1.0);
  vec2 cursorP = (u_cursor - 0.5) * vec2(aspect, 1.0);
  vec2 pulseP = (u_pulseOrigin - 0.5) * vec2(aspect, 1.0);

  // Cursor gravitational curl distortion on the tensor field
  float dCursor = length(p - cursorP);
  float cursorLens = exp(-dCursor * 3.0) * (0.14 + u_velocity * 0.22);
  vec2 dir = normalize(p - cursorP + vec2(0.0001));
  vec2 warpedP = p + vec2(-dir.y, dir.x) * cursorLens - dir * (cursorLens * 0.35);

  float t = u_time * 0.20 * u_energyBoost + u_scroll * 1.35;
  vec2 q = warpedP * u_tensorFreq;

  // Two-pass curl tensor lattice
  float f1 = fbm(q + vec2(t * 0.52, -t * 0.36));
  float f2 = fbm(q * 1.65 - vec2(t * 0.4, t * 0.62) + vec2(f1 * u_turbulence));

  float tensorWave = sin(q.x * 2.3 + f2 * 6.2831 + t) * cos(q.y * 2.3 - f1 * 6.2831 - t * 0.72);
  float filament = pow(max(0.0, 1.0 - abs(tensorWave) * 3.6), 3.2) * u_photonDensity;

  // Fine harmonic contour lines
  float contour = pow(max(0.0, 1.0 - abs(sin(f2 * 10.5 - t * 1.4)) * 4.8), 2.8);

  // Subtle architectural coordinate lattice in deep background
  vec2 gridUv = abs(fract(warpedP * 4.5) - 0.5);
  float gridLine = smoothstep(0.488, 0.5, max(gridUv.x, gridUv.y)) * 0.045;

  // Pulse wave triggered by user interaction or CLI commands
  float dPulse = length(p - pulseP);
  float waveRadius = (1.0 - u_pulse) * 1.45;
  float pulseRing = exp(-abs(dPulse - waveRadius) * 20.0) * u_pulse;

  vec3 obsidian = vec3(0.0274, 0.0431, 0.0706); // #070B12
  vec3 teal = vec3(0.1765, 0.8314, 0.749);        // #2DD4BF
  vec3 deepNavy = vec3(0.055, 0.14, 0.24);
  vec3 skyBlue = vec3(0.22, 0.74, 0.97);

  vec3 col = obsidian;
  col += deepNavy * (f2 * 0.2 + cursorLens * 0.5);
  col += teal * (filament * 0.24 + contour * 0.12 + pulseRing * 0.65 + gridLine);
  col += skyBlue * (filament * f1 * 0.14);

  // Cursor proximity specular glow
  float cursorGlow = exp(-dCursor * 5.2) * (0.1 + u_velocity * 0.14);
  col += teal * cursorGlow;

  // Radial vignette keeping foreground readable and edges deep obsidian
  float vignette = smoothstep(1.38, 0.2, length(p));
  col = mix(obsidian, col, 0.36 + 0.64 * vignette);

  outColor = vec4(col, 1.0);
}
`;

class QuantumKernelController implements QuantumKernelAPI {
  private canvas: HTMLCanvasElement | null = null;
  private backend: QuantumTelemetry["backend"] = "Initializing";
  private uniforms: QuantumUniforms = { ...DEFAULT_UNIFORMS };

  // Dynamic motion state (decoupled from React)
  private cursorTarget = { x: 0.5, y: 0.5 };
  private cursorCurrent = { x: 0.5, y: 0.5 };
  private velocityTarget = 0;
  private velocityCurrent = 0;
  private scrollTarget = 0;
  private scrollCurrent = 0;
  private pulseEnergy = 0;
  private pulseOrigin = { x: 0.5, y: 0.5 };

  private rafId = 0;
  private startTime = 0;
  private lastFrameTime = 0;
  private frameCounter = 0;
  private fpsWindowStart = 0;
  private currentFps = 60;
  private currentFrameTimeMs = 16.6;
  private lastTelemetryEmit = 0;
  private dpr = 1;
  private reducedMotion = false;
  private mounted = false;
  private glContextLost = false;
  private isSoftwareGl = false;
  private timeoutId = 0;

  private listeners = new Set<(telemetry: QuantumTelemetry) => void>();

  // WebGL2 handles
  private gl: WebGL2RenderingContext | null = null;
  private glProgram: WebGLProgram | null = null;
  private glVao: WebGLVertexArrayObject | null = null;
  private glLocs: Record<string, WebGLUniformLocation | null> = {};

  // WebGPU handles
  private gpuDevice: WebGPUDeviceLike | null = null;
  private gpuContext: WebGPUCanvasContextLike | null = null;
  private gpuPipeline: WebGPURenderPipelineLike | null = null;
  private gpuUniformBuffer: WebGPUBufferLike | null = null;
  private gpuBindGroup: WebGPUBindGroupLike | null = null;
  private gpuUniformArray = new Float32Array(16);

  // Canvas2D fallback handles
  private ctx2d: CanvasRenderingContext2D | null = null;

  public async mount(canvas: HTMLCanvasElement): Promise<void> {
    if (this.mounted && this.canvas === canvas) return;
    this.unmount();

    this.canvas = canvas;
    this.mounted = true;
    this.reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.handleResize();
    window.addEventListener("resize", this.handleResize);
    document.addEventListener("visibilitychange", this.handleVisibility);
    canvas.addEventListener("webglcontextlost", this.handleWebGLContextLost);
    canvas.addEventListener(
      "webglcontextrestored",
      this.handleWebGLContextRestored
    );

    // Attempt WebGPU first; otherwise use lightweight Canvas2D so Three.js owns the sole WebGL2 context cleanly
    const webGpuOk = await this.initWebGPU(canvas);
    if (!webGpuOk) {
      this.initCanvas2D(canvas);
    }

    this.startTime = performance.now();
    this.lastFrameTime = this.startTime;
    this.fpsWindowStart = this.startTime;
    this.emitTelemetry(true);
    this.rafId = requestAnimationFrame(this.tick);
  }

  public unmount(): void {
    this.mounted = false;
    this.glContextLost = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.timeoutId) {
      window.clearTimeout(this.timeoutId);
      this.timeoutId = 0;
    }
    window.removeEventListener("resize", this.handleResize);
    document.removeEventListener("visibilitychange", this.handleVisibility);
    if (this.canvas) {
      this.canvas.removeEventListener(
        "webglcontextlost",
        this.handleWebGLContextLost
      );
      this.canvas.removeEventListener(
        "webglcontextrestored",
        this.handleWebGLContextRestored
      );
    }

    if (this.gl && this.glProgram && !this.gl.isContextLost()) {
      this.gl.deleteProgram(this.glProgram);
      if (this.glVao) this.gl.deleteVertexArray(this.glVao);
    }
    this.gl = null;
    this.glProgram = null;
    this.glVao = null;

    if (this.gpuUniformBuffer) {
      this.gpuUniformBuffer.destroy();
    }
    this.gpuDevice = null;
    this.gpuContext = null;
    this.gpuPipeline = null;
    this.gpuUniformBuffer = null;
    this.gpuBindGroup = null;
    this.ctx2d = null;
    this.canvas = null;
  }

  public setUniforms(partial: Partial<QuantumUniforms>): void {
    this.uniforms = {
      tensorFrequency: clamp(
        partial.tensorFrequency ?? this.uniforms.tensorFrequency,
        0.8,
        6.0
      ),
      turbulence: clamp(partial.turbulence ?? this.uniforms.turbulence, 0.05, 2.2),
      photonDensity: clamp(
        partial.photonDensity ?? this.uniforms.photonDensity,
        0.2,
        2.2
      ),
      aberrationStrength: clamp(
        partial.aberrationStrength ?? this.uniforms.aberrationStrength,
        0.0,
        2.5
      ),
      energyBoost: clamp(
        partial.energyBoost ?? this.uniforms.energyBoost,
        0.4,
        3.0
      ),
    };
    this.emitTelemetry(true);
  }

  public getUniforms(): QuantumUniforms {
    return { ...this.uniforms };
  }

  public triggerPulse(intensity = 1.0, normX = 0.5, normY = 0.5): void {
    this.pulseEnergy = clamp(intensity, 0.2, 1.5);
    this.pulseOrigin = { x: clamp(normX, 0, 1), y: clamp(normY, 0, 1) };
  }

  public setCursor(normX: number, normY: number, velocity: number): void {
    this.cursorTarget.x = clamp(normX, 0, 1);
    this.cursorTarget.y = clamp(1 - normY, 0, 1); // Flip Y for shader space
    this.velocityTarget = clamp(velocity, 0, 2.0);
  }

  public setScrollProgress(progress: number, velocity = 0): void {
    this.scrollTarget = clamp(progress, 0, 1);
    if (velocity > 0.01) {
      this.velocityTarget = Math.max(
        this.velocityTarget,
        clamp(velocity * 0.45, 0, 1.6)
      );
    }
  }

  public getTelemetry(): QuantumTelemetry {
    const w = this.canvas?.width ?? 0;
    const h = this.canvas?.height ?? 0;
    return {
      backend: this.backend,
      fps: this.currentFps,
      frameTimeMs: Number(this.currentFrameTimeMs.toFixed(2)),
      resolution: `${w}×${h}`,
      dpr: this.dpr,
      pulseEnergy: Number(this.pulseEnergy.toFixed(2)),
      uniforms: { ...this.uniforms },
    };
  }

  public subscribeTelemetry(
    cb: (telemetry: QuantumTelemetry) => void
  ): () => void {
    this.listeners.add(cb);
    cb(this.getTelemetry());
    return () => {
      this.listeners.delete(cb);
    };
  }

  private emitTelemetry(force = false): void {
    const now = performance.now();
    if (!force && now - this.lastTelemetryEmit < 250) return;
    this.lastTelemetryEmit = now;
    const snap = this.getTelemetry();
    this.listeners.forEach((cb) => cb(snap));
  }

  private handleVisibility = (): void => {
    if (!this.mounted) return;
    if (document.visibilityState === "hidden") {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    } else if (!this.rafId) {
      this.lastFrameTime = performance.now();
      this.rafId = requestAnimationFrame(this.tick);
    }
  };

  private handleWebGLContextLost = (e: Event): void => {
    e.preventDefault();
    this.glContextLost = true;
  };

  private handleWebGLContextRestored = (): void => {
    this.glContextLost = false;
    if (this.canvas && this.mounted) {
      this.initWebGL2(this.canvas);
    }
  };

  private handleResize = (): void => {
    if (!this.canvas) return;
    // Use 0.5 scale on software GL and 1.0 on hardware GPUs so background leaves headroom for 3D scene
    this.dpr = this.isSoftwareGl ? 0.5 : 1;
    const width = Math.max(1, Math.floor(window.innerWidth * this.dpr));
    const height = Math.max(1, Math.floor(window.innerHeight * this.dpr));
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    if (this.gl && !this.gl.isContextLost()) {
      this.gl.viewport(0, 0, width, height);
    }
  };

  private async initWebGPU(canvas: HTMLCanvasElement): Promise<boolean> {
    try {
      const nav = navigator as unknown as { gpu?: NavigatorGPU };
      if (typeof navigator === "undefined" || !nav.gpu) {
        return false;
      }
      const gpu = nav.gpu;
      const adapter = (await gpu.requestAdapter({
        powerPreference: "high-performance",
      })) as unknown as WebGPUAdapterLike | null;
      if (!adapter) return false;

      const device = (await adapter.requestDevice()) as unknown as WebGPUDeviceLike;
      const rawContext = canvas.getContext("webgpu") as unknown;
      const context = rawContext as WebGPUCanvasContextLike | null;
      if (!context || typeof context.configure !== "function") return false;

      const format = gpu.getPreferredCanvasFormat();
      context.configure({
        device,
        format,
        alphaMode: "opaque",
      });

      const module = device.createShaderModule({ code: WGSL_SHADER }) as {
        getCompilationInfo?: () => Promise<{
          messages?: Array<{ type?: string }>;
        }>;
      };
      if (typeof module.getCompilationInfo === "function") {
        const info = await module.getCompilationInfo();
        if (info?.messages?.some((m) => m.type === "error")) {
          return false;
        }
      }

      const pipeline = device.createRenderPipeline({
        layout: "auto",
        vertex: { module, entryPoint: "vs_main" },
        fragment: {
          module,
          entryPoint: "fs_main",
          targets: [{ format }],
        },
        primitive: { topology: "triangle-list" },
      });

      const uniformBuffer = device.createBuffer({
        size: 64,
        usage: GPU_BUFFER_USAGE.UNIFORM | GPU_BUFFER_USAGE.COPY_DST,
      });

      const bindGroup = device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: uniformBuffer } }],
      });

      this.gpuDevice = device;
      this.gpuContext = context;
      this.gpuPipeline = pipeline;
      this.gpuUniformBuffer = uniformBuffer;
      this.gpuBindGroup = bindGroup;
      this.backend = "WebGPU";
      return true;
    } catch {
      return false;
    }
  }

  private initWebGL2(canvas: HTMLCanvasElement): boolean {
    try {
      const gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: false,
      });
      if (!gl || gl.isContextLost()) return false;

      try {
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) ?? "");
        this.isSoftwareGl =
          /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        if (this.isSoftwareGl) {
          this.handleResize();
        }
      } catch {
        this.isSoftwareGl = false;
      }

      const vs = compileGLShader(gl, gl.VERTEX_SHADER, GLSL_VERTEX);
      const fs = compileGLShader(gl, gl.FRAGMENT_SHADER, GLSL_FRAGMENT);
      if (!vs || !fs) return false;

      const program = gl.createProgram();
      if (!program) return false;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return false;
      }

      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      gl.useProgram(program);

      this.gl = gl;
      this.glProgram = program;
      this.glVao = vao;
      this.glLocs = {
        u_resolution: gl.getUniformLocation(program, "u_resolution"),
        u_cursor: gl.getUniformLocation(program, "u_cursor"),
        u_time: gl.getUniformLocation(program, "u_time"),
        u_velocity: gl.getUniformLocation(program, "u_velocity"),
        u_tensorFreq: gl.getUniformLocation(program, "u_tensorFreq"),
        u_turbulence: gl.getUniformLocation(program, "u_turbulence"),
        u_photonDensity: gl.getUniformLocation(program, "u_photonDensity"),
        u_pulse: gl.getUniformLocation(program, "u_pulse"),
        u_pulseOrigin: gl.getUniformLocation(program, "u_pulseOrigin"),
        u_scroll: gl.getUniformLocation(program, "u_scroll"),
        u_energyBoost: gl.getUniformLocation(program, "u_energyBoost"),
      };
      gl.viewport(0, 0, canvas.width, canvas.height);
      this.backend = "WebGL2";
      return true;
    } catch {
      return false;
    }
  }

  private initCanvas2D(canvas: HTMLCanvasElement): void {
    this.ctx2d = canvas.getContext("2d");
    this.backend = "Canvas2D";
  }

  private tick = (now: number): void => {
    if (!this.mounted || !this.canvas) return;

    const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.currentFrameTimeMs = now - this.lastFrameTime;
    this.lastFrameTime = now;

    // FPS tracking window
    this.frameCounter++;
    if (now - this.fpsWindowStart >= 500) {
      this.currentFps = Math.round(
        (this.frameCounter * 1000) / (now - this.fpsWindowStart)
      );
      this.frameCounter = 0;
      this.fpsWindowStart = now;
    }

    // Smooth interpolations in kernel space (zero DOM reads)
    this.cursorCurrent.x += (this.cursorTarget.x - this.cursorCurrent.x) * 0.12;
    this.cursorCurrent.y += (this.cursorTarget.y - this.cursorCurrent.y) * 0.12;
    this.velocityCurrent += (this.velocityTarget - this.velocityCurrent) * 0.1;
    this.velocityTarget *= 0.92;
    this.scrollCurrent += (this.scrollTarget - this.scrollCurrent) * 0.1;
    if (this.pulseEnergy > 0.001) {
      this.pulseEnergy = Math.max(0, this.pulseEnergy - dt * 1.15);
    }

    const elapsedSec = this.reducedMotion ? 1.5 : (now - this.startTime) / 1000;

    try {
      if (this.backend === "WebGPU") {
        this.renderWebGPU(elapsedSec);
      } else if (this.backend === "WebGL2") {
        this.renderWebGL2(elapsedSec);
      } else if (this.backend === "Canvas2D") {
        this.renderCanvas2D(elapsedSec);
      }
    } catch {
      if (this.canvas) {
        this.gpuDevice = null;
        this.gpuContext = null;
        this.gpuPipeline = null;
        this.initCanvas2D(this.canvas);
      }
    }

    this.emitTelemetry(false);
    if (this.isSoftwareGl && this.backend === "WebGL2") {
      this.timeoutId = window.setTimeout(() => {
        if (this.mounted) this.rafId = requestAnimationFrame(this.tick);
      }, 90);
    } else {
      this.rafId = requestAnimationFrame(this.tick);
    }
  };

  private renderWebGPU(time: number): void {
    if (
      !this.canvas ||
      !this.gpuDevice ||
      !this.gpuContext ||
      !this.gpuPipeline ||
      !this.gpuUniformBuffer ||
      !this.gpuBindGroup ||
      this.canvas.width < 1 ||
      this.canvas.height < 1
    ) {
      return;
    }

    const arr = this.gpuUniformArray;
    arr[0] = this.canvas.width;
    arr[1] = this.canvas.height;
    arr[2] = this.cursorCurrent.x;
    arr[3] = this.cursorCurrent.y;
    arr[4] = time;
    arr[5] = this.velocityCurrent;
    arr[6] = this.uniforms.tensorFrequency;
    arr[7] = this.uniforms.turbulence;
    arr[8] = this.uniforms.photonDensity;
    arr[9] = this.pulseEnergy;
    arr[10] = this.pulseOrigin.x;
    arr[11] = this.pulseOrigin.y;
    arr[12] = this.scrollCurrent;
    arr[13] = this.uniforms.energyBoost;
    arr[14] = 0;
    arr[15] = 0;

    this.gpuDevice.queue.writeBuffer(this.gpuUniformBuffer, 0, arr);

    const encoder = this.gpuDevice.createCommandEncoder();
    const view = this.gpuContext.getCurrentTexture().createView();
    const pass = encoder.beginRenderPass({
      colorAttachments: [
        {
          view,
          clearValue: { r: 1, g: 1, b: 1, a: 1 },
          loadOp: "clear",
          storeOp: "store",
        },
      ],
    });
    pass.setPipeline(this.gpuPipeline);
    pass.setBindGroup(0, this.gpuBindGroup);
    pass.draw(3);
    pass.end();
    this.gpuDevice.queue.submit([encoder.finish()]);
  }

  private renderWebGL2(time: number): void {
    const gl = this.gl;
    if (
      !gl ||
      this.glContextLost ||
      gl.isContextLost() ||
      !this.canvas ||
      !this.glProgram
    ) {
      return;
    }

    gl.useProgram(this.glProgram);
    gl.bindVertexArray(this.glVao);
    gl.uniform2f(this.glLocs.u_resolution, this.canvas.width, this.canvas.height);
    gl.uniform2f(this.glLocs.u_cursor, this.cursorCurrent.x, this.cursorCurrent.y);
    gl.uniform1f(this.glLocs.u_time, time);
    gl.uniform1f(this.glLocs.u_velocity, this.velocityCurrent);
    gl.uniform1f(this.glLocs.u_tensorFreq, this.uniforms.tensorFrequency);
    gl.uniform1f(this.glLocs.u_turbulence, this.uniforms.turbulence);
    gl.uniform1f(this.glLocs.u_photonDensity, this.uniforms.photonDensity);
    gl.uniform1f(this.glLocs.u_pulse, this.pulseEnergy);
    gl.uniform2f(
      this.glLocs.u_pulseOrigin,
      this.pulseOrigin.x,
      this.pulseOrigin.y
    );
    gl.uniform1f(this.glLocs.u_scroll, this.scrollCurrent);
    gl.uniform1f(this.glLocs.u_energyBoost, this.uniforms.energyBoost);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private renderCanvas2D(time: number): void {
    const ctx = this.ctx2d;
    const canvas = this.canvas;
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    // Subtle architectural coordinate lattice on crisp white studio plane
    const gridStep = 72 * this.dpr;
    ctx.strokeStyle = "rgba(15, 23, 42, 0.032)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += gridStep) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0; y <= h; y += gridStep) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // Cursor-reactive soft daylight radial aura
    const cx = this.cursorCurrent.x * w;
    const cy = (1 - this.cursorCurrent.y) * h;
    const grad = ctx.createRadialGradient(
      cx,
      cy,
      10,
      cx,
      cy,
      Math.max(w, h) * 0.45
    );
    grad.addColorStop(0, "rgba(13, 148, 136, 0.065)");
    grad.addColorStop(0.5, "rgba(37, 99, 235, 0.025)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Delicate harmonic filaments reacting to uniforms & scroll
    const densityAlpha = Math.min(0.11, 0.042 * this.uniforms.photonDensity);
    ctx.strokeStyle = `rgba(13, 148, 136, ${densityAlpha.toFixed(3)})`;
    ctx.lineWidth = 1 * this.dpr;
    const rows = 12;
    const t = time * 0.55 * this.uniforms.energyBoost + this.scrollCurrent * 2.2;
    for (let i = 0; i < rows; i++) {
      ctx.beginPath();
      const baseY = (h / rows) * (i + 0.5);
      for (let x = 0; x <= w; x += 28) {
        const y =
          baseY +
          Math.sin(x * 0.0038 * this.uniforms.tensorFrequency + t + i * 0.7) *
            22 *
            this.uniforms.turbulence;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Expanding radial pulse wave
    if (this.pulseEnergy > 0.01) {
      const px = this.pulseOrigin.x * w;
      const py = this.pulseOrigin.y * h;
      const maxR = Math.hypot(w, h) * 0.6;
      const radius = (1 - Math.min(1, this.pulseEnergy)) * maxR;
      ctx.strokeStyle = `rgba(13, 148, 136, ${(this.pulseEnergy * 0.24).toFixed(3)})`;
      ctx.lineWidth = 1.75 * this.dpr;
      ctx.beginPath();
      ctx.arc(px, py, Math.max(4, radius), 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

function compileGLShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const quantumKernel = new QuantumKernelController();

if (typeof window !== "undefined") {
  window.__QUANTUM_KERNEL__ = quantumKernel;
}
