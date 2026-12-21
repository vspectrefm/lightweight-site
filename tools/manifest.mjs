// Loads js/art-manifest.js (a browser script) into Node without a bundler.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function loadManifest() {
  const src = readFileSync(path.join(ROOT, "js/art-manifest.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(src, sandbox, { filename: "js/art-manifest.js" });
  return sandbox.window.LW_ART;
}

export const EXPECTED_KEYS = ["ABBY","LUCY","BEA","DELILAH","JEZEBEL","CAIN","BATHSHEBA","LAZARUS","LEGION","MAMI","LIVVY","NIA"];
