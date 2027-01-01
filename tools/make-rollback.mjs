// Makes versions/<line>/: the older releases that "По-стари версии" in the settings panel can go back to.
//
//   node tools/make-rollback.mjs                        from plugin/CyberneticSettings.plugin.js into versions/
//   node tools/make-rollback.mjs --check                only compares: exits with 1 when versions/ is not what this gives
//   node tools/make-rollback.mjs <plugin file> <folder>
//
// The older releases come from the git history (LINES below). versions/<line>/CYBERNETIC.theme.css is the theme of that release, byte for byte;
// versions/<line>/core.css is a package of its plugin, made the same way as plugin/core.css:
//   - a small wrapper numbered x.y.(9000 + M * 100 + m) of the current release for the line M.m, so the runner keeps it over a restart; it keeps
//     the settings that the older code does not know and tells that code that it runs as an older version;
//   - the released code of that line, with a few lines added: the note "you are on an older version" with the button back to the newest one,
//     and without the button that could leave the plugin stuck on an old version.
// Run it with every release (after make-capsule.mjs) and push versions/ together with the rest.

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const check = args.includes("--check");
const files = args.filter((a) => !a.startsWith("--"));
const src = resolve(files[0] || `${root}/plugin/CyberneticSettings.plugin.js`);
const outDir = resolve(files[1] || `${root}/versions`);

// newest first: the commit of the last release of each line and the version its theme says (the same list as BACK in the plugin)
const LINES = [
  { line: "2.7", commit: "b908482", theme: "2.7.1" },
  { line: "2.6", commit: "8e722ef", theme: "2.6.0" },
  { line: "2.5", commit: "3d5fcb5", theme: "2.5.1" },
  { line: "2.4", commit: "0272f98", theme: "2.4.0" },
  { line: "2.3", commit: "193c662", theme: "2.3.0" },
];

const START = "function createCyberneticSettings(host) {";
const END = "/*CYBERNETIC-CORE-END*/";
const ITEMS_HOOK = "GROUPS.forEach(function (g) { g.items.forEach(function (it) { ITEMS.push(it); BY_ID[it.id] = it; }); });";

function fail(text) {
  console.error("make-rollback: " + text);
  process.exit(1);
}
const git = (...a) => execFileSync("git", ["-C", root, ...a], { maxBuffer: 64 * 1024 * 1024 });
function once(text, old, neu, what) {
  const n = text.split(old).length - 1;
  if (n !== 1) fail(`${what}: found ${n} times`);
  return text.replace(old, () => neu);
}
function cut(file, what) {
  const a = file.indexOf(START), b = file.indexOf(END);
  if (a < 0 || b < a) fail(`${what}: no core`);
  return file.slice(a, b);
}
// the settings a core knows and the keys it saves next to them
function describe(core, what) {
  const at = core.indexOf(ITEMS_HOOK);
  if (at < 0) fail(`${what}: the list of settings was not found`);
  const body = core.slice(0, at + ITEMS_HOOK.length) + "\nreturn ITEMS;\n}\nreturn createCyberneticSettings;";
  const items = new Function("window", "document", body)({}, {})({});
  return { items, keys: [...new Set([...core.matchAll(/"(~[a-z]+)"/g)].map((m) => m[1]))] };
}

const current = cut(readFileSync(src, "utf8"), src);
const version = /var VERSION = "(\d+)\.(\d+)\.(\d+)";/.exec(current);
if (!version) fail("no version in the current core");
const [, major, minor] = version;
const now = describe(current, "current");
const pinnedBlock = (() => {
  const a = current.indexOf("  /* CYB-PINNED-BEGIN"), b = current.indexOf("  /* CYB-PINNED-END */\n");
  if (a < 0 || b < a) fail("no CYB-PINNED block in the current core");
  return current.slice(a, b) + "  /* CYB-PINNED-END */\n\n";
})();

