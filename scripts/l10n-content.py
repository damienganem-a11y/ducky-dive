#!/usr/bin/env python3
"""Course content translations.
  export  : write the English content as JSON packets to l10n/en/ (one file per course/kind/chapter), to translate
  build   : read l10n/<lang>/src/*.json (same shape as the English packets, text translated) and write l10n/<lang>/content.js,
            each item stamped with the hash of the English it was translated from (see i18n.js: L10N.hash)
  status  : how much of each language is translated and still matches the English
Packets: ch-<course>-<chapter>.json {title,tldr,src,numbers,points,traps,qs:[{q,a,e}],hard:[[...4]]}
         co-<course>-<chapter>.json [{t,sum,body}]   figs.json {id:{t,c}}  labs.json {id:{t,c}}  desc.json {id:text}"""
import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ["fr", "es", "it"]

def english():
    js = r"""global.window={};global.document={addEventListener(){},createElement(){return{}}};
for (const f of ["data.js","data3.js","course.js","course3.js","hard.js","desc.js"]) require(process.argv[1]+"/"+f);
let figs={},labs={};
try{require(process.argv[1]+"/figs.js");require(process.argv[1]+"/figs2.js");}catch(e){}
for(const [k,v] of Object.entries(window.FIGS||{})) figs[k]={t:v.t,c:v.c};
for(const [k,v] of Object.entries(window.IFIGS||{})) labs[k]={t:v.t,c:v.c};
console.log(JSON.stringify({ch:{aida2:window.CHAPTERS,aida3:window.CHAPTERS3},co:{aida2:window.COURSE,aida3:window.COURSE3},hard:window.HARD,desc:window.FIGDESC,figs,labs}));"""
    out = subprocess.run(["node", "-e", js, ROOT], capture_output=True, text=True, check=True).stdout
    return json.loads(out)

def jsjson(x):  # JSON.stringify
    return json.dumps(x, ensure_ascii=False, separators=(",", ":"))
def h(x):  # L10N.hash(JSON.stringify(x)): FNV-1a over UTF-16 code units, base 36
    s = jsjson(x); v = 0x811c9dc5
    b = s.encode("utf-16-le")
    for i in range(0, len(b), 2):
        v ^= b[i] | (b[i+1] << 8); v = (v * 0x01000193) & 0xffffffff
    d = "0123456789abcdefghijklmnopqrstuvwxyz"; r = ""
    while True:
        r = d[v % 36] + r; v //= 36
        if not v: break
    return r

NB = re.compile(r"(?<=\S) ([;:!?»])")
def typo(lang, x):
    """French typography: no-break space before ; : ! ? » and after «, so they never start a line"""
    if lang != "fr": return x
    if isinstance(x, str): return NB.sub("\u00a0\\1", x).replace("« ", "«\u00a0")
    if isinstance(x, list): return [typo(lang, y) for y in x]
    if isinstance(x, dict): return {k: typo(lang, v) for k, v in x.items()}
    return x

def packets(E):
    P = {}
    for k, CH in E["ch"].items():
        H = E["hard"].get(k, {})
        for c in CH:
            P[f"ch-{k}-{c['id']}"] = {"title": c["title"], "tldr": c["tldr"], "src": c["src"], "numbers": c["numbers"], "points": c["points"], "traps": c["traps"],
                "qs": [{"q": q["q"], "a": q["a"], "e": q.get("e", "")} for q in c["qs"]], "hard": H.get(c["id"], [])}
    for k, CO in E["co"].items():
        for cid, parts in CO.items():
            P[f"co-{k}-{cid}"] = [{"t": p["t"], "sum": p["sum"], "body": p["body"]} for p in parts]
    P["figs"] = E["figs"]; P["labs"] = E["labs"]; P["desc"] = E["desc"]
    return P

def export():
    d = os.path.join(ROOT, "l10n", "en"); os.makedirs(d, exist_ok=True)
    for name, v in packets(english()).items():
        json.dump(v, open(os.path.join(d, name + ".json"), "w"), ensure_ascii=False, indent=1)
    print("exported to", d)

