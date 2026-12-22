import { expect, it } from "vitest";
import { blankPixels, MAX_LAYERS, StudioDocument, type Brush } from "@/lib/studio/document";
import { BALL, CAST, CONTACT, EXERCISES, FIRST_LAYER, measure, READING, startingLayers, TERMINATOR, angleAt, type ExerciseId } from "@/lib/studio/exercises";
import { flatten, FULL, readV, type Ellipse } from "@/lib/studio/paint";
import { TARGETS } from "@/lib/tone-planes";

const open = (id: ExerciseId) => new StudioDocument(startingLayers(id));
const pick = (doc: StudioDocument, kind: string) => doc.select(doc.layers.find((l) => l.kind === kind && !l.copy)!.id);
const failed = (doc: StudioDocument, id: ExerciseId) => measure(id, doc.layers).filter((c) => !c.ok).map((c) => `${c.name} ${c.value}`);
function stroke(doc: StudioDocument, points: (readonly [number, number])[], brush: Brush) {
  expect(doc.beginStroke(...points[0]!, brush)).toBeNull();
  points.slice(1).forEach(([x, y]) => doc.strokeTo(x, y));
  doc.endStroke();
}
/** Points of a turned ellipse. `from` and `to` are in degrees; 0 is the end of the width. */
const along = ({ x, y, width, height, turn }: Ellipse, from: number, to: number) => Array.from({ length: 61 }, (_, i) => {
  const a = ((from + ((to - from) * i) / 60) * Math.PI) / 180, t = (turn * Math.PI) / 180, u = (width / 2) * Math.cos(a), v = (height / 2) * Math.sin(a);
  return [x + u * Math.cos(t) - v * Math.sin(t), y + u * Math.sin(t) + v * Math.cos(t)] as const;
});
/** In the thin space left between the gray 8 ellipse and the lit edge. */
const LAMP_SIDE = [467, 373] as const;

it("starts every exercise with something left to do", () => {
  for (const id of EXERCISES) expect(failed(open(id), id).length).toBeGreaterThan(0);
});
it("reads the points of the lesson in the middle of their planes", () => {
  [20, 45, 62.5, 80].forEach((angle, i) => expect(Math.abs(angleAt(READING[i]![0], READING[i]![1])! - angle)).toBeLessThan(3));
});

it("light-and-shadow: the steps of the lesson pass every check", () => {
  const doc = open("light-and-shadow");
  pick(doc, "lines"); doc.ellipse(BALL, 0, 4); doc.ellipse(TERMINATOR, 0, 3);
  pick(doc, "floor"); doc.fill(20, 20, 75, 10);
  pick(doc, "cast"); doc.ellipse(CAST, 12); doc.ellipse(CONTACT, 0);
  pick(doc, "ball"); doc.ellipse(BALL, 25); doc.ellipse(TERMINATOR, 88); doc.fill(...LAMP_SIDE, 88, 10);
  expect(failed(doc, "light-and-shadow")).toEqual([]);
});

const PLANES: [number, Ellipse][] = [[62, { x: 620, y: 490, width: 155, height: 575, turn: 37 }], [75, { x: 570, y: 450, width: 135, height: 510, turn: 37 }], [88, { x: 510, y: 405, width: 95, height: 355, turn: 37 }]];
function layPlanes(doc: StudioDocument) {
  pick(doc, "floor"); doc.fill(20, 20, 38, 10);
  pick(doc, "ball"); doc.fill(...LAMP_SIDE, 50, 10); doc.lock(doc.active, true);
  for (const [v, e] of PLANES) { doc.ellipse(e, v); doc.fill(...LAMP_SIDE, v, 10); }
}
it("model-a-form: flat planes have the right grays, and only the steps are left to blend", () => {
  const doc = open("model-a-form");
  layPlanes(doc);
  expect(failed(doc, "model-a-form")).toEqual([expect.stringMatching(/^steps 1[23]/)]);
});
it("model-a-form: blending as the lesson says passes every check", () => {
  const doc = open("model-a-form");
  layPlanes(doc);
  doc.duplicate();
  const edges: [Ellipse, number, number, number][] = [[PLANES[2]![1], 88, 75, 60], [PLANES[1]![1], 75, 62, 60], [PLANES[0]![1], 62, 50, 60], [TERMINATOR, 50, 25, 30]];
  for (const [e, light, dark, size] of edges) for (let pass = 0; pass < 3; pass++) for (const tone of [light, dark])
    stroke(doc, along(e, -85, 85), { size, opacity: 0.3, soft: true, tone });
  expect(failed(doc, "model-a-form")).toEqual([]);
});

