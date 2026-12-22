import { describe, expect, it } from "vitest";
import { EMPTY, addCheck, confirmableFrom, levelOf, markPracticed, mergeProgress, openLesson, parseProgress } from "@/lib/progress";

const day = (n: number) => new Date(Date.UTC(2027, 0, 1 + n, 12));
const YES = [true, true], NO = [true, false];
const level = (p: typeof EMPTY) => levelOf(p.lessons.box);

describe("levels", () => {
  const opened = openLesson(EMPTY, "box", day(0));
  it("reading is only a discovery", () => { expect(levelOf(undefined)).toBe("none"); expect(level(opened)).toBe("discovered"); });
  it("practice is declared", () => expect(level(markPracticed(opened, "box", day(0)))).toBe("practiced"));
  it("one perfect check is not enough", () => expect(level(addCheck(opened, "box", YES, day(0)))).toBe("practiced"));
  it("two checks too close do not confirm", () => expect(level(addCheck(addCheck(opened, "box", YES, day(0)), "box", YES, day(2)))).toBe("practiced"));
  it("two checks three days apart confirm", () => expect(level(addCheck(addCheck(opened, "box", YES, day(0)), "box", YES, day(3)))).toBe("selfAssessed"));
  it("a failed first check does not count", () => expect(level(addCheck(addCheck(opened, "box", NO, day(0)), "box", YES, day(5)))).toBe("practiced"));
  it("a later failure removes the level", () => {
    const confirmed = addCheck(addCheck(opened, "box", YES, day(0)), "box", YES, day(3));
    expect(level(addCheck(confirmed, "box", NO, day(4)))).toBe("practiced");
  });
  it("gives the confirmation date", () => {
    expect(confirmableFrom(addCheck(opened, "box", YES, day(0)).lessons.box)).toEqual(day(3));
    expect(confirmableFrom(addCheck(opened, "box", NO, day(0)).lessons.box)).toBeNull();
  });
  it("does not modify its input", () => { addCheck(opened, "box", YES, day(1)); expect(opened.lessons.box!.checks).toEqual([]); });
});

describe("files", () => {
  const p = addCheck(openLesson(EMPTY, "box", day(0)), "box", YES, day(1));
  it("survives export and import", () => expect(parseProgress(JSON.stringify(p))).toEqual(p));
  it.each(["", "{}", "[]", "null", '{"version":2,"lessons":{}}', '{"version":1,"lessons":{"box":{}}}',
    '{"version":1,"lessons":{"box":{"openedAt":"x","checks":[]}}}',
    '{"version":1,"lessons":{"box":{"openedAt":"2027-01-01","checks":[{"at":"2027-01-01","answers":["yes"]}]}}}',
    '{"version":1,"lessons":{"__proto__":{"openedAt":"2027-01-01","checks":[]}}}'])("rejects %s", (t) => expect(parseProgress(t)).toBeNull());
  it("merges without loss or duplicates", () => {
    const other = addCheck(openLesson(EMPTY, "shade", day(0)), "box", NO, day(0));
    const merged = mergeProgress(p, other);
    expect(Object.keys(merged.lessons).sort()).toEqual(["box", "shade"]);
    expect(merged.lessons.box!.checks.map((c) => c.at)).toEqual([day(0).toISOString(), day(1).toISOString()]);
    expect(mergeProgress(merged, p)).toEqual(merged);
  });
});
