"""Build the figures of the "model a form" lesson: flat planes of tone, then fused ones.

Every edge between two planes is a circle where light arrives at the same angle.
Usage: python3 tools/build_model_a_form_figures.py
"""
from math import acos, cos, hypot, pi, radians, sin
from pathlib import Path

from build_light_and_shadow_figures import (
    BOX, CONTACT, FOOT, INK, LIGHT, RED, SHADOW, TURN, VIEW, Panel)

OUT = Path(__file__).resolve().parent.parent / (
    "content/drawing-illustration/light/model-a-form")
V = {n: v for n, v in enumerate((0, 12, 25, 38, 50, 62, 75, 88, 100), 1)}
PLANES = ((90, 5), (70, 6), (55, 7), (35, 8))   # angle to the light, gray
BOUNCE = (0.74, 0.63, 0.24)                    # light sent back by the surroundings
MIDDLES = ((0, 88), (17, 88), (45, 75), (62.5, 62), (80, 50), (90, 27))


def gray(v):
    return "#%02x%02x%02x" % ((round(2.55 * v),) * 3)


def cap(angle, light=LIGHT, n=48):
    """Part of the visible disc where light arrives within `angle` of a right angle to the surface."""
    lx, ly, lz = light
    k = hypot(lx, ly)
    ux, uy = lx / k, ly / k
    c, s = cos(radians(angle)), sin(radians(angle))
    ring = [(ux * (c * k - s * lz * cos(t)) - uy * s * sin(t),
             uy * (c * k - s * lz * cos(t)) + ux * s * sin(t), c * lz + s * k * cos(t))
            for t in (2 * pi * i / n for i in range(n))]
    if abs(c / k) >= 1:
        return [[p[:2] for p in ring]] if ring[0][2] > 0 else []
    edge = acos(c / k)
    rim = [(ux * cos(t) - uy * sin(t), uy * cos(t) + ux * sin(t))
           for t in (edge * (2 * i / n - 1) for i in range(n + 1))]
    ellipse = [p[:2] for p in ring]
    # With the light behind the ball, the near half of the ring is on the lamp side.
    return [rim, ellipse] if lz >= 0 else [rim]


def tone_at(angle):
    for (a, v), (b, w) in zip(MIDDLES, MIDDLES[1:]):
        if angle <= b:
            return v + (w - v) * (angle - a) / (b - a)
    return MIDDLES[-1][1]


def planes(p, tones=PLANES, base=3):
    p.ellipse((0, 0, 1, 1), BOX[base])
    for angle, g in tones:
        for part in cap(angle):
            p.path(part, BOX[g])


def fused(p):
    p.ellipse((0, 0, 1, 1), BOX[3])
    # Reflected light: weak, on the far side of the shadow. The lit planes cover the rest.
    for i in range(16):
        for part in cap(56 - 3 * i, BOUNCE):
            p.path(part, gray(25 + 6 * (i + 1) / 16))
    for i in range(46):
        angle = 90 - 2 * i if i < 45 else 1
        for part in cap(angle):
            p.path(part, gray(tone_at(angle)))


def ground(p, cast=True):
    p.floor(BOX[4])
    if cast:
        p.ellipse(SHADOW, BOX[2])
        p.ellipse(CONTACT, BOX[1])


def numbers(p, size):
    k = hypot(*LIGHT[:2])
    for d, g in ((0.8, 8), (0.48, 7), (0.2, 6), (-0.1, 5), (-0.62, 3)):
        p.text((LIGHT[0] / k * d, LIGHT[1] / k * d), g, size, INK if g > 4 else "#ffffff")


def zones(w, h, size):
    p = Panel(0, 0, w, h)
    ground(p)
    planes(p)
    p.arrow(4)
    numbers(p, size)
    p.text((1.9, FOOT), 2, size, "#ffffff")
    return [p]


def steps(cells, w, h, size):
    out = []
    for i, (x, y) in enumerate(cells):
        p = Panel(x, y, w, h)
        ground(p)
        if i == 3:
            fused(p)
        else:
            planes(p, PLANES[:(1, 2, 4)[i]])
        if i == 1:
            c, s = cos(radians(70)), sin(radians(70))
            p.ellipse((LIGHT[0] * c, LIGHT[1] * c, s * LIGHT[2], s), "none", RED, 2.5, "6 5", TURN)
        if i == 0:
            p.arrow()
        p.corner(i + 1, size)
        out.append(p)
    return out


