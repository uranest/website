import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { highlightUra, highlightBash, tokensToHtml, escapeHtml } from "../../js/highlight.js";
import { DOC_NAV, DOC_TREE, neighbors } from "../../js/docs-nav.js";
import { PAGES } from "../../content/docs-pages.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../..");
const examplesMeta = JSON.parse(fs.readFileSync(path.join(root, "content/examples.json"), "utf8"));

function rel(fromDepth) {
  return fromDepth <= 0 ? "." : Array(fromDepth).fill("..").join("/");
}

function loadExample(slug) {
  const item = examplesMeta.find((e) => e.slug === slug);
  if (!item) return null;
  const code = fs.readFileSync(path.join(root, "content/examples", `${item.file}.ura`), "utf8");
  const output = fs.readFileSync(path.join(root, "content/examples", `${item.file}.out`), "utf8").replace(/\n$/, "");
  return { ...item, code, output };
}

function lineCount(code) {
  return code.replace(/\n$/, "").split("\n").length;
}

function padFiles(files) {
  const max = Math.max(...files.map((file) => lineCount(file.code)));
  return files.map((file) => {
    let code = file.code.endsWith("\n") ? file.code : `${file.code}\n`;
    while (lineCount(code) < max) code += "\n";
    return { ...file, code };
  });
}

function loadShowcase(name) {
  const dir = path.join(root, "content/showcase", name);
  if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
    const entry = `${name}.ura`;
    const names = fs.readdirSync(dir).filter((file) => file.endsWith(".ura"));
    const order = ["grove.ura", "print.ura", "books.ura", "api.ura", "notes.ura", "write.ura"];
    const rank = (file) => {
      if (file === entry) return -1;
      const at = order.indexOf(file);
      return at >= 0 ? at : 50;
    };
    names.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
    const files = padFiles(names.map((file) => ({
      file,
      code: fs.readFileSync(path.join(dir, file), "utf8"),
    })));
    const output = fs.readFileSync(path.join(dir, `${name}.out`), "utf8").replace(/\n$/, "");
    return { name, files, code: files[0].code, output };
  }

  const code = fs.readFileSync(path.join(root, "content/showcase", `${name}.ura`), "utf8");
  const output = fs.readFileSync(path.join(root, "content/showcase", `${name}.out`), "utf8").replace(/\n$/, "");
  return { name, files: [{ file: `${name}.ura`, code }], code, output };
}

function termBlock(output) {
  return `<div class="term-block">
      <header>stdout</header>
      <pre class="out-block">${escapeHtml(output)}</pre>
    </div>`;
}

function filePane(file, code, lang, on, ide) {
  const tokens = lang === "bash" ? highlightBash(code) : highlightUra(code);
  const body = ide
    ? `<div class="play-code">
        <pre class="play-highlight" aria-hidden="true"><code>${tokensToHtml(tokens)}</code></pre>
        <textarea class="play-editor" spellcheck="false" aria-label="${escapeHtml(file)} source">${escapeHtml(code)}</textarea>
      </div>`
    : `<pre><code>${tokensToHtml(tokens)}</code></pre>`;
  return `<div class="file-pane${on ? " is-on" : ""}" data-file="${escapeHtml(file)}"${on ? "" : " hidden"}>
        <pre class="copy-src" hidden>${escapeHtml(code)}</pre>
        <pre class="orig-src" hidden>${escapeHtml(code)}</pre>
        ${body}
      </div>`;
}

function codeBlock({ code, files, label = "example.ura", lang = "ura", output, note }) {
  const panes = files && files.length ? files : [{ file: label, code }];
  const hasOut = output != null && output !== "";
  const ide = lang !== "bash";
  const noteHtml = note
    ? `<p class="note">${escapeHtml(note)}</p>`
    : "";
  const tabs = `<div class="file-tabs" role="tablist">${panes
    .map(
      (pane, i) =>
        `<button type="button" class="file-tab${i === 0 ? " is-on" : ""}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-file="${escapeHtml(pane.file)}">${escapeHtml(pane.file)}</button>`
    )
    .join("")}</div>`;
  const runBtns = ide && hasOut
    ? `<button type="button" class="btn copy-btn" data-reset>Reset</button>
        <button type="button" class="btn btn-primary copy-btn run-btn" data-run>Run</button>`
    : "";
  const block = `<div class="code-block"${ide ? ` data-ide data-entry="${escapeHtml(panes[0].file)}"` : ""}>
      <header class="has-tabs">
        ${tabs}
        <div class="ide-actions">
          <button type="button" class="btn copy-btn">Copy</button>
          ${runBtns}
        </div>
      </header>
      ${panes.map((pane, i) => filePane(pane.file, pane.code, lang, i === 0, ide)).join("\n")}
    </div>`;
  if (!hasOut) {
    return `<div>
    ${block}
    ${noteHtml}
  </div>`;
  }
  return `<div class="code-split">
    ${block}
    ${termBlock(output)}
    ${noteHtml}
  </div>`;
}

function layout({ title, description, body, ideaRail = "", extraScripts = "" }) {
  const modeScript = `<script>
