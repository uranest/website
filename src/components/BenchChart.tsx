import Ura, { State, navigate } from "ura";
import {
  BENCH_PANELS,
  benchRows,
  formatBenchValue,
} from "@/services/bench.js";

const TABS = BENCH_PANELS.map((panel) => ({
  id: panel.id,
  label: panel.label,
}));

function panelOf(id: string) {
  return BENCH_PANELS.find((panel) => panel.id === id) || BENCH_PANELS[0];
}

function rowsOf(id: string) {
  const panel = panelOf(id);
  return benchRows(panel).map((row) => ({
    ...row,
    text: formatBenchValue(row.value, panel.unit),
  }));
}

export default function BenchChart() {
  const [panelId, setPanel] = State("health");
  const current = panelId();
  const panel = panelOf(current);
  const rows = rowsOf(current);
  return (
    <div className="bench-panel">
      <div className="bench-head">
        <div className="bench-metrics" role="tablist" aria-label="Benchmark metric">
          <ura-loop on={TABS}>
            {(item) => (
              <button
                type="button"
                role="tab"
                className={current === item.id ? "bench-metric is-on" : "bench-metric"}
                aria-selected={current === item.id ? "true" : "false"}
                onclick={() => setPanel(item.id)}
              >
                {item.label}
              </button>
            )}
          </ura-loop>
        </div>
        <a
          className="btn"
          href="https://github.com/mohammedhrima/ura-speed"
          target="_blank"
          rel="noreferrer"
        >
          How we ran it
        </a>
      </div>

      <p className="bench-hint">
        {panel.hint} {panel.higherIsBetter ? "Higher is better." : "Lower is better."}{" "}
        <span>{panel.unit}</span>
      </p>

      <ol className="bench-race" aria-label={panel.label + " by stack"}>
        <ura-loop on={rows}>
          {(row) => (
            <li className={row.highlight ? "bench-race-row is-ura" : "bench-race-row"}>
              <span className="bench-race-name">{row.name}</span>
              <span className="bench-race-track">
                <i style={{ width: row.pct + "%" }}></i>
              </span>
              <b>{row.text}</b>
            </li>
          )}
        </ura-loop>
      </ol>

      <p className="bench-foot">
        <code>@/http</code> + <code>@/orm</code> + SQLite.{" "}
        <a
          href="/docs/library/http"
          onclick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigate("/docs/library/http");
          }}
        >
          HTTP docs
        </a>
      </p>
    </div>
  );
}
