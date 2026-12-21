export const PAGES = [
  {
    "slug": "start/intro",
    "kicker": "start",
    "title": "Introduction",
    "text": "Ura is compiled and statically typed. Indentation replaces braces. The compiler is C and emits machine code through LLVM 12. Made by Mohammed Hrima. This website is built with UraJS.",
    "code": "use \"@/core\"  // String, Array, io\n\nfn main():\n    // write text\n    io::out(\"hello, ura\\n\")\n",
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
    "slug": "start/projects",
    "kicker": "start",
    "title": "Projects",
    "text": "ura init writes a project once. ura install fetches packages from ura.lock. ura run builds and runs. Inside that project, ura init --agent copies AGENTS.md and the other uranest/agent guides. ura install refreshes those files.",
    "code": "ura init hello && cd hello\nura install\nura run",
    "label": "project",
    "lang": "bash"
  },
  {
    "slug": "language/types",
    "kicker": "values",
    "title": "Types",
    "text": "Built in: i1–i256. Unsigned: u8, u16, u32, u64, u128, u256. Floats: f16, f32, f64, f80, f128. bool, char, unic, void. _ or a thousands space may sit between digits: 1_000 and 1 000 are 1000. String, Array, Map, Set, Maybe, Range come from core. Integer edges are max::i32Type and min::i32Type.",
    "code": "use \"@/core\"\n\nfn main():\n    n i32 = 3          // whole number\n    many i32 = 100 000 000\n    edge i32 = max::i32Type\n    ok bool = True     // true or false\n    ch char = 'U'      // one character\n    x f32 = 1.5        // decimal\n    y f64 = 1.5\n    half f16 = 1.5f16\n    widef f80 = 1.5\n    ext f128 = 1.5\n    wide i128 = 170_141_183_460_469_231_731_687_303_715_884_105_727\n    huge i256 = 57_896_044_618_658_097_711_785_492_504_343_953_926_634_992_332_820_282_019_728_792_003_956_564_819_967\n    byte u8 = 255\n    short u16 = 65_535\n    word u32 = 4_294_967_295\n    big u64 = 18_446_744_073_709_551_615\n    wideu u128 = 340_282_366_920_938_463_463_374_607_431_768_211_455u\n    hugue u256 = 115_792_089_237_316_195_423_570_985_008_687_907_853_269_984_665_640_564_039_457_584_007_913_129_639_935u\n    wave unic = '🌊'\n    // {n} writes the value into the text\n    io::out($\"{n} {many} {edge} {ok} {ch} {x} {y} {half} {widef} {ext as f64} {wide} {huge} {byte} {short} {word} {big} {wideu as u256} {hugue} {wave}\\n\")\n",
    "output": "3 100000000 2147483647 True U 1.500000 1.500000 1.500000 1.500000 1.500000 170141183460469231731687303715884105727 57896044618658097711785492504343953926634992332820282019728792003956564819967 255 65535 4294967295 18446744073709551615 340282366920938463463374607431768211455 115792089237316195423570985008687907853269984665640564039457584007913129639935 🌊",
    "label": "types.ura",
    "lang": "ura"
  },
  {
    "slug": "language/variables",
    "kicker": "values",
    "title": "Variables",
    "text": "Declare with a type, then a name. += updates a number in place.",
    "code": "use \"@/core\"\n\nfn main():\n    workers i32 = 10   // i32 is a 32-bit integer\n    wage i32 = 100     // 1_000 and 1 000 are 1000\n    total i32 = workers * wage\n    total += 50\n    // $\"...\" interpolates a value\n    io::out($\"payroll: {total}\\n\")\n",
    "output": "payroll: 1050",
    "label": "variables.ura",
    "lang": "ura"
  },
  {
    "slug": "language/casts",
    "kicker": "values",
    "title": "Casts",
    "text": "as converts a value. Only lossless integer widening is implicit.",
    "code": "use \"@/core\"\n\nfn main():\n    n i32 = 7\n    x f64 = n as f64  // as converts the type\n    io::out($\"{x}\\n\")\n",
    "output": "7.000000",
    "label": "casts.ura",
    "lang": "ura"
  },
  {
    "slug": "language/format",
    "kicker": "values",
    "title": "Format strings",
    "text": "$\"...\" drops values into text. Use it for logs, scores, and one-line reports. {name} reads a variable.",
    "code": "use \"@/core\"\n\nfn main():\n    user String = \"ada\"\n    code i32 = 200\n    ms i32 = 12\n    // one string, values in braces. no printf maze.\n    io::out($\"{user} {code} {ms}ms\\n\")\n",
    "output": "ada 200 12ms",
    "label": "format.ura",
    "lang": "ura"
  },
  {
    "slug": "language/dollar",
    "kicker": "values",
    "title": "operator $",
    "text": "operator $ lets a struct print itself inside {p}. The format string stays short.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n\noperator $(p &Point) String:\n    return $\"({p.x}, {p.y})\"\n\nfn main():\n    p Point = { x: 2, y: 7 }\n    io::out($\"hit {p}\\n\")\n",
    "output": "hit (2, 7)",
    "label": "dollar.ura",
    "lang": "ura"
  },
  {
    "slug": "language/if",
    "kicker": "control",
    "title": "if",
    "text": "if and else pick a path. Mid-line, if gives a value: listen = if port == 0: 8080 else: port.",
    "code": "use \"@/core\"\n\nfn main():\n    port i32 = 0\n    // if as a value: pick a port without a temp dance\n    listen i32 = if port == 0: 8080 else: port\n    io::out($\"{listen}\\n\")\n",
    "output": "8080",
    "label": "if.ura",
    "lang": "ura"
  },
  {
    "slug": "language/while",
    "kicker": "control",
    "title": "while",
    "text": "while repeats a block while the condition stays true.",
    "code": "use \"@/core\"\n\nfn main():\n    n i32 = 0\n    while n < 3:  // repeat while true\n        io::out($\"{n}\\n\")\n        n += 1\n",
    "output": "0\n1\n2",
    "label": "while.ura",
    "lang": "ura"
  },
  {
    "slug": "language/for",
    "kicker": "control",
    "title": "for",
    "text": "for walks a Range, an Array, or a struct with operator in.",
    "code": "use \"@/core\"\n\nfn main():\n    // 1 inclusive, 4 exclusive\n    for n in Range::new(1, 4):\n        io::out($\"{n}\\n\")\n",
    "output": "1\n2\n3",
    "label": "for.ura",
    "lang": "ura"
  },
  {
    "slug": "language/match",
    "kicker": "control",
    "title": "match",
    "text": "match picks a case. default runs when nothing else matches. Mid-line, match gives a value.",
    "code": "use \"@/core\"\n\nfn main():\n    n i32 = 2\n    match n:  // pick one case\n        case 1:\n            io::out(\"one\\n\")\n        case 2:\n            io::out(\"two\\n\")\n        default:  // when no case matches\n            io::out(\"other\\n\")\n\n    port Maybe<i32> = Maybe<i32>::some(8080)\n    listen i32 = match port:  // a match in this place gives a value\n                 case some(v): v\n                 case none(): 0\n    io::out($\"{listen}\\n\")\n",
    "output": "two\n8080",
    "label": "match.ura",
    "lang": "ura"
  },
  {
    "slug": "language/assert",
    "kicker": "control",
    "title": "assert",
    "text": "assert(cond) stops the program when cond is false. Add a message: assert(cond, \"why\").",
    "code": "use \"@/core\"\n\nfn withdraw(balance i32, amount i32) i32:\n    assert(amount > 0, \"amount must be positive\")\n    assert(amount <= balance, \"not enough funds\")\n    return balance - amount\n\nfn main():\n    left i32 = withdraw(80, 25)\n    io::out($\"{left}\\n\")\n",
    "output": "55",
    "label": "assert.ura",
    "lang": "ura"
  },
  {
    "slug": "language/fn",
    "kicker": "functions",
    "title": "fn",
    "text": "A function names its parameters and return type. Call it by name.",
    "code": "use \"@/core\"\n\nfn add(a i32, b i32) i32:  // params, then return type\n    return a + b\n\nfn main():\n    io::out($\"{add(2, 3)}\\n\")\n",
    "output": "5",
    "label": "fn.ura",
    "lang": "ura"
  },
  {
    "slug": "language/poly",
    "kicker": "functions",
    "title": "Polymorphism",
    "text": "One name can have several parameter lists. The call picks the fn or method whose params fit. A return type alone cannot overload a name.",
    "code": "use \"@/core\"\n\nfn show(n i32):  // same name, different params\n    io::out($\"{n}\\n\")\n\nfn show(text String):\n    io::out($\"{text}\\n\")\n\nstruct Box:\n    fn take(n i32):\n        io::out($\"n {n}\\n\")\n\n    fn take(text String):\n        io::out($\"{text}\\n\")\n\nfn main():\n    show(3)\n    show(\"hi\")\n    box Box\n    box.take(4)\n    box.take(\"ok\")\n",
    "output": "3\nhi\nn 4\nok",
    "label": "poly.ura",
    "lang": "ura"
  },
  {
    "slug": "language/nested",
    "kicker": "functions",
    "title": "Nested fn",
    "text": "A function can sit inside another function.",
    "code": "use \"@/core\"\n\nfn main():\n    fn twice(n i32) i32:  // lives inside main\n        return n * 2\n    io::out($\"{twice(4)}\\n\")\n",
    "output": "8",
    "label": "nested.ura",
    "lang": "ura"
  },
  {
    "slug": "language/fn-values",
    "kicker": "functions",
    "title": "Fn values",
    "text": "fn(i32) i32 is a function type. Pass a function and call it.",
    "code": "use \"@/core\"\n\nfn square(x i32) i32:\n    return x * x\n\nfn apply(f fn(i32) i32, x i32) i32:  // f is a function\n    return f(x)\n\nfn main():\n    g fn(i32) i32 = square  // store the function\n    io::out($\"{apply(square, 3)}\\n\")\n    io::out($\"{g(4)}\\n\")\n",
    "output": "9\n16",
    "label": "fn-values.ura",
    "lang": "ura"
  },
  {
    "slug": "language/handlers",
    "kicker": "functions",
    "title": "Trailing handlers",
    "text": "A call can take a trailing block. The block is the last argument.",
    "code": "use \"@/core\"\n\nstruct Req:\n    path String\n\nstruct Res:\n    data String\n    status i32\n\nstruct App:\n    fn get(path String, h fn(&Req) Res):\n        r Req = {path: path}\n        out Res = h(&r)\n        io::out($\"{out.status} {out.data}\\n\")\n\nfn main():\n    app App\n    app.get(\"/hello\", req &Req) Res:  // trailing block\n        return {data: \"hello\", status: 200}\n",
    "output": "200 hello",
    "label": "handlers.ura",
    "lang": "ura"
  },
  {
    "slug": "language/pack",
    "kicker": "functions",
    "title": "Pack",
    "text": "fn join(...args) packs mixed extras as Array<Any>. Read arg.type, then cast with arg as T. io::out and io::err print the line.",
    "code": "use \"@/core\"\n\nfn join(...args) String:  // mixed extras become Array<Any>\n    text String\n    gap bool = False\n    for arg in args:\n        if gap:\n            text.push(' ')\n        gap = True\n        if arg.type == typeof(String):\n            text = text + (arg as String)\n        elif arg.type == typeof(i8[]):\n            text = text + String::new(arg as i8[])\n        elif arg.type == typeof(i32):\n            n i32 = arg as i32\n            text = text + String::new(n)\n        else:\n            text = text + $\"{arg.type}\"\n    return text\n\nfn main():\n    user String = \"ada\"\n    io::out($\"{join(\"login\", user, 200)}\\n\")\n    io::out($\"{join(\"cache\", \"miss\")}\\n\")\n    io::err($\"{join(\"db\", \"timeout\")}\\n\")\n",
    "output": "login ada 200\ncache miss\ndb timeout",
    "label": "pack.ura",
    "lang": "ura"
  },
  {
    "slug": "language/fields",
    "kicker": "structs",
    "title": "Fields",
    "text": "A struct holds named fields. Nested fields use a second dot.",
    "code": "use \"@/core\"\n\nstruct User:  // named fields\n    name  String\n    score i32\n\nfn main():\n    u User\n    u.name = \"ada\"\n    u.score = 42\n    io::out($\"{u.name}: {u.score}\\n\")\n",
    "output": "ada: 42",
    "label": "fields.ura",
    "lang": "ura"
  },
  {
    "slug": "language/literals",
    "kicker": "structs",
    "title": "Struct literal",
    "text": "{ x: 3, y: 4 } builds a struct. Assign it to Point. Pass it to a fn. No C or C++ cast.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n\nfn dist2(p Point) i32:\n    return p.x * p.x + p.y * p.y\n\nfn main():\n    // the type on the left names the struct. no C/C++ cast.\n    p Point = { x: 3, y: 4 }\n    q Point = { x: 5, y: 12 }\n    io::out($\"{dist2(p)}\\n\")\n    io::out($\"{dist2(q)}\\n\")\n    n i32 = dist2({ x: 8, y: 15 })\n    io::out($\"{n}\\n\")\n",
    "output": "25\n169\n289",
    "label": "literals.ura",
    "lang": "ura"
  },
  {
    "slug": "language/methods",
    "kicker": "structs",
    "title": "Methods",
    "text": "A method lives on the struct. self is the receiver.",
    "code": "use \"@/core\"\n\nstruct User:\n    name  String\n    score i32\n\n    fn line():  // method; self is the receiver\n        io::out($\"{self.name}: {self.score}\\n\")\n\nfn main():\n    u User\n    u.name = \"grace\"\n    u.score = 99\n    u.line()\n",
    "output": "grace: 99",
    "label": "methods.ura",
    "lang": "ura"
  },
  {
    "slug": "language/static",
    "kicker": "structs",
    "title": "Static",
    "text": "pub fn has no self. Call it with Type::name.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n\n    pub fn new(x i32, y i32) Point:  // no self\n        return {x: x, y: y}\n\nfn main():\n    p Point = Point::new(2, 3)\n    io::out($\"{p.x} {p.y}\\n\")\n",
    "output": "2 3",
    "label": "static.ura",
    "lang": "ura"
  },
  {
    "slug": "language/from",
    "kicker": "structs",
    "title": "from",
    "text": "from copies fields and methods from another struct.",
    "code": "use \"@/core\"\n\nstruct Box:\n    w i32\n    h i32\n\n    fn area() i32:\n        return self.w * self.h\n\nstruct Label from Box:  // reuses fields and methods\n    title String\n\n    fn show():\n        io::out($\"{self.title}: {self.area()}\\n\")\n\nfn main():\n    b Label\n    b.w = 4\n    b.h = 5\n    b.title = \"panel\"\n    b.show()\n",
    "output": "panel: 20",
    "label": "from.ura",
    "lang": "ura"
  },
  {
    "slug": "language/spec",
    "kicker": "specs",
    "title": "spec",
    "text": "A spec is a tagged value. match reads the case.",
    "code": "use \"@/core\"\n\nspec Age:  // tagged result\n    ok(years i32)\n    too_old()\n    none()\n\nfn report(a Age):\n    match a:  // every case\n        case ok(years):\n            io::out($\"age {years}\\n\")\n        case too_old():\n            io::out(\"rejected\\n\")\n        case none():\n            io::out(\"missing\\n\")\n\nfn main():\n    report(Age::ok(21))\n    report(Age::too_old())\n    report(Age::none())\n",
    "output": "age 21\nrejected\nmissing",
    "label": "spec.ura",
    "lang": "ura"
  },
  {
    "slug": "language/maybe",
    "kicker": "specs",
    "title": "Maybe",
    "text": "Maybe<T> is some(value) or none(). match as a value unwraps it.",
    "code": "use \"@/core\"\n\nfn main():\n    raw String = \"9090\"\n    given Maybe<String> = Maybe<String>::some(raw)\n    port i32 = match given:\n               case some(text): text.to<i32>()\n               case none(): 8080\n    io::out($\"{port}\\n\")\n\n    missing Maybe<String> = Maybe<String>::none()\n    fallback i32 = match missing:\n                   case some(text): text.to<i32>()\n                   case none(): 8080\n    io::out($\"{fallback}\\n\")\n",
    "output": "9090\n8080",
    "label": "maybe.ura",
    "lang": "ura"
  },
  {
    "slug": "language/promise",
    "kicker": "specs",
    "title": "Promise",
    "text": "Promise<T> is pending, ok(value), or fail(text).",
    "code": "use \"@/core\"\n\nfn main():\n    // pending, ok(value), or fail(text)\n    p Promise<i32> = Promise<i32>::ok(7)\n    match p:\n        case ok(n):\n            io::out($\"{n}\\n\")\n        case fail(text):\n            io::out(text.chars())\n        case pending():\n            io::out(\"wait\\n\")\n",
    "output": "7",
    "label": "promise.ura",
    "lang": "ura"
  },
  {
    "slug": "language/template",
    "kicker": "templates",
    "title": "template",
    "text": "template<T> builds a struct or function for each type.",
    "code": "use \"@/core\"\n\ntemplate<T>:  // one Box per type\n    struct Box:\n        value T\n\nfn main():\n    b Box<i32>\n    b.value = 7\n    io::out($\"{b.value}\\n\")\n",
    "output": "7",
    "label": "templates.ura",
    "lang": "ura"
  },
  {
    "slug": "language/alias",
    "kicker": "templates",
    "title": "Type alias",
    "text": "type Opt = Maybe<i32> names an existing type.",
    "code": "use \"@/core\"\n\ntype Opt = Maybe<i32>  // a new name for a type\n\nfn main():\n    a Opt = Opt::some(5)\n    match a:\n        case some(n):\n            io::out($\"{n}\\n\")\n        case none():\n",
    "output": "5",
    "label": "alias.ura",
    "lang": "ura"
  },
  {
    "slug": "language/mod",
    "kicker": "modules",
    "title": "mod",
    "text": "A mod groups names: constants, enums, structs, and functions. Call them with mod::name.",
    "code": "use \"@/core\"\n\nmod ui:\n    WIDTH i32 = 80\n    enum Color:\n        red\n        green\n        blue\n    struct Point:\n        x i32\n        y i32\n    fn paint(c Color):\n        match c:\n            case Color::green:\n                io::out(\"green\\n\")\n            default:\n                io::out(\"other\\n\")\n\nfn main():\n    p ui::Point = { x: 2, y: 7 }\n    io::out($\"{ui::WIDTH} {p.x},{p.y}\\n\")\n    ui::paint(ui::Color::green)\n",
    "output": "80 2,7\ngreen",
    "label": "mod.ura",
    "lang": "ura"
  },
  {
    "slug": "language/packages",
    "kicker": "packages",
    "title": "Packages",
    "text": "A package is a repo. ura install fetches it into ~/.ura/deps. use \"@/core\" loads core.",
    "code": "ura install core",
    "label": "install",
    "lang": "bash",
    "more": [
      {
        "code": "dep core 0.0.1 https://github.com/uranest/core\n",
        "label": "ura.lock",
        "lang": "text"
      },
      {
        "code": "use \"@/core\"  // String, Array, io\n\nfn main():\n    io::out(\"core is loaded\\n\")  // core writes stdout\n",
        "output": "core is loaded",
        "label": "core.ura",
        "lang": "ura"
      }
    ]
  },
  {
    "slug": "language/refs",
    "kicker": "memory",
    "title": "References",
    "text": "&T points at a value. One & only.",
    "code": "use \"@/core\"\n\nstruct User:\n    name  String\n    score i32\n\nfn bump(u &User, add i32):  // &T can change the original\n    u.score += add\n\nfn main():\n    u User = {\n        name: \"ada\",\n        score: 40,\n    }\n    bump(&u, 2)\n    io::out($\"{u.name}: {u.score}\\n\")\n",
    "output": "ada: 42",
    "label": "refs.ura",
    "lang": "ura"
  },
  {
    "slug": "language/copy",
    "kicker": "memory",
    "title": "Copy",
    "text": "operator = builds a copy. A plain struct copies field by field.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n    tag i32\n\noperator =(dst &Point, src &Point):  // runs on copy\n    dst = {\n        x: src.x,\n        y: src.y,\n        tag: 99,\n    }\n\nfn main():\n    a Point = {\n        x: 3,\n        y: 4,\n        tag: 1,\n    }\n    b Point = a\n    io::out($\"{b.x} {b.y} {b.tag}\\n\")\n",
    "output": "3 4 99",
    "label": "copy.ura",
    "lang": "ura"
  },
  {
    "slug": "language/clean",
    "kicker": "memory",
    "title": "clean",
    "text": "operator clean runs when a value leaves its scope.",
    "code": "use \"@/core\"\n\nstruct Note:\n    n i32\n\noperator clean (note &Note):  // runs when note leaves\n    io::out($\"clean {note.n}\\n\")\n\nfn main():\n    a Note = { n: 3 }\n",
    "output": "clean 3",
    "label": "clean.ura",
    "lang": "ura"
  },
  {
    "slug": "language/heap",
    "kicker": "arena",
    "title": "Heap",
    "text": "Heap::arena is a bump allocator. Use it for a batch of short-lived bytes.",
    "code": "use \"@/core\"\n\nfn main():\n    a Heap = Heap::arena(64)  // bump allocator\n    p i8[] = a.alloc(3)       // 3 bytes from a\n    p[0] = ('A' as i8)\n    p[1] = ('B' as i8)\n    p[2] = 0 as i8\n    io::out($\"{p}\\n\")\n",
    "output": "AB",
    "label": "heap.ura",
    "lang": "ura"
  },
  {
    "slug": "language/operators",
    "kicker": "language",
    "title": "Operators",
    "text": "A struct can define +, ==, [], and other operators.",
    "code": "use \"@/core\"\n\nstruct Vec:\n    x i32\n    y i32\n\noperator + (a &Vec, b &Vec) Vec:  // a + b calls this\n    return {x: a.x + b.x, y: a.y + b.y}\n\nfn main():\n    a Vec = {x: 1, y: 2}\n    b Vec = {x: 3, y: 4}\n    c Vec = a + b\n    io::out($\"{c.x} {c.y}\\n\")\n",
    "output": "4 6",
    "label": "operators.ura",
    "lang": "ura"
  },
  {
    "slug": "language/enums",
    "kicker": "language",
    "title": "Enums",
    "text": "An enum is a named set of variants. Match with Enum::variant.",
    "code": "use \"@/core\"\n\nenum Color:  // named variants\n    red\n    green\n    blue\n\nfn main():\n    c Color = Color::green\n    match c:\n        case Color::red:\n            io::out(\"red\\n\")\n        case Color::green:\n            io::out(\"green\\n\")\n        case Color::blue:\n            io::out(\"blue\\n\")\n",
    "output": "green",
    "label": "enums.ura",
    "lang": "ura"
  },
  {
    "slug": "language/if-macro",
    "kicker": "macros",
    "title": "@if",
    "text": "@if keeps a branch at compile time. @end closes it.",
    "code": "use \"@/core\"\n\nfn main():\n    // kept only when this matches at compile time\n    @if os == \"linux\":\n        io::out(\"linux\\n\")\n    @elif os == \"macos\":\n        io::out(\"macos\\n\")\n    @elif os == \"windows\":\n        io::out(\"windows\\n\")\n    @else:\n        io::out(\"other\\n\")\n    @end\n",
    "output": "linux",
    "label": "if-macro.ura",
    "lang": "ura"
  },
  {
    "slug": "language/heap-macro",
    "kicker": "arena",
    "title": "@heap",
    "text": "@heap region sends Array and String growth to that Heap until @end.",
    "code": "use \"@/core\"\n\nfn main():\n    a Heap = Heap::arena()\n    @heap a:  // Array below uses this Heap\n    xs Array<i32>\n    xs.push(7)\n    io::out($\"{xs.size()}\\n\")\n    @end\n",
    "output": "1",
    "label": "heap-macro.ura",
    "lang": "ura"
  },
  {
    "slug": "language/pool",
    "kicker": "jobs",
    "title": "Pool",
    "text": "Pool::thread(n) starts n worker threads. Pool::process(n) forks up to n children.",
    "code": "use \"@/core\"\n\nfn main():\n    t Pool = Pool::thread(4)\n    p Pool = Pool::process(2)\n    io::out($\"t={t.workers} p={p.workers}\\n\")\n",
    "output": "t=4 p=2",
    "label": "pool.ura",
    "lang": "ura"
  },
  {
    "slug": "language/run",
    "kicker": "jobs",
    "title": "@run join",
    "text": "@run on a Pool runs the block as a job. wait() joins it.",
    "code": "use \"@/core\"\n\nfn main():\n    pool Pool = Pool::thread(2)\n    @run pool:\n    io::out(\"one\\n\")\n    @end\n    pool.wait()\n    io::out(\"two\\n\")\n",
    "output": "one\ntwo",
    "label": "run.ura",
    "lang": "ura"
  },
  {
    "slug": "language/run-async",
    "kicker": "jobs",
    "title": "@run",
    "text": "@run on a named Pool starts the job. pool.wait() joins it.",
    "code": "use \"@/core\"\n\nfn main():\n    pool Pool = Pool::thread(2)\n    @run pool:\n    io::out(\"job\\n\")\n    @end\n    pool.wait()\n    io::out(\"done\\n\")\n",
    "output": "job\ndone",
    "label": "run-async.ura",
    "lang": "ura"
  },
  {
    "slug": "language/run-process",
    "kicker": "jobs",
    "title": "@run process",
    "text": "Pool::process forks a child for each @run job. wait() joins the children.",
    "code": "use \"@/core\"\n\nfn main():\n    pool Pool = Pool::process(2)\n    @run pool:\n    io::out(\"job\\n\")\n    @end\n    pool.wait()\n    io::out($\"workers={pool.workers}\\n\")\n",
    "output": "job\nworkers=2",
    "label": "run-process.ura",
    "lang": "ura"
  },
  {
    "slug": "language/proto",
    "kicker": "c",
    "title": "proto",
    "text": "proto declares a C function. Call it from Ura.",
    "code": "proto puts(text i8[]) i32  // C function, no body\n\nfn main():\n    puts(\"from C\\n\")\n",
    "output": "from C\n",
    "label": "proto.ura",
    "lang": "ura"
  },
  {
    "slug": "language/raw",
    "kicker": "values",
    "title": "Raw arrays",
    "text": "T[] is a raw C array. Prefer Array<T> in new code.",
    "code": "use \"@/core\"\n\nfn main():\n    xs i32[] = [4, 5, 6]  // raw C array\n    io::out($\"{xs[1]}\\n\")\n",
    "output": "5",
    "label": "raw.ura",
    "lang": "ura"
  },
  {
    "slug": "library/core",
    "kicker": "library",
    "title": "core",
    "text": "use \"@/core\" loads String, Array, Map, Set, Range, Maybe, Promise, Heap, Pool, io, os, fs, net, time, max, and min. ura install core fetches it.",
    "code": "use \"@/core\"  // String, Array, io\n\nfn main():\n    io::out(\"core is loaded\\n\")  // core writes stdout\n",
    "output": "core is loaded",
    "label": "core.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/string",
    "kicker": "core",
    "title": "String",
    "text": "String is text with a size. upper, find, trim, to<T>(), and + live on it.",
    "code": "use \"@/core\"\n\nfn main():\n    raw String = \"  Ada Lovelace  \"\n    name String = raw.trim()\n    io::out($\"{name}\\n\")\n    io::out($\"{name.upper()}\\n\")\n    if name.contains(\"Love\"):\n        io::out(\"found\\n\")\n    text String = \"-42\"\n    io::out($\"{text.to<i32>()}\\n\")\n",
    "output": "Ada Lovelace\nADA LOVELACE\nfound\n-42",
    "label": "string.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/array",
    "kicker": "core",
    "title": "Array",
    "text": "Array<T> grows. resize makes room, then index writes a slot. A new slot stays 0. size() is the length.",
    "code": "use \"@/core\"\n\nfn main():\n    scores Array<i32> = [10, 20]\n    scores.push(30)\n    slots Array<i32>\n    slots.resize(4)\n    slots[1] = 20\n    slots[3] = 40\n    io::out($\"{scores.size()} {slots[1]} {slots[2]} {slots.size()}\\n\")\n",
    "output": "3 20 0 4",
    "label": "array.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/map",
    "kicker": "core",
    "title": "Map",
    "text": "Map<K, V> stores keys. put writes a key. get returns Maybe<V>.",
    "code": "use \"@/core\"\n\nfn main():\n    ages Map<String, i32>\n    ages.put(\"ada\", 36)\n    ages.put(\"grace\", 45)\n    got Maybe<i32> = ages.get(\"ada\")\n    n i32 = match got:\n            case some(v): v\n            case none(): 0\n    io::out($\"{n} {ages.size()}\\n\")\n",
    "output": "36 2",
    "label": "map.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/set",
    "kicker": "core",
    "title": "Set",
    "text": "Set<T> keeps unique values. add twice still counts once.",
    "code": "use \"@/core\"\n\nfn main():\n    seen Set<String> = Set<String>::new()\n    seen.add(\"ada\")\n    seen.add(\"ada\")\n    seen.add(\"grace\")\n    io::out($\"{seen.size()} {seen.contains(\"ada\")}\\n\")\n",
    "output": "2 True",
    "label": "set.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/range",
    "kicker": "core",
    "title": "Range",
    "text": "Range::new(start, stop) walks start up to stop.",
    "code": "use \"@/core\"\n\nfn main():\n    // 1 inclusive, 5 exclusive\n    for i in Range::new(1, 5):\n        io::out($\"slot {i}\\n\")\n",
    "output": "slot 1\nslot 2\nslot 3\nslot 4",
    "label": "range.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/io",
    "kicker": "core",
    "title": "io",
    "text": "io::out writes stdout. io::err writes stderr. io::cyan and io::reset color a terminal.",
    "code": "use \"@/core\"\n\nfn main():\n    io::out(\"listening on 8080\\n\")\n    io::err(\"bind failed, retrying\\n\")\n    io::out($\"{io::cyan}ready{io::reset}\\n\")\n",
    "output": "listening on 8080\nbind failed, retrying\n\u001b[36mready\u001b[0m",
    "label": "io.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/heap",
    "kicker": "core",
    "title": "Heap",
    "text": "Heap::arena allocates. Array can reserve from a Heap.",
    "code": "use \"@/core\"\n\nfn main():\n    a Heap = Heap::arena(64)  // bump allocator\n    p i8[] = a.alloc(3)       // 3 bytes from a\n    p[0] = ('A' as i8)\n    p[1] = ('B' as i8)\n    p[2] = 0 as i8\n    io::out($\"{p}\\n\")\n",
    "output": "AB",
    "label": "heap.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/pool",
    "kicker": "core",
    "title": "Pool",
    "text": "Pool::thread holds worker threads. Pool::process forks children. @run submits a job to either.",
    "code": "use \"@/core\"\n\nfn main():\n    t Pool = Pool::thread(4)\n    p Pool = Pool::process(2)\n    io::out($\"t={t.workers} p={p.workers}\\n\")\n",
    "output": "t=4 p=2",
    "label": "pool.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/os",
    "kicker": "core",
    "title": "os",
    "text": "os::argc is the argument count. os::argv holds the arguments.",
    "code": "use \"@/core\"\n\nfn main():\n    // argc is how many arguments\n    io::out($\"{os::argc}\\n\")\n",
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
    "code": "use \"@/cstd\"  // C calls live in mod cstd\n\nfn main():\n    // fd 1 is stdout\n    cstd::dprintf(1, \"hello from cstd\\n\")\n",
    "output": "hello from cstd",
    "label": "cstd.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/cstd"
  },
  {
    "slug": "library/math",
    "kicker": "library",
    "title": "math",
    "text": "libm lives in cstd. Call cstd::sqrt, cstd::sin, cstd::cos.",
    "code": "use \"@/core\"\nuse \"@/cstd\"  // libm: sqrt, sin, cos\n\nfn main():\n    root f64 = cstd::sqrt(9.0)  // square root\n    io::out($\"{root}\\n\")\n",
    "label": "math.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/cstd"
  },
  {
    "slug": "library/fs",
    "kicker": "core",
    "title": "fs",
    "text": "File opens paths. Directory work lives in mod fs: fs::mkdir, fs::exists, fs::remove.",
    "code": "use \"@/core\"\n\nfn main():\n    // fs::mkdir returns Status\n    match fs::mkdir(\"notes\"):\n        case ok():\n            io::out(\"made notes\\n\")\n        case fail(why):\n            io::err(why.chars())\n",
    "output": "made notes",
    "label": "fs.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core"
  },
  {
    "slug": "library/graphics",
    "kicker": "library",
    "title": "graphics",
    "text": "ura install graphics. use \"@/graphics/raylib\" opens a 320x200 window. LEFT and RIGHT move the paddle. The ball bounces on the walls and the paddle. ESC closes.",
    "code": "use \"@/core\"\nuse \"@/graphics/raylib\"\nuse \"./shapes\"\nuse \"./draw\"\nuse \"./play\"\n\nfn main():\n    match Window::new(\"catch\", 320, 200):\n        case fail(why):\n            io::err($\"{why}\\n\")\n        case ok(w):\n            Raylib::SetTargetFPS(60)\n            p Array<Color>\n            p.resize(64000)\n\n            pad Pad = {\n                x: 130,\n                dx: 0\n            }\n            ball Ball\n            reset(&ball)\n\n            e Event\n            bg Color = Color::new(18, 22, 30, 255)\n            pad_c Color = Color::new(70, 200, 110, 255)\n            ball_c Color = Color::new(240, 176, 64, 255)\n            io::out(\"catch\\n\")\n            io::out(\"LEFT RIGHT move, ESC closes\\n\")\n\n            while w.is_open():\n                // input\n                while w.poll(&e):\n                    steer(e, &pad, &w)\n\n                // paddle stays in view\n                pad.x += pad.dx\n                if pad.x < 0:\n                    pad.x = 0\n                if pad.x > 260:\n                    pad.x = 260\n\n                // ball step\n                ball.ax += ball.vx\n                ball.ay += ball.vy\n                bx i32 = ball.ax / 5\n                by i32 = ball.ay / 5\n\n                // walls\n                if bx <= 0:\n                    bx = 0\n                    ball.ax = 0\n                    ball.vx = 12\n                if bx >= 308:\n                    bx = 308\n                    ball.ax = 1540\n                    ball.vx = 0 - 12\n                if by <= 0:\n                    by = 0\n                    ball.ay = 0\n                    ball.vy = 8\n\n                ball_box Box = {\n                    x: bx,\n                    y: by,\n                    w: 12,\n                    h: 12\n                }\n                pad_box Box = {\n                    x: pad.x,\n                    y: 186,\n                    w: 60,\n                    h: 10\n                }\n\n                // paddle bounce\n                if ball.vy > 0:\n                    touching bool = hit(ball_box, pad_box)\n                    if touching:\n                        io::out(\"hit\\n\")\n                        ball.vy = 0 - 8\n                        by = 174\n                        ball.ay = 870\n                        ball_box.y = 174\n\n                // miss: reset ball\n                if by >= 200:\n                    io::out(\"miss\\n\")\n                    reset(&ball)\n\n                // draw\n                fill(&p, { x: 0, y: 0, w: 320, h: 200 }, bg)\n                fill(&p, pad_box, pad_c)\n                fill(&p, ball_box, ball_c)\n                w.draw(&p)\n                w.present()\n            io::out(\"closed\\n\")\n",
    "output": "",
    "label": "graphics.ura",
    "lang": "ura",
    "files": [
      {
        "file": "graphics.ura",
        "code": "use \"@/core\"\nuse \"@/graphics/raylib\"\nuse \"./shapes\"\nuse \"./draw\"\nuse \"./play\"\n\nfn main():\n    match Window::new(\"catch\", 320, 200):\n        case fail(why):\n            io::err($\"{why}\\n\")\n        case ok(w):\n            Raylib::SetTargetFPS(60)\n            p Array<Color>\n            p.resize(64000)\n\n            pad Pad = {\n                x: 130,\n                dx: 0\n            }\n            ball Ball\n            reset(&ball)\n\n            e Event\n            bg Color = Color::new(18, 22, 30, 255)\n            pad_c Color = Color::new(70, 200, 110, 255)\n            ball_c Color = Color::new(240, 176, 64, 255)\n            io::out(\"catch\\n\")\n            io::out(\"LEFT RIGHT move, ESC closes\\n\")\n\n            while w.is_open():\n                // input\n                while w.poll(&e):\n                    steer(e, &pad, &w)\n\n                // paddle stays in view\n                pad.x += pad.dx\n                if pad.x < 0:\n                    pad.x = 0\n                if pad.x > 260:\n                    pad.x = 260\n\n                // ball step\n                ball.ax += ball.vx\n                ball.ay += ball.vy\n                bx i32 = ball.ax / 5\n                by i32 = ball.ay / 5\n\n                // walls\n                if bx <= 0:\n                    bx = 0\n                    ball.ax = 0\n                    ball.vx = 12\n                if bx >= 308:\n                    bx = 308\n                    ball.ax = 1540\n                    ball.vx = 0 - 12\n                if by <= 0:\n                    by = 0\n                    ball.ay = 0\n                    ball.vy = 8\n\n                ball_box Box = {\n                    x: bx,\n                    y: by,\n                    w: 12,\n                    h: 12\n                }\n                pad_box Box = {\n                    x: pad.x,\n                    y: 186,\n                    w: 60,\n                    h: 10\n                }\n\n                // paddle bounce\n                if ball.vy > 0:\n                    touching bool = hit(ball_box, pad_box)\n                    if touching:\n                        io::out(\"hit\\n\")\n                        ball.vy = 0 - 8\n                        by = 174\n                        ball.ay = 870\n                        ball_box.y = 174\n\n                // miss: reset ball\n                if by >= 200:\n                    io::out(\"miss\\n\")\n                    reset(&ball)\n\n                // draw\n                fill(&p, { x: 0, y: 0, w: 320, h: 200 }, bg)\n                fill(&p, pad_box, pad_c)\n                fill(&p, ball_box, ball_c)\n                w.draw(&p)\n                w.present()\n            io::out(\"closed\\n\")\n"
      },
      {
        "file": "shapes.ura",
        "code": "struct Box:\n    x i32\n    y i32\n    w i32\n    h i32\n\nstruct Pad:\n    x i32\n    dx i32\n\nstruct Ball:\n    ax i32\n    ay i32\n    vx i32\n    vy i32\n"
      },
      {
        "file": "draw.ura",
        "code": "use \"@/core\"\nuse \"@/graphics/raylib\"\nuse \"./shapes\"\n\n// paint a clipped box\nfn fill(p &Array<Color>, box Box, c Color):\n    x0 i32 = box.x\n    y0 i32 = box.y\n    x1 i32 = box.x + box.w\n    y1 i32 = box.y + box.h\n    if x0 < 0:\n        x0 = 0\n    if y0 < 0:\n        y0 = 0\n    if x1 > 320:\n        x1 = 320\n    if y1 > 200:\n        y1 = 200\n    for y in Range::new(y0, y1):\n        row i32 = y * 320\n        for x in Range::new(x0, x1):\n            p[row + x] = c\n"
      },
      {
        "file": "play.ura",
        "code": "use \"@/core\"\nuse \"@/graphics/raylib\"\nuse \"./shapes\"\n\n// true when two boxes overlap\nfn hit(a Box, b Box) bool:\n    if a.x + a.w <= b.x:\n        return False\n    if b.x + b.w <= a.x:\n        return False\n    if a.y + a.h <= b.y:\n        return False\n    if b.y + b.h <= a.y:\n        return False\n    return True\n\n// hold LEFT / RIGHT. ESC closes.\nfn steer(e Event, pad &Pad, w &Window):\n    if e.kind == EventKind::KEY_DOWN:\n        if e.key == Key::LEFT:\n            pad.dx = 0 - 4\n        if e.key == Key::RIGHT:\n            pad.dx = 4\n        if e.key == Key::ESCAPE:\n            w.close()\n    if e.kind == EventKind::KEY_UP:\n        if e.key == Key::LEFT:\n            pad.dx = 0\n        if e.key == Key::RIGHT:\n            pad.dx = 0\n\nfn reset(ball &Ball):\n    ball.ax = 770\n    ball.ay = 80\n    ball.vx = 12\n    ball.vy = 8\n"
      }
    ],
    "github": "https://github.com/uranest/graphics"
  },
  {
    "slug": "library/http",
    "kicker": "library",
    "title": "http",
    "text": "ura install http. Listen, route, and respond. A trailing block is the handler.",
    "code": "use \"@/core\"\nuse \"@/http\"\n\nfn main():\n    app Http\n    // trailing block handles GET /\n    app.get(\"/\", req &Request) Response:\n        return Response::status(HttpStatus::ok).text(\"hi\")\n    match app.listen(8080):\n        case fail(why):\n            io::err(why.chars())\n",
    "label": "http.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/http"
  },
  {
    "slug": "library/json",
    "kicker": "library",
    "title": "json",
    "text": "ura install json. Json::object builds a value. encode writes text. Json::parse reads it back.",
    "code": "use \"@/core\"\nuse \"@/json\"\n\nfn main():\n    body Json = Json::object()\n    body.put(\"Image\", Json::text(\"postgres:16\"))\n    body.put(\"AttachStdout\", Json::flag(True))\n    io::out($\"{body.encode()}\\n\")\n    doc Json = match Json::parse(body.encode()):\n               case fail(why):\n                   io::err(why.chars())\n                   return\n               case ok(got): got\n    io::out($\"{doc.field(\"Image\").asText()}\\n\")\n",
    "output": "{\"Image\":\"postgres:16\",\"AttachStdout\":true}\npostgres:16",
    "label": "json.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/json"
  },
  {
    "slug": "library/db",
    "kicker": "library",
    "title": "db",
    "text": "ura install db. Db::new picks SQLite.",
    "code": "use \"@/core\"\nuse \"@/db\"  // query facade, SQLite today\n\nfn main():\n    db Db = Db::new(Driver::SQLITE)\n    match db.connect(\":memory:\"):\n        case fail(why):\n            io::err(why.chars())\n    db.shutdown()\n",
    "label": "db.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/db"
  },
  {
    "slug": "library/sqlite",
    "kicker": "library",
    "title": "sqlite",
    "text": "ura install sqlite. Sqlite::open is the driver. App code should use db.",
    "code": "use \"@/core\"\nuse \"@/sqlite\"  // libsqlite3 driver\n\nfn main():\n    match Sqlite::open(\":memory:\"):\n        case fail(why):\n            io::err(why.chars())\n        case ok(db):\n            io::out(\"sqlite open\\n\")\n",
    "label": "sqlite.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/sqlite"
  },
  {
    "slug": "library/postgres",
    "kicker": "library",
    "title": "postgres",
    "text": "ura install postgres. Postgres::open is the driver. App code should use db. This machine reports a refused connection on 127.0.0.1:5432.",
    "code": "use \"@/core\"\nuse \"@/postgres\"\n\nfn main():\n    login Login = {\n        host: \"127.0.0.1\",\n        port: 5432,\n        user: \"ura\",\n        password: \"ura\",\n        name: \"ura\"\n    }\n    match Postgres::open(login):\n        case fail(why):\n            io::err(why.chars())\n        case ok(db):\n            io::out(\"postgres open\\n\")\n            db.close()\n",
    "output": "postgres open 127.0.0.1:5432/ura: connection to server at \"127.0.0.1\", port 5432 failed: Connection refused\n\tIs the server running on that host and accepting TCP/IP connections?",
    "label": "postgres.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/postgres"
  },
  {
    "slug": "library/orm",
    "kicker": "library",
    "title": "orm",
    "text": "ura install orm. Table models sit on db. Connect, add a table, migrate, insert, then read the rows.",
    "code": "use \"@/core\"\nuse \"@/orm\"\n\nfn main():\n    db Orm = Orm::new(Driver::SQLITE)\n    match db.connect(\":memory:\"):\n        case fail(why):\n            io::err(why.chars())\n            return\n        case ok():\n            io::out(\"orm ready\\n\")\n\n    slot Table\n    slot.tableName = \"slots\"\n    slot.col(\"id\", Col::serial().primary())\n    slot.col(\"label\", Col::text().need())\n    match db.add(&slot):\n        case fail(why):\n            io::err(why.chars())\n            return\n        case ok():\n            io::out(\"table ready\\n\")\n\n    match db.migrate():\n        case fail(why):\n            io::err(why.chars())\n            return\n        case ok():\n            io::out(\"migrated\\n\")\n\n    match slot.insert(\"label\", \"Mon 10:00\"):\n        case fail(why):\n            io::err(why.chars())\n            return\n        case ok():\n            io::out(\"inserted\\n\")\n\n    rows Rows = match slot.all():\n                case fail(why):\n                    io::err(why.chars())\n                    return\n                case ok(got): got\n    for row in rows:\n        io::out($\"{row[0]} {row[1]}\\n\")\n\n    match db.close():\n        case fail(why):\n            io::err(why.chars())\n        case ok():\n            io::out(\"closed\\n\")\n",
    "output": "orm ready\ntable ready\nmigrated\ninserted\n1 Mon 10:00\nclosed",
    "label": "orm.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/orm"
  },
  {
    "slug": "library/docker",
    "kicker": "library",
    "title": "docker",
    "text": "ura install docker. Fill a Container, start it, exec a command, then stop.",
    "code": "use \"@/core\"\nuse \"@/docker\"\n\nfn main():\n    box Container = Container::new(\"alpine:3.20\")\n    box.name = \"ura-docs\"\n    box.cmd(\"sleep 30\")\n\n    match box.start():\n        case fail(why):\n            io::err(why.chars())\n            return\n        case pending():\n            io::err(\"docker: start pending\\n\")\n            return\n        case ok():\n            io::out(\"started\\n\")\n\n    text String = match box.exec(\"echo docker ready\"):\n                  case fail(why):\n                      io::err(why.chars())\n                      box.stop()\n                      return\n                  case pending():\n                      io::err(\"docker: exec pending\\n\")\n                      box.stop()\n                      return\n                  case ok(got): got\n    io::out(text.chars())\n\n    match box.stop():\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err(\"docker: stop pending\\n\")\n        case ok():\n            io::out(\"stopped\\n\")\n",
    "output": "started\ndocker ready\nstopped",
    "label": "docker.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/docker"
  },
  {
    "slug": "library/llvm",
    "kicker": "library",
    "title": "llvm",
    "text": "ura install llvm. LLVM::new builds a module. print writes the IR.",
    "code": "use \"@/core\"\nuse \"@/llvm\"\n\nfn main():\n    llvm LLVM = LLVM::new(\"hello\")\n    i32t LLVMType = llvm.intType(32)\n    params Array<LLVMType>\n    fty LLVMType = llvm.fnType(i32t, params, False)\n    mainFn LLVMValue = llvm.addFn(\"main\", fty)\n    entry LLVMBlock = llvm.block(mainFn, \"entry\")\n    llvm.at(entry)\n    llvm.ret(llvm.constInt(i32t, 0))\n    io::out(llvm.print().chars())\n",
    "output": "; ModuleID = 'hello'\nsource_filename = \"hello\"\ntarget triple = \"x86_64-pc-linux-gnu\"\n\ndefine i32 @main() {\nentry:\n  ret i32 0\n}",
    "label": "llvm.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/llvm"
  },
  {
    "slug": "library/vulkan",
    "kicker": "library",
    "title": "vulkan",
    "text": "ura install vulkan. Vulkan::open returns the first device. name() is the GPU name. Needs the Vulkan library.",
    "code": "use \"@/core\"\nuse \"@/vulkan\"\n\nfn main():\n    match Vulkan::open():  // first Vulkan device\n        case ok(gpu):\n            io::out($\"{gpu.name()}\\n\")\n        case fail(why):\n            io::err($\"{why}\\n\")\n",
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
    "code": "use \"@/core\"\nuse \"@/opencl\"\n\nfn main():\n    match OpenCL::open():  // needs an OpenCL platform\n        case ok(gpu):\n            io::out($\"{gpu.name()}\\n\")\n        case fail(why):\n            io::err($\"{why}\\n\")\n",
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
    "code": "use \"@/core\"\nuse \"@/cuda\"\n\nfn main():\n    match Cuda::open():  // needs the CUDA library\n        case ok(gpu):\n            io::out($\"{gpu.name()}\\n\")\n        case fail(why):\n            io::err($\"{why}\\n\")\n",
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
    "code": "use \"@/core\"\nuse \"@/gpu\"\n\nfn main():\n    // tries Vulkan, then OpenCL, then CUDA\n    match Gpu::open():\n        case ok(gpu):\n            io::out($\"{gpu.name()}\\n\")\n        case fail(why):\n            io::err($\"{why}\\n\")\n",
    "output": "AMD Radeon RX 6500 (RADV NAVI24)",
    "label": "gpu.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/gpu"
  },
  {
    "slug": "language/values",
    "kicker": "language",
    "title": "Values",
    "text": "Types, names, casts, $\"...\" format, operator $, and raw arrays."
  },
  {
    "slug": "language/control",
    "kicker": "language",
    "title": "Control",
    "text": "if, while, for, match, and assert choose a path, repeat a block, or stop."
  },
  {
    "slug": "language/functions",
    "kicker": "language",
    "title": "Functions",
    "text": "A function names its work. Polymorphism, nested functions, function values, trailing handlers, and ...args packs belong here."
  },
  {
    "slug": "language/structs",
    "kicker": "language",
    "title": "Structs",
    "text": "A struct holds fields. A literal { x: 1, y: 2 } fills it with no cast. Methods, static calls, and from sit on it."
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
    "text": "A mod groups names: constants, enums, structs, and functions."
  },
  {
    "slug": "language/memory",
    "kicker": "language",
    "title": "Memory",
    "text": "References, copy, and clean."
  },
  {
    "slug": "language/arena",
    "kicker": "language",
    "title": "Arena",
    "text": "Heap::arena bump-allocates. @heap sends growth to that Heap until @end."
  },
  {
    "slug": "language/jobs",
    "kicker": "language",
    "title": "Jobs",
    "text": "Pool::thread starts worker threads. Pool::process forks children. @run puts a block on that Pool. wait() joins."
  },
  {
    "slug": "language/macros",
    "kicker": "language",
    "title": "Macros",
    "text": "@if keeps a branch at compile time."
  },
  {
    "slug": "language/c",
    "kicker": "language",
    "title": "C",
    "text": "proto declares a C function. Call it from Ura."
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
    "text": "ura builds a program. ura run builds and runs it. Flags take - or --. After ura run, -- starts the program's own arguments.",
    "code": "ura main.ura\nura run main.ura\nura run main.ura -- a b\nura main.ura -live",
    "label": "cli",
    "lang": "bash"
  },
  {
    "slug": "tooling/flags",
    "kicker": "tooling",
    "title": "Flags",
    "text": "Each flag takes - or --. -san and --san are the same. The list below says what each flag is for.",
    "code": "ura main.ura -O2\nura main.ura --O2\nura main.ura -O0\nura main.ura -Os\nura main.ura -san\nura main.ura --san\nura main.ura -o hello\nura main.ura --o hello\nura main.ura -live\nura main.ura --live\nura -help\nura --help\nura -h\nura -version\nura --version\nura -v",
    "label": "flags",
    "lang": "bash",
    "rows": [
      {
        "name": "-san",
        "use": "Build with AddressSanitizer and UndefinedBehaviorSanitizer. A crash prints the file and line. Use it while you hunt memory bugs."
      },
      {
        "name": "-O",
        "use": "Turn on optimize, same as -O2. LLVM runs the O2 passes, then clang links with -O2."
      },
      {
        "name": "-O0",
        "use": "Skip LLVM optimize passes and ask clang for -O0. Compile stays quick, and the binary stays close to the source."
      },
      {
        "name": "-O1",
        "use": "Light optimize. LLVM runs the O1 passes, then clang links with -O1."
      },
      {
        "name": "-O2",
        "use": "Default optimize once you pass -O. Balanced speed for the finished program."
      },
      {
        "name": "-O3",
        "use": "Heavier optimize. LLVM runs the O3 passes, then clang links with -O3."
      },
      {
        "name": "-Os",
        "use": "Optimize for a smaller binary. LLVM runs the Os passes, then clang links with -Os."
      },
      {
        "name": "-Oz",
        "use": "Optimize for the smallest binary. LLVM runs the Oz passes, then clang links with -Oz."
      },
      {
        "name": "-o name",
        "use": "Write the executable as name. Without -o, ura uses the first source file stem, so main.ura becomes ./main."
      },
      {
        "name": "-live",
        "use": "After the build, watch the .ura files in the compile. When one changes, ura rebuilds with the same command line."
      },
      {
        "name": "-help",
        "use": "Print usage and exit. --help and -h do the same."
      },
      {
        "name": "-version",
        "use": "Print the ura version and the LLVM version, then exit. --version and -v do the same."
      }
    ]
  },
  {
    "slug": "tooling/dumps",
    "kicker": "tooling",
    "title": "Dumps",
    "text": "Dump flags print or save a compile step. Each name takes - or --.",
    "code": "ura main.ura -tokens\nura main.ura --ast\nura main.ura -ucg\nura main.ura --ll\nura main.ura -oast\nura main.ura -oucg\nura main.ura -oll",
    "label": "dumps",
    "lang": "bash",
    "rows": [
      {
        "name": "-tokens",
        "use": "Print the tokens. Use it to see how the lexer split the source."
      },
      {
        "name": "-ast",
        "use": "Print the analyzed tree. Use it to see types, names, and structure after the parser."
      },
      {
        "name": "-ucg",
        "use": "Print the ucg instructions. Use it to see the compiler's own IR before LLVM."
      },
      {
        "name": "-ll",
        "use": "Print the LLVM IR. Use it to see the module clang will turn into machine code."
      },
      {
        "name": "-oast",
        "use": "Save the analyzed tree to main.ast."
      },
      {
        "name": "-oucg",
        "use": "Save the ucg instructions to main.ucg."
      },
      {
        "name": "-oll",
        "use": "Save the LLVM IR to main.ll."
      }
    ]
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
      "code": "use \"@/core\"  // io, String, Array\n\nio::out(\"hello, ura\\n\")  // write text\n"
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
        "code": "use \"@/core\"\n\nfn is_prime(n i32) bool:\n    if n < 2:\n        return False\n\n    d i32 = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n\n    return True\n\nfn pad(n i32, width i32) String:\n    out String = String::new(n)\n\n    while out.size < width:\n        out = String::new(\" \") + out\n\n    return out\n\nfn main():\n    n i32 = 1\n    prev i32 = 0\n\n    io::out(\" n  prime  gap\\n\")\n\n    count i32 = 0\n    while count < 25:\n        n += 1\n        if not is_prime(n):\n            continue\n\n        gap i32 = n - prev\n        ns String = pad(count, 2)\n        ps String = pad(n, 5)\n        gs String = pad(gap, 3)\n        io::out($\"{ns}  {ps}  {gs}\\n\")\n        prev = n\n        count += 1\n\n    io::out($\"25th prime: {prev}\\n\")\n"
      }
    ],
    "output": " n  prime  gap\n 1      2    2\n 2      3    1\n 3      5    2\n 4      7    2\n 5     11    4\n 6     13    2\n 7     17    4\n 8     19    2\n 9     23    4\n10     29    6\n11     31    2\n12     37    6\n13     41    4\n14     43    2\n15     47    4\n16     53    6\n17     59    6\n18     61    2\n19     67    6\n20     71    4\n21     73    2\n22     79    6\n23     83    4\n24     89    6\n25     97    8\n25th prime: 97"
  },
  {
    "name": "bank",
    "files": [
      {
        "file": "bank.ura",
        "code": "use \"@/core\"\n\nstruct Account:\n    owner   String\n    balance i32\n    ops     i32\n\n    fn deposit(n i32):\n        self.balance += n\n        self.ops += 1\n\n        io::out($\"  deposit {n}  -> {self.balance}\\n\")\n\n    fn withdraw(n i32) bool:\n        if n > self.balance:\n            io::out($\"  bill {n}  declined  balance {self.balance}\\n\")\n            return False\n\n        self.balance -= n\n        self.ops += 1\n        io::out($\"  bill {n}  paid      balance {self.balance}\\n\")\n        return True\n\nfn pay_all(acc &Account, bills Array<i32>) i32:\n    failed i32 = 0\n\n    for bill in bills:\n        if not acc.withdraw(bill):\n            failed += 1\n\n    return failed\n\nfn main():\n    a Account\n    a.owner = String::new(\"ada\")\n\n    io::out($\"{a.owner} opens\\n\")\n    a.deposit(100)\n    a.deposit(40)\n\n    bills Array<i32> = [30, 50, 40, 10, 25, 15]\n    io::out(\"paying bills\\n\")\n    failed i32 = pay_all(&a, bills)\n\n    io::out($\"{a.owner}: balance {a.balance}, ops {a.ops}, failed {failed}\\n\")\n"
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
        "code": "use \"@/core\"\nuse \"./grove\"\nuse \"./print\"\n\nfn main():\n    g Grove\n    g.nodes.reserve(16)  // refs stay valid while the tree grows\n\n    g.plant(50)\n    keys Array<i32> = [30, 70, 20, 40, 60, 80, 10, 25, 35, 45, 65]\n    for k in keys:\n        g.grow(&g.nodes[0], k)\n\n    io::out($\"{g.nodes[0].value}\\n\")\n    root String\n    left bool = g.nodes[0].left != &g.none\n    right bool = g.nodes[0].right != &g.none\n\n    if left:\n        dump(&g, g.nodes[0].left, root, not right)\n    if right:\n        dump(&g, g.nodes[0].right, root, True)\n\n    io::out(\"inorder \")\n    walk(&g, &g.nodes[0])\n    io::out($\"\\ndepth {g.depth(&g.nodes[0])}\\n\")\n    io::out($\"nodes {g.nodes.size()}\\n\")\n\n    look Array<i32> = [25, 99, 50, 12]\n    for n in look:\n        if g.has(&g.nodes[0], n):\n            io::out($\"find {n} yes\\n\")\n        else:\n            io::out($\"find {n} no\\n\")\n"
      },
      {
        "file": "grove.ura",
        "code": "use \"@/core\"\n\nstruct Tree:\n    value i32\n    left  &Tree  // missing child points at none\n    right &Tree\n\nstruct Grove:\n    none  Tree\n    nodes Array<Tree>\n\n    fn plant(value i32) &Tree:\n        self.nodes.push({value: value, left: &self.none, right: &self.none})\n        last i32 = self.nodes.size() - 1\n\n        return &self.nodes[last]\n\n    fn grow(at &Tree, value i32):\n        if value < at.value:\n            if at.left == &self.none:\n                at.left = self.plant(value)\n            else:\n                self.grow(at.left, value)\n            return\n\n        if at.right == &self.none:\n            at.right = self.plant(value)\n        else:\n            self.grow(at.right, value)\n\n    fn depth(at &Tree) i32:\n        l i32 = 0\n        r i32 = 0\n\n        if at.left != &self.none:\n            l = self.depth(at.left)\n        if at.right != &self.none:\n            r = self.depth(at.right)\n\n        if l > r:\n            return l + 1\n        return r + 1\n\n    fn has(at &Tree, value i32) bool:\n        if at.value == value:\n            return True\n\n        if value < at.value:\n            if at.left == &self.none:\n                return False\n            return self.has(at.left, value)\n\n        if at.right == &self.none:\n            return False\n        return self.has(at.right, value)\n"
      },
      {
        "file": "print.ura",
        "code": "use \"@/core\"\n\nfn dump(g &Grove, at &Tree, prefix String, last bool):\n    if prefix.size > 0:\n        io::out(prefix.chars())\n\n    if last:\n        io::out(\"└── \")\n    else:\n        io::out(\"├── \")\n\n    io::out($\"{at.value}\\n\")\n\n    next String\n    if prefix.size > 0:\n        next = String::new(prefix.chars())\n\n    if last:\n        next.join(\"    \")\n    else:\n        next.join(\"│   \")\n\n    left bool = at.left != &g.none\n    right bool = at.right != &g.none\n\n    if left:\n        dump(&g, at.left, next, not right)\n    if right:\n        dump(&g, at.right, next, True)\n\nfn walk(g &Grove, at &Tree):\n    if at.left != &g.none:\n        walk(&g, at.left)\n\n    io::out($\"{at.value} \")\n\n    if at.right != &g.none:\n        walk(&g, at.right)\n"
      }
    ],
    "output": "50\n├── 30\n│   ├── 20\n│   │   ├── 10\n│   │   └── 25\n│   └── 40\n│       ├── 35\n│       └── 45\n└── 70\n    ├── 60\n    │   └── 65\n    └── 80\ninorder 10 20 25 30 35 40 45 50 60 65 70 80 \ndepth 4\nnodes 12\nfind 25 yes\nfind 99 no\nfind 50 yes\nfind 12 no"
  },
  {
    "name": "db",
    "files": [
      {
        "file": "db.ura",
        "code": "use \"@/core\"\nuse \"@/db\"\nuse \"./books\"\n\nfn main():\n    db Db = Db::new(Driver::SQLITE)\n\n    match db.connect(\":memory:\"):\n        case fail(e):\n            io::err(e.chars())\n        case pending():\n            io::err(\"pending\\n\")\n\n    run(db, {\n        cmd: \"create\",\n        table: \"books\",\n        body: \"id integer primary key, title text, copies integer\"\n    })\n\n    titles Array<i8[]> = [\n        \"Dune\",\n        \"Neuromancer\",\n        \"The Left Hand of Darkness\",\n        \"Snow Crash\",\n        \"Hyperion\",\n        \"Foundation\",\n        \"Kindred\",\n        \"Blindsight\"\n    ]\n    copies Array<i32> = [3, 1, 2, 5, 2, 4, 1, 3]\n\n    for i in Range::new(0, titles.size()):\n        add(db, titles[i], copies[i])\n\n    show(\"catalog\", list(db, \"\", \"id\"))\n\n    patch(db, \"copies = copies + 2\", \"title = 'Dune'\")\n    patch(db, \"copies = 0\", \"title = 'Kindred'\")\n\n    run(db, {\n        cmd: \"delete\",\n        table: \"books\",\n        where: \"copies = 0\"\n    })\n\n    add(db, \"Ancillary Justice\", 2)\n    add(db, \"The Dispossessed\", 6)\n\n    show(\"after stock edits\", list(db, \"\", \"title\"))\n    show(\"low stock\", list(db, \"copies < 3\", \"copies\"))\n\n    db.shutdown()\n"
      },
      {
        "file": "books.ura",
        "code": "use \"@/core\"\nuse \"@/db\"\n\nfn pad(text String, width i32) String:\n    out String = text\n\n    while out.size < width:\n        out.push(' ')\n\n    return out\n\nfn show(tag String, rows Rows):\n    io::out($\"{tag}\\n\")\n\n    idh String = pad(\"id\", 4)\n    titleh String = pad(\"title\", 28)\n    dash String = pad(\"--\", 4)\n    tdash String = pad(\"-----\", 28)\n    io::out($\"{idh}{titleh}copies\\n\")\n    io::out($\"{dash}{tdash}------\\n\")\n\n    for row in rows:\n        id String = pad(row[0], 4)\n        title String = pad(row[1], 28)\n        io::out($\"{id}{title}{row[2]}\\n\")\n\n    io::out($\"rows {rows.size()}\\n\\n\")\n\nfn run(db Db, q Query) Rows:\n    empty Rows\n\n    match db.execute(q):\n        case fail(e):\n            io::err(e.chars())\n            return empty\n        case pending():\n            return empty\n        case ok(rows):\n            return rows\n\nfn add(db Db, title String, copies i32):\n    run(db, {\n        cmd: \"insert\",\n        table: \"books\",\n        cols: [\"title\", \"copies\"],\n        values: $\"('{title}', {copies})\"\n    })\n\nfn list(db Db, where String, order String) Rows:\n    return run(db, {\n        cmd: \"select\",\n        table: \"books\",\n        cols: [\"id\", \"title\", \"copies\"],\n        where: where,\n        order: order\n    })\n\nfn patch(db Db, set String, where String):\n    run(db, {\n        cmd: \"update\",\n        table: \"books\",\n        set: set,\n        where: where\n    })\n"
      }
    ],
    "output": "catalog\nid  title                       copies\n--  -----                       ------\n1   Dune                        3\n2   Neuromancer                 1\n3   The Left Hand of Darkness   2\n4   Snow Crash                  5\n5   Hyperion                    2\n6   Foundation                  4\n7   Kindred                     1\n8   Blindsight                  3\nrows 8\n\nafter stock edits\nid  title                       copies\n--  -----                       ------\n9   Ancillary Justice           2\n8   Blindsight                  3\n1   Dune                        5\n6   Foundation                  4\n5   Hyperion                    2\n2   Neuromancer                 1\n4   Snow Crash                  5\n10  The Dispossessed            6\n3   The Left Hand of Darkness   2\nrows 9\n\nlow stock\nid  title                       copies\n--  -----                       ------\n2   Neuromancer                 1\n3   The Left Hand of Darkness   2\n5   Hyperion                    2\n9   Ancillary Justice           2\nrows 4\n"
  },
  {
    "name": "http",
    "files": [
      {
        "file": "http.ura",
        "code": "use \"@/core\"\nuse \"@/db\"\nuse \"@/http\"\nuse \"./api\"\nuse \"./notes\"\nuse \"./write\"\n\n// no fn main: top-level code is the program, like Python.\n// ura adds main for you.\n\napi.db = Db::new(Driver::SQLITE)\n\nmatch api.db.connect(\":memory:\"):\n    case fail(e):\n        io::err(e.chars())\n    case pending():\n\nquery({\n    cmd: \"create\",\n    table: \"notes\",\n    body: \"id integer primary key, title text, tag text\"\n})\n\napi.docs.get(\"/\", req &Request) Response:\n    return Response::status(HttpStatus::ok).html(\"<h1>notes api</h1>\")\napi.docs.get(\"/docs\", req &Request) Response:\n    text String = \"GET /notes\\n\"\n                  \"POST /notes\\n\"\n                  \"PUT /notes\\n\"\n                  \"DELETE /notes\"\n    return Response::status(HttpStatus::ok).text(text)\napi.app.mount(api.docs)\n\napi.app.get(\"/health\", health)\napi.app.get(\"/notes\", list)\napi.app.post(\"/notes\", add)\napi.app.put(\"/notes\", edit)\napi.app.delete(\"/notes\", drop)\n\ncalls Array<Call> = [\n    [\"GET\", \"/\", \"\"],\n    [\"GET\", \"/docs\", \"\"],\n    [\"GET\", \"/health\", \"\"],\n    [\"POST\", \"/notes\", \"Dune|sf\"],\n    [\"POST\", \"/notes\", \"Neuromancer|sf\"],\n    [\"POST\", \"/notes\", \"Kindred|lit\"],\n    [\"POST\", \"/notes\", \"Snow Crash|sf\"],\n    [\"POST\", \"/notes\", \"The Dispossessed|sf\"],\n    [\"GET\", \"/notes\", \"\"],\n    [\"PUT\", \"/notes\", \"Dune|classic\"],\n    [\"DELETE\", \"/notes\", \"Kindred\"],\n    [\"GET\", \"/notes\", \"\"],\n    [\"GET\", \"/missing\", \"\"],\n    [\"POST\", \"/health\", \"\"]\n]\n\nfor call in calls:\n    api.hit(call[0], call[1], call[2])\n\napi.db.shutdown()\n\n// live: api.app.listen(8080)\n"
      },
      {
        "file": "api.ura",
        "code": "use \"@/http\"\n\ntype Call = Array<i8[]>\n\nstruct Api:\n    app  Http\n    docs Http\n    db   Db\n\n    fn miss() Response:\n        return Response::status(HttpStatus::notFound).json(\"{\\\"error\\\":\\\"no route\\\"}\")\n\n    fn hit(method String, path String, body String):\n        sock Socket\n        raw String = $\"{method} {path} HTTP/1.1\\r\\nHost: notes\\r\\n\\r\\n{body}\"\n\n        match Request::parse(raw, sock):\n            case fail(e):\n                io::err(e.chars())\n                return\n            case pending():\n                return\n            case ok(req):\n                at i32 = self.app.find(req.method, req.path)\n                res Response = self.miss()\n\n                if at >= 0:\n                    h Handler = self.app.routes[at].h\n                    res = h(&req)\n\n                io::out($\"{req.method} {req.path}\\n\")\n                io::out($\"  {res.status} {res.mime}\\n\")\n\n                line String\n                rawb String = res.data\n\n                for i in Range::new(0, rawb.size):\n                    if rawb.data[i] == '\\n':\n                        io::out($\"  {line}\\n\")\n                        line = String::new(\"\")\n                    else:\n                        line.push(rawb.data[i])\n\n                if line.size > 0:\n                    io::out($\"  {line}\\n\")\n                io::out(\"\\n\")\n\napi Api\n"
      },
      {
        "file": "notes.ura",
        "code": "use \"@/db\"\nuse \"@/http\"\n\nfn query(q Query) Rows:\n    empty Rows\n\n    match api.db.execute(q):\n        case fail(e):\n            io::err(e.chars())\n            return empty\n        case pending():\n            return empty\n        case ok(rows):\n            return rows\n\nfn title_of(body String) String:\n    cut i32 = body.find(\"|\")\n\n    if cut < 0:\n        return body\n    return body.substr(0, cut)\n\nfn tag_of(body String) String:\n    cut i32 = body.find(\"|\")\n\n    if cut < 0:\n        return String::new(\"misc\")\n    return body.substr(cut + 1, body.size - cut - 1)\n\nfn health(req &Request) Response:\n    return Response::status(HttpStatus::ok).json(\"{\\\"ok\\\":true}\")\n\nfn list(req &Request) Response:\n    rows Rows = query({\n        cmd: \"select\",\n        table: \"notes\",\n        cols: [\"id\", \"title\", \"tag\"],\n        order: \"id\"\n    })\n    body String = $\"notes {rows.size()}\\n\"\n\n    for row in rows:\n        body += $\"{row[0]}  {row[1]}  [{row[2]}]\\n\"\n\n    return Response::status(HttpStatus::ok).text(body)\n"
      },
      {
        "file": "write.ura",
        "code": "use \"@/db\"\nuse \"@/http\"\n\nfn add(req &Request) Response:\n    title String = title_of(req.body)\n    tag String = tag_of(req.body)\n\n    query({\n        cmd: \"insert\",\n        table: \"notes\",\n        cols: [\"title\", \"tag\"],\n        values: $\"('{title}', '{tag}')\"\n    })\n\n    return Response::status(HttpStatus::created).text($\"saved {title}\\n\")\n\nfn edit(req &Request) Response:\n    title String = title_of(req.body)\n    tag String = tag_of(req.body)\n\n    query({\n        cmd: \"update\",\n        table: \"notes\",\n        set: $\"tag = '{tag}'\",\n        where: $\"title = '{title}'\"\n    })\n\n    return Response::status(HttpStatus::ok).text($\"tagged {title} {tag}\\n\")\n\nfn drop(req &Request) Response:\n    title String = title_of(req.body)\n\n    query({\n        cmd: \"delete\",\n        table: \"notes\",\n        where: $\"title = '{title}'\"\n    })\n\n    return Response::status(HttpStatus::ok).text($\"dropped {title}\\n\")\n"
      }
    ],
    "output": "GET /\n  200 text/html; charset=utf-8\n  <h1>notes api</h1>\n\nGET /docs\n  200 text/plain; charset=utf-8\n  GET /notes\n  POST /notes\n  PUT /notes\n  DELETE /notes\n\nGET /health\n  200 application/json; charset=utf-8\n  {\"ok\":true}\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Dune\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Neuromancer\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Kindred\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Snow Crash\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved The Dispossessed\n\nGET /notes\n  200 text/plain; charset=utf-8\n  notes 5\n  1  Dune  [sf]\n  2  Neuromancer  [sf]\n  3  Kindred  [lit]\n  4  Snow Crash  [sf]\n  5  The Dispossessed  [sf]\n\nPUT /notes\n  200 text/plain; charset=utf-8\n  tagged Dune classic\n\nDELETE /notes\n  200 text/plain; charset=utf-8\n  dropped Kindred\n\nGET /notes\n  200 text/plain; charset=utf-8\n  notes 4\n  1  Dune  [classic]\n  2  Neuromancer  [sf]\n  4  Snow Crash  [sf]\n  5  The Dispossessed  [sf]\n\nGET /missing\n  404 application/json; charset=utf-8\n  {\"error\":\"no route\"}\n\nPOST /health\n  404 application/json; charset=utf-8\n  {\"error\":\"no route\"}\n"
  }
];
