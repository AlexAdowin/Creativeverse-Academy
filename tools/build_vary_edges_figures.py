"""Build the figures of the "vary edges" lesson: sharp, soft and lost edges.

The soft end of the cast shadow is computed for a lamp seen under 5 degrees.
Usage: python3 tools/build_vary_edges_figures.py
"""
from math import atan2, cos, degrees, hypot, radians, sin, sqrt, tan
from pathlib import Path

from build_light_and_shadow_figures import BOX, CONTACT, FOOT, HEIGHT, INK, LIGHT, RED, VIEW, Panel
from build_model_a_form_figures import cap, fused, gray, planes, tone_at

OUT = Path(__file__).resolve().parent.parent / (
    "content/drawing-illustration/light/vary-edges")
LAMP = radians(5)                              # apparent width of the lamp
SHADE_FROM, CAST_FROM, CAST_TO, SHADE_TO = -53, 29, 110, 127   # degrees around the ball, clockwise


def shadow(s, spread=LAMP):
    """Edge of the cast shadow for one part of the lamp: s = -1 full shadow, 1 full light."""
    h = HEIGHT - s * spread / 2
    near, far = -tan((HEIGHT + s * spread / 2) / 2), 1 / tan(h / 2)
    deep = (1 + s * spread / 2 / sin(HEIGHT)) * sin(VIEW)
    return (near + far) / 2, FOOT, (far - near) / 2, deep


def cast(p, tone, soft=True, floor=38, n=14):
    if soft:
        for i in range(n + 1):
            s = 1 - 2 * i / n
            p.ellipse(shadow(s), gray(floor + (tone - floor) * (i + 1) / (n + 1)))
    else:
        p.ellipse(shadow(0), gray(tone))
    p.ellipse(CONTACT, BOX[1])


def arc(a, b):
    return [(cos(radians(t)), sin(radians(t))) for t in range(a, b + 1, 2)]


def soften(p, a, b, tone, width, n=6):
    """Fade the ball into its surroundings along part of its outline."""
    d = "L".join("%.1f %.1f" % p.at(q) for q in arc(a, b))
    for i in range(n):
        p.out.append(f'<path d="M{d}" fill="none" stroke="{gray(tone)}" stroke-opacity="0.22" '
                     f'stroke-width="{2 * width * p.r * (n - i) / n:.1f}"/>')


def ball(p, sharp_terminator=False):
    p.ellipse((0, 0, 1, 1), BOX[3])
    for i in range(46):
        angle = 90 - 2 * i if i < 45 else 1
        v = tone_at(angle)
        if sharp_terminator:
            v = tone_at(min(angle, 80))
        for part in cap(angle):
            p.path(part, gray(v))


def finished(p):
    p.floor(BOX[4])
    cast(p, 25)
    ball(p)
    soften(p, SHADE_FROM, CAST_FROM, 38, 0.03)


def tag(p, at, s, size, to=None):
    if to:
        p.path([at, to], stroke=RED, w=2.5, close=False)
    x, y = p.at(at)
    p.out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{size * .72:.1f}" fill="#ffffff" stroke="{RED}" stroke-width="2"/>')
    p.text(at, s, size, RED)


def edges(w, h, size):
    p = Panel(0, 0, w, h)
    finished(p)
    tag(p, (-1.35, -0.62), "A", size, (-0.86, -0.51))
    tag(p, (0.35, 0.02), "B", size)
    tag(p, (1.4, 0.35), "C", size, (0.78, 0.66))
    tag(p, (2.75, 0.42), "D", size, (2.62, 0.84))
    return [p]


def forms(cells, w, h, size):
    """A sharp corner, a rounded corner and a cylinder under the same light, from the left."""
    flat = cos(radians(35))
    out = []
    for i, (x, y) in enumerate(cells):
        p = Panel(x, y, w, h, r=w / 3.1)
        p.cx, p.cy = x + w / 2, y + h * 0.5
        p.floor(BOX[4])
        round_ = (0.0, 0.32, 0.92)[i]
        half = 0.92 - round_
        # Outline seen from the eye: left face, corner turned to the eye, right face.
        def point(a):
            n = radians(a)
            return round_ * sin(n), half * sqrt(2) + round_ * cos(n)

        def page(q, u):
            return q[0], q[1] * sin(VIEW) - u * cos(VIEW)

        def tone(a):
            d = -sin(radians(a)) * flat
            return 25 if d <= 0 else 93 * (d * .937 + (25 / 93) ** 2.2) ** (1 / 2.2)

        top, low = 0.95, -0.85
        reach = half * sqrt(2)
        strips = []
        for (cx, cz), start, end in (((-reach, 0), -90, -45), ((0, reach), -45, 45), ((reach, 0), 45, 90)):
            def on(a):
                return cx + round_ * sin(radians(a)), cz + round_ * cos(radians(a))
            if round_:
                strips += [(on(a), on(min(a + 1.6, end)), a + .5) for a in range(start, end)]
            if half and end < 90:
                n = radians(end)
                strips.append((on(end), (on(end)[0] + 2 * half * cos(n), on(end)[1] - 2 * half * sin(n)), end))
        for a, b, n in strips:
            p.path([page(a, low), page(b, low), page(b, top), page(a, top)], gray(tone(n)))
        ring = []
        for k in range(4):
            for t in range(-45, 46, 3):
                q, c, s = point(t), cos(radians(90 * k)), sin(radians(90 * k))
                ring.append((q[0] * c + q[1] * s, -q[0] * s + q[1] * c))
        p.path([page(q, top) for q in ring], BOX[8])
        p.corner("ABC"[i], size)
        out.append(p)
    return out


