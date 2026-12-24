type DocNode = {
  title: string;
  slug?: string;
  children?: DocNode[];
};

export const DOC_TREE: DocNode[] = [
  {
    title: "Start",
    children: [
      { slug: "start/intro", title: "Introduction" },
      { slug: "start/install", title: "Installation" },
      { slug: "start/projects", title: "Projects" },
    ],
  },
  {
    title: "Examples",
    children: [
      { slug: "examples/hello", title: "Hello" },
      { slug: "examples/integers", title: "Integers" },
      { slug: "examples/branches", title: "Branches" },
      { slug: "examples/strings", title: "Strings" },
      { slug: "examples/loops", title: "Loops" },
      { slug: "examples/ranges", title: "Ranges" },
      { slug: "examples/arrays", title: "Arrays" },
      { slug: "examples/iteration", title: "Iteration" },
      { slug: "examples/structs", title: "Structs" },
      { slug: "examples/methods", title: "Methods" },
      { slug: "examples/copy", title: "Copy" },
      { slug: "examples/nesting", title: "Nesting" },
      { slug: "examples/results", title: "Results" },
      { slug: "examples/maps", title: "Maps" },
      { slug: "examples/sets", title: "Sets" },
      { slug: "examples/inheritance", title: "From" },
      { slug: "examples/references", title: "References" },
      { slug: "examples/platforms", title: "Platforms" },
      { slug: "examples/http", title: "Http" },
      { slug: "examples/board", title: "Board" },
    ],
  },
  {
    title: "Language",
    children: [
      {
        title: "Syntax",
        slug: "language/syntax",
        children: [
          { slug: "language/indent", title: "Indent" },
          { slug: "language/script", title: "Script" },
          { slug: "language/meta", title: "ura::" },
        ],
      },
      {
        title: "Values",
        slug: "language/values",
        children: [
          { slug: "language/types", title: "Types" },
          { slug: "language/variables", title: "Variables" },
          { slug: "language/casts", title: "Casts" },
          { slug: "language/logic", title: "Logic" },
          { slug: "language/bits", title: "Bits" },
          { slug: "language/sizeof", title: "sizeof" },
          { slug: "language/format", title: "Format $" },
          { slug: "language/dollar", title: "operator $" },
          { slug: "language/raw", title: "Raw arrays" },
        ],
      },
      {
        title: "Control",
        slug: "language/control",
        children: [
          { slug: "language/if", title: "if" },
          { slug: "language/while", title: "while" },
          { slug: "language/for", title: "for" },
          { slug: "language/break", title: "break" },
          { slug: "language/match", title: "match" },
          { slug: "language/assert", title: "assert" },
        ],
      },
      {
        title: "Functions",
        slug: "language/functions",
        children: [
          { slug: "language/fn", title: "fn" },
          { slug: "language/return", title: "return" },
          { slug: "language/poly", title: "Polymorphism" },
          { slug: "language/nested", title: "Nested fn" },
          { slug: "language/fn-values", title: "Fn values" },
          { slug: "language/handlers", title: "Caller" },
          { slug: "language/pack", title: "Pack" },
        ],
      },
      {
        title: "Structs",
        slug: "language/structs",
        children: [
          { slug: "language/fields", title: "Fields" },
          { slug: "language/literals", title: "Struct literal" },
          { slug: "language/unpack", title: "Unpack" },
          { slug: "language/methods", title: "Methods" },
          { slug: "language/operators", title: "Operators" },
          { slug: "language/static", title: "Static" },
          { slug: "language/pubvar", title: "pub values" },
          { slug: "language/from", title: "from" },
        ],
      },
    ],
  },
  {
    title: "Types",
    children: [
      {
        title: "Specs",
        slug: "language/specs",
        children: [
          { slug: "language/spec", title: "spec" },
          { slug: "language/maybe", title: "Maybe" },
          { slug: "language/promise", title: "Promise" },
        ],
      },
      {
        title: "Templates",
        slug: "language/templates",
        children: [
          { slug: "language/template", title: "template" },
          { slug: "language/alias", title: "Type alias" },
        ],
      },
      { slug: "language/enums", title: "Enums" },
    ],
  },
  {
    title: "Runtime",
    children: [
      {
        title: "Memory",
        slug: "language/memory",
        children: [
          { slug: "language/refs", title: "References" },
          { slug: "language/copy", title: "Copy" },
          { slug: "language/clean", title: "clean" },
        ],
      },
      {
        title: "Arena",
        slug: "language/arena",
        children: [
          { slug: "language/heap", title: "Heap" },
          { slug: "language/heap-macro", title: "@heap" },
        ],
      },
      {
        title: "Jobs",
        slug: "language/jobs",
        children: [
          { slug: "language/pool", title: "Pool" },
          { slug: "language/run", title: "@run join" },
          { slug: "language/run-async", title: "@run" },
          { slug: "language/run-process", title: "@run process" },
        ],
      },
    ],
  },
  {
    title: "Modules",
    children: [
      { slug: "language/mod", title: "mod" },
      { slug: "language/use", title: "use" },
      { slug: "language/link", title: "link" },
      { slug: "language/if-macro", title: "@if" },
      { slug: "language/proto", title: "proto" },
    ],
  },
  {
    title: "Library",
    children: [
      { slug: "language/packages", title: "Packages" },
      { slug: "library/core", title: "core" },
      {
        title: "Collections",
        children: [
          { slug: "library/string", title: "String" },
          { slug: "library/array", title: "Array" },
          { slug: "library/map", title: "Map" },
          { slug: "library/set", title: "Set" },
          { slug: "library/range", title: "Range" },
        ],
      },
      {
        title: "Services",
        children: [
          { slug: "library/io", title: "io" },
          { slug: "library/heap", title: "Heap" },
          { slug: "library/pool", title: "Pool" },
          { slug: "library/os", title: "os" },
          { slug: "library/fs", title: "fs" },
        ],
      },
      {
        title: "System",
        children: [
          { slug: "library/cstd", title: "cstd" },
        ],
      },
      {
        title: "AI",
        children: [
          { slug: "library/ai", title: "ai" },
          { slug: "library/llama", title: "llama" },
        ],
      },
      {
        title: "GPU",
        children: [
          { slug: "library/graphics", title: "graphics" },
          { slug: "library/vulkan", title: "vulkan" },
          { slug: "library/opencl", title: "opencl" },
          { slug: "library/cuda", title: "cuda" },
          { slug: "library/gpu", title: "gpu" },
        ],
      },
      {
        title: "Tooling",
        children: [
          { slug: "library/llvm", title: "llvm" },
          { slug: "library/test", title: "test" },
          { slug: "library/term", title: "term" },
        ],
      },
    ],
  },
  {
    title: "Backend",
    children: [
      { slug: "library/http", title: "http" },
      { slug: "library/json", title: "json" },
      {
        title: "Databases",
        children: [
          { slug: "library/db", title: "db" },
          { slug: "library/sqlite", title: "sqlite" },
          { slug: "library/postgres", title: "postgres" },
          { slug: "library/clickhouse", title: "clickhouse" },
          { slug: "library/orm", title: "orm" },
          { slug: "library/mongo", title: "mongo" },
        ],
      },
      { slug: "library/csv", title: "csv" },
      { slug: "library/docker", title: "docker" },
    ],
  },
  {
    title: "Compiler",
    slug: "compiler/compiler",
    children: [
      { slug: "tooling/cli", title: "CLI" },
      { slug: "tooling/flags", title: "Flags" },
      { slug: "tooling/dumps", title: "Dumps" },
      { slug: "compiler/pipeline", title: "Pipeline" },
      { slug: "compiler/llvm", title: "LLVM" },
    ],
  },
];

