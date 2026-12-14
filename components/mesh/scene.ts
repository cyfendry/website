/**
 * The Cyfendry Intelligence Mesh: a WebGL scene of flowing filament sheets.
 *
 * Framework-free so it can be reused outside React (presentations, social renders).
 * All motion is driven by one periodic phase, so the animation loops exactly.
 */
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  LineSegments,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import { NOISE_GLSL } from "./glsl";

export type MeshOptions = {
  /** Seconds for one full loop. */
  period?: number;
  /** "auto" picks a lighter tier on small or low-power devices. */
  quality?: "auto" | "high" | "low";
  /** Where the composition sits horizontally, 0–1 of the canvas width. */
  focusX?: number;
  color?: string;
  highlight?: string;
};

export type MeshHandle = {
  start: () => void;
  stop: () => void;
  /** Render one still frame at a point in the loop (0–1). */
  still: (t?: number) => void;
  resize: () => void;
  setPointer: (x: number, y: number) => void;
  /** Ease the line and highlight colours to new values (instant when not running). */
  setColors: (color: string, highlight: string) => void;
  dispose: () => void;
};

const SHEET_GLSL = /* glsl */ `
uniform float uPhase;
uniform float uSeed;
uniform vec2 uSize;
uniform vec2 uPointer;
uniform float uAmp;

vec3 sheet(vec2 g) {
  float x = (g.x - 0.5) * uSize.x;
  float z = (g.y - 0.5) * uSize.y;
  // Travelling the noise field around a circle makes the motion periodic.
  vec2 loop = vec2(cos(uPhase), sin(uPhase));
  float n1 = snoise(vec3(x * 0.15 + loop.x * 0.85, z * 0.24 + loop.y * 0.85, uSeed));
  float n2 = snoise(vec3(x * 0.33 - loop.y * 1.3, z * 0.46 + loop.x * 1.3, uSeed + 3.7));
  float y = (n1 * 1.2 + n2 * 0.34) * uAmp;
  // A slow fold: the sheet twists around its long axis, more toward the far end.
  float twist = (g.x - 0.5) * 1.25 + 0.32 * sin(uPhase + g.x * 3.1416) + uPointer.y * 0.18;
  float c = cos(twist);
  float s = sin(twist);
  vec3 p = vec3(x, y * c - z * s, y * s + z * c);
  p.x += uPointer.x * 0.25 * (1.0 - g.y);
  return p;
}

// A pulse of light that travels the length of the sheet once per loop.
float pulse(vec2 g) {
  float head = fract(uPhase / 6.28318 * 2.0 + uSeed * 0.071) * 1.4 - 0.2;
  float d = g.x - head - (g.y - 0.5) * 0.18;
  return exp(-d * d * 160.0);
}
`;

const LINE_VERT = /* glsl */ `
${NOISE_GLSL}
${SHEET_GLSL}
attribute vec2 aGrid;
varying float vGlow;
varying float vFade;
void main() {
  vec3 p = sheet(aGrid);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vGlow = pulse(aGrid);
  // Strands dissolve at their ends and recede into darkness with depth.
  float ends = smoothstep(0.0, 0.16, aGrid.x) * (1.0 - smoothstep(0.8, 1.0, aGrid.x));
  float sides = smoothstep(0.0, 0.12, aGrid.y) * (1.0 - smoothstep(0.88, 1.0, aGrid.y));
  float depth = (1.0 - smoothstep(4.0, 19.0, -mv.z));
  vFade = ends * sides * depth;
  gl_Position = projectionMatrix * mv;
}
`;

