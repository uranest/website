import Ura, { State } from "ura";
import { boardOf } from "@/services/fact-boards.js";

function bitsOf(value) {
  const n = value >>> 0;
  const out = [];
  for (let i = 7; i >= 0; i -= 1) out.push({ bit: (n >> i) & 1, i });
  return out;
}

const TYPES = [
  { id: "i32", decl: "n i32 = 3", out: "3" },
  { id: "bool", decl: "ok bool = True", out: "True" },
  { id: "f64", decl: "x f64 = 1.5", out: "1.500000" },
  { id: "unic", decl: "wave unic = '🌊'", out: "🌊" },
  { id: "String", decl: "line String = \"types \"", out: "types and values" },
];

function TypesBoard() {
  const [pick, setPick] = State("i32");
  const row = () => TYPES.find((item) => item.id === pick()) || TYPES[0];
  return (
    <div className="fact-stage">
      <header className="fact-stage-head">
        <span>types</span>
        <span>{row().decl}</span>
      </header>
      <div className="fact-ops" role="tablist" aria-label="Built-in types">
        <ura-loop on={TYPES}>
          {(item) => (
            <button
              type="button"
              role="tab"
              className={pick() === item.id ? "fact-op is-on" : "fact-op"}
              aria-selected={pick() === item.id ? "true" : "false"}
              onclick={() => setPick(item.id)}
            >
              {item.id}
            </button>
          )}
        </ura-loop>
      </div>
      <pre className="fact-live">{row().out}</pre>
    </div>
  );
}

function BitsBoard() {
  const [op, setOp] = State("&");
  const n = 12;
  const mask = 10;
  const pick = () => {
    const name = op();
    if (name === "&") return n & mask;
    if (name === "|") return n | mask;
    if (name === "^") return n ^ mask;
    if (name === "<<") return n << 1;
    if (name === ">>") return n >> 1;
    return ~n;
  };
  const label = () => {
    const name = op();
    if (name === "<<") return "n << 1";
    if (name === ">>") return "n >> 1";
    if (name === "~") return "~n";
    return `n ${name} 10`;
  };
  const ops = ["&", "|", "^", "<<", ">>", "~"];
  return (
    <div className="fact-stage">
      <header className="fact-stage-head">
        <span>bit board</span>
        <span>{label()} = {pick()}</span>
      </header>
      <div className="bit-rows">
        <div className="bit-row">
          <span>n 12</span>
          <div className="bit-cells">
            <ura-loop on={bitsOf(n)}>
              {(cell) => <i className={cell.bit ? "is-on" : ""} style={{ animationDelay: cell.i * 28 + "ms" }}>{cell.bit}</i>}
            </ura-loop>
          </div>
        </div>
        <div className="bit-row">
          <span>10</span>
          <div className="bit-cells">
            <ura-loop on={bitsOf(mask)}>
              {(cell) => <i className={cell.bit ? "is-on" : ""} style={{ animationDelay: cell.i * 28 + "ms" }}>{cell.bit}</i>}
            </ura-loop>
          </div>
        </div>
        <div className="bit-row">
          <span>out</span>
          <div className="bit-cells">
            <ura-loop on={bitsOf(pick())}>
              {(cell) => <i className={cell.bit ? "is-on is-out" : "is-out"} style={{ animationDelay: cell.i * 28 + "ms" }}>{cell.bit}</i>}
            </ura-loop>
          </div>
        </div>
      </div>
      <div className="fact-ops" role="tablist" aria-label="Bitwise operators">
        <ura-loop on={ops}>
          {(name) => (
            <button
              type="button"
              role="tab"
              className={op() === name ? "fact-op is-on" : "fact-op"}
              aria-selected={op() === name ? "true" : "false"}
              onclick={() => setOp(name)}
            >
              {name}
            </button>
          )}
        </ura-loop>
      </div>
    </div>
  );
}

function FormatBoard() {
  const [user, setUser] = State("ada");
  const [code, setCode] = State("200");
  const [ms, setMs] = State("12");
  const line = () => `${user()} ${code()} ${ms()}ms`;
  return (
    <div className="fact-stage">
      <header className="fact-stage-head">
        <span>format</span>
        <span>$"user code ms"</span>
      </header>
      <div className="fmt-fields">
        <label>
          user
          <input value={user()} oninput={(event) => setUser(event.target.value)} />
        </label>
        <label>
          code
          <input value={code()} oninput={(event) => setCode(event.target.value)} />
        </label>
        <label>
          ms
          <input value={ms()} oninput={(event) => setMs(event.target.value)} />
        </label>
      </div>
      <pre className="fact-live">{line()}</pre>
    </div>
  );
}

function IndentBoard() {
  const [ready, setReady] = State(true);
  return (
    <div className="fact-stage">
      <header className="fact-stage-head">
        <span>indent</span>
        <span>{ready() ? "open" : "closed"}</span>
      </header>
      <div className="fact-ops">
        <button type="button" className={ready() ? "fact-op is-on" : "fact-op"} onclick={() => setReady(true)}>True</button>
        <button type="button" className={!ready() ? "fact-op is-on" : "fact-op"} onclick={() => setReady(false)}>False</button>
      </div>
      <pre className="indent-board">{ready()
        ? "if ready:\n    io::out(\"open\\n\")"
        : "else:\n    io::out(\"closed\\n\")"}</pre>
    </div>
  );
}

