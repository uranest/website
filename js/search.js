import { DOC_NAV } from "./docs-nav.js";

export function mountSearch(el) {
  if (!el) return;
  el.innerHTML = `
    <div class="search-wrap">
      <input id="doc-search" class="search-box" type="search" placeholder="Search docs" aria-label="Search docs" />
      <ul class="search-hits" hidden></ul>
    </div>
  `;
  const input = el.querySelector("input");
  const hits = el.querySelector("ul");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { hits.hidden = true; hits.innerHTML = ""; return; }
    const list = DOC_NAV.filter((d) => `${d.title} ${d.group} ${d.slug}`.toLowerCase().includes(q)).slice(0, 12);
    hits.hidden = list.length === 0;
    hits.innerHTML = list.map((d) => `<li><a href="${d.href}"><strong>${d.title}</strong><span>${d.group}</span></a></li>`).join("");
  });
}
