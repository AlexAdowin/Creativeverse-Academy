"""Build the figures of the "objects in space" lesson with a pinhole camera.

Usage: python3 tools/build_objects_in_space_figures.py

One unit is 10 pixels of the learner's 2800 x 2100 image. The eye is 160 cm above
the floor, so a foot d pixels below the horizon gives d / 160 pixels per centimetre.
The floor line 800 px below the horizon lies at the reference depth (2 cm per unit).
"""
from math import cos, pi, sin, sqrt
from pathlib import Path

from build_assemble_volumes_figures import (BLUE, MID, PALE, WARM, Frame,
                                            box_faces, see, solid, turned)
from build_two_point_box_figures import ACCENT, GUIDE, INK, svg

OUT = Path(__file__).resolve().parent.parent / (
    "content/drawing-illustration/construction/objects-in-space")
CM = .5                                          # units per centimetre at the reference depth
EYE, HORIZON = 160, 80                           # centimetres; units from the top of the image
TILE = 35 * CM * sqrt(2)                         # side; the diagonal is 70 cm, or 350 px at 800 px
ROOM = 4 * TILE                                  # far corner of the room, on the axis
# name: tiles from the far corner (along V2, along V1), height in cm, fill
FURNITURE = {"wardrobe": (-5, -3, -1, 0, 200, PALE), "table": (-3, -1, -4, -2, 75, MID),
             "stool": (-5, -4, -4, -3, 45, WARM)}


def floor(a, b, height=0):
    """Image point of tile corner (a, b), counted from the far corner of the room."""
    x, z = turned(ROOM + a * TILE, ROOM + b * TILE)
    return see(x, (EYE - height) * CM, z)


def check():
    assert abs(floor(0, 0)[1] - 40) < 1e-9 and abs(floor(0, 0)[0]) < 1e-9   # corner: 400 px
    for n in range(-4, 5):                       # a mark every 350 px on the 800 px line
        x, y = floor(-4 + n, -4 - n)
        assert abs(y - 80) < 1e-9 and abs(x - 35 * n) < 1e-9
    for a1, a2, b1, b2, h, _ in FURNITURE.values():
        for a in (a1, a2):
            for b in (b1, b2):                   # height = distance to the horizon x h / 160
                foot, top = floor(a, b), floor(a, b, h)
                assert abs(foot[1] - top[1] - foot[1] * h / EYE) < 1e-9 and abs(foot[0] - top[0]) < 1e-9


