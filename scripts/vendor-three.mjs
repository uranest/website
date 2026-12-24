import * as esbuild from "esbuild";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

await esbuild.build({
  entryPoints: [path.join(root, "src/vendor/three-entry.js")],
  bundle: true,
  format: "esm",
  platform: "browser",
  outfile: path.join(root, "src/vendor/three.js"),
});

console.log("wrote src/vendor/three.js");
