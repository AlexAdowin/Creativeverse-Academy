import { expect, it } from "vitest";
import { HALF_WIDTH, INITIAL, arc, halfHeight, limits, moreOpen, moveTo, visibleFace, type Handle } from "@/lib/cylinder";

it("names the visible face and the more open ellipse", () => {
  expect([visibleFace(INITIAL), moreOpen(INITIAL)]).toEqual(["top", "base"]);
  const above = { ...INITIAL, horizon: 440 };
  expect([visibleFace(above), moreOpen(above)]).toEqual(["under", "top"]);
  const crossed = { horizon: 275, top: 200, base: 350 };
  expect([visibleFace(crossed), moreOpen(crossed)]).toEqual(["none", "same"]);
});
it("flattens a circle placed on the horizon and opens it in proportion to its distance", () => {
  expect(halfHeight(100, 100)).toBe(0);
  expect(halfHeight(300, 100)).toBeCloseTo(2 * halfHeight(200, 100));
});
it("matches the projection of a real circle", () => {
  // Eye at the origin, circle of radius r at depth z, eye height h above it, focal length 620.
  const f = 620, z = 5, r = 0.21 * z, h = 1.3;
  const points = Array.from({ length: 7200 }, (_, i) => (i * Math.PI) / 3600)
    .map((a) => [(f * r * Math.cos(a)) / (z + r * Math.sin(a)), (f * h) / (z + r * Math.sin(a))] as const);
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const middle = (Math.max(...ys) + Math.min(...ys)) / 2;
  expect(Math.max(...xs)).toBeCloseTo(HALF_WIDTH, 2);
  expect((Math.max(...ys) - Math.min(...ys)) / 2).toBeCloseTo(halfHeight(middle, 0), 2);
});
it("draws the front below the ends under the horizon, above them otherwise", () => {
  expect(arc(300, 100, "front")).toContain(" 0 0 0 ");
  expect(arc(300, 100, "back")).toContain(" 0 0 1 ");
  expect(arc(100, 300, "front")).toContain(" 0 0 1 ");
});
it("keeps the top above the base", () => {
  let s = INITIAL, seed = 5;
  for (let i = 0; i < 3000; i++) {
    seed = (seed * 48271) % 2147483647;
    s = moveTo(s, (["horizon", "top", "base"] as Handle[])[i % 3]!, (seed % 900) - 200);
    expect(s.base - s.top).toBeGreaterThanOrEqual(60);
    for (const k of ["horizon", "top", "base"] as const) expect(s[k]).toBeGreaterThanOrEqual(limits(s)[k][0]);
  }
});
