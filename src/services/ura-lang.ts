import { HighlightStyle, StreamLanguage, Tag, syntaxHighlighting } from "@/vendor/codemirror.js";
import { KEYWORDS, MACROS, TYPES } from "@/services/highlight.js";

const tokKw = Tag.define();
const tokStr = Tag.define();
const tokEnum = Tag.define();
const tokEsc = Tag.define();
const tokNum = Tag.define();
const tokFn = Tag.define();
const tokTy = Tag.define();
const tokNs = Tag.define();
const tokMac = Tag.define();
const tokOp = Tag.define();
const tokPunct = Tag.define();
const tokCm = Tag.define();
const tokId = Tag.define();

const uraHighlight = HighlightStyle.define([
  { tag: tokKw, class: "tok-kw" },
  { tag: tokStr, class: "tok-str" },
  { tag: tokEnum, class: "tok-enum" },
  { tag: tokEsc, class: "tok-esc" },
  { tag: tokNum, class: "tok-num" },
  { tag: tokFn, class: "tok-fn" },
  { tag: tokTy, class: "tok-ty" },
  { tag: tokNs, class: "tok-ns" },
  { tag: tokMac, class: "tok-mac" },
  { tag: tokOp, class: "tok-op" },
  { tag: tokPunct, class: "tok-punct" },
  { tag: tokCm, class: "tok-cm" },
  { tag: tokId, class: "tok-id" },
]);

function scanQuoted(stream, quote, fmt) {
  if (stream.eat("\\")) {
    stream.next();
    return "tok-esc";
  }
  if (fmt && stream.peek() === "{") {
    stream.next();
    return "tok-punct";
  }
  if (fmt && stream.eat("}")) return "tok-punct";
  if (stream.eat(quote)) return "tok-str";
  stream.next();
  return "tok-str";
}

export const uraLanguage = StreamLanguage.define({
  startState() {
    return { sawEnum: false, inEnum: false, afterColons: false, quote: "", fmt: false, interp: 0 };
  },
  copyState(state) {
    return { ...state };
  },
  token(stream, state) {
    if (state.quote && state.interp === 0) {
      const kind = scanQuoted(stream, state.quote, state.fmt);
      if (kind === "tok-str" && stream.current() === state.quote) {
        state.quote = "";
        state.fmt = false;
      }
      if (state.fmt && kind === "tok-punct" && stream.current() === "{") state.interp = 1;
      return kind;
    }
    if (state.interp > 0 && stream.peek() === "}") {
      stream.next();
      state.interp -= 1;
      return "tok-punct";
    }

    if (stream.eatSpace()) return null;

    if (stream.match("//")) {
      stream.skipToEnd();
      return "tok-cm";
    }

    if (stream.match('$"')) {
      state.quote = '"';
      state.fmt = true;
      return "tok-str";
    }
    if (stream.eat('"') || stream.eat("'")) {
      state.quote = stream.current();
      state.fmt = false;
      return "tok-str";
    }

    if (stream.match(/^[0-9](?:_?[0-9])*(?: [0-9]{3}(?![0-9]))*(?:\.[0-9](?:_?[0-9])*(?: [0-9]{3}(?![0-9]))*)*/)) {
      state.afterColons = false;
      return "tok-num";
    }

    if (stream.match(/^[A-Za-z_@][A-Za-z0-9_]*/)) {
      const word = stream.current();
      const col = stream.column();
      if (state.inEnum && col === 0 && word !== "enum") state.inEnum = false;
      const call = stream.peek() === "(";
      let kind = "tok-id";
      if (KEYWORDS.has(word) || word === "type") {
        kind = "tok-kw";
        if (word === "enum") state.sawEnum = true;
      } else if (MACROS.has(word)) kind = "tok-mac";
      else if (TYPES.has(word) || /^[A-Z]/.test(word)) kind = "tok-ty";
      else if (word === "clean") kind = "tok-kw";
      else if (state.inEnum && col > 0) kind = "tok-enum";
      else if (state.afterColons && !call) kind = "tok-enum";
      else if (stream.match("::", false)) kind = "tok-ns";
      else if (call) kind = "tok-fn";
      state.afterColons = false;
      return kind;
    }

    if (stream.match("::")) {
      state.afterColons = true;
      return "tok-punct";
    }
    if (stream.eat(/[=+\-*/<>!&|%]/)) {
      state.afterColons = false;
      return "tok-op";
    }
    if (stream.eat(/[()[\]{},.:;]/)) {
      const ch = stream.current();
      if (ch === ":" && state.sawEnum) {
        state.inEnum = true;
        state.sawEnum = false;
      }
      state.afterColons = false;
      return "tok-punct";
    }

    stream.next();
    state.afterColons = false;
    return "tok-id";
  },
  languageData: { commentTokens: { line: "//" } },
  tokenTable: {
    "tok-kw": tokKw,
    "tok-str": tokStr,
    "tok-enum": tokEnum,
    "tok-esc": tokEsc,
    "tok-num": tokNum,
    "tok-fn": tokFn,
    "tok-ty": tokTy,
    "tok-ns": tokNs,
    "tok-mac": tokMac,
    "tok-op": tokOp,
    "tok-punct": tokPunct,
    "tok-cm": tokCm,
    "tok-id": tokId,
  },
});

export const bashLanguage = StreamLanguage.define({
  token(stream) {
    if (stream.eatSpace()) return null;
    if (stream.sol() && stream.match("#")) {
      stream.skipToEnd();
      return "tok-cm";
    }
    if (stream.match(/^(curl|irm|ura|git|cd|sh|iex|make|clone|init|install|run|powershell)\b/)) return "tok-fn";
    if (stream.match(/^-+\S*/)) return "tok-kw";
    if (stream.match(/^https?:\/\/\S+/) || stream.match(/^\S*github\S*/)) return "tok-str";
    if (stream.match(/^(\||&&|;)/)) return "tok-op";
    stream.next();
    return "tok-id";
  },
  tokenTable: {
    "tok-kw": tokKw,
    "tok-str": tokStr,
    "tok-fn": tokFn,
    "tok-op": tokOp,
    "tok-cm": tokCm,
    "tok-id": tokId,
  },
});

export const plainLanguage = StreamLanguage.define({
  token(stream) {
    stream.next();
    return null;
  },
});

export const uraHighlighting = syntaxHighlighting(uraHighlight);
