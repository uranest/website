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
    fn join(a String, b String) String:
        if a.size == 0:
            return b
        if b.size == 0:
            return a
        return a + b
    quote String = "Will you"
    rest String = " be there?"
    line String = join(quote, rest)
    return line

fn main():
    line String = greet()
    live String = "Life is a miracle we too often forget to live."
    time String = "Time is a precious thing."
    wave unic = '🌊'
    n i32 = 1
    ok bool = True
    if wave == '🌊':
        n += 1
    else:
        n = 0
    if ok:
        n += 1
    if n < 1:
        line = live
    elif line.size == 0:
        line = time
    if line.size == 0:
        line = live
    io::out($"\{line}\\n")
`;

const BRANCH = `use "@/core"

enum Role: writer, editor, reader

struct Person:
    name String
    role Role

fn pick(role Role, lines Array<String>) String:
    line String
    if role == Role::writer:
        line = lines[0]
    elif role == Role::editor:
        line = lines[1]
    else:
        line = lines[2]
    return line

lines Array<String> = [
    "Life is a miracle we too often forget to live.",
    "Will you be there?",
    "Time is a precious thing. Do not waste it living someone else's life."
]
who Person = {
    name: "ada",
    role: Role::writer
}
line String = pick(who.role, lines)
ready bool = who.name.size > 0
if ready == False:
    line = lines[2]
if line.size == 0:
    line = lines[1]
io::out($"\{line}\\n")
`;

const MATCH = `use "@/core"

spec Line:
    ask()
    live()
    time()

fn text(line Line) String:
    spoken String
    match line:
        case ask():
            spoken = "Will you be there?"
        case live():
            spoken = "Life is a miracle we too often forget to live."
        case time():
            spoken = "Time is a precious thing. Do not waste it living someone else's life."
    return spoken

who Line = Line::time()

line String = text(who)

match who:
    case ask():
        io::out($"\{line}\\n")
    case live():
        io::out($"\{line}\\n")
    case time():
        io::out($"\{line}\\n")

ready bool = line.size > 0

if ready == False:
    io::out("lost\\n")
`;

const PACK = `use "@/core"

fn greet() String:
    fn join(...args) String:
        fn add(text String, piece String) String:
            if text.size == 0:
                return piece
            return text + " " + piece
        out String
        for arg in args:
            if arg.type == typeof(String):
                out = add(out, arg as String)
            elif arg.type == typeof(i8[]):
                out = add(out, String::new(arg as i8[]))
        return out
    return join("It's", "the", "possibility", "of", "having", "a", "dream", "come", "true", "that", "makes", "life", "interesting.")

fn main():
    line String = greet()
    asked String = line
    ready bool = asked.size > 0
    live String = "Life is a miracle we too often forget to live."
    time String = "Time is a precious thing."
    wave unic = '🌊'
    n i32 = line.size
    if wave == '🌊':
        n += 1
    if n == 0:
        line = live
    elif n < 4:
        line = time
    if line.size == 0:
        line = live
    io::out($"\{line}\\n")
`;

const MAP = `use "@/core"

quotes Map<String, String>

quotes.put("ask", "Will you be there?")
quotes.put("live", "Life is a miracle we too often forget to live.")
quotes.put("love", "When we love, we always strive to become better than we are.")
quotes.put("time", "Time is a precious thing. Do not waste it living someone else's life.")

got Maybe<String> = quotes.get("love")

lost String = "lost"

line String = match got:
              case some(text): text
              case none(): lost

io::out($"\{line}\\n")

miss Maybe<String> = quotes.get("none")

gone String = match miss:
              case some(text): text
              case none(): lost

if quotes.contains("love"):
    n i32 = quotes.size()
    if n == 0:
        io::out("lost\\n")

keys Array<String> = quotes.keys()

if keys.size == 0:
    io::out("lost\\n")
`;

const CALL = `use "@/core"

struct Line:
    text String

    pub fn of(text String) Line:
        return {text: text}

struct Stage:
    fn say(who String, h fn(&String) Line):
        said Line = h(&who)
        io::out($"\{said.text}\\n")

fn main():
    fn pick() String:
        fn keep(text String) String:
            if text.size == 0:
                return "The secret of life is to fall seven times and to get up eight times."
            return text
        fn trim(text String) String:
            if text.size == 0:
                return keep(text)
            return text
        return trim("The secret of life is to fall seven times and to get up eight times.")
    stage Stage
    who String = "ada"
    line String = pick()
    ready bool = line.size > 0
    n i32 = who.size
    stage.say(who, said &String) Line:
        spoken Line = Line::of("The secret of life is to fall seven times and to get up eight times.")
        return {text: spoken.text}
    if ready == False:
        io::out("lost\\n")
`;

const FORM = `use "@/core"

template<T>:
    struct Hold:
        value T

        fn get() T:
            return self.value

struct Quote:
    text String

    fn show():
        io::out($"\{self.text}\\n")

struct Writer from Quote:
    name String

fn apply(f fn(&Quote), q &Quote):
    f(q)

fn show(q &Quote):
    q.show()

box Hold<String>
box.value = "There is only one thing that makes a dream impossible to achieve: the fear of failure."
who Writer
who.name = "ada"
who.text = box.get()
apply(show, &who)
ready bool = who.text.size > 0
if ready == False:
    io::out("lost\\n")
n i32 = who.name.size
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
