"""Build the GitHub Pages copy while keeping dist ready for root hosting."""
from pathlib import Path
import argparse
import re
import shutil

SOURCE = Path(__file__).resolve().parents[1] / "dist"
PREFIX = "/tanapa-national-parks"
HOST = "https://inoforge.github.io" + PREFIX
ATTR = re.compile(r"""(\b(?:src|href)=["'])/(?!/)""")
JS_ROUTE = re.compile(r"""(['"])/(?:parks/|elephant/|#|\?animal=)""")


def build(output):
    if output == SOURCE or SOURCE in output.parents or output in SOURCE.parents:
        raise ValueError("Choose a build directory outside dist and the repository root.")
    files = [path for path in SOURCE.rglob("*") if path.is_file()]
    for src in files:
        dest = output / src.relative_to(SOURCE)
        dest.parent.mkdir(parents=True, exist_ok=True)
        if src.suffix == ".html":
            html = ATTR.sub(lambda m: m[1] + PREFIX + "/", src.read_text(encoding="utf-8"))
            html = html.replace("https://tanzania-parks-wildlife.the-coolking.chatgpt.site/assets/", HOST + "/assets/")
            html = html.replace('property="og:image" content="assets/', 'property="og:image" content="' + HOST + '/assets/')
            dest.write_text(html, encoding="utf-8")
        elif src.suffix == ".js":
            script = JS_ROUTE.sub(lambda m: m[1] + PREFIX + m[0][1:], src.read_text(encoding="utf-8"))
            dest.write_text(script, encoding="utf-8")
        else:
            shutil.copyfile(src, dest)
    (output / ".nojekyll").touch()
    print(f"Built {len(files)} website files for {HOST}/")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="Destination for the static Pages files")
    build(parser.parse_args().directory.resolve())
