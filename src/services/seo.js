import { siteBase } from "ura";
import { PAGES } from "./site-data.js";
import { canonSlug } from "./docs-nav.js";

const HOME =
  "Ura is a compiled, statically typed language. Indentation instead of braces. Machine code through LLVM 12.";
function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function pageInfo(path) {
  if (path === "/" || path === "/home") {
    return { title: "Ura — a compiled language", desc: HOME, robots: "index,follow" };
  }
  if (path === "/docs" || path === "/docs/start/intro") {
    const item = PAGES.find((page) => page.slug === "start/intro");
    return {
      title: "Introduction — Ura",
      desc: item ? item.text : HOME,
      robots: "index,follow",
    };
  }
  if (path.startsWith("/docs/")) {
    const slug = canonSlug(path.slice("/docs/".length));
    const item = PAGES.find((page) => page.slug === slug);
    if (item) {
      return {
        title: `${item.title} — Ura`,
        desc: `${item.title}. ${item.text}`,
        robots: "index,follow",
      };
    }
  }
  return {
    title: "Not found — Ura",
    desc: "This path is not on the Ura site.",
    robots: "noindex,follow",
  };
}

export function applySeo(path) {
  const info = pageInfo(path);
  const base = typeof siteBase === "function" ? siteBase() : "";
  const url = `${location.origin}${base}${path === "/home" ? "/" : path}`;
  const image = `${location.origin}${base}/assets/logo.png`;
  document.title = info.title;
  setMeta("name", "description", info.desc);
  setMeta("name", "robots", info.robots);
  setMeta("property", "og:title", info.title);
  setMeta("property", "og:description", info.desc);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", image);
  setMeta("name", "twitter:title", info.title);
  setMeta("name", "twitter:description", info.desc);
  setMeta("name", "twitter:image", image);
  setLink("canonical", url);
}
