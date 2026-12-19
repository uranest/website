import { bindIde, paintHighlight } from "./editor.js";

const root = document.documentElement;
const stored = localStorage.getItem("ura-mode");
const mode = stored === "dark" || stored === "light" ? stored : "dark";
root.setAttribute("data-mode", mode);

const toggle = document.querySelector("[data-mode-toggle]");
const syncToggle = () => {
  const dark = root.getAttribute("data-mode") === "dark";
  toggle.setAttribute("aria-label", dark ? "Switch to day" : "Switch to night");
};
if (toggle) {
  syncToggle();
  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
    root.setAttribute("data-mode", next);
    localStorage.setItem("ura-mode", next);
    syncToggle();
  });
}

const burger = document.querySelector("[data-nav-burger]");
const mobile = document.querySelector("[data-mobile-nav]");
if (burger && mobile) {
  burger.addEventListener("click", () => {
    const open = mobile.hidden;
    mobile.hidden = !open;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

document.addEventListener("click", (event) => {
  const tab = event.target.closest(".file-tab");
  if (!tab) return;
  const block = tab.closest(".code-block");
  if (!block) return;
  const file = tab.getAttribute("data-file");
  block.querySelectorAll(".file-tab").forEach((el) => {
    const on = el === tab;
    el.classList.toggle("is-on", on);
    el.setAttribute("aria-selected", on ? "true" : "false");
  });
  block.querySelectorAll(".file-pane").forEach((pane) => {
    const on = pane.getAttribute("data-file") === file;
    pane.classList.toggle("is-on", on);
    pane.hidden = !on;
  });
});

document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".copy-btn");
  if (!btn) return;
  const block = btn.closest(".code-block");
  const pane = block && (block.querySelector(".file-pane.is-on") || block);
  const editor = pane && pane.querySelector(".play-editor");
  const src = pane && pane.querySelector(".copy-src");
  const text = editor ? editor.value : src ? src.textContent || "" : "";
  if (!text && !editor && !src) return;
  try {
    await navigator.clipboard.writeText(text);
    const prev = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => { btn.textContent = prev; }, 1200);
  } catch {
    /* ignore */
  }
});

let runnerOk = false;
fetch("/api/health")
  .then((res) => (res.ok ? res.json() : Promise.reject()))
  .then((data) => {
    runnerOk = Boolean(data && data.ok);
    document.querySelectorAll("[data-run]").forEach((btn) => {
      btn.disabled = !runnerOk;
    });
  })
  .catch(() => {
    runnerOk = false;
    document.querySelectorAll("[data-run]").forEach((btn) => {
      btn.disabled = true;
    });
  });

function blockFiles(block) {
  const files = {};
  block.querySelectorAll(".file-pane").forEach((pane) => {
    const name = pane.getAttribute("data-file");
    const editor = pane.querySelector(".play-editor");
    const src = pane.querySelector(".copy-src");
    files[name] = editor ? editor.value : src ? src.textContent || "" : "";
  });
  return files;
}

document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-reset]");
  if (!btn || btn.closest("[data-example-walk]")) return;
  const block = btn.closest(".code-block");
  if (!block) return;
  block.querySelectorAll(".file-pane").forEach((pane) => {
    const editor = pane.querySelector(".play-editor");
    const hi = pane.querySelector(".play-highlight");
    const orig = pane.querySelector(".orig-src");
    const src = pane.querySelector(".copy-src");
    if (!editor || !orig) return;
    editor.value = orig.textContent || "";
    if (src) src.textContent = editor.value;
    if (hi) paintHighlight(editor, hi);
  });
  const split = block.closest(".code-split");
  const out = split && split.querySelector(".out-block");
  if (out && out.hasAttribute("data-orig")) {
    out.textContent = out.getAttribute("data-orig") || "";
    out.removeAttribute("data-kind");
  }
});

document.addEventListener("click", async (event) => {
  const btn = event.target.closest("[data-run]");
  if (!btn || btn.disabled || btn.closest("[data-example-walk]")) return;
  const block = btn.closest(".code-block");
  if (!block) return;
  const split = block.closest(".code-split");
  const out = split && split.querySelector(".out-block");
  if (!out) return;
  if (!out.hasAttribute("data-orig")) out.setAttribute("data-orig", out.textContent || "");
  btn.disabled = true;
  out.removeAttribute("data-kind");
  out.textContent = "Running…";
  try {
    const res = await fetch("/api/run", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        files: blockFiles(block),
        entry: block.getAttribute("data-entry"),
      }),
    });
    const data = await res.json();
    const text = [data.stdout, data.stderr].filter(Boolean).join("") || (data.ok ? "(no output)" : "Run failed.");
    out.textContent = text;
    if (!data.ok) out.setAttribute("data-kind", "err");
  } catch {
    out.setAttribute("data-kind", "err");
    out.textContent = "Runner is not available.";
  }
  btn.disabled = !runnerOk;
});

