import Ura, { State, getCurrentRoute, withBase } from "ura";
import Link from "@/components/Link.js";
import SpaceBg from "@/components/SpaceBg.js";

const RAIL = ["hero", "libraries", "tools", "speed", "projects", "install"];

function NavIcon(props) {
  const name = props.name;
  if (name === "home") {
    return <svg className="nav-ico h-[1.05rem] w-[1.05rem] flex-none" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>;
  }
  if (name === "docs") {
    return <svg className="nav-ico h-[1.05rem] w-[1.05rem] flex-none" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h8l4 4v12H7z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15 4v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>;
  }
  if (name === "install") {
    return <svg className="nav-ico h-[1.05rem] w-[1.05rem] flex-none" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10M8 10l4 4 4-4M5 18h14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>;
  }
  if (name === "versions") {
    return <svg className="nav-ico h-[1.05rem] w-[1.05rem] flex-none" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h10l4 4-4 4H5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="9" cy="12" r="1.15" fill="currentColor"/></svg>;
  }
  if (name === "history") {
    return <svg className="nav-ico h-[1.05rem] w-[1.05rem] flex-none" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 9.5V13l2.4 1.6M8 5.2 6.2 7.4M16 5.2l1.8 2.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>;
  }
  return <svg className="nav-ico nav-ico-github h-[1.2rem] w-[1.2rem] flex-none" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>;
}

function railNow() {
  if (typeof document === "undefined") return "hero";
  const marked = document.querySelector(".home-page.is-current");
  if (marked && marked.id) return marked.id;
  let current = "hero";
  for (const id of RAIL) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect && el.getBoundingClientRect().top < 160) current = id;
  }
  return current;
}

function currentMode() {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-mode") || "dark";
}

