import Ura, { State } from "ura";
import CodePane from "@/components/CodePane.js";
import FactStage from "@/components/FactStage.js";
import { PAGES } from "@/services/site-data.js";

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
      key={item.slug}
      files={item.files}
      code={item.code}
      label={item.label}
      lang={item.lang}
      run={run}
      output={item.lang === "ura" ? item.output : undefined}
    />
  );
}

export default function ChapterBench(props) {
  const parts = props.parts || [];
  const first = parts[0] ? parts[0].slug : "";
  const [pick, setPick] = State(first);
  const slug = pick() || first;
  const part = parts.find((item) => item.slug === slug) || parts[0];
  const page = part ? PAGES.find((item) => item.slug === part.slug) : null;

  return (
    <div className="chapter-bench">
      <div className="chapter-tabs" role="tablist" aria-label={props.title || "Chapter"}>
        <span className="chapter-pill" aria-hidden="true"></span>
        <ura-loop on={parts}>
          {(item) => (
            <button
              type="button"
              role="tab"
              className={slug === item.slug ? "chapter-tab is-on" : "chapter-tab"}
              aria-selected={slug === item.slug ? "true" : "false"}
              onclick={() => setPick(item.slug)}
            >
              {item.title}
            </button>
          )}
        </ura-loop>
      </div>
      <div className="chapter-body" key={slug}>
        <FactStage slug={slug} />
        {sample(page)}
      </div>
      <exec call={() => placePill()} />
    </div>
  );
}