(function(){try{var m=localStorage.getItem("ura-mode");if(m!=="light"&&m!=="dark")m="dark";document.documentElement.setAttribute("data-mode",m);}catch(e){document.documentElement.setAttribute("data-mode","dark");}})();
</script>`;
  const nav = [
    ["Home", "#/", "home"],
    ["Docs", "#/docs", "docs"],
    ["Packages", "#/packages", "packages"],
    ["GitHub", "https://github.com/uranest/ura", "github"],
  ];
  const links = nav
    .map(([label, href, key]) => `<li><a href="${href}" data-nav="${key}"${key === "home" ? ' aria-current="page"' : ""}>${label}</a></li>`)
    .join("");
  return `<!DOCTYPE html>
<html lang="en" data-mode="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:type" content="website" />
  <link rel="icon" href="./assets/logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./css/site.css" />
  ${modeScript}
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <header class="site-header">
    <div class="wrap bar">
      <a class="brand" href="#/"><img src="./assets/logo.png" alt="" /> Ura</a>
      <ul class="nav-links">${links}</ul>
      <div class="nav-actions">
        <button type="button" class="btn mode-toggle" data-mode-toggle aria-label="Switch to day">
          <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><defs><mask id="ura-moon-cut"><rect width="24" height="24" fill="#fff"/><circle cx="16.4" cy="8.8" r="7.2" fill="#000"/></mask></defs><circle cx="12" cy="12" r="8" fill="currentColor" mask="url(#ura-moon-cut)"/></svg>
          <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
        <button type="button" class="btn nav-burger" data-nav-burger aria-expanded="false" aria-label="Menu" style="padding:0.4rem 0.7rem">Menu</button>
      </div>
    </div>
    <ul class="mobile-nav wrap" data-mobile-nav hidden>${links}</ul>
  </header>
  ${ideaRail}
  <main id="content">${body}</main>
  <footer class="site-footer">
    <div class="wrap">
      <p>© ${new Date().getFullYear()} uranest · Ura 0.0.1</p>
      <div style="display:flex;gap:1rem">
        <a href="#/docs">Docs</a>
        <a href="https://github.com/uranest/ura">Source</a>
        <a href="#install">Install</a>
      </div>
    </div>
  </footer>
  <script type="module" src="./js/site.js"></script>
  ${extraScripts}
