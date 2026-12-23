import Ura, { State, withBase, navigate } from "ura";
import { highlightUra, tokensToHtml } from "@/services/highlight.js";
import { PROJECTS, TOOLS, libById, libsFor, type Lib } from "@/services/libraries.js";
import { BENCH_ROUTES, formatRps } from "@/services/bench.js";
import { bootLibReveal } from "@/services/motion.js";
import LibMap from "@/components/LibMap.js";
import { dependsOn, usedBy } from "@/services/lib-map.js";

function reduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function galleryRoot(name: string) {
  return document.querySelector(`[data-gallery="${name}"]`);
}

function placePill(name: string) {
  const root = galleryRoot(name);
  const row = root && root.querySelector(".lib-filters");
  const pill = root && (root.querySelector(".lib-pill") as HTMLElement | null);
  const on = row && (row.querySelector(".lib-filter.is-on") as HTMLElement | null);
  if (!row || !pill || !on) return;
  pill.style.width = on.offsetWidth + "px";
  pill.style.height = on.offsetHeight + "px";
  pill.style.transform = "translate(" + on.offsetLeft + "px, " + on.offsetTop + "px)";
}

function paintCode(name: string, item: Lib | null) {
  const root = galleryRoot(name);
  const host = root && root.querySelector("[data-lib-code]");
  if (!host || !item) return;
  host.innerHTML = tokensToHtml(highlightUra(item.code));
}

function bindEscape(name: string, close: () => void) {
  if (typeof window === "undefined" || globalThis.__URA_SSR__) return;
  if (!window.__uraLibClose) window.__uraLibClose = {};
  window.__uraLibClose[name] = close;
  if (window.__uraLibKeys) return;
  window.__uraLibKeys = true;
  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !window.__uraLibClose) return;
    for (const closer of Object.values(window.__uraLibClose)) closer();
  });
}

