import { renderCodeBlock } from "./highlight.js";

const CURL = "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh";
const CURL_WIN = "irm https://raw.githubusercontent.com/uranest/ura/main/install.ps1 | iex";
const SOURCE = `git clone https://github.com/uranest/ura.git
cd ura
make install`;
const VERIFY = "ura -version";
const REMOVE = "curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh -s -- --uninstall";
const REMOVE_WIN = "powershell -File install.ps1 -Uninstall";
const FIRST = `ura init hello && cd hello
ura install
ura run`;

const root = document.querySelector("[data-install-home]");
let os = "unix";

function paint() {
  if (!root) return;
  const note = os === "unix"
    ? "The curl line downloads the release binary and adds ~/.local/bin to PATH. Source build needs git, clang, LLVM 12, Lua, and make."
    : "Windows binary install needs a published release. Source build needs make, or WSL. macOS is still in progress — Linux is the primary target.";
  const install = os === "unix" ? CURL : CURL_WIN;
  const remove = os === "unix" ? REMOVE : REMOVE_WIN;
  root.innerHTML = `
    <div class="pane" style="padding:1.2rem">
      <div class="chip-row" style="margin-bottom:0.9rem">
        <button type="button" class="chip" data-os="unix" aria-pressed="${os === "unix"}">Linux / macOS</button>
        <button type="button" class="chip" data-os="windows" aria-pressed="${os === "windows"}">Windows</button>
      </div>
      <p style="color:var(--muted);font-size:0.9rem">${note}</p>
      <p class="kicker" style="margin-top:1.1rem">Install</p>
      ${renderCodeBlock({ code: install, label: "curl", lang: "bash" })}
      <p class="kicker" style="margin-top:1.1rem">From source</p>
      ${renderCodeBlock({ code: SOURCE, label: "from source", lang: "bash" })}
      <p class="kicker" style="margin-top:1.1rem">Verify</p>
      ${renderCodeBlock({ code: VERIFY, label: "check", lang: "bash" })}
      <p class="kicker" style="margin-top:1.1rem">Remove</p>
      ${renderCodeBlock({ code: remove, label: "uninstall", lang: "bash" })}
      <p class="kicker" style="margin-top:1.1rem">First program</p>
      ${renderCodeBlock({ code: FIRST, label: "hello", lang: "bash" })}
    </div>
  `;
  root.querySelectorAll("[data-os]").forEach((btn) => {
    btn.addEventListener("click", () => { os = btn.getAttribute("data-os"); paint(); });
  });
}
paint();
