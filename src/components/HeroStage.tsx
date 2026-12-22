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

fn greet() String:
    quote String = "Will you"
    rest String = " be there?"
    return quote + rest

fn main():
    line String = greet()
    io::out($"\{line}\\n")
`;

const BRANCH = `use "@/core"

enum Role: writer, editor, reader

fn pick(role Role) String:
    if role == Role::writer:
        return "Life is a miracle we too often forget to live."
    elif role == Role::editor:
        return "Will you be there?"
    return "Time is a precious thing."

io::out($"\{pick(Role::writer)}\\n")
`;

const MATCH = `use "@/core"

spec Line:
    ask()
    live()
    time()

fn text(line Line) String:
    match line:
        case ask():
            return "Will you be there?"
        case live():
            return "Life is a miracle we too often forget to live."
        case time():
            return "Time is a precious thing. Do not waste it living someone else's life."

io::out($"\{text(Line::time())}\\n")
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
    line String = join(
        "It's", "the", "possibility",
        "of", "having", "a", "dream",
        "come", "true", "that",
        "makes", "life", "interesting."
    )
    io::out($"\{line}\\n")
`;

const MAP = `use "@/core"

quotes Map<String, String>
quotes.put("love", "When we love, we always strive to become better than we are.")

got Maybe<String> = quotes.get("love")
line String = match got:
              case some(text): text
              case none(): "lost"

io::out($"\{line}\\n")
`;

const CALL = `use "@/core"

struct Stage:
    fn say(who String, h fn(&String) String):
        io::out($"\{h(&who)}\\n")

fn main():
    stage Stage
    who String = "ada"
    stage.say(who, said &String) String:
        return "The secret of life is to fall seven times and to get up eight times."
`;

const FORM = `use "@/core"

template<T>:
    struct Hold:
        value T

        fn get() T:
            return self.value

box Hold<String>
box.value = "There is only one thing that makes a dream impossible to achieve: the fear of failure."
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
  script: "Will you be there?",
  branch: "Life is a miracle we too often forget to live.",
  match: "Time is a precious thing. Do not waste it living someone else's life.",
  pack: "It's the possibility of having a dream come true that makes life interesting.",
  map: "When we love, we always strive to become better than we are.",
  call: "The secret of life is to fall seven times and to get up eight times.",
  form: "There is only one thing that makes a dream impossible to achieve: the fear of failure.",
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
  const current = tab();
  const info = tabInfo(current);

  const copy = async (which, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied(""), 1200);
    } catch {
      /* ignore */
    }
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
            <button type="button" className="btn copy-btn" onclick={() => copy("code", sourceFor(current))}>{copied() === "code" ? "Copied" : "Copy"}</button>
          </div>
          <pre className="hero-code" data-hero-code>{sourceFor(current)}</pre>
        </div>
        <div className="hero-result">
          <div className="hero-file-row">
            <p className="hero-file">result</p>
            <button type="button" className="btn copy-btn" onclick={() => copy("result", resultFor(current))}>{copied() === "result" ? "Copied" : "Copy"}</button>
          </div>
          <pre className="hero-result-line">{resultFor(current)}</pre>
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
