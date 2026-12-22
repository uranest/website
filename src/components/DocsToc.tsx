import Ura from "ura";
import { tocOf } from "@/services/docs-nav.js";

function placeTocMark() {
  const nav = document.querySelector(".docs-toc");
  const mark = nav && (nav.querySelector(".docs-toc-mark") as HTMLElement | null);
  const on = nav && (nav.querySelector("a.is-here") as HTMLElement | null);
  if (!nav || !mark || !on) return;
  mark.style.height = on.offsetHeight + "px";
  mark.style.transform = "translateY(" + on.offsetTop + "px)";
}

function markToc() {
  const links = document.querySelectorAll(".docs-toc a");
  if (!links.length) return;
  let current = links[0];
  for (const link of links) {
    const id = (link.getAttribute("href") || "").slice(1);
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 140) current = link;
  }
  for (const link of links) {
    const on = link === current;
    link.classList.toggle("is-here", on);
    if (on) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  placeTocMark();
}

export default function DocsToc(props) {
  const items = tocOf(props.slug);
  if (!items.length) return <nav className="docs-toc" aria-label="On this page"></nav>;
  return (
    <nav className="docs-toc" aria-label="On this page">
      <p className="docs-toc-title">On this page</p>
      <span className="docs-toc-mark" aria-hidden="true"></span>
      <ura-loop on={items}>
        {(item) => <a href={`#${item.id}`}>{item.title}</a>}
      </ura-loop>
      <exec
        call={() => {
          if (window.__uraDocsToc === props.slug) {
            markToc();
            return;
          }
          window.__uraDocsToc = props.slug;
          window.removeEventListener("scroll", window.__uraDocsTocScroll);
          window.__uraDocsTocScroll = () => markToc();
          window.addEventListener("scroll", window.__uraDocsTocScroll, { passive: true });
          window.addEventListener("resize", window.__uraDocsTocScroll);
          markToc();
        }}
      />
    </nav>
  );
}
