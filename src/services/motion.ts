import { MAP_EDGES, MAP_NODES, MAP_SPIN } from "@/services/lib-map.js";

export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    const compact = window.innerWidth <= 720;
    const core = root.querySelector(".lib-map-node.is-core") as HTMLElement | null;
    const sample = root.querySelector(".lib-map-node:not(.is-core)") as HTMLElement | null;
    const coreR = core ? core.offsetWidth / 2 : compact ? 24 : 43;
    const nodeR = sample ? sample.offsetWidth / 2 : compact ? 20 : 35;
    let r1 = 56;
    let r2 = 100;
    let r3 = 148;
    if (!compact) {
      const gap = Math.max(14, half * 0.04);
      r1 = coreR + nodeR + gap;
      r2 = r1 + nodeR * 2 + gap;
      r3 = r2 + nodeR * 2 + gap;
      const need = r3 + nodeR + 18;
      if (need > half) {
        const scale = half / need;
        r1 *= scale;
        r2 *= scale;
        r3 *= scale;
      }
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

const HOME_PAGES = ["hero", "libraries", "tools", "speed", "projects", "install"];

function homeEase(t: number) {
  return 1 - Math.pow(1 - t, 3.15);
}

function homePages() {
  return HOME_PAGES.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
}

function homeIndex() {
  const els = homePages();
  const y = window.scrollY + 8;
  let i = 0;
  for (let n = 0; n < els.length; n++) {
    if (els[n].offsetTop <= y + 12) i = n;
  }
  return i;
}

function markHome(i: number, prev: number) {
  const els = homePages();
  els.forEach((el, n) => {
    el.classList.toggle("is-current", n === i);
    el.classList.toggle("is-leaving", n === prev && prev !== i);
  });
  const rail = document.querySelector(".idea-rail a[href='#" + HOME_PAGES[i] + "']") as HTMLElement | null;
  if (rail && rail.scrollIntoView) rail.scrollIntoView({ inline: "nearest", block: "nearest" });
  window.clearTimeout(window.__uraHomeLeave);
  window.__uraHomeLeave = window.setTimeout(() => {
    els.forEach((el) => el.classList.remove("is-leaving"));
  }, reducedMotion() ? 0 : 640);
}

export function bootHomeWalk() {
  if (typeof window === "undefined" || globalThis.__URA_SSR__) return;
  const walk = document.querySelector(".home-walk");
  if (!walk) {
    if (window.__uraHomeWalkOff) window.__uraHomeWalkOff();
    document.documentElement.classList.remove("is-home");
    return;
  }
  if (window.__uraHomeWalkOff) {
    window.__uraHomeWalkRoot = walk;
    document.documentElement.classList.add("is-home");
    return;
  }
  window.__uraHomeWalkRoot = walk;
  document.documentElement.classList.add("is-home");

  let anim = 0;
  let lockUntil = 0;
  let lastDir = 0;
  let lastFlick = 0;
  let wheelAcc = 0;
  let touchY = 0;
  let touchX = 0;

  const goTo = (i: number, instant: boolean) => {
    const els = homePages();
    if (!els.length) return;
    const last = els.length - 1;
    const prev = homeIndex();
    if (i !== prev) walk.classList.add("is-moving");
    if (i > last) {
      const footer = document.querySelector(".site-footer") as HTMLElement | null;
      const top = footer ? footer.offsetTop : els[last].offsetTop;
      markHome(last, prev);
      document.documentElement.style.scrollSnapType = "none";
      window.scrollTo(0, top);
      lockUntil = performance.now() + 80;
      return;
    }
    if (i < 0) i = 0;
    const target = els[i];
    markHome(i, prev);
    const top = target.offsetTop;
    if (window.location.hash !== "#" + target.id) {
      history.replaceState(null, "", "#" + target.id);
    }
    const html = document.documentElement;
    html.style.scrollSnapType = "none";
    if (instant || reducedMotion()) {
      window.cancelAnimationFrame(anim);
      window.scrollTo(0, top);
      html.style.scrollSnapType = "";
      lockUntil = performance.now() + 40;
      return;
    }
    const from = window.scrollY;
    const dist = top - from;
    const t0 = performance.now();
    window.cancelAnimationFrame(anim);
    const step = (now: number) => {
      const u = Math.min(1, (now - t0) / 780);
      window.scrollTo(0, from + dist * homeEase(u));
      if (u < 1) anim = window.requestAnimationFrame(step);
      else {
        html.style.scrollSnapType = "";
        lockUntil = performance.now() + 40;
      }
    };
    anim = window.requestAnimationFrame(step);
    lockUntil = performance.now() + 780;
  };

  const stepBy = (dir: number) => {
    const now = performance.now();
    if (now < lockUntil) return;
    if (dir !== lastDir && lastDir !== 0 && now - lastFlick < 80) return;
    lastDir = dir;
    lastFlick = now;
    const i = homeIndex();
    const last = homePages().length - 1;
    if (dir > 0 && i >= last && window.scrollY >= homePages()[last].offsetTop - 4) {
      goTo(last + 1, reducedMotion());
      return;
    }
    goTo(i + dir, reducedMotion());
  };

  const nested = (target: EventTarget | null) => {
    const el = target as HTMLElement | null;
    if (!el || !el.closest) return false;
    return !!(
      el.closest(".hero-code") ||
      el.closest(".hero-result pre") ||
      el.closest(".lib-grid") ||
      el.closest(".lib-sheet") ||
      el.closest(".cmd pre") ||
      el.closest("textarea") ||
      el.closest("input")
    );
  };

  const onWheel = (event: WheelEvent) => {
    if (!document.documentElement.classList.contains("is-home")) return;
    if (document.querySelector(".lib-drawer")) return;
    if (nested(event.target) && Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const strip = (event.target as HTMLElement).closest && (event.target as HTMLElement).closest(".lib-grid");
    if (strip && Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    const last = homePages()[homePages().length - 1];
    if (last && window.scrollY > last.offsetTop + 40 && event.deltaY > 0) return;
    if (last && window.scrollY > last.offsetTop + 40 && event.deltaY < 0) {
      event.preventDefault();
      stepBy(-1);
      return;
    }
    event.preventDefault();
    wheelAcc += event.deltaY;
    if (Math.abs(wheelAcc) < 28) return;
    const dir = wheelAcc > 0 ? 1 : -1;
    wheelAcc = 0;
    stepBy(dir);
  };

  const onKey = (event: KeyboardEvent) => {
    if (!document.documentElement.classList.contains("is-home")) return;
    if (document.querySelector(".lib-drawer")) return;
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (event.key === "PageDown" || (event.key === " " && !event.shiftKey) || event.key === "ArrowDown") {
      event.preventDefault();
      stepBy(1);
    } else if (event.key === "PageUp" || (event.key === " " && event.shiftKey) || event.key === "ArrowUp") {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0, reducedMotion());
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(homePages().length - 1, reducedMotion());
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    if (!event.touches[0]) return;
    touchY = event.touches[0].clientY;
    touchX = event.touches[0].clientX;
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (!document.documentElement.classList.contains("is-home")) return;
    if (document.querySelector(".lib-drawer")) return;
    const t = event.changedTouches[0];
    if (!t) return;
    const dy = touchY - t.clientY;
    const dx = touchX - t.clientX;
    if (Math.abs(dy) < 42 || Math.abs(dy) < Math.abs(dx)) return;
    if (nested(event.target)) return;
    const last = homePages()[homePages().length - 1];
    if (last && window.scrollY > last.offsetTop + 40) return;
    stepBy(dy > 0 ? 1 : -1);
  };

  const onRail = (event: MouseEvent) => {
    const a = (event.target as HTMLElement).closest && (event.target as HTMLElement).closest(".idea-rail a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.charAt(0) !== "#") return;
    const id = href.slice(1);
    const i = HOME_PAGES.indexOf(id);
    if (i < 0) return;
    event.preventDefault();
    event.stopPropagation();
    goTo(i, reducedMotion());
  };

  const onHash = () => {
    const id = (window.location.hash || "#hero").slice(1) || "hero";
    const i = HOME_PAGES.indexOf(id);
    if (i >= 0) goTo(i, reducedMotion());
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey);
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  document.addEventListener("click", onRail, true);
  window.addEventListener("hashchange", onHash);

  window.__uraHomeWalkOff = () => {
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchend", onTouchEnd);
    document.removeEventListener("click", onRail, true);
    window.removeEventListener("hashchange", onHash);
    window.cancelAnimationFrame(anim);
    document.documentElement.style.scrollSnapType = "";
    window.__uraHomeWalkRoot = null;
    window.__uraHomeWalkOff = null;
  };

  const startId = (window.location.hash || "#hero").slice(1) || "hero";
  const start = Math.max(0, HOME_PAGES.indexOf(startId));
  markHome(start, start);
  if (start > 0) goTo(start, true);
}
