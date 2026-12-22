import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { ANSWERS, AGAINST_SHADOW, CHOICES, FIRST_TRY, isBlocked, isRight, outline, shadowEdge } from "@/lib/edge-choice";
import { dictionaries } from "@/lib/i18n";
import { castShadow, FIRST } from "@/lib/sphere-light";

it("gives the answers printed in both lessons", () => {
  const words = { fr: { sharp: "net", soft: "fondu", lost: "perdu" }, en: { sharp: "sharp", soft: "soft", lost: "lost" } };
  for (const lang of ["fr", "en"] as const) {
    const text = readFileSync(`../content/drawing-illustration/light/vary-edges/${lang}.md`, "utf8");
    ANSWERS.forEach((answer, i) => expect(text).toMatch(new RegExp(`\\| \\*\\*${"ABCD"[i]}\\*\\* \\|[^|]+\\| \\*\\*${words[lang][answer]}\\*\\*`, "i")));
  }
});
it("starts with every edge wrong", () => ANSWERS.forEach((_, i) => expect(isRight(FIRST_TRY, i)).toBe(false)));
it("cannot lose edge C once the form shadow is gone", () => {
  expect(isRight(["sharp", "lost", "lost", "soft"], 2)).toBe(false);
  expect(isBlocked(["sharp", "lost", "sharp", "soft"], 2)).toBe(true);
  expect(ANSWERS.every((_, i) => isRight(ANSWERS, i))).toBe(true);
});
it("puts the middle of the soft edge on the cast shadow of the previous lessons", () => {
  const [cx, cy, rx, ry] = shadowEdge(0);
  for (const [x, y] of castShadow(FIRST)) expect(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2).toBeCloseTo(1, 6);
});
it("softens the shadow with distance: the numbers of the lesson, in px", () => {
  const ends = (s: number) => { const [cx, , rx, ry] = shadowEdge(s); return [300 * (cx - rx), 300 * (cx + rx), 300 * ry] as const; };
  const light = ends(1), dark = ends(-1);
  expect(light[1] - dark[1]).toBeCloseTo(112, 0);
  expect(light[2] - dark[2]).toBeCloseTo(17, 0);
  for (let s = -1; s < 1; s += 0.1) expect(ends(s + 0.1)[1]).toBeGreaterThan(ends(s)[1]);
  expect(shadowEdge(-1, 28)[2]).toBeGreaterThan(0);
});
it("draws the lost edge where the ball stands against its cast shadow", () => {
  const [cx, cy, rx, ry] = shadowEdge(0);
  const inside = outline(...AGAINST_SHADOW).slice(1, -1);
  for (const [x, y] of inside) expect(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2).toBeLessThan(1.01);
});
it("explains every choice of every edge, in both languages", () => {
  for (const { edges } of Object.values(dictionaries)) {
    expect(edges.choices).toHaveLength(CHOICES.length);
    expect(edges.why).toHaveLength(ANSWERS.length);
    for (const reasons of edges.why) expect(new Set(reasons).size).toBe(CHOICES.length);
  }
});
