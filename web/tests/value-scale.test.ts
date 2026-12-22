import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { FIRST_STARTS, FIRST_TRY, LIMIT, SPAN, TARGETS, badJump, gapOf, grayOf, isClose, newTry, nextToFix } from "@/lib/value-scale";

const folder = "../content/drawing-illustration/light/value-scale/";
/** CIE L* of a gray given by its brightness V. */
const lightness = (v: number) => {
  const c = Math.round(2.55 * v) / 255, y = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  return y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y;
};
const with5 = (v: number) => TARGETS.map((t, i) => (i === 4 ? v : t));

it("uses the numbers printed in both lessons and the grays of the figure", () => {
  for (const lang of ["fr", "en"]) expect(readFileSync(`${folder}${lang}.md`, "utf8")).toContain(`| ${TARGETS.join(" | ")} |`);
  const svg = readFileSync(`${folder}fig-1-method.svg`, "utf8");
  for (const v of TARGETS) expect(svg).toContain(grayOf(v));
});
it("has steps that look almost equal", () => {
  const gaps = TARGETS.slice(1).map((v, i) => lightness(v) - lightness(TARGETS[i]!));
  expect(Math.min(...gaps)).toBeGreaterThan(10);
  expect(Math.max(...gaps)).toBeLessThan(16);
});
it("accepts a scale that is perfectly even on L*", () => {
  const ideal = TARGETS.map((_, i) => Array.from({ length: 101 }, (_, v) => v).reduce((a, b) => (Math.abs(lightness(b) - 12.5 * i) < Math.abs(lightness(a) - 12.5 * i) ? b : a)));
  expect(nextToFix(ideal)).toBeNull();
  expect(badJump(ideal)).toBeNull();
});
it("applies the limit exactly", () => {
  expect([44, 45, 55, 56].map((v) => isClose(with5(v), 4))).toEqual([false, true, true, false]);
  expect(gapOf(with5(56), 4)).toBe(6);
});
it("finds neighbors that blend together or jump too far", () => {
  expect(badJump(TARGETS)).toBeNull();
  const close = [0, 12, 25, 38, 55, 57, 75, 88, 100];
  expect(nextToFix(close)).toBeNull();
  expect(badJump(close)).toEqual({ box: 4, jump: 2 });
  expect(badJump([0, 12, 25, 33, 55, 65, 75, 88, 100])).toEqual({ box: 3, jump: 22 });
});
it("starts with the middle box, then its halves", () => {
  expect(nextToFix(FIRST_TRY)).toBe(4);
  expect(nextToFix(TARGETS.map((t, i) => (i === 1 || i === 6 ? t + 9 : t)))).toBe(6);
  expect(nextToFix(TARGETS)).toBeNull();
});
const reachable = (values: number[], starts: number[]) => {
  for (let i = 1; i < 8; i++) for (const v of [values[i]!, TARGETS[i]! - LIMIT, TARGETS[i]! + LIMIT]) {
    expect(v).toBeGreaterThanOrEqual(starts[i]!);
    expect(v).toBeLessThanOrEqual(starts[i]! + SPAN);
  }
};
it("lets every slider reach its target", () => reachable(FIRST_TRY, FIRST_STARTS));
it("starts every new try outside the limit, between black and white", () => {
  for (const r of [0, 0.25, 0.5, 0.75, 0.9999]) {
    const { values, starts } = newTry(() => r);
    reachable(values, starts);
    expect([values[0], values[8]]).toEqual([0, 100]);
    for (let i = 1; i < 8; i++) {
      expect(Math.abs(gapOf(values, i))).toBeGreaterThan(LIMIT);
      expect(values[i]).toBeGreaterThanOrEqual(0);
      expect(values[i]).toBeLessThanOrEqual(100);
    }
  }
});
