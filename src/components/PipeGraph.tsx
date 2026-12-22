import Ura, { State } from "ura";

const STEPS = [
  { id: "deps", label: "ura install", note: "ura.lock is read, packages land in ~/.ura/deps, and ./deps is linked." },
  { id: "lexer", label: "lexer", note: "main.ura is cut into tokens. use files are pasted in." },
  { id: "tree", label: "tree", note: "Tokens become a tree. Names and types are resolved." },
  { id: "normalize", label: "normalize", note: "The tree is rewritten into a simpler form." },
  { id: "ucg", label: "ucg", note: "The tree becomes instructions. Unused functions are dropped." },
  { id: "passes", label: "LLVM passes", note: "ucg lowers to LLVM 12. -O runs the optimization passes." },
  { id: "bin", label: "machine code", note: "clang links the binary." },
];

function centers() {
  if (typeof document === "undefined") return [];
  const root = document.querySelector(".pipe-story");
  if (!root) return [];
  const box = root.getBoundingClientRect();
  return [...root.querySelectorAll(".pipe-step")].map((step) => {
    const r = step.getBoundingClientRect();
    return {
      x: r.left - box.left + r.width / 2,
      y: r.top - box.top + r.height / 2,
    };
  });
}

function boot(setStep) {
  if (typeof window === "undefined" || globalThis.__URA_SSR__) return;
  if (window.__uraFlatBoot) return;
  window.__uraFlatBoot = true;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.querySelector(".pipe-graph");
  let visible = true;
  if (root && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.15 },
    );
    io.observe(root);
  }
  const t0 = performance.now();
  const tick = (now) => {
    if (visible) {
      const wire = document.querySelector(".pipe-wire") as SVGPathElement | null;
      const dot = document.querySelector(".pipe-dot") as SVGCircleElement | null;
      const pts = centers();
      if (wire && dot && pts.length > 1) {
        const d = pts.map((p, i) => (i ? "L" : "M") + p.x + " " + p.y).join(" ");
        if (wire.getAttribute("d") !== d) wire.setAttribute("d", d);
        const len = wire.getTotalLength();
        const u = ((now - t0) % 14000) / 14000;
        const p = wire.getPointAtLength(u * len);
        dot.setAttribute("cx", String(p.x));
        dot.setAttribute("cy", String(p.y));
        const next = Math.min(STEPS.length - 1, Math.floor(u * STEPS.length));
        if (next !== window.__uraPipeStep) {
          window.__uraPipeStep = next;
          setStep(next);
        }
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function PipeGraph() {
  const [step, setStep] = State(0);
  boot(setStep);
  const at = step();
  return (
    <div className="pipe-graph">
      <div className="pipe-story">
        <svg className="pipe-links" aria-hidden="true">
          <path className="pipe-wire" fill="none" />
          <circle className="pipe-dot" r="4" />
        </svg>
        <ura-loop on={STEPS}>
          {(item, i) => (
            <div className={i === at ? "pipe-step is-on" : "pipe-step"}>{item.label}</div>
          )}
        </ura-loop>
      </div>
      <p className="pipe-note">{STEPS[at].note}</p>
    </div>
  );
}
