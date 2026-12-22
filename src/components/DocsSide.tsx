import Ura from "ura";
import Link from "@/components/Link.js";
import DocSearch from "@/components/DocSearch.js";
import { canonSlug, sideNav } from "@/services/docs-nav.js";

function hasSlug(items, slug) {
  return (items || []).some((item) => item.slug === slug);
}

function SideEntry(props) {
  const item = props.item;
  const slug = props.slug;
  if (item.kind === "label") {
    return <div className="docs-side-label">{item.title}</div>;
  }
  return (
    <Link
      href={item.href}
      className={item.slug === slug ? "is-here" : ""}
      current={item.slug === slug ? "page" : null}
    >
      {item.title}
    </Link>
  );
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
                {(item) => <SideEntry item={item} slug={slug} />}
              </ura-loop>
            </div>
          </details>
        )}
      </ura-loop>
    </aside>
  );
}
