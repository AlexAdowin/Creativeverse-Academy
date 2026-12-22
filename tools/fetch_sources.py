"""Download the texts used by the lessons into .sources/ (ignored by Git).

Usage: python3 tools/fetch_sources.py
Files already present are kept. Needs Python 3.8+ and no extra package.
"""
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen

OUT = Path(__file__).resolve().parent.parent / ".sources"
GUTENBERG = {"B-03-speed": 14264, "B-04-dow": 45410, "B-05-ruskin": 30325,
             "B-06-storey": 20165, "B-09-munsell": 26054}
ARCHIVE = {"B-07-bridgman": "constructive-anatomy-by-george-b.-bridgman",
           "B-08-vanderpoel": "human-figure-john-vanderpoel",
           "B-10-norton": "freehandperspec00nortgoog",
           "B-11-cross": "freehanddrawingl00crosiala"}
BRIGGS = ["013", "021", "022", "023", "035", "081", "093", "101", "102", "104", "105", "108"]
KRITA = "https://docs.krita.org/en/"
PAGES = {
    "S-02-ctrlpaint-library": "https://www.ctrlpaint.com/library",
    "S-04-krita-colors": KRITA + "general_concepts/colors.html",
    "S-04-krita-perspective": KRITA + "general_concepts/projection/perspective.html",
    "S-04-krita-assistants": KRITA + "user_manual/painting_with_assistants.html",
    "S-04-krita-view-menu": KRITA + "reference_manual/main_menu/view_menu.html",
    "S-04-krita-snapping": KRITA + "user_manual/snapping.html",
    "S-04-krita-line-tool": KRITA + "reference_manual/tools/line.html",
    "S-04-krita-adjust": KRITA + "reference_manual/filters/adjust.html",
    "S-15-vccs-art121": "https://courses.vccs.edu/courses/ART121-FoundationsofDrawing/detail",
    "S-18-css-color": "https://www.w3.org/TR/css-color-4/",
    "S-17-andrade": "https://www.frontiersin.org/articles/10.3389/feduc.2019.00087/full",
}


def get(url):
    request = Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; research)"})
    with urlopen(request, timeout=60) as response:
        return response.read()


def archive_text(item):
    files = json.loads(get(f"https://archive.org/metadata/{item}/files"))["result"]
    name = next(f["name"] for f in files if f["name"].endswith("_djvu.txt"))
    return get(f"https://archive.org/download/{item}/{quote(name)}")


def fetch(job):
    name, load = job
    path = OUT / name
    if path.exists():
        return f"kept    {name}"
    try:
        path.write_bytes(load())
        return f"ok      {name}"
    except Exception as error:  # one unavailable site must not stop the others
        return f"FAILED  {name}: {error}"


def jobs():
    for name, number in GUTENBERG.items():
        url = f"https://www.gutenberg.org/cache/epub/{number}/pg{number}.txt"
        yield name + ".txt", lambda url=url: get(url)
    for name, item in ARCHIVE.items():
        yield name + ".txt", lambda item=item: archive_text(item)
    for page in BRIGGS:
        url = f"http://www.huevaluechroma.com/{page}.php"
        yield f"S-16-briggs-{page}.html", lambda url=url: get(url)
    for name, url in PAGES.items():
        yield name + ".html", lambda url=url: get(url)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    with ThreadPoolExecutor(max_workers=6) as pool:
        results = list(pool.map(fetch, jobs()))
    print("\n".join(results))
    raise SystemExit(any(r.startswith("FAILED") for r in results))
