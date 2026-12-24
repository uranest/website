import Ura, { refresh, withBase } from "ura";
import DocsShell from "@/components/DocsShell.js";
import CodePane from "@/components/CodePane.js";
import InstallBox from "@/components/InstallBox.js";
import Link from "@/components/Link.js";
import ChapterBench from "@/components/ChapterBench.js";
import LibBench from "@/components/LibBench.js";
import { PAGES } from "@/services/site-data.js";
import { LIBS, canonSlug, groupOf, ownerOf, sectionNeighbors } from "@/services/docs-nav.js";
import { libBenchOf } from "@/services/lib-benches.js";

function repoAbbrev(url: string): string {
  if (!url) return "";
  return url.replace("https://github.com/", "");
}

function sample(item) {
  const run = item.run !== false;
  return (
    <CodePane
      key={item.slug || item.label}
      files={item.files}
      code={item.code}
      label={item.label}
      lang={item.lang}
      run={run}
      output={item.lang === "ura" ? item.output : undefined}
    />
  );
}

function FlagList(props) {
  return (
    <ura-if cond={!!props.rows}>
      <div className="flag-chips">
        <ura-loop on={props.rows || []} by="name">
          {(row) => <code>{row.name}</code>}
        </ura-loop>
      </div>
    </ura-if>
  );
}

function pageItem(slug) {
  return PAGES.find((page) => page.slug === slug);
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

function sendHash(group) {
  if (!group) return null;
  return (
    <exec
      call={() => {
        const id = location.hash.slice(1);
        if (!id) return;
        const part = group.parts.find((item) => item.id === id || item.slug.endsWith("/" + id));
        if (!part) return;
        history.replaceState({}, "", withBase(`/docs/${part.slug}`));
        refresh();
      }}
    />
  );
}

function DocPage(props) {
  const slug = `${props.section}/${props.page}`;
  const canon = canonSlug(slug);
  const page = pageItem(canon);
  const group = groupOf(canon);
  const owner = ownerOf(canon);
  const near = sectionNeighbors(canon);
  const lib = libBenchOf(canon);

  if (slug === "library/libraries") {
    const hash = typeof location !== "undefined" ? location.hash : "";
    const name = hash.slice(1);
    return jumpTo(LIBS.includes(name) ? `/docs/library/${name}` : "/docs/library/cstd");
  }

  if (slug === "start/hello") return jumpTo("/docs/start/intro");
  if (slug === "language/comments") return jumpTo("/docs/language/indent");
  if (slug === "compiler/compiler") return jumpTo("/docs/tooling/cli");
  if (slug === "compiler/pipeline") return jumpTo("/docs/tooling/cli");
  if (slug === "compiler/llvm") return jumpTo("/docs/tooling/cli");
  if (slug === "tooling/dumps") return jumpTo("/docs/tooling/flags");

  if (!page) {
    return (
      <DocsShell slug={slug}>
        <article className="docs-article" key={slug}>
          <h1>This docs path is empty</h1>
          <p>No page matches this path. Open the docs index.</p>
          <Link href="/docs">Docs</Link>
        </article>
      </DocsShell>
    );
  }

  return (
    <DocsShell slug={canon}>
      <article className="docs-article page-in" key={canon}>
        <div className="docs-head">
          <p className="kicker">{owner ? owner.title : page.kicker}</p>
          <ura-if cond={!!page.github}>
            <a className="docs-repo" href={page.github} target="_blank" rel="noreferrer">
              {repoAbbrev(page.github)} <span aria-hidden="true">↗</span>
            </a>
          </ura-if>
        </div>
        <h1>{page.title}</h1>
        <ura-if cond={!!page.text}>
          <p className="docs-lede">{page.text}</p>
        </ura-if>
        <ura-if cond={!!group}>
          <ChapterBench title={page.title} parts={group ? group.parts : []} />
        </ura-if>
        <ura-if cond={!group && !!lib}>
          <LibBench slug={canon} title={page.title} />
        </ura-if>
        <ura-if cond={canon === "start/install"}>
          <InstallBox />
        </ura-if>
        <ura-if cond={!group && !lib && !!page.code}>{sample(page)}</ura-if>
        <ura-if cond={!group && !lib && !!page.more}>
          <ura-loop on={page.more}>
            {(item) => sample(item)}
          </ura-loop>
        </ura-if>
        <ura-if cond={!lib}>
          <FlagList rows={page.rows} />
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
        {sendHash(group)}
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
