import Ura from "ura";
import Link from "./Link.jsx";
import DocSearch from "./DocSearch.jsx";
import { DOC_TREE } from "../services/docs-nav.js";

const openMap = {};
let seenSlug = "";

function hasSlug(node, slug) {
  if (node.slug) return node.slug === slug;
  return (node.children || []).some((child) => hasSlug(child, slug));
}

function branchKey(prefix, title) {
  return prefix ? `${prefix}/${title}` : title;
}

function markPath(nodes, slug, prefix) {
  for (const node of nodes) {
    if (node.slug) continue;
    const key = branchKey(prefix, node.title);
    if (hasSlug(node, slug)) openMap[key] = true;
    markPath(node.children || [], slug, key);
  }
}

function Branch(props) {
  const node = props.node;
  const slug = props.slug;
  if (node.slug) {
    return (
      <Link
        href={`/docs/${node.slug}`}
        className={node.slug === slug ? "is-here" : null}
        current={node.slug === slug ? "page" : null}
      >
        {node.title}
      </Link>
    );
  }
  const key = branchKey(props.prefix, node.title);
  if (openMap[key] == null) openMap[key] = hasSlug(node, slug);
  return (
    <details
      className="docs-branch"
      open={!!openMap[key]}
      ontoggle={(event) => {
        openMap[key] = event.currentTarget.open;
      }}
    >
      <summary>{node.title}</summary>
      <div className="docs-kids">
        <ura-loop on={node.children}>
          {(child) => <Branch node={child} slug={slug} prefix={key} />}
        </ura-loop>
      </div>
    </details>
  );
}

export default function DocsSide(props) {
  if (seenSlug !== props.slug) {
    seenSlug = props.slug;
    markPath(DOC_TREE, props.slug, "");
  }
  return (
    <aside className="docs-side">
      <DocSearch />
      <ura-loop on={DOC_TREE}>
        {(node) => <Branch node={node} slug={props.slug} prefix="" />}
      </ura-loop>
    </aside>
  );
}
