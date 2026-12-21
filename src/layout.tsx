import Ura, { getCurrentRoute } from "ura";
import Shell from "@/components/Shell.js";
import { applySeo } from "@/services/seo.js";

export default function Layout(props: { children?: unknown }, children: unknown) {
  const path = getCurrentRoute();
  applySeo(path);
  const rail = path === "/" || path === "/home";
  return <Shell rail={rail}>{children}</Shell>;
}
