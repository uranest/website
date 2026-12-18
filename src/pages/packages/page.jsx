import Ura, { refresh, withBase } from "ura";

function Packages() {
  return (
    <exec
      call={() => {
        history.replaceState({}, "", withBase("/docs/library/core"));
        refresh();
      }}
    />
  );
}

export default {
  page: Packages,
  title: "core — Ura",
};