def build(lang, quiet=False):
    E = english(); src = os.path.join(ROOT, "l10n", lang, "src")
    out = {"ch": {}, "co": {}, "hard": {}, "figs": {}, "labs": {}, "desc": {}}
    stats = {"ok": 0, "stale": 0, "todo": 0}
    def put(ok):
        stats["ok" if ok else "stale"] += 1
    for k, CH in E["ch"].items():
        H = E["hard"].get(k, {})
        for c in CH:
            f = os.path.join(src, f"ch-{k}-{c['id']}.json")
            if not os.path.exists(f): stats["todo"] += 1; continue
            T = typo(lang, json.load(open(f))); x = {}
            for fld in ("title", "tldr", "src"):
                if T.get(fld): x[fld] = {"h": h(c[fld]), "v": T[fld]}
            for fld in ("numbers", "points", "traps"):
                x[fld] = [{"h": h(e), "v": t} for e, t in zip(c[fld], T.get(fld, []))]
            qs = []; hd = []
            for i, q in enumerate(c["qs"]):
                tq = T.get("qs", [])[i] if i < len(T.get("qs", [])) else None
                if not tq: qs.append(None); hd.append(None); continue
                if len(tq["a"]) != len(q["a"]): sys.exit(f"{lang} {k}/{c['id']} q{i}: {len(tq['a'])} answers")
                qs.append({"h": h([q["q"], q["a"], q.get("e", "")]), "v": tq})
                th = T.get("hard", [])
                eh = H.get(c["id"], [])
                if i < len(th) and i < len(eh) and th[i] and eh[i]:
                    if th[i][0] != tq["a"][0]: sys.exit(f"{lang} {k}/{c['id']} q{i}: hard[0] must equal the translated correct answer")
                    hd.append({"h": h(eh[i]), "v": th[i]})
                else: hd.append(None)
            x["qs"] = qs
            out["ch"].setdefault(k, {})[c["id"]] = x
            out["hard"].setdefault(k, {})[c["id"]] = hd
    for k, CO in E["co"].items():
        for cid, parts in CO.items():
            f = os.path.join(src, f"co-{k}-{cid}.json")
            if not os.path.exists(f): stats["todo"] += 1; continue
            T = typo(lang, json.load(open(f)))
            out["co"].setdefault(k, {})[cid] = [{"h": h([p["t"], p["sum"], p["body"]]), "v": t} if t else None for p, t in zip(parts, T)]
    for kind in ("figs", "labs", "desc"):
        f = os.path.join(src, kind + ".json")
        if not os.path.exists(f): continue
        T = typo(lang, json.load(open(f)))
        for fid, v in T.items():
            e = E[kind].get(fid)
            if e is None: continue
            out[kind][fid] = {"h": h(e if kind == "desc" else [e["t"], e["c"]]), "v": v}
    js = ["// Course content in this language, built by: python3 scripts/l10n-content.py build " + lang,
          "// Sources: l10n/" + lang + "/src/*.json. Each item carries the hash of the English it translates (stale ones stay English)."]
    for kind in ("ch", "co", "hard"):
        for k, v in out[kind].items(): js.append(f"L10N.add({json.dumps(kind)},{json.dumps(k)},{jsjson(v)});")
    for kind in ("figs", "labs", "desc"):
        for fid, v in out[kind].items(): js.append(f"L10N.add({json.dumps(kind)},{json.dumps(fid)},{jsjson(v)});")
    open(os.path.join(ROOT, "l10n", lang, "content.js"), "w").write("\n".join(js) + "\n")
    if not quiet: print(lang, "built", {k: len(v) for k, v in out.items()})

def status():
    E = english(); P = packets(E)
    for lang in LANGS:
        src = os.path.join(ROOT, "l10n", lang, "src")
        have = [n for n in P if os.path.exists(os.path.join(src, n + ".json"))]
        print(f"{lang}: {len(have)}/{len(P)} packets translated")

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "status"
    if cmd == "export": export()
    elif cmd == "build": [build(l) for l in (sys.argv[2:] or LANGS)]
    elif cmd == "hashcheck":  # compare the Python hash with i18n.js on every English item
        E = english(); items = [c["title"] for CH in E["ch"].values() for c in CH] + [[q["q"], q["a"], q.get("e", "")] for CH in E["ch"].values() for c in CH for q in c["qs"]]
        js = "global.window={};global.document={documentElement:{},write(){}};global.location={search:''};global.localStorage={getItem(){return 'en'}};global.navigator={};require(process.argv[1]+'/i18n.js');const I=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(JSON.stringify(I.map(x=>window.L10N.hash(JSON.stringify(x)))));"
        r = subprocess.run(["node", "-e", js, ROOT], input=json.dumps(items), capture_output=True, text=True, check=True).stdout
        J = json.loads(r); bad = [i for i, (a, b) in enumerate(zip(J, [h(x) for x in items])) if a != b]
        print(len(items), "items,", len(bad), "hash mismatches")
    else: status()
