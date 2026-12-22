"""Build the figures of the "light and shadow" lesson: a ball lit from one side.

The ball is seen from far away, looking down 25 degrees, so its outline is a
circle. Lengths are in units of its radius; y points down on the page.
Usage: python3 tools/build_light_and_shadow_figures.py
"""
from math import cos, degrees, atan2, hypot, pi, radians, sin, tan
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / (
    "content/drawing-illustration/light/light-and-shadow")
VIEW, HEIGHT = radians(25), radians(40)  # camera tilt, height of the light on the left
INK, RED, BLUE = "#1f2430", "#b42318", "#0b5f8a"
BOX = {n: "#%02x%02x%02x" % ((round(2.55 * v),) * 3)
       for n, v in enumerate((0, 12, 25, 38, 50, 62, 75, 88, 100), 1)}
LIGHT = (-cos(HEIGHT), -sin(HEIGHT) * cos(VIEW), sin(HEIGHT) * sin(VIEW))  # x, y down, to the eye
FOOT = cos(VIEW)                      # contact point, below the centre
SHADOW = (1 / tan(HEIGHT), FOOT, 1 / sin(HEIGHT), sin(VIEW))  # cx, cy, rx, ry
CONTACT = (0, FOOT, 0.35, 0.35 * sin(VIEW))
TURN = degrees(atan2(-LIGHT[1], -LIGHT[0]))   # light above the horizontal


def terminator(n=48):
    """Visible half of the circle at right angles to the light."""
    x, y, z = LIGHT
    k = hypot(x, y)
    u, v = (-y / k, x / k), (-z * x / k, -z * y / k)
    return [(cos(t) * u[0] + sin(t) * v[0], cos(t) * u[1] + sin(t) * v[1])
            for t in (pi * i / n for i in range(n + 1))]


def limb(n=48):
    """Outline of the ball on the shadow side, from the end of the terminator to its start."""
    x, y, _ = LIGHT
    k = hypot(x, y)
    return [(-cos(t) * -y / k - sin(t) * x / k, -cos(t) * x / k - sin(t) * y / k)
            for t in (pi * i / n for i in range(n + 1))]


class Panel:
    def __init__(self, x, y, w, h, r=None):
        self.x, self.y, self.w, self.h = x, y, w, h
        self.r = r or w / 6
        self.cx, self.cy, self.out = x + w * 0.39, y + h * 0.46, []

    def at(self, p):
        return self.cx + p[0] * self.r, self.cy + p[1] * self.r

    def path(self, points, fill="none", stroke="none", w=0, close=True, dash=""):
        d = "L".join("%.1f %.1f" % self.at(p) for p in points)
        extra = f' stroke-dasharray="{dash}"' if dash else ""
        self.out.append(f'<path d="M{d}{"Z" if close else ""}" fill="{fill}" '
                        f'stroke="{stroke}" stroke-width="{w}"{extra}/>')

    def ellipse(self, e, fill="none", stroke="none", w=0, dash="", turn=0):
        x, y = self.at(e)
        extra = f' stroke-dasharray="{dash}"' if dash else ""
        extra += f' transform="rotate({turn:.1f} {x:.1f} {y:.1f})"' if turn else ""
        self.out.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{e[2] * self.r:.1f}" '
                        f'ry="{e[3] * self.r:.1f}" fill="{fill}" stroke="{stroke}" '
                        f'stroke-width="{w}"{extra}/>')

    def floor(self, fill):
        self.out.append(f'<rect x="{self.x}" y="{self.y}" width="{self.w}" '
                        f'height="{self.h}" fill="{fill}"/>')

    def text(self, p, s, size, color=INK):
        x, y = self.at(p)
        self.out.append(f'<text x="{x:.1f}" y="{y + size * 0.35:.1f}" fill="{color}" '
                        f'font-size="{size}" text-anchor="middle">{s}</text>')

    def corner(self, s, size):
        self.out.append(f'<text x="{self.x + 10}" y="{self.y + size + 4}" fill="{RED}" '
                        f'font-size="{size}">{s}</text>')

    def arrow(self, w=3):
        x, y, _ = LIGHT
        k = hypot(x, y)
        a, b = [self.at((x / k * d, y / k * d)) for d in (1.75, 1.15)]
        dx, dy = (b[0] - a[0]), (b[1] - a[1])
        n = hypot(dx, dy)
        dx, dy = dx / n * 12, dy / n * 12
        self.out.append(
            f'<path d="M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}'
            f'M{b[0] - dx - dy * .6:.1f} {b[1] - dy + dx * .6:.1f}L{b[0]:.1f} {b[1]:.1f}'
            f'L{b[0] - dx + dy * .6:.1f} {b[1] - dy - dx * .6:.1f}" fill="none" '
            f'stroke="{RED}" stroke-width="{w}" stroke-linecap="round"/>')

    def ball(self, light, form, cast, contact, shadow=SHADOW):
        self.ellipse(shadow, cast)
        if contact:
            self.ellipse(CONTACT, contact)
        # The light zone goes on top, so that no light rim shows around the shadow.
        self.ellipse((0, 0, 1, 1), form)
        self.path(terminator() + [(-x, -y) for x, y in reversed(limb())], light)


def zones(w, h, size):
    p = Panel(0, 0, w, h)
    p.floor(BOX[7])
    p.ball(BOX[8], BOX[3], BOX[2], BOX[1])
    p.path(terminator(), stroke=RED, w=4, close=False)
    p.arrow(4)
    p.text((-0.42, -0.3), "A", size)
    p.text((0.62, 0.38), "B", size, "#ffffff")
    p.text((1.9, FOOT), "C", size, "#ffffff")
    x, y = terminator()[6]
    p.text((x + 0.02, y - 0.24), "D", size, RED)
    p.text((0, 1.36), "E", size, RED)
    p.path([(0, 1.22), (0, 1.03)], stroke=RED, w=2.5, close=False)
    return p


