import Ura, { refresh, withBase } from "ura";
import DocsShell from "../../../../components/DocsShell.js";
import CodePane from "../../../../components/CodePane.js";
import InstallBox from "../../../../components/InstallBox.js";
import Link from "../../../../components/Link.js";
import { PAGES } from "../../../../services/site-data.js";
import { LIBS, canonSlug, groupOf, partOf, sectionNeighbors } from "../../../../services/docs-nav.js";

function sample(item) {
  return (
    <CodePane
      files={item.files}
      code={item.code}
      label={item.label}
      lang={item.lang}
      output={item.lang === "ura" ? item.output : undefined}
    />
  );
}

function FlagList(props) {
  return (
    <ura-if cond={!!props.rows}>
      <dl className="flag-list">
        <ura-loop on={props.rows || []} by="name">
          {(row) => (
            <div className="flag-row">
              <dt><code>{row.name}</code></dt>
              <dd>{row.use}</dd>
            </div>
          )}
        </ura-loop>
      </dl>
    </ura-if>
  );
}

function Combined(props) {
  return (
    <ura-loop on={props.parts}>
      {(part) => {
        const item = PAGES.find((page) => page.slug === part.slug);
        return (
          <section className="lib-block" id={part.id} data-part={part.id}>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <FlagList rows={item.rows} />
            <ura-if cond={!!item.code}>{sample(item)}</ura-if>
          </section>
        );
      }}
    </ura-loop>
  );
}

function pageItem(slug) {
  return PAGES.find((page) => page.slug === slug);
}

function showHash() {
  const id = location.hash.slice(1);
  if (!id) return;
  let n = 0;
  const go = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView();
      return;
    }
    n += 1;
    if (n < 30) requestAnimationFrame(go);
  };
  requestAnimationFrame(go);
}

function jumpTo(href) {
  return (
    <exec
      call={() => {
        history.replaceState({}, "", withBase(href));
        refresh();
      }}
    />
  );
}

function DocPage(props) {
  const slug = `${props.section}/${props.page}`;
  const item = pageItem(slug);
  const canon = canonSlug(slug);
  const page = pageItem(canon) || item;
  const group = groupOf(canon);
  const near = sectionNeighbors(canon);

  if (slug === "library/libraries") {
    const hash = typeof location !== "undefined" ? location.hash : "";
    const name = hash.slice(1);
    return jumpTo(LIBS.includes(name) ? `/docs/library/${name}` : "/docs/library/cstd");
  }

  if (slug === "start/hello") return jumpTo("/docs/start/intro");

  const hit = partOf(slug);
  if (hit && hit.group.slug !== slug) return jumpTo(`/docs/${hit.group.slug}#${hit.part.id}`);

  if (!page) {
    return (
      <DocsShell slug={slug}>
        <article className="docs-article" key={slug}>
          <h1>Missing page</h1>
          <p>No docs page matches this path.</p>
          <Link href="/docs">Docs</Link>
        </article>
      </DocsShell>
    );
  }

  return (
    <DocsShell slug={canon}>
      <article className="docs-article page-in" key={canon}>
        <p className="kicker">{page.kicker}</p>
        <h1>{page.title}</h1>
        <p>{page.text}</p>
        <FlagList rows={page.rows} />
        <ura-if cond={!!page.github}>
          <p className="repo-link">
            <a href={page.github}>{(page.github || "").replace("https://", "")}</a>
          </p>
        </ura-if>
        <ura-if cond={canon === "start/install"}>
          <InstallBox />
        </ura-if>
        <ura-if cond={!!group}>
          <Combined parts={group ? group.parts : []} />
        </ura-if>
        <ura-if cond={!group && !!page.code}>{sample(page)}</ura-if>
        <ura-if cond={!group && !!page.more}>
          <ura-loop on={page.more}>
            {(item) => sample(item)}
          </ura-loop>
        </ura-if>
        <nav className="docs-pager">
          {near.prev ? (
            <Link className="pane docs-pager-card" href={near.prev.href}>
              <span>Previous</span>
              <strong>{near.prev.title}</strong>
            </Link>
          ) : (
            <span></span>
          )}
          {near.next ? (
            <Link className="pane docs-pager-card docs-pager-next" href={near.next.href}>
              <span>Next</span>
              <strong>{near.next.title}</strong>
            </Link>
          ) : (
            <span></span>
          )}
        </nav>
        <exec call={() => showHash()} />
      </article>
    </DocsShell>
  );
}

export default {
  page: DocPage,
  title: (props) => {
    const slug = canonSlug(`${props.section}/${props.page}`);
    const item = pageItem(slug);
    return item ? item.title : "Docs";
  },
};