export const GROUPS = [
  {
    slug: "language/syntax",
    title: "Syntax",
    parts: [
      { slug: "language/indent", id: "indent", title: "Indent" },
      { slug: "language/script", id: "script", title: "Script" },
      { slug: "language/meta", id: "meta", title: "ura::" },
    ],
  },
  {
    slug: "language/values",
    title: "Values",
    parts: [
      { slug: "language/types", id: "types", title: "Types" },
      { slug: "language/variables", id: "variables", title: "Variables" },
      { slug: "language/casts", id: "casts", title: "Casts" },
      { slug: "language/logic", id: "logic", title: "Logic" },
      { slug: "language/bits", id: "bits", title: "Bits" },
      { slug: "language/sizeof", id: "sizeof", title: "sizeof" },
      { slug: "language/format", id: "format", title: "Format strings" },
      { slug: "language/dollar", id: "dollar", title: "operator $" },
      { slug: "language/raw", id: "raw", title: "Raw arrays" },
    ],
  },
  {
    slug: "language/control",
    title: "Control",
    parts: [
      { slug: "language/if", id: "if", title: "if" },
      { slug: "language/while", id: "while", title: "while" },
      { slug: "language/for", id: "for", title: "for" },
      { slug: "language/break", id: "break", title: "break" },
      { slug: "language/match", id: "match", title: "match" },
      { slug: "language/assert", id: "assert", title: "assert" },
    ],
  },
  {
    slug: "language/functions",
    title: "Functions",
    parts: [
      { slug: "language/fn", id: "fn", title: "fn" },
      { slug: "language/return", id: "return", title: "return" },
      { slug: "language/poly", id: "poly", title: "Polymorphism" },
      { slug: "language/nested", id: "nested", title: "Nested fn" },
      { slug: "language/fn-values", id: "fn-values", title: "Fn values" },
      { slug: "language/handlers", id: "handlers", title: "Caller" },
      { slug: "language/pack", id: "pack", title: "Pack" },
    ],
  },
  {
    slug: "language/structs",
    title: "Structs",
    parts: [
      { slug: "language/fields", id: "fields", title: "Fields" },
      { slug: "language/literals", id: "literals", title: "Struct literal" },
      { slug: "language/unpack", id: "unpack", title: "Unpack" },
      { slug: "language/methods", id: "methods", title: "Methods" },
      { slug: "language/operators", id: "operators", title: "Operators" },
      { slug: "language/static", id: "static", title: "Static" },
      { slug: "language/pubvar", id: "pubvar", title: "pub values" },
      { slug: "language/from", id: "from", title: "from" },
    ],
  },
  {
    slug: "language/specs",
    title: "Specs",
    parts: [
      { slug: "language/spec", id: "spec", title: "spec" },
      { slug: "language/maybe", id: "maybe", title: "Maybe" },
      { slug: "language/promise", id: "promise", title: "Promise" },
    ],
  },
  {
    slug: "language/templates",
    title: "Templates",
    parts: [
      { slug: "language/template", id: "templates", title: "template" },
      { slug: "language/alias", id: "alias", title: "Type alias" },
    ],
  },
  {
    slug: "language/memory",
    title: "Memory",
    parts: [
      { slug: "language/refs", id: "refs", title: "References" },
      { slug: "language/copy", id: "copy", title: "Copy" },
      { slug: "language/clean", id: "clean", title: "clean" },
    ],
  },
  {
    slug: "language/arena",
    title: "Arena",
    parts: [
      { slug: "language/heap", id: "heap", title: "Heap" },
      { slug: "language/heap-macro", id: "heap-macro", title: "@heap" },
    ],
  },
  {
    slug: "language/jobs",
    title: "Jobs",
    parts: [
      { slug: "language/pool", id: "pool", title: "Pool" },
      { slug: "language/run", id: "run", title: "@run join" },
      { slug: "language/run-async", id: "run-async", title: "@run" },
      { slug: "language/run-process", id: "run-process", title: "@run process" },
    ],
  },
  {
    slug: "language/modules",
    title: "Modules",
    parts: [
      { slug: "language/mod", id: "mod", title: "mod" },
      { slug: "language/use", id: "use", title: "use" },
      { slug: "language/link", id: "link", title: "link" },
    ],
  },
  {
    slug: "language/macros",
    title: "Macros",
    parts: [{ slug: "language/if-macro", id: "if-macro", title: "@if" }],
  },
  {
    slug: "language/c",
    title: "C",
    parts: [
      { slug: "language/proto", id: "proto", title: "proto" },
    ],
  },
  {
    slug: "compiler/compiler",
    title: "Compiler",
    parts: [
      { slug: "tooling/cli", id: "cli", title: "CLI" },
      { slug: "tooling/flags", id: "flags", title: "Flags" },
      { slug: "tooling/dumps", id: "dumps", title: "Dumps" },
      { slug: "compiler/pipeline", id: "pipeline", title: "Pipeline" },
      { slug: "compiler/llvm", id: "llvm", title: "LLVM" },
    ],
  },
];

