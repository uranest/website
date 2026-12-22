export type BenchStack = "Ura" | "FastAPI" | "Express" | "NestJS" | "Spring" | "Go" | "Rust";

export type BenchPanel = {
  id: string;
  label: string;
  hint: string;
  unit: string;
  higherIsBetter: boolean;
  values: Partial<Record<BenchStack, number>>;
};

/** Fair Docker bench, 16 clients. Successful requests per second. Higher is better. */
export const BENCH_STACKS: BenchStack[] = [
  "Ura",
  "FastAPI",
  "Express",
  "NestJS",
  "Spring",
  "Go",
  "Rust",
];

export const BENCH_PANELS: BenchPanel[] = [
  {
    id: "health",
    label: "JSON reply",
    hint: "Server sends back a tiny JSON answer.",
    unit: "req/s",
    higherIsBetter: true,
    values: {
      Ura: 13487,
      FastAPI: 1496,
      Express: 11944,
      NestJS: 9936,
      Spring: 4926,
      Go: 13575,
      Rust: 16328,
    },
  },
  {
    id: "one",
    label: "Read one row",
    hint: "Load one database row and send it as JSON.",
    unit: "req/s",
    higherIsBetter: true,
    values: {
      Ura: 13776,
      FastAPI: 1303,
      Express: 11999,
      NestJS: 8850,
      Spring: 5310,
      Go: 14474,
      Rust: 16327,
    },
  },
  {
    id: "notes",
    label: "Read 50 rows",
    hint: "Load fifty database rows and send them as JSON.",
    unit: "req/s",
    higherIsBetter: true,
    values: {
      Ura: 11766,
      FastAPI: 628,
      Express: 10143,
      NestJS: 5167,
      Spring: 3673,
      Go: 12731,
      Rust: 15572,
    },
  },
  {
    id: "post",
    label: "Write one row",
    hint: "Insert one database row and send JSON back.",
    unit: "req/s",
    higherIsBetter: true,
    values: {
      Ura: 10224,
      FastAPI: 874,
      Express: 8400,
      NestJS: 4367,
      Spring: 4098,
      Go: 8796,
      Rust: 9851,
    },
  },
  {
    id: "startup",
    label: "Cold start",
    hint: "Time from process start until /api/health reports 50 seed rows. Lower is better.",
    unit: "ms",
    higherIsBetter: false,
    values: {
      Ura: 52,
      FastAPI: 412,
      Express: 106,
      NestJS: 307,
      Spring: 4014,
      Go: 52,
      Rust: 52,
    },
  },
  {
    id: "memory",
    label: "Memory",
    hint: "Resident memory after a short warm-up of list reads. Lower is better.",
    unit: "MB",
    higherIsBetter: false,
    values: {
      Ura: 8.4,
      FastAPI: 68.1,
      Express: 76.9,
      NestJS: 129.4,
      Spring: 317.7,
      Go: 12.1,
      Rust: 4.4,
    },
  },
];

export const BENCH_NOTE =
  "Same small backend for every stack. Throughput is Docker req/s with 16 clients. Cold start and memory are host process measurements. Longer bar means a larger number on that measure.";

export function formatRps(n: number): string {
  return Math.round(n).toLocaleString("en-US");
}

export function formatShortValue(n: number, unit: string): string {
  if (unit === "req/s") {
    if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`;
    return String(Math.round(n));
  }
  if (unit === "ms") {
    if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}s`;
    return `${Math.round(n)}`;
  }
  if (unit === "MB") return n >= 100 ? `${Math.round(n)}` : n.toFixed(1);
  return String(Math.round(n));
}

export function panelStacks(panel: BenchPanel): BenchStack[] {
  return BENCH_STACKS.filter((name) => typeof panel.values[name] === "number");
}

export function benchRows(panel: BenchPanel) {
  const stacks = panelStacks(panel);
  const values = stacks.map((name) => panel.values[name] as number);
  const max = Math.max(...values, 1);
  const rows = stacks.map((name) => {
    const value = panel.values[name] as number;
    return {
      name,
      value,
      pct: (value / max) * 100,
      highlight: name === "Ura",
    };
  });
  return rows.sort((a, b) => (panel.higherIsBetter ? b.value - a.value : a.value - b.value));
}

