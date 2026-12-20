import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../..");
const meta = JSON.parse(fs.readFileSync(path.join(root, "content/examples.json"), "utf8"));

function findUra() {
  if (process.env.URA) return process.env.URA;
  const candidates = [
    path.resolve(root, "../../bin/ura"),
    path.resolve(root, "../../../bin/ura"),
    path.join(process.env.HOME || "", ".local/bin/ura"),
  ];
  return candidates.find((p) => fs.existsSync(p));
}

const ura = findUra();
if (!ura) {
  console.error("ura binary not found. Set URA=/path/to/ura");
  process.exit(1);
}

const tmp = path.join(root, ".tmp-examples");
fs.mkdirSync(tmp, { recursive: true });

let failed = 0;
for (const item of meta) {
  const src = path.join(root, "content/examples", `${item.file}.ura`);
  const expected = fs.readFileSync(path.join(root, "content/examples", `${item.file}.out`), "utf8");
  const work = path.join(tmp, item.file);
  fs.mkdirSync(work, { recursive: true });
  const main = path.join(work, "main.ura");
  fs.copyFileSync(src, main);

  if (item.skipRun) {
    const built = spawnSync(ura, ["main.ura"], { cwd: work, encoding: "utf8" });
    if (built.status !== 0) {
      console.error(`FAIL ${item.file}: compile exit ${built.status}`);
      console.error(built.stderr || built.stdout);
      failed++;
    } else {
      console.log(`ok compile ${item.file}`);
    }
    continue;
  }

  const r = spawnSync(ura, ["run", "main.ura"], { cwd: work, encoding: "utf8" });
  if (r.status !== 0) {
    console.error(`FAIL ${item.file}: ura exit ${r.status}`);
    console.error(r.stderr || r.stdout);
    failed++;
    continue;
  }
  const got = (r.stdout || "").replace(/\r/g, "");
  const want = expected.replace(/\r/g, "");
  if (got !== want && got !== want.replace(/\n$/, "") + "\n" && got.replace(/\n$/, "") !== want.replace(/\n$/, "")) {
    console.error(`FAIL ${item.file}: output mismatch`);
    console.error("--- want ---\n" + want);
    console.error("--- got ---\n" + got);
    failed++;
  } else {
    console.log(`ok ${item.file}`);
  }
}

fs.rmSync(tmp, { recursive: true, force: true });
process.exit(failed ? 1 : 0);