export default function Shell(props, children) {
  const [open, setOpen] = State(false);
  const [mode, setMode] = State(currentMode());
  const [here, setHere] = State(railNow());
  if (props.rail && typeof window !== "undefined" && !globalThis.__URA_SSR__) {
    if (window.__uraRailSync) {
      window.removeEventListener("scroll", window.__uraRailSync);
      window.removeEventListener("hashchange", window.__uraRailSync);
    }
    const sync = () => setHere(railNow());
    window.__uraRailSync = sync;
    window.__uraRail = true;
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("hashchange", sync);
  }

  const toggle = () => {
    const next = mode() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-mode", next);
    try {
      localStorage.setItem("ura-mode", next);
    } catch {
      /* ignore */
    }
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) {
      const space = document.documentElement.classList.contains("has-space");
      theme.setAttribute("content", space ? "#07090d" : next === "light" ? "#f6f1e8" : "#0e1116");
    }
    setMode(next);
  };

  const path = getCurrentRoute();
  const railLink = (id, label) => (
    <a
      href={"#" + id}
      className={here() === id ? "is-here" : ""}
      aria-current={here() === id ? "true" : null}
      onclick={() => setHere(id)}
    >
      {label}
    </a>
  );

  return (
    <div className={path.startsWith("/docs") ? "site-frame is-docs flex min-h-dvh flex-col" : "site-frame flex min-h-dvh flex-col"}>
      <SpaceBg />
      <a className="skip" href="#content">Skip to content</a>
      <header className="site-header sticky top-0 z-40 border-b border-line bg-[var(--raised)]">
        <div className="wrap-code bar flex h-[var(--nav-h)] items-center gap-4">
          <Link className="brand inline-flex items-center gap-2 font-semibold text-ink no-underline" href="/">
            <img className="brand-mark" src={withBase("/assets/logo.png")} width="28" height="28" alt="" />
            Ura
          </Link>
          <ul className="nav-links m-0 ml-auto hidden list-none gap-0.5 p-0 min-[720px]:flex">
            <li><Link href="/" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.9rem] text-muted no-underline hover:text-accent-hi" current={path === "/" || path === "/home" ? "page" : null} aria-label="Home"><NavIcon name="home" /><span className="nav-label min-[720px]:max-[979px]:hidden">Home</span></Link></li>
            <li><Link href="/docs" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.9rem] text-muted no-underline hover:text-accent-hi" current={path.startsWith("/docs") ? "page" : null} aria-label="Docs"><NavIcon name="docs" /><span className="nav-label min-[720px]:max-[979px]:hidden">Docs</span></Link></li>
            <li><Link href="/docs/start/install" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.9rem] text-muted no-underline hover:text-accent-hi" current={path === "/docs/start/install" ? "page" : null} aria-label="Install"><NavIcon name="install" /><span className="nav-label min-[720px]:max-[979px]:hidden">Install</span></Link></li>
            <li><Link href="/versions" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.9rem] text-muted no-underline hover:text-accent-hi" current={path === "/versions" ? "page" : null} aria-label="Versions"><NavIcon name="versions" /><span className="nav-label min-[720px]:max-[979px]:hidden">Versions</span></Link></li>
            <li><Link href="/history" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.9rem] text-muted no-underline hover:text-accent-hi" current={path === "/history" ? "page" : null} aria-label="History"><NavIcon name="history" /><span className="nav-label min-[720px]:max-[979px]:hidden">History</span></Link></li>
            <li><a href="https://github.com/uranest/ura" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.9rem] text-muted no-underline hover:text-accent-hi" aria-label="GitHub"><NavIcon name="github" /><span className="nav-label min-[720px]:max-[979px]:hidden">GitHub</span></a></li>
          </ul>
          <div className="nav-actions flex items-center gap-1.5">
            <button type="button" className="btn mode-toggle" aria-label={mode() === "dark" ? "Switch to day" : "Switch to night"} onclick={toggle}>
              <svg className="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><defs><mask id="ura-moon-cut"><rect width="24" height="24" fill="#fff"/><circle cx="16.4" cy="8.8" r="7.2" fill="#000"/></mask></defs><circle cx="12" cy="12" r="8" fill="currentColor" mask="url(#ura-moon-cut)"/></svg>
              <svg className="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            </button>
            <button type="button" className="btn nav-burger min-[720px]:hidden" aria-expanded={open() ? "true" : "false"} aria-label="Menu" style={{ padding: "0.4rem 0.7rem" }} onclick={() => setOpen(!open())}>Menu</button>
          </div>
        </div>
        <ul className="mobile-nav wrap-code m-0 list-none border-t border-line px-0 py-2 min-[720px]:hidden" hidden={!open()}>
          <li><Link href="/" className="flex items-center gap-2 py-2 text-ink no-underline"><NavIcon name="home" /><span>Home</span></Link></li>
          <li><Link href="/docs" className="flex items-center gap-2 py-2 text-ink no-underline"><NavIcon name="docs" /><span>Docs</span></Link></li>
          <li><Link href="/docs/start/install" className="flex items-center gap-2 py-2 text-ink no-underline"><NavIcon name="install" /><span>Install</span></Link></li>
          <li><Link href="/versions" className="flex items-center gap-2 py-2 text-ink no-underline"><NavIcon name="versions" /><span>Versions</span></Link></li>
          <li><Link href="/history" className="flex items-center gap-2 py-2 text-ink no-underline"><NavIcon name="history" /><span>History</span></Link></li>
          <li><a href="https://github.com/uranest/ura" className="flex items-center gap-2 py-2 text-ink no-underline"><NavIcon name="github" /><span>GitHub</span></a></li>
        </ul>
      </header>
      <ura-if cond={!!props.rail}>
        <nav className="idea-rail" aria-label="On this page">
          {railLink("hero", "Language")}
          {railLink("libraries", "Libraries")}
          {railLink("tools", "Tools")}
          {railLink("speed", "Benchmark")}
          {railLink("projects", "Projects")}
          {railLink("install", "Install")}
        </nav>
      </ura-if>
      <main id="content" className="flex-1">{children}</main>
    </div>
  );
}