</body>
</html>`;
}

function docsNodes(nodes) {
  let html = "";
  for (const node of nodes) {
    if (node.slug) {
      html += `<a href="#/docs/${escapeHtml(node.slug)}" data-doc-link="${escapeHtml(node.slug)}">${escapeHtml(node.title)}</a>`;
      continue;
    }
    html += `<details class="docs-branch" data-docs-branch>
      <summary>${escapeHtml(node.title)}</summary>
      <div class="docs-kids">${docsNodes(node.children || [])}</div>
    </details>`;
  }
  return html;
}

function docsSidebar() {
  return `<aside class="docs-side"><div data-search-root></div>${docsNodes(DOC_TREE)}</aside>`;
}

function docsPager(slug) {
  const { prev, next } = neighbors(slug);
  return `<nav class="docs-nav">
    ${prev ? `<a class="pager-link" href="${prev.href}">← ${escapeHtml(prev.title)}</a>` : "<span></span>"}
    ${next ? `<a class="pager-link pager-next" href="${next.href}">${escapeHtml(next.title)} →</a>` : "<span></span>"}
  </nav>`;
}

function docArticle(slug, content, show) {
  return `<article class="prose" data-doc="${escapeHtml(slug)}"${show ? "" : " hidden"}>
    ${content}
    ${docsPager(slug)}
  </article>`;
}

function dropHtml(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) {
      if (name === "node_modules" || name === ".codegraph" || name === "assets" || name === "src" || name === "out" || name === "docker") continue;
      dropHtml(full);
      continue;
    }
    if (name.endsWith(".html") && full !== path.join(root, "index.html")) fs.unlinkSync(full);
  }
}

function write(file, html) {
  const full = path.join(root, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html);
}

// examples data for client walk
const fullExamples = examplesMeta.map((e) => {
  const ex = loadExample(e.slug);
  return { slug: e.slug, title: e.title, idea: e.idea, code: ex.code, output: ex.output };
});
fs.writeFileSync(
  path.join(root, "js/examples-data.js"),
  `export const EXAMPLES = ${JSON.stringify(fullExamples, null, 2)};\n`
);

const hello = loadExample("hello");
const why = [
  { title: "prime.ura", file: "prime" },
  { title: "bank.ura", file: "bank" },
].map((w) => ({ ...w, ...loadShowcase(w.file) }));
const programs = ["tree", "db", "http"].map((file) => loadShowcase(file));

const ideaRail = `<nav class="idea-rail" aria-label="On this page">
  <a href="#ecosystem" aria-current="true">ecosystem</a>
  <a href="#install">install</a>
  <a href="#hello">hello</a>
  <a href="#walk">programs</a>
</nav>`;


const homeBody = `
<div data-view="home">
<section class="wrap section" id="ecosystem">
  <p class="kicker">ecosystem</p>
  <h2 class="display" style="font-size:clamp(1.8rem,4vw,2.8rem)">uranest</h2>
  <p class="lede">Libraries and demos live in their own repos. <code>ura install http</code> fetches one. Example: pacman.</p>
  <div class="grid-3">
    <a class="pane" style="padding:1rem;text-decoration:none;color:inherit" href="https://github.com/uranest/donut">
      <strong>donut</strong>
      <p style="color:var(--muted);margin:0.4rem 0 0">Spinning torus in Ura.</p>
      <img src="https://raw.githubusercontent.com/uranest/donut/main/assets/ura-donut.gif" alt="donut" style="margin-top:0.7rem;border-radius:8px" />
    </a>
    <a class="pane" style="padding:1rem;text-decoration:none;color:inherit" href="https://github.com/uranest/raytracer">
      <strong>raytracer</strong>
      <p style="color:var(--muted);margin:0.4rem 0 0">Graphics stack demo.</p>
      <video src="assets/raytracer.mp4" autoplay muted loop playsinline style="margin-top:0.7rem;border-radius:8px;width:100%;display:block"></video>
    </a>
    <a class="pane" style="padding:1rem;text-decoration:none;color:inherit" href="https://github.com/uranest/pacman">
      <strong>pacman</strong>
      <p style="color:var(--muted);margin:0.4rem 0 0">Maze chase in Ura.</p>
      <video src="assets/pacman.mp4" autoplay muted loop playsinline style="margin-top:0.7rem;border-radius:8px;width:100%;display:block"></video>
    </a>
  </div>
</section>

<section class="wrap section reveal-on-scroll" id="install">
  <p class="kicker">ura 0.0.1</p>
  <h1 class="display">Ura</h1>
  <p class="lede">A compiled, statically typed language. Indentation instead of braces. Machine code through LLVM.</p>
  <div class="pipeline reveal-on-scroll" style="margin-bottom:1.4rem">
    <span>source</span><span class="arrow">→</span>
    <span>tokens</span><span class="arrow">→</span>
    <span>ast</span><span class="arrow">→</span>
    <span>ucg</span><span class="arrow">→</span>
    <span>machine code</span>
  </div>
  <div class="reveal-on-scroll" data-install-home></div>
</section>

<section class="wrap section reveal-on-scroll" id="hello">
  ${codeBlock({
    label: "hello.ura",
    code: hello.code,
    output: hello.output,
  })}
</section>

<section class="wrap section reveal-on-scroll" id="why">
  <div class="why-stack">
    ${why
      .map(
        (w) => `<article>
      ${codeBlock({ label: `${w.file}.ura`, code: w.code, files: w.files, output: w.output })}
    </article>`
      )
      .join("")}
  </div>
</section>

