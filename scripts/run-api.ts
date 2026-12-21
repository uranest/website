import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import type http from "node:http";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const maxBytes = 32 * 1024;
const timeoutMs = 20000;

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

function send(res: http.ServerResponse, status: number, body: unknown) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  res.end(JSON.stringify(body));
}

function readBody(req: http.IncomingMessage) {
  return new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = [];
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

function runUra(args: string[], cwd: string, onChunk?: (chunk: string) => void) {
  return new Promise<{ status: number | null; stdout: string; stderr: string; output: string; timedOut: boolean }>((resolve) => {
    const child = spawn(ura, args, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    let output = "";
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);
    child.stdout.on("data", (d) => {
      const chunk = String(d);
      stdout += chunk;
      output += chunk;
      onChunk?.(chunk);
    });
    child.stderr.on("data", (d) => {
      const chunk = String(d);
      stderr += chunk;
      output += chunk;
      onChunk?.(chunk);
    });
    child.on("close", (status) => {
      clearTimeout(timer);
      resolve({ status, stdout, stderr, output, timedOut });
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      const message = String(err.message || err);
      onChunk?.(message);
      resolve({ status: 1, stdout: "", stderr: message, output: message, timedOut: false });
    });
  });
}

export function handleHealth(_req: http.IncomingMessage, res: http.ServerResponse) {
  const version = uraVersion();
  send(res, 200, { ok: Boolean(version), ura: version, note: version || "ura not found" });
}

export async function handleRun(req: http.IncomingMessage, res: http.ServerResponse) {
  let payload: any;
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
  res.writeHead(200, {
    "content-type": "text/plain; charset=utf-8",
    "cache-control": "no-store",
    "x-accel-buffering": "no",
  });
  try {
    const result = serverish
      ? await runUra([runFile], work, (chunk) => res.write(chunk))
      : await runUra(["run", runFile], work, (chunk) => res.write(chunk));
    if (result.timedOut) res.write("\nStopped after 20 seconds.\n");
    res.end();
  } catch (err) {
    res.write(String((err as Error).message || err));
    res.end();
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}
