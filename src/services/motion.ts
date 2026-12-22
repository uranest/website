import { MAP_EDGES, MAP_NODES, MAP_SPIN } from "@/services/lib-map.js";

export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function bootIndentReveal() {
  if (typeof window === "undefined" || globalThis.__URA_SSR__) return;
  const nodes = [...document.querySelectorAll(".indent-reveal")];
  if (!nodes.length) return;
  if (reducedMotion()) {
    for (const node of nodes) node.classList.add("is-in");
    return;
  }
  if (window.__uraIndentIo) window.__uraIndentIo.disconnect();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    },
    { threshold: 0, rootMargin: "0px 0px -18% 0px" },
  );
  window.__uraIndentIo = io;
  for (const node of nodes) {
    if (node.classList.contains("is-in")) continue;
    io.observe(node);
  }
}

function paintPipe(root: Element, step: number) {
  const chips = [...root.querySelectorAll(".lib-preview-pipe span")];
  if (!chips.length) return;
  const on = step % chips.length;
  chips.forEach((chip, i) => chip.classList.toggle("is-on", i === on));
}

export function bootLibReveal(name: string) {
  if (typeof window === "undefined" || globalThis.__URA_SSR__) return;
  const root = document.querySelector(`[data-gallery="${name}"]`);
  if (!root) return;
  root.classList.add("is-armed");
  if (reducedMotion()) {
    root.classList.add("is-in");
    root.classList.add("is-settled");
    paintPipe(root, 4);
    return;
  }
  const settle = () => {
    const cards = root.querySelectorAll(".lib-card").length;
    const wait = 480 + Math.max(0, cards - 1) * 42;
    window.clearTimeout(window["__uraLibSettle_" + name]);
    window["__uraLibSettle_" + name] = window.setTimeout(() => {
      root.classList.add("is-settled");
    }, wait);
  };
  const key = "__uraLibIo_" + name;
  if (window[key]) window[key].disconnect();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          if (!root.classList.contains("is-in")) {
            root.classList.add("is-in");
            settle();
          }
          root.classList.add("is-live");
        } else {
          root.classList.remove("is-live");
        }
      }
    },
    { threshold: 0.12 },
  );
  window[key] = io;
  io.observe(root);
  if (root.classList.contains("is-in") && !root.classList.contains("is-settled")) settle();
  if (!window.__uraLibPipe) {
    window.__uraLibPipe = true;
    window.__uraLibPipeStep = 0;
    window.setInterval(() => {
      if (reducedMotion()) return;
      window.__uraLibPipeStep = (window.__uraLibPipeStep || 0) + 1;
      for (const gallery of document.querySelectorAll(".lib-gallery.is-live")) {
        paintPipe(gallery, window.__uraLibPipeStep);
      }
    }, 720);
  }
  paintPipe(root, window.__uraLibPipeStep || 0);
}

function mapPoint(node: { ring: number; angle: number }, t: number, cx: number, cy: number, radii: number[]) {
  if (node.ring === 0) return { x: cx, y: cy };
  const spin = reducedMotion() ? 0 : t * MAP_SPIN[node.ring];
  const a = ((node.angle + spin) * Math.PI) / 180;
  const r = radii[node.ring] || 0;
  return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
}

