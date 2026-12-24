import { siteBase } from "ura";
import { PAGES } from "@/services/site-data.js";
import { canonSlug } from "@/services/docs-nav.js";

const HOME =
  "Ura is a compiled, statically typed language. Indentation instead of braces. Explicit memory. Machine code through LLVM 12.";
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
    return { title: "Ura", desc: HOME, robots: "index,follow" };
  }
  if (path === "/versions") {
    return {
      title: "Versions",
      desc: "Published tags and commits for the Ura compiler and libraries.",
      robots: "index,follow",
    };
  }
  if (path === "/history") {
    return {
      title: "History",
      desc: "Recent GitHub commits for the Ura compiler and libraries.",
      robots: "index,follow",
    };
  }
  if (path === "/packages") {
    const item = PAGES.find((page) => page.slug === "library/core");
    return {
      title: "core",
      desc: item ? item.text : HOME,
      robots: "index,follow",
    };
  }
  if (path === "/docs" || path === "/docs/start/intro") {
    const item = PAGES.find((page) => page.slug === "start/intro");
    return {
      title: "Introduction",
      desc: item ? item.text : HOME,
      robots: "index,follow",
    };
  }
  if (path.startsWith("/docs/")) {
    const slug = canonSlug(path.slice("/docs/".length));
    const item = PAGES.find((page) => page.slug === slug);
    if (item) {
      return {
        title: item.title,
        desc: `${item.title}. ${item.text}`,
        robots: "index,follow",
      };
    }
  }
  return {
    title: "Not found",
    desc: "This path is not a page on the Ura site.",
    robots: "noindex,follow",
  };
}

function pageOrigin() {
  if (typeof location !== "undefined" && location.origin) return location.origin;
  if (typeof window !== "undefined" && window.location && window.location.origin)
    return window.location.origin;
  return "";
}

export function applySeo(path) {
  const info = pageInfo(path);
  const base = typeof siteBase === "function" ? siteBase() : "";
  const origin = pageOrigin();
  const url = `${origin}${base}${path === "/home" ? "/" : path}`;
  const image = `${origin}${base}/assets/logo.png`;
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
