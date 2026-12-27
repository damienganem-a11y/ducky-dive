#!/usr/bin/env python3
"""Regenerates the precache list in sw.js: every app file the app can show offline.
Run after adding images, figures or voice clips:  python3 scripts/gen-sw.py
(Podcast lessons in audio/*.mp3 are left out: 159 MB.)"""
import os,re,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(R)
files=["./","index.html","manifest.json"]+sorted(f for f in glob.glob("*.js") if f!="sw.js")
files+=sorted(glob.glob("l10n/*.js"))+sorted(glob.glob("l10n/*/content.js"))+sorted(glob.glob("l10n/*/glossary.js"))+sorted(glob.glob("l10n/*/library.js"))+sorted(glob.glob("l10n/*/open.js"))
files+=sorted(glob.glob("icon-*.png"))
for pat in ["img/**/*.webp","img/**/*.png","img/open/*.mp4","fonts/*.css","fonts/*.woff2","audio/fig/*.mp3","audio/voice/*.mp3"]:
    files+=sorted(glob.glob(pat,recursive=True))
s=open("sw.js").read()
s=re.sub(r"const FILES = \[.*?\];","const FILES = "+repr(files).replace("'",'"')+";",s,flags=re.S)
open("sw.js","w").write(s);print(len(files),"files")