<section class="wrap section reveal-on-scroll" id="walk">
  <div class="why-stack">
    ${programs
      .map(
        (w) => `<article>
      ${codeBlock({ label: `${w.name}.ura`, code: w.code, files: w.files, output: w.output })}
    </article>`
      )
      .join("")}
  </div>
</section>

<section class="wrap section reveal-on-scroll" id="status">
  <p class="kicker">status</p>
  <h2 class="display" style="font-size:clamp(1.8rem,4vw,2.8rem)">0.0.1</h2>
  <p class="lede">LLVM 12. Linux is the primary target. macOS and Windows are in progress — the site will not claim more than the compiler delivers.</p>
</section>
</div>`;

write(
  "js/home.js",
  `const rail = document.querySelector(".idea-rail");
if (rail) {
  const links = [...rail.querySelectorAll("a")];
  const ids = links.map((a) => a.getAttribute("href").slice(1));
  const mark = () => {
    let current = ids[0];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 120) current = id;
    }
    links.forEach((a) => {
      if (a.getAttribute("href") === "#" + current) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  };
  document.addEventListener("scroll", mark, { passive: true });
  mark();
}
`
);

write(
  "js/install.js",
  `import { renderCodeBlock } from "./highlight.js";

const CURL = "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh";
const CURL_WIN = "irm https://raw.githubusercontent.com/uranest/ura/main/install.ps1 | iex";
const SOURCE = \`git clone https://github.com/uranest/ura.git
cd ura
make install\`;
const VERIFY = "ura -version";
const REMOVE = "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh -s -- --uninstall";
const REMOVE_WIN = "powershell -File install.ps1 -Uninstall";
const FIRST = \`ura init hello && cd hello
ura install
ura run\`;

const root = document.querySelector("[data-install-home]");
let os = "unix";

function paint() {
  if (!root) return;
  const note = os === "unix"
    ? "The curl line downloads the release binary and adds ~/.local/bin to PATH. Source build needs git, clang, LLVM 12, Lua, and make."
    : "Windows binary install needs a published release. Source build needs make, or WSL. macOS is still in progress — Linux is the primary target.";
  const install = os === "unix" ? CURL : CURL_WIN;
  const remove = os === "unix" ? REMOVE : REMOVE_WIN;
  root.innerHTML = \`
    <div class="pane" style="padding:1.2rem">
      <div class="chip-row" style="margin-bottom:0.9rem">
        <button type="button" class="chip" data-os="unix" aria-pressed="\${os === "unix"}">Linux / macOS</button>
        <button type="button" class="chip" data-os="windows" aria-pressed="\${os === "windows"}">Windows</button>
      </div>
      <p style="color:var(--muted);font-size:0.9rem">\${note}</p>
      <p class="kicker" style="margin-top:1.1rem">Install</p>
      \${renderCodeBlock({ code: install, label: "curl", lang: "bash" })}
      <p class="kicker" style="margin-top:1.1rem">From source</p>
      \${renderCodeBlock({ code: SOURCE, label: "from source", lang: "bash" })}
      <p class="kicker" style="margin-top:1.1rem">Verify</p>
      \${renderCodeBlock({ code: VERIFY, label: "check", lang: "bash" })}
      <p class="kicker" style="margin-top:1.1rem">Remove</p>
      \${renderCodeBlock({ code: remove, label: "uninstall", lang: "bash" })}
      <p class="kicker" style="margin-top:1.1rem">First program</p>
      \${renderCodeBlock({ code: FIRST, label: "hello", lang: "bash" })}
    </div>
  \`;
  root.querySelectorAll("[data-os]").forEach((btn) => {
    btn.addEventListener("click", () => { os = btn.getAttribute("data-os"); paint(); });
  });
}
paint();
`
);

const packages = [
  ["core", "String, Array, io"],
  ["cstd", "C standard library"],
  ["math", "vectors, angles"],
  ["posix", "fs, net, process, time"],
  ["graphics", "SDL2, raylib, OpenGL"],
  ["http", "listen, route, respond"],
  ["db", "query builder"],
  ["sqlite", "SQLite driver"],
  ["vulkan", "Vulkan bindings"],
  ["opencl", "OpenCL bindings"],
  ["cuda", "CUDA driver bindings"],
  ["gpu", "pick a compute GPU"],
];

