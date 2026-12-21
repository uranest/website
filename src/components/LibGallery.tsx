import Ura, { State, withBase, navigate } from "ura";
import { highlightUra, tokensToHtml } from "../services/highlight.js";
import { FILTERS, PROJECTS, libById, libsFor, type Lib } from "../services/libraries.js";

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
  pill.style.transform = "translateX(" + on.offsetLeft + "px)";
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
  document.body.style.overflow = document.querySelector(".lib-drawer") ? "hidden" : "";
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
  if (kind === "tetris" || kind === "pacman" || kind === "snake") {
    return (
      <div className="lib-preview lib-preview-media">
        <video src={withBase("/assets/" + kind + ".mp4")} autoplay muted loop playsinline></video>
      </div>
    );
  }
  if (kind === "donut") {
    return (
      <div className="lib-preview lib-preview-media">
        <img src="https://raw.githubusercontent.com/uranest/donut/main/assets/ura-donut.gif" alt="" />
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
  if (kind === "math") {
    return (
      <div className="lib-preview lib-preview-math" aria-hidden="true">
        <svg viewBox="0 0 160 72">
          <path className="lib-wave" d="M4 36 C 24 8, 44 8, 64 36 S 104 64, 124 36 S 148 16, 156 36" fill="none" />
          <path className="lib-wave lib-wave-cos" d="M4 16 C 24 16, 44 56, 64 56 S 104 16, 124 16 S 148 56, 156 56" fill="none" />
          <path className="lib-axis" d="M4 36 H156" />
        </svg>
        <code>sin(PI / 2) = 1</code>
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
  if (kind === "vscode") {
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
  const gallery = props.gallery === "projects" ? "projects" : "libraries";
  const [filter, setFilter] = State("all");
  const [openId, setOpenId] = State("");
  const [copied, setCopied] = State(false);
  const current = filter();
  const items = gallery === "projects" ? PROJECTS : libsFor(current);
  const open = libById(openId());
  const filters = gallery === "libraries" ? FILTERS : [];

  const close = () => {
    setOpenId("");
    setCopied(false);
  };

  const copyInstall = async () => {
    if (!open) return;
    try {
      await navigator.clipboard.writeText(open.install);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="lib-gallery" data-gallery={gallery}>
      <ura-if cond={filters.length > 0}>
        <div className="lib-filters" role="tablist" aria-label="Library filters">
          <span className="lib-pill" aria-hidden="true"></span>
          <ura-loop on={filters}>
            {(item) => (
              <button
                type="button"
                role="tab"
                className={current === item.id ? "lib-filter is-on" : "lib-filter"}
                aria-selected={current === item.id ? "true" : "false"}
                onclick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            )}
          </ura-loop>
        </div>
      </ura-if>

      <div className="lib-grid">
        <ura-loop on={items}>
          {(item) => (
            <div
              role="button"
              tabindex="0"
              className="pane lib-card"
              onclick={() => {
                setCopied(false);
                setOpenId(item.id);
              }}
              onkeydown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setCopied(false);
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

      <ura-if cond={!!open}>
        <div className="lib-drawer" role="dialog" aria-modal="true" aria-label={open ? open.name : gallery === "projects" ? "Project" : "Library"}>
          <button type="button" className="lib-scrim" aria-label="Close" onclick={close}></button>
          <aside className="lib-sheet">
            <header className="lib-sheet-head">
              <div>
                <h3>{open ? open.name : ""}</h3>
              </div>
              <button type="button" className="btn" onclick={close}>Close</button>
            </header>
            <p>{open ? open.blurb : ""}</p>
            <div className="lib-install">
              <code>{open ? open.install : ""}</code>
              <button type="button" className="btn copy-btn" onclick={copyInstall}>{copied() ? "Copied" : "Copy"}</button>
            </div>
            <p className="lib-use"><code>{open ? open.use : ""}</code></p>
            <pre className="lib-code" data-lib-code>{open ? open.code : ""}</pre>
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
              <a className="btn btn-primary" href={open ? open.repo : "https://github.com/uranest"} target="_blank" rel="noreferrer">
                Repo
              </a>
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
        }}
      />
    </div>
  );
}
