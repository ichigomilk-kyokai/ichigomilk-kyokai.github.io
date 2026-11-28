#!/usr/bin/env python3
"""tools/pages/*.html と共通ヘッダー・フッターを組み合わせて フォルダ直下にHTMLを書き出します。
ヘッダーやページ内容を変えたら:  python3 tools/build.py
"""
import html, os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
head = open(os.path.join(HERE, "_head.html"), encoding="utf-8").read()
foot = open(os.path.join(HERE, "_foot.html"), encoding="utf-8").read()
for name in sorted(os.listdir(os.path.join(HERE, "pages"))):
    src = open(os.path.join(HERE, "pages", name), encoding="utf-8").read()
    meta_raw, body = src.split("\n---\n", 1)
    meta = {}
    for line in meta_raw.splitlines():
        k, _, v = line.partition(":")
        meta[k.strip()] = v.strip()
    scripts = "\n".join('<script src="{}" defer></script>'.format(s.strip()) for s in meta.get("scripts", "").split(",") if s.strip())
    if meta.get("noindex"):
        scripts = '<meta name="robots" content="noindex, nofollow">\n' + scripts
    page = (head.replace("{{TITLE}}", html.escape(meta["title"])).replace("{{DESC}}", html.escape(meta["desc"]))
            .replace("{{SCRIPTS}}", scripts)) + body.rstrip() + "\n" + foot
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(page)
    print("built", name)
