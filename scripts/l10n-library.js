#!/usr/bin/env node
// Builds l10n/<lang>/library.js from l10n/<lang>/src/library.json for the Library articles in library.js.
//   node scripts/l10n-library.js           -> builds fr, es, it and checks each translation
// Each article gets the hash of the English it was translated from, so a changed English article
// shows in English until its translation is updated (re-run after editing the JSON).
const fs = require("fs"), path = require("path"), vm = require("vm");
const R = path.dirname(__dirname);
const ctx = { window: {}, document: { addEventListener() {}, write() {}, documentElement: {} }, location: { search: "" }, navigator: { languages: ["en"] }, localStorage: { getItem() { return null; }, setItem() {} }, Intl };
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(R, "i18n.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(R, "library.js"), "utf8"), ctx);
const Lib = ctx.Lib, refs = s => (String(s).match(/\{\d+\}/g) || []).sort().join(",");
let bad = 0;
for (const lang of ["fr", "es", "it"]) {
  const src = path.join(R, "l10n", lang, "src", "library.json");
  if (!fs.existsSync(src)) { console.log(lang, "no source"); continue; }
  const T = JSON.parse(fs.readFileSync(src, "utf8")), out = [];
  for (const a of Lib.articles) {
    const v = T[a.id], en = Lib.en(a.id);
    if (!v) { console.log(lang, a.id, "missing"); bad = 1; continue; }
    const pr = (x, y, w) => { if (refs(x) !== refs(y)) { console.log(lang, a.id, w, "source markers differ:", refs(x), "vs", refs(y)); bad = 1; } };
    pr(en.tl, v.tl, "tl");
    if (v.s.length !== en.s.length) { console.log(lang, a.id, "section count differs"); bad = 1; }
    en.s.forEach((x, i) => { const y = v.s[i] || { p: [] }; if (y.p.length !== x.p.length) { console.log(lang, a.id, "s" + i, "paragraph count differs"); bad = 1; } x.p.forEach((p, k) => pr(p, y.p[k] || "", "s" + i + "p" + k)); });
    if ((v.tr || []).length !== en.tr.length) { console.log(lang, a.id, "button count differs"); bad = 1; }
    out.push("Lib.tr(" + JSON.stringify(a.id) + "," + JSON.stringify({ h: Lib.hash(a.id), v }) + ");");
  }
  fs.writeFileSync(path.join(R, "l10n", lang, "library.js"), "// Library articles in this language, built by: node scripts/l10n-library.js\n// Source: l10n/" + lang + "/src/library.json. Each article carries the hash of the English it translates.\n" + out.join("\n") + "\n");
  console.log(lang, out.length, "articles");
}
process.exit(bad);
