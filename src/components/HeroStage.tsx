import Ura, { State } from "ura";
import { highlightUra, tokensToHtml } from "../services/highlight.js";

const TABS = [
  { id: "if", label: "If", file: "if.ura" },
  { id: "match", label: "Match", file: "match.ura" },
  { id: "maybe", label: "Maybe", file: "maybe.ura" },
  { id: "pack", label: "Pack", file: "pack.ura" },
];

const IF = `use "@/core"

enum Role: luffy, zoro, nami

struct Pirate:
    name String
    role Role

fn main():
    lines Array<String> = [
        "A man's dream will never die",
        "Nothing happened",
        "I want to draw a map of the world"
    ]
    who Pirate = {
        name: "Luffy",
        role: Role::luffy
    }
    line String
    if who.role == Role::luffy:
        line = lines[0]
    elif who.role == Role::zoro:
        line = lines[1]
    else:
        line = lines[2]
    io::out($"\{line}\\n")
`;

const MATCH = `use "@/core"

mod crew:
    enum Role: luffy, zoro, nami

    struct Pirate:
        name String
        role Role

fn main():
    who crew::Pirate = {
        name: "Luffy",
        role: crew::Role::luffy
    }
    match who.role:
        case crew::Role::luffy:
            io::out("A man's dream will never die\\n")
        case crew::Role::zoro:
            io::out($"\{who.name}: Nothing happened\\n")
        case crew::Role::nami:
            io::out($"\{who.name}: I want to draw a map of the world\\n")
`;

const MAYBE = `use "@/core"

fn main():
    crew Array<String> = ["Blackbeard", "Kaido", "Doflamingo", "Akainu"]
    crew[0] = "Luffy"
    crew[1] = "Zoro"
    crew[2] = "Nami"
    crew[3] = "Sanji"
    picked String = crew[0]
    given Maybe<String> = Maybe<String>::some(picked)
    fallback String = "Kaido"
    name String = match given:
                  case some(v): v
                  case none(): fallback
    line String = "A man's dream will never die"
    if name == "Luffy":
        io::out($"\{line}\\n")
    else:
        io::out($"\{name}\\n")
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
        elif arg.type == typeof(i32):
            n i32 = arg as i32
            text = text + String::new(n)
        else:
            text = text + $"\{arg.type}"
    return text

fn main():
    a String = "A"
    mans String = "man's"
    dream String = "dream"
    will String = "will"
    never String = "never"
    die String = "die"
    io::out($"\{join(a, mans, dream, will, never, die)}\\n")
`;

const SOURCES = { if: IF, match: MATCH, maybe: MAYBE, pack: PACK };
const RESULT = "A man's dream will never die";

function reduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function tabInfo(tab) {
  return TABS.find((item) => item.id === tab) || TABS[0];
}

function sourceFor(tab) {
  return SOURCES[tab] || IF;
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
  pill.style.transform = "translateX(" + on.offsetLeft + "px)";
}

function magnet(event) {
  if (reduced()) return;
  const btn = event.currentTarget;
  const box = btn.getBoundingClientRect();
  const x = (event.clientX - box.left - box.width / 2) * 0.18;
  const y = (event.clientY - box.top - box.height / 2) * 0.18;
  btn.style.transform = "translate(" + x + "px, " + y + "px)";
}

function unmagnet(event) {
  event.currentTarget.style.transform = "";
}

export default function HeroStage() {
  const [tab, setTab] = State("if");
  const current = tab();
  const info = tabInfo(current);

  return (
    <div className="hero-stage pane">
      <div className="hero-tabs" role="tablist">
        <span className="hero-pill" aria-hidden="true"></span>
        <ura-loop on={TABS}>
          {(item) => (
            <button
              type="button"
              role="tab"
              className={current === item.id ? "hero-tab is-on" : "hero-tab"}
              aria-selected={current === item.id ? "true" : "false"}
              onclick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          )}
        </ura-loop>
      </div>

      <div className="hero-split" key={current}>
        <div className="hero-code-wrap">
          <p className="hero-file">{info.file}</p>
          <pre className="hero-code" data-hero-code>{sourceFor(current)}</pre>
        </div>
        <div className="hero-result">
          <p className="hero-file">result</p>
          <pre>{RESULT}</pre>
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
      onpointermove={magnet}
      onpointerleave={unmagnet}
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
