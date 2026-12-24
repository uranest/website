import {
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  SRGBColorSpace,
  Timer,
  WebGLRenderer,
} from "@/vendor/three.js";

const SKY = 0x07090d;
const STAR_COUNT = 220;

type Live = {
  canvas: HTMLCanvasElement;
  stop: () => void;
};

let live: Live | null = null;

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function seeded(seed: number) {
  let n = seed >>> 0;
  return () => {
    n = (n * 1664525 + 1013904223) >>> 0;
    return n / 4294967296;
  };
}

function makeStars() {
  const rand = seeded(74);
  const positions = new Float32Array(STAR_COUNT * 3);
  for (let i = 0; i < STAR_COUNT; i++) {
    positions[i * 3] = (rand() - 0.5) * 18;
    positions[i * 3 + 1] = (rand() - 0.5) * 12;
    positions[i * 3 + 2] = -2 - rand() * 10;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  const material = new PointsMaterial({
    color: 0xe8e6e1,
    size: 0.035,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
  });
  return new Points(geometry, material);
}

function canWebGL() {
  try {
    const probe = document.createElement("canvas");
    return !!(probe.getContext("webgl2") || probe.getContext("webgl"));
  } catch {
    return false;
  }
}

function start(canvas: HTMLCanvasElement): Live | null {
  if (!canWebGL()) return null;

  const scene = new Scene();
  scene.background = new Color(SKY);

  const camera = new PerspectiveCamera(42, 1, 0.1, 40);
  camera.position.set(0, 0, 7.2);

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "low-power",
    });
  } catch {
    return null;
  }

  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(SKY, 1);

  const stars = makeStars();
  scene.add(stars);

  const timer = new Timer();
  timer.connect(document);

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let still = reducedMotion();
  let frame = 0;
  let running = true;

  const fit = () => {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
  };

  const draw = () => {
    renderer.render(scene, camera);
  };

  const tick = () => {
    if (!running) return;
    timer.update();
    const delta = Math.min(timer.getDelta(), 0.05);
    if (!still) {
      stars.rotation.y += delta * 0.012;
      stars.rotation.x += delta * 0.004;
    }
    draw();
    if (!still) frame = window.requestAnimationFrame(tick);
  };

  const onMotion = () => {
    still = motionQuery.matches;
    window.cancelAnimationFrame(frame);
    if (still) draw();
    else frame = window.requestAnimationFrame(tick);
  };

  const onResize = () => {
    fit();
    draw();
  };

  fit();
  document.documentElement.classList.add("has-space");
  const theme = document.querySelector('meta[name="theme-color"]');
  if (theme) theme.setAttribute("content", "#07090d");

  window.addEventListener("resize", onResize);
  motionQuery.addEventListener("change", onMotion);
  if (still) draw();
  else frame = window.requestAnimationFrame(tick);

  return {
    canvas,
    stop() {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotion);
      timer.dispose();
      stars.geometry.dispose();
      (stars.material as PointsMaterial).dispose();
      renderer.dispose();
      document.documentElement.classList.remove("has-space");
    },
  };
}

export function bootSpaceBg() {
  if (typeof window === "undefined" || globalThis.__URA_SSR__) return;
  const canvas = document.querySelector(".space-bg-canvas") as HTMLCanvasElement | null;
  if (!canvas) return;
  if (live && live.canvas === canvas) return;
  if (live) live.stop();
  live = start(canvas);
}
