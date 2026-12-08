from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit
import json
import xml.etree.ElementTree as ET


SITE_HOST = "hardyzheng.com"
EN_PREFIX = "/en"
HEADING_LINK_CLASSES = {
    "hash-link",
    "table-of-contents__link",
    "article-toc-link-full",
    "article-toc-link-collapsible",
}


class PageLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonicals = []
        self.assets = []
        self.links = []
        self.stat_numbers = []
        self.ids = set()
        self.heading_links = []
        self.heading_errors = []
        self._in_heading = False
        self._stat_number = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            self._in_heading = True
        if self._in_heading:
            for name, value in attrs.items():
                if value and any(char in value for char in ("\x00", "\ufffd")):
                    self.heading_errors.append(f"Invalid character in {tag}[{name}]")
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs["href"])
        if tag == "script" and attrs.get("src"):
            self.assets.append(attrs["src"])
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.assets.append(attrs["href"])
        if tag == "img" and attrs.get("src"):
            self.assets.append(attrs["src"])
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
            classes = attrs.get("class", "").split()
            if HEADING_LINK_CLASSES.intersection(classes):
                self.heading_links.append(attrs["href"])
        if tag == "div" and "statNumber__" in attrs.get("class", ""):
            self._stat_number = []

    def handle_data(self, data):
        if self._in_heading and any(char in data for char in ("\x00", "\ufffd")):
            self.heading_errors.append("Invalid character in heading text")
        if self._stat_number is not None:
            self._stat_number.append(data)

    def handle_endtag(self, tag):
        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            self._in_heading = False
        if tag == "div" and self._stat_number is not None:
            self.stat_numbers.append("".join(self._stat_number).strip())
            self._stat_number = None


def page_file(root, route):
    route = route.strip("/")
    return root / (f"{route}.html" if route else "index.html")


def route_from_path(path, prefix):
    if path == prefix or path == prefix + "/":
        return ""
    if not path.startswith(prefix + "/"):
        raise AssertionError(f"URL is outside the {prefix} base path: {path}")
    return unquote(path[len(prefix) :]).strip("/")


def locale_prefix(path):
    return EN_PREFIX if path == EN_PREFIX or path.startswith(f"{EN_PREFIX}/") else ""


def published_route(value, prefix):
    url = urlsplit(value)
    assert url.scheme == "https" and url.netloc == SITE_HOST, f"Unexpected public URL: {value}"
    assert locale_prefix(url.path) == prefix, f"Unexpected locale in public URL: {value}"
    return route_from_path(url.path, prefix)


def existing_target(root, route):
    route = unquote(route).strip("/")
    target = root / route
    candidates = [target, Path(f"{target}.html"), target / "index.html"]
    return next((candidate for candidate in candidates if candidate.is_file()), None)


def archive_years(file, prefix):
    page = PageLinks()
    page.feed(file.read_text(encoding="utf-8"))
    years = set()
    for href in page.links:
        url = urlsplit(href)
        if url.netloc not in {"", SITE_HOST} or not url.path.startswith(prefix):
            continue
        if route_from_path(url.path, prefix) == "blog/archive":
            years.update(parse_qs(url.query).get("year", []))
    return years


def validate_internal_links(file, root, site_root, route, page):
    for href in page.links:
        url = urlsplit(href)
        if url.scheme not in {"", "http", "https"} or url.netloc not in {"", SITE_HOST}:
            continue
        target_root = root
        target_route = route
        if url.path:
            prefix = locale_prefix(url.path)
            target_root = site_root / prefix.lstrip("/")
            target_route = route_from_path(url.path, prefix)
        target = existing_target(target_root, target_route)
        assert target, f"Missing internal link in {file}: {href}"
        if url.fragment and target.suffix == ".html":
            target_page = PageLinks()
            target_page.feed(target.read_text(encoding="utf-8"))
            fragment = unquote(url.fragment)
            assert fragment in target_page.ids, f"Missing anchor in {file}: {href}"


def validate_assets(file, root, prefix, page):
    for asset in page.assets:
        url = urlsplit(asset)
        if url.scheme or url.netloc:
            continue
        assert url.path.startswith(prefix + "/") and locale_prefix(url.path) == prefix, (
            f"Asset is outside the locale path in {file}: {asset}"
        )
        target = root / unquote(url.path[len(prefix) + 1 :])
        assert target.is_file(), f"Missing local asset in {file}: {asset}"