function IfBoard() {
  const [port, setPort] = State(0);
  const path = () => {
    if (port() === 0) return "default port";
    if (port() === 8080) return "already set";
    return "custom port";
  };
  const listen = () => (port() === 0 ? 8080 : port());
  const ports = [0, 8080, 9];
  return (
    <div className="fact-stage">
      <header className="fact-stage-head">
        <span>if</span>
        <span>{path()} · listen {listen()}</span>
      </header>
      <div className="fact-ops">
        <ura-loop on={ports}>
          {(value) => (
            <button
              type="button"
              className={port() === value ? "fact-op is-on" : "fact-op"}
              onclick={() => setPort(value)}
            >
              port {value}
            </button>
          )}
        </ura-loop>
      </div>
      <ol className="path-list">
        <li className={port() === 0 ? "is-on" : ""}>if port == 0</li>
        <li className={port() === 8080 ? "is-on" : ""}>elif port == 8080</li>
        <li className={port() !== 0 && port() !== 8080 ? "is-on" : ""}>else</li>
      </ol>
    </div>
  );
}

function MatchBoard() {
  const [n, setN] = State(2);
  const word = () => {
    if (n() === 1) return "one";
    if (n() === 2) return "two";
    return "other";
  };
  const cases = [1, 2, 9];
  return (
    <div className="fact-stage">
      <header className="fact-stage-head">
        <span>match</span>
        <span>{word()}</span>
      </header>
      <div className="fact-ops">
        <ura-loop on={cases}>
          {(value) => (
            <button
              type="button"
              className={n() === value ? "fact-op is-on" : "fact-op"}
              onclick={() => setN(value)}
            >
              case {value}
            </button>
          )}
        </ura-loop>
      </div>
      <ol className="path-list">
        <li className={n() === 1 ? "is-on" : ""}>case 1</li>
        <li className={n() === 2 ? "is-on" : ""}>case 2</li>
        <li className={n() !== 1 && n() !== 2 ? "is-on" : ""}>default</li>
      </ol>
    </div>
  );
}

function HeapBoard() {
  const [used, setUsed] = State(3);
  const cells = [];
  for (let i = 0; i < 16; i += 1) cells.push(i);
  const mark = (i) => {
    if (i >= used()) return "";
    if (i === 0) return "A";
    if (i === 1) return "B";
    if (i === 2) return "0";
    return "·";
  };
  return (
    <div className="fact-stage">
      <header className="fact-stage-head">
        <span>heap</span>
        <span>alloc {used()} · bump {used()}</span>
      </header>
      <div className="fact-ops">
        <button type="button" className={used() === 0 ? "fact-op is-on" : "fact-op"} onclick={() => setUsed(0)}>empty</button>
        <button type="button" className={used() === 3 ? "fact-op is-on" : "fact-op"} onclick={() => setUsed(3)}>alloc 3</button>
        <button type="button" className={used() === 8 ? "fact-op is-on" : "fact-op"} onclick={() => setUsed(8)}>alloc 8</button>
      </div>
      <div className="heap-cells">
        <ura-loop on={cells}>
          {(i) => <i className={i < used() ? "is-on" : ""}>{mark(i)}</i>}
        </ura-loop>
      </div>
    </div>
  );
}

function GenericBoard(props) {
  const spec = props.spec;
  const first = spec.ops[0] ? spec.ops[0].id : "";
  const [pick, setPick] = State(first);
  const frame = () => spec.ops.find((item) => item.id === pick()) || spec.ops[0];
  const now = frame();
  const cells = now.cells || [];
  const flow = now.flow || [];
  const walk = now.walk || [];
  return (
    <div className="fact-stage">
      <header className="fact-stage-head">
        <span>{spec.title}</span>
        <span>{now.out || now.label}</span>
      </header>
      <ura-if cond={spec.ops.length > 1}>
        <div className="fact-ops" role="tablist" aria-label={spec.title}>
          <ura-loop on={spec.ops}>
            {(item) => (
              <button
                type="button"
                role="tab"
                className={pick() === item.id ? "fact-op is-on" : "fact-op"}
                aria-selected={pick() === item.id ? "true" : "false"}
                onclick={() => setPick(item.id)}
              >
                {item.label}
              </button>
            )}
          </ura-loop>
        </div>
      </ura-if>
      <ura-if cond={walk.length > 0}>
        <div className="walk-rail">
          <ura-loop on={walk}>
            {(item, i) => <i className={i === now.at ? "is-on" : ""}>{item}</i>}
          </ura-loop>
        </div>
      </ura-if>
      <ura-if cond={flow.length > 0}>
        <div className="flow-row">
          <ura-loop on={flow}>
            {(step, i) => (
              <span className="flow-bit">
                <ura-if cond={i > 0}>
                  <span className="flow-arrow" aria-hidden="true">→</span>
                </ura-if>
                <b>{step}</b>
              </span>
            )}
          </ura-loop>
        </div>
      </ura-if>
      <ura-if cond={cells.length > 0}>
        <div className="slot-grid">
          <ura-loop on={cells}>
            {(cell) => (
              <div className={cell.on ? "slot is-on" : "slot"}>
                <span>{cell.k}</span>
                <strong>{cell.v}</strong>
              </div>
            )}
          </ura-loop>
        </div>
      </ura-if>
    </div>
  );
}

export default function FactStage(props) {
  const slug = props.slug;
  if (slug === "language/types") return <TypesBoard />;
  if (slug === "language/bits") return <BitsBoard />;
  if (slug === "language/format") return <FormatBoard />;
  if (slug === "language/indent") return <IndentBoard />;
  if (slug === "language/if") return <IfBoard />;
  if (slug === "language/match") return <MatchBoard />;
  if (slug === "language/heap") return <HeapBoard />;
  const spec = boardOf(slug);
  if (spec) return <GenericBoard spec={spec} key={slug} />;
  return null;
}
