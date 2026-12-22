import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ura = path.resolve(root, "../../..");
const copies = [
  "install.sh",
  "install.ps1",
  "config/editors.sh",
  "editors/README.md",
  "editors/lsp/ura-lsp",
  "editors/vim/syntax/ura.vim",
  "editors/vim/ftdetect/ura.vim",
  "editors/vim/ftplugin/ura.vim",
  "editors/nvim/ftdetect/ura.lua",
  "editors/nvim/ftplugin/ura.lua",
  "editors/emacs/ura-mode.el",
  "editors/vscode/ura-lang-0.5.0.vsix",
];

function copyOne(rel) {
  const from = path.join(ura, rel);
  const to = path.join(root, "src", rel);
  if (!fs.existsSync(from)) return false;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  return true;
}

let copied = 0;
for (const rel of copies) {
  if (copyOne(rel)) copied += 1;
}

if (copied === 0) {
  console.log("sync-install: ura repo not beside the site, keeping committed copies");
} else {
  console.log(`sync-install: copied ${copied} installer files into src/`);
}
