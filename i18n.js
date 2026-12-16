// Languages: English (built in), French, Spanish, Italian.
// UI strings: t("English text", {vars}) looks the English text up in I18N[LANG] (l10n/<lang>.js) and falls back to English.
// Plurals: tp(n, "{n} stop", "{n} stops") picks the form with the language's plural rules (French: 0 and 1 are singular).
// Course content (lessons, questions, hard answers, diagrams) is patched in by l10n/<lang>/content.js through L10N.apply():
// every translated item carries a hash of the English it was made from, so an English text that changes later shows in
// English until it is translated again, instead of showing a translation that no longer matches.
(function(){
  const SUP = ["en", "fr", "es", "it"];
  const NAMES = { en: "English", fr: "Français", es: "Español", it: "Italiano" };
  const FLAGS = { en: "🇬🇧", fr: "🇫🇷", es: "🇪🇸", it: "🇮🇹" };
  const SPEECH = { en: "en-US", fr: "fr-FR", es: "es-ES", it: "it-IT" };
  let L = null;
  try { const m = location.search.match(/[?&]lang=(\w\w)/); if (m && SUP.includes(m[1])) { L = m[1]; localStorage.setItem("dd.lang", L); } } catch (e) {}
  if (!L) try { L = localStorage.getItem("dd.lang"); } catch (e) {}
  if (!SUP.includes(L)) L = (navigator.languages || [navigator.language || "en"]).map(x => String(x).slice(0, 2).toLowerCase()).find(x => SUP.includes(x)) || "en";
  window.LANG = L;
  document.documentElement.lang = L;
  window.I18N = window.I18N || {};
  const PR = (() => { try { return new Intl.PluralRules(L); } catch (e) { return { select: n => n === 1 ? "one" : "other" }; } })();
  const fill = (s, v) => v ? String(s).replace(/\{(\w+)\}/g, (m, k) => v[k] !== undefined ? v[k] : m) : s;
  window.t = (s, v) => { const d = I18N[L]; const r = d && Object.prototype.hasOwnProperty.call(d, s) && d[s] != null ? d[s] : s; return fill(r, v); };
  window.tp = (n, one, other, v) => window.t(PR.select(n) === "one" ? one : other, Object.assign({ n }, v || {}));
  /* decimals: 12.5 → "12,5" in French, Spanish and Italian */
  window.num = x => L === "en" ? String(x) : String(x).replace(".", ",");
  window.Lang = {
    cur: L, list: SUP, names: NAMES, flags: FLAGS,
    speech: () => SPEECH[L],
    set(l) { if (!SUP.includes(l) || l === L) return; try { localStorage.setItem("dd.lang", l); } catch (e) {} location.reload(); }
  };

  /* ---------- course content ---------- */
  // FNV-1a over the English text: L10N.hash("…") must match the h the translation was built from
  const hash = s => { let h = 0x811c9dc5; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
  const D = { ch: {}, co: {}, hard: {}, figs: {}, desc: {}, labs: {} };
  const ok = (x, en) => x && x.h === hash(JSON.stringify(en));
  window.L10N = {
    hash, data: D,
    add(kind, key, val) { D[kind][key] = Object.assign(D[kind][key] || {}, val); },
    /* called by index.html once every content file has loaded */
    apply() {
      if (L === "en") return;
      const crs = { aida2: [window.CHAPTERS, window.COURSE], aida3: [window.CHAPTERS3, window.COURSE3] };
      Object.entries(crs).forEach(([k, [CH, CO]]) => {
        const tc = D.ch[k] || {}, to = D.co[k] || {}, th = D.hard[k] || {}, H = (window.HARD || {})[k] || {};
        (CH || []).forEach(ch => {
          const x = tc[ch.id];
          if (x) {
            ["title", "tldr", "src"].forEach(f => { if (x[f] && ok(x[f], ch[f])) ch[f] = x[f].v; });
            ["numbers", "points", "traps"].forEach(f => (ch[f] || []).forEach((it, i) => { const y = (x[f] || [])[i]; if (ok(y, it)) ch[f][i] = y.v; }));
            ch.qs.forEach((q, i) => {
              const y = (x.qs || [])[i];
              q.en = q.q;
              if (!ok(y, [q.q, q.a, q.e || ""])) return;
              q.q = y.v.q; q.a = y.v.a; if (y.v.e != null) q.e = y.v.e;
              const hh = (th[ch.id] || [])[i], hs = (H[ch.id] || [])[i];
              if (hh && hs && ok(hh, hs)) H[ch.id][i] = hh.v; else if (H[ch.id]) H[ch.id][i] = null;
            });
          }
        });
        Object.entries(CO || {}).forEach(([cid, parts]) => {
          const x = to[cid] || [];
          parts.forEach((p, i) => { const y = x[i]; if (ok(y, [p.t, p.sum, p.body])) Object.assign(p, y.v); });
        });
      });
      Object.entries(D.figs).forEach(([id, y]) => { const f = (window.FIGS || {})[id]; if (f && ok(y, [f.t, f.c])) { f.t = y.v.t; f.c = y.v.c; if (y.v.s) f.s = y.v.s; } });
      Object.entries(D.labs).forEach(([id, y]) => { const f = (window.IFIGS || {})[id]; if (f && ok(y, [f.t, f.c])) { f.t = y.v.t; f.c = y.v.c; } });
      Object.entries(D.desc).forEach(([id, y]) => { const f = (window.FIGDESC || {}); if (f[id] && ok(y, f[id])) f[id] = y.v; });
    }
  };
  if (L !== "en") {
    document.write('<script src="l10n/' + L + '.js"><\/script>');
  }
  /* the translated course content and glossary: written after the English content files (see index.html) */
  window.L10N.load = () => { if (L !== "en") document.write('<script src="l10n/' + L + '/content.js"><\/script><script src="l10n/' + L + '/glossary.js"><\/script>'); };
})();
