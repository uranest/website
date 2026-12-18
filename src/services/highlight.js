const KEYWORDS = new Set([
  "fn", "return", "if", "elif", "else", "while", "for", "in", "struct", "spec", "match",
  "case", "default", "use", "from", "operator", "pub", "mod",
  "break", "continue", "enum", "template", "proto", "as",
  "and", "or", "not", "is", "xor",
]);
const MACROS = new Set([
  "True", "False", "@if", "@elif", "@else", "@end", "@heap", "@run",
]);
const TYPES = new Set([
  "i8", "i16", "i32", "i64", "u8", "u16", "u32", "u64", "f32", "f64",
  "bool", "void", "String", "Array", "Map", "Set", "Maybe", "Range",
  "Http", "Request", "Response", "Handler", "Socket",
  "Db", "Driver", "Query", "Rows", "Sqlite",
]);

function scanQuoted(src, i, fmt, push) {
  const quote = src[i];
  push("tok-str", quote);
  i++;
  let buf = "";
  const flush = () => {
    if (!buf) return;
    push("tok-str", buf);
    buf = "";
  };
  while (i < src.length && src[i] !== quote) {
    if (src[i] === "\\" && i + 1 < src.length) {
      flush();
      push("tok-esc", src.slice(i, i + 2));
      i += 2;
      continue;
    }
    if (fmt && src[i] === "{") {
      flush();
      push("tok-punct", "{");
      i++;
      const start = i;
      while (i < src.length && src[i] !== "}" && src[i] !== quote) i++;
      for (const tok of highlightUra(src.slice(start, i))) push(tok.cls, tok.text);
      if (src[i] === "}") {
        push("tok-punct", "}");
        i++;
      }
      continue;
    }
    buf += src[i];
    i++;
  }
  flush();
  if (src[i] === quote) {
    push("tok-str", quote);
    i++;
  }
  return i;
}

export function highlightUra(src) {
  const out = [];
  let i = 0;
  const push = (cls, text) => out.push({ cls, text });

  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") {
      let j = i;
      while (j < src.length && src[j] !== "\n") j++;
      push("tok-cm", src.slice(i, j));
      i = j;
      continue;
    }
    if (c === "$" && src[i + 1] === '"') {
      push("tok-punct", "$");
      i++;
      i = scanQuoted(src, i, true, push);
      continue;
    }
    if (c === '"' || c === "'") {
      i = scanQuoted(src, i, false, push);
      continue;
    }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j++;
      push("tok-num", src.slice(i, j));
      i = j;
      continue;
    }
    if (/[A-Za-z_@]/.test(c)) {
      let j = i + 1;
      while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++;
      const word = src.slice(i, j);
      if (KEYWORDS.has(word) || word === "type") push("tok-kw", word);
      else if (MACROS.has(word)) push("tok-mac", word);
      else if (TYPES.has(word) || /^[A-Z]/.test(word)) push("tok-ty", word);
      else if (src[j] === ":" && src[j + 1] === ":") push("tok-ns", word);
      else if (src[j] === "(") push("tok-fn", word);
      else push("tok-id", word);
      i = j;
      continue;
    }
    if (c === ":" && src[i + 1] === ":") {
      push("tok-punct", "::");
      i += 2;
      continue;
    }
    if ("=+-*/<>!&|%".includes(c)) {
      push("tok-op", c);
      i++;
      continue;
    }
    if ("()[]{},.:;".includes(c)) {
      push("tok-punct", c);
      i++;
      continue;
    }
    push("tok-id", c);
    i++;
  }
  return out;
}

export function highlightBash(src) {
  const out = [];
  const lines = src.split("\n");
  lines.forEach((line, idx) => {
    if (line.trimStart().startsWith("#")) {
      out.push({ cls: "tok-cm", text: line });
    } else {
      line.split(/(\s+)/).forEach((part) => {
        const word = part.trim();
        if (!word) out.push({ cls: "tok-id", text: part });
        else if (/^(curl|irm|ura|git|cd|sh|iex|make|clone|init|install|run|powershell)$/.test(word)) out.push({ cls: "tok-fn", text: part });
        else if (word.startsWith("-")) out.push({ cls: "tok-kw", text: part });
        else if (word.startsWith("http") || word.includes("github")) out.push({ cls: "tok-str", text: part });
        else if (/^(\||&&|;)$/.test(word)) out.push({ cls: "tok-op", text: part });
        else out.push({ cls: "tok-id", text: part });
      });
    }
    if (idx < lines.length - 1) out.push({ cls: "tok-id", text: "\n" });
  });
  return out;
}

export function escapeHtml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function tokensToHtml(tokens) {
  return tokens
    .map((t) => `<span class="${t.cls}">${escapeHtml(t.text)}</span>`)
    .join("");
}

export function renderCodeBlock({ code, label = "example.ura", lang = "ura", output, note }) {
  const tokens = lang === "bash" ? highlightBash(code) : highlightUra(code);
  const hasOut = output != null && output !== "";
  const noteHtml = note
    ? `<p class="note">${escapeHtml(note)}</p>`
    : "";
  const block = `<div class="code-block">
      <header>
        <span>${escapeHtml(label)}</span>
        <button type="button" class="btn copy-btn">Copy</button>
      </header>
      <pre class="copy-src" hidden>${escapeHtml(code)}</pre>
      <pre><code>${tokensToHtml(tokens)}</code></pre>
    </div>`;
  if (!hasOut) {
    return `<div class="code-mount">
    ${block}
    ${noteHtml}
  </div>`;
  }
  return `<div class="code-mount code-split">
    ${block}
    <div class="term-block">
      <header>stdout</header>
      <pre class="out-block">${escapeHtml(output)}</pre>
    </div>
    ${noteHtml}
  </div>`;
}
