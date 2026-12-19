import { highlightUra, tokensToHtml } from "./highlight.js";

export function paintHighlight(editor, pane) {
  const code = editor.value.endsWith("\n") ? editor.value : editor.value + "\n";
  pane.innerHTML = "<code>" + tokensToHtml(highlightUra(code)) + "</code>";
}

export function syncScroll(editor, pane) {
  pane.scrollTop = editor.scrollTop;
  pane.scrollLeft = editor.scrollLeft;
}

export function bindEditor(editor, pane, onChange) {
  const sync = () => syncScroll(editor, pane);
  const paint = () => {
    paintHighlight(editor, pane);
    if (onChange) onChange(editor.value);
  };
  editor.addEventListener("input", paint);
  editor.addEventListener("scroll", sync);
  editor.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    event.preventDefault();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    editor.value = editor.value.slice(0, start) + "    " + editor.value.slice(end);
    editor.selectionStart = editor.selectionEnd = start + 4;
    paint();
  });
  paintHighlight(editor, pane);
}

export function bindIde(root = document) {
  root.querySelectorAll(".code-block[data-ide]").forEach((block) => {
    block.querySelectorAll(".file-pane").forEach((pane) => {
      const editor = pane.querySelector(".play-editor");
      const hi = pane.querySelector(".play-highlight");
      const src = pane.querySelector(".copy-src");
      if (!editor || !hi) return;
      bindEditor(editor, hi, (value) => {
        if (src) src.textContent = value;
      });
    });
  });
}
