import Ura from "ura";
import Cmd from "@/components/Cmd.js";

const CURL = "curl -fsSL https://uranest.github.io/website/install.sh | sh";
const VERIFY = "ura -version";
const UPGRADE = "ura upgrade";
const REMOVE = "curl -fsSL https://uranest.github.io/website/install.sh | sh -s -- --uninstall";
const FIRST = "ura init hello && cd hello\nura install\nura run";
const BACKEND = "ura init --backend hello\ncd hello\nura install\nura app.ura -o app\n./app";
const AGENT = "ura init --agent\nura install";
const EXT_UNIX = "git clone https://github.com/uranest/editors\ncd editors\nsh install.sh";

export default function InstallBox() {
  return (
    <div className="pane install-pane">
      <div className="install-cols">
        <div className="install-col">
          <Cmd label="Install" code={CURL} />
          <Cmd label="Verify" code={VERIFY} />
          <Cmd label="Upgrade" code={UPGRADE} />
          <Cmd label="Remove" code={REMOVE} />
        </div>
        <div className="install-col">
          <Cmd label="First program" code={FIRST} />
          <Cmd label="Backend" code={BACKEND} />
          <Cmd label="AI agent" code={AGENT} />
          <Cmd label="Editors" code={EXT_UNIX} />
        </div>
      </div>
      <p className="install-note">The installer sets up the editors it finds. The files are at https://github.com/uranest/editors. Compiler: https://github.com/uranest/ura. Site: https://uranest.github.io/website.</p>
    </div>
  );
}
