import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "content/docs");

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function sample(name) {
  return {
    code: read(path.join(docsDir, `${name}.ura`)),
    output: read(path.join(docsDir, `${name}.out`)).replace(/\n$/, ""),
    label: `${name}.ura`,
  };
}

function page(slug, kicker, title, text, file) {
  const item = { slug, kicker, title, text };
  if (file) Object.assign(item, sample(file), { lang: "ura" });
  return item;
}

function bash(slug, kicker, title, text, code, label) {
  return { slug, kicker, title, text, code, label, lang: "bash" };
}

function show(slug, kicker, title, text, file) {
  return {
    slug,
    kicker,
    title,
    text,
    code: read(path.join(docsDir, `${file}.ura`)),
    label: `${file}.ura`,
    lang: "ura",
  };
}

function repo(item, name) {
  item.github = `https://github.com/uranest/${name}`;
  return item;
}

const pages = [
  page("start/intro", "start", "Introduction", "Ura is compiled and statically typed. Indentation replaces braces. The compiler is C and emits machine code through LLVM 12. Made by Mohammed Hrima. This website is built with UraJS.", "hello"),
  bash("start/install", "start", "Installation", "The curl line downloads the release binary and adds ~/.local/bin to PATH. Source build needs git, clang, LLVM 12, Lua, and make.", "", "install"),
  bash("start/projects", "start", "Projects", "ura init writes a project once. ura install fetches packages from ura.lock. ura run builds and runs. Inside that project, ura init --agent copies AGENTS.md and the other uranest/agent guides. ura install refreshes those files.", "ura init hello && cd hello\nura install\nura run", "project"),
  page("language/types", "values", "Types", "Built in: i1–i256. Unsigned: u8, u16, u32, u64, u128, u256. Floats: f16, f32, f64, f80, f128. bool, char, unic, void. _ or a thousands space may sit between digits: 1_000 and 1 000 are 1000. String, Array, Map, Set, Maybe, Range come from core. Integer edges are max::i32Type and min::i32Type.", "types"),
  page("language/variables", "values", "Variables", "Declare with a type, then a name. += updates a number in place.", "variables"),
  page("language/casts", "values", "Casts", "as converts a value. Only lossless integer widening is implicit.", "casts"),
  page("language/format", "values", "Format strings", "$\"...\" drops values into text. Use it for logs, scores, and one-line reports. {name} reads a variable.", "format"),
  page("language/dollar", "values", "operator $", "operator $ lets a struct print itself inside {p}. The format string stays short.", "dollar"),
  page("language/if", "control", "if", "if and else pick a path. Mid-line, if gives a value: listen = if port == 0: 8080 else: port.", "if"),
  page("language/while", "control", "while", "while repeats a block while the condition stays true.", "while"),
  page("language/for", "control", "for", "for walks a Range, an Array, or a struct with operator in.", "for"),
  page("language/match", "control", "match", "match picks a case. default runs when nothing else matches. Mid-line, match gives a value.", "match"),
  page("language/assert", "control", "assert", "assert(cond) stops the program when cond is false. Add a message: assert(cond, \"why\").", "assert"),
  page("language/fn", "functions", "fn", "A function names its parameters and return type. Call it by name.", "fn"),
  page("language/poly", "functions", "Polymorphism", "One name can have several parameter lists. The call picks the fn or method whose params fit. A return type alone cannot overload a name.", "poly"),
  page("language/nested", "functions", "Nested fn", "A function can sit inside another function.", "nested"),
  page("language/fn-values", "functions", "Fn values", "fn(i32) i32 is a function type. Pass a function and call it.", "fn-values"),
  page("language/handlers", "functions", "Trailing handlers", "A call can take a trailing block. The block is the last argument.", "handlers"),
  page("language/pack", "functions", "Pack", "fn join(...args) packs mixed extras as Array<Any>. Read arg.type, then cast with arg as T. io::out and io::err print the line.", "pack"),
  page("language/fields", "structs", "Fields", "A struct holds named fields. Nested fields use a second dot.", "fields"),
  page("language/literals", "structs", "Struct literal", "{ x: 3, y: 4 } builds a struct. Assign it to Point. Pass it to a fn. No C or C++ cast.", "literals"),
  page("language/methods", "structs", "Methods", "A method lives on the struct. self is the receiver.", "methods"),
  page("language/static", "structs", "Static", "pub fn has no self. Call it with Type::name.", "static"),
  page("language/from", "structs", "from", "from copies fields and methods from another struct.", "from"),
  page("language/spec", "specs", "spec", "A spec is a tagged value. match reads the case.", "spec"),
  page("language/maybe", "specs", "Maybe", "Maybe<T> is some(value) or none(). match as a value unwraps it.", "maybe"),
  page("language/promise", "specs", "Promise", "Promise<T> is pending, ok(value), or fail(text).", "promise"),
  page("language/template", "templates", "template", "template<T> builds a struct or function for each type.", "templates"),
  page("language/alias", "templates", "Type alias", "type Opt = Maybe<i32> names an existing type.", "alias"),
  page("language/mod", "modules", "mod", "A mod groups names: constants, enums, structs, and functions. Call them with mod::name.", "mod"),
  {
    ...bash("language/packages", "packages", "Packages", "A package is a repo. ura install fetches it into ~/.ura/deps. use \"@/core\" loads core.", "ura install core", "install"),
    more: [
      {
        code: read(path.join(docsDir, "core.lock")),
        label: "ura.lock",
        lang: "text",
      },
      {
        ...sample("core"),
        lang: "ura",
      },
    ],
  },
  page("language/refs", "memory", "References", "&T points at a value. One & only.", "refs"),
  page("language/copy", "memory", "Copy", "operator = builds a copy. A plain struct copies field by field.", "copy"),
  page("language/clean", "memory", "clean", "operator clean runs when a value leaves its scope.", "clean"),
  page("language/heap", "arena", "Heap", "Heap::arena is a bump allocator. Use it for a batch of short-lived bytes.", "heap"),
  page("language/operators", "language", "Operators", "A struct can define +, ==, [], and other operators.", "operators"),
  page("language/enums", "language", "Enums", "An enum is a named set of variants. Match with Enum::variant.", "enums"),
  page("language/if-macro", "macros", "@if", "@if keeps a branch at compile time. @end closes it.", "if-macro"),
  page("language/heap-macro", "arena", "@heap", "@heap region sends Array and String growth to that Heap until @end.", "heap-macro"),
  page("language/pool", "jobs", "Pool", "Pool::thread(n) starts n worker threads. Pool::process(n) forks up to n children.", "pool"),
  page("language/run", "jobs", "@run join", "@run on a Pool runs the block as a job. wait() joins it.", "run"),
  page("language/run-async", "jobs", "@run", "@run on a named Pool starts the job. pool.wait() joins it.", "run-async"),
  page("language/run-process", "jobs", "@run process", "Pool::process forks a child for each @run job. wait() joins the children.", "run-process"),
  page("language/proto", "c", "proto", "proto declares a C function. Call it from Ura.", "proto"),
  page("language/raw", "values", "Raw arrays", "T[] is a raw C array. Prefer Array<T> in new code.", "raw"),
  repo(page("library/core", "library", "core", "use \"@/core\" loads String, Array, Map, Set, Range, Maybe, Promise, Heap, Pool, io, os, fs, net, time, max, and min. ura install core fetches it.", "core"), "core"),
  repo(page("library/string", "core", "String", "String is text with a size. upper, find, trim, to<T>(), and + live on it.", "string"), "core"),
  repo(page("library/array", "core", "Array", "Array<T> grows. resize makes room, then index writes a slot. A new slot stays 0. size() is the length.", "array"), "core"),
  repo(page("library/map", "core", "Map", "Map<K, V> stores keys. put writes a key. get returns Maybe<V>.", "map"), "core"),
  repo(page("library/set", "core", "Set", "Set<T> keeps unique values. add twice still counts once.", "set"), "core"),
  repo(page("library/range", "core", "Range", "Range::new(start, stop) walks start up to stop.", "range"), "core"),
  repo(page("library/io", "core", "io", "io::out writes stdout. io::err writes stderr. io::cyan and io::reset color a terminal.", "io"), "core"),
  repo(page("library/heap", "core", "Heap", "Heap::arena allocates. Array can reserve from a Heap.", "heap"), "core"),
  repo(page("library/pool", "core", "Pool", "Pool::thread holds worker threads. Pool::process forks children. @run submits a job to either.", "pool"), "core"),
  repo(page("library/os", "core", "os", "os::argc is the argument count. os::argv holds the arguments.", "os"), "core"),
  repo(page("library/cstd", "library", "cstd", "ura install cstd. C calls live in mod cstd. dprintf writes to a file descriptor. 1 is stdout.", "cstd"), "cstd"),
  repo(show("library/math", "library", "math", "libm lives in cstd. Call cstd::sqrt, cstd::sin, cstd::cos.", "math"), "cstd"),
  repo(page("library/fs", "core", "fs", "File opens paths. Directory work lives in mod fs: fs::mkdir, fs::exists, fs::remove.", "fs"), "core"),
  repo({
    ...page("library/graphics", "library", "graphics", "ura install graphics. use \"@/graphics/raylib\" opens a 320x200 window. LEFT and RIGHT move the paddle. The ball bounces on the walls and the paddle. ESC closes.", "graphics"),
    files: ["graphics.ura", "shapes.ura", "draw.ura", "play.ura"].map((file) => ({
      file,
      code: read(path.join(docsDir, file)),
    })),
  }, "graphics"),
  repo(show("library/http", "library", "http", "ura install http. Listen, route, and respond. A trailing block is the handler.", "http"), "http"),
  repo(page("library/json", "library", "json", "ura install json. Json::object builds a value. encode writes text. Json::parse reads it back.", "json"), "json"),
  repo(show("library/db", "library", "db", "ura install db. Db::new picks SQLite.", "db"), "db"),
  repo(show("library/sqlite", "library", "sqlite", "ura install sqlite. Sqlite::open is the driver. App code should use db.", "sqlite"), "sqlite"),
  repo(page("library/postgres", "library", "postgres", "ura install postgres. Postgres::open is the driver. App code should use db. This machine reports a refused connection on 127.0.0.1:5432.", "postgres"), "postgres"),
  repo(page("library/orm", "library", "orm", "ura install orm. Table models sit on db. Connect, add a table, migrate, insert, then read the rows.", "orm"), "orm"),
  repo(page("library/docker", "library", "docker", "ura install docker. Fill a Container, start it, exec a command, then stop.", "docker"), "docker"),
  repo(page("library/llvm", "library", "llvm", "ura install llvm. LLVM::new builds a module. print writes the IR.", "llvm"), "llvm"),
  repo(page("library/vulkan", "library", "vulkan", "ura install vulkan. Vulkan::open returns the first device. name() is the GPU name. Needs the Vulkan library.", "vulkan"), "vulkan"),
  repo(page("library/opencl", "library", "opencl", "ura install opencl. OpenCL::open needs an OpenCL platform. This machine reports: opencl: no platform.", "opencl"), "opencl"),
  repo(page("library/cuda", "library", "cuda", "ura install cuda. Cuda::open needs the CUDA library. This machine reports: cuda: library not found.", "cuda"), "cuda"),
  repo(page("library/gpu", "library", "gpu", "ura install gpu. Gpu::open tries Vulkan, then OpenCL, then CUDA. Here Vulkan answers first.", "gpu"), "gpu"),
  {
    slug: "language/values",
    kicker: "language",
    title: "Values",
    text: "Types, names, casts, $\"...\" format, operator $, and raw arrays.",
  },
  {
    slug: "language/control",
    kicker: "language",
    title: "Control",
    text: "if, while, for, match, and assert choose a path, repeat a block, or stop.",
  },
  {
    slug: "language/functions",
    kicker: "language",
    title: "Functions",
    text: "A function names its work. Polymorphism, nested functions, function values, trailing handlers, and ...args packs belong here.",
  },
  {
    slug: "language/structs",
    kicker: "language",
    title: "Structs",
    text: "A struct holds fields. A literal { x: 1, y: 2 } fills it with no cast. Methods, static calls, and from sit on it.",
  },
  {
    slug: "language/specs",
    kicker: "language",
    title: "Specs",
    text: "spec, Maybe, and Promise are tagged values.",
  },
  {
    slug: "language/templates",
    kicker: "language",
    title: "Templates",
    text: "template builds a type for each argument. An alias names a type.",
  },
  {
    slug: "language/modules",
    kicker: "language",
    title: "Modules",
    text: "A mod groups names: constants, enums, structs, and functions.",
  },
  {
    slug: "language/memory",
    kicker: "language",
    title: "Memory",
    text: "References, copy, and clean.",
  },
  {
    slug: "language/arena",
    kicker: "language",
    title: "Arena",
    text: "Heap::arena bump-allocates. @heap sends growth to that Heap until @end.",
  },
  {
    slug: "language/jobs",
    kicker: "language",
    title: "Jobs",
    text: "Pool::thread starts worker threads. Pool::process forks children. @run puts a block on that Pool. wait() joins.",
  },
  {
    slug: "language/macros",
    kicker: "language",
    title: "Macros",
    text: "@if keeps a branch at compile time.",
  },
  {
    slug: "language/c",
    kicker: "language",
    title: "C",
    text: "proto declares a C function. Call it from Ura.",
  },
  {
    slug: "compiler/compiler",
    kicker: "compiler",
    title: "Compiler",
    text: "ura builds a program. Flags change the compile. Dumps show each step. LLVM 12 makes the machine code.",
  },
  bash("tooling/cli", "tooling", "CLI", "ura builds a program. ura run builds and runs it. Flags take - or --. After ura run, -- starts the program's own arguments.", "ura main.ura\nura run main.ura\nura run main.ura -- a b\nura main.ura -live", "cli"),
  {
    ...bash("tooling/flags", "tooling", "Flags", "Each flag takes - or --. -san and --san are the same. The list below says what each flag is for.", "ura main.ura -O2\nura main.ura --O2\nura main.ura -O0\nura main.ura -Os\nura main.ura -san\nura main.ura --san\nura main.ura -o hello\nura main.ura --o hello\nura main.ura -live\nura main.ura --live\nura -help\nura --help\nura -h\nura -version\nura --version\nura -v", "flags"),
    rows: [
      { name: "-san", use: "Build with AddressSanitizer and UndefinedBehaviorSanitizer. A crash prints the file and line. Use it while you hunt memory bugs." },
      { name: "-O", use: "Turn on optimize, same as -O2. LLVM runs the O2 passes, then clang links with -O2." },
      { name: "-O0", use: "Skip LLVM optimize passes and ask clang for -O0. Compile stays quick, and the binary stays close to the source." },
      { name: "-O1", use: "Light optimize. LLVM runs the O1 passes, then clang links with -O1." },
      { name: "-O2", use: "Default optimize once you pass -O. Balanced speed for the finished program." },
      { name: "-O3", use: "Heavier optimize. LLVM runs the O3 passes, then clang links with -O3." },
      { name: "-Os", use: "Optimize for a smaller binary. LLVM runs the Os passes, then clang links with -Os." },
      { name: "-Oz", use: "Optimize for the smallest binary. LLVM runs the Oz passes, then clang links with -Oz." },
      { name: "-o name", use: "Write the executable as name. Without -o, ura uses the first source file stem, so main.ura becomes ./main." },
      { name: "-live", use: "After the build, watch the .ura files in the compile. When one changes, ura rebuilds with the same command line." },
      { name: "-help", use: "Print usage and exit. --help and -h do the same." },
      { name: "-version", use: "Print the ura version and the LLVM version, then exit. --version and -v do the same." },
    ],
  },
  {
    ...bash("tooling/dumps", "tooling", "Dumps", "Dump flags print or save a compile step. Each name takes - or --.", "ura main.ura -tokens\nura main.ura --ast\nura main.ura -ucg\nura main.ura --ll\nura main.ura -oast\nura main.ura -oucg\nura main.ura -oll", "dumps"),
    rows: [
      { name: "-tokens", use: "Print the tokens. Use it to see how the lexer split the source." },
      { name: "-ast", use: "Print the analyzed tree. Use it to see types, names, and structure after the parser." },
      { name: "-ucg", use: "Print the ucg instructions. Use it to see the compiler's own IR before LLVM." },
      { name: "-ll", use: "Print the LLVM IR. Use it to see the module clang will turn into machine code." },
      { name: "-oast", use: "Save the analyzed tree to main.ast." },
      { name: "-oucg", use: "Save the ucg instructions to main.ucg." },
      { name: "-oll", use: "Save the LLVM IR to main.ll." },
    ],
  },
  bash("compiler/pipeline", "compiler", "Pipeline", "Source becomes tokens, then the tree, then ucg, then machine code.", "ura main.ura -ast\nura main.ura -ucg", "pipeline"),
  bash("compiler/llvm", "compiler", "LLVM", "Ura lowers through ucg, then LLVM 12 with clang.", "make dev\nlua config/main.lua build", "llvm"),
];

