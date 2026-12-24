import Ura from "ura";
import Link from "@/components/Link.js";
import { HISTORY, HISTORY_AT } from "@/services/history-data.js";

function History() {
  return (
    <section className="wrap-code section page-in py-[var(--space-section)]">
      <p className="kicker">history</p>
      <h1 className="display text-[clamp(2rem,4vw,3.2rem)]">Changes on GitHub</h1>
      <p className="lede">
        Recent commits on main for the compiler, the libraries, and the agent guides. Snapshot taken on {HISTORY_AT}.
      </p>
      <p className="lede">
        <Link href="/versions" className="text-accent-hi no-underline hover:text-ink">Open the version table</Link>
      </p>
      <ura-loop on={HISTORY} by="name">
        {(repo) => (
          <section className="hist-repo" id={repo.name}>
            <h2 className="display section-title">
              <a href={repo.repo} className="text-ink no-underline hover:text-accent-hi">{repo.name}</a>
            </h2>
            <div className="bench-table-wrap">
              <table className="bench-table hist-table">
                <thead>
                  <tr>
                    <th>date</th>
                    <th>commit</th>
                    <th>change</th>
                  </tr>
                </thead>
                <tbody>
                  <ura-loop on={repo.commits} by="sha">
                    {(item) => (
                      <tr>
                        <td>{item.date}</td>
                        <td>
                          <a href={item.url} className="text-ink no-underline hover:text-accent-hi"><code>{item.sha}</code></a>
                        </td>
                        <td className="hist-msg">{item.message}</td>
                      </tr>
                    )}
                  </ura-loop>
                </tbody>
              </table>
            </div>
          </section>
        )}
      </ura-loop>
    </section>
  );
}

export default {
  page: History,
  title: "History",
};
