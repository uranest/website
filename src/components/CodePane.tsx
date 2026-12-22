import Ura, { State } from "ura";
import {
  EditorState,
  EditorView,
  defaultKeymap,
  drawSelection,
  history,
  historyKeymap,
  keymap,
} from "@/vendor/codemirror.js";
import { bashLanguage, plainLanguage, uraHighlighting, uraLanguage } from "@/services/ura-lang.js";

function views() {
  return (window.__uraCm ||= new Map());
}

function plain(text) {
  return String(text || "").replace(/\u001b\[[0-9;]*m/g, "");
}

function dropDeadViews() {
  for (const [id, view] of views()) {
    if (!document.body.contains(view.dom)) {
      view.destroy();
      views().delete(id);
    }
  }
}

function mountEditor(id, opts) {
  dropDeadViews();
  const host = document.querySelector(`[data-pane="${id}"]`);
  if (!host) return;
  let view = views().get(id);
  if (view && !host.contains(view.dom)) {
    view.destroy();
    views().delete(id);
    view = null;
  }
  const lang = opts.lang === "bash" ? bashLanguage : opts.lang === "text" ? plainLanguage : uraLanguage;
  if (!view) {
    host.replaceChildren();
    view = new EditorView({
      parent: host,
      state: EditorState.create({
        doc: opts.code,
        extensions: [
          lang,
          uraHighlighting,
          history(),
          drawSelection(),
          keymap.of([...defaultKeymap, ...historyKeymap]),
          EditorState.tabSize.of(4),
          EditorView.editable.of(opts.editable),
          EditorState.readOnly.of(!opts.editable),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) opts.onChange(update.state.doc.toString());
          }),
        ],
      }),
    });
    views().set(id, view);
    return;
  }
  const now = view.state.doc.toString();
  if (now !== opts.code) {
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: opts.code },
    });
  }
}

export default function CodePane(props) {
  const seed = (props.files && props.files.length
    ? props.files
    : [{ file: props.label || "example.ura", code: props.code || "" }]
  ).map((file) => ({ file: file.file, code: file.code }));
  const [drafts] = State(seed);
  const [tab, setTab] = State(seed[0].file);
  const [pane] = State({ id: `cm-${Math.random().toString(36).slice(2)}` });
  const [copied, setCopied] = State(false);
  const [copiedOut, setCopiedOut] = State(false);
  const [out, setOut] = State(plain(props.output || ""));
  const [kind, setKind] = State("");
  const [busy, setBusy] = State(false);
  const lang = props.lang || "ura";
  const editable = lang === "ura";
  const runnable = props.run !== false && lang === "ura";
  const showOut = lang === "ura" && (runnable || !!plain(props.output || ""));
  const host = typeof location !== "undefined" ? location.hostname : "";
  const canRun = runnable && !host.endsWith("github.io");
  const files = () => drafts();

  const current = () => files().find((file) => file.file === tab()) || files()[0];

  const copy = async () => {
    try {
      const view = views().get(pane().id);
      await navigator.clipboard.writeText(view ? view.state.doc.toString() : current().code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };

  const copyOut = async () => {
    try {
      await navigator.clipboard.writeText(plain(out()));
      setCopiedOut(true);
      setTimeout(() => setCopiedOut(false), 1200);
    } catch {
      /* ignore */
    }
  };

  const run = async () => {
    if (!runnable || busy()) return;
    const view = views().get(pane().id);
    if (view) current().code = view.state.doc.toString();
    setBusy(true);
    setKind("");
    setOut("Running…");
    try {
      const payload = {
        files: Object.fromEntries(files().map((file) => [file.file, file.code])),
        entry: files()[0].file,
      };
      const res = await fetch("/api/run", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const type = res.headers.get("content-type") || "";
      if (type.includes("application/json")) {
        const data = await res.json();
        const raw = data.output || [data.stdout, data.stderr].filter(Boolean).join("");
        const text = plain(raw) || (data.ok ? "(no output)" : "Run failed.");
        setOut(text);
        if (!data.ok) setKind("err");
      } else {
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let acc = "";
        setOut("");
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += dec.decode(value, { stream: true });
          setOut(plain(acc));
        }
        acc += dec.decode();
        setOut(plain(acc) || "(no output)");
      }
    } catch {
      setKind("err");
      setOut("Runner is not available.");
    }
    setBusy(false);
  };

  return (
    <div className={showOut ? "code-mount code-split" : "code-mount"}>
      <div className="code-block" data-ide={editable ? "" : null}>
        <header className="has-tabs">
          <div className="file-tabs" role="tablist">
            <ura-loop on={files()}>
              {(file) => (
                <button
                  type="button"
                  className={file.file === tab() ? "file-tab is-on" : "file-tab"}
                  onclick={() => {
                    if (file.file === tab()) return;
                    const view = views().get(pane().id);
                    if (view) current().code = view.state.doc.toString();
                    setTab(file.file);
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
        <div className="play-code cm-host" data-pane={pane().id} />
        <exec
          call={() => {
            mountEditor(pane().id, {
              code: current().code,
              lang,
              editable,
              onChange: (text) => {
                current().code = text;
              },
            });
          }}
        />
      </div>
      <ura-if cond={showOut}>
        <div className="term-block">
          <header>
            <span>stdout</span>
            <button type="button" className="btn copy-btn" onclick={copyOut}>{copiedOut() ? "Copied" : "Copy"}</button>
          </header>
          <pre className="out-block" data-kind={kind() || null}>{out()}</pre>
        </div>
      </ura-if>
    </div>
  );
}