// the few lines added to a release that does not have them yet (cores from 2.7 on carry them already)
function patch(core, line) {
  if (core.includes("CYB-PINNED-BEGIN")) return core;
  const w = (s) => `line ${line}: ${s}`;
  let c = core;
  c = once(c, "  function plugStart() {\n", pinnedBlock + "  function plugStart() {\n", w("pinned block"));
  c = once(c, "    if (g && g.live) plugAdoptLive(g.live);\n", "    if (g && g.live) plugAdoptLive(g.live);\n    if (cybPinHello(n)) n = null;\n", w("start"));
  c = once(c, "    body.appendChild(ui.updNote);\n", "    cybPinBanner(body);\n    body.appendChild(ui.updNote);\n", w("classic note"));
  c = once(c, "    [ui.warn, ui.verWarn, ui.updNote, ui.lite].forEach(", "    cybPinBanner(ui.notices);\n    [ui.warn, ui.verWarn, ui.updNote, ui.lite].forEach(", w("new note"));
  c = once(c, "      n.hidden = !(newer || pnew);\n", "      n.hidden = !(newer || pnew) || !!cybPinned();\n", w("update note"));
  c = once(c, '      f.coreBack.hidden = !(pinfo && pinfo.src === "kept");\n', "      f.coreBack.hidden = true;\n", w("the old button"));
  c = once(c, '      if (pinfo) setText(f.core, "Ядро на плъгина: " + (',
    '      if (pinfo) setText(f.core, cybPinned() ? "Ядро на плъгина: " + VERSION + " (върната по-стара версия)." : "Ядро на плъгина: " + (', w("core line"));
  c = once(c, "  function updAny() { return updNewer() || plugOffer(); }\n",
    "  function updAny() {\n    var v = updNewer() || plugOffer();\n    return v && cybPinned() && verCmp(v, upd.s) !== 1 ? \"\" : v;\n  }\n", w("dot"));
  return c;
}

// what runs first in a package: it keeps what the older code does not know and runs that code
function wrapper({ pkg, base, line, keep, values }) {
  return `function createCyberneticSettings(host) {
  "use strict";
  /* CYBERNETIC: the plugin of release ${base}, put back from "По-стари версии". Made by tools/make-rollback.mjs.
     It runs the code of that release (createCyberneticSettingsBase, below) and keeps what that code does not know. */
  var VERSION = "${pkg}";
  var BASE = "${base}", LINE = "${line}";
  var KEEP = ${JSON.stringify(keep)};              /* settings this release does not have: they stay as they were */
  var KEEP_VALUES = ${JSON.stringify(values)};     /* choices this release does not offer: they stay as well */
  var stopped = false, g, rc, core, inst, out = {}, k;

  host = host || {};
  g = Object.create(host);
  function def(name, value) { Object.defineProperty(g, name, { value: value, configurable: true, enumerable: true, writable: true }); }
  function plain(x) { return x === undefined ? x : JSON.parse(JSON.stringify(x)); }
  function stored() {
    var s = null;
    try { s = host.load ? host.load() : null; if (typeof s === "string") s = JSON.parse(s); } catch (e) { s = null; }
    return s && typeof s === "object" ? s : null;
  }
  def("cybPin", { v: LINE });
  def("addThemeLink", undefined);                  /* the link in Online Themes stays on the older theme */
  if (typeof host.save === "function") def("save", function (o) {
    var was, n, p, i;
    if (stopped) return undefined;                 /* nothing left over may write over what the next core saved */
    was = stored();
    if (was && o && typeof o === "object") {
      for (i = 0; i < KEEP.length; i++) { n = KEEP[i]; if (o[n] === undefined && was[n] !== undefined) o[n] = plain(was[n]); }
      for (n in KEEP_VALUES) if (o[n] === undefined && KEEP_VALUES[n].indexOf(was[n]) !== -1) o[n] = was[n];
      if (o["~pin"] && typeof o["~pin"] === "object") { p = plain(o["~pin"]); p.keep = KEEP.concat(Object.keys(KEEP_VALUES)); o["~pin"] = p; }
    }
    return host.save(o);
  });
  rc = host.core;
  if (rc) {
    core = {};
    for (k in rc) core[k] = rc[k];
    core.version = BASE;
    core.info = function () { var i = rc.info ? rc.info() : null, o = {}, n; if (!i) return i; for (n in i) o[n] = i[n]; o.version = BASE; return o; };
    core.forget = function () { return Promise.resolve({ ok: false, why: "off" }); };      /* it could leave the plugin stuck on an old version */
    def("core", core);
  }

  inst = createCyberneticSettingsBase(g);
  for (k in inst) out[k] = inst[k];
  out.version = VERSION;
  out.start = function () { stopped = false; return inst.start(); };
  out.stop = function (opts) { try { inst.stop(opts); } finally { stopped = true; } };
  return out;
}

`;
}

