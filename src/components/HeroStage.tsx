import Ura, { State } from "ura";
import { highlightUra, tokensToHtml } from "@/services/highlight.js";

const TABS = [
  { id: "script", label: "Script", file: "script.ura" },
  { id: "branch", label: "If", file: "if.ura" },
  { id: "fallback", label: "?", file: "maybe.ura" },
  { id: "pack", label: "Pack", file: "pack.ura" },
  { id: "map", label: "Map", file: "map.ura" },
  { id: "call", label: "Call", file: "call.ura" },
  { id: "form", label: "Form", file: "form.ura" },
];

const SCRIPT = `use "@/core"

struct Book:
    title String
    year  i32

    fn line():
        io::out($"  {self.title}  {self.year}\\n")

operator =(dst &Book, src &Book):
    dst.title = src.title
    dst.year = src.year

fn main():
    shelf Array<Book> = [
        { title: "Dune", year: 1965 },
        { title: "Neuromancer", year: 1984 },
        { title: "Hyperion", year: 1989 }
    ]
    io::out($"shelf {shelf.size()}\\n")
    for book in shelf:
        book.line()
`;

const BRANCH = `use "@/core"

fn band(score i32) String:
    if score >= 90:
        return "high"
    elif score >= 70:
        return "mid"
    elif score >= 50:
        return "low"
    else:
        return "fail"

fn report(name String, score i32):
    mark String = band(score)
    io::out($"\${name}  {score}  {mark}\\n")

fn main():
    io::out("scores\\n")
    report("ada", 94)
    report("grace", 81)
    report("ken", 66)
    report("linus", 48)
    report("margaret", 73)
`;

const FALLBACK = `use "@/core"

fn show(found Maybe<i32>):
    port i32 = found ? 0
    io::out($"  {port}\\n")

fn main():
    ports Map<String, i32>
    ports.put("http", 80)
    ports.put("https", 443)
    ports.put("ssh", 22)
    io::out("https")
    show(ports.get("https"))
    io::out("ssh")
    show(ports.get("ssh"))
    io::out("ftp")
    show(ports.get("ftp"))

    given Maybe<String> = Maybe<String>::some("9090")
    missing Maybe<String> = Maybe<String>::none()
    io::out($"given  {given ? "8080"}\\n")
    io::out($"missing  {missing ? "8080"}\\n")
`;

const PACK = `use "@/core"

fn join(...args) String:
    text String
    gap bool = False
    for arg in args:
        if gap:
            text.push(' ')
        gap = True
        if arg.type == typeof(String):
            text = text + (arg as String)
        elif arg.type == typeof(i8[]):
            text = text + String::new(arg as i8[])
        elif arg.type == typeof(i32):
            n i32 = arg as i32
            text = text + String::new(n)
        else:
            text = text + $"\${arg.type}"
    return text

fn main():
    user String = "ada"
    io::out($"\${join("login", user, 200)}\\n")
    io::out($"\${join("cache", "miss")}\\n")
    io::out($"\${join("shelf", "Dune", 1965)}\\n")
`;

const MAP = `use "@/core"

fn show(ports &Map<String, i32>, name String):
    if ports.contains(name):
        io::out($"\${name}  {ports[name]}\\n")
    else:
        io::out($"\${name}  missing\\n")

fn main():
    ports Map<String, i32>
    ports["http"] = 80
    ports["https"] = 443
    ports["ssh"] = 22
    ports["ura"] = 4321
    ports["dns"] = 53
    io::out($"entries {ports.size()}\\n")
    names Array<String> = ports.order()
    for name in names:
        show(&ports, name)
    show(&ports, "ftp")
    ports["http"] = 8080
    io::out($"http now {ports["http"]}\\n")
`;

const CALL = `use "@/core"

fn greet(name String) String:
    return $"hello {name}"

fn tag(name String, score i32) String:
    return $"\${greet(name)}  {score}"

fn pass(score i32) bool:
    return score >= 70

fn line(name String, score i32):
    io::out($"\${tag(name, score)}\\n")
    if pass(score):
        io::out("  pass\\n")
    else:
        io::out("  retry\\n")

fn main():
    io::out("roll\\n")
    line("ada", 94)
    line("grace", 81)
    line("ken", 66)
    line("linus", 48)
`;

const FORM = `use "@/core"

template<T>:
    struct Hold:
        value T
        label String

        fn get() T:
            return self.value

        fn line():
            io::out($"\${self.label}  {self.value}\\n")

fn main():
    title Hold<String> = { value: "Dune", label: "book" }
    year Hold<i32> = { value: 1965, label: "year" }
    title.line()
    year.line()
    io::out($"held {title.get()}\\n")
`;

const SOURCES = {
  script: SCRIPT,
  branch: BRANCH,
  fallback: FALLBACK,
  pack: PACK,
  map: MAP,
  call: CALL,
  form: FORM,
};

const RESULTS = {
  script: "shelf 3\n  Dune  1965\n  Neuromancer  1984\n  Hyperion  1989",
  branch: "scores\nada  94  high\ngrace  81  mid\nken  66  low\nlinus  48  fail\nmargaret  73  mid",
  fallback: "https  443\nssh  22\nftp  0\ngiven  9090\nmissing  8080",
  pack: "login ada 200\ncache miss\nshelf Dune 1965",
  map: "entries 5\nhttp  80\nhttps  443\nssh  22\nura  4321\ndns  53\nftp  missing\nhttp now 8080",
  call: "roll\nhello ada  94\n  pass\nhello grace  81\n  pass\nhello ken  66\n  retry\nhello linus  48\n  retry",
  form: "book  Dune\nyear  1965\nheld Dune",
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