export function chartBars(panel: BenchPanel) {
  const rows = benchRows(panel);
  const max = Math.max(...rows.map((row) => row.value), 1);
  const width = 640;
  const height = 210;
  const padL = 52;
  const padR = 14;
  const padT = 24;
  const padB = 18;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const gap = 10;
  const barW = rows.length ? (plotW - gap * (rows.length + 1)) / rows.length : plotW;
  const ticks = [0, 0.5, 1].map((t) => {
    const value = max * t;
    return {
      value,
      label: formatShortValue(value, panel.unit),
      y: padT + plotH * (1 - t),
    };
  });
  const bars = rows.map((row, i) => {
    const h = (row.value / max) * plotH;
    const x = padL + gap + i * (barW + gap);
    const y = padT + plotH - h;
    return {
      ...row,
      x,
      y,
      w: barW,
      h: Math.max(h, 2),
      labelX: x + barW / 2,
      valueY: y - 5,
    };
  });
  return {
    width,
    height,
    padL,
    padT,
    plotW,
    plotH,
    axisX1: padL,
    axisY1: padT,
    axisX2: padL,
    axisY2: padT + plotH,
    baseX1: padL,
    baseY1: padT + plotH,
    baseX2: padL + plotW,
    baseY2: padT + plotH,
    ticks,
    bars,
    yLabel: panel.unit,
    empty: rows.length === 0,
  };
}

export function formatBenchValue(n: number, unit: string): string {
  if (unit === "req/s") return formatRps(n);
  if (unit === "ms") return String(Math.round(n));
  if (unit === "MB") return n >= 100 ? String(Math.round(n)) : n.toFixed(1);
  return String(n);
}

export function benchKpis() {
  return (["health", "post", "startup", "memory"] as const).map((id) => {
    const panel = BENCH_PANELS.find((item) => item.id === id) as BenchPanel;
    const rows = benchRows(panel);
    const value = panel.values.Ura as number;
    const rank = rows.findIndex((row) => row.name === "Ura") + 1;
    const ties = rows.filter((row) => row.value === value).length;
    const lead = rows[0];
    let standing = `${rank} of ${rows.length}`;
    if (ties > 1 && rank === 1) standing = `tied 1 of ${rows.length}`;
    let note = panel.hint;
    if (lead.name === "Ura" && ties === 1) note = "Ura leads this measure.";
    else if (lead.name === "Ura") note = `Tied with ${rows.filter((row) => row.name !== "Ura" && row.value === value).map((row) => row.name).join(" and ")}.`;
    else note = `${lead.name} leads at ${formatBenchValue(lead.value, panel.unit)} ${panel.unit}.`;
    return {
      id: panel.id,
      label: panel.label,
      value: formatBenchValue(value, panel.unit),
      unit: panel.unit,
      standing,
      note,
      lead: lead.name === "Ura",
    };
  });
}

export function benchTable() {
  return BENCH_STACKS.map((name) => ({
    name,
    highlight: name === "Ura",
    cells: BENCH_PANELS.map((panel) => ({
      id: panel.id,
      text: formatBenchValue(panel.values[name] as number, panel.unit),
    })),
  }));
}

export function benchCards() {
  return BENCH_PANELS.map((panel) => ({
    id: panel.id,
    label: panel.label,
    hint: panel.hint,
    unit: panel.unit,
    higherIsBetter: panel.higherIsBetter,
    rows: benchRows(panel).map((row) => ({
      ...row,
      text: formatBenchValue(row.value, panel.unit),
    })),
  }));
}

export const BENCH_ROUTES_ALL = BENCH_PANELS.filter((panel) => panel.unit === "req/s");

export function benchGroups() {
  const routes = BENCH_ROUTES_ALL;
  const max = Math.max(
    ...routes.flatMap((panel) => BENCH_STACKS.map((name) => panel.values[name] as number)),
    1,
  );
  return BENCH_STACKS.map((name) => ({
    name,
    highlight: name === "Ura",
    bars: routes.map((panel) => {
      const value = panel.values[name] as number;
      return {
        id: panel.id,
        label: panel.label,
        value,
        pct: (value / max) * 100,
        text: formatShortValue(value, panel.unit),
        full: formatBenchValue(value, panel.unit),
      };
    }),
  }));
}

export function benchHostCards() {
  return BENCH_PANELS.filter((panel) => panel.unit !== "req/s").map((panel) => ({
    id: panel.id,
    label: panel.label,
    hint: panel.hint,
    unit: panel.unit,
    higherIsBetter: panel.higherIsBetter,
    rows: benchRows(panel).map((row) => ({
      ...row,
      text: formatBenchValue(row.value, panel.unit),
    })),
  }));
}

/** Keep old names working for the speed card preview. */
export const BENCH_ROUTES = BENCH_PANELS.filter((panel) => panel.higherIsBetter && panel.unit === "req/s");

export function formatVsUra(rps: number, ura: number, name: string): string {
  if (name === "Ura") return "Ura";
  if (ura <= 0 || rps <= 0) return "—";
  const slower = ura / rps;
  const faster = rps / ura;
  if (slower >= 0.92 && slower <= 1.08) return "about the same as Ura";
  if (rps > ura) return `${faster.toFixed(1)}× faster than Ura`;
  if (slower >= 10) return `${Math.round(slower)}× slower than Ura`;
  return `${slower.toFixed(1)}× slower than Ura`;
}