function lockScroll() {
  if (typeof document === "undefined") return;
  const locked = !!document.querySelector(".lib-drawer");
  document.body.style.overflow = "";
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

function Shot(props: { code: string }) {
  const tokens = highlightUra(props.code);
  return (
    <pre className="lib-preview lib-preview-code" aria-hidden="true">
      <ura-loop on={tokens}>
        {(tok, i) => <span className={tok.cls} key={String(i)}>{tok.text}</span>}
      </ura-loop>
    </pre>
  );
}

function Preview(props: { item: Lib }) {
  const item = props.item;
  const kind = item.preview;
  if (kind === "raytracer") {
    return (
      <div className="lib-preview lib-preview-media">
        <video src={withBase("/assets/raytracer.mp4")} autoplay muted loop playsinline></video>
      </div>
    );
  }
  if (kind === "tetris" || kind === "pacman" || kind === "snake" || kind === "http" || kind === "raycaster") {
    return (
      <div className="lib-preview lib-preview-media">
        <video src={withBase("/assets/" + kind + ".mp4")} autoplay muted loop playsinline></video>
      </div>
    );
  }
  if (kind === "donut") {
    return (
      <div className="lib-preview lib-preview-media">
        <img src="https://raw.githubusercontent.com/mohammedhrima/ura-donut/main/assets/ura-donut.gif" alt="" />
      </div>
    );
  }
  if (kind === "booking") {
    return (
      <div className="lib-preview lib-preview-media lib-preview-cover">
        <img src={withBase("/assets/booking.jpg")} alt="" />
      </div>
    );
  }
  if (kind === "graphics") {
    return (
      <div className="lib-preview lib-preview-window" aria-hidden="true">
        <div className="lib-win-bar">
          <i></i><i></i><i></i>
          <span>catch</span>
        </div>
        <div
          className="lib-win-body"
          onpointermove={(event) => {
            if (reduced()) return;
            event.stopPropagation();
            const box = event.currentTarget.getBoundingClientRect();
            const x = Math.max(8, Math.min(box.width - 18, event.clientX - box.left - 6));
            const y = Math.max(8, Math.min(box.height - 18, event.clientY - box.top - 6));
            const dot = event.currentTarget.querySelector(".lib-pixel") as HTMLElement | null;
            if (dot) {
              dot.style.transform = "translate(" + x + "px, " + y + "px)";
            }
          }}
        >
          <span className="lib-pixel"></span>
        </div>
      </div>
    );
  }
  if (kind === "ura") {
    return (
      <div className="lib-preview lib-preview-pipe" aria-hidden="true">
        <span>tokens</span>
        <span>tree</span>
        <span>ucg</span>
        <span>LLVM</span>
        <span>bin</span>
      </div>
    );
  }
  if (kind === "chatroom") {
    return (
      <div className="lib-preview lib-preview-chat" aria-hidden="true">
        <div className="lib-chat-bar">
          <span>lobby</span>
          <b>6667</b>
        </div>
        <div className="lib-chat-log">
          <p><em>ada</em> hello</p>
          <p><em>grace</em> joined lobby</p>
          <p><em>ada</em> the lamp is on</p>
        </div>
        <div className="lib-chat-in">/nick ada</div>
      </div>
    );
  }
  if (kind === "lantern") {
    return (
      <div className="lib-preview lib-preview-chat" aria-hidden="true">
        <div className="lib-chat-bar">
          <span>Lantern</span>
          <b>guest</b>
        </div>
        <div className="lib-chat-log">
          <p><em>you</em> keep the lamp warm</p>
          <p className="is-reply"><em>lantern</em> still here</p>
        </div>
        <div className="lib-chat-in">say something</div>
      </div>
    );
  }
  if (kind === "study") {
    return (
      <div className="lib-preview lib-preview-chat" aria-hidden="true">
        <div className="lib-chat-bar">
          <span>Study</span>
          <b>local</b>
        </div>
        <div className="lib-chat-log">
          <p><em>you</em> explain match</p>
          <p className="is-reply"><em>study</em> match picks a case</p>
        </div>
        <div className="lib-chat-in">ask anything</div>
      </div>
    );
  }
  if (kind === "speed") {
    const post = BENCH_ROUTES.find((route) => route.id === "post") || BENCH_ROUTES[3];
    const peek = [
      { name: "Ura", rps: post.values.Ura ?? 0 },
      { name: "NestJS", rps: post.values.NestJS ?? 0 },
      { name: "FastAPI", rps: post.values.FastAPI ?? 0 },
    ];
    const top = Math.max(...peek.map((row) => row.rps), 1);
    return (
      <div className="lib-preview lib-preview-speed" aria-hidden="true">
        <ura-loop on={peek}>
          {(row) => (
            <div className={row.name === "Ura" ? "lib-speed-bar is-ura" : "lib-speed-bar"}>
              <span>{row.name}</span>
              <i style={{ width: (row.rps / top) * 100 + "%" }}></i>
              <b>{formatRps(row.rps)}</b>
            </div>
          )}
        </ura-loop>
        <em>Write one row · req/s</em>
      </div>
    );
  }
  if (kind === "calc") {
    return (
      <div className="lib-preview lib-preview-calc" aria-hidden="true">
        <code>{">"} 1+2*3</code>
        <pre>{"op: +\n ├─ 1\n └─ op: *\n    ├─ 2\n    └─ 3"}</pre>
        <b>result: 7</b>
      </div>
    );
  }
  if (kind === "website") {
    return (
      <div className="lib-preview lib-preview-site" aria-hidden="true">
        <strong>Ura</strong>
        <span>docs · libraries · projects</span>
      </div>
    );
  }
  if (kind === "urajs") {
    return (
      <div className="lib-preview lib-preview-site" aria-hidden="true">
        <strong>UraJS</strong>
        <span>pages · router · live</span>
      </div>
    );
  }
  if (kind === "ura-extension" || kind === "quill" || kind === "vscode") {
    return (
      <div className="lib-preview lib-preview-ide" aria-hidden="true">
        <div className="lib-ide-bar">
          <span>hello.ura</span>
          <b>Run</b>
        </div>
        <pre>
          <span className="tok-kw">fn</span> <span className="tok-fn">main</span>():{"\n"}
          {"    "}<span className="tok-ns">io</span>::<span className="tok-fn">out</span>(<span className="tok-str">"hello, ura\n"</span>)
        </pre>
      </div>
    );
  }
  return <Shot code={item.shot || item.code} />;
}

export default function LibGallery(props: { gallery?: string }) {
  const gallery = props.gallery === "projects" || props.gallery === "tools" ? props.gallery : "libraries";
  const kind = gallery === "projects" ? "Project" : gallery === "tools" ? "Tool" : "Library";
  const [filter, setFilter] = State("all");
  const [openId, setOpenId] = State("");
  const [copied, setCopied] = State("");
  const current = filter();
  const items = gallery === "projects" ? PROJECTS : gallery === "tools" ? TOOLS : libsFor(current);
  const open = libById(openId());
  const needs = open && gallery === "libraries" ? dependsOn(open.id) : [];
  const users = open && gallery === "libraries" ? usedBy(open.id) : [];

  const close = () => {
    setOpenId("");
    setCopied("");
  };

  const copyText = async (kind, text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      setTimeout(() => setCopied(""), 1200);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="lib-gallery" data-gallery={gallery}>
      <ura-if cond={gallery === "libraries"}>
        <LibMap
          filter={current}
          onFilter={(id) => {
            const root = galleryRoot(gallery);
            if (root) root.classList.remove("is-settled");
            setFilter(id);
          }}
          onOpen={(id) => {
            setCopied("");
            setOpenId(id);
          }}
        />
      </ura-if>

      <ura-if cond={gallery !== "libraries"}>
      <div className="lib-grid">
        <ura-loop on={items}>
          {(item, i) => (
            <div
              role="button"
              tabindex="0"
              className="pane lib-card transition duration-200 ease-workshop hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              style={{ "--i": String(i) }}
              onclick={() => {
                setCopied("");
                setOpenId(item.id);
              }}
              onkeydown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setCopied("");
                setOpenId(item.id);
              }}
            >
              <Preview item={item} />
              <strong>{item.name}</strong>
              <p>{item.blurb}</p>
            </div>
          )}
        </ura-loop>
      </div>
      </ura-if>

      <ura-if cond={!!open}>
        <div className="lib-drawer" role="dialog" aria-modal="true" aria-label={open ? open.name : kind}>
          <button type="button" className="lib-scrim" aria-label="Close" onclick={close}></button>
          <aside className="lib-sheet">
            <header className="lib-sheet-head">
              <div>
                <p className="kicker">{kind}</p>
                <h3>{open ? open.name : ""}</h3>
              </div>
              <button type="button" className="btn icon-btn lib-close" aria-label="Close" onclick={close}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                </svg>
              </button>
            </header>
            <div className="lib-sheet-body">
              <p className="lib-blurb">{open ? open.blurb : ""}</p>
              <ura-if cond={gallery === "libraries"}>
                <div className="lib-deps" aria-label="Library links">
                  <div className="lib-deps-block">
                    <span>Needs</span>
                    <div className="lib-deps-row">
                      <ura-if cond={needs.length === 0}>
                        <em>none</em>
                      </ura-if>
                      <ura-loop on={needs}>
                        {(id) => (
                          <button
                            type="button"
                            className="lib-dep"
                            onclick={() => {
                              setCopied("");
                              setOpenId(id);
                            }}
                          >
                            {id}
                          </button>
                        )}
                      </ura-loop>
                    </div>
                  </div>
                  <div className="lib-deps-block">
                    <span>Used by</span>
                    <div className="lib-deps-row">
                      <ura-if cond={users.length === 0}>
                        <em>none</em>
                      </ura-if>
                      <ura-loop on={users}>
                        {(id) => (
                          <button
                            type="button"
                            className="lib-dep"
                            onclick={() => {
                              setCopied("");
                              setOpenId(id);
                            }}
                          >
                            {id}
                          </button>
                        )}
                      </ura-loop>
                    </div>
                  </div>
                </div>
              </ura-if>
              <div className="cmd lib-cmd">
                <header>
                  <span>{open && open.install.startsWith("git clone") ? "Clone" : "Install"}</span>
                  <button type="button" className="btn copy-btn" onclick={() => copyText("install", open ? open.install : "")}>{copied() === "install" ? "Copied" : "Copy"}</button>
                </header>
                <pre><code>{open ? open.install : ""}</code></pre>
              </div>
              <ura-if cond={gallery !== "libraries" && !!(open && open.use)}>
                <div className="cmd lib-cmd">
                  <header>
                    <span>Run</span>
                    <button type="button" className="btn copy-btn" onclick={() => copyText("run", open ? open.use : "")}>{copied() === "run" ? "Copied" : "Copy"}</button>
                  </header>
                  <pre><code>{open ? open.use : ""}</code></pre>
                </div>
              </ura-if>
              <div className="code-block lib-sample">
                <header>
                  <span>{open ? open.name + ".ura" : "sample.ura"}</span>
                  <button type="button" className="btn copy-btn" onclick={() => copyText("sample", open ? open.code : "")}>{copied() === "sample" ? "Copied" : "Copy"}</button>
                </header>
                <pre className="lib-code" data-lib-code>{open ? open.code : ""}</pre>
              </div>
              <ul className="lib-apis">
                <ura-loop on={open ? open.apis : []}>
                  {(api) => <li><code>{api}</code></li>}
                </ura-loop>
              </ul>
              <div className="lib-links">
                <ura-if cond={!!(open && open.docs)}>
                  <a
                    className="btn"
                    href={open ? open.docs : "/docs"}
                    onclick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      close();
                      navigate(open.docs);
                    }}
                  >
                    Docs
                  </a>
                </ura-if>
                <a className="btn btn-primary" href={open ? open.repo : gallery === "projects" ? "https://github.com/mohammedhrima" : "https://github.com/uranest"} target="_blank" rel="noreferrer">
                  Repo
                </a>
              </div>
            </div>
          </aside>
        </div>
      </ura-if>

      <exec
        call={() => {
          placePill(gallery);
          paintCode(gallery, open);
          bindEscape(gallery, close);
          lockScroll();
          bootLibReveal(gallery);
        }}
      />
    </div>
  );
}
