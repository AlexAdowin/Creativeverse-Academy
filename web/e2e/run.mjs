// Serves web/out and plays every journey in Firefox, two at a time.
// Usage: npm run build && npm run e2e [-- name ...]
import { spawn } from "node:child_process";
import { createReadStream, existsSync, readdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url)), out = process.env.E2E_OUT ?? path.join(here, "../out");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
const wanted = process.argv.slice(2);
const names = readdirSync(here).filter((f) => f.endsWith(".journey.mjs")).map((f) => f.replace(".journey.mjs", ""))
  .filter((n) => wanted.length === 0 || wanted.includes(n));
if (names.length === 0) throw new Error(`No journey named ${wanted.join(", ")}`);
if (!process.env.E2E_BASE && !existsSync(out)) throw new Error("web/out is missing: run npm run build first");

const server = createServer((request, response) => {
  let file = path.join(out, decodeURIComponent(new URL(request.url, "http://local").pathname));
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!file.startsWith(out) || !existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(response);
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const E2E_BASE = process.env.E2E_BASE ?? `http://127.0.0.1:${server.address().port}`;

let failed = 0;
const play = (name) => new Promise((done) => {
  let log = "";
  const child = spawn(process.execPath, [path.join(here, `${name}.journey.mjs`)], { env: { ...process.env, E2E_BASE }, timeout: 120_000 });
  child.stdout.on("data", (d) => (log += d));
  child.stderr.on("data", (d) => (log += d));
  child.on("close", (code) => {
    const checks = log.split("\n").filter((l) => l.startsWith("ok  ")).length;
    if (code !== 0) failed++;
    console.log(code === 0 ? `ok    ${name}: ${checks} checks` : `FAIL  ${name}\n${log.split("\n").filter((l) => !l.startsWith("ok  ")).join("\n")}`);
    done();
  });
});
const queue = [...names];
await Promise.all([0, 1].map(async () => { while (queue.length) await play(queue.shift()); }));
server.close();
process.exitCode = failed ? 1 : 0;
