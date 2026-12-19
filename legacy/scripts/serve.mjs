import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const host = "127.0.0.1";
const port = Number(process.env.PORT || 4321);
const maxBytes = 32 * 1024;
const timeoutMs = 8000;

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".mp4": "video/mp4",
  ".gif": "image/gif",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".ico": "image/x-icon",
};

function findUra() {
  if (process.env.URA && fs.existsSync(process.env.URA)) return process.env.URA;
  const candidates = [
    path.resolve(root, "../ura-lang/bin/ura"),
    path.resolve(root, "../ura/bin/ura"),
  ];
  return candidates.find((p) => fs.existsSync(p)) || "ura";
}

const ura = findUra();

function uraVersion() {
  const r = spawnSync(ura, ["-version"], { encoding: "utf8", timeout: 2000 });
  return (r.stdout || r.stderr || "").trim();
}

function send(res, status, body, type = "application/json; charset=utf-8") {
  const data = typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(status, { "content-type": type, "cache-control": "no-store" });
  res.end(data);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes + 1024) {
        reject(new Error("too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function runUra(args, cwd) {
  return new Promise((resolve) => {
    const child = spawn(ura, args, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);
    child.stdout.on("data", (d) => { stdout += d; });
    child.stderr.on("data", (d) => { stderr += d; });
    child.on("close", (status) => {
      clearTimeout(timer);
      resolve({ status, stdout, stderr, timedOut });
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      resolve({ status: 1, stdout: "", stderr: String(err.message || err), timedOut: false });
    });
  });
}

async function handleRun(req, res) {
  let payload;
  try {
    payload = JSON.parse(await readBody(req));
  } catch {
    send(res, 400, { ok: false, stderr: "Bad request.", note: "Send JSON with a code field." });
    return;
  }
  const files = payload.files && typeof payload.files === "object" ? payload.files : null;
  const entryName = typeof payload.entry === "string" ? payload.entry : "main.ura";
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "ura-play-"));
  let code = typeof payload.code === "string" ? payload.code : "";
  let runFile = "main.ura";

  if (files) {
    const names = Object.keys(files);
    if (!names.length) {
      fs.rmSync(work, { recursive: true, force: true });
      send(res, 400, { ok: false, stderr: "Empty program.", note: "Write a Ura program first." });
      return;
    }
    let total = 0;
    for (const name of names) {
      const base = path.basename(name);
      if (base !== name || !/^[A-Za-z0-9._-]+\.ura$/.test(base) || typeof files[name] !== "string") {
        fs.rmSync(work, { recursive: true, force: true });
        send(res, 400, { ok: false, stderr: "Bad file list.", note: "Send .ura files only." });
        return;
      }
      total += Buffer.byteLength(files[name]);
      fs.writeFileSync(path.join(work, base), files[name]);
    }
    const entry = path.basename(entryName);
    if (!names.includes(entry) || !fs.existsSync(path.join(work, entry))) {
      fs.rmSync(work, { recursive: true, force: true });
      send(res, 400, { ok: false, stderr: "Missing entry file.", note: "Send the entry .ura name." });
      return;
    }
    if (total > maxBytes) {
      fs.rmSync(work, { recursive: true, force: true });
      send(res, 413, { ok: false, stderr: "Program too large.", note: "Keep playground code under 32KB." });
      return;
    }
    code = names.map((name) => files[name]).join("\n");
    runFile = entry;
  } else {
    if (!code.trim()) {
      fs.rmSync(work, { recursive: true, force: true });
      send(res, 400, { ok: false, stderr: "Empty program.", note: "Write a Ura program first." });
      return;
    }
    if (Buffer.byteLength(code) > maxBytes) {
      fs.rmSync(work, { recursive: true, force: true });
      send(res, 413, { ok: false, stderr: "Program too large.", note: "Keep playground code under 32KB." });
      return;
    }
    fs.writeFileSync(path.join(work, "main.ura"), code);
  }

  const serverish = /\.listen\s*\(/.test(code);
  try {
    const result = serverish
      ? await runUra([runFile], work)
      : await runUra(["run", runFile], work);
    if (result.timedOut) {
      send(res, 200, {
        ok: false,
        stdout: result.stdout,
        stderr: result.stderr || "Timed out.",
        note: "Stopped after 8 seconds.",
      });
      return;
    }
    send(res, 200, {
      ok: result.status === 0,
      stdout: result.stdout,
      stderr: result.stderr,
      note: serverish
        ? "Compiled only. The playground does not keep servers running."
        : result.status === 0
          ? "Ran with local ura."
          : "Compiler or program error.",
    });
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}

function safeFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const rel = decoded === "/" ? "/index.html" : decoded;
  const full = path.normalize(path.join(root, rel));
  if (!full.startsWith(root)) return null;
  return full;
}

function spaHash(urlPath) {
  const p = decodeURIComponent((urlPath || "/").split("?")[0]);
  if (p === "/install.html" || p === "/install") return "#install";
  if (p === "/packages.html" || p === "/packages") return "#/packages";
  if (p === "/playground.html" || p === "/playground") return "#/";
  if (p === "/docs" || p === "/docs/" || p === "/docs/index.html") return "#/docs";
  const doc = p.match(/^\/docs\/(.+)\.html$/);
  if (doc && doc[1] !== "index") return "#/docs/" + doc[1];
  return "";
}

const server = http.createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/api/health") {
    const version = uraVersion();
    send(res, 200, { ok: Boolean(version), ura: version, note: version || "ura not found" });
    return;
  }
  if (req.method === "POST" && req.url === "/api/run") {
    await handleRun(req, res);
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, "Method not allowed", "text/plain; charset=utf-8");
    return;
  }
  const hash = spaHash(req.url || "/");
  if (hash) {
    res.writeHead(302, { location: "/" + hash });
    res.end();
    return;
  }
  const file = safeFile(req.url || "/");
  if (!file) {
    send(res, 403, "Forbidden", "text/plain; charset=utf-8");
    return;
  }
  fs.stat(file, (err, st) => {
    const target = !err && st.isDirectory() ? path.join(file, "index.html") : file;
    fs.readFile(target, (readErr, data) => {
      if (readErr) {
        send(res, 404, "Not found", "text/plain; charset=utf-8");
        return;
      }
      const type = mime[path.extname(target)] || "application/octet-stream";
      res.writeHead(200, { "content-type": type });
      res.end(req.method === "HEAD" ? undefined : data);
    });
  });
});

server.listen(port, host, () => {
  console.log(`ura website http://${host}:${port}/`);
  console.log(uraVersion() || `ura not found (${ura})`);
});
