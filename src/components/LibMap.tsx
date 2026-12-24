import Ura from "ura";
import { MAP_EDGES, MAP_NODES } from "@/services/lib-map.js";
import { FILTERS, libById } from "@/services/libraries.js";
import { bootLibMap } from "@/services/motion.js";

export default function LibMap(props: {
  filter: string;
  onOpen: (id: string) => void;
  onFilter: (id: string) => void;
}) {
  const filter = props.filter || "all";
  return (
    <div className="lib-map" data-lib-map>
      <div className="lib-filters" role="tablist" aria-label="Library filters">
        <span className="lib-pill" aria-hidden="true"></span>
        <ura-loop on={FILTERS}>
          {(item) => (
            <button
              type="button"
              role="tab"
              className={filter === item.id ? "lib-filter is-on" : "lib-filter"}
              aria-selected={filter === item.id ? "true" : "false"}
              onclick={() => props.onFilter(item.id)}
            >
              {item.label}
            </button>
          )}
        </ura-loop>
      </div>
      <div className="lib-map-stage">
        <svg className="lib-map-svg" aria-hidden="true">
          <circle className="lib-map-ring" data-ring="1"></circle>
          <circle className="lib-map-ring" data-ring="2"></circle>
          <circle className="lib-map-ring" data-ring="3"></circle>
          <ura-loop on={MAP_EDGES}>
            {(edge) => <line className="lib-map-edge" data-from={edge.from} data-to={edge.to}></line>}
          </ura-loop>
        </svg>
        <ura-loop on={MAP_NODES}>
          {(node) => {
            const lib = libById(node.id);
            const dim = filter !== "all" && node.group !== filter && node.id !== "ura";
            return (
              <button
                type="button"
                className={
                  (node.ring === 0 ? "lib-map-node is-core" : "lib-map-node") + (dim ? " is-dim" : "")
                }
                data-node={node.id}
                data-ring={String(node.ring)}
                aria-label={lib ? lib.name : node.id}
                onclick={() => props.onOpen(node.id)}
              >
                <span>{lib ? lib.name : node.id}</span>
              </button>
            );
          }}
        </ura-loop>
      </div>
      <div className="lib-map-list">
        <ura-loop on={MAP_NODES}>
          {(node) => {
            const lib = libById(node.id);
            const dim = filter !== "all" && node.group !== filter && node.id !== "ura";
            return (
              <button
                type="button"
                className={dim ? "lib-map-chip is-dim" : "lib-map-chip"}
                onclick={() => props.onOpen(node.id)}
              >
                {lib ? lib.name : node.id}
              </button>
            );
          }}
        </ura-loop>
      </div>
      <exec call={() => bootLibMap()} />
    </div>
  );
}
