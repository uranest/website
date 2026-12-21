import Ura from "ura";
import Link from "@/components/Link.js";
import DocSearch from "@/components/DocSearch.js";
import { canonSlug, sideNav } from "@/services/docs-nav.js";

function hasSlug(items, slug) {
  return (items || []).some((item) => item.slug === slug);
}

export default function DocsSide(props) {
  const slug = canonSlug(props.slug || "");
  const groups = sideNav();
  return (
    <aside className="docs-side" aria-label="Documentation">
      <DocSearch />
      <ura-loop on={groups}>
        {(group) => (
          <details className="docs-branch" open={hasSlug(group.items, slug)}>
            <summary>{group.title}</summary>
            <div className="docs-kids">
              <ura-loop on={group.items}>
                {(item) => (
                  <Link
                    href={item.href}
                    className={item.slug === slug ? "is-here" : ""}
                    current={item.slug === slug ? "page" : null}
                  >
                    {item.title}
                  </Link>
                )}
              </ura-loop>
            </div>
          </details>
        )}
      </ura-loop>
    </aside>
  );
}