const made = [];                                   // [file, bytes]
const tmp = mkdtempSync(join(tmpdir(), "cyb-rollback-"));
try {
  for (const { line, commit, theme } of LINES) {
    const [lm, ln] = line.split(".").map(Number);
    if (lm > +major || (lm === +major && ln >= +minor)) fail(`line ${line} is not older than the current ${major}.${minor}`);
    const old = cut(git("show", `${commit}:plugin/CyberneticSettings.plugin.js`).toString("utf8"), commit);
    const base = /var VERSION = "(\d+\.\d+\.\d+)";/.exec(old)[1];
    if (!base.startsWith(line + ".")) fail(`${commit} holds plugin ${base}, not line ${line}`);
    const was = describe(old, line);
    const have = new Map(was.items.map((i) => [i.id, i]));
    const keep = [...new Set([...now.items.filter((i) => !have.has(i.id)).map((i) => i.id), ...now.keys.filter((k) => !was.keys.includes(k)), "~pin"])];
    const values = {};
    for (const i of now.items) {
      const o = have.get(i.id);
      if (!o) continue;
      if (o.kind !== i.kind) fail(`${i.id} changed its kind since ${line}: the wrapper must keep it`);
      if (i.kind === "range" && (i.min < o.min || i.max > o.max)) fail(`the range of ${i.id} grew since ${line}: the wrapper must keep it`);
      if (i.kind === "choice") {
        const extra = i.options.map((x) => x.v).filter((v) => !o.options.some((x) => x.v === v));
        if (extra.length) values[i.id] = extra;
      }
    }
    const pkg = `${major}.${minor}.${9000 + lm * 100 + ln}`;
    const text = wrapper({ pkg, base, line, keep, values }) +
      once(patch(old, line), START, "function createCyberneticSettingsBase(host) {", `line ${line}: the name of the core`).trimEnd() + "\n";
    new Function(text + "return createCyberneticSettings;");                                    // it must at least parse
    const fake = join(tmp, `${line}.js`), capsule = join(tmp, `${line}.css`);
    writeFileSync(fake, text + END + "\nvar API = 1;\n");
    execFileSync("node", [join(root, "tools", "make-capsule.mjs"), fake, capsule], { stdio: "pipe" });
    const css = readFileSync(capsule, "utf8").replace("Made by tools/make-capsule.mjs from plugin/CyberneticSettings.plugin.js.",
      `Made by tools/make-rollback.mjs: the plugin of release ${base}, to go back to.`);
    const themeText = git("show", `${commit}:CYBERNETIC.theme.css`);
    if (!themeText.includes(`--cyb-version: "${theme}";`)) fail(`the theme of ${commit} is not ${theme}`);
    made.push([join(outDir, line, "core.css"), Buffer.from(css, "utf8")], [join(outDir, line, "CYBERNETIC.theme.css"), themeText]);
    console.log(`${line}: plugin ${base} as ${pkg}, theme ${theme}, keeps ${keep.length + Object.keys(values).length}, ${Math.round(css.length / 1024)} KB`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

if (check) {
  const wrong = made.filter(([f, b]) => !existsSync(f) || !readFileSync(f).equals(b)).map(([f]) => f);
  if (wrong.length) fail(`not up to date: ${wrong.join(", ")}; run: node tools/make-rollback.mjs`);
  console.log("ok: versions/ is up to date");
} else {
  for (const [f, b] of made) {
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, b);
  }
  console.log(`wrote ${made.length} files into ${outDir}`);
}
