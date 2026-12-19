import * as esbuild from "esbuild";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

await esbuild.build({
  entryPoints: [path.join(root, "src/vendor/codemirror-entry.js")],
  bundle: true,
  format: "esm",
  platform: "browser",
  outfile: path.join(root, "src/vendor/codemirror.js"),
});

console.log("wrote src/vendor/codemirror.js");
