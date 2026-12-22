"""Build the figures of the "value scale" lesson from computed grays.

Usage: python3 tools/build_value_scale_figures.py
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / (
    "content/drawing-illustration/light/value-scale")
SCALE = [0, 12, 25, 38, 50, 62, 75, 88, 100]  # brightness V of the nine boxes
COLORS = {"60": (255, 255, 0), "0": (255, 0, 0), "240": (0, 0, 255)}  # all at V 100
INK, RULE = "#1f2430", "#c9ced8"


def level(v):
    return round(255 * v / 100)


def gray(v):
    return "#%02x%02x%02x" % ((level(v),) * 3)


def lightness(rgb):
    """CIE L* of an sRGB color, relative to the white of the screen."""
    linear = [c / 3294.6 if c <= 10.31475 else ((c / 255 + 0.055) / 1.055) ** 2.4
              for c in rgb]
    y = sum(k * c for k, c in zip((0.2126, 0.7152, 0.0722), linear))
    return 116 * y ** (1 / 3) - 16 if y > 0.008856 else 903.3 * y


def same_lightness(rgb):
    target = lightness(rgb)
    return min(range(256), key=lambda g: abs(lightness((g,) * 3) - target))


def rect(x, y, w, h, fill, stroke="none"):
    return (f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" '
            f'fill="{fill}" stroke="{stroke}" stroke-width="2"/>')


def text(x, y, s, size, anchor="middle"):
    return (f'<text x="{x:g}" y="{y:g}" fill="{INK}" font-size="{size}" '
            f'text-anchor="{anchor}">{s}</text>')


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'width="{w}" height="{h}" font-family="sans-serif" role="img">'
            f'<rect width="{w}" height="{h}" fill="#ffffff"/>{"".join(body)}</svg>\n')


def method(w, size):
    """Rows A, B, C: 3, 5 then 9 boxes. Numbers are the final box numbers."""
    left, band, body, y = size * 1.6, w - size * 1.6 - 12, [], size * 0.6
    for row, step in (("A", 4), ("B", 2), ("C", 1)):
        boxes = range(0, 9, step)
        cell = band / len(boxes)
        body.append(text(size * 0.75, y + 62, row, size * 1.2))
        for i, box in enumerate(boxes):
            body.append(rect(left + i * cell, y, cell + 0.5, 100, gray(SCALE[box])))
            body.append(text(left + (i + 0.5) * cell, y + 100 + size, box + 1, size))
        body.append(rect(left, y, band, 100, "none", RULE))
        y += 100 + size * 2
    return svg(w, round(y - size * 0.4), body)


def context(w, size):
    """The same middle gray on two grounds."""
    half, body = (w - 12) / 2, []
    for i, (name, ground) in enumerate((("A", 12), ("B", 88))):
        x = i * (half + 12)
        body.append(rect(x, 0, half, 240, gray(ground)))
        body.append(rect(x + half / 2 - 55, 65, 110, 110, gray(50)))
        body.append(text(x + half / 2, 240 + size * 1.2, name, size * 1.2))
    return svg(w, round(240 + size * 1.7), body)


def colors(w, size):
    """Three colors at V 100, above the gray of the same lightness."""
    cell, body = (w - 24) / 3, []
    for i, (name, rgb) in enumerate(zip("ABC", COLORS.values())):
        x, g = i * (cell + 12), same_lightness(rgb)
        body.append(rect(x, 0, cell, 110, "#%02x%02x%02x" % rgb))
        body.append(rect(x, 110, cell, 110, "#%02x%02x%02x" % ((g,) * 3)))
        body.append(rect(x, 0, cell, 220, "none", RULE))
        body.append(text(x + cell / 2, 220 + size * 1.3, name, size * 1.2))
    return svg(w, round(220 + size * 1.8), body)


def check():
    steps = [lightness((level(v),) * 3) for v in SCALE]
    gaps = [b - a for a, b in zip(steps, steps[1:])]
    print("L*  ", [round(x, 1) for x in steps])
    print("gaps", [round(x, 1) for x in gaps])
    assert min(gaps) > 10 and max(gaps) < 16, "steps are not close to even"
    # An ideal L* scale must fall inside the 5 point limit of the lesson.
    for i, v in enumerate(SCALE):
        ideal = min(range(256), key=lambda g: abs(lightness((g,) * 3) - 12.5 * i))
        assert abs(ideal / 2.55 - v) < 5, (i, ideal / 2.55, v)
    for h, rgb in COLORS.items():
        print("hue", h, "L*", round(lightness(rgb)), "gray V", round(same_lightness(rgb) / 2.55))


if __name__ == "__main__":
    check()
    OUT.mkdir(parents=True, exist_ok=True)
    for name, build in (("fig-1-method", method), ("fig-2-context", context),
                        ("fig-3-colors", colors)):
        (OUT / f"{name}.svg").write_text(build(900, 24), encoding="utf-8")
        (OUT / f"{name}.narrow.svg").write_text(build(420, 20), encoding="utf-8")
