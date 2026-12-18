import Ura, { State } from "ura";
import { highlightBash } from "../services/highlight.js";

export default function Cmd(props) {
  const [copied, setCopied] = State(false);
  const tokens = highlightBash(props.code);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="cmd">
      <header>
        <span>{props.label}</span>
        <button type="button" className="btn copy-btn" onclick={copy}>{copied() ? "Copied" : "Copy"}</button>
      </header>
      <pre>
        <code>
          <ura-loop on={tokens}>
            {(tok, i) => <span className={tok.cls} key={String(i)}>{tok.text}</span>}
          </ura-loop>
        </code>
      </pre>
    </div>
  );
}
