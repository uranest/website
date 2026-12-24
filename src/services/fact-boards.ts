export type Cell = { k: string; v: string; on?: boolean };
export type Op = {
  id: string;
  label: string;
  cells?: Cell[];
  flow?: string[];
  walk?: string[];
  at?: number;
  out?: string;
};
export type Board = { title: string; ops: Op[] };

function one(title: string, out: string, cells?: Cell[], flow?: string[]): Board {
  return { title, ops: [{ id: "now", label: title, cells, flow, out }] };
}

export const BOARDS: Record<string, Board> = {
  "start/intro": one("hello", "hello, ura", [
    { k: "use", v: `"@/core"` },
    { k: "fn", v: "main" },
    { k: "io::out", v: `"hello, ura"` },
  ], [`use "@/core"`, "fn main:", "io::out"]),

  "start/install": {
    title: "install",
    ops: [
      { id: "bin", label: "binary", flow: ["curl", "~/.local/bin", "ura"], out: "ura" },
      { id: "ver", label: "-version", cells: [{ k: "ura", v: "version" }, { k: "LLVM", v: "12" }], out: "LLVM 12" },
      { id: "ext", label: "vsix", flow: ["download VSIX", "code --install-extension", "cursor --install-extension"], out: "ura-lang" },
    ],
  },

  "start/projects": {
    title: "project",
    ops: [
      { id: "init", label: "init", flow: ["ura init hello", "cd hello"], out: "hello/" },
      { id: "get", label: "install", flow: ["ura.lock", "~/.ura/deps", "@/"], out: "deps" },
      { id: "run", label: "run", flow: ["ura run", "build", "./hello"], out: "run" },
      { id: "backend", label: "--backend", flow: ["ura init --backend hello", "app.ura", "ura app.ura -o app"], out: "hello/" },
      { id: "agent", label: "--agent", flow: ["ura init --agent", "uranest/agent", "AGENTS.md"], out: "LANGUAGE.md" },
      { id: "live", label: "--live", flow: ["watch .ura", "rebuild", "start ./app"], out: "--live" },
    ],
  },

  "language/script": one("script", "script: Osaka", [
    { k: "fn main", v: "none" },
    { k: "city", v: `"Osaka"` },
    { k: "io::out", v: "script: Osaka" },
  ], ["top level", "city = Osaka", "io::out"]),

  "language/meta": {
    title: "ura::",
    ops: [
      { id: "file", label: "filename", cells: [{ k: "ura::filename", v: "meta.ura", on: true }], out: "meta.ura" },
      { id: "fn", label: "function", cells: [{ k: "ura::function", v: "main", on: true }], out: "main" },
      { id: "line", label: "line", cells: [{ k: "ura::line", v: "4", on: true }], out: "4" },
      { id: "argc", label: "argc", cells: [{ k: "ura::argc", v: "1", on: true }, { k: "ura::argv", v: "meta" }], out: "argc 1" },
    ],
  },

  "language/variables": {
    title: "names",
    ops: [
      {
        id: "set",
        label: "declare",
        cells: [
          { k: "workers i32", v: "10" },
          { k: "wage i32", v: "100" },
          { k: "total i32", v: "1000" },
        ],
        out: "1000",
      },
      {
        id: "add",
        label: "+= 50",
        cells: [
          { k: "workers i32", v: "10" },
          { k: "wage i32", v: "100" },
          { k: "total i32", v: "1050", on: true },
        ],
        out: "payroll: 1050",
      },
    ],
  },

  "language/casts": {
    title: "as",
    ops: [
      { id: "i32", label: "i32", cells: [{ k: "n i32", v: "7", on: true }, { k: "x f64", v: "—" }], out: "7" },
      { id: "f64", label: "as f64", cells: [{ k: "n i32", v: "7" }, { k: "x f64", v: "7.000000", on: true }], out: "7.000000" },
    ],
  },

  "language/logic": {
    title: "bool",
    ops: [
      { id: "and", label: "and", cells: [{ k: "ready", v: "True" }, { k: "closed", v: "False" }, { k: "and not", v: "True", on: true }], out: "and" },
      { id: "or", label: "or", cells: [{ k: "ready", v: "True" }, { k: "closed", v: "False" }, { k: "or", v: "True", on: true }], out: "or" },
      { id: "is", label: "is", cells: [{ k: "ready", v: "True" }, { k: "is True", v: "True", on: true }], out: "is" },
      { id: "not", label: "not", cells: [{ k: "closed", v: "False" }, { k: "not closed", v: "True", on: true }], out: "not" },
    ],
  },

  "language/sizeof": {
    title: "size",
    ops: [
      { id: "sz", label: "sizeof", cells: [{ k: "i32", v: "4 bytes", on: true }], out: "sizeof i32 4" },
      { id: "n", label: "typeof n", cells: [{ k: "n i32", v: "i32", on: true }], out: "typeof n i32" },
      { id: "s", label: "typeof String", cells: [{ k: "String", v: "String", on: true }], out: "typeof String String" },
    ],
  },

  "language/dollar": {
    title: "operator $",
    ops: [
      { id: "pt", label: "Point", cells: [{ k: "x", v: "2" }, { k: "y", v: "7" }], out: "(2, 7)" },
      { id: "fmt", label: "$\"hit {p}\"", cells: [{ k: "{p}", v: "operator $", on: true }, { k: "out", v: "hit (2, 7)", on: true }], out: "hit (2, 7)" },
    ],
  },

  "language/raw": {
    title: "T[]",
    ops: [
      { id: "all", label: "[4, 5, 6]", cells: [{ k: "0", v: "4" }, { k: "1", v: "5" }, { k: "2", v: "6" }], out: "[4, 5, 6]" },
      { id: "at", label: "xs[1]", cells: [{ k: "0", v: "4" }, { k: "1", v: "5", on: true }, { k: "2", v: "6" }], out: "5" },
    ],
  },

  "language/while": {
    title: "while",
    ops: [
      { id: "0", label: "n = 0", walk: ["0", "1", "2"], at: 0, cells: [{ k: "n < 3", v: "True", on: true }, { k: "out", v: "0" }], out: "0" },
      { id: "1", label: "n = 1", walk: ["0", "1", "2"], at: 1, cells: [{ k: "n < 3", v: "True", on: true }, { k: "out", v: "1" }], out: "1" },
      { id: "2", label: "n = 2", walk: ["0", "1", "2"], at: 2, cells: [{ k: "n < 3", v: "True", on: true }, { k: "out", v: "2" }], out: "2" },
      { id: "3", label: "n = 3", walk: ["0", "1", "2"], at: -1, cells: [{ k: "n < 3", v: "False" }, { k: "stop", v: "exit", on: true }], out: "stop" },
    ],
  },

  "language/for": {
    title: "for",
    ops: [
      { id: "r1", label: "1", walk: ["1", "2", "3"], at: 0, out: "1" },
      { id: "r2", label: "2", walk: ["1", "2", "3"], at: 1, out: "2" },
      { id: "r3", label: "3", walk: ["1", "2", "3"], at: 2, out: "3" },
      { id: "ada", label: "ada", walk: ["ada", "grace"], at: 0, out: "ada" },
      { id: "grace", label: "grace", walk: ["ada", "grace"], at: 1, out: "grace" },
    ],
  },

  "language/break": {
    title: "loop",
    ops: [
      { id: "1", label: "i = 1", walk: ["1", "2", "3"], at: 0, cells: [{ k: "out", v: "1", on: true }], out: "1" },
      { id: "2", label: "continue", walk: ["1", "2", "3"], at: 1, cells: [{ k: "i == 2", v: "skip", on: true }], out: "skip 2" },
      { id: "3", label: "break", walk: ["1", "2", "3"], at: 2, cells: [{ k: "out", v: "3" }, { k: "break", v: "leave", on: true }], out: "3" },
    ],
  },

  "language/assert": {
    title: "assert",
    ops: [
      { id: "ok", label: "25 of 80", cells: [{ k: "amount > 0", v: "True", on: true }, { k: "amount <= 80", v: "True", on: true }, { k: "left", v: "55", on: true }], out: "55" },
      { id: "bad", label: "amount 0", cells: [{ k: "amount > 0", v: "False", on: true }, { k: "stop", v: "assert", on: true }], out: "stop" },
    ],
  },

  "language/fn": {
    title: "fn",
    ops: [
      { id: "in", label: "add(2, 3)", flow: ["a 2", "b 3", "a + b"], cells: [{ k: "a i32", v: "2" }, { k: "b i32", v: "3" }], out: "call" },
      { id: "out", label: "return", flow: ["a + b", "5"], cells: [{ k: "i32", v: "5", on: true }], out: "5" },
    ],
  },

  "language/return": {
    title: "return",
    ops: [
      { id: "twice", label: "twice(4)", flow: ["n 4", "return 8"], out: "8" },
      { id: "ada", label: `greet("ada")`, flow: ["name ada", `io::out hello ada`], out: "hello ada" },
      { id: "empty", label: `greet("")`, flow: ["name empty", "return"], cells: [{ k: "void", v: "leave", on: true }], out: "leave" },
    ],
  },

  "language/poly": {
    title: "one name",
    ops: [
      { id: "n", label: "show(3)", cells: [{ k: "show", v: "i32", on: true }, { k: "out", v: "3" }], out: "3" },
      { id: "s", label: `show("hi")`, cells: [{ k: "show", v: "String", on: true }, { k: "out", v: "hi" }], out: "hi" },
      { id: "m", label: "take(4)", cells: [{ k: "Box.take", v: "i32", on: true }, { k: "out", v: "n 4" }], out: "n 4" },
      { id: "t", label: `take("ok")`, cells: [{ k: "Box.take", v: "String", on: true }, { k: "out", v: "ok" }], out: "ok" },
    ],
  },

  "language/nested": one("nested", "8", [
    { k: "main", v: "fn twice" },
    { k: "twice(4)", v: "8", on: true },
  ], ["fn main", "fn twice", "twice(4)"]),

  "language/fn-values": {
    title: "fn value",
    ops: [
      { id: "apply", label: "apply(square, 3)", flow: ["square", "3", "9"], out: "9" },
      { id: "g", label: "g = square", flow: ["g", "4", "16"], out: "16" },
    ],
  },

  "language/handlers": one("Caller", "200 hello", [
    { k: "get", v: `"/hello"` },
    { k: "block", v: "last arg", on: true },
    { k: "Res", v: "200 hello" },
  ], [`app.get("/hello"`, "req &Req) Res:", `return hello`]),

  "language/pack": {
    title: "...args",
    ops: [
      {
        id: "login",
        label: "login ada 200",
        cells: [
          { k: "0 String", v: "login" },
          { k: "1 String", v: "ada" },
          { k: "2 i32", v: "200" },
        ],
        out: "login ada 200",
      },
      {
        id: "cache",
        label: "cache miss",
        cells: [
          { k: "0 String", v: "cache" },
          { k: "1 String", v: "miss" },
        ],
        out: "cache miss",
      },
    ],
  },

  "language/fields": {
    title: "fields",
    ops: [
      { id: "zero", label: "User", cells: [{ k: "name", v: `""` }, { k: "score", v: "0" }], out: "zero" },
      { id: "ada", label: "write", cells: [{ k: "name", v: "ada", on: true }, { k: "score", v: "42", on: true }], out: "ada: 42" },
    ],
  },

  "language/literals": {
    title: "literal",
    ops: [
      { id: "p", label: "{3, 4}", cells: [{ k: "x", v: "3" }, { k: "y", v: "4" }, { k: "dist2", v: "25", on: true }], out: "25" },
      { id: "q", label: "{5, 12}", cells: [{ k: "x", v: "5" }, { k: "y", v: "12" }, { k: "dist2", v: "169", on: true }], out: "169" },
      { id: "r", label: "{8, 15}", cells: [{ k: "x", v: "8" }, { k: "y", v: "15" }, { k: "dist2", v: "289", on: true }], out: "289" },
    ],
  },

  "language/unpack": one("unpack", "ada 36", [
    { k: "pair()", v: "{name, age}" },
    { k: "name", v: "ada", on: true },
    { k: "age", v: "36", on: true },
  ], ["pair()", "{name, age}", "ada 36"]),

  "language/methods": one("self", "grace: 99", [
    { k: "self.name", v: "grace" },
    { k: "self.score", v: "99" },
    { k: "u.line()", v: "grace: 99", on: true },
  ]),

  "language/static": one("Type::", "2 3", [
    { k: "Point::new", v: "no self", on: true },
    { k: "x", v: "2" },
    { k: "y", v: "3" },
  ], ["Point::new(2, 3)", "p.x p.y"]),

  "language/pubvar": {
    title: "pub",
    ops: [
      { id: "share", label: "Counter::total", cells: [{ k: "a.n", v: "2" }, { k: "b.n", v: "3" }, { k: "Counter::total", v: "1" }], out: "1" },
      { id: "sum", label: "add", cells: [{ k: "a.n", v: "2" }, { k: "b.n", v: "3" }, { k: "Counter::total", v: "6", on: true }], out: "6" },
    ],
  },

  "language/from": one("from", "panel: 20", [
    { k: "Box.w", v: "4" },
    { k: "Box.h", v: "5" },
    { k: "Label.title", v: "panel" },
    { k: "area", v: "20", on: true },
  ], ["struct Label from Box", "area()", "panel: 20"]),

  "language/spec": {
    title: "spec",
    ops: [
      { id: "ok", label: "ok(21)", cells: [{ k: "tag", v: "ok", on: true }, { k: "years", v: "21" }], out: "age 21" },
      { id: "old", label: "too_old", cells: [{ k: "tag", v: "too_old", on: true }], out: "rejected" },
      { id: "none", label: "none", cells: [{ k: "tag", v: "none", on: true }], out: "missing" },
    ],
  },

  "language/maybe": {
    title: "Maybe",
    ops: [
      { id: "some", label: `some("9090")`, cells: [{ k: "case", v: "some", on: true }, { k: "port", v: "9090" }], out: "9090" },
      { id: "none", label: "none()", cells: [{ k: "case", v: "none", on: true }, { k: "port", v: "8080" }], out: "8080" },
    ],
  },

  "language/promise": {
    title: "Promise",
    ops: [
      { id: "ok", label: "ok(7)", cells: [{ k: "tag", v: "ok", on: true }, { k: "n", v: "7" }], out: "7" },
      { id: "fail", label: "fail", cells: [{ k: "tag", v: "fail", on: true }, { k: "text", v: "why" }], out: "why" },
      { id: "wait", label: "pending", cells: [{ k: "tag", v: "pending", on: true }], out: "wait" },
    ],
  },

  "language/template": {
    title: "template",
    ops: [
      { id: "i32", label: "Box<i32>", cells: [{ k: "T", v: "i32", on: true }, { k: "value", v: "7" }], out: "7" },
      { id: "i8", label: "Box<i8>", cells: [{ k: "T", v: "i8", on: true }, { k: "value", v: "3" }], out: "Box<i8>" },
    ],
  },

  "language/alias": one("alias", "5", [
    { k: "type Opt", v: "Maybe<i32>", on: true },
    { k: "Opt::some(5)", v: "5" },
  ]),

  "language/operators": {
    title: "+",
    ops: [
      { id: "a", label: "a", cells: [{ k: "x", v: "1" }, { k: "y", v: "2" }], out: "1 2" },
      { id: "b", label: "b", cells: [{ k: "x", v: "3" }, { k: "y", v: "4" }], out: "3 4" },
      { id: "sum", label: "a + b", cells: [{ k: "x", v: "4", on: true }, { k: "y", v: "6", on: true }], out: "4 6" },
    ],
  },

  "language/enums": {
    title: "enum",
    ops: [
      { id: "red", label: "red", cells: [{ k: "Color", v: "red", on: true }], out: "red" },
      { id: "green", label: "green", cells: [{ k: "Color", v: "green", on: true }], out: "green" },
      { id: "blue", label: "blue", cells: [{ k: "Color", v: "blue", on: true }], out: "blue" },
    ],
  },

  "language/refs": {
    title: "&T",
    ops: [
      { id: "before", label: "ada 40", cells: [{ k: "u.name", v: "ada" }, { k: "u.score", v: "40" }], out: "40" },
      { id: "bump", label: "bump(&u, 2)", cells: [{ k: "&u", v: "same slot", on: true }, { k: "u.score", v: "42", on: true }], out: "ada: 42" },
    ],
  },

  "language/copy": {
    title: "copy",
    ops: [
      { id: "a", label: "a", cells: [{ k: "x", v: "3" }, { k: "y", v: "4" }, { k: "tag", v: "1" }], out: "3 4 1" },
      { id: "b", label: "b = a", cells: [{ k: "x", v: "3" }, { k: "y", v: "4" }, { k: "tag", v: "99", on: true }], out: "3 4 99" },
    ],
  },

  "language/clean": {
    title: "clean",
    ops: [
      { id: "live", label: "a Note", cells: [{ k: "a.n", v: "3", on: true }], out: "live" },
      { id: "now", label: "clean(a)", cells: [{ k: "clean 3", v: "ran", on: true }, { k: "a", v: "empty" }], out: "clean 3" },
      { id: "after", label: "after", cells: [{ k: "out", v: "after", on: true }], out: "after" },
    ],
  },

  "language/heap-macro": one("@heap", "1", [
    { k: "Heap::arena", v: "a" },
    { k: "@heap a", v: "xs.push(7)", on: true },
    { k: "xs.size", v: "1" },
  ], ["Heap::arena", "@heap a:", "xs.push(7)", "@end"]),

  "language/pool": {
    title: "Pool",
    ops: [
      { id: "th", label: "thread(2)", cells: [{ k: "w0", v: "idle" }, { k: "w1", v: "idle" }], out: "2 threads" },
      { id: "pr", label: "process", cells: [{ k: "child 0", v: "fork" }, { k: "child 1", v: "fork" }], out: "process" },
    ],
  },

  "language/run": {
    title: "@run join",
    ops: [
      { id: "job", label: "@run", flow: ["Pool::thread(2)", "@run pool", `io::out one`], out: "one" },
      { id: "wait", label: "wait()", flow: ["job", "wait()", `io::out two`], out: "two" },
    ],
  },

  "language/run-async": {
    title: "@run",
    ops: [
      { id: "start", label: "start", flow: ["named Pool", "@run", "job"], out: "job" },
      { id: "join", label: "pool.wait()", flow: ["job", "wait", "done"], out: "done" },
    ],
  },

  "language/run-process": {
    title: "fork",
    ops: [
      { id: "fork", label: "process", flow: ["Pool::process", "@run", "child"], out: "child" },
      { id: "join", label: "wait()", flow: ["child", "wait()", "parent"], out: "parent" },
    ],
  },

  "language/mod": {
    title: "mod",
    ops: [
      { id: "global", label: "global", cells: [{ k: "titles[0]", v: "Dune", on: true }], out: "Dune" },
      { id: "mod", label: "mod", cells: [{ k: "catalog::titles[0]", v: "Dune", on: true }], out: "Dune" },
      { id: "pub", label: "pub", cells: [{ k: "Shelf::titles[0]", v: "Dune", on: true }], out: "Dune" },
    ],
  },

  "language/use": {
    title: "use",
    ops: [
      { id: "core", label: `@/core`, flow: [`use "@/core"`, "paste", "io::out"], out: "core loaded" },
      { id: "cstd", label: "@/cstd", flow: [`use "@/cstd"`, "cstd::dprintf"], out: "cstd loaded" },
    ],
  },

  "language/link": one("link", "3.000000", [
    { k: `link "m"`, v: "libm", on: true },
    { k: "sqrt(9.0)", v: "3" },
  ], [`link "m"`, "proto sqrt", "sqrt(9.0)"]),

  "language/packages": {
    title: "packages",
    ops: [
      { id: "get", label: "install", flow: ["ura install core", "~/.ura/deps", `@/core`], out: "core" },
      { id: "lock", label: "ura.lock", cells: [{ k: "name", v: "core" }, { k: "version", v: "lock" }], out: "ura.lock" },
    ],
  },

  "language/if-macro": {
    title: "@if",
    ops: [
      { id: "linux", label: "linux", cells: [{ k: "os", v: "linux", on: true }, { k: "kept", v: `io::out linux` }], out: "linux" },
      { id: "arch", label: "arch", cells: [{ k: "x86_64 | arm64", v: "kept", on: true }], out: "wide arch" },
      { id: "lib", label: `has("m")`, cells: [{ k: "libm", v: "here", on: true }], out: "libm is here" },
    ],
  },

  "language/proto": one("proto", "from C", [
    { k: "puts", v: "C", on: true },
    { k: "body", v: "none" },
    { k: "call", v: `puts("from C")` },
  ], ["proto puts", "fn main", "puts"]),

  "library/core": one("core", "use", [
    { k: "String", v: "text" },
    { k: "Array", v: "list" },
    { k: "Map", v: "keys" },
    { k: "io", v: "out" },
  ], [`use "@/core"`, "String Array Map", "io::out"]),

  "library/string": one("String", "text", [
    { k: "size", v: "len" },
    { k: "upper", v: "TEXT" },
    { k: "find", v: "index" },
    { k: "+", v: "join" },
  ]),

  "library/array": {
    title: "Array",
    ops: [
      { id: "push", label: "push", walk: ["4", "5", "6"], at: 2, out: "3" },
      { id: "pop", label: "pop", walk: ["4", "5"], at: 1, out: "2" },
    ],
  },

  "library/map": {
    title: "Map",
    ops: [
      { id: "put", label: "put", cells: [{ k: "ada", v: "36", on: true }], out: "put" },
      { id: "get", label: "get", cells: [{ k: "ada", v: "some(36)", on: true }, { k: "missing", v: "none()" }], out: "Maybe" },
    ],
  },

  "library/set": one("Set", "unique", [
    { k: "add ada", v: "1" },
    { k: "add ada", v: "1", on: true },
    { k: "size", v: "1" },
  ]),

  "library/range": {
    title: "Range",
    ops: [
      { id: "a", label: "1", walk: ["1", "2", "3", "4"], at: 0, out: "1" },
      { id: "b", label: "2", walk: ["1", "2", "3", "4"], at: 1, out: "2" },
      { id: "c", label: "3", walk: ["1", "2", "3", "4"], at: 2, out: "3" },
      { id: "d", label: "4", walk: ["1", "2", "3", "4"], at: 3, out: "4" },
    ],
  },

  "library/io": one("io", "stdout", [
    { k: "io::out", v: "stdout", on: true },
    { k: "io::err", v: "stderr" },
    { k: "io::cyan", v: "color" },
  ]),

  "library/heap": one("Heap", "arena", [
    { k: "Heap::arena", v: "bump" },
    { k: "Heap::new", v: "heap" },
  ]),

  "library/pool": one("Pool", "jobs", [
    { k: "thread", v: "workers" },
    { k: "process", v: "fork" },
    { k: "@run", v: "job" },
  ]),

  "library/os": one("os", "argv", [
    { k: "os::argc", v: "count" },
    { k: "os::argv", v: "args" },
    { k: "os::cwd", v: "dir" },
  ]),

  "library/cstd": one("cstd", "C", [
    { k: "dprintf", v: "fd 1" },
    { k: "sqrt", v: "libm" },
  ]),

  "library/fs": one("fs", "files", [
    { k: "mkdir", v: "notes" },
    { k: "exists", v: "True" },
    { k: "remove", v: "gone" },
  ], ["mkdir", "exists", "remove"]),

  "library/graphics": one("window", "SDL2", [
    { k: "Window::open", v: "open" },
    { k: "poll", v: "Event" },
    { k: "LEFT RIGHT", v: "paddle" },
  ]),

  "library/http": one("http", "json", [
    { k: "Http::new", v: "server" },
    { k: "ok().json()", v: "{\"ok\":true}" },
    { k: "listen", v: "8080" },
  ], ["Http::new", "ok().json()", "listen"]),

  "library/term": one("term", "banner", [
    { k: "banner", v: "mark" },
    { k: "[ok]", v: "time" },
    { k: "[warn]", v: "time" },
    { k: "hit", v: "HTTP" },
  ], ["banner", "[ok]", "[warn]", "hit"]),

  "library/json": one("json", "encode", [
    { k: "object", v: "{}" },
    { k: "put", v: "key" },
    { k: "encode", v: "text" },
    { k: "parse", v: "Json" },
  ], ["object", "put", "encode", "parse"]),

  "library/db": one("db", "SQL", [
    { k: "Db::new", v: "driver" },
    { k: "connect", v: "open" },
    { k: "Query", v: "cmd" },
  ]),

  "library/sqlite": one("sqlite", "file", [
    { k: "open", v: ":memory:" },
    { k: "exec", v: "SQL" },
    { k: "query", v: "rows" },
  ]),

  "library/postgres": one("postgres", "5432", [
    { k: "Login", v: "host" },
    { k: "open", v: "Promise" },
    { k: "query", v: "rows" },
  ]),

  "library/clickhouse": one("clickhouse", "8123", [
    { k: "Login", v: "host" },
    { k: "open", v: "Promise" },
    { k: "query", v: "rows" },
  ]),

  "library/orm": one("orm", "table", [
    { k: "Table::named", v: "notes" },
    { k: "migrate", v: "create" },
    { k: "insert", v: "row" },
    { k: "all", v: "rows" },
  ], ["named", "migrate", "insert", "all"]),

  "library/docker": one("docker", "container", [
    { k: "image", v: "run" },
    { k: "start", v: "up" },
    { k: "exec", v: "cmd" },
    { k: "stop", v: "down" },
  ], ["start", "exec", "stop"]),

  "library/llvm": one("llvm", "IR", [
    { k: "LLVM::new", v: "module" },
    { k: "func", v: "fn" },
    { k: "print", v: "IR" },
  ]),

  "library/vulkan": one("vulkan", "GPU", [{ k: "Vulkan::open", v: "device" }, { k: "name", v: "GPU" }]),
  "library/opencl": one("opencl", "platform", [{ k: "OpenCL::open", v: "device" }, { k: "name", v: "device" }]),
  "library/cuda": one("cuda", "GPU", [{ k: "Cuda::open", v: "device" }, { k: "name", v: "GPU" }]),
  "library/gpu": one("gpu", "first hit", [
    { k: "Vulkan", v: "try 1", on: true },
    { k: "OpenCL", v: "try 2" },
    { k: "CUDA", v: "try 3" },
  ], ["Vulkan", "OpenCL", "CUDA"]),

  "library/mongo": one("mongo", "27017", [
    { k: "open", v: "URI" },
    { k: "insert", v: "JSON" },
    { k: "find", v: "docs" },
  ]),

  "library/ai": one("ai", "ask", [
    { k: "Ai::new", v: "backend" },
    { k: "open", v: "start" },
    { k: "ask", v: "turn" },
  ]),

  "library/llama": one("llama", "GGUF", [
    { k: "open", v: "model" },
    { k: "ask", v: "prompt" },
    { k: "close", v: "free" },
  ]),

  "library/test": one("test", "finish", [
    { k: "same", v: "got want" },
    { k: "holds", v: "part" },
    { k: "finish", v: "totals" },
  ]),

  "tooling/cli": one("cli", "ura", [
    { k: "ura main.ura", v: "build" },
    { k: "./main", v: "run" },
    { k: "ura run", v: "build + run" },
    { k: "--", v: "args" },
    { k: "-live", v: "watch" },
  ]),

  "tooling/flags": {
    title: "flags",
    ops: [
      { id: "o2", label: "-O2", cells: [{ k: "-O2", v: "--O2", on: true }], out: "-O2" },
      { id: "out", label: "-o", cells: [{ k: "-o hello", v: "./hello", on: true }], out: "./hello" },
      { id: "live", label: "-live", cells: [{ k: "-live", v: "--live", on: true }], out: "watch" },
      { id: "san", label: "-san", cells: [{ k: "-san", v: "--san", on: true }], out: "san" },
    ],
  },

  "tooling/dumps": {
    title: "dumps",
    ops: [
      { id: "tok", label: "-tokens", flow: ["source", "tokens"], out: "tokens" },
      { id: "ast", label: "-ast", flow: ["tokens", "tree"], out: "ast" },
      { id: "ucg", label: "-ucg", flow: ["tree", "ucg"], out: "ucg" },
      { id: "ll", label: "-ll", flow: ["ucg", "LLVM IR"], out: "ll" },
    ],
  },

  "compiler/pipeline": one("pipeline", "machine code", undefined, ["source", "tokens", "tree", "ucg", "LLVM 12", "binary"]),
  "compiler/llvm": one("LLVM 12", "clang", [
    { k: "ucg", v: "lower" },
    { k: "LLVM", v: "12", on: true },
    { k: "clang", v: "link" },
  ], ["ucg", "LLVM 12", "clang"]),
};

export function boardOf(slug: string): Board | null {
  return BOARDS[slug] || null;
}
