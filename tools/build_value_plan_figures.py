"""Build the figures of the "value plan" lesson: one line drawing, several distributions of light and dark.

The scene is shared with the interactive exercise: web/lib/value-plan-scene.json.
Usage: python3 tools/build_value_plan_figures.py
"""
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "content/drawing-illustration/composition/value-plan"
SCENE = json.loads((ROOT / "web/lib/value-plan-scene.json").read_text(encoding="utf-8"))
ZONES, SUBJECT = SCENE["zones"], SCENE["subject"]
W, H = SCENE["width"], SCENE["height"]
V = {n: v for n, v in enumerate((0, 12, 25, 38, 50, 62, 75, 88, 100), 1)}
DARK, MIDDLE, LIGHT = 2, 5, 8
INK, RED = "#17203a", "#b3261e"

# Gray of each zone, in the order of the scene: sky, hill, ground, trees, house, path.
LOST = (8, 2, 2, 2, 2, 8)
LIGHT_HOUSE = (2, 2, 2, 2, 8, 8)
DARK_HOUSE = (8, 8, 8, 2, 2, 8)
SPLIT = (8, 2, 8, 2, 8, 2)
THREE = (5, 2, 5, 2, 8, 8)
THREE_DARK = (8, 8, 5, 5, 2, 8)
CLOSE = (5, 4, 5, 4, 6, 6)
SCATTERED = (8, 2, 8, 2, 5, 2)
# Small spots of strong contrast for the "too many pieces" mistake: x, y, half width, half height, gray.
SPOTS = [(70, 50, 38, 11, 2), (180, 92, 44, 12, 2), (300, 44, 40, 12, 2), (560, 46, 30, 10, 2), (70, 225, 16, 9, 8), (150, 205, 20, 9, 8),
         (240, 232, 18, 10, 8), (505, 140, 11, 15, 8), (535, 200, 13, 13, 8), (50, 310, 22, 9, 2), (120, 350, 26, 10, 2), (190, 300, 20, 8, 2),
         (480, 340, 24, 10, 2), (555, 310, 20, 9, 2), (530, 375, 24, 8, 2), (345, 225, 13, 17, 2), (440, 225, 13, 17, 8), (395, 160, 12, 12, 8)]


def gray(n):
    return "#%02x%02x%02x" % ((round(2.55 * V[n]),) * 3)


