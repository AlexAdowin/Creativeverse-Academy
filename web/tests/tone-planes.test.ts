import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { FIRST, lightVector } from "@/lib/sphere-light";
import { EDGES, FIRST_STARTS, FIRST_TRY, LIGHT_TONE, LIMIT, SHADOW_TONE, SPAN, TARGETS, blended, cap, gapOf, isClose, middleOf, wrongOrder } from "@/lib/tone-planes";
import { newTry } from "@/lib/value-scale";

const l = lightVector(FIRST);
const angleAt = ([x, y]: readonly [number, number]) => (Math.acos(x * l[0] + y * l[1] + Math.sqrt(Math.max(0, 1 - x * x - y * y)) * l[2]) * 180) / Math.PI;

it("uses the numbers printed in both lessons", () => {
  for (const lang of ["fr", "en"]) {
    const text = readFileSync(`../content/drawing-illustration/light/model-a-form/${lang}.md`, "utf8");
    for (const [gray, v] of [[8, LIGHT_TONE], [7, TARGETS[0]], [6, TARGETS[1]], [5, TARGETS[2]], [3, SHADOW_TONE]]) expect(text).toContain(`| **${gray}** | ${v} |`);
  }
});
it("stays close to a matte surface lit by one lamp", () => {
  const floor = (SHADOW_TONE / LIGHT_TONE) ** 2.2;
  [45, 62.5, 80].forEach((angle, i) => {
    const v = LIGHT_TONE * (Math.cos((angle * Math.PI) / 180) * (1 - floor) + floor) ** (1 / 2.2);
    expect(Math.abs(v - TARGETS[i]!)).toBeLessThan(6);
  });
});
it("draws every plane inside the ball", () => {
  for (let angle = 2; angle <= 90; angle += 2) for (const outline of cap(angle)) for (const [x, y] of outline) expect(Math.hypot(x, y)).toBeLessThan(1 + 1e-9);
});
it("fills each plane without a hole: both outlines turn the same way", () => {
  const area = (points: (readonly [number, number])[]) => points.reduce((sum, [x, y], i) => sum + x * points[(i + 1) % points.length]![1] - y * points[(i + 1) % points.length]![0], 0);
  for (let angle = 2; angle <= 90; angle += 2) expect(new Set(cap(angle).map((o) => Math.sign(area(o)))).size).toBe(1);
});
it("puts the number of each plane between its two edges", () => {
  TARGETS.forEach((_, i) => {
    expect(angleAt(middleOf(i))).toBeGreaterThan(EDGES[3 - i]!);
    expect(angleAt(middleOf(i))).toBeLessThan(EDGES[2 - i]!);
  });
});
it("blends without a jump, and keeps the middle of each plane exact", () => {
  expect([45, 62.5, 80].map((a) => blended(TARGETS, a))).toEqual(TARGETS);
  for (let a = 0; a < 90; a++) expect(blended(TARGETS, a)).toBeGreaterThanOrEqual(blended(TARGETS, a + 1));
});
it("applies the limit exactly and reports a wrong order", () => {
  expect([69, 70, 80, 81].map((v) => isClose([v, 62, 50], 0))).toEqual([false, true, true, false]);
  expect(gapOf([81, 62, 50], 0)).toBe(6);
  expect(wrongOrder(TARGETS)).toBeNull();
  expect(wrongOrder([60, 72, 34])).toBe(1);
  expect(wrongOrder([90, 62, 50])).toBe(0);
  expect(wrongOrder([75, 48, 50])).toBe(2);
  expect(wrongOrder([75, 62, 20])).toBe(3);
  expect(wrongOrder([60, 62, 50])).toBe(1); // plane 2 is right here: the message must name the pair
});
it("lets every slider reach its target, on the first try and on new ones", () => {
  const tries = [{ values: FIRST_TRY, starts: FIRST_STARTS }, ...[0, 0.3, 0.6, 0.9999].map((r) => newTry(() => r, TARGETS, SPAN))];
  for (const { values, starts } of tries) TARGETS.forEach((target, i) => {
    expect(isClose(values, i)).toBe(false);
    for (const v of [values[i]!, target - LIMIT, target + LIMIT]) {
      expect(v).toBeGreaterThanOrEqual(starts[i]!);
      expect(v).toBeLessThanOrEqual(starts[i]! + SPAN);
    }
  });
});
