import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const REPOS = [
  { name: "ura", kind: "compiler" },
  { name: "core", kind: "library" },
  { name: "cstd", kind: "library" },
  { name: "json", kind: "library" },
  { name: "http", kind: "library" },
  { name: "term", kind: "library" },
  { name: "db", kind: "library" },
  { name: "sqlite", kind: "library" },
  { name: "postgres", kind: "library" },
  { name: "clickhouse", kind: "library" },
  { name: "orm", kind: "library" },
  { name: "csv", kind: "library" },
  { name: "mongo", kind: "library" },
  { name: "docker", kind: "library" },
  { name: "graphics", kind: "library" },
  { name: "vulkan", kind: "library" },
  { name: "opencl", kind: "library" },
  { name: "cuda", kind: "library" },
  { name: "gpu", kind: "library" },
  { name: "ai", kind: "library" },
  { name: "llama", kind: "library" },
  { name: "llvm", kind: "library" },
  { name: "test", kind: "library" },
  { name: "agent", kind: "guides" },
];

function gh(apiPath) {
  const text = execFileSync("gh", ["api", apiPath], { encoding: "utf8" });
  return JSON.parse(text);
}

function versionTag(name) {
  return /^[0-9]+(?:\.[0-9]+)*$/.test(name);
}

function newer(a, b) {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);
  const n = Math.max(left.length, right.length);
  for (let i = 0; i < n; i++) {
    const av = left[i] || 0;
    const bv = right[i] || 0;
    if (av !== bv) return av > bv;
  }
  return false;
}

function newestTag(tags) {
  let best = "";
  for (const tag of tags) {
    if (!versionTag(tag.name)) continue;
    if (!best || newer(tag.name, best)) best = tag.name;
  }
  return best;
}

function day(iso) {
  return iso ? iso.slice(0, 10) : "";
}

function firstLine(message) {
  return String(message || "").split("\n")[0];
}

const versions = [];
const history = [];

for (const repo of REPOS) {
  const tags = gh(`repos/uranest/${repo.name}/tags?per_page=100`);
  const tag = newestTag(tags);
  const tagged = tags.find((item) => item.name === tag);
  const commits = gh(`repos/uranest/${repo.name}/commits?sha=main&per_page=12`);
  const head = commits[0];
  versions.push({
    name: repo.name,
    kind: repo.kind,
    tag: tag || "main",
    commit: tagged ? tagged.commit.sha.slice(0, 7) : head.sha.slice(0, 7),
    head: head.sha.slice(0, 7),
    date: day(head.commit.committer.date),
    repo: `https://github.com/uranest/${repo.name}`,
  });
  history.push({
    name: repo.name,
    kind: repo.kind,
    repo: `https://github.com/uranest/${repo.name}`,
    commits: commits.map((item) => ({
      sha: item.sha.slice(0, 7),
      date: day(item.commit.committer.date),
      message: firstLine(item.commit.message),
      url: item.html_url,
    })),
  });
  const commit = tagged ? tagged.commit.sha.slice(0, 7) : head.sha.slice(0, 7);
  console.log(`${repo.name} ${tag || "main"} ${commit} ${head.sha.slice(0, 7)}`);
}

const out = `export type VersionRow = {
  name: string;
  kind: string;
  tag: string;
  commit: string;
  head: string;
  date: string;
  repo: string;
};

export type HistoryCommit = {
  sha: string;
  date: string;
  message: string;
  url: string;
};

export type HistoryRepo = {
  name: string;
  kind: string;
  repo: string;
  commits: HistoryCommit[];
};

export const VERSIONS: VersionRow[] = ${JSON.stringify(versions, null, 2)};

export const HISTORY: HistoryRepo[] = ${JSON.stringify(history, null, 2)};

export const HISTORY_AT = ${JSON.stringify(new Date().toISOString().slice(0, 10))};
`;

fs.writeFileSync(path.join(root, "src/services/history-data.ts"), out);
console.log("wrote src/services/history-data.ts");
