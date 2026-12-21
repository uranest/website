import Ura, { State, navigate } from "ura";
import { highlightUra } from "../services/highlight.js";
import { FEATURES, featById, type Feat } from "../services/features.js";

function placeRail() {
  const list = document.querySelector(".feat-list");
  const rail = document.querySelector(".feat-rail") as HTMLElement | null;
  const on = list && (list.querySelector(".feat-item.is-on") as HTMLElement | null);
  if (!list || !rail || !on) return;
  const row = window.matchMedia("(max-width: 860px)").matches;
  if (row) {
    rail.style.height = "2px";
    rail.style.width = on.offsetWidth + "px";
    rail.style.transform = "translateX(" + on.offsetLeft + "px)";
    return;
  }
  rail.style.width = "2px";
  rail.style.height = on.offsetHeight + "px";
  rail.style.transform = "translateY(" + on.offsetTop + "px)";
}

function markRow() {
  placeRail();
}

function bindKeys(pick: (id: string) => void, current: () => string) {
  if (typeof window === "undefined" || globalThis.__URA_SSR__) return;
  window.__uraFeatPick = pick;
  window.__uraFeatNow = current;
  if (window.__uraFeatKeys) return;
  window.__uraFeatKeys = true;
  window.addEventListener("keydown", (event) => {
    const host = document.getElementById("language");
    if (!host || !window.__uraFeatPick || !window.__uraFeatNow) return;
    const focus = document.activeElement;
    if (!focus || !host.contains(focus)) return;
    const ids = FEATURES.map((item) => item.id);
    const at = ids.indexOf(window.__uraFeatNow());
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      window.__uraFeatPick(ids[(at + 1) % ids.length]);
    }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      window.__uraFeatPick(ids[(at - 1 + ids.length) % ids.length]);
    }
  });
  window.addEventListener("resize", markRow);
}

function CodeView(props: { code: string }) {
  const tokens = highlightUra(props.code);
  return (
    <pre className="feat-code">
      <ura-loop on={tokens}>
        {(tok, i) => (
          <span className={tok.cls} key={String(i)}>
            {tok.text}
          </span>
        )}
      </ura-loop>
    </pre>
  );
}

function Visual(props: { item: Feat }) {
  const kind = props.item.visual;
  if (kind === "types") {
    return (
      <div className="feat-visual feat-visual-types" aria-hidden="true">
        <span>i1</span>
        <span>i8</span>
        <span>i16</span>
        <span>i32</span>
        <span>i64</span>
        <span>i128</span>
        <span>i256</span>
        <span>u8</span>
        <span>u16</span>
        <span>u32</span>
        <span>u64</span>
        <span>u128</span>
        <span>u256</span>
        <span>f16</span>
        <span>f32</span>
        <span>f64</span>
        <span>f80</span>
        <span>f128</span>
        <span>bool</span>
        <span>char</span>
        <span>unic</span>
        <span>void</span>
        <span>String</span>
        <span>Array</span>
        <span>Map</span>
        <span>Set</span>
        <span>Maybe</span>
        <span>Range</span>
      </div>
    );
  }
  if (kind === "control") {
    return (
      <div className="feat-visual feat-visual-ctrl" aria-hidden="true">
        <span>if</span>
        <span>while</span>
        <span>for</span>
      </div>
    );
  }
  if (kind === "fn") {
    return (
      <div className="feat-visual feat-visual-fn" aria-hidden="true">
        <span>fn</span>
        <span>...args</span>
        <span>typeof</span>
      </div>
    );
  }
  if (kind === "structs") {
    return (
      <div className="feat-visual feat-visual-st" aria-hidden="true">
        <span>Point</span>
        <span>x i32</span>
        <span>y i32</span>
      </div>
    );
  }
  if (kind === "mod") {
    return (
      <div className="feat-visual feat-visual-mod" aria-hidden="true">
        <span>ui::WIDTH</span>
        <span>ui::Point</span>
        <span>ui::Color</span>
      </div>
    );
  }
  if (kind === "templates") {
    return (
      <div className="feat-visual feat-visual-tpl" aria-hidden="true">
        <span>template&lt;T&gt;</span>
        <span>Box&lt;i32&gt;</span>
      </div>
    );
  }
  if (kind === "memory") {
    return (
      <div className="feat-visual feat-visual-life" aria-hidden="true">
        <span>arena</span>
        <span>alloc</span>
        <span>use</span>
        <span>clean</span>
      </div>
    );
  }
  if (kind === "match") {
    return (
      <div className="feat-visual feat-visual-match" aria-hidden="true">
        <span className="is-on">ok(years)</span>
        <span>too_old()</span>
        <span>none()</span>
      </div>
    );
  }
  if (kind === "errors") {
    return (
      <div className="feat-visual feat-visual-err" aria-hidden="true">
        <span>some → 9090</span>
        <span>none → 8080</span>
        <span>fail → closed</span>
      </div>
    );
  }
  if (kind === "net") {
    return (
      <div className="feat-visual feat-visual-net" aria-hidden="true">
        <code>GET /notes HTTP/1.1</code>
        <span>parse</span>
        <code>GET /notes</code>
      </div>
    );
  }
  return (
    <div className="feat-visual feat-visual-ffi" aria-hidden="true">
      <span>File::open</span>
      <span>fs::exists</span>
      <span>fs::mkdir</span>
      <span>env::get</span>
    </div>
  );
}

export default function FeatStage() {
  const [feat, setFeat] = State("types");
  const [copied, setCopied] = State(false);
  const current = feat();
  const item = featById(current);

  const pick = (id: string) => {
    if (id === feat()) return;
    setCopied(false);
    setFeat(id);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="feat-stage pane">
      <div className="feat-split">
        <div className="feat-list" role="tablist" aria-label="Language features">
          <span className="feat-rail" aria-hidden="true"></span>
          <ura-loop on={FEATURES}>
            {(entry) => (
              <button
                type="button"
                role="tab"
                className={current === entry.id ? "feat-item is-on" : "feat-item"}
                aria-selected={current === entry.id ? "true" : "false"}
                onclick={() => pick(entry.id)}
              >
                {entry.label}
              </button>
            )}
          </ura-loop>
        </div>

        <div className="feat-pane" key={current}>
          <div className="feat-code-wrap">
            <header className="feat-head">
              <p className="feat-file">{item.file}</p>
              <div className="feat-actions">
                <button type="button" className="btn copy-btn" onclick={copy}>
                  {copied() ? "Copied" : "Copy"}
                </button>
                <a
                  className="btn copy-btn"
                  href={item.docs}
                  onclick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    navigate(item.docs);
                  }}
                >
                  Docs
                </a>
              </div>
            </header>
            <CodeView code={item.code} />
          </div>
          <div className="feat-side">
            <p className="feat-file">result</p>
            <pre className="feat-out">{item.output}</pre>
            <p className="feat-why-kicker">Why it matters</p>
            <p className="feat-why">{item.why}</p>
            <Visual item={item} />
          </div>
        </div>
      </div>
      <exec
        call={() => {
          markRow();
          bindKeys(pick, () => feat());
          placeRail();
        }}
      />
    </div>
  );
}