class Room(Frame):
    """Panel showing the whole image; drawing is clipped to it."""

    def __init__(self, dx, dy, name, scale=4.4):
        w, h = 280 * scale, 210 * scale
        super().__init__(dx, dy, w / 2, HORIZON * scale, scale, w)
        self.name, self.box = name, (dx, dy, w, h)

    def done(self):
        x, y, w, h = self.box
        return (f'<clipPath id="{self.name}"><rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}"/></clipPath>'
                f'<g clip-path="url(#{self.name})">{"".join(self.body)}</g>'
                f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="none" stroke="#d1d5db" stroke-width="2"/>')

    def walls(self, color=INK, w=2.5):
        foot, top = floor(0, 0), floor(0, 0, 250)
        self.line(foot, top, color, w)
        for i in (0, 1):
            far = [(-8, 0), (0, -8)][i]
            self.line(foot, floor(*far), color, w), self.line(top, floor(*far, 250), color, w)

    def tiles(self, color=GUIDE, w=1.4):
        for i in range(0, 13):                   # stop just in front of the eye
            self.line(floor(-i, 0), floor(-i, i - 15.5), color, w)
            self.line(floor(0, -i), floor(i - 15.5, -i), color, w)

    def horizon(self):
        self.line((-140, 0), (140, 0), GUIDE, 1.6, "10 7")

    def vanishing(self):
        self.dot((-140, 0), r=9), self.dot((140, 0), r=9)
        self.label((-140, 0), "V1", 30, -14, size=26), self.label((140, 0), "V2", -30, -14, size=26)


def footprint(f, name, **style):
    a1, a2, b1, b2 = FURNITURE[name][:4]
    f.poly([floor(a1, b1), floor(a1, b2), floor(a2, b2), floor(a2, b1)], **style)


def furniture(f, name, fill=None, w=3.5):
    a1, a2, b1, b2, h, color = FURNITURE[name]
    solid(f, box_faces(ROOM + a1 * TILE, ROOM + a2 * TILE, ROOM + b1 * TILE, ROOM + b2 * TILE,
                       (EYE - h) * CM, EYE * CM), fill or color, w=w)


def steps(cols=2):
    scale = 3.2
    w, h, gap, body = 280 * scale, 210 * scale, 12, []
    for n in range(4):
        f = Room((n % cols) * (w + gap), (n // cols) * (h + gap), f"p{n}", scale)
        if n == 0:
            f.horizon(), f.vanishing()
            for s in (-1, 1):
                f.line(floor(0, 0), (s * 140, 0), GUIDE, 1.4, "7 6")
                f.line(floor(0, 0, 250), (s * 140, 0), GUIDE, 1.4, "7 6")
            f.walls(w=4)
            f.dot((0, 0), BLUE, 6), f.label((0, 0), "M", 18, -10, BLUE, 24)
            f.label(floor(0, 0), "400 px", 12, 40, BLUE, 24), f.dot(floor(0, 0), BLUE, 7)
        if n == 1:
            f.horizon(), f.vanishing(), f.tiles(), f.walls()
            f.line((-140, 80), (140, 80), BLUE, 2.5)
            for i in range(-4, 5):
                f.dot((i * 35, 80), r=7)
            f.label((0, 80), "350 px", 56, 34, BLUE, 24), f.label((-140, 80), "800 px", 58, -14, BLUE, 24)
        if n == 2:
            f.horizon(), f.tiles("#b9c0cc", 1.2), f.walls("#8a93a5", 2)
            for i, name in enumerate(FURNITURE):
                a1, _, b1, _, height, color = FURNITURE[name]
                footprint(f, name, fill=color, w=3)
                foot, top = floor(a1, b1), floor(a1, b1, height)
                f.line(foot, (foot[0], 0), BLUE, 2, "6 6")
                f.line(foot, top, ACCENT, 6)
                f.dot(foot, r=7)
                f.label(foot, "123"[i], -22, 24, ACCENT, 28)
        if n == 3:
            f.tiles("#b9c0cc", 1.2), f.walls()
            for name in FURNITURE:
                furniture(f, name)
        f.label((-140, -80), str(n + 1), 28, 42, ACCENT, 34)
        body.append(f.done())
    rows = 4 // cols
    return svg(round(cols * w + (cols - 1) * gap), round(rows * h + (rows - 1) * gap), body)


def person(f, x, foot, scale_foot, color=PALE):
    """Simple standing figure, 170 cm, drawn at the scale of `scale_foot`."""
    k = scale_foot / EYE                         # units per centimetre
    top = foot - 170 * k
    body = [(-14, 0), (-21, 95), (-25, 140), (25, 140), (21, 95), (14, 0)]
    f.poly([(x + px * k, foot - py * k) for px, py in body], color, w=3)
    f.poly([(x + 11 * k * cos(i * pi / 24), top + 13 * k + 13 * k * sin(i * pi / 24)) for i in range(48)], color, w=3)


def scale_figure(cols=2):
    w, h, gap, body = 620, 420, 12, []
    for n in range(2):
        f = Frame((n % cols) * (w + gap), (n // cols) * (h + gap), 310, 105, 4, w)
        f.line((-75, 0), (75, 0), BLUE, 2.5, "9 6")
        for x, foot in ((52, 24), (10, 38), (-42, 66)):
            f.line((x - 9, foot), (x + 9, foot), GUIDE, 2)
            person(f, x, foot, foot if n == 0 or foot == 66 else 66 * .62, PALE if n == 0 or foot == 66 else WARM)
        f.label((-77, 0), "AB"[n], 18, -70, ACCENT, 30)
        body += f.body
        x, y = (n % cols) * (w + gap), (n // cols) * (h + gap)
        body.append(f'<rect x="{x + 1}" y="{y + 1}" width="{w - 2}" height="{h - 2}" fill="none" stroke="#d1d5db" stroke-width="2"/>')
    rows = 2 // cols
    return svg(cols * w + (cols - 1) * gap, rows * h + (rows - 1) * gap, body)


if __name__ == "__main__":
    check()
    for name, draw in (("fig-1-scale", scale_figure), ("fig-2-steps", steps)):
        (OUT / f"{name}.svg").write_text(draw())
        (OUT / f"{name}.narrow.svg").write_text(draw(cols=1))
    for name, (a1, _, b1, _, h, _) in FURNITURE.items():
        x, y = floor(a1, b1)
        print(f"{name}: near corner {1400 + 10 * x:.0f} px from the left, {10 * y:.0f} px below the horizon, "
              f"height {10 * y * h / EYE:.0f} px")