def inside(x, y, points):
    odd = False
    for (x1, y1), (x2, y2) in zip(points, points[1:] + points[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            odd = not odd
    return odd


STEP = 2
GRID = [[max(i for i, z in enumerate(ZONES) if inside(x + STEP / 2, y + STEP / 2, z["points"]))
         for x in range(0, W, STEP)] for y in range(0, H, STEP)]


def around():
    """Share of the outline of the subject that touches each other zone."""
    found = Counter()
    for j, row in enumerate(GRID):
        for i, zone in enumerate(row):
            if zone != SUBJECT:
                continue
            for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if 0 <= b < len(GRID) and 0 <= a < len(row) and GRID[b][a] != SUBJECT:
                    found[GRID[b][a]] += 1
    total = sum(found.values())
    return {z: n / total for z, n in found.items()}


AROUND = around()


def seen(tones):
    return round(100 * sum(share for z, share in AROUND.items() if tones[z] != tones[SUBJECT]))


def masses(tones):
    """Areas of a single gray, larger than half a percent of the picture."""
    rows, cols = len(GRID), len(GRID[0])
    done, count = set(), 0
    for start in ((j, i) for j in range(rows) for i in range(cols)):
        if start in done:
            continue
        tone, todo, size = tones[GRID[start[0]][start[1]]], [start], 0
        done.add(start)
        while todo:
            j, i = todo.pop()
            size += 1
            for q in ((j + 1, i), (j - 1, i), (j, i + 1), (j, i - 1)):
                if 0 <= q[0] < rows and 0 <= q[1] < cols and q not in done and tones[GRID[q[0]][q[1]]] == tone:
                    done.add(q)
                    todo.append(q)
        count += size > rows * cols * 0.005
    return count


def picture(x, y, w, tones=None, letter=None, numbers=False, size=24, spots=()):
    """One version of the scene, `w` pixels wide. Without tones: the line drawing."""
    k = w / W
    out = [f'<svg x="{x:g}" y="{y:g}" width="{w:g}" height="{w * H / W:g}" viewBox="0 0 {W} {H}">']
    for i, zone in enumerate(ZONES):
        points = " ".join(f"{a},{b}" for a, b in zone["points"])
        if tones:
            tone = gray(tones[i])
            out.append(f'<polygon points="{points}" fill="{tone}" stroke="{tone}" stroke-width="0.6"/>')
        else:
            out.append(f'<polygon points="{points}" fill="#ffffff" stroke="{INK}" stroke-width="{1.6 / k:.2f}" stroke-linejoin="round"/>')
    for a, b, rx, ry, n in spots:
        out.append(f'<ellipse cx="{a}" cy="{b}" rx="{rx}" ry="{ry}" fill="{gray(n)}"/>')
    if numbers:
        for i, zone in enumerate(ZONES, 1):
            a, b = zone["label"]
            out.append(f'<text x="{a}" y="{b + 9 / k}" font-size="{26 / k:.1f}" text-anchor="middle" fill="{RED}">{i}</text>')
    out.append(f'<rect width="{W}" height="{H}" fill="none" stroke="{INK}" stroke-width="{2 / k:.2f}"/></svg>')
    if letter:
        out.append(f'<text x="{x + 2:g}" y="{y - 8:g}" font-size="{size}" fill="{RED}">{letter}</text>')
    return "".join(out)


def write(name, w, h, parts):
    (OUT / name).write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
        f'font-family="sans-serif" role="img"><rect width="{w}" height="{h}" fill="#ffffff"/>{"".join(parts)}</svg>\n',
        encoding="utf-8")


def sheet(name, versions, columns=2, wide=432):
    """Versions side by side on a computer, one under the other on a phone."""
    for suffix, cols, w in (("", columns, wide), (".narrow", 1, 396)):
        gap, top = 12, 36
        cell = w * H / W + top + 6
        rows = -(-len(versions) // cols)
        parts = [picture(gap + (i % cols) * (w + gap), top + (i // cols) * cell, w, tones, letter, tones is None, spots=SPOTS if tones is SCATTERED else ())
                 for i, (letter, tones) in enumerate(versions)]
        write(f"{name}{suffix}.svg", round(cols * (w + gap) + gap), round(rows * cell + 8), parts)


def steps(name, narrow):
    w = 396 if narrow else 432
    cell = w * H / W + 42
    at = [(12, 36 + i * cell) for i in range(4)] if narrow else [(12, 36), (24 + w, 36), (12, 36 + cell), (24 + w, 36 + cell)]
    parts = [picture(*at[0], w, None, 1, True), picture(*at[1], w, LIGHT_HOUSE, 2), picture(*at[2], w, THREE, 3)]
    x, y = at[3]
    parts.append(f'<text x="{x + 2:g}" y="{y - 8:g}" font-size="24" fill="{RED}">4</text>')
    parts.append(picture(x + w / 2 - 45, y + w * H / W / 2 - 30, 90, THREE))
    write(name, 420 if narrow else 900, round(at[3][1] + w * H / W + 10), parts)


def check():
    print("outline of the house:", {ZONES[z]["id"]: f"{100 * s:.0f} %" for z, s in sorted(AROUND.items())})
    for name in ("LOST", "LIGHT_HOUSE", "DARK_HOUSE", "SPLIT", "THREE", "THREE_DARK", "CLOSE", "SCATTERED"):
        tones = globals()[name]
        print(f"{name:12} house seen {seen(tones):3} %, {masses(tones)} masses")
    assert seen(LIGHT_HOUSE) >= 75 and seen(THREE) >= 75 and seen(DARK_HOUSE) >= 75 and seen(THREE_DARK) >= 75
    assert seen(LOST) < 50


if __name__ == "__main__":
    check()
    OUT.mkdir(parents=True, exist_ok=True)
    sheet("fig-1-plan", [("A", None), ("B", LIGHT_HOUSE), ("C", THREE)], 3, 288)
    sheet("fig-2-versions", [("A", LOST), ("B", LIGHT_HOUSE), ("C", DARK_HOUSE), ("D", SPLIT)])
    steps("fig-3-steps.svg", False)
    steps("fig-3-steps.narrow.svg", True)
    sheet("fig-4-mistakes", [("A", THREE_DARK), ("B", LOST), ("C", SCATTERED), ("D", CLOSE)])