function showcase(name) {
  const dir = path.join(root, "content/showcase", name);
  if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
    const entry = `${name}.ura`;
    const names = fs.readdirSync(dir).filter((file) => file.endsWith(".ura"));
    const order = ["grove.ura", "print.ura", "books.ura", "api.ura", "notes.ura", "write.ura"];
    names.sort((a, b) => {
      const rank = (file) => (file === entry ? -1 : order.indexOf(file) >= 0 ? order.indexOf(file) : 50);
      return rank(a) - rank(b) || a.localeCompare(b);
    });
    return {
      name,
      files: names.map((file) => ({ file, code: read(path.join(dir, file)) })),
      output: read(path.join(dir, `${name}.out`)).replace(/\n$/, ""),
    };
  }
  return {
    name,
    files: [{ file: `${name}.ura`, code: read(path.join(root, "content/showcase", `${name}.ura`)) }],
    output: read(path.join(root, "content/showcase", `${name}.out`)).replace(/\n$/, ""),
  };
}

const hello = {
  files: [{ file: "hello.ura", code: read(path.join(root, "content/examples/01-hello.ura")) }],
  output: read(path.join(root, "content/examples/01-hello.out")).replace(/\n$/, ""),
};

const out = `export const PAGES = ${JSON.stringify(pages, null, 2)};
export const HELLO = ${JSON.stringify(hello, null, 2)};
export const WHY = ${JSON.stringify([showcase("prime"), showcase("bank")], null, 2)};
export const PROGRAMS = ${JSON.stringify(["tree", "db", "http"].map(showcase), null, 2)};
`;

