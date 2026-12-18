import fs from "node:fs";
import path from "node:path";

const base = process.env.PAGES_BASE || "/website";
const root = path.resolve("out");

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function rewrite(text) {
  return text
    .replaceAll('"/', `"${base}/`)
    .replaceAll("'/", `'${base}/`)
    .replaceAll("url(/", `url(${base}/`);
}

for (const file of walk(root)) {
  if (!/\.(html|css|xml|txt)$/.test(file)) continue;
  const before = fs.readFileSync(file, "utf8");
  let next = rewrite(before);
  if (file.endsWith(`${path.sep}index.html`) || file.endsWith("/index.html")) {
    next = next.replace(
      "<script type=\"module\"",
      `<script>window.URA_BASE=${JSON.stringify(base)};</script>\n  <script type="module"`,
    );
  }
  if (next !== before) fs.writeFileSync(file, next);
}

fs.copyFileSync(path.join(root, "index.html"), path.join(root, "404.html"));
fs.writeFileSync(path.join(root, ".nojekyll"), "");
console.log("pages base", base);
