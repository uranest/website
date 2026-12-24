export type MapNode = {
  id: string;
  ring: number;
  angle: number;
  group: string;
};

export type MapEdge = {
  from: string;
  to: string;
};

function orbit(ids: { id: string; group: string }[], ring: number, start: number): MapNode[] {
  const step = 360 / ids.length;
  return ids.map((item, i) => ({
    id: item.id,
    ring,
    angle: start + i * step,
    group: item.group,
  }));
}

export const MAP_NODES: MapNode[] = [
  { id: "ura", ring: 0, angle: 0, group: "tooling" },
  ...orbit(
    [
      { id: "core", group: "core" },
      { id: "cstd", group: "core" },
      { id: "llvm", group: "tooling" },
      { id: "test", group: "tooling" },
    ],
    1,
    -90,
  ),
  ...orbit(
    [
      { id: "http", group: "web" },
      { id: "json", group: "data" },
      { id: "db", group: "store" },
      { id: "orm", group: "store" },
      { id: "graphics", group: "graphics" },
      { id: "gpu", group: "compute" },
      { id: "ai", group: "ai" },
    ],
    2,
    -90,
  ),
  ...orbit(
    [
      { id: "sqlite", group: "store" },
      { id: "postgres", group: "store" },
      { id: "clickhouse", group: "store" },
      { id: "mongo", group: "store" },
      { id: "csv", group: "data" },
      { id: "docker", group: "tooling" },
      { id: "vulkan", group: "compute" },
      { id: "opencl", group: "compute" },
      { id: "cuda", group: "compute" },
      { id: "llama", group: "ai" },
    ],
    3,
    -60,
  ),
];

export const MAP_EDGES: MapEdge[] = [
  { from: "ura", to: "core" },
  { from: "ura", to: "cstd" },
  { from: "ura", to: "llvm" },
  { from: "ura", to: "test" },
  { from: "cstd", to: "core" },
  { from: "core", to: "http" },
  { from: "core", to: "json" },
  { from: "core", to: "db" },
  { from: "core", to: "graphics" },
  { from: "core", to: "ai" },
  { from: "core", to: "gpu" },
  { from: "core", to: "docker" },
  { from: "http", to: "json" },
  { from: "db", to: "sqlite" },
  { from: "db", to: "postgres" },
  { from: "http", to: "clickhouse" },
  { from: "json", to: "clickhouse" },
  { from: "db", to: "orm" },
  { from: "db", to: "mongo" },
  { from: "core", to: "csv" },
  { from: "gpu", to: "vulkan" },
  { from: "gpu", to: "opencl" },
  { from: "gpu", to: "cuda" },
  { from: "ai", to: "llama" },
];

export const MAP_SPIN = [0, 4.2, -2.8, 1.8];

export function dependsOn(id: string): string[] {
  return MAP_EDGES.filter((edge) => edge.to === id).map((edge) => edge.from);
}

export function usedBy(id: string): string[] {
  return MAP_EDGES.filter((edge) => edge.from === id).map((edge) => edge.to);
}
