#!/usr/bin/env python3
"""List every UI string the app translates, and check l10n/<lang>.js for missing or stale keys.
   python3 scripts/l10n-keys.py            -> writes l10n/keys.json and reports missing keys per language
   Keys are the English text itself: tr("…")/t("…"), both forms of tp(n,"…","…"), and the
   breath-training step titles and hints in train.js (translated at display time)."""
import json, re, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIT = r'"((?:[^"\\]|\\.)*)"'
def js_unescape(s): return json.loads('"' + s + '"')
keys = {}
def add(k, where):
    keys.setdefault(k, where)
for f in ["index.html", "train.js", "voice.js", "figs2.js", "library.js", "written.js", "search.js"]:
    s = open(os.path.join(ROOT, f), encoding="utf-8").read()
    for m in re.finditer(r'(?<![\w.$])(?:tr|t)\(' + LIT, s): add(js_unescape(m.group(1)), f)
    for m in re.finditer(r'(?<![\w.$])tp\([^,()]*(?:\([^()]*\))?[^,()]*,\s*' + LIT + r'\s*,\s*' + LIT, s):
        add(js_unescape(m.group(1)), f); add(js_unescape(m.group(2)), f)
    if f == "train.js":
        for m in re.finditer(r'P\("\w+",[^,]+,' + LIT + r',' + LIT + r'\)', s):
            for g in (1, 2):
                v = js_unescape(m.group(g))
                if v and not re.match(r'^(Hold \d+(/\d+)?|Warm-up hold \d+)$', v) and '"+' not in m.group(g): add(v, f)
        for m in re.finditer(r'P\("\w+",[^,]+,[^,"]+\?' + LIT + r':' + LIT + r',[^?]+\?' + LIT + r':' + LIT, s):
            for g in (1, 2, 3, 4): add(js_unescape(m.group(g)), f)
for k in ["English", "French", "Spanish", "Italian"]: add(k, "voice.js")  # tr(LNAME[…])
for k in ["Study", "Paper", "Safety body", "Coaching"]: add(k, "library.js")  # t(KIND[…])
keys = {k: v for k, v in keys.items() if k.strip()}
if os.environ.get("SRC"): import collections; print(collections.Counter(keys.values())); [print(v, "|", k) for k, v in keys.items() if v == os.environ["SRC"]]; sys.exit()
json.dump(sorted(keys), open(os.path.join(ROOT, "l10n", "keys.json"), "w"), ensure_ascii=False, indent=0)
print(len(keys), "keys")
bad = 0
for lang in ["fr", "es", "it"]:
    p = os.path.join(ROOT, "l10n", lang + ".js")
    if not os.path.exists(p): print(lang, "missing file"); bad = 1; continue
    src = open(p, encoding="utf-8").read()
    d = json.loads(src[src.index("{"): src.rindex("}") + 1])
    miss = [k for k in keys if k not in d]
    extra = [k for k in d if k not in keys]
    ph = [k for k in keys if k in d and sorted(re.findall(r"\{\w+\}", k)) != sorted(re.findall(r"\{\w+\}", d[k])) and not (k.startswith("{n}") and "{n}" not in d[k])]
    print(f"{lang}: {len(d)} strings, {len(miss)} missing, {len(extra)} unused, {len(ph)} placeholder mismatches")
    for k in miss[:400]: print("   missing:", k)
    for k in ph: print("   placeholders:", k, "->", d[k])
    if miss or ph: bad = 1
sys.exit(bad)
