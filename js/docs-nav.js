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
      {
        title: "Values",
        children: [
          { slug: "language/types", title: "Types" },
          { slug: "language/variables", title: "Variables" },
          { slug: "language/casts", title: "Casts" },
          { slug: "language/format", title: "Format strings" },
        ],
      },
      {
        title: "Control",
        children: [
          { slug: "language/if", title: "if" },
          { slug: "language/while", title: "while" },
          { slug: "language/for", title: "for" },
          { slug: "language/match", title: "match" },
          { slug: "language/assert", title: "assert" },
        ],
      },
      {
        title: "Functions",
        children: [
          { slug: "language/fn", title: "fn" },
          { slug: "language/nested", title: "Nested fn" },
          { slug: "language/fn-values", title: "Fn values" },
          { slug: "language/handlers", title: "Trailing handlers" },
          { slug: "language/pack", title: "Pack" },
        ],
      },
      {
        title: "Structs",
        children: [
          { slug: "language/fields", title: "Fields" },
          { slug: "language/methods", title: "Methods" },
          { slug: "language/static", title: "Static" },
          { slug: "language/from", title: "from" },
        ],
      },
      {
        title: "Specs",
        children: [
          { slug: "language/spec", title: "spec" },
          { slug: "language/maybe", title: "Maybe" },
          { slug: "language/promise", title: "Promise" },
        ],
      },
      {
        title: "Templates",
        children: [
          { slug: "language/templates", title: "template" },
          { slug: "language/alias", title: "Type alias" },
        ],
      },
      {
        title: "Modules",
        children: [
          { slug: "language/mod", title: "mod" },
          { slug: "language/packages", title: "Packages" },
        ],
      },
      {
        title: "Memory",
        children: [
          { slug: "language/refs", title: "References" },
          { slug: "language/copy", title: "Copy" },
          { slug: "language/clean", title: "clean" },
          { slug: "language/heap", title: "Heap" },
        ],
      },
      { slug: "language/operators", title: "Operators" },
      { slug: "language/enums", title: "Enums" },
      {
        title: "Macros",
        children: [
          { slug: "language/if-macro", title: "@if" },
          { slug: "language/heap-macro", title: "@heap" },
          { slug: "language/run", title: "@run" },
        ],
      },
      {
        title: "C",
        children: [
          { slug: "language/proto", title: "proto" },
          { slug: "language/raw", title: "Raw arrays" },
        ],
      },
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
  {
    title: "Tooling",
    children: [
      { slug: "tooling/cli", title: "CLI" },
      { slug: "tooling/flags", title: "Flags" },
      { slug: "tooling/dumps", title: "Dumps" },
    ],
  },
  {
    title: "Compiler",
    children: [
      { slug: "compiler/pipeline", title: "Pipeline" },
      { slug: "compiler/llvm", title: "LLVM" },
    ],
  },
];

export function leaves(nodes = DOC_TREE, trail = []) {
  const out = [];
  for (const node of nodes) {
    if (node.slug) {
      out.push({
        slug: node.slug,
        title: node.title,
        group: trail.join(" / "),
        href: `#/docs/${node.slug}`,
      });
    } else if (node.children) {
      out.push(...leaves(node.children, trail.concat(node.title)));
    }
  }
  return out;
}

export const DOC_NAV = leaves();

export function neighbors(slug) {
  const i = DOC_NAV.findIndex((d) => d.slug === slug);
  return {
    prev: i > 0 ? DOC_NAV[i - 1] : null,
    next: i >= 0 && i < DOC_NAV.length - 1 ? DOC_NAV[i + 1] : null,
  };
}
