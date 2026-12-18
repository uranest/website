export const DOC_TREE = [
  {
    title: "Start",
    children: [
      { slug: "start/intro", title: "Introduction" },
      { slug: "start/install", title: "Installation" },
      { slug: "start/hello", title: "Hello" },
      { slug: "start/projects", title: "Projects" },
    ],
  },
  {
    title: "Language",
    children: [
      { slug: "language/values", title: "Values" },
      { slug: "language/control", title: "Control" },
      { slug: "language/functions", title: "Functions" },
      { slug: "language/structs", title: "Structs" },
      { slug: "language/specs", title: "Specs" },
      { slug: "language/templates", title: "Templates" },
      { slug: "language/modules", title: "Modules" },
      { slug: "language/memory", title: "Memory" },
      { slug: "language/operators", title: "Operators" },
      { slug: "language/enums", title: "Enums" },
      { slug: "language/macros", title: "Macros" },
      { slug: "language/c", title: "C" },
    ],
  },
  {
    title: "Library",
    children: [
      {
        title: "core",
        children: [
          { slug: "library/core", title: "Overview" },
          { slug: "library/string", title: "String" },
          { slug: "library/array", title: "Array" },
          { slug: "library/range", title: "Range" },
          { slug: "library/io", title: "io" },
          { slug: "library/heap", title: "Heap" },
          { slug: "library/pool", title: "Pool" },
          { slug: "library/os", title: "os" },
        ],
      },
      { slug: "library/cstd", title: "cstd" },
      { slug: "library/math", title: "math" },
      { slug: "library/posix", title: "posix" },
      { slug: "library/graphics", title: "graphics" },
      { slug: "library/http", title: "http" },
      { slug: "library/db", title: "db" },
      { slug: "library/sqlite", title: "sqlite" },
      { slug: "library/vulkan", title: "vulkan" },
      { slug: "library/opencl", title: "opencl" },
      { slug: "library/cuda", title: "cuda" },
      { slug: "library/gpu", title: "gpu" },
    ],
  },
  { slug: "compiler/compiler", title: "Compiler" },
];

export const GROUPS = [
  {
    slug: "language/values",
    title: "Values",
    parts: [
      { slug: "language/types", id: "types", title: "Types" },
      { slug: "language/variables", id: "variables", title: "Variables" },
      { slug: "language/casts", id: "casts", title: "Casts" },
      { slug: "language/format", id: "format", title: "Format strings" },
    ],
  },
  {
    slug: "language/control",
    title: "Control",
    parts: [
      { slug: "language/if", id: "if", title: "if" },
      { slug: "language/while", id: "while", title: "while" },
      { slug: "language/for", id: "for", title: "for" },
      { slug: "language/match", id: "match", title: "match" },
    ],
  },
  {
    slug: "language/functions",
    title: "Functions",
    parts: [
      { slug: "language/fn", id: "fn", title: "fn" },
      { slug: "language/nested", id: "nested", title: "Nested fn" },
      { slug: "language/fn-values", id: "fn-values", title: "Fn values" },
      { slug: "language/handlers", id: "handlers", title: "Trailing handlers" },
    ],
  },
  {
    slug: "language/structs",
    title: "Structs",
    parts: [
      { slug: "language/fields", id: "fields", title: "Fields" },
      { slug: "language/methods", id: "methods", title: "Methods" },
      { slug: "language/static", id: "static", title: "Static" },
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
    slug: "language/modules",
    title: "Modules",
    parts: [
      { slug: "language/mod", id: "mod", title: "mod" },
      { slug: "language/packages", id: "packages", title: "Packages" },
    ],
  },
  {
    slug: "language/memory",
    title: "Memory",
    parts: [
      { slug: "language/refs", id: "refs", title: "References" },
      { slug: "language/copy", id: "copy", title: "Copy" },
      { slug: "language/clean", id: "clean", title: "clean" },
      { slug: "language/heap", id: "heap", title: "Heap" },
    ],
  },
  {
    slug: "language/macros",
    title: "Macros",
    parts: [
      { slug: "language/if-macro", id: "if-macro", title: "@if" },
      { slug: "language/heap-macro", id: "heap-macro", title: "@heap" },
      { slug: "language/run", id: "run", title: "@run" },
    ],
  },
  {
    slug: "language/c",
    title: "C",
    parts: [
      { slug: "language/proto", id: "proto", title: "proto" },
      { slug: "language/raw", id: "raw", title: "Raw arrays" },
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
  "math",
  "posix",
  "graphics",
  "http",
  "db",
  "sqlite",
  "vulkan",
  "opencl",
  "cuda",
  "gpu",
];

export function leaves(nodes = DOC_TREE, trail = []) {
  const out = [];
  for (const node of nodes) {
    if (node.slug) {
      out.push({
        slug: node.slug,
        title: node.title,
        group: trail.join(" / "),
        href: `/docs/${node.slug}`,
      });
    } else if (node.children) {
      out.push(...leaves(node.children, trail.concat(node.title)));
    }
  }
  return out;
}

const PAGES_NAV = leaves();

export const DOC_NAV = PAGES_NAV.concat(
  GROUPS.flatMap((group) =>
    group.parts.map((part) => ({
      slug: part.slug,
      title: part.title,
      group: group.title,
      href: `/docs/${group.slug}#${part.id}`,
    })),
  ),
);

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

export function canonSlug(slug) {
  if (slug === "library/libraries") return "library/cstd";
  const hit = partOf(slug);
  if (hit) return hit.group.slug;
  return slug;
}

export function neighbors(slug) {
  const i = PAGES_NAV.findIndex((d) => d.slug === slug);
  return {
    prev: i > 0 ? PAGES_NAV[i - 1] : null,
    next: i >= 0 && i < PAGES_NAV.length - 1 ? PAGES_NAV[i + 1] : null,
  };
}
