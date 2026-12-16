"""Check a fresh build-pages.py output and the original site without network access."""
import argparse
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

SOURCE = Path(__file__).resolve().parents[1] / "dist"
PREFIX = "/TANAPA-NATIONAL-PARKS/"
HOST = "https://inoforge.github.io"
SECTIONS = {"wildlife", "attractions", "activities", "accommodation", "getting-there"}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.links = []
        self.ids = set()
        self.share_image = None
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for key in ("href", "src"):
            if attrs.get(key):
                self.links.append(attrs[key])
        if tag == "meta" and attrs.get("property") == "og:image":
            self.share_image = attrs.get("content")


def check_site(root, prefix):
    pages = {path.relative_to(root): Page(path) for path in root.rglob("*.html")}
    guides = {path for path in pages if path.match("parks/*/index.html")}
    if len(guides) != 21 or not {Path("index.html"), Path("elephant/index.html")} <= pages.keys():
        raise SystemExit(f"{root}: expected a homepage, elephant story and 21 park guides")

    for path, page in pages.items():
        if path in guides and not SECTIONS <= page.ids:
            raise SystemExit(f"{path}: missing sections {SECTIONS - page.ids}")
        if prefix == PREFIX and (path in guides or path == Path("index.html")):
            image = page.share_image or ""
            if not image.startswith(HOST + PREFIX + "assets/"):
                raise SystemExit(f"{path}: incorrect Pages sharing image {image}")
            page.links.append(image[len(HOST):])
        for link in page.links:
            url = urlsplit(urljoin(prefix + path.as_posix(), link))
            if url.scheme or url.netloc:
                continue
            target = unquote(url.path)
            if not target.startswith(prefix):
                raise SystemExit(f"{path}: link outside {prefix}: {link}")
            dest = Path(target[len(prefix):])
            if (root / dest).is_dir():
                dest /= "index.html"
            if not (root / dest).is_file():
                raise SystemExit(f"{path}: missing local file for {link}")
            if url.fragment and dest in pages and unquote(url.fragment) not in pages[dest].ids:
                raise SystemExit(f"{path}: missing fragment for {link}")
    print(f"Checked {len(pages)} HTML pages under {prefix}")


def files(root):
    return {path.relative_to(root) for path in root.rglob("*") if path.is_file()}


def check_build(output):
    source = files(SOURCE)
    difference = files(output) ^ (source | {Path(".nojekyll")})
    if difference:
        raise SystemExit(f"Unexpected or missing output files: {sorted(map(str, difference))}")
    for path in source:
        if path.suffix not in {".html", ".js"}:
            if (SOURCE / path).read_bytes() != (output / path).read_bytes():
                raise SystemExit(f"{path}: expected a byte-for-byte copy")
    check_site(SOURCE, "/")
    check_site(output, PREFIX)
    for script in ("home.js", "elephant/guide.js"):
        js = (output / script).read_text(encoding="utf-8")
        routes = ("parks/", "elephant/", "#", "?animal=") if script == "home.js" else ("parks/",)
        for route in routes:
            if PREFIX + route not in js or any(q + "/" + route in js for q in ("'", '"')):
                raise SystemExit(f"{script}: check Pages prefix for /{route}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="Fresh output directory from build-pages.py")
    check_build(parser.parse_args().directory.resolve())
