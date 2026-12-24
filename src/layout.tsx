import Ura, { getCurrentRoute } from "ura";
import Shell from "@/components/Shell.js";
import { applySeo } from "@/services/seo.js";

export default function Layout(props: { children?: unknown }, children: unknown) {
  const path = getCurrentRoute();
  applySeo(path);
  const rail = path === "/" || path === "/home";
  if (typeof document !== "undefined" && !globalThis.__URA_SSR__) {
    document.documentElement.classList.toggle("is-home", rail);
  }
  return <Shell rail={rail}>{children}</Shell>;
}