export const LIBS = [
  "cstd",
  "graphics",
  "http",
  "json",
  "db",
  "sqlite",
  "postgres",
  "clickhouse",
  "orm",
  "csv",
  "docker",
  "llvm",
  "vulkan",
  "opencl",
  "cuda",
  "gpu",
  "mongo",
  "ai",
  "llama",
  "test",
];

export function leaves(nodes: DocNode[] = DOC_TREE, trail: string[] = []) {
  const out = [];
  for (const node of nodes) {
    if (node.slug && !(node.children && node.children.length)) {
      out.push({
        slug: node.slug,
        title: node.title,
        group: trail.join(" / "),
        href: `/docs/${node.slug}`,
      });
    }
    if (node.children) {
      const next = node.slug ? trail.concat(node.title) : trail.concat(node.title);
      if (node.slug && node.children.length) {
        out.push({
          slug: node.slug,
          title: node.title,
          group: trail.join(" / "),
          href: `/docs/${node.slug}`,
        });
      }
      out.push(...leaves(node.children, next));
    }
  }
  return out;
}

const PAGES_NAV = leaves();

export const DOC_NAV = PAGES_NAV;

export function groupOf(slug) {
  return GROUPS.find((group) => group.slug === slug) || null;
}

export function partOf(slug) {
  for (const group of GROUPS) {
    const part = group.parts.find((item) => item.slug === slug);
    if (part) return { group, part };
  }
  return null;
}

