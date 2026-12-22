import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { dictionaries } from "@/lib/i18n";
import { FIRST_PLAN, GOAL, limitTo, masses, mergedWith, nextTone, seen, SUBJECT, V, ZONES } from "@/lib/value-plan";
import { TARGETS } from "@/lib/value-scale";

/** Versions A to D of the second figure: sky, hill, ground, trees, house, path. */
const VERSIONS = { A: [8, 2, 2, 2, 2, 8], B: [2, 2, 2, 2, 8, 8], C: [8, 8, 8, 2, 2, 8], D: [8, 2, 8, 2, 8, 2] };

it("finds the percentages printed in both lessons", () => {
  for (const lang of ["fr", "en"]) {
    const text = readFileSync(`../content/drawing-illustration/composition/value-plan/${lang}.md`, "utf8");
    for (const [name, plan] of Object.entries(VERSIONS)) expect(text).toMatch(new RegExp(`\\| \\*\\*${name}\\*\\* \\| ${seen(plan)} ?% \\|`));
  }
});
it("uses the grays of the scale", () => {
  for (const [n, v] of Object.entries(V)) expect(TARGETS[Number(n) - 1]).toBe(v);
});
it("counts areas of a single gray", () => {
  expect(masses(ZONES.map(() => 8))).toBe(1);
  expect(masses(VERSIONS.B)).toBe(2);
  expect(masses([5, 2, 5, 2, 8, 8])).toBe(6);
});
it("starts with a house to rescue", () => expect(seen(FIRST_PLAN)).toBeLessThan(GOAL));
it("always names a merged zone when the house does not stand out, in every distribution", () => {
  for (let code = 0; code < 3 ** ZONES.length; code++) {
    const plan = ZONES.map((_, i) => [2, 5, 8][Math.floor(code / 3 ** i) % 3]!);
    const share = seen(plan), merged = mergedWith(plan);
    expect(merged).not.toContain(SUBJECT);
    if (share < GOAL) expect(merged.length).toBeGreaterThan(0);
    if (merged.length === 0) expect(share).toBe(100);
  }
});
it("offers enough readable versions with two values and with three", () => {
  let two = 0, three = 0;
  for (let code = 0; code < 3 ** ZONES.length; code++) {
    const plan = ZONES.map((_, i) => [2, 5, 8][Math.floor(code / 3 ** i) % 3]!);
    if (seen(plan) >= GOAL) { if (plan.includes(5)) three++; else two++; }
  }
  expect(two).toBeGreaterThanOrEqual(6);
  expect(three).toBeGreaterThanOrEqual(20);
});
it("goes around the grays, and leaves the middle one with two values", () => {
  expect([nextTone(2, 2), nextTone(8, 2), nextTone(2, 3), nextTone(5, 3), nextTone(8, 3)]).toEqual([8, 2, 5, 8, 2]);
  expect(limitTo([5, 2, 8], 2)).toEqual([8, 2, 8]);
  expect(limitTo([5, 2, 8], 3)).toEqual([5, 2, 8]);
});
it("names every zone and gray in both languages", () => {
  for (const { plan } of Object.values(dictionaries)) {
    expect(plan.zones).toHaveLength(ZONES.length);
    for (const n of Object.keys(V)) expect(plan.tones[Number(n)]).toBeTruthy();
  }
});
