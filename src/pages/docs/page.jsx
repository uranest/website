import Ura, { refresh, withBase } from "ura";

function Docs() {
  return (
    <exec
      call={() => {
        history.replaceState({}, "", withBase("/docs/start/intro"));
        refresh();
      }}
    />
  );
}

export default {
  page: Docs,
  title: "Introduction",
};