fs.mkdirSync(path.join(root, "src/services"), { recursive: true });
fs.writeFileSync(path.join(root, "src/services/site-data.ts"), out);
console.log("wrote src/services/site-data.ts");

const folded = new Set([
  "language/types",
  "language/variables",
  "language/casts",
  "language/format",
  "language/if",
  "language/while",
  "language/for",
  "language/match",
  "language/assert",
  "language/fn",
  "language/poly",
  "language/nested",
  "language/fn-values",
  "language/handlers",
  "language/pack",
  "language/dollar",
  "language/fields",
  "language/literals",
  "language/methods",
  "language/static",
  "language/from",
  "language/spec",
  "language/maybe",
  "language/promise",
  "language/template",
  "language/alias",
  "language/mod",
  "language/refs",
  "language/copy",
  "language/clean",
  "language/heap",
  "language/if-macro",
  "language/heap-macro",
  "language/pool",
  "language/run",
  "language/run-async",
  "language/run-process",
  "language/proto",
  "language/raw",
  "tooling/cli",
  "tooling/flags",
  "tooling/dumps",
  "compiler/pipeline",
  "compiler/llvm",
]);
const site = process.env.SITE_URL || "http://127.0.0.1:4321";
const urls = ["/", "/docs", ...pages.filter((item) => !folded.has(item.slug)).map((item) => `/docs/${item.slug}`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((href) => `  <url><loc>${site}${href === "/" ? "/" : href}</loc></url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(root, "src/sitemap.xml"), sitemap);
fs.writeFileSync(
  path.join(root, "src/robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
);
console.log("wrote src/sitemap.xml and src/robots.txt");
