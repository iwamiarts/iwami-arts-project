"""Run from the repository root with python3 tools/check_language_pages.py."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree
import sys
import json

ROOT = Path(__file__).resolve().parents[1]
LANGS = {"en": "en", "ko": "ko", "zh": "zh-Hans"}
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.headings = Counter()
        self.targets = []
        self.alternates = {}
        self.metadata = {}
        self.lang = ""
        self.canonical = ""
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "html":
            self.lang = attrs.get("lang", "")
        if tag in {"title", "h1"}:
            self.headings[tag] += 1
        if tag == "link" and attrs.get("rel") == "alternate":
            self.alternates[attrs.get("hreflang")] = attrs.get("href")
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href", "")
        if tag == "meta":
            self.metadata[attrs.get("name") or attrs.get("property")] = attrs.get("content", "")
        for key in ("href", "src"):
            if attrs.get(key):
                self.targets.append(attrs[key])


def audit():
    errors = []
    tracked = set(dict(json.loads(Path(sys.argv[1]).read_text()))) if len(sys.argv) == 2 else set()
    pages = {}
    sitemap = ElementTree.parse(ROOT / "sitemap.xml")
    names = {urlsplit(loc.text).path.strip("/") or "index.html"
             for loc in sitemap.findall("s:url/s:loc", NS)
             if len(urlsplit(loc.text).path.strip("/").split("/")) == 1}
    for language, code in LANGS.items():
        for name in sorted(names):
            path = ROOT / language / name
            if not path.is_file():
                errors.append(f"{language}/{name}: missing page")
                continue
            page = pages[path] = Page(path)
            if page.lang.lower() not in {code.lower(), "zh-cn" if code == "zh-Hans" else code}:
                errors.append(f"{path.relative_to(ROOT)}: lang={page.lang}")
            if page.headings != Counter(h1=1, title=1):
                errors.append(f"{path.relative_to(ROOT)}: title or h1 count")
            if not all(page.metadata.get(key) for key in ("description", "og:title", "og:image")):
                errors.append(f"{path.relative_to(ROOT)}: missing metadata")
            suffix = "" if name == "index.html" else name
            expected = f"https://iwamiarts.jp/{language}/{suffix}"
            if page.canonical.replace("index.html", "") != expected:
                errors.append(f"{path.relative_to(ROOT)}: canonical")
            for lang, prefix in {"ja":"", "en":"en/", "ko":"ko/", "zh-Hans":"zh/"}.items():
                if (page.alternates.get(lang) or "").replace("index.html", "") != "https://iwamiarts.jp/" + prefix + suffix:
                    errors.append(f"{path.relative_to(ROOT)}: alternate {lang}")
    for path, page in list(pages.items()):
        for target in page.targets:
            u = urlsplit(target)
            if u.scheme or u.netloc:
                continue
            target_path = unquote(u.path)
            dest = path if not target_path else (
                ROOT / target_path.lstrip("/") if target_path.startswith("/") else path.parent / target_path
            ).resolve()
            if dest.is_dir():
                dest /= "index.html"
            if not dest.is_file() and dest.relative_to(ROOT).as_posix() not in tracked:
                errors.append(f"{path.relative_to(ROOT)}: missing {target}")
            elif u.fragment and dest.suffix == ".html":
                if dest not in pages:
                    pages[dest] = Page(dest)
                if unquote(u.fragment) not in pages[dest].ids:
                    errors.append(f"{path.relative_to(ROOT)}: missing anchor {target}")
    for error in sorted(set(errors)):
        print(error)
    print(f"{len(names)} Japanese routes × {len(LANGS)} languages, {len(set(errors))} findings")
    return bool(errors)


if __name__ == "__main__":
    sys.exit(audit())
