"""Build the figures of the "assemble volumes" lesson with a pinhole camera.

Usage: python3 tools/build_assemble_volumes_figures.py

One unit is 10 pixels of the learner's 2800 x 2100 image. The eye faces the axis of the
object, FOCAL away from it, so a length on that axis, or on a horizontal through
it and parallel to the page, keeps its size: this is the rule the lesson teaches.
x goes right, y goes down from the horizon, z goes away from the eye.
"""
from math import cos, hypot, pi, sin, sqrt
from pathlib import Path

from build_two_point_box_figures import ACCENT, GUIDE, INK, cross, svg, text

OUT = Path(__file__).resolve().parent.parent / (
    "content/drawing-illustration/construction/assemble-volumes")
BLUE, PALE, MID, WARM = "#0b5c86", "#e0f3f9", "#a4dded", "#fbe3dc"
FOCAL = 140                                      # half of V1-V2: 1400 px
# Lamp of the demonstration: levels on the axis below the horizon, then half widths.
O1, O2, O3, O4 = 35, 62, 100, 108
TOP, BOTTOM, STEM, CORNER = 16, 28, 4, 28


class Frame:
    """Converts lesson units to one panel of a figure."""

    def __init__(self, dx, dy, x, horizon, scale, width):
        self.x, self.y, self.k = dx + x, dy + horizon, scale
        self.left, self.right = dx + 10, dx + width - 10
        self.body = []

    def page(self, p):
        return self.x + self.k * p[0], self.y + self.k * p[1]

    def poly(self, points, fill="none", color=INK, w=2.5, closed=True, dash=""):
        d = "M" + "L".join("%.1f %.1f" % self.page(p) for p in points) + ("Z" if closed else "")
        extra = f' stroke-dasharray="{dash}"' if dash else ""
        self.body.append(f'<path d="{d}" fill="{fill}" stroke="{color}" stroke-width="{w}" '
                         f'stroke-linejoin="round" stroke-linecap="round"{extra}/>')

    def line(self, p, q, color=GUIDE, w=1.3, dash=""):
        self.poly([p, q], color=color, w=w, closed=False, dash=dash)

    def ray(self, p, sign, **style):
        """From p to V1 (sign -1) or V2 (sign 1), cut at the side of the panel."""
        edge = ((self.left if sign < 0 else self.right) - self.x) / self.k
        v = (sign * FOCAL, 0)
        t = min(1, (edge - p[0]) / (v[0] - p[0]))
        self.line(p, (p[0] + t * (v[0] - p[0]), p[1] + t * (v[1] - p[1])), **style)

    def dot(self, p, color=ACCENT, r=5):
        x, y = self.page(p)
        self.body.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{color}"/>')

    def label(self, p, s, dx=0, dy=0, color=INK, size=20, anchor="middle"):
        self.body.append(text(self.page(p), s, dx, dy, color, size, anchor))


def see(x, y, z):
    k = FOCAL / (FOCAL + z)
    return x * k, y * k


def circle(r, y, n=180):
    return [see(r * cos(i * 2 * pi / n), y, r * sin(i * 2 * pi / n)) for i in range(n)]


def hull(points):
    points = sorted(set(points))

    def chain(seq):
        out = []
        for p in seq:
            while len(out) > 1 and ((out[-1][0] - out[-2][0]) * (p[1] - out[-2][1])
                                    - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0])) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]
    return chain(points) + chain(points[::-1])


def round_solid(f, r1, y1, r2, y2, fill="#ffffff", w=3):
    """Cylinder or cone section below the horizon, y1 above y2."""
    f.poly(hull(circle(r1, y1) + circle(r2, y2)), fill, w=w)
    f.poly(circle(r1, y1), fill, w=w)


def solid(f, faces, fill="#ffffff", w=3):
    """Convex solid: only the faces turned towards the eye are drawn."""
    for face in faces:
        q = [see(*p) for p in face]
        area = sum(a[0] * b[1] - a[1] * b[0] for a, b in zip(q, q[1:] + q[:1]))
        if area > 0:
            f.poly(q, fill, w=w)


def turned(a, b):
    """Page-right and depth of a point given along the V2 and V1 directions."""
    return (a - b) / sqrt(2), (a + b) / sqrt(2)


def box_faces(a1, a2, b1, b2, y1, y2):
    ring = [turned(a1, b1), turned(a1, b2), turned(a2, b2), turned(a2, b1)]
    top, low = ([(x, y, z) for x, z in ring] for y in (y1, y2))
    return [top, low[::-1]] + [[top[(i + 1) % 4], top[i], low[i], low[(i + 1) % 4]] for i in range(4)]


