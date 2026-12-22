import Ura, { navigate } from "ura";
import {
  BENCH_NOTE,
  BENCH_PANELS,
  BENCH_ROUTES_ALL,
  benchGroups,
  benchHostCards,
  benchTable,
} from "@/services/bench.js";

const GROUPS = benchGroups();
const HOST = benchHostCards();
const TABLE = benchTable();
const COLS = BENCH_PANELS.map((panel) => ({
  id: panel.id,
  label: panel.label,
  unit: panel.unit,
}));
const LEGEND = BENCH_ROUTES_ALL.map((panel) => ({
  id: panel.id,
  label: panel.label,
}));

export default function BenchChart() {
  return (
    <div className="bench-panel">
      <div className="bench-head">
        <p className="bench-note">{BENCH_NOTE}</p>
        <a
          className="btn"
          href="https://github.com/mohammedhrima/ura-speed"
          target="_blank"
          rel="noreferrer"
        >
          How we ran it
        </a>
      </div>

      <section className="bench-board">
        <header className="bench-card-head">
          <h4>Throughput</h4>
          <span>higher better · req/s</span>
        </header>
        <ul className="bench-legend">
          <ura-loop on={LEGEND}>
            {(item) => (
              <li className={"bench-legend-item is-" + item.id}>
                <i></i>
                {item.label}
              </li>
            )}
          </ura-loop>
        </ul>
        <div className="bench-plot" role="img" aria-label="Requests per second for each stack">
          <ura-loop on={GROUPS}>
            {(group) => (
              <div className={group.highlight ? "bench-group is-ura" : "bench-group"}>
                <div className="bench-cols">
                  <ura-loop on={group.bars}>
                    {(bar) => (
                      <span
                        className={"bench-col is-" + bar.id}
                        title={group.name + " " + bar.label + " " + bar.full + " req/s"}
                      >
                        <b>{bar.text}</b>
                        <i style={{ height: bar.pct + "%" }}></i>
                      </span>
                    )}
                  </ura-loop>
                </div>
                <span className="bench-group-name">{group.name}</span>
              </div>
            )}
          </ura-loop>
        </div>
      </section>

      <div className="bench-host">
        <ura-loop on={HOST}>
          {(panel) => (
            <section className="bench-card">
              <header className="bench-card-head">
                <h4>{panel.label}</h4>
                <span>{panel.higherIsBetter ? "higher better" : "lower better"} · {panel.unit}</span>
              </header>
              <ul className="bench-bars">
                <ura-loop on={panel.rows}>
                  {(row) => (
                    <li className={row.highlight ? "bench-bar is-ura" : "bench-bar"}>
                      <span className="bench-bar-name">{row.name}</span>
                      <span className="bench-bar-track">
                        <i style={{ width: row.pct + "%" }}></i>
                      </span>
                      <b>{row.text}</b>
                    </li>
                  )}
                </ura-loop>
              </ul>
            </section>
          )}
        </ura-loop>
      </div>

      <div className="bench-table-wrap">
        <table className="bench-table">
          <thead>
            <tr>
              <th>Stack</th>
              <ura-loop on={COLS}>
                {(col) => (
                  <th>
                    {col.label}
                    <span>{col.unit}</span>
                  </th>
                )}
              </ura-loop>
            </tr>
          </thead>
          <tbody>
            <ura-loop on={TABLE}>
              {(row) => (
                <tr className={row.highlight ? "is-ura" : ""}>
                  <th>{row.name}</th>
                  <ura-loop on={row.cells}>
                    {(cell) => <td>{cell.text}</td>}
                  </ura-loop>
                </tr>
              )}
            </ura-loop>
          </tbody>
        </table>
      </div>

      <p className="bench-foot">
        Built with Ura <code>@/http</code> + <code>@/orm</code> + SQLite. Throughput from the Docker notes bench; cold start and memory from host process runs. Longer bar means a larger number on that measure.{" "}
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
