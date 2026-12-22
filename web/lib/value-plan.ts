import scene from "./value-plan-scene.json";

/** Scene of the "value-plan" lesson, shared with tools/build_value_plan_figures.py. */
export const SCENE = scene;
export const ZONES = scene.zones;
export const SUBJECT = scene.subject;
/** Numbers of the grays in use, on the scale of nine. */
export const DARK = 2, MIDDLE = 5, LIGHT = 8;
export const TONES = { 2: [DARK, LIGHT], 3: [DARK, MIDDLE, LIGHT] } as const;
export type Count = keyof typeof TONES;
export const V: Record<number, number> = { 2: 12, 5: 50, 8: 88 };
export const FIRST_PLAN = [LIGHT, DARK, DARK, DARK, DARK, LIGHT];
export const MAX_KEPT = 6, GOAL = 75;

export const polygon = (zone: number) => ZONES[zone]!.points.map((p) => p.join()).join(" ");
export const nextTone = (tone: number, count: Count) => {
  const tones: readonly number[] = TONES[count];
  return tones[(tones.indexOf(tone) + 1) % tones.length]!;
};
/** With two values, the middle gray becomes light. */
export const limitTo = (plan: number[], count: Count) => (count === 3 ? plan : plan.map((t) => (t === MIDDLE ? LIGHT : t)));

function inside(x: number, y: number, points: number[][]) {
  let odd = false;
  points.forEach(([x1, y1], i) => {
    const [x2, y2] = points[(i + 1) % points.length]!;
    if (y1! > y !== y2! > y && x < ((x2! - x1!) * (y - y1!)) / (y2! - y1!) + x1!) odd = !odd;
  });
  return odd;
}
const STEP = 2, COLS = scene.width / STEP, ROWS = scene.height / STEP;
let known: Uint8Array | undefined;
/** Zone seen at each point of a grid; the last zones are in front. */
function grid() {
  return (known ??= Uint8Array.from({ length: COLS * ROWS }, (_, k) => {
    const x = ((k % COLS) + 0.5) * STEP, y = (Math.floor(k / COLS) + 0.5) * STEP;
    return ZONES.findLastIndex((z) => inside(x, y, z.points));
  }));
}
const neighbors = (k: number) => [k % COLS < COLS - 1 ? k + 1 : -1, k % COLS > 0 ? k - 1 : -1, k + COLS < COLS * ROWS ? k + COLS : -1, k - COLS].filter((n) => n >= 0);

let shares: number[] | undefined;
/** Share of the outline of the subject that touches each other zone. */
function around() {
  if (shares) return shares;
  const cells = grid(), found = ZONES.map(() => 0);
  cells.forEach((zone, k) => { if (zone === SUBJECT) for (const n of neighbors(k)) if (cells[n] !== SUBJECT) found[cells[n]!]!++; });
  const total = found.reduce((a, b) => a + b);
  return (shares = found.map((n) => n / total));
}
/** Percentage of the outline of the subject with a different gray on the other side. */
export const seen = (plan: number[]) => Math.round(100 * around().reduce((sum, share, z) => sum + (plan[z] !== plan[SUBJECT] ? share : 0), 0));
/** Zones that touch the subject and have the same gray. */
export const mergedWith = (plan: number[]) => around().flatMap((share, z) => (share > 0 && plan[z] === plan[SUBJECT] ? [z] : []));

/** Areas of a single gray larger than half a percent of the picture. */
export function masses(plan: number[]): number {
  const cells = grid(), done = new Uint8Array(cells.length);
  let count = 0;
  for (let start = 0; start < cells.length; start++) {
    if (done[start]) continue;
    const tone = plan[cells[start]!], todo = [start];
    let size = 0;
    done[start] = 1;
    while (todo.length) {
      const k = todo.pop()!;
      size++;
      for (const n of neighbors(k)) if (!done[n] && plan[cells[n]!] === tone) { done[n] = 1; todo.push(n); }
    }
    if (size > cells.length * 0.005) count++;
  }
  return count;
}