write(
  "js/search.js",
  `import { DOC_NAV } from "./docs-nav.js";

export function mountSearch(el) {
  if (!el) return;
  el.innerHTML = \`
    <div class="search-wrap">
      <input id="doc-search" class="search-box" type="search" placeholder="Search docs" aria-label="Search docs" />
      <ul class="search-hits" hidden></ul>
    </div>
  \`;
  const input = el.querySelector("input");
  const hits = el.querySelector("ul");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { hits.hidden = true; hits.innerHTML = ""; return; }
    const list = DOC_NAV.filter((d) => \`\${d.title} \${d.group} \${d.slug}\`.toLowerCase().includes(q)).slice(0, 12);
    hits.hidden = list.length === 0;
    hits.innerHTML = list.map((d) => \`<li><a href="\${d.href}"><strong>\${d.title}</strong><span>\${d.group}</span></a></li>\`).join("");
  });
}
`
);

function docPageHtml(page) {
  let html = `<p class="kicker">${escapeHtml(page.kicker)}</p>
    <h1>${escapeHtml(page.title)}</h1>
    <p>${escapeHtml(page.text)}</p>`;
  if (page.slug === "start/install") {
    html += codeBlock({ lang: "bash", label: "curl", code: "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh" });
    html += codeBlock({ lang: "bash", label: "from source", code: "git clone https://github.com/uranest/ura.git\ncd ura\nmake install" });
    html += codeBlock({ lang: "bash", label: "verify", code: "ura -version" });
    html += codeBlock({ lang: "bash", label: "uninstall", code: "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh -s -- --uninstall" });
    return html;
  }
  if (page.code) {
    html += codeBlock({
      lang: page.lang || "ura",
      label: page.label || "example.ura",
      code: page.code,
      output: page.output,
    });
  }
  return html;
}

const docTitles = { "": "Documentation" };
const articles = [
  docArticle(
    "",
    `<p class="kicker">docs</p>
      <h1>Documentation</h1>
      <p>Language, library, and compiler pages. Each sample compiles on 0.0.1.</p>
      <ul>
        <li><a href="#/docs/start/intro">Start</a></li>
        <li><a href="#/docs/language/types">Language</a></li>
        <li><a href="#/docs/library/core">Library</a></li>
        <li><a href="#/docs/tooling/cli">Tooling</a></li>
        <li><a href="#/docs/compiler/pipeline">Compiler</a></li>
      </ul>`,
    true
  ),
];

for (const page of PAGES) {
  docTitles[page.slug] = page.title;
  articles.push(docArticle(page.slug, docPageHtml(page), false));
}

const titlesJson = JSON.stringify(docTitles);

write(
  "index.html",
  layout({
    title: "Ura — a compiled language",
    description: "A compiled, statically typed language. Indentation instead of braces. Machine code through LLVM.",
    ideaRail,
    body: `${homeBody}
<div data-view="packages" hidden>
  <section class="wrap section">
    <p class="kicker">packages</p>
    <h1 class="display" style="font-size:clamp(2rem,4vw,3.2rem)">uranest</h1>
    <p class="lede">Libraries live in their own repos. <code>ura install http</code> fetches one.</p>
    <ul class="lib-list">
      ${packages
        .map(
          ([name, role]) => `<li><a href="https://github.com/uranest/${name}">${name}</a> <span>${role}</span></li>`
        )
        .join("")}
    </ul>
  </section>
</div>
<div data-view="docs" hidden>
  <div class="wrap docs-shell">
    ${docsSidebar()}
    ${articles.join("\n")}
  </div>
</div>`,
    extraScripts: `<script type="module" src="./js/home.js"></script>
  <script type="module" src="./js/install.js"></script>
  <script type="module">
    import { mountSearch } from "./js/search.js";
    mountSearch(document.querySelector("[data-search-root]"));
  </script>
  <script type="application/json" id="doc-titles">${titlesJson}</script>`,
  })
);

write(
  "docs/playground.md",
  `# Playground feasibility

Ura's compiler is C + LLVM 12 → machine code.

There is **no** in-tree WASM/WASI target today.

Options later:
1. Keep recorded outputs (current).
2. Spike a WASI build of the runtime only for tiny examples.
3. Isolated remote runner with hard sandboxing — never unrestricted host exec.

Do not ship a fake Run button.
`
);

write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://uranest.github.io/website/</loc></url>\n</urlset>\n`
);

dropHtml(root);
console.log("built 1 page");
