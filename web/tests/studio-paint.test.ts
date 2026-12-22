import { expect, it } from "vitest";
import { blankPixels, makeLayer, StudioDocument, type Brush } from "@/lib/studio/document";
import { BALL, CONTACT, startingLayers, TERMINATOR, type ExerciseId } from "@/lib/studio/exercises";
import { readV, WIDTH } from "@/lib/studio/paint";

const open = (id: ExerciseId) => new StudioDocument(startingLayers(id));
const pick = (doc: StudioDocument, kind: string) => doc.select(doc.layers.find((l) => l.kind === kind && !l.copy)!.id);
const picture = (doc: StudioDocument) => { const image = blankPixels(); doc.dirty = { left: 0, top: 0, right: 1800, bottom: 1200 }; doc.render(image); return image; };
function stroke(doc: StudioDocument, points: (readonly [number, number])[], brush: Brush) {
  expect(doc.beginStroke(...points[0]!, brush)).toBeNull();
  points.slice(1).forEach(([x, y]) => doc.strokeTo(x, y));
  doc.endStroke();
}
/** In the thin space left between the gray 8 ellipse and the lit edge. */
const LAMP_SIDE = [467, 373] as const;

it("keeps a stroke under its opacity where it crosses itself", () => {
  const doc = new StudioDocument([makeLayer("floor")]);
  doc.fill(5, 5, 100, 0);
  stroke(doc, [[100, 100], [300, 100], [100, 100], [300, 100]], { size: 20, opacity: 0.3, soft: false, tone: 0 });
  expect(readV(picture(doc), 200, 100)).toBeCloseTo(70, 0);
});
it("never paints outside a locked layer", () => {
  const doc = new StudioDocument([makeLayer("ball")]);
  doc.ellipse({ x: 300, y: 300, width: 200, height: 200, turn: 0 }, 50);
  doc.lock(doc.active, true);
  const alpha = () => doc.current.data.filter((_, i) => i % 4 === 3);
  const before = alpha();
  stroke(doc, [[200, 300], [420, 300]], { size: 80, opacity: 1, soft: true, tone: 0 });
  doc.fill(300, 220, 90, 5);
  expect(alpha()).toEqual(before);
  expect(doc.fill(900, 900, 0, 5)).toBe("locked");
  expect(doc.beginStroke(300, 300, { size: 9, opacity: 1, soft: false, tone: "erase" })).toBe("locked");
  doc.show(doc.active, false);
  expect(doc.fill(300, 300, 0, 5)).toBe("hidden");
});
it("fills up to a line without leaving a pale rim", () => {
  const doc = new StudioDocument([makeLayer("ball")]);
  doc.ellipse(BALL, 25); doc.ellipse(TERMINATOR, 88); doc.fill(...LAMP_SIDE, 88, 10); doc.fill(...LAMP_SIDE, 50, 10);
  const { data } = doc.current;
  let most = 0;
  for (let i = 0; i < data.length; i += 4) if (data[i + 3]! > 0) most = Math.max(most, data[i]! / 2.55);
  expect(most).toBeLessThan(51);
});
it("undoes and redoes everything, exactly", () => {
  const doc = open("vary-edges"), states: string[] = [];
  const look = () => JSON.stringify([doc.layers.map((l) => l.id), doc.active, doc.layers.map((l) => Buffer.from(l.data.buffer).subarray(4 * (820 * WIDTH), 4 * (824 * WIDTH)).toString("base64"))]);
  const actions = [() => doc.fill(1200, 820, 25, 5), () => doc.duplicate(), () => stroke(doc, [[600, 822], [800, 822]], { size: 30, opacity: 0.5, soft: true, tone: 80 }), () => doc.add(), () => doc.ellipse(CONTACT, 60), () => doc.remove(), () => doc.replaceAll(startingLayers("free"))];
  pick(doc, "cast");
  for (const act of actions) { states.push(look()); act(); }
  states.push(look());
  for (let i = actions.length - 1; i >= 0; i--) { doc.undo(); expect(look()).toBe(states[i]); }
  expect(doc.getSnapshot().canUndo).toBe(false);
  for (let i = 1; i <= actions.length; i++) { doc.redo(); expect(look()).toBe(states[i]); }
  expect(doc.getSnapshot().canRedo).toBe(false);
});
