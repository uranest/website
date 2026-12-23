import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const editors = path.resolve(root, "../editors");

// Old installers still fetch these paths from the site.
const legacy = [
  ["install.sh", "config/editors.sh"],
  ["README.md", "editors/README.md"],
  ["lsp/ura-lsp", "editors/lsp/ura-lsp"],
  ["vim/syntax/ura.vim", "editors/vim/syntax/ura.vim"],
  ["vim/ftdetect/ura.vim", "editors/vim/ftdetect/ura.vim"],
  ["vim/ftplugin/ura.vim", "editors/vim/ftplugin/ura.vim"],
  ["nvim/ftdetect/ura.lua", "editors/nvim/ftdetect/ura.lua"],
  ["nvim/ftplugin/ura.lua", "editors/nvim/ftplugin/ura.lua"],
  ["nvim/syntax/ura.vim", "editors/nvim/syntax/ura.vim"],
  ["emacs/ura-mode.el", "editors/emacs/ura-mode.el"],
  ["vscode/ura-lang-0.5.0.vsix", "editors/vscode/ura-lang-0.5.0.vsix"],
  ["ura-editors.tar.gz", "editors/ura-editors.tar.gz"],
  ["ura-editors.zip", "editors/ura-editors.zip"],
];

function copyOne(fromRel, toRel) {
  const from = path.join(editors, fromRel);
  const to = path.join(root, "src", toRel);
  if (!fs.existsSync(from)) return false;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  return true;
}

let copied = 0;
if (fs.existsSync(editors)) {
  for (const [fromRel, toRel] of legacy) {
    if (copyOne(fromRel, toRel)) copied += 1;
  }
}

if (copied === 0) {
  console.log("sync-install: editors repo not beside the site, keeping committed copies");
} else {
  console.log(`sync-install: copied ${copied} editor files into src/`);
}
