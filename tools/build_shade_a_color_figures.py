"""Build the figures of the "shade a colour" lesson from computed colours.

Usage: python3 tools/build_shade_a_color_figures.py
"""
from colorsys import hsv_to_rgb
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / (
    "content/drawing-illustration/color/shade-a-color")
HUE = 15
BRIGHTNESS = [90, 72, 54, 36, 20]
SATURATION = {
    "A": [70, 70, 70, 70, 70],   # shading series: only brightness drops
    "B": [70, 52, 36, 20, 8],    # too grey: saturation drops as well
    "C": [70, 80, 90, 97, 100],  # too vivid: saturation rises
}


def rgb(h, s, b):
    return tuple(round(255 * c) for c in hsv_to_rgb(h / 360, s / 100, b / 100))


def hexa(h, s, b):
    return "#%02x%02x%02x" % rgb(h, s, b)


def series(row):
    return [hexa(HUE, s, b) for s, b in zip(SATURATION[row], BRIGHTNESS)]


def text(x, y, s, size=22):
    return (f'<text x="{x}" y="{y}" fill="#1f2430" font-size="{size}" '
            f'text-anchor="middle">{s}</text>')


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'width="{w}" height="{h}" font-family="sans-serif" role="img">'
            f'<rect width="{w}" height="{h}" fill="#ffffff"/>{"".join(body)}</svg>\n')


def swatches():
    body = [text(150 + 150 * i, 34, i + 1) for i in range(5)]
    for r, row in enumerate("ABC"):
        y = 50 + r * 125
        body.append(text(38, y + 62, row, 28))
        for i, color in enumerate(series(row)):
            body.append(f'<rect x="{75 + 150 * i}" y="{y}" width="150" '
                        f'height="105" fill="{color}"/>')
    return svg(850, 430, body)


def cubes():
    body = []
    for n, row in enumerate("ABC"):
        x, tone = 160 + 290 * n, series(row)
        faces = (((0, 50), (105, 90), (0, 135), (-105, 90), tone[0]),
                 ((-105, 90), (0, 135), (0, 265), (-105, 212), tone[2]),
                 ((105, 90), (0, 135), (0, 265), (105, 212), tone[4]))
        for *points, color in faces:
            pts = " ".join(f"{x + px},{py}" for px, py in points)
            body.append(f'<polygon points="{pts}" fill="{color}" '
                        f'stroke="{color}" stroke-width="1"/>')
        body.append(text(x, 310, row, 28))
    return svg(900, 330, body)


if __name__ == "__main__":
    a = [rgb(HUE, 70, b) for b in BRIGHTNESS]
    base = a[0]
    for color, b in zip(a, BRIGHTNESS):  # same R:G:B ratio, within rounding
        assert all(abs(c - k * b / 90) <= 1 for c, k in zip(color, base))
    (OUT / "fig-1-series.svg").write_text(swatches())
    (OUT / "fig-2-cubes.svg").write_text(cubes())
    for row in "ABC":
        print(row, series(row))