def validate_feeds(root, prefix):
    blog = root / "blog"
    rss = ET.parse(blog / "rss.xml")
    atom = ET.parse(blog / "atom.xml")
    feed = json.loads((blog / "feed.json").read_text(encoding="utf-8"))
    for homepage, posts in (
        (rss.findtext("channel/link"), [item.text for item in rss.findall("channel/item/link")]),
        (atom.findtext("{*}id"), [item.get("href") for item in atom.findall("{*}entry/{*}link")]),
        (feed["home_page_url"], [item["url"] for item in feed["items"]]),
    ):
        assert published_route(homepage, prefix) == "blog", f"Invalid feed homepage: {homepage}"
        assert posts, f"Empty feed in {blog}"
        for url in posts:
            route = published_route(url, prefix)
            assert route.startswith("blog/") and existing_target(root, route), (
                f"Missing feed article: {url}"
            )


def main():
    build = Path("build")
    assert (build / ".nojekyll").is_file(), "Missing .nojekyll"
    locales = [("zh-Hans", build, ""), ("en", build / "en", EN_PREFIX)]
    robots = (build / "robots.txt").read_text(encoding="utf-8").splitlines()
    assert {line for line in robots if line.startswith("Sitemap:")} == {
        f"Sitemap: https://{SITE_HOST}{prefix}/sitemap.xml" for _, _, prefix in locales
    }, "robots.txt must list the two published sitemaps"

    archive_year_sets = []
    for locale, root, prefix in locales:
        sitemap = root / "sitemap.xml"
        locations = ET.parse(sitemap).findall("{*}url/{*}loc")
        assert locations, f"Empty {locale} sitemap"
        sitemap_routes = set()
        for location in locations:
            route = published_route(location.text, prefix)
            sitemap_routes.add(route)
            file = page_file(root, route)
            assert file.is_file(), f"Missing sitemap page: {file}"
            page = PageLinks()
            page.feed(file.read_text(encoding="utf-8"))
            assert not page.heading_errors, f"Corrupted heading in {file}: {page.heading_errors}"
            validate_internal_links(file, root, build, route, page)
            validate_assets(file, root, prefix, page)
            for href in page.heading_links:
                fragment = unquote(urlsplit(href).fragment)
                assert fragment and fragment in page.ids, f"Missing heading target in {file}: {href}"

        required_routes = [
            "",
            "about",
            "blog",
            "blog/archive",
            "blog/moments",
            "blog/tags",
            "blog/tags/essay",
            "blog/welcome",
            "docs/contest",
            "docs/note",
            "docs/project",
            "privacy",
            "search",
            "settings",
        ]
        for route in required_routes:
            file = page_file(root, route)
            assert file.is_file(), f"Missing {locale} page: {file}"
            page = PageLinks()
            page.feed(file.read_text(encoding="utf-8"))
            canonical_route = "blog/archive" if route == "blog/tags" else route
            expected = f"https://{SITE_HOST}{prefix}" + (
                f"/{canonical_route}" if canonical_route else "/"
            )
            assert page.canonicals == [expected], f"Incorrect canonical in {file}: {page.canonicals}"

        not_found = root / "404.html"
        assert not_found.is_file(), f"Missing {locale} 404 page"
        not_found_page = PageLinks()
        not_found_page.feed(not_found.read_text(encoding="utf-8"))
        validate_internal_links(not_found, root, build, "404", not_found_page)

        validate_feeds(root, prefix)

        pagefind = root / "pagefind"
        assert (pagefind / "pagefind.js").is_file(), f"Missing {locale} Pagefind module"
        index = json.loads((pagefind / "pagefind-entry.json").read_text(encoding="utf-8"))
        assert index["languages"][locale.lower()]["page_count"] > 0, (
            f"Empty {locale} Pagefind index"
        )

        years = archive_years(page_file(root, "blog/archive"), prefix)
        assert years, f"Empty {locale} blog archive years"
        archive_year_sets.append(years)

        assert "blog/welcome" in sitemap_routes, f"Welcome post missing from {locale} sitemap"
        print(f"{locale}: {len(locations)} sitemap pages, links, assets, feeds, and search index verified")

    assert archive_year_sets[0] == archive_year_sets[1], (
        "Simplified Chinese and English archive years do not match"
    )


if __name__ == "__main__":
    main()
