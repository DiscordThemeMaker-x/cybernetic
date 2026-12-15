#!/usr/bin/env node
/* embed-fonts.mjs: makes CYBERNETIC.offline.theme.css, the theme with its fonts inside it, so Discord does not ask Google for them
   at every start. The fonts are Rajdhani, Exo 2, Inter and JetBrains Mono (what the theme's @import lists).

   Usage:   node embed-fonts.mjs [path\to\CYBERNETIC.theme.css] [--out file] [--subsets latin,cyrillic] [--help]
   Needs:   Node 18 or newer (nothing to install) and an internet connection only while it runs.
   Result:  <name>.offline.theme.css next to the original. The original is never changed.

   What it does: it asks Google for the same style sheet the theme imports (as a current Chrome, so that the answer is split into
   small files by alphabet), keeps the alphabets you want (default: latin and cyrillic, which is English and Bulgarian), downloads those
   font files and writes them into @font-face rules as base64, in place of the @import line. A font with a variable weight (Exo 2, Inter,
   JetBrains Mono) is stored once, not once per weight. The file grows by roughly 300 to 500 KB.

   Nothing else in the theme is touched. If the file has no Google @import (already embedded), it says so and writes nothing. */

import { readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
export const DEFAULT_SUBSETS = ["latin", "cyrillic"];
const IMPORT_RE = /@import\s+url\(\s*(["']?)(https:\/\/fonts\.googleapis\.com\/css2?\?[^)"']+)\1\s*\)\s*;?/gi;
const MAX_PARALLEL = 4;
const TIMEOUT_MS = 30000;

function unquote(s) { return String(s || "").trim().replace(/^(["'])(.*)\1$/, "$2"); }
function decl(body, name) {
  const m = new RegExp("(?:^|[;{\\s])" + name + "\\s*:\\s*([^;]+)", "i").exec(body);
  return m ? m[1].trim() : "";
}
/* the url of the woff2 file in a "src:" list (the first url() if none says woff2) */
function pickUrl(src) {
  let first = "", found = "", m;
  const re = /url\(\s*(["']?)([^'")\s]+)\1\s*\)\s*(?:format\(\s*["']?([\w-]+)["']?\s*\))?/gi;
  while ((m = re.exec(src || ""))) {
    if (!first) first = m[2];
    if (!found && m[3] && m[3].toLowerCase() === "woff2") found = m[2];
  }
  return found || first;
}

/* every @font-face block of a Google Fonts style sheet: { subset (the /* name *\/ comment before it), family, style, weight, range, url } */
export function parseFontFaces(css) {
  const faces = [], re = /(?:\/\*\s*([A-Za-z0-9 _-]+?)\s*\*\/\s*)?@font-face\s*\{([^}]*)\}/g;
  let m;
  while ((m = re.exec(String(css || "")))) {
    const body = m[2], family = unquote(decl(body, "font-family")), url = pickUrl(decl(body, "src"));
    if (!family || !url) continue;
    faces.push({ subset: (m[1] || "").trim(), family: family, style: decl(body, "font-style") || "normal", weight: decl(body, "font-weight") || "400", range: decl(body, "unicode-range"), url: url });
  }
  return faces;
}

/* the same file for several weights means a variable font: one rule with a weight range instead of one rule per weight */
export function mergeFaces(faces) {
  const groups = new Map();
  faces.forEach(function (f) {
    const key = [f.family, f.style, f.subset, f.url, f.range].join("|");
    let g = groups.get(key);
    if (!g) { g = { family: f.family, style: f.style, subset: f.subset, url: f.url, range: f.range, weights: [] }; groups.set(key, g); }
    String(f.weight).split(/\s+/).map(Number).filter(Number.isFinite).forEach(function (w) { g.weights.push(w); });
  });
  return Array.from(groups.values()).map(function (g) {
    const lo = Math.min.apply(null, g.weights), hi = Math.max.apply(null, g.weights);
    g.weight = !g.weights.length ? "400" : lo === hi ? String(lo) : lo + " " + hi;
    return g;
  });
}

function fontFaceRule(g, bytes) {
  return '/* ' + g.family + (g.subset ? ' · ' + g.subset : '') + ' */\n@font-face{font-family:"' + g.family + '";font-style:' + g.style + ';font-weight:' + g.weight +
    ';font-display:swap;src:url(data:font/woff2;base64,' + bytes.toString("base64") + ') format("woff2")' + (g.range ? ';unicode-range:' + g.range : '') + '}';
}

async function getBytes(fetchFn, url, what) {
  let res;
  try { res = await fetchFn(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(TIMEOUT_MS) }); }
  catch (e) { throw new Error("Could not reach " + what + " (" + (e && e.message || e) + "). Check the internet connection and try again."); }
  if (!res.ok) throw new Error(what + " answered " + res.status + (res.statusText ? " " + res.statusText : "") + ".");
  return Buffer.from(await res.arrayBuffer());
}

async function pool(items, limit, work) {
  const out = new Array(items.length);
  let next = 0;
  async function lane() { while (next < items.length) { const i = next++; out[i] = await work(items[i], i); } }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, lane));
  return out;
}

/* css: the text of the theme. Returns { css, stats }. With no Google @import the text is returned as it is and stats.imports is 0. */
export async function embedFonts(opts) {
  const css = String(opts.css), fetchFn = opts.fetchFn || globalThis.fetch, log = opts.log || function () {};
  const subsets = (opts.subsets && opts.subsets.length ? opts.subsets : DEFAULT_SUBSETS).map(function (s) { return String(s).trim().toLowerCase(); }).filter(Boolean);
  const imports = Array.from(css.matchAll(IMPORT_RE));
  if (!imports.length) return { css: css, stats: { imports: 0 } };
  if (typeof fetchFn !== "function") throw new Error("This Node has no fetch(): install Node 18 or newer.");

  const blocks = [], stats = { imports: imports.length, faces: 0, files: 0, fileBytes: 0, families: [], subsets: subsets, skipped: 0 };
  for (const im of imports) {
    log("Asking Google for the style sheet…");
    const text = (await getBytes(fetchFn, im[2], "Google Fonts")).toString("utf8");
    const all = parseFontFaces(text);
    if (!all.length) throw new Error("Google's answer has no @font-face rules (the address in the theme may have changed).");
    const kept = all.filter(function (f) { return !f.subset || subsets.indexOf(f.subset.toLowerCase()) !== -1; });
    stats.skipped += all.length - kept.length;
    if (!kept.length) throw new Error("None of the alphabets you asked for (" + subsets.join(", ") + ") is in Google's answer. It offers: " + Array.from(new Set(all.map(function (f) { return f.subset || "(unnamed)"; }))).join(", ") + ".");
    const groups = mergeFaces(kept), urls = Array.from(new Set(groups.map(function (g) { return g.url; })));
    log("Downloading " + urls.length + " font files…");
    const bytes = new Map();
    await pool(urls, MAX_PARALLEL, async function (u) {
      const b = await getBytes(fetchFn, u, "the font file " + u.split("/").pop());
      if (b.length < 1000 || b.toString("latin1", 0, 4) !== "wOF2") throw new Error("The font file " + u.split("/").pop() + " is not a woff2 file (" + b.length + " bytes).");
      bytes.set(u, b);
    });
    blocks.push(groups.map(function (g) {
      if (stats.families.indexOf(g.family) === -1) stats.families.push(g.family);
      return fontFaceRule(g, bytes.get(g.url));
    }).join("\n"));
    stats.faces += groups.length; stats.files += urls.length;
    urls.forEach(function (u) { stats.fileBytes += bytes.get(u).length; });
  }
  let n = 0;
  const head = "/* fonts embedded by embed-fonts.mjs (" + stats.families.join(", ") + "; alphabets: " + subsets.join(", ") + "). The font files are inside this file, so there is no request to Google at start. */\n";
  const out = css.replace(IMPORT_RE, function () { return (n === 0 ? head : "") + blocks[n++] + "\n"; });
  stats.bytes = Buffer.byteLength(out, "utf8");
  return { css: out, stats: stats };
}

export function defaultOut(input) {
  const d = path.dirname(input), b = path.basename(input), m = /^(.*)\.theme\.css$/i.exec(b);
  return path.join(d, m ? m[1] + ".offline.theme.css" : b.replace(/(\.css)?$/i, ".offline.css"));
}

function kb(n) { return Math.round(n / 1024) + " KB"; }
const HELP = "Usage: node embed-fonts.mjs [path\\to\\CYBERNETIC.theme.css] [--out file] [--subsets latin,cyrillic]\n" +
  "Makes CYBERNETIC.offline.theme.css (the theme with Rajdhani, Exo 2, Inter and JetBrains Mono inside it). Needs Node 18+ and internet while it runs.\n" +
  "  --out file        where to write (default: next to the original, <name>.offline.theme.css)\n" +
  "  --subsets a,b,c   alphabets to keep (default: latin,cyrillic). Others: latin-ext, cyrillic-ext, greek, vietnamese, devanagari. More alphabets = a bigger file.\n";

/* the command line. io = { log, fetchFn } (the test hooks). Returns the exit code. */
export async function main(argv, io) {
  io = io || {};
  const log = io.log || console.log;
  let input = "", out = "", subsets = DEFAULT_SUBSETS.slice(), i, a;
  for (i = 0; i < argv.length; i++) {
    a = argv[i];
    if (a === "--help" || a === "-h") { log(HELP); return 0; }
    else if (a === "--out" || a === "-o") out = argv[++i] || "";
    else if (a === "--subsets") subsets = String(argv[++i] || "").split(",");
    else if (a.charAt(0) === "-") { log("Unknown option " + a + "\n" + HELP); return 2; }
    else if (!input) input = a;
    else { log("Only one file can be given.\n" + HELP); return 2; }
  }
  input = input || "CYBERNETIC.theme.css";
  out = out || defaultOut(input);
  if (path.resolve(out) === path.resolve(input)) { log("The output file is the same as the input: the original is never overwritten. Use --out."); return 2; }
  let css;
  try { css = await readFile(input, "utf8"); } catch (e) { log("Cannot read " + input + ": " + (e && e.message || e)); return 1; }
  let r;
  try { r = await embedFonts({ css: css, subsets: subsets, fetchFn: io.fetchFn, log: log }); }
  catch (e) { log("Failed: " + (e && e.message || e) + "\nNothing was written."); return 1; }
  if (!r.stats.imports) { log("No Google Fonts @import in " + input + ": the fonts are already embedded, or the theme does not use them. Nothing was written."); return 0; }
  const tmp = out + ".part";
  try { await writeFile(tmp, r.css, "utf8"); await rename(tmp, out); }
  catch (e) { log("Cannot write " + out + ": " + (e && e.message || e)); return 1; }
  log("Written: " + out + "  (" + kb(Buffer.byteLength(css, "utf8")) + " -> " + kb(r.stats.bytes) + ")");
  log(r.stats.faces + " @font-face rules from " + r.stats.files + " font files (" + kb(r.stats.fileBytes) + "): " + r.stats.families.join(", ") + "; alphabets " + r.stats.subsets.join(", ") + ".");
  log("Next: in Discord's Themes settings turn the original CYBERNETIC off and this file on (only one of the two), then press Ctrl+R.");
  log("If the text then shows in a plain system font, Discord blocked fonts inside a file: turn the original back on.");
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main(process.argv.slice(2)).then(function (code) { process.exitCode = code; });
}