function varyEdges(doc: StudioDocument, passes: number) {
  pick(doc, "cast"); doc.fill(1200, 820, 25, 5);
  pick(doc, "ball"); stroke(doc, along(BALL, 20, 115), { size: 60, opacity: 1, soft: true, tone: 25 });
  stroke(doc, along({ ...BALL, width: 550, height: 550 }, 20, 115), { size: 60, opacity: 1, soft: true, tone: 25 });
  pick(doc, "cast");
  for (let i = 0; i < passes; i++) stroke(doc, along(CAST, -40, 40), { size: 200, opacity: 0.3, soft: true, tone: "erase" });
}
it("vary-edges: the steps of the lesson pass every check, from 5 to 8 passes of the eraser", () => {
  for (const passes of [5, 8]) {
    const doc = open("vary-edges");
    varyEdges(doc, passes);
    expect(failed(doc, "vary-edges")).toEqual([]);
  }
});
it("vary-edges: notices an erased contact shadow and a blurred outline", () => {
  const doc = open("vary-edges");
  varyEdges(doc, 6);
  pick(doc, "cast"); doc.ellipse(CONTACT, 25);
  pick(doc, "ball"); doc.lock(doc.active, false);
  stroke(doc, along(BALL, 150, 280), { size: 60, opacity: 1, soft: true, tone: "erase" });
  expect(failed(doc, "vary-edges").map((s) => s.split(" ")[0])).toEqual(["contact", "lit"]);
});

it("uses the grays of the lessons", () => expect(READING.map((r) => r[2]).slice(1)).toEqual(TARGETS));

it("free drawing: exercise 5 of value-plan can be done with six copies", () => {
  const doc = new StudioDocument(startingLayers("free"), FIRST_LAYER.free), lines = doc.active;
  const line = (points: (readonly [number, number])[], tone: number, size = 4) => stroke(doc, points, { size, opacity: 1, soft: false, tone });
  const horizon = [[0, 800], [700, 800]] as const;
  line([[700, 500], [1100, 500], [1100, 950], [700, 950], [700, 500]], 0);
  line([...horizon], 0); line([[1100, 800], [1799, 800]], 0);
  line([[850, 950], [700, 1199]], 0); line([[950, 950], [1150, 1199]], 0);
  for (let i = 0; i < 6; i++) { doc.select(lines); doc.duplicate(); }
  expect(doc.layers).toHaveLength(MAX_LAYERS);
  doc.select(lines);
  const copy = doc.layers.find((l) => l.copy)!;
  doc.show(lines, false);
  doc.select(copy.id);
  if (!copy.visible) { expect(doc.fill(100, 100, 12, 10)).toBe("hidden"); doc.show(copy.id, true); }
  const zones = [[300, 300, 12], [300, 1000, 12], [1500, 1000, 12], [900, 700, 88], [900, 1100, 88]] as const;
  for (const [x, y, v] of zones) doc.fill(x, y, v, 10);
  line([...horizon], 12, 12); line([[862, 950], [938, 950]], 88, 12);
  const out = blankPixels();
  flatten(out, doc.layers, FULL);
  for (const [x, y, v] of [...zones, [300, 800, 12], [900, 950, 88]] as const) expect(Math.abs(readV(out, x, y) - v)).toBeLessThan(1);
  // Two joined areas change together: this is why the lesson starts over from the lines.
  doc.fill(300, 1000, 50, 10);
  expect(readV(copy.data, 300, 300)).toBeCloseTo(50, 0);
});
