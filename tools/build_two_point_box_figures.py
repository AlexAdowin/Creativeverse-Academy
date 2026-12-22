"""Build the figures of the two-point box lesson from computed geometry.

Usage: python3 tools/build_two_point_box_figures.py
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / (
    "content/drawing-illustration/construction/two-point-box")
INK, GUIDE, ACCENT, PAPER = "#1f2430", "#6b7280", "#b4330f", "#ffffff"


def cross(p, q, r, s):
    """Intersection of line pq with line rs."""
    d = (p[0] - q[0]) * (r[1] - s[1]) - (p[1] - q[1]) * (r[0] - s[0])
    a = p[0] * q[1] - p[1] * q[0]
    b = r[0] * s[1] - r[1] * s[0]
    return ((a * (r[0] - s[0]) - (p[0] - q[0]) * b) / d,
            (a * (r[1] - s[1]) - (p[1] - q[1]) * b) / d)


def box(v1, v2, x, top, bottom, xl, xr):
    """Corners of a two-point box from its near edge and side limits."""
    def at(p, v, xx):
        return (xx, p[1] + (v[1] - p[1]) * (xx - p[0]) / (v[0] - p[0]))
    a, b = (x, top), (x, bottom)
    c, d = at(a, v1, xl), at(b, v1, xl)
    e, f = at(a, v2, xr), at(b, v2, xr)
    g, h = cross(c, v2, e, v1), cross(d, v2, f, v1)
    assert abs(g[0] - h[0]) < 1e-6, "far edge must be vertical"
    return dict(A=a, B=b, C=c, D=d, E=e, F=f, G=g, J=h)


def line(p, q, color=INK, w=2.5, dash=""):
    extra = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" '
            f'y2="{q[1]:.1f}" stroke="{color}" stroke-width="{w}"{extra}/>')


def text(p, s, dx=0, dy=0, color=INK, size=17, anchor="middle"):
    return (f'<text x="{p[0]+dx:.1f}" y="{p[1]+dy:.1f}" fill="{color}" '
            f'font-size="{size}" text-anchor="{anchor}">{s}</text>')


def dot(p):
    return f'<circle cx="{p[0]:.1f}" cy="{p[1]:.1f}" r="4.5" fill="{ACCENT}"/>'


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'width="{w}" height="{h}" font-family="sans-serif" role="img">'
            f'<rect width="{w}" height="{h}" fill="{PAPER}"/>{"".join(body)}</svg>\n')


def shift(p, dx, dy):
    return (p[0] + dx, p[1] + dy)


def steps(cols=2):
    body, w, h = [], 620, 330
    v1, v2 = (40, 90), (580, 90)
    k = box(v1, v2, 290, 150, 275, 185, 425)
    for n in range(4):
        dx, dy = (n % cols) * w, (n // cols) * h
        s = lambda p: shift(p, dx, dy)
        P = {key: s(val) for key, val in k.items()}
        V1, V2 = s(v1), s(v2)
        body.append(text(s((28, 38)), str(n + 1), color=ACCENT, size=26))
        body.append(line(s((15, 90)), s((605, 90)), GUIDE, 1.5))
        body.append(text(s((310, 80)), "H", color=GUIDE))
        body += [dot(V1), dot(V2), text(V1, "V1", dy=-12), text(V2, "V2", dy=-12)]
        if n >= 1:
            for p, v in ((P["A"], V1), (P["B"], V1), (P["A"], V2), (P["B"], V2)):
                body.append(line(p, v, GUIDE, 1.3, "6 5"))
        if n >= 2:
            for p, q in ("AC", "BD", "AE", "BF", "CD", "EF"):
                body.append(line(P[p], P[q]))
        if n == 3:
            for p, v in ((P["C"], V2), (P["E"], V1)):
                body.append(line(p, v, GUIDE, 1.3, "6 5"))
            body += [line(P["C"], P["G"]), line(P["E"], P["G"])]
            for p, q in ("DJ", "FJ", "GJ"):
                body.append(line(P[p], P[q], ACCENT, 1.6, "4 4"))
        body.append(line(P["A"], P["B"], INK, 4))
        body += [text(P["A"], "A", 13, -7), text(P["B"], "B", 0, 21)]
        if n >= 2:
            body += [text(P["C"], "C", 13, 24), text(P["D"], "D", -13, 10),
                     text(P["E"], "E", -13, 24), text(P["F"], "F", 13, 10)]
        if n == 3:
            body += [text(P["G"], "G", 0, -8), text(P["J"], "J", 0, 21, ACCENT)]
    rows = 4 // cols
    body += [line((c * w, 0), (c * w, rows * h), "#d1d5db", 1) for c in range(1, cols)]
    body += [line((0, r * h), (cols * w, r * h), "#d1d5db", 1) for r in range(1, rows)]
    return svg(cols * w, rows * h, body)


def horizon():
    body, w, h = [], 1000, 560
    v1, v2 = (30, 280), (970, 280)
    body.append(line((10, 280), (990, 280), GUIDE, 1.5))
    body += [dot(v1), dot(v2), text(v1, "V1", dy=-12), text(v2, "V2", dy=-12),
             text((985, 302), "H", color=GUIDE)]
    for name, (x, top, bottom, xl, xr) in {
            "1": (300, 60, 150, 225, 385),
            "2": (500, 225, 335, 425, 585),
            "3": (700, 410, 500, 615, 775)}.items():
        k = box(v1, v2, x, top, bottom, xl, xr)
        for p in "AB":
            for v in (v1, v2):
                body.append(line(k[p], v, "#c3c8d0", 1, "5 6"))
        edges = ["AB", "AC", "BD", "AE", "BF", "CD", "EF"]
        if name == "1":
            edges += ["DJ", "FJ"]
        if name == "3":
            edges += ["CG", "EG"]
        for p, q in edges:
            body.append(line(k[p], k[q], INK, 4 if p + q == "AB" else 2.5))
        y = {"1": 60 - 22, "2": 335 + 30, "3": 500 + 30}[name]
        body.append(text((x, y), name, color=ACCENT, size=24))
    return svg(w, h, body)


if __name__ == "__main__":
    (OUT / "fig-1-steps.svg").write_text(steps())
    # One column, shown on narrow screens so that the letters stay readable.
    (OUT / "fig-1-steps.narrow.svg").write_text(steps(cols=1))
    (OUT / "fig-2-horizon.svg").write_text(horizon())
    print("figures written")
