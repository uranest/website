export type Feat = {
  id: string;
  label: string;
  file: string;
  docs: string;
  why: string;
  code: string;
  output: string;
  visual: string;
};

export const FEATURES: Feat[] = [
  {
    id: "types",
    label: "Types",
    file: "types.ura",
    docs: "/docs/language/types",
    why: "Built in: i1–i256, u8–u256, f16–f128, bool, char, unic, void. _ or a thousands space may sit between digits. Core adds String, Array, Map, Set, Maybe, Range, max, min.",
    visual: "types",
    output:
      "True 8 16 32 100000000 64 True U 1.500000 1.500000 1.500000 1.500000 1.500000 170141183460469231731687303715884105727 57896044618658097711785492504343953926634992332820282019728792003956564819967 255 65535 4294967295 18446744073709551615 340282366920938463463374607431768211455 115792089237316195423570985008687907853269984665640564039457584007913129639935 🌊",
    code: `use "@/core"

fn main():
    bit i1 = True
    tiny i8 = 8
    small i16 = 16
    n i32 = 32
    many i32 = 100 000 000
    wideN i64 = 64
    wide i128 = 170_141_183_460_469_231_731_687_303_715_884_105_727
    huge i256 = 57_896_044_618_658_097_711_785_492_504_343_953_926_634_992_332_820_282_019_728_792_003_956_564_819_967
    byte u8 = 255
    short u16 = 65_535
    word u32 = 4_294_967_295
    bigu u64 = 18_446_744_073_709_551_615
    wideu u128 = 340_282_366_920_938_463_463_374_607_431_768_211_455u
    hugue u256 = 115_792_089_237_316_195_423_570_985_008_687_907_853_269_984_665_640_564_039_457_584_007_913_129_639_935u
    half f16 = 1.5f16
    x f32 = 1.5
    y f64 = 1.5
    widef f80 = 1.5
    ext f128 = 1.5
    ok bool = True
    ch char = 'U'
    wave unic = '🌊'
    // void. core: String, Array, Map, Set, Maybe, Range
    io::out($"\{bit} {tiny} {small} {n} {many} {wideN} {ok} {ch} {x} {y} {half} {widef} {ext as f64} {wide} {huge} {byte} {short} {word} {bigu} {wideu as u256} {hugue} {wave}\\n")
`,
  },
  {
    id: "control",
    label: "Control",
    file: "control.ura",
    docs: "/docs/language/if",
    why: "if picks a path. while repeats. for walks a Range. Mid-line, if gives a value.",
    visual: "control",
    output: "8080\n0\n1\n2\n1\n2\n3",
    code: `use "@/core"

fn main():
    port i32 = 0
    listen i32 = if port == 0: 8080 else: port
    io::out($"\{listen}\\n")
    n i32 = 0
    while n < 3:
        io::out($"\{n}\\n")
        n += 1
    for k in Range::new(1, 4):
        io::out($"\{k}\\n")
`,
  },
  {
    id: "fn",
    label: "Functions",
    file: "fn.ura",
    docs: "/docs/language/pack",
    why: "fn names params and a return type. ...args packs mixed extras. typeof reads each one.",
    visual: "fn",
    output: "login ada 200\ncache miss",
    code: `use "@/core"

fn join(...args) String:
    text String
    gap bool = False
    for arg in args:
        if gap:
            text.push(' ')
        gap = True
        if arg.type == typeof(String):
            text = text + (arg as String)
        elif arg.type == typeof(i8[]):
            text = text + String::new(arg as i8[])
        elif arg.type == typeof(i32):
            n i32 = arg as i32
            text = text + String::new(n)
        else:
            text = text + $"\{arg.type}"
    return text

fn main():
    user String = "ada"
    io::out($"\{join("login", user, 200)}\\n")
    io::out($"\{join("cache", "miss")}\\n")
`,
  },
  {
    id: "structs",
    label: "Structs",
    file: "structs.ura",
    docs: "/docs/language/literals",
    why: "A struct holds named fields. { x: 3, y: 4 } builds one. Methods live on the type.",
    visual: "structs",
    output: "25\n169\n289",
    code: `use "@/core"

struct Point:
    x i32
    y i32

fn dist2(p Point) i32:
    return p.x * p.x + p.y * p.y

fn main():
    p Point = { x: 3, y: 4 }
    q Point = { x: 5, y: 12 }
    io::out($"\{dist2(p)}\\n")
    io::out($"\{dist2(q)}\\n")
    n i32 = dist2({ x: 8, y: 15 })
    io::out($"\{n}\\n")
`,
  },
  {
    id: "match",
    label: "Match",
    file: "match.ura",
    docs: "/docs/language/match",
    why: "match picks a case. A spec is a tagged value: ok, too_old, or none.",
    visual: "match",
    output: "age 21\nrejected\nmissing",
    code: `use "@/core"

spec Age:
    ok(years i32)
    too_old()
    none()

fn report(a Age):
    match a:
        case ok(years):
            io::out($"age {years}\\n")
        case too_old():
            io::out("rejected\\n")
        case none():
            io::out("missing\\n")

fn main():
    report(Age::ok(21))
    report(Age::too_old())
    report(Age::none())
`,
  },
  {
    id: "errors",
    label: "Errors",
    file: "errors.ura",
    docs: "/docs/language/maybe",
    why: "Maybe and Promise carry the result. match reads some, none, ok, or fail.",
    visual: "errors",
    output: "9090\n8080\nclosed",
    code: `use "@/core"

fn listenPort(given Maybe<String>) i32:
    return match given:
           case some(text): text.to<i32>()
           case none(): 8080

fn main():
    io::out($"\{listenPort(Maybe<String>::some("9090"))}\\n")
    io::out($"\{listenPort(Maybe<String>::none())}\\n")
    done Promise<i32> = Promise<i32>::fail("closed")
    match done:
        case fail(why):
            io::out($"\{why}\\n")
        case ok(n):
            io::out($"\{n}\\n")
`,
  },
  {
    id: "memory",
    label: "Memory",
    file: "memory.ura",
    docs: "/docs/language/heap",
    why: "Heap::arena bumps bytes. operator clean runs when a value leaves.",
    visual: "memory",
    output: "Ura\nclean 3",
    code: `use "@/core"

struct Note:
    n i32

operator clean(note &Note):
    io::out($"clean {note.n}\\n")

fn main():
    a Heap = Heap::arena(64)
    p i8[] = a.alloc(4)
    p[0] = ('U' as i8)
    p[1] = ('r' as i8)
    p[2] = ('a' as i8)
    p[3] = 0 as i8
    io::out($"\{p}\\n")
    note Note = { n: 3 }
`,
  },
  {
    id: "mod",
    label: "Modules",
    file: "mod.ura",
    docs: "/docs/language/mod",
    why: "mod groups enums, structs, and fns. Call them with mod::name.",
    visual: "mod",
    output: "80 2,7\ngreen",
    code: `use "@/core"

mod ui:
    WIDTH i32 = 80
    enum Color:
        red
        green
        blue
    struct Point:
        x i32
        y i32
    fn paint(c Color):
        match c:
            case Color::green:
                io::out("green\\n")
            default:
                io::out("other\\n")

fn main():
    p ui::Point = { x: 2, y: 7 }
    io::out($"\{ui::WIDTH} {p.x},{p.y}\\n")
    ui::paint(ui::Color::green)
`,
  },
  {
    id: "templates",
    label: "Templates",
    file: "templates.ura",
    docs: "/docs/language/template",
    why: "template<T> builds a struct or fn for each type. Box<i32> is one of those.",
    visual: "templates",
    output: "7",
    code: `use "@/core"

template<T>:
    struct Box:
        value T

fn main():
    b Box<i32>
    b.value = 7
    io::out($"\{b.value}\\n")
`,
  },
  {
    id: "net",
    label: "Networking",
    file: "net.ura",
    docs: "/docs/library/http",
    why: "Request::parse reads HTTP/1.1. Http routes that same Request.",
    visual: "net",
    output: "GET /notes",
    code: `use "@/core"
use "@/http"

fn main():
    sock Socket
    raw String = "GET /notes HTTP/1.1\\r\\nHost: ura\\r\\n\\r\\n"
    parsed Promise<Request> = Request::parse(raw, sock)
    match parsed:
        case fail(why):
            io::out(why.chars())
        case ok(req):
            io::out($"\{req.method} {req.path}\\n")
`,
  },
  {
    id: "ffi",
    label: "fs",
    file: "fs.ura",
    docs: "/docs/library/fs",
    why: "core wraps files, net, and time. Apps call those wrappers.",
    visual: "ffi",
    output: "fs sees /",
    code: `use "@/core"

fn main():
    if fs::exists("/"):
        io::out("fs sees /\\n")
`,
  },
];

export function featById(id: string): Feat {
  return FEATURES.find((item) => item.id === id) || FEATURES[0];
}
