#!/usr/bin/env node
// Art check for I Lost My Soul to a Lightweight.
//   node tools/check-assets.mjs            preview mode: reports, only fails on mis-cased files
//   node tools/check-assets.mjs --release  release mode: also fails on any missing required file
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { ROOT, loadManifest, EXPECTED_KEYS } from "./manifest.mjs";

const release = process.argv.includes("--release");
const C = process.stdout.isTTY
  ? { r: s => `\x1b[31m${s}\x1b[0m`, g: s => `\x1b[32m${s}\x1b[0m`, y: s => `\x1b[33m${s}\x1b[0m`, d: s => `\x1b[2m${s}\x1b[0m` }
  : { r: s => s, g: s => s, y: s => s, d: s => s };

const art = loadManifest();
const problems = { missing: [], miscased: [], badFormat: [], warn: [] };

// ---- manifest sanity ----
const keys = art.characters.map(c => c.key);
for (const k of EXPECTED_KEYS) if (!keys.includes(k)) problems.warn.push(`Manifest has no character with key ${k}`);
for (const c of art.characters) {
  if (!c.entrance.endsWith(`${c.key}_FIRST_APPEARANCE.webp`)) problems.warn.push(`${c.key}: entrance path doesn't follow {KEY}_FIRST_APPEARANCE.webp`);
  if (!c.talking.endsWith(`${c.key}_TALKING.webp`)) problems.warn.push(`${c.key}: talking path doesn't follow {KEY}_TALKING.webp`);
  for (const f of ["entranceAlt", "talkingAlt", "name", "bio"]) if (!c[f]) problems.warn.push(`${c.key}: empty ${f}`);
}

// ---- what the site uses ----
const required = new Map(); // relPath -> label
art.characters.forEach(c => { required.set(c.entrance, `${c.key} first appearance`); required.set(c.talking, `${c.key} talking still`); });
required.set(art.hero.src, "Hero (Abby first appearance)");
required.set(art.shimmy.still, "Shimmy default still");
required.set(art.shimmy.webp, "Abby shimmy loop (SLOW, animated WebP)");
const optional = new Map([[art.shimmy.gif, "Abby shimmy GIF fallback"]]);

function dirListing(rel) {
  const abs = path.join(ROOT, rel);
  return existsSync(abs) ? readdirSync(abs) : [];
}

// Exact-case existence check that works even on case-insensitive filesystems.
function locate(rel) {
  const dir = path.posix.dirname(rel), base = path.posix.basename(rel);
  const names = dirListing(dir);
  if (names.includes(base)) return { ok: true };
  const near = names.find(n => n.toLowerCase() === base.toLowerCase());
  return near ? { ok: false, miscased: path.posix.join(dir, near) } : { ok: false };
}

// Minimal header reads: format, size, animation flag.
function inspect(rel) {
  const buf = readFileSync(path.join(ROOT, rel));
  if (rel.endsWith(".webp")) {
    if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") return { error: "not a WebP file" };
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
      const animated = !!(buf[20] & 0x02);
      const w = 1 + buf.readUIntLE(24, 3), h = 1 + buf.readUIntLE(27, 3);
      return { w, h, animated };
    }
    if (chunk === "VP8 ") return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff, animated: false };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1, animated: false };
    }
    return { error: "unrecognised WebP chunk" };
  }
  if (rel.endsWith(".gif")) {
    if (!buf.toString("ascii", 0, 3).startsWith("GIF")) return { error: "not a GIF file" };
    return { w: buf.readUInt16LE(6), h: buf.readUInt16LE(8), animated: null };
  }
  return {};
}

const is169 = ({ w, h }) => w && h && Math.abs(w / h - 16 / 9) < 0.02;

console.log(`\nArt check — ${release ? "RELEASE" : "preview"} mode\n`);
let found = 0;
function check(rel, label, isRequired) {
  const r = locate(rel);
  if (r.ok) {
    found++;
    const info = inspect(rel);
    let note = info.w ? C.d(` ${info.w}×${info.h}${info.animated ? " animated" : ""}`) : "";
    if (info.error) problems.badFormat.push(`${rel}: ${info.error}`);
    if (rel === art.shimmy.webp && info.animated === false) problems.warn.push(`${rel} is a still WebP; the shimmy loop should be animated`);
    if ((rel === art.shimmy.webp || rel === art.shimmy.gif || rel === art.shimmy.still) && info.w && !is169(info)) problems.warn.push(`${rel} is ${info.w}×${info.h}, not 16:9 — the shimmy slot will letterbox`);
    console.log(`  ${C.g("✔")} ${rel}${note}`);
  } else if (r.miscased) {
    problems.miscased.push(`${rel}  ←  found as ${r.miscased}`);
    console.log(`  ${C.r("✖ MIS-CASED")} ${rel}  ${C.d("(found " + r.miscased + ")")}`);
  } else if (isRequired) {
    problems.missing.push(`${rel}  (${label})`);
    console.log(`  ${release ? C.r("✖ missing") : C.y("· missing")} ${rel}  ${C.d(label)}`);
  } else {
    console.log(`  ${C.d("· optional, not present")} ${rel}`);
  }
}
[...required].forEach(([rel, label]) => check(rel, label, true));
[...optional].forEach(([rel, label]) => check(rel, label, false));

// Files sitting in art folders that the site never uses (e.g. the older fast loop).
const used = new Set([...required.keys(), ...optional.keys()].map(p => p.toLowerCase()));
for (const dir of ["public/art/entrances", "public/art/talking", "public/art/abby"]) {
  for (const n of dirListing(dir)) {
    if (n.startsWith(".")) continue;
    const rel = `${dir}/${n}`;
    if (!used.has(rel.toLowerCase()) && statSync(path.join(ROOT, rel)).isFile()) problems.warn.push(`Unused file in art folder: ${rel}`);
  }
}

const total = required.size;
console.log(`\n${found}/${total + optional.size} files present (${total} required).`);
if (problems.warn.length) { console.log(C.y("\nWarnings:")); problems.warn.forEach(w => console.log("  - " + w)); }
if (problems.badFormat.length) { console.log(C.r("\nBad files:")); problems.badFormat.forEach(w => console.log("  - " + w)); }
if (problems.miscased.length) { console.log(C.r("\nMis-cased (works on some machines, breaks on GitHub Pages):")); problems.miscased.forEach(w => console.log("  - " + w)); }
if (problems.missing.length && release) { console.log(C.r("\nMissing required art:")); problems.missing.forEach(w => console.log("  - " + w)); }

const fail = problems.miscased.length || problems.badFormat.length || (release && problems.missing.length);
if (fail) { console.log(C.r("\nArt check FAILED.\n")); process.exit(1); }
console.log(problems.missing.length ? C.y(`\nOK for preview — ${problems.missing.length} file(s) will show placeholders.\n`) : C.g("\nAll art present.\n"));
