import Ura, { State, getCurrentRoute } from "ura";
import Link from "@/components/Link.js";

const RAIL = ["hero", "projects", "libraries", "install", "language"];

function NavIcon(props) {
  const name = props.name;
  if (name === "home") {
    return <svg className="nav-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>;
  }
  if (name === "docs") {
    return <svg className="nav-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h8l4 4v12H7z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15 4v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>;
  }
  return <svg className="nav-ico nav-ico-github" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>;
}

function railNow() {
  if (typeof document === "undefined") return "hero";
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
  if (props.rail && typeof window !== "undefined" && !globalThis.__URA_SSR__ && !window.__uraRail) {
    window.__uraRail = true;
    const sync = () => setHere(railNow());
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
    if (theme) theme.setAttribute("content", next === "light" ? "#e6ebf1" : "#0e1116");
    setMode(next);
  };

  const path = getCurrentRoute();
  return (
    <div className={path.startsWith("/docs") ? "site-frame is-docs" : "site-frame"}>
      <a className="skip" href="#content">Skip to content</a>
      <header className="site-header">
        <div className="wrap bar">
          <Link className="brand" href="/">Ura</Link>
          <ul className="nav-links">
            <li><Link href="/" current={path === "/" || path === "/home" ? "page" : null}><NavIcon name="home" /><span className="nav-label">Home</span></Link></li>
            <li><Link href="/docs" current={path.startsWith("/docs") ? "page" : null}><NavIcon name="docs" /><span className="nav-label">Docs</span></Link></li>
            <li><a href="https://github.com/uranest/ura" aria-label="GitHub"><NavIcon name="github" /><span className="nav-label">GitHub</span></a></li>
          </ul>
          <div className="nav-actions">
            <button type="button" className="btn mode-toggle" aria-label={mode() === "dark" ? "Switch to day" : "Switch to night"} onclick={toggle}>
              <svg className="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><defs><mask id="ura-moon-cut"><rect width="24" height="24" fill="#fff"/><circle cx="16.4" cy="8.8" r="7.2" fill="#000"/></mask></defs><circle cx="12" cy="12" r="8" fill="currentColor" mask="url(#ura-moon-cut)"/></svg>
              <svg className="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            </button>
            <button type="button" className="btn nav-burger" aria-expanded={open() ? "true" : "false"} aria-label="Menu" style={{ padding: "0.4rem 0.7rem" }} onclick={() => setOpen(!open())}>Menu</button>
          </div>
        </div>
        <ul className="mobile-nav wrap" hidden={!open()}>
          <li><Link href="/"><NavIcon name="home" /><span>Home</span></Link></li>
          <li><Link href="/docs"><NavIcon name="docs" /><span>Docs</span></Link></li>
          <li><a href="https://github.com/uranest/ura"><NavIcon name="github" /><span>GitHub</span></a></li>
        </ul>
      </header>
      <ura-if cond={!!props.rail}>
        <nav className="idea-rail" aria-label="On this page">
          <a href="#hero" className={here() === "hero" ? "is-here" : null} onclick={() => setHere("hero")}>top</a>
          <a href="#projects" className={here() === "projects" ? "is-here" : null} onclick={() => setHere("projects")}>projects</a>
          <a href="#libraries" className={here() === "libraries" ? "is-here" : null} onclick={() => setHere("libraries")}>libraries</a>
          <a href="#install" className={here() === "install" ? "is-here" : null} onclick={() => setHere("install")}>install</a>
          <a href="#language" className={here() === "language" ? "is-here" : null} onclick={() => setHere("language")}>language</a>
        </nav>
      </ura-if>
      <main id="content">{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <span>© 2026 Mohammed Hrima · uranest · Ura 0.0.1 · built with UraJS</span>
        </div>
      </footer>
    </div>
  );
}
