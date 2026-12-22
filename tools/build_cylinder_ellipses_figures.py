"""Build the figures of the "cylinder and ellipses" lesson from computed geometry.

Usage: python3 tools/build_cylinder_ellipses_figures.py

The box is turned by 45 degrees and the eye faces M, the middle of V1-V2. The
curves are exact projections of circles, checked against a pinhole camera.
"""
from math import cos, pi, sin, sqrt
from pathlib import Path

from build_two_point_box_figures import (ACCENT, GUIDE, INK, box, cross, line,
                                         shift, svg, text)

OUT = Path(__file__).resolve().parent.parent / (
    "content/drawing-illustration/construction/cylinder-ellipses")
BLUE = "#0b5c86"
WIDTH, HORIZON = 620, 60


def disc(cx, horizon, focal, offset, k):
    """Ellipse (cx, cy, a, b) of a level circle centred in front of the eye.

    offset: height on the page of the circle's centre below the horizon.
    k: radius divided by distance.
    """
    s = 1 - k * k
    return cx, horizon + offset / s, focal * k / sqrt(s), abs(offset) * k / s


def path(d, color=INK, w=3, dash="", fill="none"):
    extra = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<path d="{d}" fill="{fill}" stroke="{color}" stroke-width="{w}" '
            f'stroke-linecap="round"{extra}/>')


def half(e, down, dx=0, dy=0, **style):
    cx, cy, a, b = e
    return path(f"M{cx - a + dx:.1f} {cy + dy:.1f}A{a:.1f} {b:.1f} 0 0 "
                f"{0 if down else 1} {cx + a + dx:.1f} {cy + dy:.1f}", **style)


def geometry():
    horizon, focal, x, w = HORIZON, 520, 310, 150
    v1, v2 = (x - focal, horizon), (x + focal, horizon)  # both outside the frame
    k_box = w / focal                            # half diagonal / distance
    k = k_box / sqrt(2)                          # radius / distance
    p = box(v1, v2, x, 250, 450, x - w, x + w)
    assert abs(p["C"][1] - p["E"][1]) < 1e-9, "level corners mean a square"
    faces = {}
    for name, corners in (("top", "ACGE"), ("base", "BDJF")):
        near, left, far, right = (p[c] for c in corners)
        o = cross(near, far, left, right)
        mids = [cross(near, left, o, v2), cross(near, right, o, v1),
                cross(left, far, o, v1), cross(right, far, o, v2)]
        ol, or_ = ((o[0] + s * w / sqrt(2), o[1]) for s in (-1, 1))
        on, of = cross(v1, ol, near, far), cross(ol, v2, near, far)
        e = disc(x, horizon, focal, o[1] - horizon, k)
        for q in mids + [ol, or_, on, of]:
            r = ((q[0] - e[0]) / e[2]) ** 2 + ((q[1] - e[1]) / e[3]) ** 2
            assert abs(r - 1) < 1e-9, "the ellipse passes through the eight points"
        for i in range(60):                      # independent check: 3D projection
            t, y = i * pi / 30, (o[1] - horizon) / focal
            q = (x + focal * k * cos(t) / (1 + k * sin(t)),
                 horizon + focal * y / (1 + k * sin(t)))
            r = ((q[0] - e[0]) / e[2]) ** 2 + ((q[1] - e[1]) / e[3]) ** 2
            assert abs(r - 1) < 1e-9
        faces[name] = dict(near=near, left=left, far=far, right=right, o=o,
                           mids=mids, diag=[ol, on, or_, of], e=e)
    assert abs(faces["top"]["e"][2] - faces["base"]["e"][2]) < 1e-9
    return v1, v2, p, faces


def point(p, r=5, color=ACCENT):
    return f'<circle cx="{p[0]:.1f}" cy="{p[1]:.1f}" r="{r}" fill="{color}"/>'


def towards(p, v):
    """End of the line from p to v, cut at the side of the frame."""
    x = 10 if v[0] < p[0] else WIDTH - 10
    return x, p[1] + (v[1] - p[1]) * (x - p[0]) / (v[0] - p[0])


