import Ura, { State } from "ura";
import Cmd from "@/components/Cmd.js";

const CURL = "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh";
const CURL_WIN = "irm https://raw.githubusercontent.com/uranest/ura/main/install.ps1 | iex";
const SOURCE = "git clone https://github.com/uranest/ura.git\ncd ura\nmake install";
const VERIFY = "ura -version";
const REMOVE = "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh -s -- --uninstall";
const REMOVE_WIN = "powershell -File install.ps1 -Uninstall";
const FIRST = "ura init hello && cd hello\nura install\nura run";
const AGENT = "ura init --agent\nura install";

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
      <Cmd label="From source" code={SOURCE} />
      <Cmd label="Verify" code={VERIFY} />
      <Cmd label="Remove" code={os() === "unix" ? REMOVE : REMOVE_WIN} />
      <Cmd label="First program" code={FIRST} />
      <Cmd label="AI agent" code={AGENT} />
      </div>
    </div>
  );
}
