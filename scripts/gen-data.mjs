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
  page("start/intro", "start", "Introduction", "Ura is compiled and statically typed. Indentation replaces braces. The compiler is C and emits machine code through LLVM 12.", "hello"),
  bash("start/install", "start", "Installation", "The curl line downloads the release binary and adds ~/.local/bin to PATH. Source build needs git, clang, LLVM 12, Lua, and make.", "", "install"),
  page("start/hello", "start", "Hello", "A program is a file with fn main() i32. io::out writes text. return 0 means success.", "hello"),
  bash("start/projects", "start", "Projects", "ura init writes a project. ura install fetches packages from ura.lock. ura run builds and runs.", "ura init hello && cd hello\nura install\nura run", "project"),
  page("language/types", "values", "Types", "Values have types. i32, bool, char, and f32 are built in. String comes from core.", "types"),
  page("language/variables", "values", "Variables", "Declare with a type, then a name. += updates a number in place.", "variables"),
  page("language/casts", "values", "Casts", "as converts a value. Only lossless integer widening is implicit.", "casts"),
  page("language/format", "values", "Format strings", "$\"...\" writes values into text. {name} reads a variable.", "format"),
  page("language/if", "control", "if", "if and else pick a path. The condition is a bool.", "if"),
  page("language/while", "control", "while", "while repeats a block while the condition stays true.", "while"),
  page("language/for", "control", "for", "for walks a Range, an Array, or a struct with operator in.", "for"),
  page("language/match", "control", "match", "match picks a case. default runs when nothing else matches.", "match"),
  page("language/fn", "functions", "fn", "A function names its parameters and return type. Call it by name.", "fn"),
  page("language/nested", "functions", "Nested fn", "A function can sit inside another function.", "nested"),
  page("language/fn-values", "functions", "Fn values", "fn(i32) i32 is a function type. Pass a function and call it.", "fn-values"),
  page("language/handlers", "functions", "Trailing handlers", "A call can take a trailing block. The block is the last argument.", "handlers"),
  page("language/fields", "structs", "Fields", "A struct holds named fields. Nested fields use a second dot.", "fields"),
  page("language/methods", "structs", "Methods", "A method lives on the struct. self is the receiver.", "methods"),
  page("language/static", "structs", "Static", "pub fn has no self. Call it with Type::name.", "static"),
  page("language/from", "structs", "from", "from copies fields and methods from another struct.", "from"),
  page("language/spec", "specs", "spec", "A spec is a tagged value. match reads the case.", "spec"),
  page("language/maybe", "specs", "Maybe", "Maybe<T> is some(value) or none().", "maybe"),
  page("language/promise", "specs", "Promise", "Promise<T> is pending, ok(value), or fail(text).", "promise"),
  page("language/template", "templates", "template", "template<T> builds a struct or function for each type.", "templates"),
  page("language/alias", "templates", "Type alias", "type Opt = Maybe<i32> names an existing type.", "alias"),
  page("language/mod", "modules", "mod", "A mod groups names. Call them with mod::name.", "mod"),
  bash("language/packages", "modules", "Packages", "use \"@/core\" loads a package from ~/.ura/deps. ura install fetches one.", "ura install http", "packages"),
  page("language/refs", "memory", "References", "&T points at a value. One & only.", "refs"),
  page("language/copy", "memory", "Copy", "operator = builds a copy. A plain struct copies field by field.", "copy"),
  page("language/clean", "memory", "clean", "operator clean runs when a value leaves its scope.", "clean"),
  page("language/heap", "memory", "Heap", "Heap::arena gives a bump allocator.", "heap"),
  page("language/operators", "language", "Operators", "A struct can define +, ==, [], and other operators.", "operators"),
  page("language/enums", "language", "Enums", "An enum is a named set of variants. Match with Enum::variant.", "enums"),
  page("language/if-macro", "macros", "@if", "@if keeps a branch at compile time. @end closes it.", "if-macro"),
  page("language/heap-macro", "macros", "@heap", "@heap region uses that Heap until @end.", "heap-macro"),
  page("language/run", "macros", "@run", "@run pool runs the block as a job on that Pool.", "run"),
  page("language/proto", "c", "proto", "proto declares a C function. Call it from Ura.", "proto"),
  page("language/raw", "c", "Raw arrays", "T[] is a raw C array. Prefer Array<T> in new code.", "raw"),
  repo(page("library/core", "library", "core", "use \"@/core\" loads String, Array, Range, Maybe, Promise, Heap, Pool, io, and os. ura install core fetches it.", "core"), "core"),
  repo(page("library/string", "core", "String", "String is text with a size. upper, find, trim, and + live on it.", "string"), "core"),
  repo(page("library/array", "core", "Array", "Array<T> grows. Index from 0. size() is the length.", "array"), "core"),
  repo(page("library/range", "core", "Range", "Range::create(start, stop) walks start up to stop.", "range"), "core"),
  repo(page("library/io", "core", "io", "io::out writes stdout. io::cyan and friends color a terminal.", "io"), "core"),
  repo(page("library/heap", "core", "Heap", "Heap::arena allocates. Array can reserve from a Heap.", "heap"), "core"),
  repo(page("library/pool", "core", "Pool", "Pool::async and Pool::sync hold worker threads for @run.", "pool"), "core"),
  repo(page("library/os", "core", "os", "os::argc is the argument count. os::argv holds the arguments.", "os"), "core"),
  repo(page("library/cstd", "library", "cstd", "ura install cstd. C calls live in mod cstd. dprintf writes to a file descriptor. 1 is stdout.", "cstd"), "cstd"),
  repo(show("library/math", "library", "math", "ura install math. libm calls: sqrt, sin, cos, log. This package does not compile: PI and E are declared as PI f64.", "math"), "math"),
  repo(show("library/posix", "library", "posix", "ura install posix. Files, net, process, and time. This package does not compile: core has no Status.", "posix"), "posix"),
  repo(page("library/graphics", "library", "graphics", "ura install graphics. use \"@/graphics\" opens an SDL2 window. Window::create returns a Promise.", "graphics"), "graphics"),
  repo(show("library/http", "library", "http", "ura install http. Listen, route, and respond. A trailing block is the handler. This package does not compile: core has no Status.", "http"), "http"),
  repo(show("library/db", "library", "db", "ura install db. Db::create picks SQLite. This package does not compile: core has no Status and no Strings.", "db"), "db"),
  repo(show("library/sqlite", "library", "sqlite", "ura install sqlite. Sqlite::open is the driver. App code should use db. This package does not compile: core has no Strings.", "sqlite"), "sqlite"),
  repo(page("library/vulkan", "library", "vulkan", "ura install vulkan. Vulkan::open returns the first device. name() is the GPU name. Needs the Vulkan library.", "vulkan"), "vulkan"),
  repo(page("library/opencl", "library", "opencl", "ura install opencl. OpenCL::open needs an OpenCL platform. This machine reports: opencl: no platform.", "opencl"), "opencl"),
  repo(page("library/cuda", "library", "cuda", "ura install cuda. Cuda::open needs the CUDA library. This machine reports: cuda: library not found.", "cuda"), "cuda"),
  repo(page("library/gpu", "library", "gpu", "ura install gpu. Gpu::open tries Vulkan, then OpenCL, then CUDA. Here Vulkan answers first.", "gpu"), "gpu"),
  {
    slug: "language/values",
    kicker: "language",
    title: "Values",
    text: "Types, names, casts, and format strings.",
  },
  {
    slug: "language/control",
    kicker: "language",
    title: "Control",
    text: "if, while, for, and match choose a path or repeat a block.",
  },
  {
    slug: "language/functions",
    kicker: "language",
    title: "Functions",
    text: "A function names its work. Nested functions, function values, and trailing handlers belong here.",
  },
  {
    slug: "language/structs",
    kicker: "language",
    title: "Structs",
    text: "A struct holds fields. Methods, static calls, and from sit on it.",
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
    text: "A mod groups names. A package is a repo that ura install fetches.",
  },
  {
    slug: "language/memory",
    kicker: "language",
    title: "Memory",
    text: "References, copy, clean, and Heap.",
  },
  {
    slug: "language/macros",
    kicker: "language",
    title: "Macros",
    text: "@if, @heap, and @run run at compile time, or as a job on a Pool.",
  },
  {
    slug: "language/c",
    kicker: "language",
    title: "C",
    text: "proto and raw arrays talk to C. Prefer Array in new code.",
  },
  {
    slug: "compiler/compiler",
    kicker: "compiler",
    title: "Compiler",
    text: "ura builds a program. Flags change the compile. Dumps show each step. LLVM 12 makes the machine code.",
  },
  bash("tooling/cli", "tooling", "CLI", "ura builds a program. ura run builds and runs it.", "ura main.ura\nura run main.ura", "cli"),
  bash("tooling/flags", "tooling", "Flags", "-O2 optimizes. -san turns on Address and Undefined sanitizers.", "ura main.ura -O2\nura main.ura -san", "flags"),
  bash("tooling/dumps", "tooling", "Dumps", "Look inside a compile with -tokens, -ast, -ucg, and -ll.", "ura main.ura -tokens\nura main.ura -ast\nura main.ura -ucg\nura main.ura -ll", "dumps"),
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
fs.writeFileSync(path.join(root, "src/services/site-data.js"), out);
console.log("wrote src/services/site-data.js");

const folded = new Set([
  "language/types",
  "language/variables",
  "language/casts",
  "language/format",
  "language/if",
  "language/while",
  "language/for",
  "language/match",
  "language/fn",
  "language/nested",
  "language/fn-values",
  "language/handlers",
  "language/fields",
  "language/methods",
  "language/static",
  "language/from",
  "language/spec",
  "language/maybe",
  "language/promise",
  "language/template",
  "language/alias",
  "language/mod",
  "language/packages",
  "language/refs",
  "language/copy",
  "language/clean",
  "language/heap",
  "language/if-macro",
  "language/heap-macro",
  "language/run",
  "language/proto",
  "language/raw",
  "tooling/cli",
  "tooling/flags",
  "tooling/dumps",
  "compiler/pipeline",
  "compiler/llvm",
]);
const site = process.env.SITE_URL || "http://127.0.0.1:4321";
const urls = ["/", ...pages.filter((item) => !folded.has(item.slug)).map((item) => `/docs/${item.slug}`)];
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
