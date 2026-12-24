import Ura, { State } from "ura";
import { highlightUra, tokensToHtml } from "@/services/highlight.js";

const TABS = [
  { id: "script", label: "Script", file: "script.ura" },
  { id: "branch", label: "If", file: "if.ura" },
  { id: "match", label: "Match", file: "match.ura" },
  { id: "pack", label: "Pack", file: "pack.ura" },
  { id: "map", label: "Map", file: "map.ura" },
  { id: "call", label: "Call", file: "call.ura" },
  { id: "form", label: "Form", file: "form.ura" },
];

const SCRIPT = `use "@/core"

fn main():
    io::out("hello, ura\\n")
`;

const BRANCH = `use "@/core"

fn gate(open bool) String:
    if open:
        return "open"
    return "shut"

fn main():
    io::out($"\{gate(True)}\\n")
`;

const MATCH = `use "@/core"

spec Count:
    one()
    two()

fn text(count Count) String:
    match count:
        case one():
            return "one"
        case two():
            return "two"

fn main():
    io::out($"\{text(Count::two())}\\n")
`;

const PACK = `use "@/core"

fn join(...args) String:
    out String
    for arg in args:
        if out.size > 0:
            out = out + " "
        out = out + (arg as String)
    return out

fn main():
    io::out($"\{join("fn", "main", "prints")}\\n")
`;

const MAP = `use "@/core"

fn main():
    ages Map<String, i32>
    ages["ada"] = 36
    io::out($"\{ages["ada"]}\\n")
`;

const CALL = `use "@/core"

fn greet(name String) String:
    return $"hello \{name}"

fn main():
    io::out($"\{greet("ada")}\\n")
`;

const FORM = `use "@/core"

template<T>:
    struct Hold:
        value T

        fn get() T:
            return self.value

fn main():
    box Hold<String>
    box.value = "Dune"
    io::out($"\{box.get()}\\n")
`;

const SOURCES = {
  script: SCRIPT,
  branch: BRANCH,
  match: MATCH,
  pack: PACK,
  map: MAP,
  call: CALL,
  form: FORM,
};

const RESULTS = {
  script: "hello, ura",
  branch: "open",
  match: "two",
  pack: "fn main prints",
  map: "36",
  call: "hello ada",
  form: "Dune",
};

function tabInfo(tab) {
  return TABS.find((item) => item.id === tab) || TABS[0];
}

function sourceFor(tab) {
  return SOURCES[tab] || SCRIPT;
}

function resultFor(tab) {
  return RESULTS[tab] || RESULTS.script;
}

function paintCode(tab) {
  const host = document.querySelector("[data-hero-code]");
  if (!host) return;
  host.innerHTML = tokensToHtml(highlightUra(sourceFor(tab)));
}

function placePill() {
  const row = document.querySelector(".hero-tabs");
  const pill = document.querySelector(".hero-pill") as HTMLElement | null;
  const on = row && (row.querySelector(".hero-tab.is-on") as HTMLElement | null);
  if (!row || !pill || !on) return;
  pill.style.width = on.offsetWidth + "px";
  pill.style.height = on.offsetHeight + "px";
  pill.style.transform = "translate(" + on.offsetLeft + "px, " + on.offsetTop + "px)";
}

export default function HeroStage() {
  const [tab, setTab] = State("script");
  const [copied, setCopied] = State("");
  const [shown, setShown] = State(RESULTS.script);
  const [busy, setBusy] = State(false);
  const current = tab();
  const info = tabInfo(current);
  const host = typeof location !== "undefined" ? location.hostname : "";
  const canRun = !host.endsWith("github.io");

  const copy = async (which, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied(""), 1200);
    } catch {
      /* ignore */
    }
  };

  const run = async () => {
    if (busy()) return;
    setBusy(true);
    setShown("Running…");
    try {
      const res = await fetch("/api/run", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          files: { [info.file]: sourceFor(current) },
          entry: info.file,
        }),
      });
      const type = res.headers.get("content-type") || "";
      if (type.includes("application/json")) {
        const data = await res.json();
        const raw = data.output || [data.stdout, data.stderr].filter(Boolean).join("");
        setShown(String(raw || resultFor(current)).replace(/\n$/, ""));
      } else {
        const text = await res.text();
        setShown(String(text || resultFor(current)).replace(/\n$/, ""));
      }
    } catch {
      setShown(resultFor(current));
    }
    setBusy(false);
  };

  return (
    <div className="hero-stage pane overflow-hidden bg-code">
      <div className="hero-tabs" role="tablist">
        <span className="hero-pill" aria-hidden="true"></span>
        <ura-loop on={TABS}>
          {(item) => (
            <button
              type="button"
              role="tab"
              className={current === item.id ? "hero-tab is-on" : "hero-tab"}
              aria-selected={current === item.id ? "true" : "false"}
              onclick={() => {
                setCopied("");
                setTab(item.id);
                setShown(resultFor(item.id));
              }}
            >
              {item.label}
            </button>
          )}
        </ura-loop>
      </div>

      <div className="hero-split" key={current}>
        <div className="hero-code-wrap">
          <div className="hero-file-row">
            <p className="hero-file">{info.file}</p>
            <div className="hero-file-actions">
              <button type="button" className="btn copy-btn" onclick={() => copy("code", sourceFor(current))}>{copied() === "code" ? "Copied" : "Copy"}</button>
              <ura-if cond={canRun}>
                <button type="button" className="btn btn-primary copy-btn" disabled={busy()} onclick={run}>Run</button>
              </ura-if>
            </div>
          </div>
          <pre className="hero-code" data-hero-code>{sourceFor(current)}</pre>
        </div>
        <div className="hero-result">
          <div className="hero-file-row">
            <p className="hero-file">stdout</p>
            <button type="button" className="btn copy-btn" onclick={() => copy("result", shown())}>{copied() === "result" ? "Copied" : "Copy"}</button>
          </div>
          <pre className="hero-result-line">{shown()}</pre>
        </div>
      </div>

      <exec
        call={() => {
          paintCode(current);
          placePill();
        }}
      />
    </div>
  );
}

export function HeroCta(props) {
  return (
    <a
      className={props.primary ? "btn btn-primary hero-cta" : "btn hero-cta"}
      href={props.href}
      onclick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        props.go(props.href);
      }}
    >
      {props.label}
    </a>
  );
}
