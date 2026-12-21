#!/usr/bin/env node
// Tiny static preview server. No dependencies.
//   node tools/serve.mjs                       → http://localhost:8080/
//   node tools/serve.mjs --base /lightweight/  → http://localhost:8080/lightweight/  (mimics a GitHub Pages project site)
//   node tools/serve.mjs --dir dist --port 4000
import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { ROOT } from "./manifest.mjs";

const arg = (name, dflt) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : dflt; };
const port = Number(arg("--port", 8080));
let base = arg("--base", "/");
if (!base.startsWith("/")) base = "/" + base;
if (!base.endsWith("/")) base += "/";
const dir = path.resolve(ROOT, arg("--dir", "."));

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".gif": "image/gif", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json", ".md": "text/markdown; charset=utf-8" };

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (base !== "/" && (url === "/" || url === base.slice(0, -1))) { res.writeHead(302, { Location: base }); return res.end(); }
  if (!url.startsWith(base)) { res.writeHead(404); return res.end("Not under base path " + base); }
  let file = path.join(dir, url.slice(base.length));
  if (!file.startsWith(dir)) { res.writeHead(403); return res.end(); }
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!existsSync(file)) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Serving ${path.relative(process.cwd(), dir) || "."} at http://localhost:${port}${base}`));