def square(h, y):
    """Near, left, far and right corners of a level square; h is half its diagonal."""
    return see(0, y, -h), see(-h, y, 0), see(0, y, h), see(h, y, 0)


def check():
    for h, y in ((CORNER, O3), (CORNER, O4)):
        near, left, far, right = square(h, y)
        assert left == (-h, y) and right == (h, y)      # true size on the page
        v1, v2 = (-FOCAL, 0), (FOCAL, 0)
        for p, q in ((near, cross(v1, left, v2, right)), (far, cross(left, v2, right, v1))):
            assert hypot(p[0] - q[0], p[1] - q[1]) < 1e-9


def steps(cols=2):
    width, height, body = 620, 575, []
    for n in range(4):
        f = Frame((n % cols) * width, (n // cols) * height, 310, 60, 3.5, width)
        edge = (width / 2 - 10) / 3.5
        f.line((-edge, 0), (edge, 0), w=1.5)
        f.label((0, 0), str(n + 1), -286, -26, ACCENT, 28)
        f.label((0, 0), "← V1", -230, -12), f.label((0, 0), "V2 →", 270, -12)
        f.label((0, 0), "M", 0, -14), f.line((0, -2), (0, 2), INK, 2)
        near, left, far, right = square(CORNER, O3)
        near2, left2, far2, right2 = square(CORNER, O4)
        if n < 3:
            f.line((0, 0), (0, O4), BLUE, 1.6, "8 5")
        if n == 0:
            for i, (y, r) in enumerate(((O1, TOP), (O2, BOTTOM), (O3, CORNER), (O4, CORNER))):
                f.line((-r, y), (r, y), INK, 3)
                f.dot((0, y), BLUE)
                f.label((r, y), f"O{i + 1}", 22, 7, BLUE)
                f.label((-r, y), f"{y * 10} px", -12, 7, GUIDE, 18, "end")
        if n == 1:
            for p, q in ((near, left), (near, right), (left, far), (right, far), (near, near2),
                         (left, left2), (right, right2), (near2, left2), (near2, right2)):
                f.line(p, q, INK, 3)
            f.line(left2, far2, ACCENT, 1.6, "5 5"), f.line(far2, right2, ACCENT, 1.6, "5 5")
            f.line(left, right, BLUE, 1.8)
            f.ray(left, -1, dash="6 5"), f.ray(right, 1, dash="6 5")
            for p, s, dx, dy in ((left, "C", -18, 8), (right, "E", 18, 8), (near, "A", 0, -14),
                                 (far, "G", 14, -8), (near2, "B", 0, 26)):
                f.label(p, s, dx, dy)
            f.dot((0, O3), BLUE), f.label((0, O3), "O3", 24, -8, BLUE)
        if n == 2:
            for p, q in ((near, left), (near, right), (left, far), (right, far), (near, near2),
                         (left, left2), (right, right2), (near2, left2), (near2, right2)):
                f.line(p, q, GUIDE, 1.6)
            for r, y in ((STEM, O3), (STEM, O2), (BOTTOM, O2), (TOP, O1)):
                f.poly(circle(r, y), w=2.5)
            for s in (-1, 1):
                f.line((s * circle(STEM, O2)[0][0], O2), (s * circle(STEM, O2)[0][0], O3), INK, 2.5)
            for r, y in ((BOTTOM, O2), (TOP, O1)):
                f.line((-r, y), (r, y), BLUE, 1.8)
                f.dot((-r, y), BLUE), f.dot((r, y), BLUE)
                f.label((-r, y), "K", -20, 6, BLUE), f.label((r, y), "L", 20, 6, BLUE)
            tangent = hull(circle(TOP, O1) + circle(BOTTOM, O2))
            f.poly(tangent, color=INK, w=2.5)
        if n == 3:
            s = CORNER / sqrt(2)
            solid(f, box_faces(-s, s, -s, s, O3, O4), w=4)
            round_solid(f, STEM, O2, STEM, O3, w=4)
            round_solid(f, TOP, O1, BOTTOM, O2, w=4)
        body += f.body
    rows = 4 // cols
    grid = [((c * width, 0), (c * width, rows * height)) for c in range(1, cols)]
    grid += [((0, r * height), (cols * width, r * height)) for r in range(1, rows)]
    body += [f'<path d="M{a[0]} {a[1]}L{b[0]} {b[1]}" stroke="#d1d5db"/>' for a, b in grid]
    return svg(cols * width, rows * height, body)


def handle(f, radius, top, low, reach, start, end):
    """Tube whose centre line leaves the wall at angle `start` and returns at `end`."""
    line = []
    for i in range(61):
        t = i * pi / 60
        a = start + (end - start) * i / 60
        r = radius + reach * sin(t)
        line.append(see(r * sin(a), (top + low) / 2 - (low - top) / 2 * cos(t), -r * cos(a)))
    f.poly(line, color=INK, w=24, closed=False)
    f.poly(line, color="#ffffff", w=17, closed=False)
    return line


def handles(cols=2):
    width, height, body = 560, 500, []
    r, y1, y2 = 24, 40, 95
    for n in range(2):
        f = Frame((n % cols) * width, (n // cols) * height, 250, 30, 3.6, width)
        round_solid(f, r, y1, r, y2, w=4)
        if n == 0:
            line = handle(f, r, 52, 88, 17, pi / 4, pi / 4)
            far, near = see(-r / sqrt(2), y1, r / sqrt(2)), see((r + 17) / sqrt(2), y1, -(r + 17) / sqrt(2))
            wall = [see(r / sqrt(2), y, -r / sqrt(2)) for y in (y1, y2)]
            assert abs(wall[0][0] - wall[1][0]) < 1e-9
            f.line((-65, y1 * (1 - 65 / FOCAL)), near, BLUE, 2.5, "9 6")
            f.line(wall[0], wall[1], BLUE, 2.5, "9 6")
            f.dot((0, y1), BLUE), f.label((0, y1), "O", -16, 18, BLUE)
            f.dot(wall[0]), f.dot(line[0]), f.dot(line[-1])
            f.label((-58, 0), "← V1", 0, 66)
        else:
            line = handle(f, r, 52, 88, 17, pi / 2 - .12, pi / 7)
            f.dot(line[0]), f.dot(line[-1])
            for p in (line[0], line[-1]):
                f.line((p[0], 44), (p[0], 104), ACCENT, 2, "6 6")
        f.label((0, 0), "AB"[n], -220, 440, ACCENT, 28)
        body += f.body
    return svg(cols * width, (2 // cols) * height, body)


def objects(cols=3):
    width, height, body = 400, 440, []

    def number(f, x, y, z, s):
        p = see(x, y, z)
        f.dot(p, "#ffffff", 15), f.label(p, s, 0, 7, ACCENT, 21)
    for n in range(3):
        f = Frame((n % cols) * width, (n // cols) * height, (150, 200, 200)[n], (-70, -60, -50)[n], 3.3, width)
        if n == 0:                               # saucepan
            round_solid(f, 28, 55, 28, 85, PALE)
            solid(f, box_faces(-3.5, 3.5, -62, -27.5, 60, 65), MID)
            number(f, -8, 78, -26, "1"), number(f, 32, 62.5, -32, "2")
        if n == 1:                               # juice carton
            solid(f, box_faces(-15, 15, -15, 15, 65, 115), PALE)
            p = lambda a, b, y: (turned(a, b)[0], y, turned(a, b)[1])
            roof = [[p(-15, -15, 65), p(-15, 15, 65), p(0, 15, 45), p(0, -15, 45)],
                    [p(15, 15, 65), p(15, -15, 65), p(0, -15, 45), p(0, 15, 45)],
                    [p(15, -15, 65), p(-15, -15, 65), p(0, -15, 45)],
                    [p(-15, 15, 65), p(15, 15, 65), p(0, 15, 45)]]
            solid(f, roof, MID)
            number(f, -10, 92, -11, "1"), number(f, 8, 58, -12, "2")
        if n == 2:                               # table
            for a, b in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
                a0, b0 = a * 21 - 2.5, b * 21 - 2.5
                solid(f, box_faces(a0, a0 + 5, b0, b0 + 5, 66, 105), PALE)
            solid(f, box_faces(-25, 25, -25, 25, 60, 66), MID)
            number(f, 0, 60, 0, "1")
            for s, x, z in (("2", 0, -31), ("3", -31, 0), ("4", 31, 0)):
                f.label(see(x, 105, z), s, 0, 34, ACCENT, 21)
        f.label((0, 0), "ABC"[n], 24 - (150, 200, 200)[n], 34 + (70, 60, 50)[n], ACCENT, 28)
        body += f.body
    return svg(cols * width, (3 // cols) * height, body)


if __name__ == "__main__":
    check()
    for name, draw in (("fig-1-steps", steps), ("fig-2-handle", handles), ("fig-3-objects", objects)):
        (OUT / f"{name}.svg").write_text(draw())
        (OUT / f"{name}.narrow.svg").write_text(draw(cols=1))
    print("figures written; lowest corner B at %.0f0 px" % square(CORNER, O4)[0][1])
