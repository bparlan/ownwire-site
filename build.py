"""Writes the pages in public/ from src/. Run after every change to src/: python3 build.py

src/texts/<language>.json holds all texts, src/page.html and src/privacy.html the layout.
"""
import json
import re
from html import escape
from pathlib import Path

ROOT = Path(__file__).parent
SITE = "https://ownwire.app"
LANGS = {code: json.loads((ROOT / f"src/texts/{code}.json").read_text("utf-8")) for code in ("en", "tr", "el")}
LABEL = {"en": ("EN", "English"), "tr": ("TR", "Türkçe"), "el": ("EL", "Ελληνικά")}
NAME = '<span class="name"><b>own</b>wire</span>'
MAIL = '<a href="mailto:hello@ownwire.app">hello@ownwire.app</a>'


def rich(text):
    return text.replace("{name}", NAME).replace("{mail}", MAIL)


def switch(current, page):
    links = "".join(
        f'<a href="{LANGS[c]["html"]["url"]}{page}" lang="{c}" hreflang="{c}" aria-label="{LABEL[c][1]}"'
        + (' aria-current="page"' if c == current else "")
        + f">{LABEL[c][0]}</a>"
        for c in LANGS
    )
    return f'<nav class="langs" aria-label="{LANGS[current]["html"]["langs"]}">{links}</nav>'


def alternates(page):
    rows = [(c, LANGS[c]["html"]["url"]) for c in LANGS] + [("x-default", "/")]
    return "\n".join(f'<link rel="alternate" hreflang="{c}" href="{SITE}{url}{page}">' for c, url in rows)


def render(template, values):
    out = re.sub(r"\{\{(\w+)\}\}", lambda m: values[m[1]], (ROOT / "src" / template).read_text("utf-8"))
    assert not re.search(r"\{[a-z]\w*\}(?![^<]*</script>)", out), "a placeholder is left"
    return out


for code, texts in LANGS.items():
    t = texts["html"]
    draft = t["draft_text"].replace("{/f}", "</button>")
    for n in "123":
        draft = draft.replace(f"{{f{n}}}", f'<button type="button" class="flag" data-why="{escape(t["f" + n])}">')
    faq = "\n".join(
        f'    <details name="faq"{" open" if n == 1 else ""}><summary>{t[f"q{n}"]}</summary><p>{t[f"a{n}"]}</p></details>'
        for n in range(1, 6)
    )
    values = {k: rich(v) for k, v in t.items() if isinstance(v, str)} | {
        "draft_text": draft,
        "faq": faq,
        "symbols": (ROOT / "src/symbols.svg").read_text("utf-8").strip(),
        "switch": switch(code, ""),
        "switch_p": switch(code, "privacy.html"),
        "alternates": alternates(""),
        "alternates_p": alternates("privacy.html"),
        "p_body": "\n".join((f"<h2>{h}</h2>\n" if h else "") + f"<p>{rich(p)}</p>" for h, p in t["p_body"]),
        "app": json.dumps(texts["app"], ensure_ascii=False).replace("<", "\\u003c"),
    }
    folder = ROOT / "public" / t["url"].strip("/")
    folder.mkdir(exist_ok=True)
    (folder / "index.html").write_text(render("page.html", values), "utf-8")
    (folder / "privacy.html").write_text(render("privacy.html", values), "utf-8")

urls = [t["html"]["url"] + page for page in ("", "privacy.html") for t in LANGS.values()]
(ROOT / "public/sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{SITE}{u}</loc></url>\n" for u in urls)
    + "</urlset>\n",
    "utf-8",
)
print("Wrote", ", ".join(urls))
