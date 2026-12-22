import { expect, it } from "vitest";
import { INITIAL, buildBox, moveHandle, type BoxState } from "@/lib/two-point-box";

it("shows the right face", () => {
  expect(buildBox(INITIAL).visible).toBe("top");
  expect(buildBox({ ...INITIAL, horizon: 270 }).visible).toBe("none");
  expect(buildBox({ ...INITIAL, horizon: 390 }).visible).toBe("under");
});
it("keeps G and J on one vertical for any position", () => {
  let s: BoxState = INITIAL, seed = 7;
  const random = (max: number) => ((seed = (seed * 48271) % 2147483647) / 2147483647) * max;
  for (let i = 0; i < 5000; i++) {
    s = moveHandle(s, (["v1", "v2", "edge"] as const)[i % 3]!, random(800) - 80, random(600) - 90);
    const { G, J } = buildBox(s);
    expect(Number.isFinite(G[1]) && Number.isFinite(J[1])).toBe(true);
    expect(Math.abs(G[0] - J[0])).toBeLessThan(1e-3);
  }
});
it("handles a face exactly on the horizon", () => {
  const top = buildBox({ ...INITIAL, horizon: INITIAL.y - 65 }), base = buildBox({ ...INITIAL, horizon: INITIAL.y + 65 });
  expect(top.G[1]).toBeCloseTo(top.V1[1]);
  expect(base.J[1]).toBeCloseTo(base.V1[1]);
});
