import Ura from "ura";
import Link from "@/components/Link.js";
import DocSearch from "@/components/DocSearch.js";
import { canonSlug, sideNav } from "@/services/docs-nav.js";

function here(node, slug) {
  if (node.slug === slug) return true;
  return (node.items || []).some((child) => here(child, slug));
}

function holdToggle(event) {
  if (event.target.closest && event.target.closest("a")) event.preventDefault();
}

function TreeNode(props) {
  const node = props.node;
  const slug = props.slug;
  const kids = node.items || [];
  if (!kids.length) {
    return (
      <Link
        href={node.href}
        className={node.slug === slug ? "is-here" : ""}
        current={node.slug === slug ? "page" : null}
      >
        {node.title}
      </Link>
    );
  }
  return (
    <details className={here(node, slug) ? "docs-tree is-here" : "docs-tree"} open={here(node, slug)}>
      <summary onclick={node.href ? holdToggle : null}>
        <ura-if cond={!!node.href}>
          <Link
            href={node.href}
            className={node.slug === slug ? "docs-tree-link is-here" : "docs-tree-link"}
            current={node.slug === slug ? "page" : null}
          >
            {node.title}
          </Link>
        </ura-if>
        <ura-else>
          <span className="docs-tree-name">{node.title}</span>
        </ura-else>
      </summary>
      <div className="docs-tree-kids">
        <ura-loop on={kids}>
          {(child) => <TreeNode node={child} slug={slug} />}
        </ura-loop>
      </div>
    </details>
  );
}

export default function DocsSide(props) {
  const slug = canonSlug(props.slug || "");
  const groups = sideNav();
  return (
    <aside className="docs-side" aria-label="Documentation">
      <DocSearch />
      <ura-loop on={groups}>
        {(group) => <TreeNode node={group} slug={slug} />}
      </ura-loop>
    </aside>
  );
}
