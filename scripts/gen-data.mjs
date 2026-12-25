import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "content/docs");

function read(file) {
  let text = fs.readFileSync(file, "utf8");
  const home = os.homedir();
  if (home) text = text.split(home).join("/home/you");
  return text;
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

function note(item, notes, rows) {
  if (notes) item.notes = notes;
  if (rows) item.rows = rows;
  return item;
}

function examplePages() {
  const list = JSON.parse(fs.readFileSync(path.join(root, "content/examples.json"), "utf8"));
  return list.map((item) => {
    const file = item.file;
    const pageItem = {
      slug: `examples/${item.slug}`,
      kicker: "examples",
      title: item.title,
      text: item.idea,
      code: read(path.join(root, "content/examples", `${file}.ura`)),
      label: `${file}.ura`,
      lang: "ura",
      run: item.skipRun !== true,
    };
    const outFile = path.join(root, "content/examples", `${file}.out`);
    if (fs.existsSync(outFile)) pageItem.output = read(outFile).replace(/\n$/, "");
    return pageItem;
  });
}

const pages = [
  note(
    page("start/intro", "start", "Introduction", "Ura is compiled and statically typed. Indentation replaces braces. The compiler is C and emits machine code through LLVM 12. Made by Mohammed Hrima. This website is built with UraJS.", "hello"),
    [
      "A program starts at fn main. Load the standard library with use \"@/core\", then print with io::out.",
      "Names are camelCase. Types are PascalCase. snake_case stays for C and OS names that already exist.",
    ],
  ),
  note(
    bash("start/install", "start", "Installation", "The curl line comes from this site. It downloads the release binary and adds ~/.local/bin to PATH. The installer also sets up editor support from https://github.com/uranest/editors.", "", "install"),
    [
      "The installer sets up the editors it finds. The editor files live at https://github.com/uranest/editors.",
      "Manual VS Code install: download https://uranest.github.io/website/editors/vscode/ura-lang-0.5.0.vsix, then run code --install-extension ura-lang-0.5.0.vsix or cursor --install-extension ura-lang-0.5.0.vsix.",
      "ura -version prints the ura version and the LLVM version. ura -help prints the command list.",
      "An AI agent uses ura init --agent, then ura install.",
      "Compiler: https://github.com/uranest/ura. Site: https://uranest.github.io/website.",
    ],
  ),
  {
    ...note(
      bash("start/projects", "start", "Projects", "ura init writes a project once. ura install fetches packages from ura.lock. ura run builds and runs. ura init --agent copies agent guides.", "ura init hello && cd hello\nura install\nura run", "project"),
      [
        "ura init also writes tests/_.ura. ura tests compiles that folder file.",
        "ura init --backend hello writes hello/app.ura, settings, shared, and modules/health. Compile with ura app.ura -o app.",
        "An AI agent uses ura init --agent inside the project. That flag locks uranest/agent and copies AGENTS.md plus LANGUAGE.md, PACKAGES.md, CLI.md, and STYLE.md. ura install copies those files again.",
        "ura app.ura --live rebuilds when a .ura file changes. The listening server keeps the last binary until you start ./app again. Same idea as nodemon in Node.",
        "Flags take - or --. ura main.ura --O2 and ura main.ura -o hello are the same shape as the short form.",
      ],
    ),
    more: [
      {
        code: "ura init --backend hello\ncd hello\nura install\nura app.ura -o app\n./app",
        label: "backend",
        lang: "bash",
      },
      {
        code: "ura init --agent\nura install",
        label: "agent",
        lang: "bash",
      },
    ],
  },
  {
    slug: "language/syntax",
    kicker: "language",
    title: "Syntax",
    text: "Indentation opens a block. Comments drop out. A file can run without fn main. ura:: names the file, the line, and the function.",
  },
  note(
    page("language/indent", "syntax", "Indent", "A colon opens a block. The body is indented. Four spaces is the usual step. Closing the indent closes the block.", "indent"),
    [
      "if, while, for, match, fn, struct, spec, enum, and mod all use a colon, then an indented body.",
      "A body can sit on the same line as the colon when the block is one statement.",
      "// runs to the end of the line. /* ... */ can span lines. The compiler drops both before parse.",
    ],
  ),
  note(
    page("language/script", "syntax", "Script", "A file with no fn main is a script. Top-level lines run in order, like a small program.", "script"),
    [
      "Globals declared at the top stay alive until the script ends. operator clean still runs then.",
      "fn main is the usual start for a program that takes arguments or returns a status.",
    ],
  ),
  note(
    page("language/meta", "syntax", "ura::", "ura::filename, ura::line, and ura::function name the current source. ura::argc and ura::argv are the process arguments.", "meta"),
    ["os::argc and os::argv in core wrap the same argument list for application code."],
    [
      { name: "ura::filename", use: "The source file name as text." },
      { name: "ura::line", use: "The current line number." },
      { name: "ura::function", use: "The current function name." },
      { name: "ura::argc", use: "How many process arguments there are." },
      { name: "ura::argv", use: "The process arguments." },
    ],
  ),
  note(
    page(
      "language/types",
      "values",
      "Types",
      "A declaration names a type, then a value. Integers, floats, bool, char, unic, and void are built in. String, Array, Map, Set, Maybe, and Range come from core.",
      "types",
    ),
    [
      "Built in: i1–i256. Unsigned: u8, u16, u32, u64, u128, u256. Floats: f16, f32, f64, f80, f128.",
      "True and False are the bool values. A char is one byte. unic holds a Unicode scalar, so '🌊' fits.",
      "_ or a thousands space may sit between digits: 1_000 and 1 000 are 1000. Digits on a later line join the number.",
      "A later line that starts with a quote joins the string. Integer edges are max::i32Type and min::i32Type.",
      "A number literal takes the type of its target when it fits. A value that does not fit is an error until you cast with as.",
      "100 on one line and 200 on the next is 100200. \"types \" then \"and values\" is one string.",
      "i8[] is a raw C string or byte buffer. New code prefers String and Array<T>.",
    ],
  ),
  note(
    page("language/variables", "values", "Variables", "Declare with a type, then a name. += updates a number in place.", "variables"),
    [
      "workers i32 = 10 declares and sets. workers = 11 reassigns. A name used before it is declared is an error.",
      "A local declared in a block is gone after that block. A global at file level stays until the program ends.",
    ],
  ),
  note(
    page("language/casts", "values", "Casts", "as converts a value. Only lossless integer widening is implicit.", "casts"),
    ["n as f64 makes a float from an integer. A narrowing cast can wrap. Use as when the types differ."],
  ),
  note(
    page("language/logic", "values", "Logic", "and, or, and not combine bools. is is the same test as ==. &&, ||, and ! also work.", "logic"),
    ["A comparison such as n == 0 already gives a bool. if wants a bool."],
  ),
  note(
    page("language/bits", "values", "Bits", "& | ^ << >> and ~ work on integers. Compound forms are &= |= ^= <<= >>=.", "bits"),
    ["Bitwise operators reject float operands. A struct can overload the same symbols."],
  ),
  note(
    page("language/sizeof", "values", "sizeof", "sizeof gives the byte size of a type or a value. typeof gives the type name as text.", "sizeof"),
    ["Both work without parentheses: sizeof i32 and typeof n. Inside a template, sizeof(T) is the instance size."],
  ),
  note(
    page("language/format", "values", "Format strings", "$\"...\" drops values into text. Use it for logs, scores, and one-line reports. {name} reads a variable.", "format"),
    [
      "\\{ and \\} write a literal brace. A struct inside {} uses operator $ when the struct defines it.",
      "Empty text in an expression is String::new(\"\").",
    ],
  ),
  note(
    page("language/dollar", "values", "operator $", "operator $ lets a struct print itself inside {p}. The format string stays short.", "dollar"),
    ["The operator takes &Struct and returns String. A struct with no operator $ prints its fields."],
  ),
  note(
    page("language/if", "control", "if", "if, elif, and else pick a path. Mid-line, if gives a value: band = if score >= 90: \"high\" elif score >= 60: \"mid\" else: \"low\".", "if"),
    [
      "A value if needs an else. elif chains more tests. Keep a value if on one line: a newline before elif is a syntax error. Nested ifs are normal indented blocks.",
      "The condition is a bool. Comparisons, and, or, and not all produce one.",
    ],
  ),
  note(
    page("language/while", "control", "while", "while repeats a block while the condition stays true.", "while"),
    ["while True with break is an open loop. continue skips to the next test. return leaves the function."],
  ),
  note(
    page("language/for", "control", "for", "for walks a Range, an Array, or a struct with operator in.", "for"),
    [
      "for name in names copies each Array item into name. Change items through an index when you need to write.",
      "operator in takes the collection, a ref to the index, and a ref to the item, and returns bool.",
    ],
  ),
  note(
    page("language/break", "control", "break", "break leaves the nearest loop. continue skips the rest of that turn.", "break"),
    ["break inside match leaves the match, not the enclosing loop. continue always talks to the loop."],
  ),
  note(
    page("language/match", "control", "match", "match picks a case. default runs when nothing else matches. Mid-line, match gives a value.", "match"),
    [
      "Keep every match at the same level as its caller. Bind the value, then match the next call. A match inside a case of another match is the nested form to avoid.",
      "When match is the right-hand side of =, put every value on the same line as its case, align those values in one column, and align every case with match.",
      "Maybe matches with case some(x) and case none(). ? falls back when the first case matches. Promise matches with case pending(), case ok(value), and case fail(text).",
    ],
  ),
  note(
    page("language/assert", "control", "assert", "assert(cond) stops the program when cond is false. Add a message: assert(cond, \"why\").", "assert"),
    ["The condition must be a bool. The optional message must be a string. A failed assert prints the file and the line."],
  ),
  note(
    page("language/fn", "functions", "fn", "A function names its parameters and return type. Call it by name.", "fn"),
    [
      "fn add(a i32, b i32) i32: returns i32. A fn with no return type is void. A call may sit before the definition.",
      "A parameter passed by value is a copy. Use &T when the callee must change the caller.",
    ],
  ),
  note(
    page("language/return", "functions", "return", "return leaves a function. A typed fn returns a value. A void fn can return with no value.", "return"),
    ["return inside a loop or a match still leaves the function. Code after return does not run."],
  ),
  note(
    page("language/poly", "functions", "Polymorphism", "One name can have several parameter lists. The call picks the fn or method whose params fit. A return type alone cannot overload a name.", "poly"),
  ),
  note(
    page("language/nested", "functions", "Nested fn", "A function can sit inside another function.", "nested"),
    ["A nested fn can read locals of the function around it. Nested fns do not capture a moving target after that outer call ends."],
  ),
  note(
    page("language/fn-values", "functions", "Fn values", "fn(i32) i32 is a function type. Pass a function and call it.", "fn-values"),
  ),
  note(
    page("language/handlers", "functions", "Caller", "A call can take a trailing block. The block is the last argument.", "handlers"),
    ["HTTP routes use the same shape: app.get(\"/\", req &Req) Res: then the handler body."],
  ),
  note(
    page("language/pack", "functions", "Pack", "fn join(...args) packs mixed extras as Array<Any>. Read arg.type, then cast with arg as T. io::out and io::err print the line.", "pack"),
    ["A Ura fn with a bare ... is rejected. C proto still uses ... for C variadic calls."],
  ),
  note(
    page("language/fields", "structs", "Fields", "A struct holds named fields. Nested fields use a second dot. An empty struct is an error.", "fields"),
    ["A declared struct starts at zero. Write u.name = \"ada\" or fill a literal."],
  ),
  {
    ...note(
      page("language/literals", "structs", "Struct literal", "{ x: 3, y: 4 } builds a struct. An unnamed literal fills the type the left side already named. Array<Book> takes [{ title: \"Dune\", year: 1965 }].", "literals"),
      [
        "A missing field in a literal stays zero. The type on the left names the struct.",
        "A struct that owns a String needs operator = before Array push. Write that operator outside the struct.",
      ],
    ),
    more: [
      {
        ...sample("lookup"),
        lang: "ura",
      },
    ],
  },
  note(
    page("language/unpack", "structs", "Unpack", "A function can return an unnamed struct {name String, age i32}. {name, age} = pair() unpacks it.", "unpack"),
    ["Unpack writes names that already exist, or declares them from the struct fields. A missing field is an error."],
  ),
  note(
    page("language/methods", "structs", "Methods", "A method lives on the struct. self is the receiver. Methods with no fields belong in a mod.", "methods"),
    ["Inside a method, a bare field or method name is an error. Write self.name. A method on a &Struct receiver can change the original."],
  ),
  note(
    page("language/operators", "structs", "Operators", "A struct can define +, ==, [], and other operators.", "operators"),
    [
      "Overloads sit outside the struct: operator + (a &Vec, b &Vec) Vec. += needs its own operator.",
      "operator [] must return an address, so an item can be read and written. operator == returns bool.",
    ],
    [
      { name: "+ - * / %", use: "Arithmetic on numbers, and overloads on structs." },
      { name: "== != < > <= >=", use: "Comparisons. is is the same as ==." },
      { name: "[] []=", use: "Index read and write. [] returns a ref." },
      { name: "=", use: "Copy. A plain struct copies field by field." },
      { name: "$", use: "Format a struct as String." },
      { name: "in", use: "Lets for walk a struct." },
      { name: "clean", use: "Runs when the value leaves, or when clean(x) is called." },
    ],
  ),
  note(
    page("language/static", "structs", "Static", "pub fn has no self. Call it with Type::name.", "static"),
    [":: on an instance method is an error. A pub fn called with . is an error."],
  ),
  note(
    page("language/pubvar", "structs", "pub values", "A pub field is one shared value. Read and write it with Type::name.", "pubvar"),
    ["Every instance sees the same Counter::total. pub may only sit inside a struct. A pub value is set before main and before any top-level code runs. Two structs, and a plain variable, can share a pub name: Counter::total and Timer::total stay apart."],
  ),
  note(
    page("language/from", "structs", "from", "from copies fields and methods from another struct.", "from"),
    ["A child can override a parent method. Dropping a child cleans the child first, then the parent. A struct cannot inherit itself. from is a keyword: a variable or a parameter named from is an error. Pick start, or source."],
  ),
  note(
    page("language/spec", "specs", "spec", "A spec is a tagged value. match reads the case.", "spec"),
    [
      "Build a case with Age::ok(21). A case with data needs its values. match may leave a case out; that case does nothing.",
      "sizeof a spec is the tag plus room for the biggest case.",
    ],
  ),
  note(
    page("language/maybe", "specs", "Maybe", "Maybe<T> is some(value) or none(). ? keeps some and falls back on none.", "maybe"),
    ["none() is the first case, so ? uses the fallback. some(value) stays. Map.get returns Maybe<V>."],
  ),
  note(
    page("language/promise", "specs", "Promise", "Promise<T> is pending, ok(value), or fail(text).", "promise"),
    ["File::open, Json::parse, and many I/O calls return Promise. Status is pending, ok(), or fail(text) with no ok payload."],
  ),
  note(
    page("language/template", "templates", "template", "template<T> builds a struct or function for each type. Hold<String> and Hold<i32> are different instances.", "templates"),
    [
      "Box<i32> and Box<i8> are different instances. Call a template fn with twice<i32>(5).",
      "A template needs its type arguments. Too many or too few is an error.",
    ],
  ),
  note(
    page("language/alias", "templates", "Type alias", "type Opt = Maybe<i32> names an existing type.", "alias"),
  ),
  note(
    page("language/mod", "modules", "mod", "mod groups names. Call a member with catalog::titles. The sample stores titles in catalog and prints titles[0].", "mod"),
    [
      "A nested module is ui::color::name(). A member called with . is an error.",
      "A module may be used before it is declared in the same file.",
      "mod holds constants, lists, enums, structs, and functions.",
    ],
  ),
  note(
    page("language/use", "modules", "use", "use pastes another Ura file into this compile. use \"@/core\" loads a package. use \"./helper\" loads a sibling.", "use"),
    [
      "@/name looks in the project @/ links, then ~/.ura/deps. ura install writes those links from ura.lock.",
      "A folder package is name/_.ura. A single file package is name.ura.",
    ],
  ),
  note(
    page("language/link", "modules", "link", "link \"m\" asks the linker for a C library. proto then names the C functions you call.", "link"),
    ["cstd already wraps much of libc and libm. Use link when you call a C library that is not in a Ura package."],
  ),
  {
    ...note(
      bash("language/packages", "packages", "Packages", "A package is a repo. ura install fetches it into ~/.ura/deps. use \"@/core\" loads core.", "ura install core", "install"),
      [
        "ura.lock is written by ura. Keep it in git. Each line is dep name version url.",
        "ura update takes the newest safe version of each package. ura list shows what you have. ura remove json forgets a package.",
        "The versions page lists the tag and commit each repo publishes. The history page lists recent GitHub commits for the compiler and the libraries.",
        "ura init --dep writes a library. @/ is gitignored because it is a set of links into ~/.ura/deps.",
        "Load a library with use \"@/name\". A namespace is called as io::out or test::same. A local value starts with Type::new. A resource starts with Type::open and returns Promise. A facade starts with Type::new(backend), then open. Gpu::open picks the first backend that answers.",
        "Bind a failed open with match. The fail arm calls io::fatal(why) and returns. case ok(got): got keeps the value. A statement match can call io::fatal(why) on the same line as case fail. Work through methods, then drop the value or call close when the status matters.",
      ],
    ),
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
  note(
    page("language/refs", "memory", "References", "&T points at a value. One & only.", "refs"),
    [
      "Pass &u into a &User parameter to change the original. p1 = &p2 rebinds the ref. p1 = p2 copies the value.",
      "A ref to a literal or to a different type is an error. Missing & on a ref argument is an error.",
    ],
  ),
  note(
    page("language/copy", "memory", "Copy", "operator = builds a copy. A plain struct copies field by field.", "copy"),
    [
      "A call result is moved, not copied. A struct with operator clean and no operator = cannot be copied or passed by value.",
      "Reassignment cleans the old value, then copies.",
    ],
  ),
  note(
    page("language/clean", "memory", "clean", "operator clean runs when a value leaves its scope. clean(x) runs it now and clears the slot.", "clean"),
    [
      "Locals clean at the end of the block, in reverse order. return unwinds every scope and keeps the returned local.",
      "operator clean takes one &Struct. A struct with no operator clean calls nothing.",
    ],
  ),
  note(
    page("language/heap", "arena", "Heap", "Heap::arena is a bump allocator. Use it for a batch of short-lived bytes.", "heap"),
    ["Heap::new is a general heap. Array can reserve from a Heap. @heap sends growth to one Heap until @end."],
  ),
  note(
    page("language/enums", "language", "Enums", "An enum is a named set of variants. Match with Enum::variant.", "enums"),
    [
      "Auto values start at 0 and count up. An explicit value resets the counter. Variants may sit on one line, comma-separated.",
      "A variant is not an i32 without a cast. Two enums with the same variant name are different types.",
    ],
  ),
  note(
    page("language/if-macro", "macros", "@if", "@if keeps a branch at compile time. @elif, @else, and @end finish it.", "if-macro"),
    [
      "@if checks os, arch, and has(\"lib\"). os is linux, macos, or windows. arch is x86_64, arm64, and the other compiler names.",
      "A branch that does not match is dropped before parse, so names in that branch are never checked.",
    ],
  ),
  note(
    page("language/heap-macro", "arena", "@heap", "@heap region sends Array and String growth to that Heap until @end.", "heap-macro"),
  ),
  note(
    page("language/pool", "jobs", "Pool", "Pool::thread(n) starts n worker threads. Pool::process(n) forks up to n children.", "pool"),
  ),
  note(
    page("language/run", "jobs", "@run join", "@run on a Pool runs the block as a job. wait() joins it.", "run"),
    ["A job can read locals from the surrounding function. Those captures stay alive until wait()."],
  ),
  note(
    page("language/run-async", "jobs", "@run", "@run on a named Pool starts the job. pool.wait() joins it.", "run-async"),
  ),
  note(
    page("language/run-process", "jobs", "@run process", "Pool::process forks a child for each @run job. wait() joins the children.", "run-process"),
  ),
  note(
    page("language/proto", "c", "proto", "proto declares a C function. Call it from Ura.", "proto"),
    ["proto printf(fmt i8[], ...) i32 is a C variadic. A Ura string passed to i8[] uses the raw bytes."],
  ),
  note(
    page("language/raw", "values", "Raw arrays", "T[] is a raw C array. Prefer Array<T> in new code.", "raw"),
    ["A string literal can fill i8[]. Indexing writes a slot. There is no size field on T[]."],
  ),
  note(
    repo(page("library/core", "library", "core", "use \"@/core\" loads String, Array, Map, Set, Range, Maybe, Promise, Heap, Pool, io, os, fs, net, time, max, and min. ura install core fetches it.", "core"), "core"),
    [
      "core depends on cstd. Mutex, Cond, Thread, File, Socket, and Watch live here too.",
      "There is no math package. libm lives in cstd: cstd::sin, cstd::sqrt, cstd::PI.",
      "fs::list, fs::walk, fs::stamp, and os::self live in core. Stamp watches file times.",
    ],
    [
      { name: "String", use: "Growable text. String::new(\"\") builds empty text." },
      { name: "Array<T>", use: "Growable list. push, index, for in." },
      { name: "Map / Set", use: "Keys and unique values." },
      { name: "Maybe / Promise", use: "some or none. pending, ok, or fail." },
      { name: "io / os / fs", use: "Print, arguments, files, and directories." },
      { name: "Heap / Pool", use: "Arena bytes, threads, and processes." },
    ],
  ),
  note(
    repo(page("library/string", "core", "String", "String is text with a size. upper, find, trim, to<T>(), and + live on it. A later line that starts with a quote joins the string.", "string"), "core"),
    [
      "String::new(\"text\") and String::new(n) build a String. chars() returns i8[]. size and size() are the length.",
      "trim, upper, lower, substr, replace, repeat, reverse, find, contains, startsWith, and endsWith are the usual edits.",
    ],
    [
      { name: "String::new", use: "Build from i8[] or from an i32." },
      { name: "trim / upper", use: "Strip edges, or make a new upper-case String." },
      { name: "find / contains", use: "Search for a substring." },
      { name: "to<T>()", use: "Parse a number from the text." },
      { name: "+ / +=", use: "Join text. += appends in place." },
    ],
  ),
  note(
    repo(page("library/array", "core", "Array", "Array<T> grows. cols Array<String> = [\"id\", \"title\", \"copies\"] builds the list in one line. resize makes room, then index writes a slot.", "array"), "core"),
    ["push, insert, pop, remove, reverse, clear, first, last, and isEmpty are on Array. for name in list walks items by value."],
    [
      { name: "push / pop", use: "Add at the end, or take the last item." },
      { name: "insert / remove", use: "Edit a slot and shift the rest." },
      { name: "resize", use: "Set the length. New slots start at zero." },
      { name: "size / isEmpty", use: "Length, or whether the list is empty." },
    ],
  ),
  note(
    repo(page("library/map", "core", "Map", "Map<K, V> stores keys. ages[\"ada\"] = 36 writes a key. size(), contains(), keys(), and order() are methods. get returns Maybe<V>.", "map"), "core"),
    ["Map::new() builds an empty map. size(), contains(), remove(), keys(), order(), and clear() are methods. keys() is sorted. order() is insertion order. Keys need operator < and ==."],
    [
      { name: "[] / []=", use: "Read a key, or write a key. get returns Maybe<V>." },
      { name: "contains() / remove()", use: "Test a key, or drop it." },
      { name: "keys() / order() / size()", use: "Sorted keys, insertion order, and how many entries." },
    ],
  ),
  note(
    repo(page("library/set", "core", "Set", "Set<T> keeps unique values. add twice still counts once.", "set"), "core"),
    ["Set::new() builds an empty set. contains, remove, size, clear, and isEmpty live on Set."],
  ),
  note(
    repo(page("library/range", "core", "Range", "Range::new(start, stop) walks start up to stop.", "range"), "core"),
    ["The stop value is exclusive. Range::new(1, 5) yields 1, 2, 3, 4. A step argument walks by more than one."],
  ),
  note(
    repo(page("library/io", "core", "io", "io::out writes stdout. io::err writes stderr. io::cyan and io::reset color a terminal.", "io"), "core"),
    ["io::info and io::warn write a labeled line. io::readline reads one line from stdin."],
  ),
  note(
    repo(page("library/heap", "core", "Heap", "Heap::arena allocates. Array can reserve from a Heap.", "heap"), "core"),
  ),
  note(
    repo(page("library/pool", "core", "Pool", "Pool::thread holds worker threads. Pool::process forks children. @run submits a job to either.", "pool"), "core"),
  ),
  note(
    repo(page("library/os", "core", "os", "os::argc is the argument count. os::argv holds the arguments. os::self is this program's path.", "os"), "core"),
    ["os::cpuCount is the processor count. os::cwd is the current directory. os::args() rebuilds argv as Array<String>. os::self is the running binary path."],
  ),
  note(
    repo(page("library/cstd", "library", "cstd", "ura install cstd. C calls live in mod cstd. dprintf writes to a file descriptor. 1 is stdout. C d_name stays the first name byte. Ura builds a String from those name bytes. A Ura String cannot overlay Linux dirent.", "cstd"), "cstd"),
    ["malloc, free, memcpy, and the libm names such as sqrt and sin live in cstd. Keep the C names as they are.", "direntName returns i8[]. String::new copies those bytes. The C field is not a String."],
  ),
  note(
    repo(page("library/fs", "core", "fs", "File opens paths. Directory work lives in mod fs: mkdir, list, walk, stamp, join, and remove.", "fs"), "core"),
    [
      "File::open reads. File::create creates. File::append opens for append. read, readfull, write, and close live on File.",
      "fs::list names one folder. fs::walk lists files under a folder. fs::join, fs::dirName, and fs::baseName edit a path. fs::stamp reads the file time. Stamp::new watches a list of paths; changed() is true after a write.",
      "fs::isFile, fs::isDir, and fs::rename are the other directory calls. Stat::new reads size and kind. os::self is this program's path.",
    ],
  ),
  note(
    repo({
      ...page("library/graphics", "library", "graphics", "ura install graphics. Pick one backend: use \"@/graphics\" (SDL2 default), use \"@/graphics/raylib\", or use \"@/graphics/opengl\". The sample below uses the SDL2 default. Needs the matching native library from the package Makefile, and a display. LEFT and RIGHT move the paddle. ESC closes.", "graphics"),
      run: false,
      files: ["graphics.ura", "vec.ura", "rect.ura", "paint.ura", "paddle.ura", "ball.ura"].map((file) => ({
        file,
        code: read(path.join(docsDir, file)),
      })),
    }, "graphics"),
    ["Window::open opens a window. poll reads Event. Color::new builds a pixel color. Vec and Rect use operator +, -, +=, and ==. Rect::hits tests overlap. The sample draws a paddle and a ball.", "Event.key names every letter A to Z, the digits NUM_0 to NUM_9, the arrows, SPACE ENTER TAB BACKSPACE ESCAPE, and CTRL SHIFT ALT. SDL repeats KEY_DOWN while a key is held: keep your own held table when one press must act once."],
  ),
  note(
    repo(show("library/http", "library", "http", "ura install http. Http::new() builds a server. A route returns Http::Response. Status helpers return the reply. json(String) on status 400 or higher becomes {error}. A Json body can keep {detail}.", "http"), "http"),
    [
      "Write type Req = Http::Request and type Res = Http::Response in your file. Handlers can then use Req and Res.",
      "app.get and app.post register a route. app.listen(port) serves until the process stops.",
      "Res::ok().json() writes {\"ok\":true}. Res::notFound().json(\"no route\") writes {\"error\":\"no route\"}.",
      "Res::invalid writes {detail} because the reader looks for detail.",
      "ok().text and ok().html write plain text and HTML. json(doc) writes a JSON value.",
      "Http::Client::tcp calls the server. client.get(path) returns the reply.",
      "HTTPS uses Http::Client::tls(host, 443). The client keeps cookies and follows redirects. client.follow(False) stops that. client.download(path, dest) writes the body to a file.",
      "req.param reads a path slot. req.query reads a query name. req.doc reads a JSON object body. req.parts() and req.part(name) read a multipart upload.",
      "crypt::hashBcrypt and crypt::checkBcrypt hash a password. crypt::fernetSeal and crypt::fernetOpen keep a saved secret.",
    ],
    [
      { name: "Http::new", use: "Build a server." },
      { name: "Http::Request", use: "The incoming request: path, headers, body, params." },
      { name: "Http::Response", use: "The reply. ok, created, notFound, then text, html, or json." },
      { name: "json()", use: "{\"ok\":true} on success. json(text) is {\"error\":text} from 400 up." },
      { name: "Http::Client", use: "TCP, TLS, Unix socket, or an open fd." },
    ],
  ),
  note(
    repo(page("library/json", "library", "json", "ura install json. Json::object builds a value. Json::decimal keeps 12.50. encode writes text. Json::parse reads it back.", "json"), "json"),
    [
      "Json::array, Json::text, Json::num, Json::decimal, Json::flag, and Json::nil build values. put writes a key. add appends to an array.",
      "field, textAt, numAt, has, asText, asNum, asFlag, asDigits, and asString read a value. asString turns any value into text. asDigits keeps the fraction.",
    ],
  ),
  note(
    repo(page("library/term", "library", "term", "ura install term. term::banner draws a short boot mark. term::ok, info, warn, and fail print a timestamped [ok], [info], [warn], or [error] line. term::hit prints an HTTP request.", "term"), "term"),
    ["term::banner draws the boot mark. term::ok, info, warn, and fail write one timestamped status line. term::kv writes a name and a value. term::hit writes an HTTP line. Colour comes from io."],
    [
      { name: "term::banner", use: "Short boot mark, then the title." },
      { name: "term::ok", use: "Timestamped [ok] line. info, warn, and fail match." },
      { name: "term::hit", use: "HTTP code, method, path, and time." },
    ],
  ),
  note(
    repo(page("library/db", "library", "db", "ura install db. Db::new picks SQLite or Postgres. open starts it. close ends it.", "db"), "db"),
    ["Query builds select, insert, and the other commands. App code should use db rather than a driver directly."],
  ),
  note(
    repo(page("library/sqlite", "library", "sqlite", "ura install sqlite. Sqlite::open is the driver. App code should use db.", "sqlite"), "sqlite"),
    ["Sqlite::open takes a path or \":memory:\". exec runs SQL. query returns rows. close ends the connection. App code should use db. A file path keeps writes and reads on the same database."],
    [
      { name: "Sqlite::open", use: "Open a file or an in-memory database." },
      { name: "exec / query", use: "Run SQL, or read rows." },
      { name: "close", use: "Close the driver." },
    ],
  ),
  note(
    repo(page("library/postgres", "library", "postgres", "ura install postgres. Postgres::open is the driver. App code should use db. Login holds host, port, user, and name.", "postgres"), "postgres"),
    [
      "Login holds host, port, user, password, and name. Postgres::open returns Promise<Postgres>. exec, query, and close live on the connection.",
      "addUser creates a role. addDatabase creates a database when it is missing. listen, unlisten, notify, and notice talk LISTEN/NOTIFY. Cell text keeps the Postgres byte length.",
    ],
    [
      { name: "Postgres::open", use: "Connect with a Login value." },
      { name: "exec / query", use: "Run SQL, or read rows." },
      { name: "close", use: "Close the driver." },
    ],
  ),
  note(
    repo(page("library/clickhouse", "library", "clickhouse", "ura install clickhouse. Clickhouse::open is the driver. It talks to ClickHouse over HTTP on port 8123. ORM does not open ClickHouse.", "clickhouse"), "clickhouse"),
    ["Login holds host, port, user, password, name, and timeout. port 0 means 8123. An empty name means default. Clickhouse::open returns Promise<Clickhouse>. exec, query, and close live on the connection."],
    [
      { name: "Clickhouse::open", use: "Connect with a Login value." },
      { name: "exec / query", use: "Run SQL, or read rows." },
      { name: "close", use: "Close the driver." },
    ],
  ),
  note(
    repo(page("library/orm", "library", "orm", "ura install orm. App code calls ORM. Table::named starts a table. col can chain. insert writes a row. count() reads how many rows. ORM does not open ClickHouse.", "orm"), "orm"),
    ["Orm::new takes Driver::SQLITE or Driver::POSTGRES. Table::named starts a table. col adds a column and returns the table, so calls can chain. add registers a table. migrate creates it. insert writes a row. all reads rows. count() is zero when the table is empty. :memory: keeps migrate and insert on the same SQLite store."],
    [
      { name: "Orm::new", use: "Pick the driver." },
      { name: "open / migrate", use: "Open the database, then create tables." },
      { name: "insert / all / count", use: "Write a row, read every row, or count them." },
    ],
  ),
  note(
    repo(page("library/csv", "library", "csv", "ura install csv. csv::parse reads a header and rows. The header picks ; or ,. csv::number and csv::date read French cells.", "csv"), "csv"),
    [
      "csv::parse returns Promise<Table>. cell(row, name) matches the header without case. csv::read decodes UTF-8 or Latin-1, then parses.",
      "csv::number turns 12,50 into 12.50. csv::date turns 23/1/26 into 2026-01-23. csv::datetime writes YYYY-MM-DD HH:MM:SS.",
    ],
    [
      { name: "csv::parse", use: "Read CSV text into a Table. Delimiter comes from the header." },
      { name: "table.cell", use: "Read a column by name." },
      { name: "csv::number / date", use: "French number text with a dot, or YYYY-MM-DD." },
    ],
  ),
  note(
    repo(page("library/docker", "library", "docker", "ura install docker. Fill a Docker::Container, bind a host, mount a volume, start it, exec a command, then stop. A named container that already exists is started again.", "docker"), "docker"),
    ["Docker::Container::new builds a container. image, name, bind, port, volume, env, and cmd set the run. start, ready, exec, and stop talk to the Docker engine."],
    [
      { name: "bind / port / volume", use: "Publish on a host address, map a TCP port, or mount a named volume." },
      { name: "start / stop", use: "Create and run, start a named container again, or stop it." },
      { name: "exec", use: "Run a command inside and read stdout." },
    ],
  ),
  note(
    repo(page("library/llvm", "library", "llvm", "ura install llvm. LLVM::new builds a module. print writes the IR.", "llvm"), "llvm"),
    ["LLVM::new names a module. int, func, and block build types and functions. at sets the insert point. ret writes a return. print returns the IR text."],
  ),
  note(
    repo({ ...page("library/vulkan", "library", "vulkan", "ura install vulkan. Vulkan::open returns the first device. name() is the GPU name. Needs the Vulkan library.", "vulkan"), run: false }, "vulkan"),
    ["Vulkan::open returns Promise of the first device. name() reads the GPU name."],
  ),
  note(
    repo({ ...page("library/opencl", "library", "opencl", "ura install opencl. OpenCL::open needs an OpenCL platform. This machine reports: opencl: no platform.", "opencl"), run: false }, "opencl"),
    ["OpenCL::open returns Promise of the first device. name() reads the device name."],
  ),
  note(
    repo({ ...page("library/cuda", "library", "cuda", "ura install cuda. Cuda::open needs the C library libcuda. This machine reports that the Ura package is installed, that libcuda is missing, and the command make -C with the full package path.", "cuda"), run: false }, "cuda"),
    ["Cuda::open returns Promise of the first device. name() reads the GPU name."],
  ),
  note(
    repo({ ...page("library/gpu", "library", "gpu", "ura install gpu. Gpu::open tries Vulkan, then OpenCL, then CUDA. Here Vulkan answers first.", "gpu"), run: false }, "gpu"),
    ["Gpu::open walks Vulkan, then OpenCL, then CUDA. name() reads the device that answered."],
  ),
  note(
    repo(page("library/mongo", "library", "mongo", "ura install mongo. Mongo::open takes a URI and a database name. Documents go in and out as JSON.", "mongo"), "mongo"),
    ["Mongo::open takes a URI and a database name. find and insert take a collection. Documents are JSON. close ends the client."],
    [
      { name: "Mongo::open", use: "Connect to a URI and a database name." },
      { name: "find / insert", use: "Read or write JSON documents." },
      { name: "close", use: "Close the client." },
    ],
  ),
  note(
    repo(page("library/ai", "library", "ai", "ura install ai. Ai::new picks Ollama or llama. open starts that backend. ask sends one user turn. Here Ollama answers.", "ai"), "ai"),
    ["Ai::new takes Ai::Backend::OLLAMA or Ai::Backend::LLAMA. Ollama open takes host, port, and model. Llama open takes a GGUF path and returns Promise. system sets the system prompt. ask sends one user turn and returns Promise<String>."],
    [
      { name: "Ai::new", use: "Pick the Ollama or llama backend." },
      { name: "mind.open", use: "Start Ollama with host, port, and model, or load a GGUF path." },
      { name: "ask / chat", use: "Send one user turn, or a list of turns." },
    ],
  ),
  note(
    repo(page("library/llama", "library", "llama", "ura install llama. Llama::open loads a GGUF file. This machine reports: llama: model failed.", "llama"), "llama"),
    ["Llama::open takes a GGUF path. ask sends a prompt and a token count. close frees the model."],
  ),
  note(
    repo(page("library/test", "library", "test", "ura install test. Each check prints one line: ok, fail or skip. test::finish prints the totals.", "test"), "test"),
    ["test::check takes a bool. test::same compares two strings, numbers or bools and prints both when they differ. test::holds and test::lacks look for a part in a body. test::serve starts a server and waits for its port; test::talk sends it exact bytes. finish prints the totals and returns 1 when anything failed."],
    [
      { name: "test::same", use: "Compare got and want: String, i64 or bool." },
      { name: "test::check", use: "Pass when the bool is true." },
      { name: "test::holds / lacks", use: "Check that body contains, or does not contain, part." },
      { name: "test::status", use: "Pass when a Status is ok." },
      { name: "test::group / skip", use: "Print a heading, or count a check that could not run." },
      { name: "test::serve / stop", use: "Start a command, wait for its port, then stop it." },
      { name: "test::talk", use: "Send exact bytes to a port and read the answer." },
      { name: "test::bail", use: "Fail and end the run." },
      { name: "test::finish", use: "Print totals and return 0 or 1." },
    ],
  ),
  {
    slug: "language/values",
    kicker: "language",
    title: "Values",
    text: "Types, names, casts, logic, bits, sizeof, $\"...\" format, operator $, and raw arrays.",
  },
  {
    slug: "language/control",
    kicker: "language",
    title: "Control",
    text: "if, while, for, break, match, and assert choose a path, repeat a block, or stop.",
  },
  {
    slug: "language/functions",
    kicker: "language",
    title: "Functions",
    text: "A function names its work. return, polymorphism, nested functions, function values, Caller, and ...args packs belong here.",
  },
  {
    slug: "language/structs",
    kicker: "language",
    title: "Structs",
    text: "A struct holds fields. A literal { x: 1, y: 2 } fills it with no cast. Unpack, methods, operators, static calls, pub values, and from sit on it.",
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
    text: "A mod groups names. use loads another file or a package. link asks for a C library.",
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
    text: "@if keeps a branch at compile time. It checks os, arch, and has(\"lib\").",
  },
  {
    slug: "language/c",
    kicker: "language",
    title: "C",
    text: "proto declares a C function. Call it from Ura.",
  },
  bash(
    "tooling/cli",
    "tooling",
    "CLI",
    "",
    [
      "# build",
      "ura main.ura                        # write ./main",
      "ura main.ura math.ura               # more files, one program",
      "./main                              # run the binary",
      "ura tests                           # compile tests/_.ura",
      "",
      "# run",
      "ura run main.ura                    # compile, then run",
      "ura run main.ura -- a b             # pass a b to the program",
      "ura run main.ura -live              # restart when a .ura file changes",
      "",
      "# project",
      "ura init hello                      # new program",
      "ura init --dep shapes               # new library named shapes, also -dep",
      "ura init --backend api              # new HTTP backend, also -backend",
      "ura init --agent                    # copy the agent guides, also -agent",
      "",
      "# packages",
      "ura install                         # fetch packages in ura.lock",
      "ura install json                    # add github.com/uranest/json",
      "ura install json ./my/json 1.2.0    # another place, and a version",
      "ura update                          # newest safe package versions",
      "ura list                            # show installed packages",
      "ura remove json                     # drop a package",
      "ura upgrade                         # replace this ura with the latest release",
      "",
      "# more",
      "ura -help                           # this list, also --help and -h",
      "ura -version                        # ura and LLVM versions, also --version and -v",
    ].join("\n"),
    "cli",
  ),
  bash(
    "tooling/flags",
    "tooling",
    "Flags",
    "",
    [
      "# - and -- are the same flag",
      "ura main.ura -O              # optimize, same as -O2",
      "ura main.ura -O0             # no optimize, fast compile",
      "ura main.ura -O1             # light optimize",
      "ura main.ura -O2             # default once -O is passed",
      "ura main.ura -O3             # heavier optimize",
      "ura main.ura -Os             # smaller binary",
      "ura main.ura -Oz             # smallest binary",
      "ura main.ura -san            # ASan and UBSan, crash prints file and line",
      "ura main.ura -o hello        # write ./hello",
      "",
      "# dumps print one stage, then stop",
      "ura main.ura -tokens         # print the token stream",
      "ura main.ura -ast            # print the analyzed syntax tree",
      "ura main.ura -ucg            # print ucg, the IR before LLVM",
      "ura main.ura -ll             # print LLVM IR",
      "ura main.ura -oast           # save that tree as main.ast",
      "ura main.ura -oucg           # save that IR as main.ucg",
      "ura main.ura -oll            # save that LLVM IR as main.ll",
    ].join("\n"),
    "flags",
  ),
  ...examplePages(),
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

const site = process.env.SITE_URL || "http://127.0.0.1:4321";
const urls = ["/", "/docs", "/versions", "/history", ...pages.map((item) => `/docs/${item.slug}`)];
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