const LINE_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uHot;
uniform float uOpacity;
uniform vec2 uRes;
uniform vec2 uFocus;
varying float vGlow;
varying float vFade;
void main() {
  vec2 sp = gl_FragCoord.xy / uRes;
  vec2 d = (sp - uFocus) * vec2(uRes.x / uRes.y, 1.0);
  float vignette = (1.0 - smoothstep(0.35, 1.45, length(d)));
  vec3 col = mix(uColor, uHot, clamp(vGlow, 0.0, 1.0));
  float a = uOpacity * vFade * vignette * (1.0 + vGlow * 1.3);
  // Additive blending already scales by alpha, so the colour is not premultiplied.
  gl_FragColor = vec4(col, a);
}
`;

const POINT_VERT = /* glsl */ `
${NOISE_GLSL}
${SHEET_GLSL}
attribute vec2 aGrid;
attribute float aRand;
uniform float uPx;
varying float vGlow;
varying float vFade;
void main() {
  vec3 p = sheet(aGrid);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  // Only a few intersections are lit at any time.
  float flicker = 0.5 + 0.5 * sin(uPhase * 3.0 + aRand * 6.2832);
  vGlow = pulse(aGrid) + smoothstep(0.82, 1.0, flicker * aRand) * 0.6;
  float ends = smoothstep(0.0, 0.2, aGrid.x) * (1.0 - smoothstep(0.78, 1.0, aGrid.x));
  float depth = (1.0 - smoothstep(5.0, 19.0, -mv.z));
  vFade = ends * depth;
  gl_PointSize = uPx * (1.0 + vGlow * 2.2) * (9.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const POINT_FRAG = /* glsl */ `
uniform vec3 uHot;
uniform float uOpacity;
uniform vec2 uRes;
uniform vec2 uFocus;
varying float vGlow;
varying float vFade;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float disc = (1.0 - smoothstep(0.0, 0.5, length(c)));
  vec2 sp = gl_FragCoord.xy / uRes;
  vec2 d = (sp - uFocus) * vec2(uRes.x / uRes.y, 1.0);
  float vignette = (1.0 - smoothstep(0.35, 1.3, length(d)));
  float a = uOpacity * disc * disc * vFade * vignette * clamp(0.22 + vGlow, 0.0, 1.0);
  gl_FragColor = vec4(uHot, a);
}
`;

/** Long strands along u, with sparse cross filaments along v. */
function sheetGeometry(strands: number, segments: number, crossEvery: number) {
  const verts: number[] = [];
  const push = (u: number, v: number) => verts.push(u, v);
  for (let j = 0; j < strands; j++) {
    const v = j / (strands - 1);
    for (let i = 0; i < segments; i++) {
      push(i / segments, v);
      push((i + 1) / segments, v);
    }
  }
  for (let i = 0; i <= segments; i += crossEvery) {
    const u = i / segments;
    for (let j = 0; j < strands - 1; j++) {
      push(u, j / (strands - 1));
      push(u, (j + 1) / (strands - 1));
    }
  }
  const g = new BufferGeometry();
  const grid = new Float32Array(verts);
  g.setAttribute("aGrid", new BufferAttribute(grid, 2));
  // three needs a position attribute for bounds; the shader ignores it.
  g.setAttribute("position", new BufferAttribute(new Float32Array((grid.length / 2) * 3), 3));
  return g;
}

function nodeGeometry(strands: number, segments: number, crossEvery: number, everyStrand: number) {
  const grid: number[] = [];
  const rand: number[] = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = crossEvery; i < segments; i += crossEvery) {
    for (let j = everyStrand; j < strands - 1; j += everyStrand) {
      grid.push(i / segments, j / (strands - 1));
      rand.push(rnd());
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("aGrid", new BufferAttribute(new Float32Array(grid), 2));
  g.setAttribute("aRand", new BufferAttribute(new Float32Array(rand), 1));
  g.setAttribute("position", new BufferAttribute(new Float32Array(rand.length * 3), 3));
  return g;
}

export function isWebGLAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

export function createMesh(canvas: HTMLCanvasElement, opts: MeshOptions = {}): MeshHandle {
  const period = opts.period ?? 64;
  const narrow = canvas.clientWidth < 768;
  const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4;
  const tier = opts.quality === "auto" || !opts.quality ? (narrow || lowPower ? "low" : "high") : opts.quality;
  const dprCap = tier === "high" ? 1.5 : 1.25;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  let dpr = Math.min(window.devicePixelRatio || 1, dprCap);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.1, 60);
  camera.position.set(0, 1.1, 10);
  camera.lookAt(0, 0, 0);

  const color = new Color(opts.color ?? "#008F83");
  const hot = new Color(opts.highlight ?? "#7FE0D4");
  const colorTo = color.clone();
  const hotTo = hot.clone();
  const focus = { x: opts.focusX ?? 0.68, y: 0.5 };
  const shared = {
    uPhase: { value: 0 },
    uPointer: { value: [0, 0] as [number, number] },
    uRes: { value: [1, 1] as [number, number] },
    uFocus: { value: [focus.x, focus.y] as [number, number] },
    uColor: { value: color },
    uHot: { value: hot },
  };

  const material = (vertexShader: string, fragmentShader: string, own: Record<string, { value: unknown }>) =>
    new ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { ...shared, ...own },
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: AdditiveBlending,
    });

  const strands = tier === "high" ? 64 : 40;
  const segments = tier === "high" ? 180 : 110;
  const cross = tier === "high" ? 12 : 10;

  const group = new Group();
  // Primary sheet.
  const geoA = sheetGeometry(strands, segments, cross);
  const matA = material(LINE_VERT, LINE_FRAG, { uSeed: { value: 0.0 }, uSize: { value: [15, 7] }, uAmp: { value: 1.25 }, uOpacity: { value: tier === "high" ? 0.95 : 1.0 } });
  const sheetA = new LineSegments(geoA, matA);
  // A sparser sheet behind it for depth.
  const geoB = sheetGeometry(Math.round(strands * 0.55), Math.round(segments * 0.8), cross + 3);
  const matB = material(LINE_VERT, LINE_FRAG, { uSeed: { value: 11.3 }, uSize: { value: [18, 8] }, uAmp: { value: 1.5 }, uOpacity: { value: 0.4 } });
  const sheetB = new LineSegments(geoB, matB);
  sheetB.position.set(0.6, -0.5, -3.2);
  sheetB.rotation.set(0.25, 0.2, -0.12);
  // Luminous intersections on the primary sheet.
  const geoN = nodeGeometry(strands, segments, cross, 4);
  const matN = material(POINT_VERT, POINT_FRAG, { uSeed: { value: 0.0 }, uSize: { value: [15, 7] }, uAmp: { value: 1.25 }, uOpacity: { value: 0.9 }, uPx: { value: 3.2 * dpr } });
  const nodes = new Points(geoN, matN);
  group.add(sheetB, sheetA, nodes);
  group.rotation.set(0.34, -0.48, 0.08);
  scene.add(group);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0;
  let running = false;
  let last = 0;
  let elapsed = 0;
  // Adaptive quality: drop resolution if frames are consistently slow.
  let sampled = 0;
  let sampleTime = 0;
  let downgraded = false;

  const layout = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the composition framed on tall, narrow screens.
    camera.position.z = w / h < 0.8 ? 11 : w / h < 1.2 ? 11.5 : 9.4;
    camera.updateProjectionMatrix();
    const mobile = w < 768;
    group.position.set(mobile ? 0.2 : 2.6, mobile ? 2.4 : 0.2, mobile ? 0 : -1.2);
    shared.uFocus.value = mobile ? [0.55, 0.8] : [focus.x, 0.52];
    shared.uRes.value = [w * dpr, h * dpr];
    matN.uniforms.uPx.value = 3.2 * dpr;
  };

  const draw = (t: number) => {
    shared.uPhase.value = (t / period) * Math.PI * 2;
    pointer.x += (pointer.tx - pointer.x) * 0.035;
    pointer.y += (pointer.ty - pointer.y) * 0.035;
    shared.uPointer.value = [pointer.x, pointer.y];
    group.rotation.y = -0.48 + pointer.x * 0.06;
    group.rotation.x = 0.34 + pointer.y * 0.04;
    renderer.render(scene, camera);
  };

  const frame = (now: number) => {
    if (!running) return;
    const dt = last ? Math.min(now - last, 100) : 16;
    last = now;
    elapsed = (elapsed + dt / 1000) % period;
    const k = 1 - Math.exp(-dt / 380);
    color.lerp(colorTo, k);
    hot.lerp(hotTo, k);
    if (!downgraded && sampled < 120) {
      sampled++;
      sampleTime += dt;
      if (sampled === 120 && sampleTime / sampled > 24 && dpr > 1) {
        downgraded = true;
        dpr = 1;
        renderer.setPixelRatio(1);
        layout();
      }
    }
    draw(elapsed);
    raf = requestAnimationFrame(frame);
  };

  layout();

  return {
    start() {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    still(t = 0.18) {
      elapsed = t * period;
      draw(elapsed);
    },
    resize() {
      layout();
      if (!running) draw(elapsed);
    },
    setPointer(x, y) {
      pointer.tx = x;
      pointer.ty = y;
    },
    setColors(c, h) {
      colorTo.set(c);
      hotTo.set(h);
      if (!running) {
        color.copy(colorTo);
        hot.copy(hotTo);
        draw(elapsed);
      }
    },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      [geoA, geoB, geoN].forEach((g) => g.dispose());
      [matA, matB, matN].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
