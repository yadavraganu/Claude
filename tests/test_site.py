from __future__ import annotations

import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
COLLECTIONS = ("CCDV-F", "CCDV-P", "Claude-Code", "Code-References")


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.links = []
        self.resources = []
        self.stylesheets = []
        self.scripts = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.append(attrs["id"])
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if attrs.get("src"):
            self.resources.append(attrs["src"])
        if tag == "link" and attrs.get("rel", "").lower() == "stylesheet":
            self.stylesheets.append(attrs.get("href", ""))
        if tag == "script" and attrs.get("src"):
            self.scripts.append(attrs["src"])


class HandbookSiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = sorted(p for folder in COLLECTIONS for p in (ROOT / folder).glob("*.html"))
        cls.parsed = {}
        for page in cls.pages:
            parser = PageParser()
            parser.feed(page.read_text(encoding="utf-8"))
            parser.close()
            cls.parsed[page] = parser

    def test_expected_page_inventory(self):
        self.assertEqual(len(self.pages), 47, "Unexpected page count; update the inventory deliberately.")

    def test_every_page_loads_central_assets(self):
        for page, parser in self.parsed.items():
            with self.subTest(page=page.relative_to(ROOT)):
                self.assertIn("../assets/handbook-ui.css", parser.stylesheets)
                self.assertIn("../assets/handbook-ui.js", parser.scripts)

    def test_old_per_folder_modules_are_gone(self):
        for folder in COLLECTIONS:
            self.assertFalse((ROOT / folder / "repo-ui.css").exists())
            self.assertFalse((ROOT / folder / "repo-ui.js").exists())
        for page in self.pages:
            self.assertNotIn("repo-ui.css", page.read_text(encoding="utf-8"))
            self.assertNotIn("repo-ui.js", page.read_text(encoding="utf-8"))

    def test_navigation_hooks_are_present_and_unique(self):
        for page, parser in self.parsed.items():
            with self.subTest(page=page.relative_to(ROOT)):
                self.assertEqual(parser.ids.count("nav-toggle"), 1)
                self.assertEqual(parser.ids.count("primary-sidebar"), 1)
                self.assertEqual(len(parser.ids), len(set(parser.ids)), "Duplicate HTML id")

    def test_all_local_links_and_assets_resolve(self):
        for page, parser in self.parsed.items():
            for ref in parser.links + parser.resources + parser.stylesheets + parser.scripts:
                parts = urlsplit(ref)
                if parts.scheme or parts.netloc or ref.startswith("//"):
                    continue
                target = unquote(parts.path)
                if not target:
                    if parts.fragment:
                        self.assertIn(unquote(parts.fragment), parser.ids, f"{page}: missing #{parts.fragment}")
                    continue
                resolved = (page.parent / target).resolve()
                with self.subTest(page=page.relative_to(ROOT), ref=ref):
                    self.assertTrue(resolved.exists(), f"Missing local reference: {ref}")
                    if parts.fragment and resolved.suffix == ".html":
                        target_parser = self.parsed.get(resolved)
                        if target_parser is None:
                            target_parser = PageParser()
                            target_parser.feed(resolved.read_text(encoding="utf-8"))
                        self.assertIn(unquote(parts.fragment), target_parser.ids, f"Missing fragment in {ref}")

    def test_shared_assets_are_nonempty_and_css_braces_balance(self):
        css = (ROOT / "assets/handbook-ui.css").read_text(encoding="utf-8")
        js = (ROOT / "assets/handbook-ui.js").read_text(encoding="utf-8")
        self.assertGreater(len(css), 1000)
        self.assertGreater(len(js), 1000)
        without_comments = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
        self.assertEqual(without_comments.count("{"), without_comments.count("}"))

    def test_claude_code_page_logic_no_longer_duplicates_shared_ui(self):
        app = (ROOT / "Claude-Code/app.js").read_text(encoding="utf-8")
        self.assertNotIn("cc-guide-nav-hidden", app)
        self.assertNotIn("addDiagramFrame", app)
        self.assertIn('window.mermaid.run({querySelector:".mermaid"})', app)


if __name__ == "__main__":
    unittest.main(verbosity=2)
