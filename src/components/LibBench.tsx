import Ura, { State } from "ura";
import CodePane from "@/components/CodePane.js";
import { libBenchOf } from "@/services/lib-benches.js";


function placePill() {

  const row = document.querySelector(".chapter-tabs");
  const pill = row && (row.querySelector(".chapter-pill") as HTMLElement | null);
  const on = row && (row.querySelector(".chapter-tab.is-on") as HTMLElement | null);
  if (!row || !pill || !on) return;
  pill.style.width = on.offsetWidth + "px";
  pill.style.height = on.offsetHeight + "px";
  pill.style.transform = "translate(" + on.offsetLeft + "px, " + on.offsetTop + "px)";
}

function sample(item) {
  if (!item || !item.code) return null;
  const run = item.run !== false;
  return (
    <CodePane
      key={item.id}
      files={item.files}
      code={item.code}
      label={item.label}
      lang={item.lang || "ura"}
      run={run}
      output={item.lang === "bash" || item.lang === "text" ? undefined : item.output}
    />
  );
}

export default function LibBench(props) {
  const bench = libBenchOf(props.slug);
  const parts = bench ? bench.parts : [];
  const first = parts[0] ? parts[0].id : "";
  const [pick, setPick] = State(first);
  const id = pick() || first;
  const part = parts.find((item) => item.id === id) || parts[0];

  return (
    <div className="chapter-bench">
      <div className="chapter-tabs" role="tablist" aria-label={props.title || "Library"}>
        <span className="chapter-pill" aria-hidden="true"></span>
        <ura-loop on={parts}>
          {(item) => (
            <button
              type="button"
              role="tab"
              className={id === item.id ? "chapter-tab is-on" : "chapter-tab"}
              aria-selected={id === item.id ? "true" : "false"}
              onclick={() => setPick(item.id)}
            >
              {item.title}
            </button>
          )}
        </ura-loop>
      </div>
      <div className="chapter-body" key={id}>
        {sample(part)}
      </div>
      <exec call={() => placePill()} />
    </div>
  );
}