def steps(cells, w, h, size):
    out = []
    for i, (x, y) in enumerate(cells):
        p = Panel(x, y, w, h)
        p.floor(BOX[4])
        cast(p, 12 if i == 0 else 25, soft=i >= 2)
        (ball if i else fused)(p)
        if i == 3:
            soften(p, SHADE_FROM, CAST_FROM, 38, 0.03)
        p.corner(i + 1, size)
        out.append(p)
    return out


def mistakes(cells, w, h, size):
    out = []
    for i, (x, y) in enumerate(cells):
        p = Panel(x, y, w, h)
        if i == 0:
            finished(p)
        elif i == 1:
            p.floor(BOX[4])
            cast(p, 12, soft=False)
            planes(p)
        else:
            p.floor(BOX[4])
            p.out.append('<g filter="url(#blur)">')
            cast(p, 25, soft=False)
            ball(p)
            p.out.append("</g>")
        p.corner("ABC"[i], size)
        out.append(p)
    return out


def write(name, w, h, panels):
    clip = [f'<filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="{panels[0].r * .12:.1f}"/></filter>'] if "mistakes" in name else []
    body = []
    for i, p in enumerate(panels):
        clip.append(f'<clipPath id="c{i}"><rect x="{p.x}" y="{p.y}" width="{p.w}" height="{p.h}"/></clipPath>')
        body.append(f'<g clip-path="url(#c{i})">{"".join(p.out)}</g>')
    (OUT / name).write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" '
        f'height="{h}" font-family="sans-serif" role="img"><defs>{"".join(clip)}</defs>'
        f'{"".join(body)}</svg>\n', encoding="utf-8")


def check():
    def ends(s):
        cx, cy, rx, ry = shadow(s)
        return 300 * (cx - rx), 300 * (cx + rx), 300 * ry
    lit, dark = ends(1), ends(-1)
    print(f"soft edge in px: far end {lit[1] - dark[1]:.0f}, sides {lit[2] - dark[2]:.0f}, near end {dark[0] - lit[0]:.0f}")
    cx, cy, rx, ry = shadow(0)
    inside = [t for t in range(-180, 180) if ((cos(radians(t)) - cx) / rx) ** 2 + ((sin(radians(t)) - cy) / ry) ** 2 < 1]
    print("the ball stands against the cast shadow from", inside[0], "to", inside[-1], "degrees")
    assert abs(inside[0] - CAST_FROM) < 3 and abs(inside[-1] - CAST_TO) < 3
    along = degrees(atan2(LIGHT[1], LIGHT[0]))
    assert abs((along + 90) - SHADE_FROM) % 360 < 2 and abs((along - 90) % 360 - SHADE_TO) < 2
    # Reading points printed in the lesson, in px of the 1800 x 1200 image.
    for x, y, where in ((880, 770, "ball"), (930, 800, "cast")):
        q = (x - 700) / 300, (y - 550) / 300
        assert (hypot(*q) < 1) == (where == "ball")
        assert ((q[0] - cx) / rx) ** 2 + ((q[1] - cy) / ry) ** 2 < 1
    print(f"far end of the shadow at x = {700 + 300 * (cx + rx):.0f}, y = {550 + 300 * cy:.0f}")


if __name__ == "__main__":
    check()
    OUT.mkdir(parents=True, exist_ok=True)
    two = [(0, 0), (456, 0), (0, 306), (456, 306)]
    write("fig-1-edges.svg", 900, 520, edges(900, 520, 28))
    write("fig-1-edges.narrow.svg", 420, 280, edges(420, 280, 18))
    write("fig-2-forms.svg", 912, 290, forms([(0, 0), (306, 0), (612, 0)], 300, 290, 24))
    write("fig-2-forms.narrow.svg", 420, 512, forms([(0, 0), (213, 0), (106, 259)], 207, 253, 24))
    write("fig-3-steps.svg", 906, 606, steps(two, 450, 300, 26))
    write("fig-3-steps.narrow.svg", 420, 1138, steps([(0, 286 * i) for i in range(4)], 420, 280, 26))
    write("fig-4-mistakes.svg", 912, 210, mistakes([(0, 0), (306, 0), (612, 0)], 300, 210, 24))
    write("fig-4-mistakes.narrow.svg", 420, 852, mistakes([(0, 286 * i) for i in range(3)], 420, 280, 26))
