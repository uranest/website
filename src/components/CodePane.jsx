import Ura, { State } from "ura";
import { highlightBash, highlightUra } from "../services/highlight.js";

function Tokens(props) {
  const tokens = props.lang === "bash" ? highlightBash(props.code) : highlightUra(props.code);
  return (
    <code>
      <ura-loop on={tokens}>
        {(tok, i) => <span className={tok.cls} key={String(i)}>{tok.text}</span>}
      </ura-loop>
    </code>
  );
}

export default function CodePane(props) {
  const files = (props.files && props.files.length
    ? props.files
    : [{ file: props.label || "example.ura", code: props.code || "" }]
  ).map((file) => ({ file: file.file, code: file.code }));
  const [tab, setTab] = State(files[0].file);
  const [swap, setSwap] = State(0);
  const [copied, setCopied] = State(false);
  const [out, setOut] = State(props.output || "");
  const [kind, setKind] = State("");
  const [busy, setBusy] = State(false);
  const runnable = props.lang !== "bash" && props.output != null;
  const canRun = runnable && !location.hostname.endsWith("github.io");

  const current = () => files.find((file) => file.file === tab()) || files[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current().code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };

  const run = async () => {
    if (!runnable || busy()) return;
    setBusy(true);
    setKind("");
    setOut("Running…");
    try {
      const payload = {
        files: Object.fromEntries(files.map((file) => [file.file, file.code])),
        entry: files[0].file,
      };
      const res = await fetch("/api/run", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      const text = [data.stdout, data.stderr].filter(Boolean).join("") || (data.ok ? "(no output)" : "Run failed.");
      setOut(text);
      if (!data.ok) setKind("err");
    } catch {
      setKind("err");
      setOut("Runner is not available.");
    }
    setBusy(false);
  };

  return (
    <div className={runnable ? "code-mount code-split" : "code-mount"}>
      <div className="code-block" data-ide={runnable ? "" : null}>
        <header className="has-tabs">
          <div className="file-tabs" role="tablist">
            <ura-loop on={files}>
              {(file) => (
                <button
                  type="button"
                  className={file.file === tab() ? "file-tab is-on" : "file-tab"}
                  onclick={() => {
                    if (file.file === tab()) return;
                    setTab(file.file);
                    setSwap(swap() + 1);
                  }}
                >
                  {file.file}
                </button>
              )}
            </ura-loop>
          </div>
          <div className="ide-actions">
            <button type="button" className="btn copy-btn" onclick={copy}>{copied() ? "Copied" : "Copy"}</button>
            <ura-if cond={canRun}>
              <button type="button" className="btn btn-primary copy-btn" disabled={busy()} onclick={run}>Run</button>
            </ura-if>
          </div>
        </header>
        <ura-if cond={runnable}>
          <div className={swap() % 2 ? "play-code tab-b" : "play-code tab-a"}>
            <pre className="play-highlight" aria-hidden="true"><Tokens code={current().code} lang="ura" /></pre>
            <textarea
              className="play-editor"
              spellcheck="false"
              value={current().code}
              oninput={(event) => {
                current().code = event.target.value;
              }}
            />
          </div>
        </ura-if>
        <ura-else>
          <pre><Tokens code={current().code} lang={props.lang || "ura"} /></pre>
        </ura-else>
      </div>
      <ura-if cond={runnable}>
        <div className="term-block">
          <header>stdout</header>
          <pre className="out-block" data-kind={kind() || null}>{out()}</pre>
        </div>
      </ura-if>
    </div>
  );
}
