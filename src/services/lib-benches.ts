import { PAGES, PROGRAMS } from "@/services/site-data.js";

export type LibPart = {
  id: string;
  title: string;
  code: string;
  output?: string;
  label: string;
  lang?: string;
  run?: boolean;
  files?: { file: string; code: string }[];
};

export type LibBench = { title: string; parts: LibPart[] };

function ura(id: string, title: string, code: string, output: string, run?: boolean): LibPart {
  return { id, title, code, output, label: id + ".ura", lang: "ura", run };
}

function fromProgram(name: string, run: boolean): LibPart {
  const item = PROGRAMS.find((row) => row.name === name);
  const files = item ? item.files : [];
  return {
    id: name,
    title: name,
    code: files[0] ? files[0].code : "",
    output: item ? item.output : "",
    label: files[0] ? files[0].file : name + ".ura",
    lang: "ura",
    run,
    files,
  };
}

export const LIB_BENCHES: Record<string, LibBench> = {
  "library/core": {
    title: "core",
    parts: [
      ura("use", "use", `use "@/core"\n\nfn main():\n    io::out("core\\n")\n`, "core"),
      ura("string", "String", `use "@/core"\n\nfn main():\n    name String = String::new("ada")\n    io::out($"{name}\\n")\n`, "ada"),
      ura("array", "Array", `use "@/core"\n\nfn main():\n    names Array<String> = ["ada", "grace"]\n    io::out($"{names[0]} {names.size()}\\n")\n`, "ada 2"),
      ura("map", "Map", `use "@/core"\n\nfn main():\n    ages Map<String, i32>\n    ages["ada"] = 36\n    io::out($"{ages["ada"]} {ages.size()}\\n")\n`, "36 1"),
    ],
  },

  "library/string": {
    title: "String",
    parts: [
      ura("new", "new", `use "@/core"\n\nfn main():\n    empty String = String::new("")\n    io::out($"empty {empty.size}\\n")\n`, "empty 0"),
      ura("trim", "trim", `use "@/core"\n\nfn main():\n    raw String = "  Ada Lovelace  "\n    io::out($"{raw.trim()}\\n")\n`, "Ada Lovelace"),
      ura("upper", "upper", `use "@/core"\n\nfn main():\n    name String = "Ada Lovelace"\n    io::out($"{name.upper()}\\n")\n`, "ADA LOVELACE"),
      ura("find", "find", `use "@/core"\n\nfn main():\n    name String = "Ada Lovelace"\n    if name.contains("Love"):\n        io::out("found\\n")\n`, "found"),
      ura("to", "to", `use "@/core"\n\nfn main():\n    text String = "-42"\n    io::out($"{text.to<i32>()}\\n")\n`, "-42"),
      ura("plus", "+", `use "@/core"\n\nfn main():\n    a String = "ada"\n    b String = " lovelace"\n    io::out($"{a + b}\\n")\n`, "ada lovelace"),
      ura("join", "join", `use "@/core"\n\nfn main():\n    text String = "GET /notes\\n"\n                  "POST /notes\\n"\n                  "DELETE /notes"\n    io::out($"{text}\\n")\n`, "GET /notes\nPOST /notes\nDELETE /notes"),
    ],
  },

  "library/array": {
    title: "Array",
    parts: [
      ura("list", "[]", `use "@/core"\n\nfn main():\n    cols Array<String> = ["id", "title", "copies"]\n    io::out($"{cols[1]}\\n")\n`, "title"),
      ura("push", "push", `use "@/core"\n\nfn main():\n    scores Array<i32> = [10, 20]\n    scores.push(30)\n    io::out($"{scores.size()} {scores[2]}\\n")\n`, "3 30"),
      ura("pop", "pop", `use "@/core"\n\nfn main():\n    scores Array<i32> = [10, 20, 30]\n    last i32 = scores.pop()\n    io::out($"{last} {scores.size()}\\n")\n`, "30 2"),
      ura("insert", "insert", `use "@/core"\n\nfn main():\n    scores Array<i32> = [10, 20]\n    scores.insert(1, 15)\n    io::out($"{scores[1]} {scores.size()}\\n")\n`, "15 3"),
      ura("resize", "resize", `use "@/core"\n\nfn main():\n    slots Array<i32>\n    slots.resize(4)\n    slots[1] = 20\n    io::out($"{slots[1]} {slots[2]} {slots.size()}\\n")\n`, "20 0 4"),
    ],
  },

  "library/map": {
    title: "Map",
    parts: [
      ura("read", "[]", `use "@/core"\n\nfn main():\n    ages Map<String, i32>\n    ages["ada"] = 36\n    io::out($"{ages["ada"]}\\n")\n`, "36"),
      ura("write", "[]=", `use "@/core"\n\nfn main():\n    ages Map<String, i32>\n    ages["ada"] = 36\n    io::out($"{ages.size()}\\n")\n`, "1"),
      ura("get", "Maybe", `use "@/core"\n\nfn main():\n    ages Map<String, i32>\n    ages["ada"] = 36\n    got Maybe<i32> = ages.get("ada")\n    n i32 = match got:\n        case some(v): v\n        case none():  0\n    io::out($"{n}\\n")\n`, "36"),
      ura("contains", "contains", `use "@/core"\n\nfn main():\n    ages Map<String, i32>\n    ages["ada"] = 36\n    io::out($"{ages.contains("ada")} {ages.contains("grace")}\\n")\n`, "True False"),
      ura("remove", "remove", `use "@/core"\n\nfn main():\n    ages Map<String, i32>\n    ages["ada"] = 36\n    ages["grace"] = 45\n    ages.remove("grace")\n    io::out($"{ages.size()} {ages.contains("grace")}\\n")\n`, "1 False"),
      ura("order", "order", `use "@/core"\n\nfn main():\n    ports Map<String, i32>\n    ports["http"] = 80\n    ports["https"] = 443\n    ports["ssh"] = 22\n    for name in ports.order():\n        io::out($"{name} {ports[name]}\\n")\n`, "http 80\nhttps 443\nssh 22"),
    ],
  },

  "library/set": {
    title: "Set",
    parts: [
      ura("add", "add", `use "@/core"\n\nfn main():\n    seen Set<String> = Set<String>::new()\n    seen.add("ada")\n    seen.add("ada")\n    io::out($"{seen.size()}\\n")\n`, "1"),
      ura("contains", "contains", `use "@/core"\n\nfn main():\n    seen Set<String> = Set<String>::new()\n    seen.add("ada")\n    io::out($"{seen.contains("ada")} {seen.contains("grace")}\\n")\n`, "True False"),
      ura("remove", "remove", `use "@/core"\n\nfn main():\n    seen Set<String> = Set<String>::new()\n    seen.add("ada")\n    seen.add("grace")\n    seen.remove("grace")\n    io::out($"{seen.size()} {seen.contains("grace")}\\n")\n`, "1 False"),
    ],
  },

  "library/range": {
    title: "Range",
    parts: [
      ura("walk", "walk", `use "@/core"\n\nfn main():\n    for i in Range::new(1, 5):\n        io::out($"slot {i}\\n")\n`, "slot 1\nslot 2\nslot 3\nslot 4"),
    ],
  },

  "library/io": {
    title: "io",
    parts: [
      ura("out", "out", `use "@/core"\n\nfn main():\n    io::out("listening on 8080\\n")\n`, "listening on 8080"),
      ura("err", "err", `use "@/core"\n\nfn main():\n    io::err("bind failed, retrying\\n")\n`, "bind failed, retrying"),
      ura("cyan", "cyan", `use "@/core"\n\nfn main():\n    io::out($"{io::cyan}ready{io::reset}\\n")\n`, "\u001b[36mready\u001b[0m"),
    ],
  },

  "library/heap": {
    title: "Heap",
    parts: [
      ura("arena", "arena", `use "@/core"\n\nfn main():\n    a Heap = Heap::arena(64)\n    p i8[] = a.alloc(3)\n    p[0] = ('A' as i8)\n    p[1] = ('B' as i8)\n    p[2] = 0 as i8\n    io::out($"{p}\\n")\n`, "AB"),
    ],
  },

  "library/pool": {
    title: "Pool",
    parts: [
      ura("thread", "thread", `use "@/core"\n\nfn main():\n    t Pool = Pool::thread(4)\n    io::out($"t={t.workers}\\n")\n`, "t=4"),
      ura("process", "process", `use "@/core"\n\nfn main():\n    p Pool = Pool::process(2)\n    io::out($"p={p.workers}\\n")\n`, "p=2"),
    ],
  },

  "library/os": {
    title: "os",
    parts: [
      ura("argc", "argc", `use "@/core"\n\nfn main():\n    io::out($"{os::argc}\\n")\n`, "1"),
      ura("self", "self", `use "@/core"\n\nfn main():\n    io::out($"{fs::baseName(os::self())}\\n")\n`, "main"),
    ],
  },

  "library/fs": {
    title: "fs",
    parts: [
      ura("mkdir", "mkdir", `use "@/core"\n\nfn main():\n    match fs::mkdir("notes"):\n        case ok():\n            io::out("made notes\\n")\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err("mkdir pending\\n")\n    match fs::remove("notes"):\n        case ok():\n            io::out("removed notes\\n")\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err("remove pending\\n")\n`, "made notes\nremoved notes"),
      ura("exists", "exists", `use "@/core"\n\nfn main():\n    match fs::mkdir("notes"):\n        case ok():\n            io::out("made notes\\n")\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err("mkdir pending\\n")\n    if fs::exists("notes"):\n        io::out("notes exists\\n")\n    match fs::remove("notes"):\n        case ok():\n            io::out("removed notes\\n")\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err("remove pending\\n")\n`, "made notes\nnotes exists\nremoved notes"),
      ura("list", "list", `use "@/core"\n\nfn main():\n    match fs::mkdir("notes"):\n        case ok():\n            io::out("made notes\\n")\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err("mkdir pending\\n")\n    names Array<String> = fs::list("notes")\n    io::out($"notes {names.size()}\\n")\n    match fs::remove("notes"):\n        case ok():\n            io::out("removed notes\\n")\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err("remove pending\\n")\n`, "made notes\nnotes 0\nremoved notes"),
    ],
  },

  "library/cstd": {
    title: "cstd",
    parts: [
      ura("dprintf", "dprintf", `use "@/cstd"\n\nfn main():\n    cstd::dprintf(1, "hello from cstd\\n")\n    return\n`, "hello from cstd"),
      ura("sqrt", "sqrt", `use "@/cstd"\n\nfn main():\n    cstd::dprintf(1, "sqrt %.0f\\n", cstd::sqrt(9.0))\n    return\n`, "sqrt 3"),
      ura("dirent", "dirent", `use "@/core"\nuse "@/cstd"\n\nfn main():\n    path String = "."\n    dir i8[] = cstd::opendir(path.chars())\n    if dir == []:\n        io::err("opendir failed\\n")\n        return\n    ent &cstd::dirent = cstd::readdir(dir)\n    raw i8[] = (&ent.d_ino) as i8[]\n    if raw == []:\n        cstd::closedir(dir)\n        io::err("readdir empty\\n")\n        return\n    typed i8[] = (&ent.d_type) as i8[]\n    name String = String::new((&typed[1]) as i8[])\n    io::out($"{name}\\n")\n    cstd::closedir(dir)\n`, "."),
    ],
  },

  "library/graphics": {
    title: "graphics",
    parts: [
      {
        id: "window",
        title: "window",
        label: "graphics.ura",
        lang: "ura",
        run: false,
        code: "",
      },
    ],
  },

  "library/http": {
    title: "http",
    parts: [
      ura("reply", "Reply", `use "@/core"\nuse "@/http"\n\ntype Res = Http::Response\n\nfn main():\n    miss Res = Res::notFound().json("no route")\n    bad Res = Res::badRequest().text("need title")\n    boom Res = Res::internalError().json("server")\n    io::out($"{miss.status} {miss.data}\\n")\n    io::out($"{bad.status} {bad.data}\\n")\n    io::out($"{boom.status} {boom.data}\\n")\n`, "404 {\"error\":\"no route\"}\n400 need title\n500 {\"error\":\"server\"}"),
      ura("tls", "tls", `use "@/core"\nuse "@/http"\n\nfn main():\n    client Http::Client = Http::Client::tls("example.com", 443)\n    client.follow(False)\n    io::out("tls client\\n")\n`, "tls client"),
      ura("detail", "detail", `use "@/core"\nuse "@/http"\n\ntype Res = Http::Response\n\nfn main():\n    keys Array<String> = ["title"]\n    res Res = Res::invalid(keys)\n    io::out($"{res.data}\\n")\n`, "{\"detail\":[{\"type\":\"missing\",\"loc\":[\"body\",\"title\"],\"msg\":\"Field required\"}]}"),
      fromProgram("http", false),
    ],
  },

  "library/term": {
    title: "term",
    parts: [
      ura("banner", "banner", `use "@/core"\nuse "@/term"\n\nfn main():\n    term::banner("backend", "HTTP API")\n    term::ok("listen  http://127.0.0.1:8080")\n    term::kv("store", "127.0.0.1:5432")\n    term::info("watching .ura files")\n    term::hit(200, "GET", "/health", 0)\n`, `     u r a\n     ───────────\n     backend  ·  HTTP API\n\n15:55:12.484  [ok]     listen  http://127.0.0.1:8080\n15:55:12.484  [info]   store     127.0.0.1:5432\n15:55:12.484  [info]   watching .ura files\n15:55:12.484  [ok]     200       GET    /health  0ms`),
    ],
  },

  "library/json": {
    title: "json",
    parts: [
      ura("object", "object", `use "@/core"\nuse "@/json"\n\nfn main():\n    body Json = Json::object()\n    body.put("Image", Json::text("postgres:16"))\n    io::out($"{body.encode()}\\n")\n`, `{"Image":"postgres:16"}`),
      ura("encode", "encode", `use "@/core"\nuse "@/json"\n\nfn main():\n    body Json = Json::object()\n    body.put("AttachStdout", Json::flag(True))\n    io::out($"{body.encode()}\\n")\n`, `{"AttachStdout":true}`),
      ura("parse", "parse", `use "@/core"\nuse "@/json"\n\nfn main():\n    parsed Promise<Json> = Json::parse("{\\"Image\\":\\"postgres:16\\"}")\n    match parsed:\n        case fail(why):\n            io::err(why.chars())\n            return\n        case pending():\n            io::err("parse pending\\n")\n            return\n        case ok(doc):\n            io::out($"{doc.field("Image").asText()}\\n")\n`, "postgres:16"),
      ura("decimal", "decimal", `use "@/core"\nuse "@/json"\n\nfn main():\n    body Json = Json::object()\n    body.put("Price", Json::decimal("12.50"))\n    io::out($"{body.encode()}\\n")\n    io::out($"{body.field("Price").asString()} {body.field("Price").asDigits()}\\n")\n`, "{\"Price\":12.50}\n12.50 12.50"),
    ],
  },

  "library/db": {
    title: "db",
    parts: [
      fromProgram("db", true),
    ],
  },

  "library/sqlite": {
    title: "sqlite",
    parts: [
      ura("open", "open", `use "@/core"\nuse "@/sqlite"\n\nfn main():\n    match Sqlite::open(":memory:"):\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err("sqlite pending\\n")\n        case ok(db):\n            io::out("sqlite open\\n")\n`, "sqlite open"),
    ],
  },

  "library/postgres": {
    title: "postgres",
    parts: [
      ura("open", "open", `use "@/core"\nuse "@/postgres"\n\nfn main():\n    login Postgres::Login = Postgres::Login::new("127.0.0.1", 5432)\n    login.account = Postgres::User::new("ura", "", "ura")\n    login.name = "ura"\n    match Postgres::open(login):\n        case fail(why):\n            io::err(why.chars())\n        case ok(db):\n            io::out("postgres open\\n")\n            db.close()\n`, "postgres open", false),
    ],
  },

  "library/clickhouse": {
    title: "clickhouse",
    parts: [
      ura("open", "open", `use "@/core"\nuse "@/clickhouse"\n\nfn main():\n    login Clickhouse::Login = Clickhouse::Login::new("127.0.0.1", 8123)\n    login.account = Clickhouse::User::new("default", "", "")\n    login.name = "default"\n    match Clickhouse::open(login):\n        case fail(why):\n            io::err(why.chars())\n        case ok(db):\n            io::out("clickhouse open\\n")\n            db.close()\n`, "clickhouse open", false),
    ],
  },

  "library/orm": {
    title: "orm",
    parts: [
      ura("insert", "insert", `use "@/core"\nuse "@/orm"\n\nfn main():\n    db Orm = Orm::new(Db::Driver::SQLITE)\n    match db.open(":memory:"):\n        case fail(why): io::fatal(why)\n        case ok():\n\n    books Orm::Table = Orm::Table::named("books")\n        .col("id", Orm::Col::serial().primary())\n        .col("title", Orm::Col::text().need())\n        .col("copies", Orm::Col::int().need())\n    match db.add(&books):\n        case fail(why): io::fatal(why)\n        case ok():\n    match db.migrate():\n        case fail(why): io::fatal(why)\n        case ok():\n\n    match books.insert("title", "Dune", "copies", 3):\n        case fail(why): io::fatal(why)\n        case ok():\n\n    rows Rows = match books.all():\n                case fail(why):\n                    io::fatal(why)\n                    return\n                case ok(got): got\n    io::out($"{rows[0][1]} {books.count()}\\n")\n    db.close()\n`, "Dune 1"),
      ura("open", "open", `use "@/core"\nuse "@/orm"\n\nfn main():\n    db Orm = Orm::new(Db::Driver::SQLITE)\n    match db.open("orm-docs.db"):\n        case fail(why): io::fatal(why)\n        case ok():\n    io::out("orm ready\\n")\n    match db.close():\n        case fail(why): io::fatal(why)\n        case ok():\n    io::out("closed\\n")\n`, "orm ready\nclosed"),
    ],
  },

  "library/csv": {
    title: "csv",
    parts: [
      ura("parse", "parse", `use "@/core"\nuse "@/csv"\n\nfn main():\n    text String = "Name;Price;When\\n"\n                  "Notebook;12,50;23/1/26\\n"\n    match csv::parse(text):\n        case fail(why): io::err(why.chars())\n        case pending(): io::err("csv pending\\n")\n        case ok(table):\n            io::out($"{table.cell(0, "Name")} {csv::number(table.cell(0, "Price"))} {csv::date(table.cell(0, "When"))}\\n")\n`, "Notebook 12.50 2026-01-23"),
    ],
  },

  "library/docker": {
    title: "docker",
    parts: [
      ura("start", "start", `use "@/core"\nuse "@/docker"\n\nfn main():\n    box Docker::Container = Docker::Container::new()\n    box.image = "alpine:3.20"\n    box.name = "ura-docs"\n    box.bind("127.0.0.1")\n    box.cmd("sleep 30")\n    match box.start():\n        case fail(why):\n            io::err(why.chars())\n            return\n        case pending():\n            io::err("docker: start pending\\n")\n            return\n        case ok():\n            io::out("started\\n")\n    match box.stop():\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err("docker: stop pending\\n")\n        case ok():\n            io::out("stopped\\n")\n`, "started\nstopped"),
      ura("exec", "exec", `use "@/core"\nuse "@/docker"\n\nfn main():\n    box Docker::Container = Docker::Container::new()\n    box.image = "alpine:3.20"\n    box.name = "ura-docs"\n    box.cmd("sleep 30")\n    match box.start():\n        case fail(why):\n            io::err(why.chars())\n            return\n        case pending():\n            io::err("docker: start pending\\n")\n            return\n        case ok():\n            io::out("started\\n")\n    ran Promise<String> = box.exec("echo docker ready")\n    match ran:\n        case fail(why):\n            io::err(why.chars())\n            box.stop()\n            return\n        case pending():\n            io::err("docker: exec pending\\n")\n            box.stop()\n            return\n        case ok(got):\n            io::out(got.chars())\n    match box.stop():\n        case fail(why):\n            io::err(why.chars())\n        case pending():\n            io::err("docker: stop pending\\n")\n        case ok():\n            io::out("stopped\\n")\n`, "started\ndocker ready\nstopped"),
    ],
  },

  "library/llvm": {
    title: "llvm",
    parts: [
      ura("module", "module", `use "@/core"\nuse "@/llvm"\n\nfn main():\n    llvm LLVM = LLVM::new("hello")\n    i32t LLVMType = llvm.int(32)\n    params Array<LLVMType>\n    fty LLVMType = llvm.func(i32t, params, False)\n    mainFn LLVMValue = llvm.func("main", fty)\n    entry LLVMBlock = llvm.block(mainFn, "entry")\n    llvm.at(entry)\n    llvm.ret(llvm.int(i32t, 0))\n    io::out(llvm.print().chars())\n`, "; ModuleID = 'hello'\nsource_filename = \"hello\"\ntarget triple = \"x86_64-pc-linux-gnu\"\n\ndefine i32 @main() {\nentry:\n  ret i32 0\n}"),
    ],
  },

  "library/vulkan": {
    title: "vulkan",
    parts: [
      ura("open", "open", `use "@/core"\nuse "@/vulkan"\n\nfn main():\n    match Vulkan::open():\n        case ok(gpu):\n            io::out($"{gpu.name()}\\n")\n        case fail(why):\n            io::err($"{why}\\n")\n`, "AMD Radeon RX 6500 (RADV NAVI24)", false),
    ],
  },

  "library/opencl": {
    title: "opencl",
    parts: [
      ura("open", "open", `use "@/core"\nuse "@/opencl"\n\nfn main():\n    match OpenCL::open():\n        case ok(gpu):\n            io::out($"{gpu.name()}\\n")\n        case fail(why):\n            io::err($"{why}\\n")\n`, "opencl: no platform", false),
    ],
  },

  "library/cuda": {
    title: "cuda",
    parts: [
      ura("open", "open", `use "@/core"\nuse "@/cuda"\n\nfn main():\n    match Cuda::open():\n        case ok(gpu):\n            io::out($"{gpu.name()}\\n")\n        case fail(why):\n            io::err($"{why}\\n")\n`, "The C library libcuda is missing.\nmake -C ~/.ura/deps/cuda@0.0.1\n", false),
    ],
  },

  "library/gpu": {
    title: "gpu",
    parts: [
      ura("open", "open", `use "@/core"\nuse "@/gpu"\n\nfn main():\n    match Gpu::open():\n        case ok(gpu):\n            io::out($"{gpu.name()}\\n")\n        case fail(why):\n            io::err($"{why}\\n")\n`, "AMD Radeon RX 6500 (RADV NAVI24)", false),
    ],
  },

  "library/mongo": {
    title: "mongo",
    parts: [
      ura("open", "open", `use "@/core"\nuse "@/mongo"\n\nfn main():\n    db Mongo::Db = match Mongo::open("mongodb://127.0.0.1:27017", "app"):\n                   case fail(why):\n                       io::fatal(why)\n                       return\n                   case ok(got): got\n    io::out("mongo ready\\n")\n    db.close()\n`, "mongo ready", false),
    ],
  },

  "library/ai": {
    title: "ai",
    parts: [
      ura("ollama", "ollama", `use "@/core"\nuse "@/ai"\n\nfn main():\n    mind Ai = Ai::new(Ai::Backend::OLLAMA)\n    match mind.open("127.0.0.1", 11434, "qwen2.5:3b"):\n        case fail(why): io::fatal(why)\n        case ok():\n    mind.system = "Answer in one short sentence."\n    asked Promise<String> = mind.ask("Say hello.")\n    match asked:\n        case fail(why): io::fatal(why)\n        case ok(got):\n            io::out(got.chars())\n            io::out("\\n")\n`, "Hello! How can I assist you today?"),
    ],
  },

  "library/llama": {
    title: "llama",
    parts: [
      ura("open", "open", `use "@/core"\nuse "@/llama"\n\nfn main():\n    opened Promise<Llama> = Llama::open("model.gguf")\n    match opened:\n        case fail(why):\n            io::err(why.chars())\n            return\n        case pending():\n            return\n        case ok(mind):\n            io::out("llama ready\\n")\n            mind.close()\n`, "llama: model failed", false),
    ],
  },

  "library/test": {
    title: "test",
    parts: [
      ura("same", "same", `use "@/core"\nuse "@/test"\n\nfn main() i32:\n    test::same("two", "2", "2")\n    return test::finish()\n`, "ok    two\n\npassed 1"),
      ura("holds", "holds", `use "@/core"\nuse "@/test"\n\nfn main() i32:\n    test::holds("hello", "hello ura", "ura")\n    return test::finish()\n`, "ok    hello\n\npassed 1"),
    ],
  },
};

export function libBenchOf(slug: string): LibBench | null {
  const bench = LIB_BENCHES[slug];
  if (!bench) return null;
  if (slug !== "library/graphics") return bench;
  const page = PAGES.find((item) => item.slug === slug);
  if (!page) return bench;
  return {
    title: bench.title,
    parts: [
      {
        id: "window",
        title: "window",
        label: page.label || "graphics.ura",
        lang: "ura",
        run: false,
        code: page.code,
        files: page.files,
        output: page.output,
      },
    ],
  };
}
