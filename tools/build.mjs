#!/usr/bin/env node
// Copies only the publishable files into dist/. The site needs no compile step;
// this just keeps tools/docs out of the deployed folder.
//   node tools/build.mjs            → dist/ (warns about missing art)
//   node tools/build.mjs --release  → runs the release art check first, stops if it fails
import { cpSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { ROOT } from "./manifest.mjs";

const release = process.argv.includes("--release");
const check = spawnSync(process.execPath, [path.join(ROOT, "tools/check-assets.mjs"), ...(release ? ["--release"] : [])], { stdio: "inherit" });
if (check.status !== 0) process.exit(check.status);

const out = path.join(ROOT, "dist");
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const p of ["index.html", "favicon.svg", ".nojekyll", "css", "js", "public"]) {
  if (existsSync(path.join(ROOT, p))) cpSync(path.join(ROOT, p), path.join(out, p), { recursive: true, filter: s => !s.endsWith(".gitkeep") });
}
console.log("Built dist/ — preview it with: node tools/serve.mjs --dir dist --base /<repo>/");
