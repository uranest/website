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
const EXT_UNIX = "git clone https://github.com/uranest/editors\ncd editors\nsh install.sh";
const EXT_WIN = "git clone https://github.com/uranest/editors\ncd editors\npowershell -File install.ps1";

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
      <Cmd label="Editors" code={os() === "unix" ? EXT_UNIX : EXT_WIN} />
      <p className="install-note">The installer sets up the editors it finds. The files are at https://github.com/uranest/editors. Compiler: https://github.com/uranest/ura. Site: https://uranest.github.io/website.</p>
      </div>
    </div>
  );
}