export function bootLibMap() {
  if (typeof window === "undefined" || globalThis.__URA_SSR__) return;
  const root = document.querySelector("[data-lib-map]") as HTMLElement | null;
  if (!root) return;
  if (window.__uraLibMapLive) return;
  window.__uraLibMapLive = true;
  window.__uraLibMapHot = "";
  let live = true;
  let paused = 0;
  let pauseAt = 0;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        live = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.08 },
    );
    io.observe(root);
    window.__uraLibMapIo = io;
  }
  root.addEventListener("pointerover", (event) => {
    const btn = (event.target as HTMLElement).closest("[data-node]") as HTMLElement | null;
    window.__uraLibMapHot = btn ? btn.getAttribute("data-node") || "" : "";
  });
  root.addEventListener("pointerleave", () => {
    window.__uraLibMapHot = "";
  });
  root.addEventListener("focusin", (event) => {
    const btn = (event.target as HTMLElement).closest("[data-node]") as HTMLElement | null;
    window.__uraLibMapHot = btn ? btn.getAttribute("data-node") || "" : "";
  });
  root.addEventListener("focusout", (event) => {
    const next = event.relatedTarget as HTMLElement | null;
    if (next && root.contains(next) && next.closest("[data-node]")) return;
    window.__uraLibMapHot = "";
  });
  const t0 = performance.now();
  const tick = (now: number) => {
    if (!document.body.contains(root)) {
      window.__uraLibMapLive = false;
      return;
    }
    window.requestAnimationFrame(tick);
    if (!live) return;
    const stage = (root.querySelector(".lib-map-stage") as HTMLElement | null) || root;
    const box = stage.getBoundingClientRect();
    const cx = box.width / 2;
    const cy = box.height / 2;
    const half = Math.min(box.width, box.height) / 2;
    const core = root.querySelector(".lib-map-node.is-core") as HTMLElement | null;
    const sample = root.querySelector(".lib-map-node:not(.is-core)") as HTMLElement | null;
    const coreR = core ? core.offsetWidth / 2 : 43;
    const nodeR = sample ? sample.offsetWidth / 2 : 35;
    const gap = Math.max(14, half * 0.04);
    let r1 = coreR + nodeR + gap;
    let r2 = r1 + nodeR * 2 + gap;
    let r3 = r2 + nodeR * 2 + gap;
    const need = r3 + nodeR + 18;
    if (need > half) {
      const scale = half / need;
      r1 *= scale;
      r2 *= scale;
      r3 *= scale;
    }
    const radii = [0, r1, r2, r3];
    const hotNow = window.__uraLibMapHot || "";
    if (hotNow) {
      if (!pauseAt) pauseAt = now;
    } else if (pauseAt) {
      paused += now - pauseAt;
      pauseAt = 0;
    }
    const clock = pauseAt || now;
    const t = (clock - t0 - paused) / 1000;
    const pts: Record<string, { x: number; y: number }> = {};
    for (const node of MAP_NODES) pts[node.id] = mapPoint(node, t, cx, cy, radii);
    const svg = root.querySelector(".lib-map-svg") as SVGSVGElement | null;
    if (svg) {
      svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
      for (const ring of [1, 2, 3]) {
        const circle = svg.querySelector('[data-ring="' + ring + '"]');
        if (!circle) continue;
        circle.setAttribute("cx", String(cx));
        circle.setAttribute("cy", String(cy));
        circle.setAttribute("r", String(radii[ring]));
      }
      const hot = window.__uraLibMapHot || "";
      const near = new Set<string>();
      if (hot) {
        near.add(hot);
        for (const edge of MAP_EDGES) {
          if (edge.from === hot) near.add(edge.to);
          if (edge.to === hot) near.add(edge.from);
        }
      }
      for (const edge of MAP_EDGES) {
        const line = svg.querySelector('[data-from="' + edge.from + '"][data-to="' + edge.to + '"]');
        const a = pts[edge.from];
        const b = pts[edge.to];
        if (!line || !a || !b) continue;
        line.setAttribute("x1", String(a.x));
        line.setAttribute("y1", String(a.y));
        line.setAttribute("x2", String(b.x));
        line.setAttribute("y2", String(b.y));
        const lit = !hot || edge.from === hot || edge.to === hot;
        line.classList.toggle("is-lit", !!hot && lit);
        line.classList.toggle("is-idle", !hot);
        line.classList.toggle("is-dim", !!hot && !lit);
      }
      for (const node of MAP_NODES) {
        const btn = root.querySelector('[data-node="' + node.id + '"]') as HTMLElement | null;
        const p = pts[node.id];
        if (!btn || !p) continue;
        btn.style.left = p.x + "px";
        btn.style.top = p.y + "px";
        btn.classList.toggle("is-hot", hot === node.id);
        btn.classList.toggle("is-near", !!hot && hot !== node.id && near.has(node.id));
      }
    }
  };
  window.requestAnimationFrame(tick);
}
