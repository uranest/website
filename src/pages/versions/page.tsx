import Ura from "ura";
import Link from "@/components/Link.js";
import { HISTORY_AT, VERSIONS } from "@/services/history-data.js";

function Versions() {
  return (
    <section className="wrap-code section page-in py-[var(--space-section)]">
      <p className="kicker">versions</p>
      <h1 className="display text-[clamp(2rem,4vw,3.2rem)]">What each repo publishes</h1>
      <p className="lede">
        ura install reads the newest tag on GitHub. This table is the snapshot taken on {HISTORY_AT}.
        The commit is the commit that tag points at. Head is the current main commit.
      </p>
      <p className="lede">
        <Link href="/history" className="text-accent-hi no-underline hover:text-ink">Open the change history</Link>
      </p>
      <div className="bench-table-wrap">
        <table className="bench-table hist-table">
          <thead>
            <tr>
              <th>repo</th>
              <th>kind</th>
              <th>tag</th>
              <th>commit</th>
              <th>head</th>
              <th>updated</th>
            </tr>
          </thead>
          <tbody>
            <ura-loop on={VERSIONS} by="name">
              {(row) => (
                <tr>
                  <th>
                    <a href={row.repo} className="text-ink no-underline hover:text-accent-hi">{row.name}</a>
                  </th>
                  <td>{row.kind}</td>
                  <td>{row.tag}</td>
                  <td><code>{row.commit}</code></td>
                  <td><code>{row.head}</code></td>
                  <td>{row.date}</td>
                </tr>
              )}
            </ura-loop>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default {
  page: Versions,
  title: "Versions",
};
