import { expect, it } from "vitest";
import { buildMug, positionOf, project } from "@/lib/mug-handle";

const angles = Array.from({ length: 73 }, (_, i) => i * 5 - 180);
it("keeps both ends of the handle on one vertical, below the point of the rim", () => {
  for (const a of angles) {
    const m = buildMug(a);
    for (const p of [...m.ends, m.foot]) expect(p[0]).toBeCloseTo(m.rim[0], 9);
  }
});
it("keeps the guide straight through the center", () => {
  for (const a of angles) {
    const { opposite: p, tip: q, center: o } = buildMug(a);
    const cross = (q[0] - p[0]) * (o[1] - p[1]) - (q[1] - p[1]) * (o[0] - p[0]);
    expect(Math.abs(cross) / Math.hypot(q[0] - p[0], q[1] - p[1])).toBeLessThan(1e-9);
  }
});
it("draws the rim point on the ellipse", () => {
  for (const a of angles) {
    const { rim, top } = buildMug(a);
    expect(((rim[0] - top.cx) / top.rx) ** 2 + ((rim[1] - top.cy) / top.ry) ** 2).toBeCloseTo(1, 9);
  }
});
it("hides the handle only when its wall turns away", () => {
  expect([0, 50, 79, 80, 180, -79, -80].map(positionOf)).toEqual(["front", "side", "side", "back", "back", "side", "back"]);
  // At the limit, the wall point is the outermost point of the ellipse.
  const limit = Math.acos(115 / 620);
  expect(project(115, limit, 150)[0]).toBeCloseTo(320 + buildMug(0).top.rx, 6);
});
