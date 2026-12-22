import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CONTENT_DIR, lessonChecks, loadLibrary, slugify } from "@/lib/content";

let dir: string;
const lesson = (file: string) => path.join(dir, "drawing-illustration/construction/two-point-box", file);
const edit = (file: string, from: string, to: string) => {
  const before = readFileSync(lesson(file), "utf8");
  expect(before).toContain(from);
  writeFileSync(lesson(file), before.replace(from, () => to));
};
beforeEach(() => { dir = mkdtempSync(path.join(tmpdir(), "cv-")); cpSync(CONTENT_DIR, dir, { recursive: true }); });
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe("real content", () => {
  it("loads every lesson in both languages", () => {
    const { lessons, path: learningPath } = loadLibrary();
    expect(learningPath.modules).toHaveLength(10);
    expect(lessons.map((l) => l.fr.id)).toEqual(["two-point-box", "cylinder-ellipses", "assemble-volumes", "objects-in-space", "value-scale", "light-and-shadow", "model-a-form", "vary-edges", "value-plan", "shade-a-color"]);
    for (const l of lessons) for (const c of lessonChecks(l.en)) expect(c.fix.length).toBeGreaterThan(10);
  });
  it("finds the narrow version of a figure", () => {
    const figure = loadLibrary().lessons[0]!.fr.figures["fig-1-steps.svg"];
    expect(figure).toMatchObject({ width: 1240, height: 660, narrow: "/figures/two-point-box/fig-1-steps.narrow.svg" });
  });
});

describe("invalid content stops the build", () => {
  const load = () => loadLibrary(dir);
  it("accepts an untouched copy", () => expect(load().lessons).toHaveLength(10));
  it("missing translation", () => { rmSync(lesson("en.md")); expect(load).toThrow("en.md is missing"); });
  it("missing figure", () => { rmSync(lesson("fig-2-horizon.svg")); expect(load).toThrow("missing figure"); });
  it("invalid header", () => { edit("fr.md", "level: beginner", "level: easy"); expect(load).toThrow("fr.md"); });
  it("different metadata", () => { edit("en.md", "sources: [B-06, S-04]", "sources: [B-05]"); expect(load).toThrow("versions differ"); });
  it("criterion without correction", () => { edit("fr.md", "  > Replacez", "Replacez"); expect(load).toThrow("needs a correction"); });
  it("unknown interactive", () => { edit("fr.md", "interactive: two-point-box", "interactive: nope"); expect(load).toThrow("unknown interactive"); });
  it("raw HTML", () => { edit("fr.md", "## Objectifs", "<script>alert(1)</script>\n\n## Objectifs"); expect(load).toThrow("raw HTML"); });
  it("image without description", () => { edit("fr.md", "![Trois boîtes : la 1 au-dessus de l'horizon montre son dessous, la 2 traversée par l'horizon ne montre ni dessus ni dessous, la 3 sous l'horizon montre son dessus.]", "![]"); expect(load).toThrow("alternative text"); });
  it("unknown competency", () => { for (const f of ["fr.md", "en.md"]) edit(f, "prerequisites: [DRW-01]", "prerequisites: [DRW-99]"); expect(load).toThrow("DRW-99"); });
});

it("hides drafts", () => {
  for (const f of ["fr.md", "en.md"]) edit(f, "status: ai-reviewed", "status: draft");
  expect(loadLibrary(dir).lessons.map((l) => l.fr.id)).toEqual(["cylinder-ellipses", "assemble-volumes", "objects-in-space", "value-scale", "light-and-shadow", "model-a-form", "vary-edges", "value-plan", "shade-a-color"]);
});
it("makes readable anchors", () => expect(slugify("Quand la règle ne suffit plus")).toBe("quand-la-regle-ne-suffit-plus"));
