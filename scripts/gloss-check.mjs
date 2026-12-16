// Checks the glossary against the course text in each language: how often each entry would light up,
// and which entries or match words are never found (probably a wrong word in l10n/<lang>/glossary.js).
// Run: python3 scripts/l10n-content.py export && node scripts/gloss-check.mjs [lang…]
import { readFileSync, readdirSync, existsSync } from "node:fs";
import vm from "node:vm";
const load = (files) => { const w = {}; const ctx = vm.createContext({ window: w }); files.forEach(f => vm.runInContext(readFileSync(f, "utf8"), ctx)); return w; };
const strings = (x, out = []) => { if (typeof x === "string") out.push(x.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ")); else if (x && typeof x === "object") Object.values(x).forEach(v => strings(v, out)); return out; };
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ["en", "fr", "es", "it"];
let bad = 0;
for (const L of langs) {
  const w = load(L === "en" ? ["glossary.js"] : ["glossary.js", `l10n/${L}/glossary.js`]);
  const G = L === "en" ? w.GLOSS : w.GLOSS_TR;
  const dir = L === "en" ? "l10n/en" : `l10n/${L}/src`;
  if (!existsSync(dir)) { console.log(`${L}: no ${dir} (run python3 scripts/l10n-content.py export)`); continue; }
  const txt = readdirSync(dir).filter(f => /^(ch|co)-/.test(f)).flatMap(f => strings(JSON.parse(readFileSync(`${dir}/${f}`, "utf8"))));
  const M = w.glossMatcher(G), hits = {}, words = {};
  for (const s of txt) for (const m of s.matchAll(M.re)) { const id = M.id(m[2]); if (!id) continue; hits[id] = (hits[id] || 0) + 1; words[m[2].toLowerCase()] = 1; }
  const miss = Object.keys(w.GLOSS).filter(id => !G[id]);
  const none = Object.keys(G).filter(id => !hits[id]);
  const unused = Object.values(G).flatMap(e => e.m).filter(f => !words[f.toLowerCase()] && !words[f.toLowerCase() + "s"]);
  console.log(`${L}: ${Object.keys(G).length} entries, ${Object.values(hits).reduce((a, b) => a + b, 0)} matches`);
  if (miss.length) { console.log("  not in this language:", miss.join(" ")); }
  if (none.length) { bad++; console.log("  never found:", none.join(" ")); }
  if (unused.length) console.log("  unused words:", unused.join(" | "));
  if (process.env.V) console.log("  ", Object.entries(hits).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ":" + v).join(" "));
}
process.exit(bad ? 1 : 0);
