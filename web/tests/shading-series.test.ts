import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { checkSeries, hexToHsv, hsvToHex, hueGap, parseTone, type Hsv } from "@/lib/shading-series";

const V = [90, 72, 54, 36, 20];
const series = (s: number[], h = 15): Hsv[] => V.map((v, i) => ({ h, s: s[i]!, v }));
const types = (tones: (Hsv | null)[], mode: "numbers" | "eye" = "numbers") => checkSeries(tones, mode).map((r) => r.issues.map((i) => i.type));

it("converts the colors printed in the lesson figure", () => {
  const svg = readFileSync("../content/drawing-illustration/color/shade-a-color/fig-1-series.svg", "utf8");
  for (const tone of [...series([70, 70, 70, 70, 70]), ...series([70, 52, 36, 20, 8]), ...series([70, 80, 90, 97, 100])])
    expect(svg).toContain(hsvToHex(tone));
});
it("reads known colors", () => {
  expect(hexToHsv("#ff0000")).toEqual({ h: 0, s: 100, v: 100 });
  expect(hexToHsv("#00ff00")).toEqual({ h: 120, s: 100, v: 100 });
  expect(hexToHsv("#0000ff")).toEqual({ h: 240, s: 100, v: 100 });
  expect(hexToHsv("#808080")).toEqual({ h: 0, s: 0, v: 50 });
  expect(hexToHsv("#000000")).toEqual({ h: 0, s: 0, v: 0 });
  expect(hsvToHex({ h: 360, s: 100, v: 100 })).toBe("#ff0000");
});
it("judges rows A, B and C as the lesson does", () => {
  expect(types(series([70, 70, 70, 70, 70])).flat()).toEqual([]);
  expect(types(series([70, 52, 36, 20, 8]))).toEqual([[], ["gray"], ["gray"], ["gray"], ["gray"]]);
  expect(types(series([70, 80, 90, 97, 100]))).toEqual([[], ["garish"], ["garish"], ["garish"], ["garish"]]);
});
it("applies the limits exactly, and a wider one by eye", () => {
  const s = [70, 65, 64, 75, 76];
  expect(types(series(s))).toEqual([[], [], ["gray"], [], ["garish"]]);
  expect(types(series(s), "eye").flat()).toEqual([]);
  const hue = (h: number) => types([{ h: 359, s: 70, v: 90 }, { h, s: 70, v: 60 }])[1];
  expect(hue(2)).toEqual([]);
  expect(hue(3)).toEqual(["hue"]);
  expect(hueGap(359, 1)).toBe(2);
});
it("reports a tone that is not darker", () => {
  const tones = series([70, 70, 70, 70, 70]);
  tones[2] = { ...tones[2]!, v: 72 };
  expect(checkSeries(tones, "numbers")[2]!.issues).toEqual([{ type: "notDarker", than: 2 }]);
});
it("does not judge the hue of a pale color", () => {
  const r = checkSeries([{ h: 15, s: 30, v: 90 }, { h: 40, s: 30, v: 60 }], "numbers")[1]!;
  expect(r.issues).toEqual([]);
  expect(r.hueUnsure).toBe(true);
});
it("never blames a correct series for screen rounding", () => {
  for (let h = 0; h < 360; h += 1) for (let s = 40; s <= 100; s += 3) for (const top of [100, 77, 50]) {
    const tones = [1, 0.8, 0.6, 0.4, 0.22, 0.1].map((k) => hexToHsv(hsvToHex({ h, s, v: top * k })));
    const bad = checkSeries(tones, "numbers").flatMap((r) => r.issues);
    if (bad.length) throw new Error(JSON.stringify({ h, s, top, tones, bad }));
  }
});
it("refuses missing or impossible numbers", () => {
  expect(parseTone("15", "70", "90")).toEqual({ h: 15, s: 70, v: 90 });
  for (const [h, s, v] of [["", "70", "90"], ["361", "70", "90"], ["15", "-1", "90"], ["15", "70", "101"], ["x", "70", "90"]] as const)
    expect(parseTone(h, s, v)).toBeNull();
  const r = checkSeries([null, { h: 15, s: 70, v: 60 }, { h: 15, s: 70, v: 60 }], "numbers");
  expect(r.map((x) => x.status)).toEqual(["invalid", "ok", "fix"]);
});
