#!/usr/bin/env python3
"""Check all localized SDK pages and their same-origin links in the Astro build."""

from functools import cache
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

DIST = (Path(__file__).resolve().parents[1] / "dist").resolve()
SITE = "https://qishusolution.com"
LOCALES = ("", "/ja", "/ko", "/zh-hans", "/zh-hant")
PAGES = (
    "architecture", "connection", "dart", "errors", "flow-control", "",
    "java", "objective-c", "prerequisites", "quickstart", "status", "swift",
    "typescript",
)


class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = set()
        self.anchors = set()

    def handle_starttag(self, tag, raw_attrs):
        attrs = dict(raw_attrs)
        if attrs.get("id"):
            self.anchors.add(attrs["id"])
        if tag == "a":
            if attrs.get("name"):
                self.anchors.add(attrs["name"])
            if attrs.get("href") is not None:
                self.links.add(attrs["href"])


@cache
def target(path):
    resolved = (DIST / unquote(path).lstrip("/")).resolve()
    for candidate in (resolved, resolved / "index.html", resolved.with_suffix(".html")):
        if candidate.resolve().is_relative_to(DIST) and candidate.is_file():
            return candidate
    return None


@cache
def document(path):
    parsed = Document()
    parsed.feed(path.read_text(encoding="utf-8"))
    parsed.close()
    return parsed


def main():
    routes = [f"{locale}/docs/sdk/{page + '/' if page else ''}" for locale in LOCALES for page in PAGES]
    assert len(routes) == len(set(routes)) == 65

    broken_routes = set()
    broken_anchors = set()
    for route in routes:
        html = target(route)
        if html is None:
            broken_routes.add(f"{route}: missing rendered SDK page")
            continue
        for href in document(html).links:
            url = urlsplit(urljoin(SITE + route, href))
            if url.scheme != "https" or url.hostname != "qishusolution.com" or url.port not in (None, 443):
                continue
            linked_file = target(url.path)
            if linked_file is None:
                broken_routes.add(f"{route}: broken link {href!r}")
            elif url.fragment and linked_file.suffix == ".html":
                anchor = unquote(url.fragment)
                if anchor not in document(linked_file).anchors:
                    broken_anchors.add(f"{route}: missing anchor {href!r}")

    for problem in sorted(broken_routes | broken_anchors):
        print(problem)
    print(
        f"Checked {len(routes)} rendered SDK routes: "
        f"{len(broken_routes)} broken routes, {len(broken_anchors)} broken anchors"
    )
    return bool(broken_routes or broken_anchors)


if __name__ == "__main__":
    raise SystemExit(main())
