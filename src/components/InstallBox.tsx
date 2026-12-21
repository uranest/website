import Ura, { State } from "ura";
import Cmd from "@/components/Cmd.js";

const CURL = "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh";
const CURL_WIN = "irm https://raw.githubusercontent.com/uranest/ura/main/install.ps1 | iex";
const SOURCE = "git clone https://github.com/uranest/ura.git\ncd ura\nmake install";
const VERIFY = "ura -version";
const REMOVE = "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh -s -- --uninstall";
const REMOVE_WIN = "powershell -File install.ps1 -Uninstall";
const FIRST = "ura init hello && cd hello\nura install\nura run";

export default function InstallBox() {
  const [os, setOs] = State("unix");
  const note = () => os() === "unix"
    ? "The curl line downloads the release binary and adds ~/.local/bin to PATH. Source build needs git, clang, LLVM 12, Lua, and make."
    : "Windows binary install needs a published release. Source build needs make, or WSL. macOS is still in progress — Linux is the primary target.";

  return (
    <div className="pane install-pane">
      <div className="chip-row">
        <button type="button" className={os() === "unix" ? "chip is-on" : "chip"} onclick={() => setOs("unix")}>Linux / macOS</button>
        <button type="button" className={os() === "windows" ? "chip is-on" : "chip"} onclick={() => setOs("windows")}>Windows</button>
      </div>
      <div className={os() === "unix" ? "install-swap tab-a" : "install-swap tab-b"}>
      <p className="install-note">{note()}</p>
      <Cmd label="Install" code={os() === "unix" ? CURL : CURL_WIN} />
      <Cmd label="From source" code={SOURCE} />
      <Cmd label="Verify" code={VERIFY} />
      <Cmd label="Remove" code={os() === "unix" ? REMOVE : REMOVE_WIN} />
      <Cmd label="First program" code={FIRST} />
      </div>
    </div>
  );
}