bindIde();

document.querySelectorAll(".code-split .out-block").forEach((out) => {
  if (!out.hasAttribute("data-orig")) out.setAttribute("data-orig", out.textContent || "");
});

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const els = document.querySelectorAll(".reveal-on-scroll");
  if (els.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("is-in");
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add("is-in"));
  }
} else {
  document.querySelectorAll(".reveal-on-scroll").forEach((el) => el.classList.add("is-in"));
}

const views = {
  home: { title: "Ura" },
  packages: { title: "core" },
  docs: { title: "Introduction" },
};

const docTitles = (() => {
  const node = document.getElementById("doc-titles");
  if (!node) return {};
  try { return JSON.parse(node.textContent || "{}"); } catch { return {}; }
})();

let lastView = "home";

function pathHash(pathname) {
  const path = pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
  if (path === "/" || path === "") return "";
  if (path === "/install" || path === "/install.html") return "#install";
  if (path === "/packages" || path === "/packages.html") return "#/packages";
  if (path === "/playground" || path === "/playground.html") return "#/";
  if (path === "/docs" || path === "/docs/index.html") return "#/docs";
  const doc = path.match(/^\/docs\/(.+)\.html$/);
  if (doc) return "#/docs/" + doc[1];
  return "";
}

function routeOf() {
  const hash = location.hash || "";
  if (!hash.startsWith("#/")) {
    const section = hash.length > 1 ? hash.slice(1) : "";
    const homeSection = ["ecosystem", "install", "hello", "why", "walk", "status"].includes(section);
    return { view: homeSection ? "home" : lastView, doc: "", section, stay: Boolean(section) };
  }
  const path = hash.slice(2).replace(/\/$/, "");
  if (!path || path === "home") return { view: "home", doc: "", section: "", stay: false };
  if (path === "install") return { view: "home", doc: "", section: "install", stay: true };
  if (path === "packages") {
    return { view: path, doc: "", section: "", stay: false };
  }
  if (path === "docs") return { view: "docs", doc: "", section: "", stay: false };
  if (path.startsWith("docs/")) {
    const raw = path.slice(5);
    const alias = {
      "getting-started/intro": "start/intro",
      "getting-started/install": "start/install",
      "getting-started/hello": "start/hello",
      "getting-started/projects": "start/projects",
      "book/hello": "start/hello",
      "book/integers": "language/variables",
      "book/branches": "language/if",
      "book/strings": "library/string",
      "book/loops": "language/while",
      "book/ranges": "language/for",
      "book/arrays": "library/array",
      "book/iteration": "library/array",
      "book/structs": "language/fields",
      "book/methods": "language/methods",
      "book/copy": "language/copy",
      "book/nesting": "language/fields",
      "book/results": "language/spec",
      "book/maps": "library/core",
      "book/sets": "library/core",
      "book/inheritance": "language/from",
      "book/references": "language/refs",
      "book/platforms": "language/if-macro",
      "book/http": "language/handlers",
      "book/board": "language/spec",
      "advanced/llvm": "compiler/llvm",
    };
    return { view: "docs", doc: alias[raw] || raw, section: "", stay: false };
  }
  return { view: "home", doc: "", section: "", stay: false };
}

function markNav(view) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const on = link.getAttribute("data-nav") === view;
    if (on) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function showView() {
  const route = routeOf();
  lastView = route.view;
  document.querySelectorAll("[data-view]").forEach((el) => {
    el.hidden = el.getAttribute("data-view") !== route.view;
  });
  const rail = document.querySelector(".idea-rail");
  if (rail) rail.hidden = route.view !== "home";
  if (route.view === "docs") {
    const known = document.querySelector(`[data-doc="${CSS.escape(route.doc)}"]`);
    const doc = known ? route.doc : "";
    document.querySelectorAll("[data-doc]").forEach((el) => {
      el.hidden = el.getAttribute("data-doc") !== doc;
    });
    document.querySelectorAll("[data-doc-link]").forEach((link) => {
      if (link.getAttribute("data-doc-link") === doc) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.querySelectorAll("[data-docs-branch]").forEach((branch) => {
      branch.open = Boolean(doc && branch.querySelector(`[data-doc-link="${CSS.escape(doc)}"]`));
    });
    const title = docTitles[doc] || "Documentation";
    document.title = doc ? title : "Introduction";
  } else {
    document.title = views[route.view].title;
  }
  markNav(route.view);
  if (mobile) mobile.hidden = true;
  if (burger) burger.setAttribute("aria-expanded", "false");
  if (route.stay && route.section) {
    const el = document.getElementById(route.section);
    if (el) el.scrollIntoView();
    return;
  }
  if (!route.stay) window.scrollTo(0, 0);
}

const adopted = pathHash(location.pathname);
if (adopted && !location.hash.startsWith("#/")) {
  history.replaceState(null, "", "/" + adopted);
}

window.addEventListener("hashchange", showView);
showView();
