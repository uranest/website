import Ura, { State, navigate } from "ura";
import { DOC_NAV } from "../services/docs-nav.js";

export default function DocSearch() {
  const [q, setQ] = State("");
  const hits = () => {
    const text = q().trim().toLowerCase();
    if (!text) return [];
    return DOC_NAV.filter((d) => `${d.title} ${d.group} ${d.slug}`.toLowerCase().includes(text)).slice(0, 12);
  };

  return (
    <div className="search-wrap">
      <input
        id="doc-search"
        className="search-box"
        type="search"
        placeholder="Search docs"
        aria-label="Search docs"
        value={q()}
        oninput={(event) => setQ(event.target.value)}
      />
      <span className="search-mark" aria-hidden="true"></span>
      <ura-if cond={hits().length > 0}>
        <ul className="search-hits">
          <ura-loop on={hits()}>
            {(item) => (
              <li>
                <a
                  href={item.href}
                  onclick={(event) => {
                    event.preventDefault();
                    if (item.href.includes("#")) location.assign(item.href);
                    else navigate(item.href);
                  }}
                >
                  <strong>{item.title}</strong>
                  <span>{item.group}</span>
                </a>
              </li>
            )}
          </ura-loop>
        </ul>
      </ura-if>
    </div>
  );
}
