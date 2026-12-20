// Makes plugin/core.css, the file that the CYBERNETIC settings plugin downloads when it updates itself.
//
//   node tools/make-capsule.mjs            builds plugin/core.css from plugin/CyberneticSettings.plugin.js
//   node tools/make-capsule.mjs --check    only compares: exits with 1 when plugin/core.css is not what this plugin file gives
//   node tools/make-capsule.mjs <plugin file> <output file>
//
// The plugin file holds the core (the function createCyberneticSettings, the panel and everything else the plugin does) and, after it, the runner that
// starts it. The core is cut out at the line /*CYBERNETIC-CORE-END*/, written as base64 in pieces into custom properties of one rule, and given its size and
// SHA-256 sum. Discord's page cannot fetch() a file from GitHub, but it can load a style sheet, and that is what the plugin does with this one: it reads the
// properties, checks size, sum and version, and only then starts the code (see "The plugin updates itself" in the plugin file).
// Run it whenever the core changes, and push plugin/core.css together with the two plugin files.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const check = args.includes("--check");
const files = args.filter((a) => !a.startsWith("--"));
const src = resolve(files[0] || `${root}/plugin/CyberneticSettings.plugin.js`);
const dest = resolve(files[1] || `${root}/plugin/core.css`);

const START = "function createCyberneticSettings(host) {";
const END = "/*CYBERNETIC-CORE-END*/";
const PART = 60000;                              // characters of base64 in one custom property

function fail(text) {
  console.error("make-capsule: " + text);
  process.exit(1);
}

const file = readFileSync(src, "utf8");
if (file.split(START).length !== 2) fail(`"${START}" must be in ${src} exactly once`);
if (file.split(END).length !== 2) fail(`"${END}" must be in ${src} exactly once`);
const a = file.indexOf(START);
const b = file.indexOf(END);
if (b < a) fail("the end of the core comes before its start");
const core = file.slice(a, b);

const version = /var VERSION = "(\d+\.\d+\.\d+)";/.exec(core);
const api = /var API = (\d+);/.exec(file);
if (!version) fail("no version in the core");
if (!api) fail("no API number in the runner");

const bytes = Buffer.from(core, "utf8");
const b64 = bytes.toString("base64");
const parts = [];
for (let i = 0; i < b64.length; i += PART) parts.push(b64.slice(i, i + PART));
const sha = createHash("sha256").update(bytes).digest("hex");

const props = [
  `--cyb-core-version: "${version[1]}"`,
  `--cyb-core-host: "${api[1]}"`,
  `--cyb-core-bytes: "${bytes.length}"`,
  `--cyb-core-sha256: "${sha}"`,
  `--cyb-core-parts: "${parts.length}"`,
  ...parts.map((p, i) => `--cyb-core-${i}: "${p}"`),
];

const css = `/* CYBERNETIC plugin core ${version[1]}
   This is not a theme. It is the code of the CYBERNETIC settings plugin, kept as the text of a style sheet, because a style sheet is the one kind of
   file that Discord lets the page load from here (a plain request is refused). The plugin reads it only when the file of the theme says that there
   is a newer plugin: it checks the size and the SHA-256 sum of the code, and then runs it in place of the old core, with no restart. It styles nothing:
   do not add it to Online Themes. Made by tools/make-capsule.mjs from plugin/CyberneticSettings.plugin.js. */
.cybernetic-core-capsule {
  ${props.join(";\n  ")};
}
`;

if (check) {
  const have = existsSync(dest) ? readFileSync(dest, "utf8") : null;
  if (have !== css) fail(`${dest} is not what ${src} gives (core ${version[1]}); run: node tools/make-capsule.mjs`);
  console.log(`ok: ${dest} is core ${version[1]}, ${bytes.length} bytes, sha256 ${sha.slice(0, 16)}…`);
} else {
  writeFileSync(dest, css);
  console.log(`wrote ${dest}: core ${version[1]}, ${bytes.length} bytes in ${parts.length} parts, sha256 ${sha.slice(0, 16)}…`);
}
