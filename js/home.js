const rail = document.querySelector(".idea-rail");
if (rail) {
  const links = [...rail.querySelectorAll("a")];
  const ids = links.map((a) => a.getAttribute("href").slice(1));
  const mark = () => {
    let current = ids[0];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 120) current = id;
    }
    links.forEach((a) => {
      if (a.getAttribute("href") === "#" + current) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  };
  document.addEventListener("scroll", mark, { passive: true });
  mark();
}
