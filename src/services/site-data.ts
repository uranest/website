export const PAGES = [
  {
    "slug": "start/intro",
    "kicker": "start",
    "title": "Introduction",
    "text": "Ura is compiled and statically typed. Indentation replaces braces. The compiler is C and emits machine code through LLVM 12. Made by Mohammed Hrima. This website is built with UraJS.",
    "code": "use \"@/core\"  // String, Array, io\n\nfn main():\n    // write text\n    io::out(\"hello, ura\\n\")\n",
    "output": "hello, ura",
    "label": "hello.ura",
    "lang": "ura",
    "notes": [
      "A program starts at fn main. Load the standard library with use \"@/core\", then print with io::out.",
      "Names are camelCase. Types are PascalCase. snake_case stays for C and OS names that already exist."
    ]
  },
  {
    "slug": "start/install",
    "kicker": "start",
    "title": "Installation",
    "text": "The curl line comes from this site. It downloads the release binary and adds ~/.local/bin to PATH. The installer also sets up editor support from https://github.com/uranest/editors.",
    "code": "",
    "label": "install",
    "lang": "bash",
    "notes": [
      "The installer sets up the editors it finds. The editor files live at https://github.com/uranest/editors.",
      "Manual VS Code install: download https://uranest.github.io/website/editors/vscode/ura-lang-0.5.0.vsix, then run code --install-extension ura-lang-0.5.0.vsix or cursor --install-extension ura-lang-0.5.0.vsix.",
      "ura -version prints the ura version and the LLVM version. ura -help prints the command list.",
      "An AI agent uses ura init --agent, then ura install.",
      "Compiler: https://github.com/uranest/ura. Site: https://uranest.github.io/website."
    ]
  },
  {
    "slug": "start/projects",
    "kicker": "start",
    "title": "Projects",
    "text": "ura init writes a project once. ura install fetches packages from ura.lock. ura run builds and runs. ura init --agent copies agent guides.",
    "code": "ura init hello && cd hello\nura install\nura run",
    "label": "project",
    "lang": "bash",
    "notes": [
      "ura init also writes tests/_.ura. ura tests compiles that folder file.",
      "ura init --backend hello writes hello/app.ura, settings, shared, and modules/health. Compile with ura app.ura -o app.",
      "An AI agent uses ura init --agent inside the project. That flag locks uranest/agent and copies AGENTS.md plus LANGUAGE.md, PACKAGES.md, CLI.md, and STYLE.md. ura install copies those files again.",
      "ura app.ura --live rebuilds when a .ura file changes. The listening server keeps the last binary until you start ./app again. Same idea as nodemon in Node.",
      "Flags take - or --. ura main.ura --O2 and ura main.ura -o hello are the same shape as the short form."
    ],
    "more": [
      {
        "code": "ura init --backend hello\ncd hello\nura install\nura app.ura -o app\n./app",
        "label": "backend",
        "lang": "bash"
      },
      {
        "code": "ura init --agent\nura install",
        "label": "agent",
        "lang": "bash"
      }
    ]
  },
  {
    "slug": "language/syntax",
    "kicker": "language",
    "title": "Syntax",
    "text": "Indentation opens a block. Comments drop out. A file can run without fn main. ura:: names the file, the line, and the function."
  },
  {
    "slug": "language/indent",
    "kicker": "syntax",
    "title": "Indent",
    "text": "A colon opens a block. The body is indented. Four spaces is the usual step. Closing the indent closes the block.",
    "code": "use \"@/core\"\n\nfn main():\n    ready bool = True\n    if ready:  // colon opens the block\n        io::out(\"open\\n\")\n    else:\n        io::out(\"closed\\n\")\n    /* comments drop out before parse */\n}\n",
    "output": "open",
    "label": "indent.ura",
    "lang": "ura",
    "notes": [
      "if, while, for, match, fn, struct, spec, enum, and mod all use a colon, then an indented body.",
      "A body can sit on the same line as the colon when the block is one statement.",
      "// runs to the end of the line. /* ... */ can span lines. The compiler drops both before parse."
    ]
  },
  {
    "slug": "language/script",
    "kicker": "syntax",
    "title": "Script",
    "text": "A file with no fn main is a script. Top-level lines run in order, like a small program.",
    "code": "use \"@/core\"\n\n// No fn main. Top-level lines are the program.\ncity String = \"Osaka\"\nio::out($\"script: {city}\\n\")\n",
    "output": "script: Osaka",
    "label": "script.ura",
    "lang": "ura",
    "notes": [
      "Globals declared at the top stay alive until the script ends. operator clean still runs then.",
      "fn main is the usual start for a program that takes arguments or returns a status."
    ]
  },
  {
    "slug": "language/meta",
    "kicker": "syntax",
    "title": "ura::",
    "text": "ura::filename, ura::line, and ura::function name the current source. ura::argc and ura::argv are the process arguments.",
    "code": "use \"@/core\"\n\nfn main():\n    io::out($\"{ura::filename} {ura::function} {ura::line}\\n\")\n    io::out($\"argc {ura::argc}\\n\")\n",
    "output": "meta.ura main 4\nargc 1",
    "label": "meta.ura",
    "lang": "ura",
    "notes": [
      "os::argc and os::argv in core wrap the same argument list for application code."
    ],
    "rows": [
      {
        "name": "ura::filename",
        "use": "The source file name as text."
      },
      {
        "name": "ura::line",
        "use": "The current line number."
      },
      {
        "name": "ura::function",
        "use": "The current function name."
      },
      {
        "name": "ura::argc",
        "use": "How many process arguments there are."
      },
      {
        "name": "ura::argv",
        "use": "The process arguments."
      }
    ]
  },
  {
    "slug": "language/types",
    "kicker": "values",
    "title": "Types",
    "text": "A declaration names a type, then a value. Integers, floats, bool, char, unic, and void are built in. String, Array, Map, Set, Maybe, and Range come from core.",
    "code": "use \"@/core\"\n\nfn main():\n    n      i32    = 3            // whole number\n    many   i32    = 100 000 000\n    packed i64    = 100\n                    200\n                    300          // 100200300\n    edge   i32    = max::i32Type\n    ok     bool   = True         // true or false\n    ch     char   = 'U'          // one character\n    x      f32    = 1.5          // decimal\n    y      f64    = 1.5\n    half   f16    = 1.5f16\n    widef  f80    = 1.5\n    ext    f128   = 1.5\n    wide   i128   = max::i128Type\n    huge   i256   = max::i256Type\n    byte   u8     = 255\n    short  u16    = 65_535\n    word   u32    = 4_294_967_295\n    big    u64    = max::u64Type\n    wideu  u128   = max::u128Type\n    hugeu  u256   = max::u256Type\n    wave   unic   = '🌊'\n    line   String = \"types \"\n                    \"and values\"\n    // {n} writes the value into the text\n    io::out($\"{n} {many} {packed} {edge} {ok} {ch} {x} {y} \"\n            \"{half} {widef} {ext as f64} {wide} {huge} \"\n            \"{byte} {short} {word} {big} {wideu as u256} \"\n            \"{hugeu} {wave} {line}\\n\")\n",
    "output": "3 100000000 2147483647 True U 1.500000 1.500000 1.500000 1.500000 1.500000 170141183460469231731687303715884105727 57896044618658097711785492504343953926634992332820282019728792003956564819967 255 65535 4294967295 18446744073709551615 340282366920938463463374607431768211455 115792089237316195423570985008687907853269984665640564039457584007913129639935 🌊",
    "label": "types.ura",
    "lang": "ura",
    "notes": [
      "Built in: i1–i256. Unsigned: u8, u16, u32, u64, u128, u256. Floats: f16, f32, f64, f80, f128.",
      "True and False are the bool values. A char is one byte. unic holds a Unicode scalar, so '🌊' fits.",
      "_ or a thousands space may sit between digits: 1_000 and 1 000 are 1000. Digits on a later line join the number.",
      "A later line that starts with a quote joins the string. Integer edges are max::i32Type and min::i32Type.",
      "A number literal takes the type of its target when it fits. A value that does not fit is an error until you cast with as.",
      "100 on one line and 200 on the next is 100200. \"types \" then \"and values\" is one string.",
      "i8[] is a raw C string or byte buffer. New code prefers String and Array<T>."
    ]
  },
  {
    "slug": "language/variables",
    "kicker": "values",
    "title": "Variables",
    "text": "Declare with a type, then a name. += updates a number in place.",
    "code": "use \"@/core\"\n\nfn main():\n    workers i32 = 10   // i32 is a 32-bit integer\n    wage i32 = 100     // 1_000 and 1 000 are 1000\n    total i32 = workers * wage\n    total += 50\n    // $\"...\" interpolates a value\n    io::out($\"payroll: {total}\\n\")\n",
    "output": "payroll: 1050",
    "label": "variables.ura",
    "lang": "ura",
    "notes": [
      "workers i32 = 10 declares and sets. workers = 11 reassigns. A name used before it is declared is an error.",
      "A local declared in a block is gone after that block. A global at file level stays until the program ends."
    ]
  },
  {
    "slug": "language/casts",
    "kicker": "values",
    "title": "Casts",
    "text": "as converts a value. Only lossless integer widening is implicit.",
    "code": "use \"@/core\"\n\nfn main():\n    n i32 = 7\n    x f64 = n as f64  // as converts the type\n    io::out($\"{x}\\n\")\n",
    "output": "7.000000",
    "label": "casts.ura",
    "lang": "ura",
    "notes": [
      "n as f64 makes a float from an integer. A narrowing cast can wrap. Use as when the types differ."
    ]
  },
  {
    "slug": "language/logic",
    "kicker": "values",
    "title": "Logic",
    "text": "and, or, and not combine bools. is is the same test as ==. &&, ||, and ! also work.",
    "code": "use \"@/core\"\n\nfn main():\n    ready bool = True\n    closed bool = False\n    if ready and not closed:\n        io::out(\"and\\n\")\n    if ready or closed:\n        io::out(\"or\\n\")\n    if ready is True:\n        io::out(\"is\\n\")\n    if not closed:\n        io::out(\"not\\n\")\n",
    "output": "and\nor\nis\nnot",
    "label": "logic.ura",
    "lang": "ura",
    "notes": [
      "A comparison such as n == 0 already gives a bool. if wants a bool."
    ]
  },
  {
    "slug": "language/bits",
    "kicker": "values",
    "title": "Bits",
    "text": "& | ^ << >> and ~ work on integers. Compound forms are &= |= ^= <<= >>=.",
    "code": "use \"@/core\"\n\nfn main():\n    n i32 = 12\n    io::out($\"{n & 10} {n | 10} {n ^ 10}\\n\")\n    io::out($\"{n << 1} {n >> 1} {~n}\\n\")\n",
    "output": "8 14 6\n24 6 -13",
    "label": "bits.ura",
    "lang": "ura",
    "notes": [
      "Bitwise operators reject float operands. A struct can overload the same symbols."
    ]
  },
  {
    "slug": "language/sizeof",
    "kicker": "values",
    "title": "sizeof",
    "text": "sizeof gives the byte size of a type or a value. typeof gives the type name as text.",
    "code": "use \"@/core\"\n\nfn main():\n    n i32 = 7\n    io::out($\"sizeof i32 {sizeof(i32)}\\n\")\n    io::out($\"typeof n {typeof(n)}\\n\")\n    io::out($\"typeof String {typeof(String)}\\n\")\n",
    "output": "sizeof i32 4\ntypeof n i32\ntypeof String String",
    "label": "sizeof.ura",
    "lang": "ura",
    "notes": [
      "Both work without parentheses: sizeof i32 and typeof n. Inside a template, sizeof(T) is the instance size."
    ]
  },
  {
    "slug": "language/format",
    "kicker": "values",
    "title": "Format strings",
    "text": "$\"...\" drops values into text. Use it for logs, scores, and one-line reports. {name} reads a variable.",
    "code": "use \"@/core\"\n\nfn main():\n    user String = \"ada\"\n    code i32 = 200\n    ms i32 = 12\n    // one string, values in braces. no printf maze.\n    io::out($\"{user} {code} {ms}ms\\n\")\n",
    "output": "ada 200 12ms",
    "label": "format.ura",
    "lang": "ura",
    "notes": [
      "\\{ and \\} write a literal brace. A struct inside {} uses operator $ when the struct defines it.",
      "Empty text in an expression is String::new(\"\")."
    ]
  },
  {
    "slug": "language/dollar",
    "kicker": "values",
    "title": "operator $",
    "text": "operator $ lets a struct print itself inside {p}. The format string stays short.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n\noperator $(p &Point) String:\n    return $\"({p.x}, {p.y})\"\n\nfn main():\n    p Point = { x: 2, y: 7 }\n    io::out($\"hit {p}\\n\")\n",
    "output": "hit (2, 7)",
    "label": "dollar.ura",
    "lang": "ura",
    "notes": [
      "The operator takes &Struct and returns String. A struct with no operator $ prints its fields."
    ]
  },
  {
    "slug": "language/if",
    "kicker": "control",
    "title": "if",
    "text": "if, elif, and else pick a path. Mid-line, if gives a value: band = if score >= 90: \"high\" elif score >= 60: \"mid\" else: \"low\".",
    "code": "use \"@/core\"\n\nfn main():\n    port i32 = 0\n    if port == 0:\n        io::out(\"default port\\n\")\n    elif port == 8080:\n        io::out(\"already set\\n\")\n    else:\n        io::out(\"custom port\\n\")\n\n    // if as a value: keep the whole if/elif/else on one line\n    score i32 = 81\n    band String = if score >= 90: \"high\" elif score >= 60: \"mid\" else: \"low\"\n    io::out($\"{band}\\n\")\n",
    "output": "default port\nmid",
    "label": "if.ura",
    "lang": "ura",
    "notes": [
      "A value if needs an else. elif chains more tests. Keep a value if on one line: a newline before elif is a syntax error. Nested ifs are normal indented blocks.",
      "The condition is a bool. Comparisons, and, or, and not all produce one."
    ]
  },
  {
    "slug": "language/while",
    "kicker": "control",
    "title": "while",
    "text": "while repeats a block while the condition stays true.",
    "code": "use \"@/core\"\n\nfn main():\n    n i32 = 0\n    while n < 3:  // repeat while true\n        io::out($\"{n}\\n\")\n        n += 1\n",
    "output": "0\n1\n2",
    "label": "while.ura",
    "lang": "ura",
    "notes": [
      "while True with break is an open loop. continue skips to the next test. return leaves the function."
    ]
  },
  {
    "slug": "language/for",
    "kicker": "control",
    "title": "for",
    "text": "for walks a Range, an Array, or a struct with operator in.",
    "code": "use \"@/core\"\n\nfn main():\n    // 1 inclusive, 4 exclusive\n    for n in Range::new(1, 4):\n        io::out($\"{n}\\n\")\n\n    names Array<String>\n    names.push(String::new(\"ada\"))\n    names.push(String::new(\"grace\"))\n    for name in names:\n        io::out($\"{name}\\n\")\n",
    "output": "1\n2\n3\nada\ngrace",
    "label": "for.ura",
    "lang": "ura",
    "notes": [
      "for name in names copies each Array item into name. Change items through an index when you need to write.",
      "operator in takes the collection, a ref to the index, and a ref to the item, and returns bool."
    ]
  },
  {
    "slug": "language/break",
    "kicker": "control",
    "title": "break",
    "text": "break leaves the nearest loop. continue skips the rest of that turn.",
    "code": "use \"@/core\"\n\nfn main():\n    i i32 = 0\n    while True:\n        i += 1\n        if i == 2:\n            continue  // skip the rest of this turn\n        io::out($\"{i}\\n\")\n        if i == 3:\n            break  // leave the loop\n",
    "output": "1\n3",
    "label": "break.ura",
    "lang": "ura",
    "notes": [
      "break inside match leaves the match, not the enclosing loop. continue always talks to the loop."
    ]
  },
  {
    "slug": "language/match",
    "kicker": "control",
    "title": "match",
    "text": "match picks a case. default runs when nothing else matches. Mid-line, match gives a value.",
    "code": "use \"@/core\"\n\nfn main():\n    n i32 = 2\n    match n:  // pick one case\n        case 1:\n            io::out(\"one\\n\")\n        case 2:\n            io::out(\"two\\n\")\n        default:  // when no case matches\n            io::out(\"other\\n\")\n\n    port Maybe<i32> = Maybe<i32>::some(8080)\n    listen i32 = match port:  // a match in this place gives a value\n        case some(v): v\n        case none():  0\n    io::out($\"{listen}\\n\")\n",
    "output": "two\n8080",
    "label": "match.ura",
    "lang": "ura",
    "notes": [
      "Keep every match at the same level as its caller. Bind the value, then match the next call. A match inside a case of another match is the nested form to avoid.",
      "When match is the right-hand side of =, put every value on the same line as its case, align those values in one column, and align every case with match.",
      "Maybe matches with case some(x) and case none(). Promise matches with case pending(), case ok(value), and case fail(text)."
    ]
  },
  {
    "slug": "language/assert",
    "kicker": "control",
    "title": "assert",
    "text": "assert(cond) stops the program when cond is false. Add a message: assert(cond, \"why\").",
    "code": "use \"@/core\"\n\nfn withdraw(balance i32, amount i32) i32:\n    assert(amount > 0, \"amount must be positive\")\n    assert(amount <= balance, \"not enough funds\")\n    return balance - amount\n\nfn main():\n    left i32 = withdraw(80, 25)\n    io::out($\"{left}\\n\")\n",
    "output": "55",
    "label": "assert.ura",
    "lang": "ura",
    "notes": [
      "The condition must be a bool. The optional message must be a string. A failed assert prints the file and the line."
    ]
  },
  {
    "slug": "language/fn",
    "kicker": "functions",
    "title": "fn",
    "text": "A function names its parameters and return type. Call it by name.",
    "code": "use \"@/core\"\n\nfn add(a i32, b i32) i32:  // params, then return type\n    return a + b\n\nfn main():\n    io::out($\"{add(2, 3)}\\n\")\n",
    "output": "5",
    "label": "fn.ura",
    "lang": "ura",
    "notes": [
      "fn add(a i32, b i32) i32: returns i32. A fn with no return type is void. A call may sit before the definition.",
      "A parameter passed by value is a copy. Use &T when the callee must change the caller."
    ]
  },
  {
    "slug": "language/return",
    "kicker": "functions",
    "title": "return",
    "text": "return leaves a function. A typed fn returns a value. A void fn can return with no value.",
    "code": "use \"@/core\"\n\nfn twice(n i32) i32:\n    return n * 2  // leave with a value\n\nfn greet(name String):\n    if name.size == 0:\n        return  // void fn leaves early\n    io::out($\"hello {name}\\n\")\n\nfn main():\n    io::out($\"{twice(4)}\\n\")\n    greet(\"ada\")\n    greet(String::new(\"\"))\n",
    "output": "8\nhello ada",
    "label": "return.ura",
    "lang": "ura",
    "notes": [
      "return inside a loop or a match still leaves the function. Code after return does not run."
    ]
  },
  {
    "slug": "language/poly",
    "kicker": "functions",
    "title": "Polymorphism",
    "text": "One name can have several parameter lists. The call picks the fn or method whose params fit. A return type alone cannot overload a name.",
    "code": "use \"@/core\"\n\nfn show(n i32):  // same name, different params\n    io::out($\"{n}\\n\")\n\nfn show(text String):\n    io::out($\"{text}\\n\")\n\nmod Box:\n    fn take(n i32):\n        io::out($\"n {n}\\n\")\n\n    fn take(text String):\n        io::out($\"{text}\\n\")\n\nfn main():\n    show(3)\n    show(\"hi\")\n    Box::take(4)\n    Box::take(\"ok\")\n",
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
    "lang": "ura",
    "notes": [
      "A nested fn can read locals of the function around it. Nested fns do not capture a moving target after that outer call ends."
    ]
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
    "title": "Caller",
    "text": "A call can take a trailing block. The block is the last argument.",
    "code": "use \"@/core\"\n\nstruct Req:\n    path String\n\nstruct Res:\n    data String\n    status i32\n\nstruct App:\n    port i32\n\n    fn get(path String, h fn(&Req) Res):\n        r Req = {path: path}\n        out Res = h(&r)\n        io::out($\"{out.status} {out.data}\\n\")\n\nfn main():\n    app App\n    app.get(\"/hello\", req &Req) Res:  // trailing block\n        return {data: \"hello\", status: 200}\n",
    "output": "200 hello",
    "label": "handlers.ura",
    "lang": "ura",
    "notes": [
      "HTTP routes use the same shape: app.get(\"/\", req &Req) Res: then the handler body."
    ]
  },
  {
    "slug": "language/pack",
    "kicker": "functions",
    "title": "Pack",
    "text": "fn join(...args) packs mixed extras as Array<Any>. Read arg.type, then cast with arg as T. io::out and io::err print the line.",
    "code": "use \"@/core\"\n\nfn join(...args) String:  // mixed extras become Array<Any>\n    text String\n    gap bool = False\n    for arg in args:\n        if gap:\n            text.push(' ')\n        gap = True\n        if arg.type == typeof(String):\n            text = text + (arg as String)\n        elif arg.type == typeof(i8[]):\n            text = text + String::new(arg as i8[])\n        elif arg.type == typeof(i32):\n            n i32 = arg as i32\n            text = text + String::new(n)\n        else:\n            text = text + $\"{arg.type}\"\n    return text\n\nfn main():\n    user String = \"ada\"\n    io::out($\"{join(\"login\", user, 200)}\\n\")\n    io::out($\"{join(\"cache\", \"miss\")}\\n\")\n    io::err($\"{join(\"db\", \"timeout\")}\\n\")\n",
    "output": "login ada 200\ncache miss",
    "label": "pack.ura",
    "lang": "ura",
    "notes": [
      "A Ura fn with a bare ... is rejected. C proto still uses ... for C variadic calls."
    ]
  },
  {
    "slug": "language/fields",
    "kicker": "structs",
    "title": "Fields",
    "text": "A struct holds named fields. Nested fields use a second dot. An empty struct is an error.",
    "code": "use \"@/core\"\n\nstruct User:  // named fields\n    name  String\n    score i32\n\nfn main():\n    u User\n    u.name = \"ada\"\n    u.score = 42\n    io::out($\"{u.name}: {u.score}\\n\")\n",
    "output": "ada: 42",
    "label": "fields.ura",
    "lang": "ura",
    "notes": [
      "A declared struct starts at zero. Write u.name = \"ada\" or fill a literal."
    ]
  },
  {
    "slug": "language/literals",
    "kicker": "structs",
    "title": "Struct literal",
    "text": "{ x: 3, y: 4 } builds a struct. An unnamed literal fills the type the left side already named. Array<Book> takes [{ title: \"Dune\", year: 1965 }].",
    "code": "use \"@/core\"\n\nstruct Book:\n    title String\n    year  i32\n\n    fn line():\n        io::out($\"  {self.title}  {self.year}\\n\")\n\noperator =(dst &Book, src &Book):\n    dst.title = src.title\n    dst.year = src.year\n\nfn main():\n    // the type on the left names the struct. no C/C++ cast.\n    shelf Array<Book> = [\n        { title: \"Dune\", year: 1965 },\n        { title: \"Neuromancer\", year: 1984 }\n    ]\n    io::out($\"shelf {shelf.size()}\\n\")\n    for book in shelf:\n        book.line()\n",
    "output": "shelf 2\n  Dune  1965\n  Neuromancer  1984",
    "label": "literals.ura",
    "lang": "ura",
    "notes": [
      "A missing field in a literal stays zero. The type on the left names the struct.",
      "A struct that owns a String needs operator = before Array push. Write that operator outside the struct."
    ],
    "more": [
      {
        "code": "use \"@/core\"\n\nstruct Query:\n    email String\n\nfn find(q Query) String:\n    return q.email\n\nfn main():\n    email String = \"ada@ura\"\n    found String = find({email: email})\n    io::out($\"{found}\\n\")\n",
        "output": "ada@ura",
        "label": "lookup.ura",
        "lang": "ura"
      }
    ]
  },
  {
    "slug": "language/unpack",
    "kicker": "structs",
    "title": "Unpack",
    "text": "A function can return an unnamed struct {name String, age i32}. {name, age} = pair() unpacks it.",
    "code": "use \"@/core\"\n\nfn pair() {name String, age i32}:\n    return {name: \"ada\", age: 36}\n\nfn main():\n    {name, age} = pair()\n    io::out($\"{name} {age}\\n\")\n",
    "output": "ada 36",
    "label": "unpack.ura",
    "lang": "ura",
    "notes": [
      "Unpack writes names that already exist, or declares them from the struct fields. A missing field is an error."
    ]
  },
  {
    "slug": "language/methods",
    "kicker": "structs",
    "title": "Methods",
    "text": "A method lives on the struct. self is the receiver. Methods with no fields belong in a mod.",
    "code": "use \"@/core\"\n\nstruct User:\n    name  String\n    score i32\n\n    fn line():  // method; self is the receiver\n        io::out($\"{self.name}: {self.score}\\n\")\n\nfn main():\n    u User\n    u.name = \"grace\"\n    u.score = 99\n    u.line()\n",
    "output": "grace: 99",
    "label": "methods.ura",
    "lang": "ura",
    "notes": [
      "Inside a method, a bare field or method name is an error. Write self.name. A method on a &Struct receiver can change the original."
    ]
  },
  {
    "slug": "language/operators",
    "kicker": "structs",
    "title": "Operators",
    "text": "A struct can define +, ==, [], and other operators.",
    "code": "use \"@/core\"\n\nstruct Vec:\n    x i32\n    y i32\n\noperator + (a &Vec, b &Vec) Vec:  // a + b calls this\n    return {x: a.x + b.x, y: a.y + b.y}\n\nfn main():\n    a Vec = {x: 1, y: 2}\n    b Vec = {x: 3, y: 4}\n    c Vec = a + b\n    io::out($\"{c.x} {c.y}\\n\")\n",
    "output": "4 6",
    "label": "operators.ura",
    "lang": "ura",
    "notes": [
      "Overloads sit outside the struct: operator + (a &Vec, b &Vec) Vec. += needs its own operator.",
      "operator [] must return an address, so an item can be read and written. operator == returns bool."
    ],
    "rows": [
      {
        "name": "+ - * / %",
        "use": "Arithmetic on numbers, and overloads on structs."
      },
      {
        "name": "== != < > <= >=",
        "use": "Comparisons. is is the same as ==."
      },
      {
        "name": "[] []=",
        "use": "Index read and write. [] returns a ref."
      },
      {
        "name": "=",
        "use": "Copy. A plain struct copies field by field."
      },
      {
        "name": "$",
        "use": "Format a struct as String."
      },
      {
        "name": "in",
        "use": "Lets for walk a struct."
      },
      {
        "name": "clean",
        "use": "Runs when the value leaves, or when clean(x) is called."
      }
    ]
  },
  {
    "slug": "language/static",
    "kicker": "structs",
    "title": "Static",
    "text": "pub fn has no self. Call it with Type::name.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n\n    pub fn new(x i32, y i32) Point:  // no self\n        return {x: x, y: y}\n\nfn main():\n    p Point = Point::new(2, 3)\n    io::out($\"{p.x} {p.y}\\n\")\n",
    "output": "2 3",
    "label": "static.ura",
    "lang": "ura",
    "notes": [
      ":: on an instance method is an error. A pub fn called with . is an error."
    ]
  },
  {
    "slug": "language/pubvar",
    "kicker": "structs",
    "title": "pub values",
    "text": "A pub field is one shared value. Read and write it with Type::name.",
    "code": "use \"@/core\"\n\nstruct Counter:\n    n i32\n    pub total i32 = 1  // one shared value\n\nfn main():\n    a Counter\n    b Counter\n    a.n = 2\n    b.n = 3\n    Counter::total = Counter::total + a.n + b.n\n    io::out($\"{Counter::total}\\n\")\n",
    "output": "6",
    "label": "pubvar.ura",
    "lang": "ura",
    "notes": [
      "Every instance sees the same Counter::total. pub may only sit inside a struct. A pub value is set before main and before any top-level code runs. Two structs, and a plain variable, can share a pub name: Counter::total and Timer::total stay apart."
    ]
  },
  {
    "slug": "language/from",
    "kicker": "structs",
    "title": "from",
    "text": "from copies fields and methods from another struct.",
    "code": "use \"@/core\"\n\nstruct Box:\n    w i32\n    h i32\n\n    fn area() i32:\n        return self.w * self.h\n\nstruct Label from Box:  // reuses fields and methods\n    title String\n\n    fn show():\n        io::out($\"{self.title}: {self.area()}\\n\")\n\nfn main():\n    b Label\n    b.w = 4\n    b.h = 5\n    b.title = \"panel\"\n    b.show()\n",
    "output": "panel: 20",
    "label": "from.ura",
    "lang": "ura",
    "notes": [
      "A child can override a parent method. Dropping a child cleans the child first, then the parent. A struct cannot inherit itself. from is a keyword: a variable or a parameter named from is an error. Pick start, or source."
    ]
  },
  {
    "slug": "language/spec",
    "kicker": "specs",
    "title": "spec",
    "text": "A spec is a tagged value. match reads the case.",
    "code": "use \"@/core\"\n\nspec Age:  // tagged result\n    ok(years i32)\n    too_old()\n    none()\n\nfn report(a Age):\n    match a:  // every case\n        case ok(years):\n            io::out($\"age {years}\\n\")\n        case too_old():\n            io::out(\"rejected\\n\")\n        case none():\n            io::out(\"missing\\n\")\n\nfn main():\n    report(Age::ok(21))\n    report(Age::too_old())\n    report(Age::none())\n",
    "output": "age 21\nrejected\nmissing",
    "label": "spec.ura",
    "lang": "ura",
    "notes": [
      "Build a case with Age::ok(21). A case with data needs its values. match may leave a case out; that case does nothing.",
      "sizeof a spec is the tag plus room for the biggest case."
    ]
  },
  {
    "slug": "language/maybe",
    "kicker": "specs",
    "title": "Maybe",
    "text": "Maybe<T> is some(value) or none(). match as a value unwraps it.",
    "code": "use \"@/core\"\n\nfn main():\n    raw String = \"9090\"\n    given Maybe<String> = Maybe<String>::some(raw)\n    port i32 = match given:\n        case some(text): text.to<i32>()\n        case none():     8080\n    io::out($\"{port}\\n\")\n\n    missing Maybe<String> = Maybe<String>::none()\n    fallback i32 = match missing:\n        case some(text): text.to<i32>()\n        case none():     8080\n    io::out($\"{fallback}\\n\")\n",
    "output": "9090\n8080",
    "label": "maybe.ura",
    "lang": "ura",
    "notes": [
      "Match Maybe with case some(x) and case none(). Map.get returns Maybe<V>."
    ]
  },
  {
    "slug": "language/promise",
    "kicker": "specs",
    "title": "Promise",
    "text": "Promise<T> is pending, ok(value), or fail(text).",
    "code": "use \"@/core\"\n\nfn main():\n    // pending, ok(value), or fail(text)\n    p Promise<i32> = Promise<i32>::ok(7)\n    match p:\n        case ok(n):\n            io::out($\"{n}\\n\")\n        case fail(text):\n            io::out(text.chars())\n        case pending():\n            io::out(\"wait\\n\")\n",
    "output": "7",
    "label": "promise.ura",
    "lang": "ura",
    "notes": [
      "File::open, Json::parse, and many I/O calls return Promise. Status is pending, ok(), or fail(text) with no ok payload."
    ]
  },
  {
    "slug": "language/template",
    "kicker": "templates",
    "title": "template",
    "text": "template<T> builds a struct or function for each type. Hold<String> and Hold<i32> are different instances.",
    "code": "use \"@/core\"\n\ntemplate<T>:  // one Hold per type\n    struct Hold:\n        value T\n        label String\n\n        fn get() T:\n            return self.value\n\n        fn line():\n            io::out($\"{self.label}  {self.value}\\n\")\n\nfn main():\n    title Hold<String> = { value: \"Dune\", label: \"book\" }\n    year Hold<i32> = { value: 1965, label: \"year\" }\n    title.line()\n    year.line()\n    io::out($\"held {title.get()}\\n\")\n",
    "output": "book  Dune\nyear  1965\nheld Dune",
    "label": "templates.ura",
    "lang": "ura",
    "notes": [
      "Box<i32> and Box<i8> are different instances. Call a template fn with twice<i32>(5).",
      "A template needs its type arguments. Too many or too few is an error."
    ]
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
    "text": "mod groups names. Call a member with catalog::titles. The sample stores titles in catalog and prints titles[0].",
    "code": "use \"@/core\"\n\nmod catalog:\n    titles Array<String> = [\"Dune\", \"Neuromancer\", \"Kindred\"]\n\nfn main():\n    io::out($\"{catalog::titles[0]}\\n\")\n",
    "output": "Dune",
    "label": "mod.ura",
    "lang": "ura",
    "notes": [
      "A nested module is ui::color::name(). A member called with . is an error.",
      "A module may be used before it is declared in the same file.",
      "mod holds constants, lists, enums, structs, and functions."
    ]
  },
  {
    "slug": "language/use",
    "kicker": "modules",
    "title": "use",
    "text": "use pastes another Ura file into this compile. use \"@/core\" loads a package. use \"./helper\" loads a sibling.",
    "code": "use \"@/core\"\nuse \"@/cstd\"\n\nfn main():\n    io::out(\"core loaded\\n\")\n    cstd::dprintf(1, \"cstd loaded\\n\")\n",
    "output": "core loaded\ncstd loaded",
    "label": "use.ura",
    "lang": "ura",
    "notes": [
      "@/name looks in the project @/ links, then ~/.ura/deps. ura install writes those links from ura.lock.",
      "A folder package is name/_.ura. A single file package is name.ura."
    ]
  },
  {
    "slug": "language/link",
    "kicker": "modules",
    "title": "link",
    "text": "link \"m\" asks the linker for a C library. proto then names the C functions you call.",
    "code": "use \"@/core\"\n\nlink \"m\"  // ask the linker for libm\nproto sqrt(x f64) f64\n\nfn main():\n    io::out($\"{sqrt(9.0)}\\n\")\n",
    "output": "3.000000",
    "label": "link.ura",
    "lang": "ura",
    "notes": [
      "cstd already wraps much of libc and libm. Use link when you call a C library that is not in a Ura package."
    ]
  },
  {
    "slug": "language/packages",
    "kicker": "packages",
    "title": "Packages",
    "text": "A package is a repo. ura install fetches it into ~/.ura/deps. use \"@/core\" loads core.",
    "code": "ura install core",
    "label": "install",
    "lang": "bash",
    "notes": [
      "ura.lock is written by ura. Keep it in git. Each line is dep name version url.",
      "ura update takes the newest safe version of each package. ura list shows what you have. ura remove json forgets a package.",
      "The versions page lists the tag and commit each repo publishes. The history page lists recent GitHub commits for the compiler and the libraries.",
      "ura init --dep writes a library. @/ is gitignored because it is a set of links into ~/.ura/deps.",
      "Load a library with use \"@/name\". A namespace is called as io::out or test::same. A local value starts with Type::new. A resource starts with Type::open and returns Promise. A facade starts with Type::new(backend), then open. Gpu::open picks the first backend that answers.",
      "Bind a failed open with match. The fail arm calls io::fatal(why) and returns. case ok(got): got keeps the value. A statement match can call io::fatal(why) on the same line as case fail. Work through methods, then drop the value or call close when the status matters."
    ],
    "more": [
      {
        "code": "dep core 0.0.1 https://github.com/uranest/core\n",
        "label": "ura.lock",
        "lang": "text"
      },
      {
        "code": "use \"@/core\"\n\nfn main():\n    names Array<String> = [\"ada\", \"grace\"]\n    ages Map<String, i32>\n    ages[\"ada\"] = 36\n    io::out($\"{names[0]} {names.size()} {ages.size()} {max::i32Type}\\n\")\n",
        "output": "ada 2 1 2147483647",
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
    "lang": "ura",
    "notes": [
      "Pass &u into a &User parameter to change the original. p1 = &p2 rebinds the ref. p1 = p2 copies the value.",
      "A ref to a literal or to a different type is an error. Missing & on a ref argument is an error."
    ]
  },
  {
    "slug": "language/copy",
    "kicker": "memory",
    "title": "Copy",
    "text": "operator = builds a copy. A plain struct copies field by field.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n    tag i32\n\noperator =(dst &Point, src &Point):  // runs on copy\n    dst = {\n        x: src.x,\n        y: src.y,\n        tag: 99,\n    }\n\nfn main():\n    a Point = {\n        x: 3,\n        y: 4,\n        tag: 1,\n    }\n    b Point = a\n    io::out($\"{b.x} {b.y} {b.tag}\\n\")\n",
    "output": "3 4 99",
    "label": "copy.ura",
    "lang": "ura",
    "notes": [
      "A call result is moved, not copied. A struct with operator clean and no operator = cannot be copied or passed by value.",
      "Reassignment cleans the old value, then copies."
    ]
  },
  {
    "slug": "language/clean",
    "kicker": "memory",
    "title": "clean",
    "text": "operator clean runs when a value leaves its scope. clean(x) runs it now and clears the slot.",
    "code": "use \"@/core\"\n\nstruct Note:\n    n i32\n\noperator clean (note &Note):  // runs when note leaves\n    io::out($\"clean {note.n}\\n\")\n\nfn main():\n    a Note = { n: 3 }\n    clean(a)  // clean now, then the slot is empty\n    io::out(\"after\\n\")\n",
    "output": "clean 3\nafter\nclean 0",
    "label": "clean.ura",
    "lang": "ura",
    "notes": [
      "Locals clean at the end of the block, in reverse order. return unwinds every scope and keeps the returned local.",
      "operator clean takes one &Struct. A struct with no operator clean calls nothing."
    ]
  },
  {
    "slug": "language/heap",
    "kicker": "arena",
    "title": "Heap",
    "text": "Heap::arena is a bump allocator. Use it for a batch of short-lived bytes.",
    "code": "use \"@/core\"\n\nfn main():\n    a Heap = Heap::arena(64)  // bump allocator\n    p i8[] = a.alloc(3)       // 3 bytes from a\n    p[0] = ('A' as i8)\n    p[1] = ('B' as i8)\n    p[2] = 0 as i8\n    io::out($\"{p}\\n\")\n",
    "output": "AB",
    "label": "heap.ura",
    "lang": "ura",
    "notes": [
      "Heap::new is a general heap. Array can reserve from a Heap. @heap sends growth to one Heap until @end."
    ]
  },
  {
    "slug": "language/enums",
    "kicker": "language",
    "title": "Enums",
    "text": "An enum is a named set of variants. Match with Enum::variant.",
    "code": "use \"@/core\"\n\nenum Color:  // named variants\n    red\n    green\n    blue\n\nfn main():\n    c Color = Color::green\n    match c:\n        case Color::red:\n            io::out(\"red\\n\")\n        case Color::green:\n            io::out(\"green\\n\")\n        case Color::blue:\n            io::out(\"blue\\n\")\n",
    "output": "green",
    "label": "enums.ura",
    "lang": "ura",
    "notes": [
      "Auto values start at 0 and count up. An explicit value resets the counter. Variants may sit on one line, comma-separated.",
      "A variant is not an i32 without a cast. Two enums with the same variant name are different types."
    ]
  },
  {
    "slug": "language/if-macro",
    "kicker": "macros",
    "title": "@if",
    "text": "@if keeps a branch at compile time. @elif, @else, and @end finish it.",
    "code": "use \"@/core\"\n\nfn main():\n    // kept only when this matches at compile time\n    @if os == \"linux\":\n        io::out(\"linux\\n\")\n    @elif os == \"macos\":\n        io::out(\"macos\\n\")\n    @elif os == \"windows\":\n        io::out(\"windows\\n\")\n    @else:\n        io::out(\"other\\n\")\n    @end\n\n    @if arch == \"x86_64\" or arch == \"arm64\":\n        io::out(\"wide arch\\n\")\n    @end\n\n    @if has(\"m\"):\n        io::out(\"libm is here\\n\")\n    @else:\n        io::out(\"libm missing\\n\")\n    @end\n",
    "output": "linux\nwide arch\nlibm is here",
    "label": "if-macro.ura",
    "lang": "ura",
    "notes": [
      "@if checks os, arch, and has(\"lib\"). os is linux, macos, or windows. arch is x86_64, arm64, and the other compiler names.",
      "A branch that does not match is dropped before parse, so names in that branch are never checked."
    ]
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
    "lang": "ura",
    "notes": [
      "A job can read locals from the surrounding function. Those captures stay alive until wait()."
    ]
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
    "lang": "ura",
    "notes": [
      "proto printf(fmt i8[], ...) i32 is a C variadic. A Ura string passed to i8[] uses the raw bytes."
    ]
  },
  {
    "slug": "language/raw",
    "kicker": "values",
    "title": "Raw arrays",
    "text": "T[] is a raw C array. Prefer Array<T> in new code.",
    "code": "use \"@/core\"\n\nfn main():\n    xs i32[] = [4, 5, 6]  // raw C array\n    io::out($\"{xs[1]}\\n\")\n",
    "output": "5",
    "label": "raw.ura",
    "lang": "ura",
    "notes": [
      "A string literal can fill i8[]. Indexing writes a slot. There is no size field on T[]."
    ]
  },
  {
    "slug": "library/core",
    "kicker": "library",
    "title": "core",
    "text": "use \"@/core\" loads String, Array, Map, Set, Range, Maybe, Promise, Heap, Pool, io, os, fs, net, time, max, and min. ura install core fetches it.",
    "code": "use \"@/core\"\n\nfn main():\n    names Array<String> = [\"ada\", \"grace\"]\n    ages Map<String, i32>\n    ages[\"ada\"] = 36\n    io::out($\"{names[0]} {names.size()} {ages.size()} {max::i32Type}\\n\")\n",
    "output": "ada 2 1 2147483647",
    "label": "core.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core",
    "notes": [
      "core depends on cstd. Mutex, Cond, Thread, File, Socket, and Watch live here too.",
      "There is no math package. libm lives in cstd: cstd::sin, cstd::sqrt, cstd::PI.",
      "fs::list, fs::walk, fs::stamp, and os::self live in core. Stamp watches file times."
    ],
    "rows": [
      {
        "name": "String",
        "use": "Growable text. String::new(\"\") builds empty text."
      },
      {
        "name": "Array<T>",
        "use": "Growable list. push, index, for in."
      },
      {
        "name": "Map / Set",
        "use": "Keys and unique values."
      },
      {
        "name": "Maybe / Promise",
        "use": "some or none. pending, ok, or fail."
      },
      {
        "name": "io / os / fs",
        "use": "Print, arguments, files, and directories."
      },
      {
        "name": "Heap / Pool",
        "use": "Arena bytes, threads, and processes."
      }
    ]
  },
  {
    "slug": "library/string",
    "kicker": "core",
    "title": "String",
    "text": "String is text with a size. upper, find, trim, to<T>(), and + live on it. A later line that starts with a quote joins the string.",
    "code": "use \"@/core\"\n\nfn main():\n    raw String = \"  Ada Lovelace  \"\n    name String = raw.trim()\n    io::out($\"{name}\\n\")\n    io::out($\"{name.upper()}\\n\")\n    io::out($\"{name.lower()} {name.substr(0, 3)}\\n\")\n    if name.contains(\"Love\"):\n        io::out(\"found\\n\")\n    if name.startsWith(\"Ada\") and name.endsWith(\"lace\"):\n        io::out(\"ada\\n\")\n    text String = \"-42\"\n    io::out($\"{text.to<i32>()}\\n\")\n    empty String = String::new(\"\")\n    io::out($\"empty {empty.size}\\n\")\n",
    "output": "Ada Lovelace\nADA LOVELACE\nada lovelace Ada\nfound\nada\n-42\nempty 0",
    "label": "string.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core",
    "notes": [
      "String::new(\"text\") and String::new(n) build a String. chars() returns i8[]. size and size() are the length.",
      "trim, upper, lower, substr, replace, repeat, reverse, find, contains, startsWith, and endsWith are the usual edits."
    ],
    "rows": [
      {
        "name": "String::new",
        "use": "Build from i8[] or from an i32."
      },
      {
        "name": "trim / upper",
        "use": "Strip edges, or make a new upper-case String."
      },
      {
        "name": "find / contains",
        "use": "Search for a substring."
      },
      {
        "name": "to<T>()",
        "use": "Parse a number from the text."
      },
      {
        "name": "+ / +=",
        "use": "Join text. += appends in place."
      }
    ]
  },
  {
    "slug": "library/array",
    "kicker": "core",
    "title": "Array",
    "text": "Array<T> grows. cols Array<String> = [\"id\", \"title\", \"copies\"] builds the list in one line. resize makes room, then index writes a slot.",
    "code": "use \"@/core\"\n\nfn main():\n    scores Array<i32> = [10, 20]\n    scores.push(30)\n    scores.insert(1, 15)\n    last i32 = scores.pop()\n    slots Array<i32>\n    slots.resize(4)\n    slots[1] = 20\n    slots[3] = 40\n    io::out($\"{scores.size()} {scores[1]} {last} {slots[1]} {slots[2]} {slots.size()}\\n\")\n",
    "output": "3 15 30 20 0 4",
    "label": "array.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core",
    "notes": [
      "push, insert, pop, remove, reverse, clear, first, last, and isEmpty are on Array. for name in list walks items by value."
    ],
    "rows": [
      {
        "name": "push / pop",
        "use": "Add at the end, or take the last item."
      },
      {
        "name": "insert / remove",
        "use": "Edit a slot and shift the rest."
      },
      {
        "name": "resize",
        "use": "Set the length. New slots start at zero."
      },
      {
        "name": "size / isEmpty",
        "use": "Length, or whether the list is empty."
      }
    ]
  },
  {
    "slug": "library/map",
    "kicker": "core",
    "title": "Map",
    "text": "Map<K, V> stores keys. ages[\"ada\"] = 36 writes a key. size(), contains(), keys(), and order() are methods. get returns Maybe<V>.",
    "code": "use \"@/core\"\n\nfn main():\n    ports Map<String, i32>\n    ports[\"http\"] = 80\n    ports[\"https\"] = 443\n    ports[\"ssh\"] = 22\n    io::out($\"entries {ports.size()}\\n\")\n    for name in ports.order():\n        io::out($\"{name} {ports[name]}\\n\")\n    if ports.contains(\"ftp\"):\n        io::out(\"ftp yes\\n\")\n    else:\n        io::out(\"ftp missing\\n\")\n",
    "output": "entries 3\nhttp 80\nhttps 443\nssh 22\nftp missing",
    "label": "map.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core",
    "notes": [
      "Map::new() builds an empty map. size(), contains(), remove(), keys(), order(), and clear() are methods. keys() is sorted. order() is insertion order. Keys need operator < and ==."
    ],
    "rows": [
      {
        "name": "[] / []=",
        "use": "Read a key, or write a key. get returns Maybe<V>."
      },
      {
        "name": "contains() / remove()",
        "use": "Test a key, or drop it."
      },
      {
        "name": "keys() / order() / size()",
        "use": "Sorted keys, insertion order, and how many entries."
      }
    ]
  },
  {
    "slug": "library/set",
    "kicker": "core",
    "title": "Set",
    "text": "Set<T> keeps unique values. add twice still counts once.",
    "code": "use \"@/core\"\n\nfn main():\n    seen Set<String> = Set<String>::new()\n    seen.add(\"ada\")\n    seen.add(\"ada\")\n    seen.add(\"grace\")\n    seen.remove(\"grace\")\n    io::out($\"{seen.size()} {seen.contains(\"ada\")} {seen.contains(\"grace\")}\\n\")\n",
    "output": "1 True False",
    "label": "set.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core",
    "notes": [
      "Set::new() builds an empty set. contains, remove, size, clear, and isEmpty live on Set."
    ]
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
    "github": "https://github.com/uranest/core",
    "notes": [
      "The stop value is exclusive. Range::new(1, 5) yields 1, 2, 3, 4. A step argument walks by more than one."
    ]
  },
  {
    "slug": "library/io",
    "kicker": "core",
    "title": "io",
    "text": "io::out writes stdout. io::err writes stderr. io::cyan and io::reset color a terminal.",
    "code": "use \"@/core\"\n\nfn main():\n    io::out(\"listening on 8080\\n\")\n    io::err(\"bind failed, retrying\\n\")\n    io::out($\"{io::cyan}ready{io::reset}\\n\")\n    io::info(\"info line\")\n",
    "output": "listening on 8080\nbind failed, retrying\n\u001b[36mready\u001b[0m\ninfo line",
    "label": "io.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core",
    "notes": [
      "io::info and io::warn write a labeled line. io::readline reads one line from stdin."
    ]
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
    "text": "os::argc is the argument count. os::argv holds the arguments. os::self is this program's path.",
    "code": "use \"@/core\"\n\nfn main():\n    // argc is how many arguments\n    io::out($\"{os::argc}\\n\")\n    io::out($\"{fs::baseName(os::self())}\\n\")\n",
    "output": "1\nmain",
    "label": "os.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core",
    "notes": [
      "os::cpuCount is the processor count. os::cwd is the current directory. os::args() rebuilds argv as Array<String>. os::self is the running binary path."
    ]
  },
  {
    "slug": "library/cstd",
    "kicker": "library",
    "title": "cstd",
    "text": "ura install cstd. C calls live in mod cstd. dprintf writes to a file descriptor. 1 is stdout. C d_name stays the first name byte. Ura builds a String from those name bytes. A Ura String cannot overlay Linux dirent.",
    "code": "use \"@/cstd\"\n\nfn main():\n    // fd 1 is stdout\n    cstd::dprintf(1, \"hello from cstd\\n\")\n    mem i8[] = cstd::malloc(8)\n    cstd::free(mem)\n    cstd::dprintf(1, \"sqrt %.0f\\n\", cstd::sqrt(9.0))\n    return\n",
    "output": "hello from cstd\nsqrt 3",
    "label": "cstd.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/cstd",
    "notes": [
      "malloc, free, memcpy, and the libm names such as sqrt and sin live in cstd. Keep the C names as they are.",
      "direntName returns i8[]. String::new copies those bytes. The C field is not a String."
    ]
  },
  {
    "slug": "library/fs",
    "kicker": "core",
    "title": "fs",
    "text": "File opens paths. Directory work lives in mod fs: mkdir, list, walk, stamp, join, and remove.",
    "code": "use \"@/core\"\n\nfn main():\n    match fs::mkdir(\"notes\"):\n        case ok():\n            io::out(\"made notes\\n\")\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err(\"mkdir pending\\n\")\n    names Array<String> = fs::list(\"notes\")\n    io::out($\"notes {names.size()}\\n\")\n    if fs::exists(\"notes\"):\n        io::out(\"notes exists\\n\")\n    match fs::remove(\"notes\"):\n        case ok():\n            io::out(\"removed notes\\n\")\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err(\"remove pending\\n\")\n",
    "output": "made notes\nnotes 0\nnotes exists\nremoved notes",
    "label": "fs.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/core",
    "notes": [
      "File::open reads. File::create creates. File::append opens for append. read, readfull, write, and close live on File.",
      "fs::list names one folder. fs::walk lists files under a folder. fs::join, fs::dirName, and fs::baseName edit a path. fs::stamp reads the file time. Stamp::new watches a list of paths; changed() is true after a write.",
      "fs::isFile, fs::isDir, and fs::rename are the other directory calls. Stat::new reads size and kind. os::self is this program's path."
    ]
  },
  {
    "slug": "library/graphics",
    "kicker": "library",
    "title": "graphics",
    "text": "ura install graphics. Pick one backend: use \"@/graphics\" (SDL2 default), use \"@/graphics/raylib\", or use \"@/graphics/opengl\". The sample below uses the SDL2 default. Needs the matching native library from the package Makefile, and a display. LEFT and RIGHT move the paddle. ESC closes.",
    "code": "use \"@/core\"\nuse \"@/graphics\"\nuse \"./vec\"\nuse \"./rect\"\nuse \"./paint\"\nuse \"./paddle\"\nuse \"./ball\"\n\nfn main():\n    window Window = match Window::open(\"catch\", court::width, court::height):\n                    case fail(why):\n                        io::fatal(why)\n                        return\n                    case ok(got): got\n\n    pixels Array<Color>\n    pixels.resize(court::width * court::height)\n\n    paddle Paddle = Paddle::new()\n    ball Ball = Ball::new()\n    event Event\n    night Color = Color::new(18, 22, 30, 255)\n    leaf Color = Color::new(70, 200, 110, 255)\n    gold Color = Color::new(240, 176, 64, 255)\n    io::out(\"catch\\n\")\n    io::out(\"LEFT RIGHT move, ESC closes\\n\")\n\n    while window.is_open():\n        while window.poll(&event):\n            paddle.steer(event, &window)\n\n        paddle.step()\n        ball.step(paddle.box())\n\n        paint(&pixels, Rect::new(0, 0, court::width, court::height), night)\n        paint(&pixels, paddle.box(), leaf)\n        paint(&pixels, ball.box(), gold)\n        match window.draw(&pixels):\n            case fail(why):\n                io::err($\"{why}\\n\")\n                window.close()\n            case pending():\n            case ok():\n        window.present()\n    io::out(\"closed\\n\")\n",
    "output": "",
    "label": "graphics.ura",
    "lang": "ura",
    "run": false,
    "files": [
      {
        "file": "graphics.ura",
        "code": "use \"@/core\"\nuse \"@/graphics\"\nuse \"./vec\"\nuse \"./rect\"\nuse \"./paint\"\nuse \"./paddle\"\nuse \"./ball\"\n\nfn main():\n    window Window = match Window::open(\"catch\", court::width, court::height):\n                    case fail(why):\n                        io::fatal(why)\n                        return\n                    case ok(got): got\n\n    pixels Array<Color>\n    pixels.resize(court::width * court::height)\n\n    paddle Paddle = Paddle::new()\n    ball Ball = Ball::new()\n    event Event\n    night Color = Color::new(18, 22, 30, 255)\n    leaf Color = Color::new(70, 200, 110, 255)\n    gold Color = Color::new(240, 176, 64, 255)\n    io::out(\"catch\\n\")\n    io::out(\"LEFT RIGHT move, ESC closes\\n\")\n\n    while window.is_open():\n        while window.poll(&event):\n            paddle.steer(event, &window)\n\n        paddle.step()\n        ball.step(paddle.box())\n\n        paint(&pixels, Rect::new(0, 0, court::width, court::height), night)\n        paint(&pixels, paddle.box(), leaf)\n        paint(&pixels, ball.box(), gold)\n        match window.draw(&pixels):\n            case fail(why):\n                io::err($\"{why}\\n\")\n                window.close()\n            case pending():\n            case ok():\n        window.present()\n    io::out(\"closed\\n\")\n"
      },
      {
        "file": "vec.ura",
        "code": "struct Vec:\n    x i32\n    y i32\n\n    pub fn new(x i32, y i32) Vec:\n        return {\n            x: x,\n            y: y\n        }\n\noperator + (left &Vec, right &Vec) Vec:\n    return Vec::new(left.x + right.x, left.y + right.y)\n\noperator - (left &Vec, right &Vec) Vec:\n    return Vec::new(left.x - right.x, left.y - right.y)\n\noperator += (left &Vec, right &Vec):\n    left.x += right.x\n    left.y += right.y\n\noperator == (left &Vec, right &Vec) bool:\n    return left.x == right.x and left.y == right.y\n"
      },
      {
        "file": "rect.ura",
        "code": "use \"./vec\"\n\nstruct Rect:\n    x i32\n    y i32\n    w i32\n    h i32\n\n    pub fn new(x i32, y i32, w i32, h i32) Rect:\n        return {\n            x: x,\n            y: y,\n            w: w,\n            h: h\n        }\n\n    fn right() i32:\n        return self.x + self.w\n\n    fn bottom() i32:\n        return self.y + self.h\n\n    fn hits(other Rect) bool:\n        if self.right() <= other.x:\n            return False\n        if other.right() <= self.x:\n            return False\n        if self.bottom() <= other.y:\n            return False\n        if other.bottom() <= self.y:\n            return False\n        return True\n\noperator + (box &Rect, delta &Vec) Rect:\n    return Rect::new(box.x + delta.x, box.y + delta.y, box.w, box.h)\n\noperator == (left &Rect, right &Rect) bool:\n    samePos bool = Vec::new(left.x, left.y) == Vec::new(right.x, right.y)\n    return samePos and left.w == right.w and left.h == right.h\n"
      },
      {
        "file": "paint.ura",
        "code": "use \"@/core\"\nuse \"@/graphics\"\nuse \"./rect\"\n\nmod court:\n    width i32 = 320\n    height i32 = 200\n\nfn paint(pixels &Array<Color>, box Rect, color Color):\n    x0 i32 = box.x\n    y0 i32 = box.y\n    x1 i32 = box.right()\n    y1 i32 = box.bottom()\n    if x0 < 0:\n        x0 = 0\n    if y0 < 0:\n        y0 = 0\n    if x1 > court::width:\n        x1 = court::width\n    if y1 > court::height:\n        y1 = court::height\n    for y in Range::new(y0, y1):\n        row i32 = y * court::width\n        for x in Range::new(x0, x1):\n            pixels[row + x] = color\n"
      },
      {
        "file": "paddle.ura",
        "code": "use \"@/core\"\nuse \"@/graphics\"\nuse \"./rect\"\nuse \"./paint\"\n\nstruct Paddle:\n    x i32\n    speed i32\n\n    pub fn new() Paddle:\n        return {\n            x: 130,\n            speed: 0\n        }\n\n    fn box() Rect:\n        return Rect::new(self.x, court::height - 14, 60, 10)\n\n    fn steer(event Event, window &Window):\n        if event.kind == EventKind::KEY_DOWN:\n            if event.key == Key::LEFT:\n                self.speed = -4\n            if event.key == Key::RIGHT:\n                self.speed = 4\n            if event.key == Key::ESCAPE:\n                window.close()\n        if event.kind == EventKind::KEY_UP:\n            if event.key == Key::LEFT and self.speed < 0:\n                self.speed = 0\n            if event.key == Key::RIGHT and self.speed > 0:\n                self.speed = 0\n\n    fn step():\n        self.x += self.speed\n        if self.x < 0:\n            self.x = 0\n        edge i32 = court::width - 60\n        if self.x > edge:\n            self.x = edge\n"
      },
      {
        "file": "ball.ura",
        "code": "use \"@/core\"\nuse \"./vec\"\nuse \"./rect\"\nuse \"./paint\"\n\nstruct Ball:\n    pos Vec\n    vel Vec\n\n    pub fn new() Ball:\n        ball Ball\n        ball.reset()\n        return ball\n\n    fn reset():\n        self.pos = Vec::new(154, 16)\n        self.vel = Vec::new(2, 2)\n\n    fn box() Rect:\n        return Rect::new(self.pos.x, self.pos.y, 12, 12)\n\n    fn step(paddle Rect):\n        next Rect = self.box() + self.vel\n        self.pos += self.vel\n\n        if next.x <= 0:\n            self.pos.x = 0\n            self.vel = self.vel - Vec::new(2 * self.vel.x, 0)\n        if next.right() >= court::width:\n            self.pos.x = court::width - next.w\n            self.vel = self.vel - Vec::new(2 * self.vel.x, 0)\n        if next.y <= 0:\n            self.pos.y = 0\n            self.vel = self.vel - Vec::new(0, 2 * self.vel.y)\n\n        next = self.box()\n        if self.vel.y > 0 and next.hits(paddle):\n            io::out(\"hit\\n\")\n            self.vel = self.vel - Vec::new(0, 2 * self.vel.y)\n            self.pos.y = paddle.y - next.h\n\n        next = self.box()\n        if next.y >= court::height:\n            io::out(\"miss\\n\")\n            self.reset()\n"
      }
    ],
    "github": "https://github.com/uranest/graphics",
    "notes": [
      "Window::open opens a window. poll reads Event. Color::new builds a pixel color. Vec and Rect use operator +, -, +=, and ==. Rect::hits tests overlap. The sample draws a paddle and a ball.",
      "Event.key names every letter A to Z, the digits NUM_0 to NUM_9, the arrows, SPACE ENTER TAB BACKSPACE ESCAPE, and CTRL SHIFT ALT. SDL repeats KEY_DOWN while a key is held: keep your own held table when one press must act once."
    ]
  },
  {
    "slug": "library/http",
    "kicker": "library",
    "title": "http",
    "text": "ura install http. Http::new() builds a server. A route returns Http::Response. Status helpers return the reply. json(String) on status 400 or higher becomes {error}. A Json body can keep {detail}.",
    "code": "use \"@/core\"\nuse \"@/http\"\n\ntype Res = Http::Response\n\nfn main():\n    miss Res = Res::notFound().json(\"no route\")\n    bad Res = Res::badRequest().text(\"need title\")\n    boom Res = Res::internalError().json(\"server\")\n    keys Array<String> = [\"title\"]\n    missReq Res = Res::invalid(keys)\n    io::out($\"{miss.status} {miss.data}\\n\")\n    io::out($\"{bad.status} {bad.data}\\n\")\n    io::out($\"{boom.status} {boom.data}\\n\")\n    io::out($\"{missReq.data}\\n\")\n",
    "label": "http.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/http",
    "notes": [
      "Write type Req = Http::Request and type Res = Http::Response in your file. Handlers can then use Req and Res.",
      "app.get and app.post register a route. app.listen(port) serves until the process stops.",
      "Res::ok().json() writes {\"ok\":true}. Res::notFound().json(\"no route\") writes {\"error\":\"no route\"}.",
      "Res::invalid writes {detail} because the reader looks for detail.",
      "ok().text and ok().html write plain text and HTML. json(doc) writes a JSON value.",
      "Http::Client::tcp calls the server. client.get(path) returns the reply.",
      "HTTPS uses Http::Client::tls(host, 443). The client keeps cookies and follows redirects. client.follow(False) stops that. client.download(path, dest) writes the body to a file.",
      "req.param reads a path slot. req.query reads a query name. req.doc reads a JSON object body. req.parts() and req.part(name) read a multipart upload.",
      "crypt::hashBcrypt and crypt::checkBcrypt hash a password. crypt::fernetSeal and crypt::fernetOpen keep a saved secret."
    ],
    "rows": [
      {
        "name": "Http::new",
        "use": "Build a server."
      },
      {
        "name": "Http::Request",
        "use": "The incoming request: path, headers, body, params."
      },
      {
        "name": "Http::Response",
        "use": "The reply. ok, created, notFound, then text, html, or json."
      },
      {
        "name": "json()",
        "use": "{\"ok\":true} on success. json(text) is {\"error\":text} from 400 up."
      },
      {
        "name": "Http::Client",
        "use": "TCP, TLS, Unix socket, or an open fd."
      }
    ]
  },
  {
    "slug": "library/json",
    "kicker": "library",
    "title": "json",
    "text": "ura install json. Json::object builds a value. Json::decimal keeps 12.50. encode writes text. Json::parse reads it back.",
    "code": "use \"@/core\"\nuse \"@/json\"\n\nfn main():\n    body Json = Json::object()\n    body.put(\"Image\", Json::text(\"postgres:16\"))\n    body.put(\"Price\", Json::decimal(\"12.50\"))\n    io::out($\"{body.encode()}\\n\")\n    parsed Promise<Json> = Json::parse(body.encode())\n    match parsed:\n        case fail(why):\n            io::err(why.chars())\n            return\n        case pending():\n            io::err(\"parse pending\\n\")\n            return\n        case ok(doc):\n            io::out($\"{doc.field(\"Image\").asText()}\\n\")\n            io::out($\"{doc.field(\"Price\").asString()} {doc.field(\"Price\").asDigits()}\\n\")\n",
    "output": "{\"Image\":\"postgres:16\",\"Price\":12.50}\npostgres:16\n12.50 12.50",
    "label": "json.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/json",
    "notes": [
      "Json::array, Json::text, Json::num, Json::decimal, Json::flag, and Json::nil build values. put writes a key. add appends to an array.",
      "field, textAt, numAt, has, asText, asNum, asFlag, asDigits, and asString read a value. asString turns any value into text. asDigits keeps the fraction."
    ]
  },
  {
    "slug": "library/term",
    "kicker": "library",
    "title": "term",
    "text": "ura install term. term::banner draws a short boot mark. term::ok, info, warn, and fail print a timestamped [ok], [info], [warn], or [error] line. term::hit prints an HTTP request.",
    "code": "use \"@/core\"\nuse \"@/term\"\n\nfn main():\n    term::banner(\"backend\", \"HTTP API\")\n    term::ok(\"listen  http://127.0.0.1:8080\")\n    term::kv(\"store\", \"127.0.0.1:5432\")\n    term::info(\"watching .ura files\")\n    term::hit(200, \"GET\", \"/health\", 0)\n",
    "output": "     u r a\n     ───────────\n     backend  ·  HTTP API\n\n15:55:12.484  [ok]     listen  http://127.0.0.1:8080\n15:55:12.484  [info]   store     127.0.0.1:5432\n15:55:12.484  [info]   watching .ura files\n15:55:12.484  [ok]     200       GET    /health  0ms",
    "label": "term.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/term",
    "notes": [
      "term::banner draws the boot mark. term::ok, info, warn, and fail write one timestamped status line. term::kv writes a name and a value. term::hit writes an HTTP line. Colour comes from io."
    ],
    "rows": [
      {
        "name": "term::banner",
        "use": "Short boot mark, then the title."
      },
      {
        "name": "term::ok",
        "use": "Timestamped [ok] line. info, warn, and fail match."
      },
      {
        "name": "term::hit",
        "use": "HTTP code, method, path, and time."
      }
    ]
  },
  {
    "slug": "library/db",
    "kicker": "library",
    "title": "db",
    "text": "ura install db. Db::new picks SQLite or Postgres. open starts it. close ends it.",
    "code": "use \"@/core\"\nuse \"@/db\"\n\nfn main():\n    db Db = Db::new(Db::Driver::SQLITE)\n    match db.open(\":memory:\"):\n        case fail(why): io::fatal(why)\n        case ok():\n    io::out(\"sqlite ready\\n\")\n    db.close()\n",
    "output": "sqlite ready",
    "label": "db.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/db",
    "notes": [
      "Query builds select, insert, and the other commands. App code should use db rather than a driver directly."
    ]
  },
  {
    "slug": "library/sqlite",
    "kicker": "library",
    "title": "sqlite",
    "text": "ura install sqlite. Sqlite::open is the driver. App code should use db.",
    "code": "use \"@/core\"\nuse \"@/sqlite\"\n\nfn main():\n    db Sqlite = match Sqlite::open(\":memory:\"):\n                case fail(why):\n                    io::fatal(why)\n                    return\n                case ok(got): got\n    io::out(\"sqlite open\\n\")\n    db.close()\n",
    "output": "sqlite open",
    "label": "sqlite.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/sqlite",
    "notes": [
      "Sqlite::open takes a path or \":memory:\". exec runs SQL. query returns rows. close ends the connection. App code should use db. A file path keeps writes and reads on the same database."
    ],
    "rows": [
      {
        "name": "Sqlite::open",
        "use": "Open a file or an in-memory database."
      },
      {
        "name": "exec / query",
        "use": "Run SQL, or read rows."
      },
      {
        "name": "close",
        "use": "Close the driver."
      }
    ]
  },
  {
    "slug": "library/postgres",
    "kicker": "library",
    "title": "postgres",
    "text": "ura install postgres. Postgres::open is the driver. App code should use db. Login holds host, port, user, and name.",
    "code": "use \"@/core\"\nuse \"@/postgres\"\n\nfn main():\n    login Postgres::Login = Postgres::Login::new(\"127.0.0.1\", 5432)\n    login.account = Postgres::User::new(\"ura\", \"\", \"ura\")\n    login.name = \"ura\"\n    db Postgres = match Postgres::open(login):\n                  case fail(why):\n                      io::fatal(why)\n                      return\n                  case ok(got): got\n    io::out(\"postgres open\\n\")\n    db.close()\n",
    "output": "postgres open",
    "label": "postgres.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/postgres",
    "notes": [
      "Login holds host, port, user, password, and name. Postgres::open returns Promise<Postgres>. exec, query, and close live on the connection.",
      "addUser creates a role. addDatabase creates a database when it is missing. listen, unlisten, notify, and notice talk LISTEN/NOTIFY. Cell text keeps the Postgres byte length."
    ],
    "rows": [
      {
        "name": "Postgres::open",
        "use": "Connect with a Login value."
      },
      {
        "name": "exec / query",
        "use": "Run SQL, or read rows."
      },
      {
        "name": "close",
        "use": "Close the driver."
      }
    ]
  },
  {
    "slug": "library/clickhouse",
    "kicker": "library",
    "title": "clickhouse",
    "text": "ura install clickhouse. Clickhouse::open is the driver. It talks to ClickHouse over HTTP on port 8123. ORM does not open ClickHouse.",
    "code": "use \"@/core\"\nuse \"@/clickhouse\"\n\nfn main():\n    login Clickhouse::Login = Clickhouse::Login::new(\"127.0.0.1\", 8123)\n    login.account = Clickhouse::User::new(\"default\", \"\", \"\")\n    login.name = \"default\"\n    db Clickhouse = match Clickhouse::open(login):\n                    case fail(why):\n                        io::fatal(why)\n                        return\n                    case ok(got): got\n    io::out(\"clickhouse open\\n\")\n    db.close()\n",
    "output": "clickhouse open",
    "label": "clickhouse.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/clickhouse",
    "notes": [
      "Login holds host, port, user, password, name, and timeout. port 0 means 8123. An empty name means default. Clickhouse::open returns Promise<Clickhouse>. exec, query, and close live on the connection."
    ],
    "rows": [
      {
        "name": "Clickhouse::open",
        "use": "Connect with a Login value."
      },
      {
        "name": "exec / query",
        "use": "Run SQL, or read rows."
      },
      {
        "name": "close",
        "use": "Close the driver."
      }
    ]
  },
  {
    "slug": "library/orm",
    "kicker": "library",
    "title": "orm",
    "text": "ura install orm. App code calls ORM. Table::named starts a table. col can chain. insert writes a row. count() reads how many rows. ORM does not open ClickHouse.",
    "code": "use \"@/core\"\nuse \"@/orm\"\n\nfn main():\n    db Orm = Orm::new(Db::Driver::SQLITE)\n    match db.open(\":memory:\"):\n        case fail(why): io::fatal(why)\n        case ok():\n\n    books Orm::Table = Orm::Table::named(\"books\")\n        .col(\"id\", Orm::Col::serial().primary())\n        .col(\"title\", Orm::Col::text().need())\n        .col(\"copies\", Orm::Col::int().need())\n    match db.add(&books):\n        case fail(why): io::fatal(why)\n        case ok():\n    match db.migrate():\n        case fail(why): io::fatal(why)\n        case ok():\n\n    match books.insert(\"title\", \"Dune\", \"copies\", 3):\n        case fail(why): io::fatal(why)\n        case ok():\n\n    rows Rows = match books.all():\n                case fail(why):\n                    io::fatal(why)\n                    return\n                case ok(got): got\n    io::out($\"{rows[0][1]} {books.count()}\\n\")\n    db.close()\n",
    "output": "Dune 1",
    "label": "orm.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/orm",
    "notes": [
      "Orm::new takes Driver::SQLITE or Driver::POSTGRES. Table::named starts a table. col adds a column and returns the table, so calls can chain. add registers a table. migrate creates it. insert writes a row. all reads rows. count() is zero when the table is empty. :memory: keeps migrate and insert on the same SQLite store."
    ],
    "rows": [
      {
        "name": "Orm::new",
        "use": "Pick the driver."
      },
      {
        "name": "open / migrate",
        "use": "Open the database, then create tables."
      },
      {
        "name": "insert / all / count",
        "use": "Write a row, read every row, or count them."
      }
    ]
  },
  {
    "slug": "library/csv",
    "kicker": "library",
    "title": "csv",
    "text": "ura install csv. csv::parse reads a header and rows. The header picks ; or ,. csv::number and csv::date read French cells.",
    "code": "use \"@/core\"\nuse \"@/csv\"\n\nfn main():\n    text String = \"Name;Price;When\\n\"\n                  \"Notebook;12,50;23/1/26\\n\"\n    match csv::parse(text):\n        case fail(why): io::err(why.chars())\n        case pending(): io::err(\"csv pending\\n\")\n        case ok(table):\n            io::out($\"{table.cell(0, \"Name\")} {csv::number(table.cell(0, \"Price\"))} {csv::date(table.cell(0, \"When\"))}\\n\")\n",
    "output": "Notebook 12.50 2026-01-23",
    "label": "csv.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/csv",
    "notes": [
      "csv::parse returns Promise<Table>. cell(row, name) matches the header without case. csv::read decodes UTF-8 or Latin-1, then parses.",
      "csv::number turns 12,50 into 12.50. csv::date turns 23/1/26 into 2026-01-23. csv::datetime writes YYYY-MM-DD HH:MM:SS."
    ],
    "rows": [
      {
        "name": "csv::parse",
        "use": "Read CSV text into a Table. Delimiter comes from the header."
      },
      {
        "name": "table.cell",
        "use": "Read a column by name."
      },
      {
        "name": "csv::number / date",
        "use": "French number text with a dot, or YYYY-MM-DD."
      }
    ]
  },
  {
    "slug": "library/docker",
    "kicker": "library",
    "title": "docker",
    "text": "ura install docker. Fill a Docker::Container, bind a host, mount a volume, start it, exec a command, then stop. A named container that already exists is started again.",
    "code": "use \"@/core\"\nuse \"@/docker\"\n\nfn main():\n    box Docker::Container = Docker::Container::new()\n    box.image = \"alpine:3.20\"\n    box.name = \"ura-docs\"\n    box.bind(\"127.0.0.1\")\n    box.cmd(\"sleep 30\")\n\n    match box.start():\n        case fail(why):\n            io::err(why.chars())\n            return\n        case pending():\n            io::err(\"docker: start pending\\n\")\n            return\n        case ok():\n            io::out(\"started\\n\")\n\n    ran Promise<String> = box.exec(\"echo docker ready\")\n    match ran:\n        case fail(why):\n            io::err(why.chars())\n            box.stop()\n            return\n        case pending():\n            io::err(\"docker: exec pending\\n\")\n            box.stop()\n            return\n        case ok(got):\n            io::out(got.chars())\n\n    match box.stop():\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err(\"docker: stop pending\\n\")\n        case ok():\n            io::out(\"stopped\\n\")\n",
    "output": "started\ndocker ready\nstopped",
    "label": "docker.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/docker",
    "notes": [
      "Docker::Container::new builds a container. image, name, bind, port, volume, env, and cmd set the run. start, ready, exec, and stop talk to the Docker engine."
    ],
    "rows": [
      {
        "name": "bind / port / volume",
        "use": "Publish on a host address, map a TCP port, or mount a named volume."
      },
      {
        "name": "start / stop",
        "use": "Create and run, start a named container again, or stop it."
      },
      {
        "name": "exec",
        "use": "Run a command inside and read stdout."
      }
    ]
  },
  {
    "slug": "library/llvm",
    "kicker": "library",
    "title": "llvm",
    "text": "ura install llvm. LLVM::new builds a module. print writes the IR.",
    "code": "use \"@/core\"\nuse \"@/llvm\"\n\nfn main():\n    llvm LLVM = LLVM::new(\"hello\")\n    i32t LLVMType = llvm.int(32)\n    params Array<LLVMType>\n    fty LLVMType = llvm.func(i32t, params, False)\n    mainFn LLVMValue = llvm.func(\"main\", fty)\n    entry LLVMBlock = llvm.block(mainFn, \"entry\")\n    llvm.at(entry)\n    llvm.ret(llvm.int(i32t, 0))\n    io::out(llvm.print().chars())\n",
    "output": "; ModuleID = 'hello'\nsource_filename = \"hello\"\ntarget triple = \"x86_64-pc-linux-gnu\"\n\ndefine i32 @main() {\nentry:\n  ret i32 0\n}",
    "label": "llvm.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/llvm",
    "notes": [
      "LLVM::new names a module. int, func, and block build types and functions. at sets the insert point. ret writes a return. print returns the IR text."
    ]
  },
  {
    "slug": "library/vulkan",
    "kicker": "library",
    "title": "vulkan",
    "text": "ura install vulkan. Vulkan::open returns the first device. name() is the GPU name. Needs the Vulkan library.",
    "code": "use \"@/core\"\nuse \"@/vulkan\"\n\nfn main():\n    gpu Vulkan = match Vulkan::open():\n                 case fail(why):\n                     io::fatal(why)\n                     return\n                 case ok(got): got\n    io::out($\"{gpu.name()}\\n\")\n",
    "output": "AMD Radeon RX 6500 (RADV NAVI24)",
    "label": "vulkan.ura",
    "lang": "ura",
    "run": false,
    "github": "https://github.com/uranest/vulkan",
    "notes": [
      "Vulkan::open returns Promise of the first device. name() reads the GPU name."
    ]
  },
  {
    "slug": "library/opencl",
    "kicker": "library",
    "title": "opencl",
    "text": "ura install opencl. OpenCL::open needs an OpenCL platform. This machine reports: opencl: no platform.",
    "code": "use \"@/core\"\nuse \"@/opencl\"\n\nfn main():\n    gpu OpenCL = match OpenCL::open():\n                 case fail(why):\n                     io::fatal(why)\n                     return\n                 case ok(got): got\n    io::out($\"{gpu.name()}\\n\")\n",
    "output": "opencl: no platform",
    "label": "opencl.ura",
    "lang": "ura",
    "run": false,
    "github": "https://github.com/uranest/opencl",
    "notes": [
      "OpenCL::open returns Promise of the first device. name() reads the device name."
    ]
  },
  {
    "slug": "library/cuda",
    "kicker": "library",
    "title": "cuda",
    "text": "ura install cuda. Cuda::open needs the C library libcuda. This machine reports that the Ura package is installed, that libcuda is missing, and the command make -C with the full package path.",
    "code": "use \"@/core\"\nuse \"@/cuda\"\n\nfn main():\n    gpu Cuda = match Cuda::open():\n               case fail(why):\n                   io::fatal(why)\n                   return\n               case ok(got): got\n    io::out($\"{gpu.name()}\\n\")\n",
    "output": "The Ura package cuda is installed.\nThe C library libcuda is missing.\nura install installs Ura packages. make installs the C library.\n\nCopy this command, paste it in the terminal, and press Enter:\nmake -C /home/you/.ura/deps/cuda@0.0.1",
    "label": "cuda.ura",
    "lang": "ura",
    "run": false,
    "github": "https://github.com/uranest/cuda",
    "notes": [
      "Cuda::open returns Promise of the first device. name() reads the GPU name."
    ]
  },
  {
    "slug": "library/gpu",
    "kicker": "library",
    "title": "gpu",
    "text": "ura install gpu. Gpu::open tries Vulkan, then OpenCL, then CUDA. Here Vulkan answers first.",
    "code": "use \"@/core\"\nuse \"@/gpu\"\n\nfn main():\n    // tries Vulkan, then OpenCL, then CUDA\n    gpu Gpu = match Gpu::open():\n              case fail(why):\n                  io::fatal(why)\n                  return\n              case ok(got): got\n    io::out($\"{gpu.name()}\\n\")\n",
    "output": "AMD Radeon RX 6500 (RADV NAVI24)",
    "label": "gpu.ura",
    "lang": "ura",
    "run": false,
    "github": "https://github.com/uranest/gpu",
    "notes": [
      "Gpu::open walks Vulkan, then OpenCL, then CUDA. name() reads the device that answered."
    ]
  },
  {
    "slug": "library/mongo",
    "kicker": "library",
    "title": "mongo",
    "text": "ura install mongo. Mongo::open takes a URI and a database name. Documents go in and out as JSON.",
    "code": "use \"@/core\"\nuse \"@/mongo\"\n\nfn main():\n    db Mongo::Db = match Mongo::open(\"mongodb://127.0.0.1:27017\", \"app\"):\n                   case fail(why):\n                       io::fatal(why)\n                       return\n                   case ok(got): got\n    io::out(\"mongo ready\\n\")\n    db.close()\n",
    "output": "mongo ready",
    "label": "mongo.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/mongo",
    "notes": [
      "Mongo::open takes a URI and a database name. find and insert take a collection. Documents are JSON. close ends the client."
    ],
    "rows": [
      {
        "name": "Mongo::open",
        "use": "Connect to a URI and a database name."
      },
      {
        "name": "find / insert",
        "use": "Read or write JSON documents."
      },
      {
        "name": "close",
        "use": "Close the client."
      }
    ]
  },
  {
    "slug": "library/ai",
    "kicker": "library",
    "title": "ai",
    "text": "ura install ai. Ai::new picks Ollama or llama. open starts that backend. ask sends one user turn. Here Ollama answers.",
    "code": "use \"@/core\"\nuse \"@/ai\"\n\nfn main():\n    mind Ai = Ai::new(Ai::Backend::OLLAMA)\n    match mind.open(\"127.0.0.1\", 11434, \"qwen2.5:3b\"):\n        case fail(why): io::fatal(why)\n        case ok():\n    mind.system = \"Answer in one short sentence.\"\n    got String = match mind.ask(\"Say hello.\"):\n                 case fail(why):\n                     io::fatal(why)\n                     return\n                 case ok(text): text\n    io::out(got.chars())\n    io::out(\"\\n\")\n",
    "output": "Hello! How can I assist you today?",
    "label": "ai.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/ai",
    "notes": [
      "Ai::new takes Ai::Backend::OLLAMA or Ai::Backend::LLAMA. Ollama open takes host, port, and model. Llama open takes a GGUF path and returns Promise. system sets the system prompt. ask sends one user turn and returns Promise<String>."
    ],
    "rows": [
      {
        "name": "Ai::new",
        "use": "Pick the Ollama or llama backend."
      },
      {
        "name": "mind.open",
        "use": "Start Ollama with host, port, and model, or load a GGUF path."
      },
      {
        "name": "ask / chat",
        "use": "Send one user turn, or a list of turns."
      }
    ]
  },
  {
    "slug": "library/llama",
    "kicker": "library",
    "title": "llama",
    "text": "ura install llama. Llama::open loads a GGUF file. This machine reports: llama: model failed.",
    "code": "use \"@/core\"\nuse \"@/llama\"\n\nfn main():\n    mind Llama = match Llama::open(\"model.gguf\"):\n                 case fail(why):\n                     io::fatal(why)\n                     return\n                 case ok(got): got\n    io::out(\"llama ready\\n\")\n    mind.close()\n",
    "output": "gguf_init_from_file: failed to open GGUF file 'model.gguf' (No such file or directory)\nllama_model_load: error loading model: llama_model_loader: failed to load model from model.gguf\nllama_model_load_from_file_impl: failed to load model\nllama: model failed",
    "label": "llama.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/llama",
    "notes": [
      "Llama::open takes a GGUF path. ask sends a prompt and a token count. close frees the model."
    ]
  },
  {
    "slug": "library/test",
    "kicker": "library",
    "title": "test",
    "text": "ura install test. Each check prints one line: ok, fail or skip. test::finish prints the totals.",
    "code": "use \"@/core\"\nuse \"@/test\"\n\nfn main() i32:\n    test::same(\"two\", \"2\", \"2\")\n    test::holds(\"hello\", \"hello ura\", \"ura\")\n    return test::finish()\n",
    "output": "ok    two\nok    hello\n\npassed 2",
    "label": "test.ura",
    "lang": "ura",
    "github": "https://github.com/uranest/test",
    "notes": [
      "test::check takes a bool. test::same compares two strings, numbers or bools and prints both when they differ. test::holds and test::lacks look for a part in a body. test::serve starts a server and waits for its port; test::talk sends it exact bytes. finish prints the totals and returns 1 when anything failed."
    ],
    "rows": [
      {
        "name": "test::same",
        "use": "Compare got and want: String, i64 or bool."
      },
      {
        "name": "test::check",
        "use": "Pass when the bool is true."
      },
      {
        "name": "test::holds / lacks",
        "use": "Check that body contains, or does not contain, part."
      },
      {
        "name": "test::status",
        "use": "Pass when a Status is ok."
      },
      {
        "name": "test::group / skip",
        "use": "Print a heading, or count a check that could not run."
      },
      {
        "name": "test::serve / stop",
        "use": "Start a command, wait for its port, then stop it."
      },
      {
        "name": "test::talk",
        "use": "Send exact bytes to a port and read the answer."
      },
      {
        "name": "test::bail",
        "use": "Fail and end the run."
      },
      {
        "name": "test::finish",
        "use": "Print totals and return 0 or 1."
      }
    ]
  },
  {
    "slug": "language/values",
    "kicker": "language",
    "title": "Values",
    "text": "Types, names, casts, logic, bits, sizeof, $\"...\" format, operator $, and raw arrays."
  },
  {
    "slug": "language/control",
    "kicker": "language",
    "title": "Control",
    "text": "if, while, for, break, match, and assert choose a path, repeat a block, or stop."
  },
  {
    "slug": "language/functions",
    "kicker": "language",
    "title": "Functions",
    "text": "A function names its work. return, polymorphism, nested functions, function values, Caller, and ...args packs belong here."
  },
  {
    "slug": "language/structs",
    "kicker": "language",
    "title": "Structs",
    "text": "A struct holds fields. A literal { x: 1, y: 2 } fills it with no cast. Unpack, methods, operators, static calls, pub values, and from sit on it."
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
    "text": "A mod groups names. use loads another file or a package. link asks for a C library."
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
    "text": "@if keeps a branch at compile time. It checks os, arch, and has(\"lib\")."
  },
  {
    "slug": "language/c",
    "kicker": "language",
    "title": "C",
    "text": "proto declares a C function. Call it from Ura."
  },
  {
    "slug": "tooling/cli",
    "kicker": "tooling",
    "title": "CLI",
    "text": "",
    "code": "# build\nura main.ura                        # write ./main\nura main.ura math.ura               # more files, one program\n./main                              # run the binary\nura tests                           # compile tests/_.ura\n\n# run\nura run main.ura                    # compile, then run\nura run main.ura -- a b             # pass a b to the program\nura run main.ura -live              # restart when a .ura file changes\n\n# project\nura init hello                      # new program\nura init --dep shapes               # new library named shapes, also -dep\nura init --backend api              # new HTTP backend, also -backend\nura init --agent                    # copy the agent guides, also -agent\n\n# packages\nura install                         # fetch packages in ura.lock\nura install json                    # add github.com/uranest/json\nura install json ./my/json 1.2.0    # another place, and a version\nura update                          # newest safe package versions\nura list                            # show installed packages\nura remove json                     # drop a package\nura upgrade                         # replace this ura with the latest release\n\n# more\nura -help                           # this list, also --help and -h\nura -version                        # ura and LLVM versions, also --version and -v",
    "label": "cli",
    "lang": "bash"
  },
  {
    "slug": "tooling/flags",
    "kicker": "tooling",
    "title": "Flags",
    "text": "",
    "code": "# - and -- are the same flag\nura main.ura -O              # optimize, same as -O2\nura main.ura -O0             # no optimize, fast compile\nura main.ura -O1             # light optimize\nura main.ura -O2             # default once -O is passed\nura main.ura -O3             # heavier optimize\nura main.ura -Os             # smaller binary\nura main.ura -Oz             # smallest binary\nura main.ura -san            # ASan and UBSan, crash prints file and line\nura main.ura -o hello        # write ./hello\n\n# dumps print one stage, then stop\nura main.ura -tokens         # print the token stream\nura main.ura -ast            # print the analyzed syntax tree\nura main.ura -ucg            # print ucg, the IR before LLVM\nura main.ura -ll             # print LLVM IR\nura main.ura -oast           # save that tree as main.ast\nura main.ura -oucg           # save that IR as main.ucg\nura main.ura -oll            # save that LLVM IR as main.ll",
    "label": "flags",
    "lang": "bash"
  },
  {
    "slug": "examples/hello",
    "kicker": "examples",
    "title": "Hello",
    "text": "Top-level code runs as the program. io::out writes text. fn main(): is optional.",
    "code": "use \"@/core\"  // io, String, Array\n\nio::out(\"hello, ura\\n\")  // write text\n",
    "label": "01-hello.ura",
    "lang": "ura",
    "run": true,
    "output": "hello, ura"
  },
  {
    "slug": "examples/integers",
    "kicker": "examples",
    "title": "Integers",
    "text": "Values have types. i32 is a 32-bit integer. $\"...\" interpolates a value into a string.",
    "code": "use \"@/core\"\n\nfn main():\n    workers i32 = 10   // i32 is a 32-bit integer\n    wage i32 = 100\n    total i32 = workers * wage\n    total += 50\n    // $\"...\" interpolates a value\n    io::out($\"payroll: {total}\\n\")\n",
    "label": "02-integers.ura",
    "lang": "ura",
    "run": true,
    "output": "payroll: 1050"
  },
  {
    "slug": "examples/branches",
    "kicker": "examples",
    "title": "Branches",
    "text": "if / else choose a path. The condition is a bool: True or False.",
    "code": "use \"@/core\"\n\nfn main():\n    ready bool = True  // True or False\n    if ready:          // if / else pick a path\n        io::out(\"open\\n\")\n    else:\n        io::out(\"closed\\n\")\n",
    "label": "03-branches.ura",
    "lang": "ura",
    "run": true,
    "output": "open"
  },
  {
    "slug": "examples/strings",
    "kicker": "examples",
    "title": "Strings",
    "text": "String is text with a size. size and size() are the same length. + concatenates. String::new builds one from a literal.",
    "code": "use \"@/core\"\n\nfn main():\n    city String = \"Osaka\"\n    line String = String::new(\"next: \") + city  // + concatenates\n    io::out($\"{line}\\n\")\n    io::out($\"chars: {line.size()}\\n\")  // size() is the length\n",
    "label": "04-strings.ura",
    "lang": "ura",
    "run": true,
    "output": "next: Osaka\nchars: 11"
  },
  {
    "slug": "examples/loops",
    "kicker": "examples",
    "title": "Loops",
    "text": "while repeats a block while the condition stays true.",
    "code": "use \"@/core\"\n\nfn main():\n    day i32 = 0\n    while day < 3:  // repeat while the condition is true\n        io::out($\"day {day}\\n\")\n        day += 1\n    io::out(\"done\\n\")\n",
    "label": "05-loops.ura",
    "lang": "ura",
    "run": true,
    "output": "day 0\nday 1\nday 2\ndone"
  },
  {
    "slug": "examples/ranges",
    "kicker": "examples",
    "title": "Ranges",
    "text": "for i in Range::new(a, b) walks a inclusive to b exclusive.",
    "code": "use \"@/core\"\n\nfn main():\n    for i in Range::new(1, 5):  // 1 inclusive, 5 exclusive\n        io::out($\"slot {i}\\n\")\n",
    "label": "06-ranges.ura",
    "lang": "ura",
    "run": true,
    "output": "slot 1\nslot 2\nslot 3\nslot 4"
  },
  {
    "slug": "examples/arrays",
    "kicker": "examples",
    "title": "Arrays",
    "text": "Array<T> is a growable list. Index from 0. resize makes room, then index writes a slot.",
    "code": "use \"@/core\"\n\nfn main():\n    scores Array<i32> = [10, 20, 30]  // growable list, index from 0\n    io::out($\"first: {scores[0]}\\n\")\n    io::out($\"last:  {scores[2]}\\n\")\n    io::out($\"count: {scores.size()}\\n\")\n\n    slots Array<i32>  // resize, then write a slot\n    slots.resize(4)\n    slots[1] = 20\n    slots[3] = 40\n    io::out($\"slot:  {slots[1]} hole: {slots[2]} size: {slots.size()}\\n\")\n",
    "label": "07-arrays.ura",
    "lang": "ura",
    "run": true,
    "output": "first: 10\nlast:  30\ncount: 3\nslot:  20 hole: 0 size: 4"
  },
  {
    "slug": "examples/iteration",
    "kicker": "examples",
    "title": "Iteration",
    "text": "for name in names visits each element. Methods like upper() belong to the value.",
    "code": "use \"@/core\"\n\nfn main():\n    names Array<String>\n    names.push(String::new(\"ada\"))\n    names.push(String::new(\"grace\"))\n    names.push(String::new(\"linus\"))\n    for name in names:  // each element\n        io::out($\"{name.upper()}\\n\")  // methods live on the value\n",
    "label": "08-iteration.ura",
    "lang": "ura",
    "run": true,
    "output": "ADA\nGRACE\nLINUS"
  },
  {
    "slug": "examples/structs",
    "kicker": "examples",
    "title": "Structs",
    "text": "A struct groups fields. An unnamed literal fills them when the type is already known.",
    "code": "use \"@/core\"\n\nstruct User:  // named fields\n    name  String\n    score i32\n\nfn main():\n    u User = { name: \"ada\", score: 42 }\n    io::out($\"{u.name}: {u.score}\\n\")\n",
    "label": "09-structs.ura",
    "lang": "ura",
    "run": true,
    "output": "ada: 42"
  },
  {
    "slug": "examples/methods",
    "kicker": "examples",
    "title": "Methods",
    "text": "A function inside a struct is a method. self is the receiver.",
    "code": "use \"@/core\"\n\nstruct User:\n    name  String\n    score i32\n\n    fn line():  // method; self is the receiver\n        io::out($\"{self.name}: {self.score}\\n\")\n\nfn main():\n    u User\n    u.name = \"grace\"\n    u.score = 99\n    u.line()\n",
    "label": "10-methods.ura",
    "lang": "ura",
    "run": true,
    "output": "grace: 99"
  },
  {
    "slug": "examples/copy",
    "kicker": "examples",
    "title": "Copy",
    "text": "operator = runs when one struct is copied into another.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n    tag i32\n\noperator =(dst &Point, src &Point):  // runs on copy\n    dst = {\n        x: src.x,\n        y: src.y,\n        tag: 99,\n    }\n\nfn main():\n    a Point = {\n        x: 3,\n        y: 4,\n        tag: 1,\n    }\n    b Point = a\n    io::out($\"{b.x} {b.y} {b.tag}\\n\")\n",
    "label": "11-copy.ura",
    "lang": "ura",
    "run": true,
    "output": "3 4 99"
  },
  {
    "slug": "examples/nesting",
    "kicker": "examples",
    "title": "Nesting",
    "text": "A struct field can be another struct. Reach it with a second dot.",
    "code": "use \"@/core\"\n\nstruct Pulse:\n    bpm i32\n\nstruct Patient:\n    name String\n    hand Pulse  // a field can be another struct\n\nfn main():\n    p Patient\n    p.name = \"ken\"\n    p.hand.bpm = 72  // second dot reaches the inner field\n    io::out($\"{p.name}: {p.hand.bpm} bpm\\n\")\n",
    "label": "12-nesting.ura",
    "lang": "ura",
    "run": true,
    "output": "ken: 72 bpm"
  },
  {
    "slug": "examples/results",
    "kicker": "examples",
    "title": "Results",
    "text": "spec is a tagged result. match handles every case.",
    "code": "use \"@/core\"\n\nspec Age:  // tagged result\n    ok(years i32)\n    too_old()\n    none()\n\nfn report(a Age):\n    match a:  // every case\n        case ok(years):\n            io::out($\"age {years}\\n\")\n        case too_old():\n            io::out(\"rejected\\n\")\n        case none():\n            io::out(\"missing\\n\")\n\nfn main():\n    report(Age::ok(21))\n    report(Age::too_old())\n    report(Age::none())\n",
    "label": "13-results.ura",
    "lang": "ura",
    "run": true,
    "output": "age 21\nrejected\nmissing"
  },
  {
    "slug": "examples/maps",
    "kicker": "examples",
    "title": "Maps",
    "text": "Map<K, V> stores keys. ports[\"https\"] = 443 writes a key. size(), contains(), and order() are methods.",
    "code": "use \"@/core\"\n\nfn main():\n    ports Map<String, i32>\n    ports[\"http\"] = 80\n    ports[\"https\"] = 443\n    io::out($\"https {ports[\"https\"]}\\n\")\n    io::out($\"entries: {ports.size()}\\n\")\n    for name in ports.order():\n        io::out($\"{name}\\n\")\n",
    "label": "14-maps.ura",
    "lang": "ura",
    "run": true,
    "output": "https 443\nentries: 2\nhttp\nhttps"
  },
  {
    "slug": "examples/sets",
    "kicker": "examples",
    "title": "Sets",
    "text": "Set<T> keeps unique values. add of a duplicate does nothing.",
    "code": "use \"@/core\"\n\nfn main():\n    seen Set<String> = Set::new()  // unique values\n    seen.add(\"core\")\n    seen.add(\"http\")\n    seen.add(\"core\")  // duplicate does nothing\n\n    io::out($\"unique: {seen.size()}\\n\")\n    has_http bool = seen.contains(\"http\")\n    io::out($\"http? {has_http}\\n\")\n",
    "label": "15-sets.ura",
    "lang": "ura",
    "run": true,
    "output": "unique: 2\nhttp? True"
  },
  {
    "slug": "examples/inheritance",
    "kicker": "examples",
    "title": "From",
    "text": "struct Child from Parent reuses fields and methods.",
    "code": "use \"@/core\"\n\nstruct Box:\n    w i32\n    h i32\n\n    fn area() i32:\n        return self.w * self.h\n\nstruct Label from Box:  // reuses fields and methods\n    title String\n\n    fn show():\n        io::out($\"{self.title}: {self.area()}\\n\")\n\nfn main():\n    b Label\n    b.w = 4\n    b.h = 5\n    b.title = \"panel\"\n    b.show()\n",
    "label": "16-inheritance.ura",
    "lang": "ura",
    "run": true,
    "output": "panel: 20"
  },
  {
    "slug": "examples/references",
    "kicker": "examples",
    "title": "References",
    "text": "&T is a reference. Pass &u so the function can change the original.",
    "code": "use \"@/core\"\n\nstruct User:\n    name  String\n    score i32\n\nfn bump(u &User, add i32):  // &T can change the original\n    u.score += add\n\nfn main():\n    u User = {\n        name: \"ada\",\n        score: 40,\n    }\n    bump(&u, 2)\n    io::out($\"{u.name}: {u.score}\\n\")\n",
    "label": "17-references.ura",
    "lang": "ura",
    "run": true,
    "output": "ada: 42"
  },
  {
    "slug": "examples/platforms",
    "kicker": "examples",
    "title": "Platforms",
    "text": "@if os == \"linux\" keeps only the matching branch at compile time.",
    "code": "use \"@/core\"\n\nfn main():\n    @if os == \"linux\":  // kept only when this matches at compile time\n        io::out(\"linux\\n\")\n    @elif os == \"macos\":\n        io::out(\"macos\\n\")\n    @elif os == \"windows\":\n        io::out(\"windows\\n\")\n    @else:\n        io::out(\"other\\n\")\n    @end\n",
    "label": "18-platforms.ura",
    "lang": "ura",
    "run": true,
    "output": "linux"
  },
  {
    "slug": "examples/http",
    "kicker": "examples",
    "title": "Http",
    "text": "Http routes a path to a handler. listen starts the server.",
    "code": "use \"@/core\"\nuse \"@/http\"\n\ntype Req = Http::Request\ntype Res = Http::Response\n\napp Http = Http::new()\n\napp.get(\"/\", req &Req) Res:\n    return Res::ok().html(\"<h1>ura</h1>\")\n\napp.get(\"/health\", req &Req) Res:\n    return Res::ok().json()\n\nmatch app.listen(8080):\n    case fail(why):\n        io::err(why.chars())\n",
    "label": "19-http.ura",
    "lang": "ura",
    "run": false,
    "output": "GET /        -> <h1>ura</h1>\nGET /health  -> {\"ok\":true}"
  },
  {
    "slug": "examples/board",
    "kicker": "examples",
    "title": "Board",
    "text": "Structs, arrays, spec, and match in one program.",
    "code": "use \"@/core\"\n\nspec Grade:\n    low()\n    mid(n i32)\n    high()\n\nstruct Item:\n    name  String\n    score i32\n\n    fn line():\n        io::out($\"  {self.name}  {self.score}\\n\")\n\noperator =(dst &Item, src &Item):\n    dst.name = src.name\n    dst.score = src.score\n\nfn grade(item &Item) Grade:\n    if item.score >= 90:\n        return Grade::high()\n    if item.score >= 60:\n        return Grade::mid(item.score)\n    return Grade::low()\n\nfn stamp(g Grade):\n    match g:\n        case high():\n            io::out(\"    -> high\\n\")\n        case mid(n):\n            io::out($\"    -> mid {n}\\n\")\n        case low():\n            io::out(\"    -> low\\n\")\n\nfn main():\n    board Array<Item> = [\n        { name: \"ada\", score: 94 },\n        { name: \"ken\", score: 71 },\n        { name: \"linus\", score: 40 }\n    ]\n\n    io::out(\"board\\n\")\n    for item in board:  // structs + array + spec + match\n        item.line()\n        stamp(grade(&item))\n",
    "label": "20-board.ura",
    "lang": "ura",
    "run": true,
    "output": "board\n  ada  94\n    -> high\n  ken  71\n    -> mid 71\n  linus  40\n    -> low"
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
        "code": "use \"@/core\"\nuse \"@/db\"\nuse \"./books\"\n\nfn main():\n    db Db = Db::new(Db::Driver::SQLITE)\n\n    match db.open(\":memory:\"):\n        case fail(e):\n            io::err(e.chars())\n        case pending():\n            io::err(\"pending\\n\")\n\n    run(db, {\n        cmd: \"create\",\n        table: \"books\",\n        body: \"id integer primary key, title text, copies integer\"\n    })\n\n    titles Array<i8[]> = [\n        \"Dune\",\n        \"Neuromancer\",\n        \"The Left Hand of Darkness\",\n        \"Snow Crash\",\n        \"Hyperion\",\n        \"Foundation\",\n        \"Kindred\",\n        \"Blindsight\"\n    ]\n    copies Array<i32> = [3, 1, 2, 5, 2, 4, 1, 3]\n\n    for i in Range::new(0, titles.size()):\n        add(db, titles[i], copies[i])\n\n    show(\"catalog\", list(db, \"\", \"id\"))\n\n    patch(db, \"copies = copies + 2\", \"title = 'Dune'\")\n    patch(db, \"copies = 0\", \"title = 'Kindred'\")\n\n    run(db, {\n        cmd: \"delete\",\n        table: \"books\",\n        where: \"copies = 0\"\n    })\n\n    add(db, \"Ancillary Justice\", 2)\n    add(db, \"The Dispossessed\", 6)\n\n    show(\"after stock edits\", list(db, \"\", \"title\"))\n    show(\"low stock\", list(db, \"copies < 3\", \"copies\"))\n\n    db.close()\n"
      },
      {
        "file": "books.ura",
        "code": "use \"@/core\"\nuse \"@/db\"\n\nfn pad(text String, width i32) String:\n    out String = text\n\n    while out.size < width:\n        out.push(' ')\n\n    return out\n\nfn show(tag String, rows Rows):\n    io::out($\"{tag}\\n\")\n\n    idh String = pad(\"id\", 4)\n    titleh String = pad(\"title\", 28)\n    dash String = pad(\"--\", 4)\n    tdash String = pad(\"-----\", 28)\n    io::out($\"{idh}{titleh}copies\\n\")\n    io::out($\"{dash}{tdash}------\\n\")\n\n    for row in rows:\n        id String = pad(row[0], 4)\n        title String = pad(row[1], 28)\n        io::out($\"{id}{title}{row[2]}\\n\")\n\n    io::out($\"rows {rows.size()}\\n\\n\")\n\nfn run(db Db, q Db::Query) Rows:\n    empty Rows\n\n    match db.execute(q):\n        case fail(e):\n            io::err(e.chars())\n            return empty\n        case pending():\n            return empty\n        case ok(rows):\n            return rows\n\nfn add(db Db, title String, copies i32):\n    run(db, {\n        cmd: \"insert\",\n        table: \"books\",\n        cols: [\"title\", \"copies\"],\n        values: $\"('{title}', {copies})\"\n    })\n\nfn list(db Db, where String, order String) Rows:\n    return run(db, {\n        cmd: \"select\",\n        table: \"books\",\n        cols: [\"id\", \"title\", \"copies\"],\n        where: where,\n        order: order\n    })\n\nfn patch(db Db, set String, where String):\n    run(db, {\n        cmd: \"update\",\n        table: \"books\",\n        set: set,\n        where: where\n    })\n"
      }
    ],
    "output": "catalog\nid  title                       copies\n--  -----                       ------\n1   Dune                        3\n2   Neuromancer                 1\n3   The Left Hand of Darkness   2\n4   Snow Crash                  5\n5   Hyperion                    2\n6   Foundation                  4\n7   Kindred                     1\n8   Blindsight                  3\nrows 8\n\nafter stock edits\nid  title                       copies\n--  -----                       ------\n9   Ancillary Justice           2\n8   Blindsight                  3\n1   Dune                        5\n6   Foundation                  4\n5   Hyperion                    2\n2   Neuromancer                 1\n4   Snow Crash                  5\n10  The Dispossessed            6\n3   The Left Hand of Darkness   2\nrows 9\n\nlow stock\nid  title                       copies\n--  -----                       ------\n2   Neuromancer                 1\n3   The Left Hand of Darkness   2\n5   Hyperion                    2\n9   Ancillary Justice           2\nrows 4\n"
  },
  {
    "name": "http",
    "files": [
      {
        "file": "http.ura",
        "code": "use \"@/core\"\nuse \"@/db\"\nuse \"@/http\"\nuse \"./api\"\nuse \"./notes\"\nuse \"./write\"\n\n// no fn main: top-level code is the program, like Python.\n// ura adds main for you.\n\ntype Req = Http::Request\ntype Res = Http::Response\n\napi.db = Db::new(Db::Driver::SQLITE)\n\nmatch api.db.open(\":memory:\"):\n    case fail(e):\n        io::err(e.chars())\n    case pending():\n\nquery({\n    cmd: \"create\",\n    table: \"notes\",\n    body: \"id integer primary key, title text, tag text\"\n})\n\napi.docs.get(\"/\", req &Req) Res:\n    return Res::ok().html(\"<h1>notes api</h1>\")\napi.docs.get(\"/docs\", req &Req) Res:\n    text String = \"GET /notes\\n\"\n                  \"POST /notes\\n\"\n                  \"PUT /notes\\n\"\n                  \"DELETE /notes\"\n    return Res::ok().text(text)\napi.app.mount(api.docs)\n\napi.app.get(\"/health\", health)\napi.app.get(\"/notes\", list)\napi.app.post(\"/notes\", add)\napi.app.put(\"/notes\", edit)\napi.app.delete(\"/notes\", drop)\n\ncalls Array<Call> = [\n    [\"GET\", \"/\", \"\"],\n    [\"GET\", \"/docs\", \"\"],\n    [\"GET\", \"/health\", \"\"],\n    [\"POST\", \"/notes\", \"Dune|sf\"],\n    [\"POST\", \"/notes\", \"Neuromancer|sf\"],\n    [\"POST\", \"/notes\", \"Kindred|lit\"],\n    [\"POST\", \"/notes\", \"Snow Crash|sf\"],\n    [\"POST\", \"/notes\", \"The Dispossessed|sf\"],\n    [\"GET\", \"/notes\", \"\"],\n    [\"PUT\", \"/notes\", \"Dune|classic\"],\n    [\"DELETE\", \"/notes\", \"Kindred\"],\n    [\"GET\", \"/notes\", \"\"],\n    [\"GET\", \"/missing\", \"\"],\n    [\"POST\", \"/health\", \"\"]\n]\n\nfor call in calls:\n    api.hit(call[0], call[1], call[2])\n\napi.db.close()\n\n// live: api.app.listen(8080)\n"
      },
      {
        "file": "api.ura",
        "code": "use \"@/http\"\n\ntype Req = Http::Request\ntype Res = Http::Response\n\ntype Call = Array<i8[]>\n\nstruct Api:\n    app  Http\n    docs Http\n    db   Db\n\n    fn miss() Res:\n        return Res::notFound().json(\"no route\")\n\n    fn hit(method String, path String, body String):\n        sock Socket\n        raw String = $\"{method} {path} HTTP/1.1\\r\\nHost: notes\\r\\n\\r\\n{body}\"\n\n        match Req::parse(raw, sock):\n            case fail(e):\n                io::err(e.chars())\n                return\n            case pending():\n                return\n            case ok(req):\n                at i32 = self.app.find(req.method, req.path)\n                res Res = self.miss()\n\n                if at >= 0:\n                    h Handler = self.app.routes[at].h\n                    res = h(&req)\n\n                io::out($\"{req.method} {req.path}\\n\")\n                io::out($\"  {res.status} {res.mime}\\n\")\n\n                line String\n                rawb String = res.data\n\n                for i in Range::new(0, rawb.size):\n                    if rawb.data[i] == '\\n':\n                        io::out($\"  {line}\\n\")\n                        line = String::new(\"\")\n                    else:\n                        line.push(rawb.data[i])\n\n                if line.size > 0:\n                    io::out($\"  {line}\\n\")\n                io::out(\"\\n\")\n\napi Api\n"
      },
      {
        "file": "notes.ura",
        "code": "use \"@/db\"\nuse \"@/http\"\n\ntype Req = Http::Request\ntype Res = Http::Response\n\nfn query(q Db::Query) Rows:\n    empty Rows\n\n    match api.db.execute(q):\n        case fail(e):\n            io::err(e.chars())\n            return empty\n        case pending():\n            return empty\n        case ok(rows):\n            return rows\n\nfn title_of(body String) String:\n    cut i32 = body.find(\"|\")\n\n    if cut < 0:\n        return body\n    return body.substr(0, cut)\n\nfn tag_of(body String) String:\n    cut i32 = body.find(\"|\")\n\n    if cut < 0:\n        return String::new(\"misc\")\n    return body.substr(cut + 1, body.size - cut - 1)\n\nfn health(req &Req) Res:\n    return Res::ok().json()\n\nfn list(req &Req) Res:\n    rows Rows = query({\n        cmd: \"select\",\n        table: \"notes\",\n        cols: [\"id\", \"title\", \"tag\"],\n        order: \"id\"\n    })\n    body String = $\"notes {rows.size()}\\n\"\n\n    for row in rows:\n        body += $\"{row[0]}  {row[1]}  [{row[2]}]\\n\"\n\n    return Res::ok().text(body)\n"
      },
      {
        "file": "write.ura",
        "code": "use \"@/db\"\nuse \"@/http\"\n\ntype Req = Http::Request\ntype Res = Http::Response\n\nfn add(req &Req) Res:\n    title String = title_of(req.body)\n    tag String = tag_of(req.body)\n\n    query({\n        cmd: \"insert\",\n        table: \"notes\",\n        cols: [\"title\", \"tag\"],\n        values: $\"('{title}', '{tag}')\"\n    })\n\n    return Res::created().text($\"saved {title}\\n\")\n\nfn edit(req &Req) Res:\n    title String = title_of(req.body)\n    tag String = tag_of(req.body)\n\n    query({\n        cmd: \"update\",\n        table: \"notes\",\n        set: $\"tag = '{tag}'\",\n        where: $\"title = '{title}'\"\n    })\n\n    return Res::ok().text($\"tagged {title} {tag}\\n\")\n\nfn drop(req &Req) Res:\n    title String = title_of(req.body)\n\n    query({\n        cmd: \"delete\",\n        table: \"notes\",\n        where: $\"title = '{title}'\"\n    })\n\n    return Res::ok().text($\"dropped {title}\\n\")\n"
      }
    ],
    "output": "GET /\n  200 text/html; charset=utf-8\n  <h1>notes api</h1>\n\nGET /docs\n  200 text/plain; charset=utf-8\n  GET /notes\n  POST /notes\n  PUT /notes\n  DELETE /notes\n\nGET /health\n  200 application/json; charset=utf-8\n  {\"ok\":true}\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Dune\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Neuromancer\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Kindred\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved Snow Crash\n\nPOST /notes\n  201 text/plain; charset=utf-8\n  saved The Dispossessed\n\nGET /notes\n  200 text/plain; charset=utf-8\n  notes 5\n  1  Dune  [sf]\n  2  Neuromancer  [sf]\n  3  Kindred  [lit]\n  4  Snow Crash  [sf]\n  5  The Dispossessed  [sf]\n\nPUT /notes\n  200 text/plain; charset=utf-8\n  tagged Dune classic\n\nDELETE /notes\n  200 text/plain; charset=utf-8\n  dropped Kindred\n\nGET /notes\n  200 text/plain; charset=utf-8\n  notes 4\n  1  Dune  [classic]\n  2  Neuromancer  [sf]\n  4  Snow Crash  [sf]\n  5  The Dispossessed  [sf]\n\nGET /missing\n  404 application/json; charset=utf-8\n  {\"error\":\"no route\"}\n\nPOST /health\n  404 application/json; charset=utf-8\n  {\"error\":\"no route\"}\n"
  }
];