def steps(cells, w, h, size):
    out = []
    for i, (x, y) in enumerate(cells):
        p = Panel(x, y, w, h)
        p.floor(BOX[7] if i == 3 else "#ffffff")
        if i == 3:
            p.ball(BOX[8], BOX[3], BOX[2], BOX[1])
        else:
            if i == 2:
                p.ellipse(SHADOW, "#d9dde5", RED, 3)
                p.ellipse(CONTACT, "#9aa3b2")
            p.ellipse((0, 0, 1, 1), "#ffffff", INK, 3)
            if i == 1:
                p.ellipse((0, 0, LIGHT[2], 1), "none", "#7a8496", 1.5, "6 5", TURN)
                k = hypot(*LIGHT[:2])
                line = [(LIGHT[0] / k * d, LIGHT[1] / k * d) for d in (1.1, -1.0)]
                p.path(line, stroke=BLUE, w=1.5, close=False, dash="6 5")
            if i:
                p.path(terminator(), stroke=RED if i == 1 else INK, w=3, close=False)
        if i < 2:
            p.arrow()
        p.corner(i + 1, size)
        out.append(p)
    return out


def mistakes(cells, w, h, size):
    out = []
    for i, (x, y) in enumerate(cells):
        p = Panel(x, y, w, h)
        p.floor(BOX[7])
        if i == 0:
            p.ball(BOX[8], BOX[3], BOX[2], BOX[1])
        elif i == 1:                                    # reflected light too bright
            p.ball(BOX[8], BOX[3], BOX[2], BOX[1])
            k = hypot(*LIGHT[:2])
            inner = [(a + 0.3 * sin(pi * n / 48) * LIGHT[0] / k, b + 0.3 * sin(pi * n / 48) * LIGHT[1] / k)
                     for n, (a, b) in enumerate(limb())]
            p.path(limb() + inner[::-1], BOX[8])
        else:                                           # cast shadow away from the ball
            p.ball(BOX[8], BOX[3], BOX[2], None, (SHADOW[0] + 0.55, FOOT + 0.42, *SHADOW[2:]))
        p.corner("ABC"[i], size)
        out.append(p)
    return out


def write(name, w, h, panels):
    clip, body = [], []
    for i, p in enumerate(panels):
        clip.append(f'<clipPath id="c{i}"><rect x="{p.x}" y="{p.y}" width="{p.w}" height="{p.h}"/></clipPath>')
        body.append(f'<g clip-path="url(#c{i})">{"".join(p.out)}</g><rect x="{p.x}" y="{p.y}" '
                    f'width="{p.w}" height="{p.h}" fill="none" stroke="#c9ced8" stroke-width="2"/>')
    (OUT / name).write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" '
        f'height="{h}" font-family="sans-serif" role="img"><defs>{"".join(clip)}</defs>'
        f'{"".join(body)}</svg>\n', encoding="utf-8")


def check():
    # Every point of the terminator receives light at a grazing angle.
    for x, y in terminator():
        z = max(0, 1 - x * x - y * y) ** 0.5
        assert abs(x * LIGHT[0] + y * LIGHT[1] + z * LIGHT[2]) < 1e-6
    # Rays that graze the ball land on the edge of the shadow ellipse.
    normal = (0, -cos(VIEW), sin(VIEW))
    a = terminator(4)[0] + (0,)
    b = tuple(LIGHT[(i + 1) % 3] * a[(i + 2) % 3] - LIGHT[(i + 2) % 3] * a[(i + 1) % 3] for i in range(3))
    for i in range(24):
        p = [cos(i * pi / 12) * m + sin(i * pi / 12) * n for m, n in zip(a, b)]
        t = (sum(m * n for m, n in zip(p, normal)) + 1) / sum(m * n for m, n in zip(LIGHT, normal))
        x, y = p[0] - t * LIGHT[0], p[1] - t * LIGHT[1]
        assert abs(((x - SHADOW[0]) / SHADOW[2]) ** 2 + ((y - SHADOW[1]) / SHADOW[3]) ** 2 - 1) < 1e-9
    r = 300
    print(f"terminator {2 * r * LIGHT[2]:.0f} x {2 * r}, turned {TURN:.1f} degrees")
    print("shadow centre +%.0f +%.0f, size %.0f x %.0f" % tuple(
        r * v for v in (SHADOW[0], SHADOW[1], 2 * SHADOW[2], 2 * SHADOW[3])))
    print("contact %.0f x %.0f" % (2 * r * CONTACT[2], 2 * r * CONTACT[3]))


if __name__ == "__main__":
    check()
    OUT.mkdir(parents=True, exist_ok=True)
    write("fig-1-zones.svg", 900, 520, [zones(900, 520, 34)])
    write("fig-1-zones.narrow.svg", 420, 280, [zones(420, 280, 24)])
    write("fig-2-steps.svg", 912, 612, steps([(0, 0), (462, 0), (0, 312), (462, 312)], 450, 300, 26))
    write("fig-2-steps.narrow.svg", 420, 1156, steps([(0, 292 * i) for i in range(4)], 420, 280, 26))
    write("fig-3-mistakes.svg", 924, 210, mistakes([(0, 0), (312, 0), (624, 0)], 300, 210, 24))
    write("fig-3-mistakes.narrow.svg", 420, 864, mistakes([(0, 292 * i) for i in range(3)], 420, 280, 26))