export function ownerOf(slug) {
  return GROUPS.find((group) => group.parts.some((part) => part.slug === slug)) || null;
}

export function canonSlug(slug) {
  if (slug === "start/hello") return "start/intro";
  if (slug === "library/libraries") return "library/cstd";
  if (slug === "language/threads") return "language/jobs";
  if (slug === "language/process") return "language/jobs";
  if (slug === "language/fork") return "language/jobs";
  if (slug === "language/comments") return "language/indent";
  return slug;
}

export function neighbors(slug) {
  const i = PAGES_NAV.findIndex((d) => d.slug === slug);
  return {
    prev: i > 0 ? PAGES_NAV[i - 1] : null,
    next: i >= 0 && i < PAGES_NAV.length - 1 ? PAGES_NAV[i + 1] : null,
  };
}

function sectionPages(nodes: DocNode[] = DOC_TREE, out = []) {
  for (const node of nodes) {
    if (node.slug) {
      const slug = canonSlug(node.slug);
      if (!out.some((item) => item.slug === slug)) {
        out.push({
          slug,
          title: node.title,
          href: `/docs/${slug}`,
        });
      }
    }
    if (node.children) sectionPages(node.children, out);
  }
  return out;
}

const SECTION_NAV = sectionPages();

export function sectionIndex(slug) {
  return SECTION_NAV.findIndex((item) => item.slug === canonSlug(slug));
}

export function sectionNeighbors(slug) {
  const i = sectionIndex(slug);
  return {
    prev: i > 0 ? SECTION_NAV[i - 1] : null,
    next: i >= 0 && i < SECTION_NAV.length - 1 ? SECTION_NAV[i + 1] : null,
  };
}

function findTrail(nodes: DocNode[], slug, trail) {
  for (const node of nodes) {
    if (node.slug === slug) return trail.concat({ label: node.title, href: `/docs/${node.slug}` });
    if (!node.children) continue;
    const next = node.slug
      ? trail.concat({ label: node.title, href: `/docs/${node.slug}` })
      : trail.concat({ label: node.title });
    const hit = findTrail(node.children, slug, next);
    if (hit) return hit;
  }
  return null;
}

export function crumbsOf(slug) {
  const root = [{ label: "Docs", href: "/docs/start/intro" }];
  if (!slug) return root;
  const canon = canonSlug(slug);
  return findTrail(DOC_TREE, canon, root) || findTrail(DOC_TREE, slug, root) || root;
}

function sideNode(node: DocNode) {
  const slug = node.slug ? canonSlug(node.slug) : "";
  const items = (node.children || []).map(sideNode);
  return {
    title: node.title,
    slug,
    href: slug ? `/docs/${slug}` : "",
    items,
  };
}

export function sideNav() {
  return DOC_TREE.map(sideNode);
}

export function indexGroups() {
  const out = [];
  for (const node of DOC_TREE) {
    const items = [];
    const push = (slug, title) => {
      const canon = canonSlug(slug);
      if (items.some((item) => item.slug === canon)) return;
      items.push({
        slug: canon,
        title,
        href: `/docs/${canon}`,
      });
    };
    const walk = (nodes) => {
      for (const child of nodes || []) {
        if (child.slug) push(child.slug, child.title);
        if (child.children) walk(child.children);
      }
    };
    if (node.slug) push(node.slug, node.title);
    walk(node.children);
    out.push({ title: node.title, items });
  }
  return out;
}
