export const KEYWORDS = new Set([
  "fn", "return", "if", "elif", "else", "while", "for", "in", "struct", "spec", "match",
  "case", "default", "use", "link", "from", "operator", "pub", "mod",
  "break", "continue", "enum", "template", "proto", "as", "assert",
  "and", "or", "not", "is", "xor", "typeof", "sizeof",
]);
export const MACROS = new Set([
  "True", "False", "@if", "@elif", "@else", "@end", "@heap", "@run",
]);
export const TYPES = new Set([
  "i1", "i8", "i16", "i32", "i64", "i128", "i256",
  "u8", "u16", "u32", "u64", "u128", "u256",
  "f16", "f32", "f64", "f80", "f128",
  "bool", "char", "unic", "void",
  "String", "Array", "Map", "Set", "Maybe", "Range", "Any", "Heap",
  "Http", "Request", "Response", "Handler", "Socket",
  "Db", "Driver", "Query", "Rows", "Sqlite", "Clickhouse",
]);

export function looksLikeCall(src, i) {
  if (src[i] === "(") return true;
  if (src[i] !== "<") return false;
  let depth = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "\n") return false;
    if (c === "<") depth++;
    else if (c === ">") {
      depth--;
      if (depth === 0) return src[i + 1] === "(";
    }
    i++;
  }
  return false;
}

function skipQuoted(src, i) {
  const quote = src[i];
  i++;
  while (i < src.length && src[i] !== quote && src[i] !== "\n") {
    if (src[i] === "\\" && i + 1 < src.length) {
      i += 2;
      continue;
    }
    i++;
  }
  if (src[i] === quote) i++;
  return i;
}

function skipInterp(src, i) {
  let depth = 0;
  while (i < src.length && src[i] !== "\n") {
    const c = src[i];
    if (c === '"' || c === "'") {
      i = skipQuoted(src, i);
      continue;
    }
    if (c === "$" && src[i + 1] === '"') {
      i = skipQuoted(src, i + 1);
      continue;
    }
    if (c === "{") {
      depth++;
      i++;
      continue;
    }
    if (c === "}") {
      if (depth === 0) return i;
      depth--;
      i++;
      continue;
    }
    i++;
  }
  return i;
}

function joinQuoteAt(src, i) {
  let j = i;
  let below = false;
  while (j < src.length && (src[j] === " " || src[j] === "\t" || src[j] === "\n" || src[j] === "\r")) {
    if (src[j] === "\n") below = true;
    j++;
  }
  if (below && src[j] === '"') return j;
  return -1;
}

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
  while (i < src.length) {
    if (src[i] === quote) {
      const joinAt = fmt && quote === '"' ? joinQuoteAt(src, i + 1) : -1;
      flush();
      push("tok-str", quote);
      i++;
      if (joinAt < 0) return i;
      if (joinAt > i) push("tok-id", src.slice(i, joinAt));
      push("tok-str", src[joinAt]);
      i = joinAt + 1;
      continue;
    }
    if (src[i] === "\\" && i + 1 < src.length) {
      flush();
      push("tok-esc", src.slice(i, i + 2));
      i += 2;
      continue;
    }
    if (fmt && src[i] === "{") {
      flush();
      push("tok-interp", "{");
      i++;
      const start = i;
      i = skipInterp(src, i);
      for (const tok of highlightUra(src.slice(start, i))) push(tok.cls, tok.text);
      if (src[i] === "}") {
        push("tok-interp", "}");
        i++;
      }
      continue;
    }
    buf += src[i];
    i++;
  }
  flush();
  return i;
}

