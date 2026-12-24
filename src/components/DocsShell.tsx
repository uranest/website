import Ura, { State } from "ura";
import Link from "@/components/Link.js";
import DocsSide from "@/components/DocsSide.js";
import { crumbsOf } from "@/services/docs-nav.js";

const NARROW = "(max-width: 959px)";

function narrow() {
  return typeof window !== "undefined" && !globalThis.__URA_SSR__ && window.matchMedia
    ? window.matchMedia(NARROW).matches
    : false;
}

function IconMenu() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  );
}

export default function DocsShell(props, children) {
  const [open, setOpen] = State(false);
  const here = props.slug;
  const crumbs = crumbsOf(here);

  const close = () => setOpen(false);
  const show = () => setOpen(true);
  const pick = (event) => {
    const node = event.target;
    if (node && node.closest && node.closest("a")) close();
  };

  return (
    <div className={open() ? "docs-shell is-nav-open" : "docs-shell"}>
      <div className="docs-drawer" id="docs-side" aria-hidden={narrow() && !open() ? "true" : null} onclick={pick}>
        <div className="docs-drawer-head">
          <p className="docs-drawer-title">Docs</p>
          <button type="button" className="btn icon-btn docs-drawer-close" aria-label="Close" onclick={close}>
            <IconClose />
          </button>
        </div>
        <nav className="docs-drawer-site" aria-label="Site">
          <Link href="/">Home</Link>
          <Link href="/docs">Docs</Link>
          <Link href="/docs/examples/hello">Examples</Link>
          <Link href="/docs/start/install">Install</Link>
          <Link href="/versions">Versions</Link>
          <Link href="/history">History</Link>
          <a href="https://github.com/uranest/ura">GitHub</a>
        </nav>
        <DocsSide slug={here} />
      </div>
      <button type="button" className="docs-backdrop" tabindex="-1" aria-label="Close contents" onclick={close}></button>
      <div className="docs-main">
        <nav className="docs-nav docs-nav-top">
          <button
            type="button"
            className="btn icon-btn docs-side-toggle"
            aria-label="Contents"
            aria-expanded={open() ? "true" : "false"}
            aria-controls="docs-side"
            onclick={() => (open() ? close() : show())}
          >
            <IconMenu />
          </button>
          <ol className="docs-crumb">
            <ura-loop on={crumbs}>
              {(crumb, i) => (
                <li>
                  <ura-if cond={!!crumb.href && i < crumbs.length - 1}>
                    <Link href={crumb.href}>{crumb.label}</Link>
                  </ura-if>
                  <ura-else>
                    <span>{crumb.label}</span>
                  </ura-else>
                </li>
              )}
            </ura-loop>
          </ol>
        </nav>
        {children}
      </div>
    </div>
  );
}