def forms(cells, w, h, size):
    """The same light on a ball, a cylinder, a cone and a box."""
    up, turn = radians(55), radians(-55)
    flat = cos(up)
    lx, near, lu = sin(turn) * flat, cos(turn) * flat, sin(up)
    light = (lx, near * sin(VIEW) - lu * cos(VIEW), near * cos(VIEW) + lu * sin(VIEW))

    def tone(d):
        v = 93 * (max(0, d) * 0.937 + 0.063) ** (1 / 2.2)
        g = min(V, key=lambda n: abs(V[n] - v))
        return 3 if d <= 0 else max(5, g)

    def page(x, u, z):                       # right, up, towards the eye
        return x, z * sin(VIEW) - u * cos(VIEW)

    out = []
    for i, (x, y) in enumerate(cells):
        p = Panel(x, y, w, h, r=w / 5)
        p.cx = x + w / 2
        p.floor(BOX[4])
        if i == 0:
            p.ellipse((0, 0, 1, 1), BOX[3])
            last = None
            for a in range(90, 0, -1):
                g = tone(cos(radians(a)) + 1e-9)
                if g != last:
                    last = g
                    for part in cap(a, light):
                        p.path(part, BOX[g])
        elif i in (1, 2):
            lean = 0 if i == 1 else radians(24)
            r, top, low = (0.75, 0.95, -0.85) if i == 1 else (0.95, 1.15, -0.95)
            start = None
            for a in range(-180, 181):
                n = (sin(radians(a)) * cos(lean), sin(lean), cos(radians(a)) * cos(lean))
                seen = n[1] * sin(VIEW) + n[2] * cos(VIEW) > 0 and a < 180
                g = tone(n[0] * lx + n[1] * lu + n[2] * near) if seen else None
                if start and g != start[1]:
                    arc = [radians(b) for b in range(start[0], a + 1)]
                    points = [page(r * sin(b), low, r * cos(b)) for b in arc]
                    points += ([page(0, top, 0)] if i == 2 else
                               [page(r * sin(b), top, r * cos(b)) for b in reversed(arc)])
                    p.path(points, BOX[start[1]], BOX[start[1]], 0.8)
                    start = None
                if g and not start:
                    start = (a, g)
            if i == 1:
                p.ellipse((*page(0, top, 0), r, r * sin(VIEW)), BOX[tone(lu)])
        else:
            c, top, low = 1.0, 0.8, -0.75
            left, front, right, back = (-c, 0), (0, c), (c, 0), (0, -c)
            for (a, b), normal in (((left, front), (-1, 1)), ((front, right), (1, 1))):
                d = (normal[0] * lx + normal[1] * near) / 2 ** 0.5
                p.path([page(a[0], low, a[1]), page(b[0], low, b[1]),
                        page(b[0], top, b[1]), page(a[0], top, a[1])], BOX[tone(d)])
            p.path([page(q[0], top, q[1]) for q in (left, front, right, back)], BOX[tone(lu)])
        p.corner("ABCD"[i], size)
        out.append(p)
    return out


def mistakes(cells, w, h, size):
    out = []
    for i, (x, y) in enumerate(cells):
        p = Panel(x, y, w, h)
        ground(p)
        if i == 0:
            fused(p)
        elif i == 1:                          # the tones follow the outline
            for n in range(40):
                r = 1 - n / 40
                p.ellipse((0, 0, r, r), gray(88 - 58 * r ** 3))
        else:                                 # light too close to the shadow
            planes(p, ((90, 3), (70, 4), (55, 5), (35, 6)))
        p.corner("ABC"[i], size)
        out.append(p)
    return out


def write(name, w, h, panels):
    clip, body = [], []
    for i, p in enumerate(panels):
        clip.append(f'<clipPath id="c{i}"><rect x="{p.x}" y="{p.y}" width="{p.w}" height="{p.h}"/></clipPath>')
        body.append(f'<g clip-path="url(#c{i})">{"".join(p.out)}</g>')
    (OUT / name).write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" '
        f'height="{h}" font-family="sans-serif" role="img"><defs>{"".join(clip)}</defs>'
        f'{"".join(body)}</svg>\n', encoding="utf-8")


def check():
    for angle, g in PLANES:
        c, s = cos(radians(angle)), sin(radians(angle))
        print(f"gray {g}: ellipse {600 * s * LIGHT[2]:.0f} x {600 * s:.0f}, centre "
              f"({700 + 300 * c * LIGHT[0]:.0f}, {550 + 300 * c * LIGHT[1]:.0f})")
        for part in cap(angle):
            for x, y in part:
                assert x * x + y * y < 1 + 1e-9
    # A matte surface: light falls with the cosine, plus the little light found in the shadow.
    floor = (25 / 88) ** 2.2
    for angle in (0, 17, 35, 45, 55, 60, 62.5, 70, 80, 90):
        v = 88 * (cos(radians(angle)) * (1 - floor) + floor) ** (1 / 2.2)
        print(f"  {angle:>4} degrees: V {v:.0f}, drawn {tone_at(angle):.0f}")


if __name__ == "__main__":
    check()
    OUT.mkdir(parents=True, exist_ok=True)
    two = [(0, 0), (456, 0), (0, 306), (456, 306)]
    write("fig-1-planes.svg", 900, 520, zones(900, 520, 30))
    write("fig-1-planes.narrow.svg", 420, 280, zones(420, 280, 19))
    write("fig-2-steps.svg", 906, 606, steps(two, 450, 300, 26))
    write("fig-2-steps.narrow.svg", 420, 1138, steps([(0, 286 * i) for i in range(4)], 420, 280, 26))
    write("fig-3-forms.svg", 918, 250, forms([(231 * i, 0) for i in range(4)], 225, 250, 24))
    write("fig-3-forms.narrow.svg", 420, 446, forms([(0, 0), (213, 0), (0, 226), (213, 226)], 207, 220, 24))
    write("fig-4-mistakes.svg", 912, 210, mistakes([(0, 0), (306, 0), (612, 0)], 300, 210, 24))
    write("fig-4-mistakes.narrow.svg", 420, 852, mistakes([(0, 286 * i) for i in range(3)], 420, 280, 26))
