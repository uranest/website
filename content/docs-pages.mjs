import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "docs");

function sample(name) {
  return {
    code: fs.readFileSync(path.join(dir, `${name}.ura`), "utf8"),
    output: fs.readFileSync(path.join(dir, `${name}.out`), "utf8").replace(/\n$/, ""),
  };
}

function page(slug, kicker, title, text, file) {
  const item = { slug, kicker, title, text };
  if (file) Object.assign(item, sample(file), { label: `${file}.ura` });
  return item;
}

function bash(slug, kicker, title, text, code, label) {
  return { slug, kicker, title, text, code, label, lang: "bash" };
}

export const PAGES = [
  page("start/intro", "start", "Introduction", "Ura is compiled and statically typed. Indentation replaces braces. The compiler is C and emits machine code through LLVM 12.", "hello"),
  bash("start/install", "start", "Installation", "The curl line downloads the release binary and adds ~/.local/bin to PATH. Source build needs git, clang, LLVM 12, Lua, and make.", "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh\nura -version", "install"),
  bash("start/projects", "start", "Projects", "ura init writes a project. ura install fetches packages from ura.lock. ura run builds and runs.", "ura init hello && cd hello\nura install\nura run", "project"),

  page("language/types", "values", "Types", "Built in: i1–i256. Unsigned: u8, u16, u32, u64, u128, u256. Floats: f16, f32, f64, f80, f128. bool, char, unic, void. String, Array, Map, Set, Maybe, Range come from core.", "types"),
  page("language/variables", "values", "Variables", "Declare with a type, then a name. += updates a number in place.", "variables"),
  page("language/casts", "values", "Casts", "as converts a value. Only lossless integer widening is implicit.", "casts"),
  page("language/format", "values", "Format strings", "$\"...\" writes values into text. {name} reads a variable.", "format"),

  page("language/if", "control", "if", "if and else pick a path. The condition is a bool.", "if"),
  page("language/while", "control", "while", "while repeats a block while the condition stays true.", "while"),
  page("language/for", "control", "for", "for walks a Range, an Array, or a struct with operator in.", "for"),
  page("language/match", "control", "match", "match picks a case. default runs when nothing else matches. Mid-line, match gives a value.", "match"),
  page("language/assert", "control", "assert", "assert(cond) stops the program when cond is false. Add a message: assert(cond, \"why\").", "assert"),

  page("language/fn", "functions", "fn", "A function names its parameters and return type. Call it by name.", "fn"),
  page("language/nested", "functions", "Nested fn", "A function can sit inside another function.", "nested"),
  page("language/fn-values", "functions", "Fn values", "fn(i32) i32 is a function type. Pass a function and call it.", "fn-values"),
  page("language/handlers", "functions", "Trailing handlers", "A call can take a trailing block. The block is the last argument.", "handlers"),
  page("language/pack", "functions", "Pack", "fn log(level String, ...args) packs mixed extras as Array<Any>. Read arg.type, then cast with arg as T.", "pack"),

  page("language/fields", "structs", "Fields", "A struct holds named fields. Nested fields use a second dot.", "fields"),
  page("language/methods", "structs", "Methods", "A method lives on the struct. self is the receiver.", "methods"),
  page("language/static", "structs", "Static", "pub fn has no self. Call it with Type::name.", "static"),
  page("language/from", "structs", "from", "from copies fields and methods from another struct.", "from"),

  page("language/spec", "specs", "spec", "A spec is a tagged value. match reads the case.", "spec"),
  page("language/maybe", "specs", "Maybe", "Maybe<T> is some(value) or none(). match as a value unwraps it.", "maybe"),
  page("language/promise", "specs", "Promise", "Promise<T> is pending, ok(value), or fail(text).", "promise"),

  page("language/templates", "templates", "template", "template<T> builds a struct or function for each type.", "templates"),
  page("language/alias", "templates", "Type alias", "type Opt = Maybe<i32> names an existing type.", "alias"),

  page("language/mod", "modules", "mod", "A mod groups names: constants, enums, structs, and functions. Call them with mod::name.", "mod"),
  bash("language/packages", "packages", "Packages", "A package is a repo. ura install fetches it into ~/.ura/deps. use \"@/core\" loads core.", "ura install core", "install"),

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
  page("language/raw", "values", "Raw arrays", "T[] is a raw C array. Prefer Array<T> in new code.", "raw"),

  bash("library/core", "library", "core", "use \"@/core\" loads String, Array, Range, Maybe, Promise, Heap, Pool, io, and os.", "use \"@/core\"", "core"),
  page("library/string", "core", "String", "String is text with a size. upper, find, trim, and + live on it.", "string"),
  page("library/array", "core", "Array", "Array<T> grows. resize makes room, then index writes a slot. size() is the length.", "array"),
  page("library/range", "core", "Range", "Range::create(start, stop) walks start up to stop.", "range"),
  page("library/io", "core", "io", "io::out writes stdout. io::err writes stderr. io::cyan and io::reset color a terminal.", "io"),
  page("library/heap", "core", "Heap", "Heap::arena allocates. Array can reserve from a Heap.", "heap"),
  page("library/pool", "core", "Pool", "Pool::create holds worker threads for @run.", "pool"),
  page("library/os", "core", "os", "os::argc is the argument count. os::argv holds the arguments.", "os"),

  bash("library/cstd", "library", "cstd", "C standard library bindings.", "ura install cstd", "cstd"),
  bash("library/math", "library", "math", "libm lives in cstd: sqrt, sin, cos.", "ura install cstd", "math"),
  bash("library/posix", "library", "posix", "Files, net, process, and time.", "ura install posix", "posix"),
  bash("library/graphics", "library", "graphics", "SDL2, raylib, and OpenGL.", "ura install graphics", "graphics"),
  bash("library/http", "library", "http", "Listen, route, and respond. Trailing handlers are language syntax.", "ura install http", "http"),
  bash("library/db", "library", "db", "Query builder.", "ura install db", "db"),
  bash("library/sqlite", "library", "sqlite", "SQLite driver.", "ura install sqlite", "sqlite"),
  bash("library/vulkan", "library", "vulkan", "Vulkan bindings.", "ura install vulkan", "vulkan"),
  bash("library/opencl", "library", "opencl", "OpenCL bindings.", "ura install opencl", "opencl"),
  bash("library/cuda", "library", "cuda", "CUDA driver bindings.", "ura install cuda", "cuda"),
  bash("library/gpu", "library", "gpu", "Pick a compute GPU.", "ura install gpu", "gpu"),

  bash("tooling/cli", "tooling", "CLI", "ura builds a program. ura run builds and runs it.", "ura main.ura\nura run main.ura", "cli"),
  bash("tooling/flags", "tooling", "Flags", "-O2 optimizes. -san turns on Address and Undefined sanitizers, with file and line.", "ura main.ura -O2\nura main.ura -san", "flags"),
  bash("tooling/dumps", "tooling", "Dumps", "Look inside a compile with -tokens, -ast, -ucg, and -ll.", "ura main.ura -tokens\nura main.ura -ast\nura main.ura -ucg\nura main.ura -ll", "dumps"),

  bash("compiler/pipeline", "compiler", "Pipeline", "Source becomes tokens, then the tree, then ucg, then machine code.", "ura main.ura -ast\nura main.ura -ucg", "pipeline"),
  bash("compiler/llvm", "compiler", "LLVM", "Ura lowers through ucg, then LLVM 12 with clang.", "make dev\nlua config/main.lua build", "llvm"),
];
