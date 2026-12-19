import Ura, { refresh, withBase } from "ura";
import DocsSide from "../../../../components/DocsSide.jsx";
import CodePane from "../../../../components/CodePane.jsx";
import InstallBox from "../../../../components/InstallBox.jsx";
import Link from "../../../../components/Link.jsx";
import { PAGES } from "../../../../services/site-data.js";
import { LIBS, canonSlug, groupOf, neighbors, partOf } from "../../../../services/docs-nav.js";

function sample(item) {
  return (
    <CodePane
      code={item.code}
      label={item.label}
      lang={item.lang}
      output={item.lang === "ura" ? item.output : undefined}
    />
  );
}

function Combined(props) {
  return (
    <ura-loop on={props.parts}>
      {(part) => {
        const item = PAGES.find((page) => page.slug === part.slug);
        return (
          <section className="lib-block" id={part.id}>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <ura-if cond={!!item.code}>{sample(item)}</ura-if>
          </section>
        );
      }}
    </ura-loop>
  );
}

function scrollHash() {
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
  const group = groupOf(slug);
  const item = PAGES.find((page) => page.slug === slug);
  const near = neighbors(canonSlug(slug));
  const prev = near.prev;
  const next = near.next;

  if (slug === "library/libraries") {
    const name = location.hash.slice(1);
    return jumpTo(LIBS.includes(name) ? `/docs/library/${name}` : "/docs/library/cstd");
  }

  const hit = partOf(slug);
  if (hit && hit.group.slug !== slug) return jumpTo(`/docs/${hit.group.slug}#${hit.part.id}`);

  if (!item) {
    return (
      <div className="wrap docs-shell">
        <DocsSide slug={slug} />
        <article className="docs-article page-in" key={slug}>
          <h1>Missing page</h1>
          <p>No docs page matches this path.</p>
          <Link href="/docs/start/intro">Introduction</Link>
        </article>
      </div>
    );
  }

  return (
    <div className="wrap docs-shell">
      <DocsSide slug={canonSlug(slug)} />
      <div className="docs-main">
        <nav className="docs-nav docs-nav-top">
          {prev ? <Link className="pager-link" href={prev.href}>← {prev.title}</Link> : <span></span>}
          {next ? <Link className="pager-link pager-next" href={next.href}>{next.title} →</Link> : null}
        </nav>
        <article className="docs-article page-in" key={slug}>
          <p className="kicker">{item.kicker}</p>
          <h1>{item.title}</h1>
          <p>{item.text}</p>
          <ura-if cond={!!item.github}>
            <p className="repo-link">
              <a href={item.github}>{(item.github || "").replace("https://", "")}</a>
            </p>
          </ura-if>
          <ura-if cond={slug === "start/install"}>
            <InstallBox />
          </ura-if>
          <ura-elif cond={!!group}>
            <Combined parts={group ? group.parts : []} />
            <exec call={() => scrollHash()} />
          </ura-elif>
          <ura-elif cond={!!item.code}>{sample(item)}</ura-elif>
        </article>
      </div>
    </div>
  );
}

export default {
  page: DocPage,
  title: (props) => {
    const slug = canonSlug(`${props.section}/${props.page}`);
    const item = PAGES.find((page) => page.slug === slug);
    return item ? `${item.title} — Ura` : "Docs — Ura";
  },
};
