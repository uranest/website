export const PAGES = [
  {
    "slug": "start/intro",
    "kicker": "start",
    "title": "Introduction",
    "text": "Ura is compiled and statically typed. Indentation replaces braces. The compiler is C and emits machine code through LLVM 12.",
    "code": "use \"@/core\"  // String, Array, io\n\nfn main() i32:  // entry, 0 means success\n    // write text\n    io::out(\"hello, ura\\n\")\n    return 0\n",
    "output": "hello, ura",
    "label": "hello.ura",
    "lang": "ura"
  },
  {
    "slug": "start/install",
    "kicker": "start",
    "title": "Installation",
    "text": "The curl line downloads the release binary and adds ~/.local/bin to PATH. Source build needs git, clang, LLVM 12, Lua, and make.",
    "code": "",
    "label": "install",
    "lang": "bash"
  },
  {
    "slug": "start/hello",
    "kicker": "start",
    "title": "Hello",
    "text": "A program is a file with fn main() i32. io::out writes text. return 0 means success.",
    "code": "use \"@/core\"  // String, Array, io\n\nfn main() i32:  // entry, 0 means success\n    // write text\n    io::out(\"hello, ura\\n\")\n    return 0\n",
    "output": "hello, ura",
    "label": "hello.ura",
    "lang": "ura"
  },
  {
    "slug": "start/projects",
    "kicker": "start",
    "title": "Projects",
    "text": "ura init writes a project. ura install fetches packages from ura.lock. ura run builds and runs.",
    "code": "ura init hello && cd hello\nura install\nura run",
    "label": "project",
    "lang": "bash"
  },
  {
    "slug": "language/types",
    "kicker": "values",
    "title": "Types",
    "text": "Values have types. i32, bool, char, and f32 are built in. String comes from core.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    n i32 = 3          // whole number\n    ok bool = True     // true or false\n    ch char = 'U'      // one character\n    x f32 = 1.5        // decimal\n    // {n} writes the value into the text\n    io::out($\"{n} {ok} {ch} {x}\\n\")\n    return 0\n",
    "output": "3 True U 1.500000",
    "label": "types.ura",
    "lang": "ura"
  },
  {
    "slug": "language/variables",
    "kicker": "values",
    "title": "Variables",
    "text": "Declare with a type, then a name. += updates a number in place.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    workers i32 = 10   // i32 is a 32-bit integer\n    wage i32 = 100\n    total i32 = workers * wage\n    total += 50\n    // $\"...\" interpolates a value\n    io::out($\"payroll: {total}\\n\")\n    return 0\n",
    "output": "payroll: 1050",
    "label": "variables.ura",
    "lang": "ura"
  },
  {
    "slug": "language/casts",
    "kicker": "values",
    "title": "Casts",
    "text": "as converts a value. Only lossless integer widening is implicit.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    n i32 = 7\n    x f64 = n as f64  // as converts the type\n    io::out($\"{x}\\n\")\n    return 0\n",
    "output": "7.000000",
    "label": "casts.ura",
    "lang": "ura"
  },
  {
    "slug": "language/format",
    "kicker": "values",
    "title": "Format strings",
    "text": "$\"...\" writes values into text. {name} reads a variable.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    name String = \"ada\"\n    n i32 = 7\n    // $\"...\" writes a value into the text\n    io::out($\"{name} {n}\\n\")\n    return 0\n",
    "output": "ada 7",
    "label": "format.ura",
    "lang": "ura"
  },
  {
    "slug": "language/if",
    "kicker": "control",
    "title": "if",
    "text": "if and else pick a path. The condition is a bool.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    ready bool = True  // True or False\n    if ready:          // if / else pick a path\n        io::out(\"open\\n\")\n    else:\n        io::out(\"closed\\n\")\n    return 0\n",
    "output": "open",
    "label": "if.ura",
    "lang": "ura"
  },
  {
    "slug": "language/while",
    "kicker": "control",
    "title": "while",
    "text": "while repeats a block while the condition stays true.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    n i32 = 0\n    while n < 3:  // repeat while true\n        io::out($\"{n}\\n\")\n        n += 1\n    return 0\n",
    "output": "0\n1\n2",
    "label": "while.ura",
    "lang": "ura"
  },
  {
    "slug": "language/for",
    "kicker": "control",
    "title": "for",
    "text": "for walks a Range, an Array, or a struct with operator in.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    // 1 inclusive, 4 exclusive\n    for n in Range::create(1, 4):\n        io::out($\"{n}\\n\")\n    return 0\n",
    "output": "1\n2\n3",
    "label": "for.ura",
    "lang": "ura"
  },
  {
    "slug": "language/match",
    "kicker": "control",
    "title": "match",
    "text": "match picks a case. default runs when nothing else matches.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    n i32 = 2\n    match n:  // pick one case\n        case 1:\n            io::out(\"one\\n\")\n        case 2:\n            io::out(\"two\\n\")\n        default:  // when no case matches\n            io::out(\"other\\n\")\n    return 0\n",
    "output": "two",
    "label": "match.ura",
    "lang": "ura"
  },
  {
    "slug": "language/fn",
    "kicker": "functions",
    "title": "fn",
    "text": "A function names its parameters and return type. Call it by name.",
    "code": "use \"@/core\"\n\nfn add(a i32, b i32) i32:  // params, then return type\n    return a + b\n\nfn main() i32:\n    io::out($\"{add(2, 3)}\\n\")\n    return 0\n",
    "output": "5",
    "label": "fn.ura",
    "lang": "ura"
  },
  {
    "slug": "language/nested",
    "kicker": "functions",
    "title": "Nested fn",
    "text": "A function can sit inside another function.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    fn twice(n i32) i32:  // lives inside main\n        return n * 2\n    io::out($\"{twice(4)}\\n\")\n    return 0\n",
    "output": "8",
    "label": "nested.ura",
    "lang": "ura"
  },
  {
    "slug": "language/fn-values",
    "kicker": "functions",
    "title": "Fn values",
    "text": "fn(i32) i32 is a function type. Pass a function and call it.",
    "code": "use \"@/core\"\n\nfn square(x i32) i32:\n    return x * x\n\nfn apply(f fn(i32) i32, x i32) i32:  // f is a function\n    return f(x)\n\nfn main() i32:\n    g fn(i32) i32 = square  // store the function\n    io::out($\"{apply(square, 3)}\\n\")\n    io::out($\"{g(4)}\\n\")\n    return 0\n",
    "output": "9\n16",
    "label": "fn-values.ura",
    "lang": "ura"
  },
  {
    "slug": "language/handlers",
    "kicker": "functions",
    "title": "Trailing handlers",
    "text": "A call can take a trailing block. The block is the last argument.",
    "code": "use \"@/core\"\n\nstruct Req:\n    path String\n\nstruct Res:\n    data String\n    status i32\n\nstruct App:\n    fn get(path String, h fn(&Req) Res):\n        r Req = {path: path}\n        out Res = h(&r)\n        io::out($\"{out.status} {out.data}\\n\")\n\nfn main() i32:\n    app App\n    app.get(\"/hello\", req &Req) Res:  // trailing block\n        return {data: \"hello\", status: 200}\n    return 0\n",
    "output": "200 hello",
    "label": "handlers.ura",
    "lang": "ura"
  },
  {
    "slug": "language/fields",
    "kicker": "structs",
    "title": "Fields",
    "text": "A struct holds named fields. Nested fields use a second dot.",
    "code": "use \"@/core\"\n\nstruct User:  // named fields\n    name  String\n    score i32\n\nfn main() i32:\n    u User\n    u.name = \"ada\"\n    u.score = 42\n    io::out($\"{u.name}: {u.score}\\n\")\n    return 0\n",
    "output": "ada: 42",
    "label": "fields.ura",
    "lang": "ura"
  },
  {
    "slug": "language/methods",
    "kicker": "structs",
    "title": "Methods",
    "text": "A method lives on the struct. self is the receiver.",
    "code": "use \"@/core\"\n\nstruct User:\n    name  String\n    score i32\n\n    fn line():  // method; self is the receiver\n        io::out($\"{self.name}: {self.score}\\n\")\n\nfn main() i32:\n    u User\n    u.name = \"grace\"\n    u.score = 99\n    u.line()\n    return 0\n",
    "output": "grace: 99",
    "label": "methods.ura",
    "lang": "ura"
  },
  {
    "slug": "language/static",
    "kicker": "structs",
    "title": "Static",
    "text": "pub fn has no self. Call it with Type::name.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n\n    pub fn create(x i32, y i32) Point:  // no self\n        return {x: x, y: y}\n\nfn main() i32:\n    p Point = Point::create(2, 3)\n    io::out($\"{p.x} {p.y}\\n\")\n    return 0\n",
    "output": "2 3",
    "label": "static.ura",
    "lang": "ura"
  },
  {
    "slug": "language/from",
    "kicker": "structs",
    "title": "from",
    "text": "from copies fields and methods from another struct.",
    "code": "use \"@/core\"\n\nstruct Box:\n    w i32\n    h i32\n\n    fn area() i32:\n        return self.w * self.h\n\nstruct Label from Box:  // reuses fields and methods\n    title String\n\n    fn show():\n        io::out($\"{self.title}: {self.area()}\\n\")\n\nfn main() i32:\n    b Label\n    b.w = 4\n    b.h = 5\n    b.title = \"panel\"\n    b.show()\n    return 0\n",
    "output": "panel: 20",
    "label": "from.ura",
    "lang": "ura"
  },
  {
    "slug": "language/spec",
    "kicker": "specs",
    "title": "spec",
    "text": "A spec is a tagged value. match reads the case.",
    "code": "use \"@/core\"\n\nspec Age:  // tagged result\n    ok(years i32)\n    too_old()\n    none()\n\nfn report(a Age):\n    match a:  // every case\n        case ok(years):\n            io::out($\"age {years}\\n\")\n        case too_old():\n            io::out(\"rejected\\n\")\n        case none():\n            io::out(\"missing\\n\")\n\nfn main() i32:\n    report(Age::ok(21))\n    report(Age::too_old())\n    report(Age::none())\n    return 0\n",
    "output": "age 21\nrejected\nmissing",
    "label": "spec.ura",
    "lang": "ura"
  },
  {
    "slug": "language/maybe",
    "kicker": "specs",
    "title": "Maybe",
    "text": "Maybe<T> is some(value) or none().",
    "code": "use \"@/core\"\n\nfn main() i32:\n    // some(value) or none()\n    a Maybe<i32> = Maybe<i32>::some(5)\n    match a:\n        case some(n):\n            io::out($\"{n}\\n\")\n        case none():\n            io::out(\"none\\n\")\n    return 0\n",
    "output": "5",
    "label": "maybe.ura",
    "lang": "ura"
  },
  {
    "slug": "language/promise",
    "kicker": "specs",
    "title": "Promise",
    "text": "Promise<T> is pending, ok(value), or fail(text).",
    "code": "use \"@/core\"\n\nfn main() i32:\n    // pending, ok(value), or fail(text)\n    p Promise<i32> = Promise<i32>::ok(7)\n    match p:\n        case ok(n):\n            io::out($\"{n}\\n\")\n        case fail(text):\n            io::out(text.chars())\n        case pending():\n            io::out(\"wait\\n\")\n    return 0\n",
    "output": "7",
    "label": "promise.ura",
    "lang": "ura"
  },
  {
    "slug": "language/template",
    "kicker": "templates",
    "title": "template",
    "text": "template<T> builds a struct or function for each type.",
    "code": "use \"@/core\"\n\ntemplate<T>:  // one Box per type\n    struct Box:\n        value T\n\nfn main() i32:\n    b Box<i32>\n    b.value = 7\n    io::out($\"{b.value}\\n\")\n    return 0\n",
    "output": "7",
    "label": "templates.ura",
    "lang": "ura"
  },
  {
    "slug": "language/alias",
    "kicker": "templates",
    "title": "Type alias",
    "text": "type Opt = Maybe<i32> names an existing type.",
    "code": "use \"@/core\"\n\ntype Opt = Maybe<i32>  // a new name for a type\n\nfn main() i32:\n    a Opt = Opt::some(5)\n    match a:\n        case some(n):\n            io::out($\"{n}\\n\")\n        case none():\n    return 0\n",
    "output": "5",
    "label": "alias.ura",
    "lang": "ura"
  },
  {
    "slug": "language/mod",
    "kicker": "modules",
    "title": "mod",
    "text": "A mod groups names. Call them with mod::name.",
    "code": "use \"@/core\"\n\nmod mathx:  // names live under mathx::\n    fn twice(n i32) i32:\n        return n * 2\n\nfn main() i32:\n    io::out($\"{mathx::twice(6)}\\n\")\n    return 0\n",
    "output": "12",
    "label": "mod.ura",
    "lang": "ura"
  },
  {
    "slug": "language/packages",
    "kicker": "modules",
    "title": "Packages",
    "text": "use \"@/core\" loads a package from ~/.ura/deps. ura install fetches one.",
    "code": "ura install http",
    "label": "packages",
    "lang": "bash"
  },
  {
    "slug": "language/refs",
    "kicker": "memory",
    "title": "References",
    "text": "&T points at a value. One & only.",
    "code": "use \"@/core\"\n\nstruct User:\n    name  String\n    score i32\n\nfn bump(u &User, add i32):  // &T can change the original\n    u.score += add\n\nfn main() i32:\n    u User\n    u.name = \"ada\"\n    u.score = 40\n    bump(&u, 2)\n    io::out($\"{u.name}: {u.score}\\n\")\n    return 0\n",
    "output": "ada: 42",
    "label": "refs.ura",
    "lang": "ura"
  },
  {
    "slug": "language/copy",
    "kicker": "memory",
    "title": "Copy",
    "text": "operator = builds a copy. A plain struct copies field by field.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n    tag i32\n\noperator =(dst &Point, src &Point):  // runs on copy\n    dst.x = src.x\n    dst.y = src.y\n    dst.tag = 99\n\nfn main() i32:\n    a Point\n    a.x = 3\n    a.y = 4\n    a.tag = 1\n\n    b Point = a\n    io::out($\"{b.x} {b.y} {b.tag}\\n\")\n    return 0\n",
    "output": "3 4 99",
    "label": "copy.ura",
    "lang": "ura"
  },
  {
    "slug": "language/clean",
    "kicker": "memory",
    "title": "clean",
    "text": "operator clean runs when a value leaves its scope.",
    "code": "use \"@/core\"\n\nstruct Note:\n    n i32\n\noperator clean (note &Note):  // runs when note leaves\n    io::out($\"clean {note.n}\\n\")\n\nfn main() i32:\n    a Note\n    a.n = 3\n    return 0\n",
    "output": "clean 3",
    "label": "clean.ura",
    "lang": "ura"
  },
  {
    "slug": "language/heap",
    "kicker": "memory",
    "title": "Heap",
    "text": "Heap::arena gives a bump allocator.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    a Heap = Heap::arena(64)  // bump allocator\n    p i8[] = a.alloc(3)       // 3 bytes from a\n    p[0] = ('A' as i8)\n    p[1] = ('B' as i8)\n    p[2] = 0 as i8\n    io::out($\"{p}\\n\")\n    return 0\n",
    "output": "AB",
    "label": "heap.ura",
    "lang": "ura"
  },
  {
    "slug": "language/operators",
    "kicker": "language",
    "title": "Operators",
    "text": "A struct can define +, ==, [], and other operators.",
    "code": "use \"@/core\"\n\nstruct Vec:\n    x i32\n    y i32\n\noperator + (a &Vec, b &Vec) Vec:  // a + b calls this\n    return {x: a.x + b.x, y: a.y + b.y}\n\nfn main() i32:\n    a Vec = {x: 1, y: 2}\n    b Vec = {x: 3, y: 4}\n    c Vec = a + b\n    io::out($\"{c.x} {c.y}\\n\")\n    return 0\n",
    "output": "4 6",
    "label": "operators.ura",
    "lang": "ura"
  },
  {
    "slug": "language/enums",
    "kicker": "language",
    "title": "Enums",
    "text": "An enum is a named set of variants. Match with Enum::variant.",
    "code": "use \"@/core\"\n\nenum Color:  // named variants\n    red\n    green\n    blue\n\nfn main() i32:\n    c Color = Color::green\n    match c:\n        case Color::red:\n            io::out(\"red\\n\")\n        case Color::green:\n            io::out(\"green\\n\")\n        case Color::blue:\n            io::out(\"blue\\n\")\n    return 0\n",
    "output": "green",
    "label": "enums.ura",
    "lang": "ura"
  },
  {
    "slug": "language/if-macro",
    "kicker": "macros",
    "title": "@if",
    "text": "@if keeps a branch at compile time. @end closes it.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    // kept only when this matches at compile time\n    @if os == \"linux\":\n        io::out(\"linux\\n\")\n    @elif os == \"macos\":\n        io::out(\"macos\\n\")\n    @elif os == \"windows\":\n        io::out(\"windows\\n\")\n    @else:\n        io::out(\"other\\n\")\n    @end\n    return 0\n",
    "output": "linux",
    "label": "if-macro.ura",
    "lang": "ura"
  },
  {
    "slug": "language/heap-macro",
    "kicker": "macros",
    "title": "@heap",
    "text": "@heap region uses that Heap until @end.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    a Heap = Heap::arena()\n    @heap a:  // Array below uses this Heap\n    xs Array<i32>\n    xs.push(7)\n    io::out($\"{xs.size()}\\n\")\n    @end\n    return 0\n",
    "output": "1",
    "label": "heap-macro.ura",
    "lang": "ura"
  },
  {
    "slug": "language/run",
    "kicker": "macros",
    "title": "@run",
    "text": "@run pool runs the block as a job on that Pool.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    pool Pool = Pool::sync(2)\n    @run pool:  // the block runs on pool\n    io::out(\"one\\n\")\n    @end\n    io::out(\"two\\n\")\n    return 0\n",
    "output": "one\ntwo",
    "label": "run.ura",
    "lang": "ura"
  },
  {
    "slug": "language/proto",
    "kicker": "c",
    "title": "proto",
    "text": "proto declares a C function. Call it from Ura.",
    "code": "proto puts(text i8[]) i32  // C function, no body\n\nfn main() i32:\n    puts(\"from C\\n\")\n    return 0\n",
    "output": "from C\n",
    "label": "proto.ura",
    "lang": "ura"
  },
  {
    "slug": "language/raw",
    "kicker": "c",
    "title": "Raw arrays",
    "text": "T[] is a raw C array. Prefer Array<T> in new code.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    xs i32[] = [4, 5, 6]  // raw C array\n    io::out($\"{xs[1]}\\n\")\n    return 0\n",
    "output": "5",
    "label": "raw.ura",
    "lang": "ura"
  },
  {
    "slug": "library/core",
    "kicker": "library",
    "title": "core",
    "text": "use \"@/core\" loads String, Array, Range, Maybe, Promise, Heap, Pool, io, and os. ura install core fetches it.",
    "code": "use \"@/core\"  // String, Array, io\n\nfn main() i32:\n    io::out(\"core is loaded\\n\")  // core writes stdout\n    return 0\n",
    "output": "core is loaded",
    "label": "core.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/string",
    "kicker": "core",
    "title": "String",
    "text": "String is text with a size. upper, find, trim, and + live on it.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    s String = String::create(\"Ura\")  // owned text\n    io::out($\"{s.upper()}\\n\")  // upper returns a String\n    io::out($\"{s.size()}\\n\")\n    return 0\n",
    "output": "URA\n3",
    "label": "string.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/array",
    "kicker": "core",
    "title": "Array",
    "text": "Array<T> grows. Index from 0. size() is the length.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    // growable list, index from 0\n    scores Array<i32> = [10, 20, 30]\n    io::out($\"first: {scores[0]}\\n\")\n    io::out($\"last:  {scores[2]}\\n\")\n    io::out($\"count: {scores.size()}\\n\")\n    return 0\n",
    "output": "first: 10\nlast:  30\ncount: 3",
    "label": "array.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/range",
    "kicker": "core",
    "title": "Range",
    "text": "Range::create(start, stop) walks start up to stop.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    // 1 inclusive, 5 exclusive\n    for i in Range::create(1, 5):\n        io::out($\"slot {i}\\n\")\n    return 0\n",
    "output": "slot 1\nslot 2\nslot 3\nslot 4",
    "label": "range.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/io",
    "kicker": "core",
    "title": "io",
    "text": "io::out writes stdout. io::cyan and friends color a terminal.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    // cyan and reset are color codes\n    io::out($\"{io::cyan}ura{io::reset}\\n\")\n    return 0\n",
    "output": "\u001b[36mura\u001b[0m",
    "label": "io.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/heap",
    "kicker": "core",
    "title": "Heap",
    "text": "Heap::arena allocates. Array can reserve from a Heap.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    a Heap = Heap::arena(64)  // bump allocator\n    p i8[] = a.alloc(3)       // 3 bytes from a\n    p[0] = ('A' as i8)\n    p[1] = ('B' as i8)\n    p[2] = 0 as i8\n    io::out($\"{p}\\n\")\n    return 0\n",
    "output": "AB",
    "label": "heap.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/pool",
    "kicker": "core",
    "title": "Pool",
    "text": "Pool::async and Pool::sync hold worker threads for @run.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    a Pool = Pool::async(4)  // 4 workers\n    s Pool = Pool::sync(2)   // waits for jobs\n    io::out($\"a={a.size()} s={s.size()}\\n\")\n    return 0\n",
    "output": "a=4 s=2",
    "label": "pool.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/os",
    "kicker": "core",
    "title": "os",
    "text": "os::argc is the argument count. os::argv holds the arguments.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    // argc is how many arguments\n    io::out($\"{os::argc}\\n\")\n    return 0\n",
    "output": "1",
    "label": "os.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/cstd",
    "kicker": "library",
    "title": "cstd",
    "text": "ura install cstd. C calls live in mod cstd. dprintf writes to a file descriptor. 1 is stdout.",
    "code": "use \"@/cstd\"  // C calls live in mod cstd\n\nfn main() i32:\n    // fd 1 is stdout\n    cstd::dprintf(1, \"hello from cstd\\n\")\n    return 0\n",
    "output": "hello from cstd",
    "label": "cstd.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/cstd"
  },
  {
    "slug": "library/math",
    "kicker": "library",
    "title": "math",
    "text": "ura install math. libm calls: sqrt, sin, cos, log. This package does not compile: PI and E are declared as PI f64.",
    "code": "use \"@/core\"\nuse \"@/math\"  // libm: sqrt, sin, cos\n\nfn main() i32:\n    root f64 = math::sqrt(9.0)  // square root\n    io::out($\"{root}\\n\")\n    return 0\n",
    "label": "math.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/math"
  },
  {
    "slug": "library/posix",
    "kicker": "library",
    "title": "posix",
    "text": "ura install posix. Files, net, process, and time. This package does not compile: core has no Status.",
    "code": "use \"@/core\"\nuse \"@/posix\"  // files, net, process, time\n\nfn main() i32:\n    // mkdir returns Status\n    match mkdir(\"notes\"):\n        case ok(_):\n            io::out(\"made notes\\n\")\n        case fail(why):\n            io::err(why.chars())\n            return 1\n    return 0\n",
    "label": "posix.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/posix"
  },
  {
    "slug": "library/graphics",
    "kicker": "library",
    "title": "graphics",
    "text": "ura install graphics. use \"@/graphics\" opens an SDL2 window. Window::create returns a Promise.",
    "code": "use \"@/core\"\nuse \"@/graphics\"  // SDL2 window\n\nfn main() i32:\n    match Window::create(\"ura\", 320, 200):\n        case ok(window):\n            io::out(\"window\\n\")  // the window opened\n        case fail(why):\n            io::err($\"{why}\\n\")\n            return 1\n    return 0\n",
    "output": "window",
    "label": "graphics.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/graphics"
  },
  {
    "slug": "library/http",
    "kicker": "library",
    "title": "http",
    "text": "ura install http. Listen, route, and respond. A trailing block is the handler. This package does not compile: core has no Status.",
    "code": "use \"@/core\"\nuse \"@/http\"\n\nfn main() i32:\n    app Http\n    // trailing block handles GET /\n    app.get(\"/\", req &Request) Response:\n        return Response::status(200).text(\"hi\")\n    match app.listen(8080):\n        case fail(why):\n            io::err(why.chars())\n            return 1\n        case ok(_):\n    return 0\n",
    "label": "http.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/http"
  },
  {
    "slug": "library/db",
    "kicker": "library",
    "title": "db",
    "text": "ura install db. Db::create picks SQLite. This package does not compile: core has no Status and no Strings.",
    "code": "use \"@/core\"\nuse \"@/db\"  // query facade, SQLite today\n\nfn main() i32:\n    db Db = Db::create(Driver::SQLITE)\n    match db.connect(\":memory:\"):\n        case fail(why):\n            io::err(why.chars())\n            return 1\n        case ok(_):\n    db.shutdown()\n    return 0\n",
    "label": "db.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/db"
  },
  {
    "slug": "library/sqlite",
    "kicker": "library",
    "title": "sqlite",
    "text": "ura install sqlite. Sqlite::open is the driver. App code should use db. This package does not compile: core has no Strings.",
    "code": "use \"@/core\"\nuse \"@/sqlite\"  // libsqlite3 driver\n\nfn main() i32:\n    match Sqlite::open(\":memory:\"):\n        case fail(why):\n            io::err(why.chars())\n            return 1\n        case ok(db):\n            io::out(\"sqlite open\\n\")\n    return 0\n",
    "label": "sqlite.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/sqlite"
  },
  {
    "slug": "library/vulkan",
    "kicker": "library",
    "title": "vulkan",
    "text": "ura install vulkan. Vulkan::open returns the first device. name() is the GPU name. Needs the Vulkan library.",
    "code": "use \"@/core\"\nuse \"@/vulkan\"\n\nfn main() i32:\n    match Vulkan::open():  // first Vulkan device\n        case ok(gpu):\n            io::out($\"{gpu.name()}\\n\")\n        case fail(why):\n            io::err($\"{why}\\n\")\n            return 1\n    return 0\n",
    "output": "AMD Radeon RX 6500 (RADV NAVI24)",
    "label": "vulkan.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/vulkan"
  },
  {
    "slug": "library/opencl",
    "kicker": "library",
    "title": "opencl",
    "text": "ura install opencl. OpenCL::open needs an OpenCL platform. This machine reports: opencl: no platform.",
    "code": "use \"@/core\"\nuse \"@/opencl\"\n\nfn main() i32:\n    match OpenCL::open():  // needs an OpenCL platform\n        case ok(gpu):\n            io::out($\"{gpu.name()}\\n\")\n        case fail(why):\n            io::err($\"{why}\\n\")\n            return 1\n    return 0\n",
    "output": "opencl: no platform",
    "label": "opencl.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/opencl"
  },
  {
    "slug": "library/cuda",
    "kicker": "library",
    "title": "cuda",
    "text": "ura install cuda. Cuda::open needs the CUDA library. This machine reports: cuda: library not found.",
    "code": "use \"@/core\"\nuse \"@/cuda\"\n\nfn main() i32:\n    match Cuda::open():  // needs the CUDA library\n        case ok(gpu):\n            io::out($\"{gpu.name()}\\n\")\n        case fail(why):\n            io::err($\"{why}\\n\")\n            return 1\n    return 0\n",
    "output": "cuda: library not found",
    "label": "cuda.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/cuda"
  },
  {
    "slug": "library/gpu",
    "kicker": "library",
    "title": "gpu",
    "text": "ura install gpu. Gpu::open tries Vulkan, then OpenCL, then CUDA. Here Vulkan answers first.",
    "code": "use \"@/core\"\nuse \"@/gpu\"\n\nfn main() i32:\n    // tries Vulkan, then OpenCL, then CUDA\n    match Gpu::open():\n        case ok(gpu):\n            io::out($\"{gpu.name()}\\n\")\n        case fail(why):\n            io::err($\"{why}\\n\")\n            return 1\n    return 0\n",
    "output": "AMD Radeon RX 6500 (RADV NAVI24)",
    "label": "gpu.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/gpu"
  },
  {
    "slug": "language/values",
    "kicker": "language",
    "title": "Values",
    "text": "Types, names, casts, and format strings."
  },
  {
    "slug": "language/control",
    "kicker": "language",
    "title": "Control",
    "text": "if, while, for, and match choose a path or repeat a block."
  },
  {
    "slug": "language/functions",
    "kicker": "language",
    "title": "Functions",
    "text": "A function names its work. Nested functions, function values, and trailing handlers belong here."
  },
  {
    "slug": "language/structs",
    "kicker": "language",
    "title": "Structs",
    "text": "A struct holds fields. Methods, static calls, and from sit on it."
  },
  {
    "slug": "language/specs",
    "kicker": "language",
    "title": "Specs",
    "text": "spec, Maybe, and Promise are tagged values."
  },
  {
    "slug": "language/templates",
    "kicker": "language",
    "title": "Templates",
    "text": "template builds a type for each argument. An alias names a type."
  },
  {
    "slug": "language/modules",
    "kicker": "language",
    "title": "Modules",
    "text": "A mod groups names. A package is a repo that ura install fetches."
  },
  {
    "slug": "language/memory",
    "kicker": "language",
    "title": "Memory",
    "text": "References, copy, clean, and Heap."
  },
  {
    "slug": "language/macros",
    "kicker": "language",
    "title": "Macros",
    "text": "@if, @heap, and @run run at compile time, or as a job on a Pool."
  },
  {
    "slug": "language/c",
    "kicker": "language",
    "title": "C",
    "text": "proto and raw arrays talk to C. Prefer Array in new code."
  },
  {
    "slug": "compiler/compiler",
    "kicker": "compiler",
    "title": "Compiler",
    "text": "ura builds a program. Flags change the compile. Dumps show each step. LLVM 12 makes the machine code."
  },
  {
    "slug": "tooling/cli",
    "kicker": "tooling",
    "title": "CLI",
    "text": "ura builds a program. ura run builds and runs it.",
    "code": "ura main.ura\nura run main.ura",
    "label": "cli",
    "lang": "bash"
  },
  {
    "slug": "tooling/flags",
    "kicker": "tooling",
    "title": "Flags",
    "text": "-O2 optimizes. -san turns on Address and Undefined sanitizers.",
    "code": "ura main.ura -O2\nura main.ura -san",
    "label": "flags",
    "lang": "bash"
  },
  {
    "slug": "tooling/dumps",
    "kicker": "tooling",
    "title": "Dumps",
    "text": "Look inside a compile with -tokens, -ast, -ucg, and -ll.",
    "code": "ura main.ura -tokens\nura main.ura -ast\nura main.ura -ucg\nura main.ura -ll",
    "label": "dumps",
    "lang": "bash"
  },
  {
    "slug": "compiler/pipeline",
    "kicker": "compiler",
    "title": "Pipeline",
    "text": "Source becomes tokens, then the tree, then ucg, then machine code.",
    "code": "ura main.ura -ast\nura main.ura -ucg",
    "label": "pipeline",
    "lang": "bash"
  },
  {
    "slug": "compiler/llvm",
    "kicker": "compiler",
    "title": "LLVM",
    "text": "Ura lowers through ucg, then LLVM 12 with clang.",
    "code": "make dev\nlua config/main.lua build",
    "label": "llvm",
    "lang": "bash"
  }
];
export const HELLO = {
  "files": [
    {
      "file": "hello.ura",
      "code": "use \"@/core\"  // io, String, Array\n\nfn main() i32:  // entry; 0 means success\n    io::out(\"hello, ura\\n\")  // write text\n    return 0\n"
    }
  ],
  "output": "hello, ura"
};
export const WHY = [
  {
    "name": "prime",
    "files": [
      {
        "file": "prime.ura",
        "code": "use \"@/core\"\n\nfn is_prime(n i32) bool:\n    if n < 2:\n        return False\n\n    d i32 = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n\n    return True\n\nfn pad(n i32, width i32) String:\n    out String = String::create(n)\n\n    while out.size < width:\n        out = String::create(\" \") + out\n\n    return out\n\nfn main() i32:\n    count i32 = 0\n    n i32 = 1\n    prev i32 = 0\n\n    io::out(\" n  prime  gap\\n\")\n\n    while count < 25:\n        n += 1\n        if not is_prime(n):\n            continue\n\n        count += 1\n        gap i32 = n - prev\n        ns String = pad(count, 2)\n        ps String = pad(n, 5)\n        gs String = pad(gap, 3)\n        io::out($\"{ns}  {ps}  {gs}\\n\")\n        prev = n\n\n    io::out($\"25th prime: {prev}\\n\")\n    return 0\n"
      }
    ],
    "output": " n  prime  gap\n 1      2    2\n 2      3    1\n 3      5    2\n 4      7    2\n 5     11    4\n 6     13    2\n 7     17    4\n 8     19    2\n 9     23    4\n10     29    6\n11     31    2\n12     37    6\n13     41    4\n14     43    2\n15     47    4\n16     53    6\n17     59    6\n18     61    2\n19     67    6\n20     71    4\n21     73    2\n22     79    6\n23     83    4\n24     89    6\n25     97    8\n25th prime: 97"
  },
  {
    "name": "bank",
    "files": [
      {
        "file": "bank.ura",
        "code": "use \"@/core\"\n\nstruct Account:\n    owner   String\n    balance i32\n    ops     i32\n\n    fn deposit(n i32):\n        self.balance += n\n        self.ops += 1\n\n        io::out($\"  deposit {n}  -> {self.balance}\\n\")\n\n    fn withdraw(n i32) bool:\n        if n > self.balance:\n            io::out($\"  bill {n}  declined  balance {self.balance}\\n\")\n            return False\n\n        self.balance -= n\n        self.ops += 1\n        io::out($\"  bill {n}  paid      balance {self.balance}\\n\")\n        return True\n\nfn pay_all(acc &Account, bills Array<i32>) i32:\n    failed i32 = 0\n\n    for bill in bills:\n        if not acc.withdraw(bill):\n            failed += 1\n\n    return failed\n\nfn main() i32:\n    a Account\n    a.owner = String::create(\"ada\")\n\n    io::out($\"{a.owner} opens\\n\")\n    a.deposit(100)\n    a.deposit(40)\n\n    bills Array<i32> = [30, 50, 40, 10, 25, 15]\n    io::out(\"paying bills\\n\")\n    failed i32 = pay_all(&a, bills)\n\n    io::out($\"{a.owner}: balance {a.balance}, ops {a.ops}, failed {failed}\\n\")\n    return 0\n"
      }
    ],
    "output": "ada opens\n  deposit 100  -> 100\n  deposit 40  -> 140\npaying bills\n  bill 30  paid      balance 110\n  bill 50  paid      balance 60\n  bill 40  paid      balance 20\n  bill 10  paid      balance 10\n  bill 25  declined  balance 10\n  bill 15  declined  balance 10\nada: balance 10, ops 6, failed 2"
  }
];
export const PROGRAMS = [
  {
    "name": "tree",
    "files": [
      {
        "file": "tree.ura",
        "code": "use \"@/core\"\nuse \"./grove\"\nuse \"./print\"\n\nfn main() i32:\n    g Grove\n    g.nodes.reserve(16)  // refs stay valid while the tree grows\n\n    g.plant(50)\n    keys Array<i32> = [30, 70, 20, 40, 60, 80, 10, 25, 35, 45, 65]\n    for k in keys:\n        g.grow(&g.nodes[0], k)\n\n    io::out($\"{g.nodes[0].value}\\n\")\n    root String\n    left bool = g.nodes[0].left != &g.none\n    right bool = g.nodes[0].right != &g.none\n\n    if left:\n        dump(&g, g.nodes[0].left, root, not right)\n    if right:\n        dump(&g, g.nodes[0].right, root, True)\n\n    io::out(\"inorder \")\n    walk(&g, &g.nodes[0])\n    io::out($\"\\ndepth {g.depth(&g.nodes[0])}\\n\")\n    io::out($\"nodes {g.nodes.size()}\\n\")\n\n    look Array<i32> = [25, 99, 50, 12]\n    for n in look:\n        if g.has(&g.nodes[0], n):\n            io::out($\"find {n} yes\\n\")\n        else:\n            io::out($\"find {n} no\\n\")\n    return 0\n"
      },
      {
        "file": "grove.ura",
        "code": "use \"@/core\"\n\nstruct Tree:\n    value i32\n    left  &Tree  // missing child points at none\n    right &Tree\n\nstruct Grove:\n    none  Tree\n    nodes Array<Tree>\n\n    fn plant(value i32) &Tree:\n        self.nodes.push({value: value, left: &self.none, right: &self.none})\n        last i32 = self.nodes.size() - 1\n\n        return &self.nodes[last]\n\n    fn grow(at &Tree, value i32):\n        if value < at.value:\n            if at.left == &self.none:\n                at.left = self.plant(value)\n            else:\n                self.grow(at.left, value)\n            return\n\n        if at.right == &self.none:\n            at.right = self.plant(value)\n        else:\n            self.grow(at.right, value)\n\n    fn depth(at &Tree) i32:\n        l i32 = 0\n        r i32 = 0\n\n        if at.left != &self.none:\n            l = self.depth(at.left)\n        if at.right != &self.none:\n            r = self.depth(at.right)\n\n        if l > r:\n            return l + 1\n        return r + 1\n\n    fn has(at &Tree, value i32) bool:\n        if at.value == value:\n            return True\n\n        if value < at.value:\n            if at.left == &self.none:\n                return False\n            return self.has(at.left, value)\n\n        if at.right == &self.none:\n            return False\n        return self.has(at.right, value)\n"
      },
      {
        "file": "print.ura",
        "code": "use \"@/core\"\n\nfn dump(g &Grove, at &Tree, prefix String, last bool):\n    if prefix.size > 0:\n        io::out(prefix.chars())\n\n    if last:\n        io::out(\"└── \")\n    else:\n        io::out(\"├── \")\n\n    io::out($\"{at.value}\\n\")\n\n    next String\n    if prefix.size > 0:\n        next = String::create(prefix.chars())\n\n    if last:\n        next.join(\"    \")\n    else:\n        next.join(\"│   \")\n\n    left bool = at.left != &g.none\n    right bool = at.right != &g.none\n\n    if left:\n        dump(&g, at.left, next, not right)\n    if right:\n        dump(&g, at.right, next, True)\n\nfn walk(g &Grove, at &Tree):\n    if at.left != &g.none:\n        walk(&g, at.left)\n\n    io::out($\"{at.value} \")\n\n    if at.right != &g.none:\n        walk(&g, at.right)\n"
      }
    ],
    "output": "50\n├── 30\n│   ├── 20\n│   │   ├── 10\n│   │   └── 25\n│   └── 40\n│       ├── 35\n│       └── 45\n└── 70\n    ├── 60\n    │   └── 65\n    └── 80\ninorder 10 20 25 30 35 40 45 50 60 65 70 80 \ndepth 4\nnodes 12\nfind 25 yes\nfind 99 no\nfind 50 yes\nfind 12 no"
  },
  {
    "name": "db",
    "files": [
      {
        "file": "db.ura",
        "code": "use \"@/core\"\nuse \"@/db\"\nuse \"./books\"\n\nfn main() i32:\n    db Db = Db::create(Driver::SQLITE)\n\n    match db.connect(\":memory:\"):\n        case fail(e):\n            io::err(e.chars())\n            return 1\n        case pending():\n            return 2\n        case ok(_):\n\n    run(db, {\n        cmd: \"create\",\n        table: \"books\",\n        body: \"id integer primary key, title text, copies integer\"\n    })\n\n    titles Array<i8[]> = [\n        \"Dune\",\n        \"Neuromancer\",\n        \"The Left Hand of Darkness\",\n        \"Snow Crash\",\n        \"Hyperion\",\n        \"Foundation\",\n        \"Kindred\",\n        \"Blindsight\"\n    ]\n    copies Array<i32> = [3, 1, 2, 5, 2, 4, 1, 3]\n\n    i i32 = 0\n    while i < titles.size():\n        add(db, titles[i], copies[i])\n        i += 1\n\n    show(\"catalog\", list(db, \"\", \"id\"))\n\n    patch(db, \"copies = copies + 2\", \"title = 'Dune'\")\n    patch(db, \"copies = 0\", \"title = 'Kindred'\")\n\n    run(db, {\n        cmd: \"delete\",\n        table: \"books\",\n        where: \"copies = 0\"\n    })\n\n    add(db, \"Ancillary Justice\", 2)\n    add(db, \"The Dispossessed\", 6)\n\n    show(\"after stock edits\", list(db, \"\", \"title\"))\n    show(\"low stock\", list(db, \"copies < 3\", \"copies\"))\n\n    db.shutdown()\n    return 0\n"
      },
      {
        "file": "books.ura",
        "code": "use \"@/core\"\nuse \"@/db\"\n\nfn pad(text String, width i32) String:\n    out String = text\n\n    while out.size < width:\n        out.push(' ')\n\n    return out\n\nfn show(tag String, rows Rows):\n    io::out($\"{tag}\\n\")\n\n    idh String = pad(\"id\", 4)\n    titleh String = pad(\"title\", 28)\n    dash String = pad(\"--\", 4)\n    tdash String = pad(\"-----\", 28)\n    io::out($\"{idh}{titleh}copies\\n\")\n    io::out($\"{dash}{tdash}------\\n\")\n\n    for row in rows:\n        id String = pad(row[0], 4)\n        title String = pad(row[1], 28)\n        io::out($\"{id}{title}{row[2]}\\n\")\n\n    io::out($\"rows {rows.size()}\\n\\n\")\n\nfn run(db Db, q Query) Rows:\n    empty Rows\n\n    match db.execute(q):\n        case fail(e):\n            io::err(e.chars())\n            return empty\n        case pending():\n            return empty\n        case ok(rows):\n            return rows\n\nfn add(db Db, title String, copies i32):\n    run(db, {\n        cmd: \"insert\",\n        table: \"books\",\n        cols: \"title, copies\",\n        values: $\"('{title}', {copies})\"\n    })\n\nfn list(db Db, where String, order String) Rows:\n    return run(db, {\n        cmd: \"select\",\n        table: \"books\",\n        cols: \"id, title, copies\",\n        where: where,\n        order: order\n    })\n\nfn patch(db Db, set String, where String):\n    run(db, {\n        cmd: \"update\",\n        table: \"books\",\n        set: set,\n        where: where\n    })\n"
      }
    ],
    "output": "catalog\nid  title                       copies\n--  -----                       ------\n1   Dune                        3\n2   Neuromancer                 1\n3   The Left Hand of Darkness   2\n4   Snow Crash                  5\n5   Hyperion                    2\n6   Foundation                  4\n7   Kindred                     1\n8   Blindsight                  3\nrows 8\n\nafter stock edits\nid  title                       copies\n--  -----                       ------\n9   Ancillary Justice           2\n8   Blindsight                  3\n1   Dune                        5\n6   Foundation                  4\n5   Hyperion                    2\n2   Neuromancer                 1\n4   Snow Crash                  5\n10  The Dispossessed            6\n3   The Left Hand of Darkness   2\nrows 9\n\nlow stock\nid  title                       copies\n--  -----                       ------\n2   Neuromancer                 1\n3   The Left Hand of Darkness   2\n5   Hyperion                    2\n9   Ancillary Justice           2\nrows 4\n"
  },
  {
    "name": "http",
    "files": [
      {
        "file": "http.ura",
        "code": "use \"@/core\"\nuse \"@/db\"\nuse \"@/http\"\nuse \"./api\"\nuse \"./notes\"\nuse \"./write\"\n\n// no fn main: top-level code is the program, like Python.\n// ura adds main for you.\n\napi.db = Db::create(Driver::SQLITE)\n\nmatch api.db.connect(\":memory:\"):\n    case fail(e):\n        io::err(e.chars())\n    case pending():\n    case ok(_):\n\nquery({\n    cmd: \"create\",\n    table: \"notes\",\n    body: \"id integer primary key, title text, tag text\"\n})\n\napi.docs.get(\"/\", req &Request) Response:\n    return Response::status(200).html(\"<h1>notes api</h1>\")\napi.docs.get(\"/docs\", req &Request) Response:\n    text String = \"GET /notes\\n\"\n                  \"POST /notes\\n\"\n                  \"PUT /notes\\n\"\n                  \"DELETE /notes\"\n    return Response::status(200).text(text)\napi.app.mount(api.docs)\n\napi.app.get(\"/health\", health)\napi.app.get(\"/notes\", list)\napi.app.post(\"/notes\", add)\napi.app.put(\"/notes\", edit)\napi.app.delete(\"/notes\", drop)\n\ncalls Array<Call> = [\n    [\"GET\", \"/\", \"\"],\n    [\"GET\", \"/docs\", \"\"],\n    [\"GET\", \"/health\", \"\"],\n    [\"POST\", \"/notes\", \"Dune|sf\"],\n    [\"POST\", \"/notes\", \"Neuromancer|sf\"],\n    [\"POST\", \"/notes\", \"Kindred|lit\"],\n    [\"POST\", \"/notes\", \"Snow Crash|sf\"],\n    [\"POST\", \"/notes\", \"The Dispossessed|sf\"],\n    [\"GET\", \"/notes\", \"\"],\n    [\"PUT\", \"/notes\", \"Dune|classic\"],\n    [\"DELETE\", \"/notes\", \"Kindred\"],\n    [\"GET\", \"/notes\", \"\"],\n    [\"GET\", \"/missing\", \"\"],\n    [\"POST\", \"/health\", \"\"]\n]\n\nfor call in calls:\n    api.hit(call[0], call[1], call[2])\n\napi.db.shutdown()\n\n// live: api.app.listen(8080)\n"
      },
      {
        "file": "api.ura",
        "code": "use \"@/http\"\n\ntype Call = Array<i8[]>\n\nstruct Api:\n    app  Http\n    docs Http\n    db   Db\n\n    fn miss() Response:\n        return Response::status(404).json(\"{\\\"error\\\":\\\"no route\\\"}\")\n\n    fn hit(method String, path String, body String):\n        sock Socket\n        raw String = $\"{method} {path} HTTP/1.1\\r\\nHost: notes\\r\\n\\r\\n{body}\"\n\n        match Request::parse(raw, sock):\n            case fail(e):\n                io::err(e.chars())\n                return\n            case pending():\n                return\n            case ok(req):\n                at i32 = self.app.find(req.method, req.path)\n                res Response = self.miss()\n\n                if at >= 0:\n                    h Handler = self.app.routes[at].h\n                    res = h(&req)\n\n                io::out($\"{req.method} {req.path}\\n\")\n                io::out($\"  {res.status} {res.mime}\\n\")\n\n                line String\n                i i32 = 0\n                rawb String = res.data\n\n                while i < rawb.size:\n                    if rawb.data[i] == '\\n':\n                        io::out($\"  {line}\\n\")\n                        line = String::create(\"\")\n                    else:\n                        line.push(rawb.data[i])\n                    i += 1\n\n                if line.size > 0:\n                    io::out($\"  {line}\\n\")\n                io::out(\"\\n\")\n\napi Api\n"
      },
      {
        "file": "notes.ura",
        "code": "use \"@/db\"\nuse \"@/http\"\n\nfn query(q Query) Rows:\n    empty Rows\n\n    match api.db.execute(q):\n        case fail(e):\n            io::err(e.chars())\n            return empty\n        case pending():\n            return empty\n        case ok(rows):\n            return rows\n\nfn title_of(body String) String:\n    cut i32 = body.find(\"|\")\n\n    if cut < 0:\n        return body\n    return body.substr(0, cut)\n\nfn tag_of(body String) String:\n    cut i32 = body.find(\"|\")\n\n    if cut < 0:\n        return String::create(\"misc\")\n    return body.substr(cut + 1, body.size - cut - 1)\n\nfn health(req &Request) Response:\n    return Response::status(200).json(\"{\\\"ok\\\":true}\")\n\nfn list(req &Request) Response:\n    rows Rows = query({\n        cmd: \"select\",\n        table: \"notes\",\n        cols: \"id, title, tag\",\n        order: \"id\"\n    })\n    body String = $\"notes {rows.size()}\\n\"\n\n    for row in rows:\n        body += $\"{row[0]}  {row[1]}  [{row[2]}]\\n\"\n\n    return Response::status(200).text(body)\n"
      },
      {
        "file": "write.ura",
        "code": "use \"@/db\"\nuse \"@/http\"\n\nfn add(req &Request) Response:\n    title String = title_of(req.body)\n    tag String = tag_of(req.body)\n\n    query({\n        cmd: \"insert\",\n        table: \"notes\",\n        cols: \"title, tag\",\n        values: $\"('{title}', '{tag}')\"\n    })\n\n    return Response::status(201).text($\"saved {title}\\n\")\n\nfn edit(req &Request) Response:\n    title String = title_of(req.body)\n    tag String = tag_of(req.body)\n\n    query({\n        cmd: \"update\",\n        table: \"notes\",\n        set: $\"tag = '{tag}'\",\n        where: $\"title = '{title}'\"\n    })\n\n    return Response::status(200).text($\"tagged {title} {tag}\\n\")\n\nfn drop(req &Request) Response:\n    title String = title_of(req.body)\n\n    query({\n        cmd: \"delete\",\n        table: \"notes\",\n        where: $\"title = '{title}'\"\n    })\n\n    return Response::status(200).text($\"dropped {title}\\n\")\n"
      }
    ],
    "output": "GET /\n  200 text/html; charset=utf-8\n  <h1>notes api</h1>\n\nGET /docs\n  200 text/plain; charset=utf-8\n  GET /notes\n  POST /notes\n  PUT /notes\n  DELETE /notes\n\nGET /health\n  200 application/json; charset=utf-8\n  {\"ok\":true}\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Dune\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Neuromancer\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Kindred\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Snow Crash\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved The Dispossessed\n\nGET /notes\n  200 text/plain; charset=utf-8\n  notes 5\n  1  Dune  [sf]\n  2  Neuromancer  [sf]\n  3  Kindred  [lit]\n  4  Snow Crash  [sf]\n  5  The Dispossessed  [sf]\n\nPUT /notes\n  200 text/plain; charset=utf-8\n  tagged Dune classic\n\nDELETE /notes\n  200 text/plain; charset=utf-8\n  dropped Kindred\n\nGET /notes\n  200 text/plain; charset=utf-8\n  notes 4\n  1  Dune  [classic]\n  2  Neuromancer  [sf]\n  4  Snow Crash  [sf]\n  5  The Dispossessed  [sf]\n\nGET /missing\n  404 application/json; charset=utf-8\n  {\"error\":\"no route\"}\n\nPOST /health\n  404 application/json; charset=utf-8\n  {\"error\":\"no route\"}\n"
  }
];