def steps(cols=2):
    body, w, h = [], WIDTH, 490
    v1, v2, p, faces = geometry()
    top, base = faces["top"], faces["base"]
    for n in range(4):
        dx, dy = (n % cols) * w, (n // cols) * h
        s = lambda q: shift(q, dx, dy)
        seg = lambda a, b, *st: body.append(line(s(a), s(b), *st))
        label = lambda q, t, ox=0, oy=0, c=INK, size=20: body.append(
            text(s(q), t, ox, oy, c, size))
        label((24, 34), str(n + 1), c=ACCENT, size=28)
        seg((10, HORIZON), (w - 10, HORIZON), GUIDE, 1.5)
        label((80, 48), "← V1"), label((w - 40, 48), "V2 →")
        seg((310, HORIZON - 7), (310, HORIZON + 7), INK, 2), label((310, 44), "M")
        ink, width = (INK, 3) if n == 0 else (GUIDE, 1.5)
        for a, b in ("AC", "BD", "AE", "BF", "CD", "EF", "CG", "EG", "AB"):
            seg(p[a], p[b], ink, width)
        if n == 0:
            for a in "AB":
                seg(p["C" if a == "A" else "D"], towards(p[a], v1), GUIDE, 1.2, "6 5")
                seg(p["E" if a == "A" else "F"], towards(p[a], v2), GUIDE, 1.2, "6 5")
            seg(p["C"], p["E"], BLUE, 2.5, "9 6")
            for a in "DFG":
                seg(p[a], p["J"], ACCENT, 1.8, "5 5")
            for c, ox, oy in (("J", -13, -4), ("A", 16, 24), ("B", 0, 26), ("C", -14, -10), ("D", -14, 24),
                              ("E", 14, -10), ("F", 14, 24), ("G", 0, -10)):
                label(p[c], c, ox, oy)
        if n in (1, 2):
            seg(top["near"], top["far"], BLUE, 1.6), seg(top["left"], top["right"], BLUE, 1.6)
        if n == 1:
            m, o = top["mids"], top["o"]
            for q, v in ((m[0], v2), (m[1], v1)):
                seg(q, towards(o, v), GUIDE, 1.4, "6 5")
            body.extend(point(s(q)) for q in m)
            body.append(point(s(o), 5, BLUE)), label(o, "O", 14, -9, BLUE)
        if n == 2:
            ol, on, or_, of = top["diag"]
            for q, v in ((on, v1), (on, v2), (ol, v2), (or_, v1)):
                seg(q, towards(q, v), GUIDE, 1.2, "6 5")
            body.extend(half(top["e"], down, dx, dy) for down in (True, False))
            body.extend(point(s(q)) for q in top["mids"])
            body.extend(point(s(q), 5, BLUE) for q in top["diag"])
            label(ol, "K", -6, -14, BLUE), label(or_, "L", 6, -14, BLUE)
        if n == 3:
            for a, b in ("DJ", "FJ"):
                seg(p[a], p[b], GUIDE, 1.4, "4 4")
            seg(p["B"], p["J"], BLUE, 1.2), seg(p["D"], p["F"], BLUE, 1.2)
            for c, ox, oy in (("B", 0, 26), ("D", -14, 24), ("F", 14, 24), ("J", -13, -6)):
                label(p[c], c, ox, oy)
            body.extend(half(top["e"], down, dx, dy, w=4) for down in (True, False))
            body.append(half(base["e"], False, dx, dy, color=ACCENT, w=2, dash="5 5"))
            body.append(half(base["e"], True, dx, dy, w=4))
            for sign in (-1, 1):
                x = 310 + sign * top["e"][2]
                seg((x, top["e"][1]), (x, base["e"][1]), INK, 4)
    rows = 4 // cols
    body += [line((c * w, 0), (c * w, rows * h), "#d1d5db", 1) for c in range(1, cols)]
    body += [line((0, r * h), (cols * w, r * h), "#d1d5db", 1) for r in range(1, rows)]
    return svg(cols * w, rows * h, body)


def horizon():
    """The same coin at seven heights."""
    body = [line((10, 300), (690, 300), GUIDE, 1.5), text((670, 290), "H", color=GUIDE)]
    for i, offset in enumerate((-225, -150, -75, 0, 75, 150, 225)):
        e = disc(350, 300, 700, offset, .18)
        if offset:
            for down in (True, False):
                body.append(half(e, down, w=2.5))
        else:
            body.append(line((e[0] - e[2], 300), (e[0] + e[2], 300), INK, 4))
        body.append(text((e[0] + e[2] + 34, e[1] + (7 if offset else -10)), i + 1, color=ACCENT, size=22))
    return svg(700, 600, body)


def mistakes(cols=4):
    """A is right. B has pointed ends, C a copied ellipse, D a flat base."""
    body, w, h = [], 260, 330
    top, base = disc(130, -60, 460, 110, .21), disc(130, -60, 460, 250, .21)
    a = top[2]
    for n, name in enumerate("ABCD"):
        dx, dy = (n % cols) * w, (n // cols) * h
        def pointed(e, down):
            y, s = e[1] + dy, 1 if down else -1
            return path(f"M{130 - a + dx:.1f} {y:.1f}Q{130 + dx} {y + s * 2 * e[3]:.1f} "
                        f"{130 + a + dx:.1f} {y:.1f}")
        curve = pointed if name == "B" else lambda e, down: half(e, down, dx, dy)
        low = {"C": (130, base[1], a, top[3])}.get(name, base)
        body += [curve(top, True), curve(top, False)]
        body.append(line((130 - a + dx, base[1] + dy), (130 + a + dx, base[1] + dy), INK, 3)
                    if name == "D" else curve(low, True))
        for sign in (-1, 1):
            x = 130 + sign * a + dx
            body.append(line((x, top[1] + dy), (x, base[1] + dy), INK, 3))
        body.append(text((130 + dx, 312 + dy), name, size=26, color=ACCENT))
    return svg(cols * w, (4 // cols) * h, body)


if __name__ == "__main__":
    for name, draw, narrow in (("fig-1-steps", steps, 1), ("fig-3-mistakes", mistakes, 2)):
        (OUT / f"{name}.svg").write_text(draw())
        (OUT / f"{name}.narrow.svg").write_text(draw(cols=narrow))
    (OUT / "fig-2-horizon.svg").write_text(horizon())
    _, _, p, faces = geometry()
    t, b = faces["top"]["e"], faces["base"]["e"]
    print("height / distance to the horizon:", *(round(2 * e[3] / (e[1] - HORIZON), 3) for e in (t, b)))
