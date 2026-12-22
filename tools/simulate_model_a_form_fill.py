"""Follow the fill steps of the "model-a-form" lesson pixel by pixel.

Stops with an error if a fill leaks, even when an ellipse is misplaced by 3 px,
or if a printed reading point is not in the middle of its plane.
"""
from collections import Counter
from math import acos, cos, degrees, hypot, radians, sin

LEFT, TOP, SIZE = 380, 230, 640
CX, CY, RADIUS = 700, 550, 300
LAMP_SIDE = (467, 373)  # in the thin space left beside the gray 8 ellipse
LIGHT = (-cos(radians(40)), -sin(radians(40)) * cos(radians(25)), sin(radians(40)) * sin(radians(25)))
TERMINATOR = (CX, CY, 160, 600, 5)
PLANES = [(620, 490, 155, 575, 6), (570, 450, 135, 510, 7), (510, 405, 95, 355, 8)]
READING = {8: (510, 405, 20), 7: (585, 463, 45), 6: (652, 513, 62.5), 5: (724, 568, 80)}
COS, SIN = cos(radians(37)), sin(radians(37))


def angle(x, y):
    px, py = (x - CX) / RADIUS, (y - CY) / RADIUS
    d = px * LIGHT[0] + py * LIGHT[1] + max(0, 1 - px * px - py * py) ** .5 * LIGHT[2]
    return degrees(acos(max(-1, min(1, d))))


def step(grid, cx, cy, w, h, tone):
    """Draw a rotated ellipse on the ball, then fill the lamp side with the bucket."""
    for y in range(SIZE):
        for x in range(SIZE):
            dx, dy = x + LEFT - cx, y + TOP - cy
            if grid[y][x] and (2 * (dx * COS + dy * SIN) / w) ** 2 + (2 * (dy * COS - dx * SIN) / h) ** 2 <= 1:
                grid[y][x] = tone
    x, y = LAMP_SIDE[0] - LEFT, LAMP_SIDE[1] - TOP
    old, todo = grid[y][x], [(x, y)]
    while todo and old != tone:
        i, j = todo.pop()
        if 0 <= i < SIZE and 0 <= j < SIZE and grid[j][i] == old:
            grid[j][i] = tone
            todo += [(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)]


def run(shift=(0, 0), moved=None):
    grid = [[3 if hypot(x + LEFT - CX, y + TOP - CY) <= RADIUS else 0 for x in range(SIZE)] for y in range(SIZE)]
    step(grid, *TERMINATOR)
    for i, (cx, cy, w, h, tone) in enumerate(PLANES):
        dx, dy = shift if i == moved else (0, 0)
        step(grid, cx + dx, cy + dy, w, h, tone)
    return grid


def count(grid):
    return Counter(tone for row in grid for tone in row)


if __name__ == "__main__":
    grid = run()
    reference = count(grid)
    ball = [(x, y) for y in range(SIZE) for x in range(SIZE) if grid[y][x]]
    wrong = 0
    for x, y in ball:
        a = angle(x + LEFT, y + TOP)
        wrong += grid[y][x] != (3 if a > 90 else 5 if a > 70 else 6 if a > 55 else 7 if a > 35 else 8)
    print(f"{100 * wrong / len(ball):.1f} % of the ball is outside its computed plane")
    assert wrong / len(ball) < .03
    for tone, (x, y, target) in READING.items():
        assert grid[y - TOP][x - LEFT] == tone and abs(angle(x, y) - target) < 3, (tone, angle(x, y))
    for moved in range(3):
        for shift in ((3, 0), (-3, 0), (0, 3), (0, -3)):
            got = count(run(shift, moved))
            for tone in (5, 6, 7, 8):
                assert .7 < got[tone] / reference[tone] < 1.3, (PLANES[moved], shift, tone, got[tone], reference[tone])
    print("No leak, even with an ellipse misplaced by 3 px")
