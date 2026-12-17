#!/usr/bin/env node
// Builds l10n/<lang>/open.js from l10n/<lang>/src/open.json for the open exam questions in open.js.
//   node scripts/l10n-open.js            -> builds fr, es, it and checks each translation
// JSON shape: { "<id>": { "q": "...", "k": ["...", ...] } }, same number of points as the English.
// Each question carries the hash of the English it was translated from, so a changed English
// question shows in English until its translation is updated (re-run after editing the JSON).
const fs = require("fs"), path = require("path"), vm = require("vm");
const R = path.dirname(__dirname);
const ctx = { window: {}, document: { addEventListener() {}, write() {}, documentElement: {} }, location: { search: "" }, navigator: { languages: ["en"] }, localStorage: { getItem() { return null; }, setItem() {} }, Intl };
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(R, "i18n.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(R, "open.js"), "utf8"), ctx);
const OQ = ctx.OPENQ, Open = ctx.Open, all = Object.values(OQ).flat();
const ids = new Set(); let bad = 0;
all.forEach(q => { if (ids.has(q.id)) { console.log("duplicate id", q.id); bad = 1; } ids.add(q.id); if (q.n > q.k.length) { console.log(q.id, "asks for more points than it accepts"); bad = 1; } });
for (const lang of ["fr", "es", "it"]) {
  const src = path.join(R, "l10n", lang, "src", "open.json");
  if (!fs.existsSync(src)) { console.log(lang, "no source"); bad = 1; continue; }
  const T = JSON.parse(fs.readFileSync(src, "utf8")), out = [];
  for (const q of all) {
    const v = T[q.id];
    if (!v) { console.log(lang, q.id, "missing"); bad = 1; continue; }
    if (!v.q || !Array.isArray(v.k) || v.k.length !== q.k.length) { console.log(lang, q.id, "point count differs", (v.k || []).length, "vs", q.k.length); bad = 1; continue; }
    out.push("Open.tr(" + JSON.stringify(q.id) + "," + JSON.stringify({ h: Open.hash(q), v: { q: v.q, k: v.k } }) + ");");
  }
  Object.keys(T).forEach(id => { if (!ids.has(id)) console.log(lang, id, "unused (no English question)"); });
  fs.writeFileSync(path.join(R, "l10n", lang, "open.js"), "// Open exam questions in this language, built by: node scripts/l10n-open.js\n// Source: l10n/" + lang + "/src/open.json. Each question carries the hash of the English it translates.\n" + out.join("\n") + "\n");
  console.log(lang, out.length, "questions");
}
console.log(all.length, "English questions");
process.exit(bad);
