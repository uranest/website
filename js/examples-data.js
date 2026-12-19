export const EXAMPLES = [
  {
    "slug": "hello",
    "title": "Hello",
    "idea": "A program is a file with fn main() i32. io::out writes text. return 0 means success.",
    "code": "use \"@/core\"  // io, String, Array\n\nfn main() i32:  // entry; 0 means success\n    io::out(\"hello, ura\\n\")  // write text\n    return 0\n",
    "output": "hello, ura"
  },
  {
    "slug": "integers",
    "title": "Integers",
    "idea": "Values have types. i32 is a 32-bit integer. $\"...\" interpolates a value into a string.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    workers i32 = 10   // i32 is a 32-bit integer\n    wage i32 = 100\n    total i32 = workers * wage\n    total += 50\n    io::out($\"payroll: {total}\\n\")  // $\"...\" interpolates a value\n    return 0\n",
    "output": "payroll: 1050"
  },
  {
    "slug": "branches",
    "title": "Branches",
    "idea": "if / else choose a path. The condition is a bool: True or False.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    ready bool = True  // True or False\n    if ready:          // if / else pick a path\n        io::out(\"open\\n\")\n    else:\n        io::out(\"closed\\n\")\n    return 0\n",
    "output": "open"
  },
  {
    "slug": "strings",
    "title": "Strings",
    "idea": "String is text with a size field. + concatenates. String::create builds one from a literal.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    city String = \"Osaka\"\n    line String = String::create(\"next: \") + city  // + concatenates\n    io::out($\"{line}\\n\")\n    io::out($\"chars: {line.size}\\n\")  // size is the length\n    return 0\n",
    "output": "next: Osaka\nchars: 11"
  },
  {
    "slug": "loops",
    "title": "Loops",
    "idea": "while repeats a block while the condition stays true.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    day i32 = 0\n    while day < 3:  // repeat while the condition is true\n        io::out($\"day {day}\\n\")\n        day += 1\n    io::out(\"done\\n\")\n    return 0\n",
    "output": "day 0\nday 1\nday 2\ndone"
  },
  {
    "slug": "ranges",
    "title": "Ranges",
    "idea": "for i in Range::create(a, b) walks a inclusive to b exclusive.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    for i in Range::create(1, 5):  // 1 inclusive, 5 exclusive\n        io::out($\"slot {i}\\n\")\n    return 0\n",
    "output": "slot 1\nslot 2\nslot 3\nslot 4"
  },
  {
    "slug": "arrays",
    "title": "Arrays",
    "idea": "Array<T> is a growable list. Index from 0. size() is the length.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    scores Array<i32> = [10, 20, 30]  // growable list, index from 0\n    io::out($\"first: {scores[0]}\\n\")\n    io::out($\"last:  {scores[2]}\\n\")\n    io::out($\"count: {scores.size()}\\n\")\n    return 0\n",
    "output": "first: 10\nlast:  30\ncount: 3"
  },
  {
    "slug": "iteration",
    "title": "Iteration",
    "idea": "for name in names visits each element. Methods like upper() belong to the value.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    names Array<String>\n    names.push(String::create(\"ada\"))\n    names.push(String::create(\"grace\"))\n    names.push(String::create(\"linus\"))\n    for name in names:  // each element\n        io::out($\"{name.upper()}\\n\")  // methods live on the value\n    return 0\n",
    "output": "ADA\nGRACE\nLINUS"
  },
  {
    "slug": "structs",
    "title": "Structs",
    "idea": "A struct groups fields. Declare a value, then assign each field.",
    "code": "use \"@/core\"\n\nstruct User:  // named fields\n    name  String\n    score i32\n\nfn main() i32:\n    u User\n    u.name = \"ada\"\n    u.score = 42\n    io::out($\"{u.name}: {u.score}\\n\")\n    return 0\n",
    "output": "ada: 42"
  },
  {
    "slug": "methods",
    "title": "Methods",
    "idea": "A function inside a struct is a method. self is the receiver.",
    "code": "use \"@/core\"\n\nstruct User:\n    name  String\n    score i32\n\n    fn line():  // method; self is the receiver\n        io::out($\"{self.name}: {self.score}\\n\")\n\nfn main() i32:\n    u User\n    u.name = \"grace\"\n    u.score = 99\n    u.line()\n    return 0\n",
    "output": "grace: 99"
  },
  {
    "slug": "copy",
    "title": "Copy",
    "idea": "operator = runs when one struct is copied into another.",
    "code": "use \"@/core\"\n\nstruct Point:\n    x i32\n    y i32\n    tag i32\n\noperator =(dst &Point, src &Point):  // runs on copy\n    dst.x = src.x\n    dst.y = src.y\n    dst.tag = 99\n\nfn main() i32:\n    a Point\n    a.x = 3\n    a.y = 4\n    a.tag = 1\n\n    b Point = a\n    io::out($\"{b.x} {b.y} {b.tag}\\n\")\n    return 0\n",
    "output": "3 4 99"
  },
  {
    "slug": "nesting",
    "title": "Nesting",
    "idea": "A struct field can be another struct. Reach it with a second dot.",
    "code": "use \"@/core\"\n\nstruct Pulse:\n    bpm i32\n\nstruct Patient:\n    name String\n    hand Pulse  // a field can be another struct\n\nfn main() i32:\n    p Patient\n    p.name = \"ken\"\n    p.hand.bpm = 72  // second dot reaches the inner field\n    io::out($\"{p.name}: {p.hand.bpm} bpm\\n\")\n    return 0\n",
    "output": "ken: 72 bpm"
  },
  {
    "slug": "results",
    "title": "Results",
    "idea": "spec is a tagged result. match handles every case.",
    "code": "use \"@/core\"\n\nspec Age:  // tagged result\n    ok(years i32)\n    too_old()\n    none()\n\nfn report(a Age):\n    match a:  // every case\n        case ok(years):\n            io::out($\"age {years}\\n\")\n        case too_old():\n            io::out(\"rejected\\n\")\n        case none():\n            io::out(\"missing\\n\")\n\nfn main() i32:\n    report(Age::ok(21))\n    report(Age::too_old())\n    report(Age::none())\n    return 0\n",
    "output": "age 21\nrejected\nmissing"
  },
  {
    "slug": "maps",
    "title": "Maps",
    "idea": "Map<K, V> stores keys. get returns a Maybe: some or none.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    ports Map<String, i32> = Map::create()  // keys -> values\n    ports.put(\"http\", 80)\n    ports.put(\"https\", 443)\n\n    match ports.get(\"https\"):  // get is some or none\n        case some(n):\n            io::out($\"https {n}\\n\")\n        case none():\n            io::out(\"unknown\\n\")\n\n    io::out($\"entries: {ports.size()}\\n\")\n    return 0\n",
    "output": "https 443\nentries: 2"
  },
  {
    "slug": "sets",
    "title": "Sets",
    "idea": "Set<T> keeps unique values. add of a duplicate does nothing.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    seen Set<String> = Set::create()  // unique values\n    seen.add(\"core\")\n    seen.add(\"http\")\n    seen.add(\"core\")  // duplicate does nothing\n\n    io::out($\"unique: {seen.size()}\\n\")\n    has_http bool = seen.contains(\"http\")\n    io::out($\"http? {has_http}\\n\")\n    return 0\n",
    "output": "unique: 2\nhttp? True"
  },
  {
    "slug": "inheritance",
    "title": "From",
    "idea": "struct Child from Parent reuses fields and methods.",
    "code": "use \"@/core\"\n\nstruct Box:\n    w i32\n    h i32\n\n    fn area() i32:\n        return self.w * self.h\n\nstruct Label from Box:  // reuses fields and methods\n    title String\n\n    fn show():\n        io::out($\"{self.title}: {self.area()}\\n\")\n\nfn main() i32:\n    b Label\n    b.w = 4\n    b.h = 5\n    b.title = \"panel\"\n    b.show()\n    return 0\n",
    "output": "panel: 20"
  },
  {
    "slug": "references",
    "title": "References",
    "idea": "&T is a reference. Pass &u so the function can change the original.",
    "code": "use \"@/core\"\n\nstruct User:\n    name  String\n    score i32\n\nfn bump(u &User, add i32):  // &T can change the original\n    u.score += add\n\nfn main() i32:\n    u User\n    u.name = \"ada\"\n    u.score = 40\n    bump(&u, 2)\n    io::out($\"{u.name}: {u.score}\\n\")\n    return 0\n",
    "output": "ada: 42"
  },
  {
    "slug": "platforms",
    "title": "Platforms",
    "idea": "@if os == \"linux\" keeps only the matching branch at compile time.",
    "code": "use \"@/core\"\n\nfn main() i32:\n    @if os == \"linux\":  // kept only when this matches at compile time\n        io::out(\"linux\\n\")\n    @elif os == \"macos\":\n        io::out(\"macos\\n\")\n    @elif os == \"windows\":\n        io::out(\"windows\\n\")\n    @else:\n        io::out(\"other\\n\")\n    @end\n    return 0\n",
    "output": "linux"
  },
  {
    "slug": "http",
    "title": "Http",
    "idea": "Http routes a path to a handler. listen starts the server.",
    "code": "use \"@/core\"\nuse \"@/http\"\n\nfn main() i32:\n    app Http\n    app.get(\"/\", req &Request) Response:  // path -> handler\n        return Response::status(200).html(\"<h1>ura</h1>\")\n    app.get(\"/health\", req &Request) Response:\n        return Response::status(200).text(\"ok\")\n    match app.listen(8080):  // start the server\n        case fail(e):\n            io::err(e.chars())\n            return 1\n        case ok(_):\n    return 0\n",
    "output": "GET /        -> <h1>ura</h1>\nGET /health  -> ok"
  },
  {
    "slug": "board",
    "title": "Board",
    "idea": "Structs, arrays, spec, and match in one program.",
    "code": "use \"@/core\"\n\nspec Grade:\n    low()\n    mid(n i32)\n    high()\n\nstruct Item:\n    name  String\n    score i32\n\n    fn line():\n        io::out($\"  {self.name}  {self.score}\\n\")\n\noperator =(dst &Item, src &Item):\n    dst.name = src.name\n    dst.score = src.score\n\nfn grade(item &Item) Grade:\n    if item.score >= 90:\n        return Grade::high()\n    if item.score >= 60:\n        return Grade::mid(item.score)\n    return Grade::low()\n\nfn stamp(g Grade):\n    match g:\n        case high():\n            io::out(\"    -> high\\n\")\n        case mid(n):\n            io::out($\"    -> mid {n}\\n\")\n        case low():\n            io::out(\"    -> low\\n\")\n\nfn main() i32:\n    board Array<Item>\n\n    a Item\n    a.name = \"ada\"\n    a.score = 94\n    board.push(a)\n\n    b Item\n    b.name = \"ken\"\n    b.score = 71\n    board.push(b)\n\n    c Item\n    c.name = \"linus\"\n    c.score = 40\n    board.push(c)\n\n    io::out(\"board\\n\")\n    for item in board:  // structs + array + spec + match\n        item.line()\n        stamp(grade(&item))\n    return 0\n",
    "output": "board\n  ada  94\n    -> high\n  ken  71\n    -> mid 71\n  linus  40\n    -> low"
  }
];
