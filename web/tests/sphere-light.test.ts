import { expect, it } from "vitest";
import { CENTER, FIRST, HEIGHT, RADIUS, VIEW, castShadow, formShadow, labels, lightVector, shade, shadowLength, sideOf, terminator, type Light } from "@/lib/sphere-light";

const LIGHTS: Light[] = [];
for (let turn = -180; turn <= 180; turn += 15) for (let height = HEIGHT.min; height <= HEIGHT.max; height += 15) LIGHTS.push({ turn, height });
const inside = (polygon: (readonly [number, number])[], x: number, y: number) => {
  let hit = false;
  polygon.forEach(([ax, ay], i) => {
    const [bx, by] = polygon[(i + 1) % polygon.length]!;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
  });
  return hit;
};

it("gives a unit vector towards the light", () => {
  for (const light of LIGHTS) expect(Math.hypot(...lightVector(light))).toBeCloseTo(1, 9);
  expect(lightVector(FIRST)[0]).toBeLessThan(0);
});
it("draws the terminator where light only grazes the ball, from edge to opposite edge", () => {
  for (const light of LIGHTS) {
    const l = lightVector(light), line = terminator(l);
    for (const [x, y] of line) expect(x * l[0] + y * l[1] + Math.sqrt(Math.max(0, 1 - x * x - y * y)) * l[2]).toBeCloseTo(0, 6);
    const [a, b] = [line[0]!, line.at(-1)!];
    expect(Math.hypot(...a)).toBeCloseTo(1, 9);
    expect([a[0] + b[0], a[1] + b[1]].every((v) => Math.abs(v) < 1e-9)).toBe(true);
  }
});
it("matches the numbers of the lesson for a ball 600 px wide", () => {
  const l = lightVector(FIRST), shadow = castShadow(FIRST), xs = shadow.map((p) => p[0] * 300), ys = shadow.map((p) => p[1] * 300);
  const near = (value: number, printed: number) => expect(Math.abs(value - printed)).toBeLessThanOrEqual(5);
  near(l[2] * 600, 160);
  near((Math.atan2(-l[1], -l[0]) * 180) / Math.PI, 37);
  near(Math.max(...xs) - Math.min(...xs), 930);
  near(Math.max(...ys) - Math.min(...ys), 250);
  near((Math.max(...xs) + Math.min(...xs)) / 2, 360);
  near((Math.max(...ys) + Math.min(...ys)) / 2, 270);
  expect(shadowLength(40)).toBeCloseTo(1.556, 3);
});
it("is dark inside both shadows and light outside, for every light", () => {
  const wrong: object[] = [];
  for (const light of LIGHTS) {
    const l = lightVector(light), form = formShadow(l), cast = castShadow(light);
    for (let x = -2.9; x < 3; x += 0.23) for (let y = -2.3; y < 2.6; y += 0.23) {
      const onBall = Math.hypot(x, y) < 0.95;
      if (!onBall && Math.hypot(x, y) < 1.05) continue;
      const shape = onBall ? form : cast, dark = inside(shape, x, y);
      // Stay away from the soft edges.
      const edge = Math.min(...shape.map(([a, b]) => Math.hypot(a - x, b - y)));
      if (edge < 0.2) continue;
      const level = shade(x, y, l);
      if (dark ? level >= 0.38 : level <= (onBall ? 0.38 : 0.55)) wrong.push({ ...light, x, y, dark, level });
    }
  }
  expect(wrong).toEqual([]);
});
it("keeps the cast shadow inside the picture", () => {
  for (const light of LIGHTS) for (const [x, y] of castShadow(light)) {
    expect(CENTER[0] + x * RADIUS).toBeGreaterThan(0);
    expect(CENTER[0] + x * RADIUS).toBeLessThan(VIEW.width);
    expect(CENTER[1] + y * RADIUS).toBeGreaterThan(0);
    expect(CENTER[1] + y * RADIUS).toBeLessThan(VIEW.height);
  }
});
it("puts each letter in its own zone", () => {
  for (const light of LIGHTS) for (const { name, at: [x, y] } of labels(light)) {
    if (name === "C") expect(inside(castShadow(light), x, y)).toBe(true);
    else expect(inside(formShadow(lightVector(light)), x, y)).toBe(name === "B");
  }
});
it("names the side of the light", () => {
  expect([0, -90, 90, 180].map((turn) => sideOf(lightVector({ turn, height: 40 })))).toEqual(["front", "side", "side", "back"]);
});