export function highlightUra(src) {
  const out = [];
  let i = 0;
  let col = 0;
  let sawEnum = false;
  let inEnum = false;
  let afterColons = false;
  let afterDot = false;
  const push = (cls, text) => {
    out.push({ cls, text });
    for (const ch of text) col = ch === "\n" ? 0 : col + 1;
  };

  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") {
      let j = i;
      while (j < src.length && src[j] !== "\n") j++;
      push("tok-cm", src.slice(i, j));
      i = j;
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      let j = i + 2;
      while (j < src.length && !(src[j] === "*" && src[j + 1] === "/")) j++;
      if (j < src.length) j += 2;
      push("tok-cm", src.slice(i, j));
      i = j;
      continue;
    }
    if (c === "$") {
      push("tok-fmt", "$");
      i++;
      if (src[i] === '"') i = scanQuoted(src, i, true, push);
      continue;
    }
    if (c === '"' || c === "'") {
      i = scanQuoted(src, i, false, push);
      continue;
    }
    if (/[0-9]/.test(c)) {
      let j = i + 1;
      const eatDigits = () => {
        while (j < src.length) {
          if (/[0-9]/.test(src[j])) {
            j++;
            continue;
          }
          const grouped = src[j] === "_" && /[0-9]/.test(src[j - 1] || "") && /[0-9]/.test(src[j + 1] || "");
          if (grouped) {
            j++;
            continue;
          }
          const spaced = src[j] === " " && /[0-9]/.test(src[j + 1] || "") && /[0-9]/.test(src[j + 2] || "") && /[0-9]/.test(src[j + 3] || "") && !/[0-9]/.test(src[j + 4] || "");
          if (!spaced) break;
          j += 4;
        }
      };
      eatDigits();
      if (src[j] === "." && /[0-9]/.test(src[j + 1] || "")) {
        j++;
        eatDigits();
      }
      push("tok-num", src.slice(i, j));
      i = j;
      afterColons = false;
      continue;
    }
    if (/[A-Za-z_@]/.test(c)) {
      let j = i + 1;
      while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++;
      const word = src.slice(i, j);
      if (inEnum && col === 0 && word !== "enum") inEnum = false;
      const call = looksLikeCall(src, j);
      if ((KEYWORDS.has(word) || word === "type") && !afterDot) {
        push("tok-kw", word);
        if (word === "enum") sawEnum = true;
      } else if (MACROS.has(word)) push("tok-mac", word);
      else if (TYPES.has(word) || /^[A-Z]/.test(word)) push("tok-ty", word);
      else if (word === "clean") push("tok-kw", word);
      else if (inEnum && col > 0) push("tok-enum", word);
      else if (afterColons && !call) push("tok-enum", word);
      else if (src[j] === ":" && src[j + 1] === ":") push("tok-ns", word);
      else if (call) push("tok-fn", word);
      else push("tok-id", word);
      afterColons = false;
      afterDot = false;
      i = j;
      continue;
    }
    if (c === ":" && src[i + 1] === ":") {
      push("tok-punct", "::");
      i += 2;
      afterColons = true;
      continue;
    }
    if ("=+-*/<>!&|^%~?".includes(c)) {
      let j = i + 1;
      if ((c === "<" || c === ">") && src[j] === c) j++;
      if (src[j] === "=" && "=!<>+-*/%&|^".includes(c)) j++;
      push("tok-op", src.slice(i, j));
      i = j;
      afterColons = false;
      continue;
    }
    if (c === "." && src[i + 1] === "." && src[i + 2] === ".") {
      push("tok-punct", "...");
      i += 3;
      afterColons = false;
      continue;
    }
    if ("()[]{},.:;".includes(c)) {
      push("tok-punct", c);
      if (c === ":" && sawEnum) {
        inEnum = true;
        sawEnum = false;
      }
      i++;
      afterColons = false;
      afterDot = c === ".";
      continue;
    }
    push("tok-id", c);
    i++;
    if (c !== " " && c !== "\t") {
      afterColons = false;
      afterDot = false;
    }
  }
  return out;
}

export function highlightBash(src) {
  const out = [];
  const lines = src.split("\n");
  lines.forEach((line, idx) => {
    const cut = line.search(/(^|\s)#/);
    const body = cut < 0 ? line : line.slice(0, cut);
    const comment = cut < 0 ? "" : line.slice(cut);
    body.split(/(\s+)/).forEach((part) => {
      const word = part.trim();
      if (!word) out.push({ cls: "tok-id", text: part });
      else if (/^(curl|irm|ura|git|cd|sh|iex|make|clone|init|install|run|powershell)$/.test(word)) out.push({ cls: "tok-fn", text: part });
      else if (word.startsWith("-")) out.push({ cls: "tok-kw", text: part });
      else if (word.startsWith("http") || word.includes("github")) out.push({ cls: "tok-str", text: part });
      else if (/^(\||&&|;)$/.test(word)) out.push({ cls: "tok-op", text: part });
      else out.push({ cls: "tok-id", text: part });
    });
    if (comment) out.push({ cls: "tok-cm", text: comment });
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
      <header>
        <span>stdout</span>
        <button type="button" class="btn copy-btn">Copy</button>
      </header>
      <pre class="copy-src" hidden>${escapeHtml(output)}</pre>
      <pre class="out-block">${escapeHtml(output)}</pre>
    </div>
    ${noteHtml}
  </div>`;
}
