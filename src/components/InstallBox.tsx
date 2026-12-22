import Ura, { State } from "ura";
import Cmd from "@/components/Cmd.js";

const CURL = "curl -fsSL https://uranest.github.io/website/install.sh | sh";
const CURL_WIN = "irm https://uranest.github.io/website/install.ps1 | iex";
const VERIFY = "ura -version";
const UPGRADE = "ura upgrade";
const REMOVE = "curl -fsSL https://uranest.github.io/website/install.sh | sh -s -- --uninstall";
const REMOVE_WIN = "irm https://uranest.github.io/website/install.ps1 -OutFile install.ps1\npowershell -File install.ps1 -Uninstall";
const FIRST = "ura init hello && cd hello\nura install\nura run";
const BACKEND = "ura init --backend hello\ncd hello\nura install\nura app.ura -o app\n./app";
const AGENT = "ura init --agent\nura install";
const EXT_UNIX = "curl -fsSL -o ura-lang-0.5.0.vsix https://uranest.github.io/website/editors/vscode/ura-lang-0.5.0.vsix\ncode --install-extension ura-lang-0.5.0.vsix\ncursor --install-extension ura-lang-0.5.0.vsix";
const EXT_WIN = "irm https://uranest.github.io/website/editors/vscode/ura-lang-0.5.0.vsix -OutFile ura-lang-0.5.0.vsix\ncode --install-extension ura-lang-0.5.0.vsix\ncursor --install-extension ura-lang-0.5.0.vsix";

export default function InstallBox() {
  const [os, setOs] = State("unix");

  return (
    <div className="pane install-pane">
      <div className="chip-row">
        <button type="button" className={os() === "unix" ? "chip is-on" : "chip"} onclick={() => setOs("unix")}>Linux / macOS</button>
        <button type="button" className={os() === "windows" ? "chip is-on" : "chip"} onclick={() => setOs("windows")}>Windows</button>
      </div>
      <div className={os() === "unix" ? "install-swap tab-a" : "install-swap tab-b"}>
      <Cmd label="Install" code={os() === "unix" ? CURL : CURL_WIN} />
      <Cmd label="Verify" code={VERIFY} />
      <Cmd label="Upgrade" code={UPGRADE} />
      <Cmd label="Remove" code={os() === "unix" ? REMOVE : REMOVE_WIN} />
      <Cmd label="First program" code={FIRST} />
      <Cmd label="Backend" code={BACKEND} />
      <Cmd label="AI agent" code={AGENT} />
      <Cmd label="VS Code / Cursor" code={os() === "unix" ? EXT_UNIX : EXT_WIN} />
      <p className="install-note">The installer installs the VS Code and Cursor extension when those editors are present, and copies Vim, Neovim, and Emacs support. Manual install: download the VSIX, then run the commands above. In the editor: Extensions, …, Install from VSIX. Compiler: https://github.com/uranest/ura. Site: https://uranest.github.io/website.</p>
      </div>
    </div>
  );
}
