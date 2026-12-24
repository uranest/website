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
      { id: "core", group: "systems" },
      { id: "cstd", group: "systems" },
      { id: "llvm", group: "tooling" },
      { id: "test", group: "tooling" },
    ],
    1,
    -90,
  ),
  ...orbit(
    [
      { id: "http", group: "backend" },
      { id: "json", group: "backend" },
      { id: "db", group: "backend" },
      { id: "orm", group: "backend" },
      { id: "graphics", group: "graphics" },
      { id: "gpu", group: "graphics" },
      { id: "ai", group: "ai" },
    ],
    2,
    -90,
  ),
  ...orbit(
    [
      { id: "sqlite", group: "backend" },
      { id: "postgres", group: "backend" },
      { id: "clickhouse", group: "backend" },
      { id: "mongo", group: "backend" },
      { id: "csv", group: "backend" },
      { id: "docker", group: "backend" },
      { id: "vulkan", group: "graphics" },
      { id: "opencl", group: "graphics" },
      { id: "cuda", group: "graphics" },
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
