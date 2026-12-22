import { FIRST, lightVector } from "@/lib/sphere-light";
import { blended, FLOOR_TONE, SHADOW_TONE, TARGETS } from "@/lib/tone-planes";
import { blankPixels, makeLayer, type Layer } from "./document";
import { drawEllipse, flatten, FULL, HEIGHT, levelOf, readV, WIDTH, type Ellipse, type Pixels } from "./paint";

export const EXERCISES = ["light-and-shadow", "model-a-form", "vary-edges"] as const;
export type ExerciseId = (typeof EXERCISES)[number];
export const FREE = "free";
export type StudioId = ExerciseId | typeof FREE;
export const isExercise = (id: string): id is ExerciseId => (EXERCISES as readonly string[]).includes(id);

/** The scene shared by the three lessons, in pixels. */
export const BALL: Ellipse = { x: 700, y: 550, width: 600, height: 600, turn: 0 };
export const TERMINATOR: Ellipse = { x: 700, y: 550, width: 160, height: 600, turn: 37 };
export const CAST: Ellipse = { x: 1060, y: 820, width: 930, height: 250, turn: 0 };
export const CONTACT: Ellipse = { x: 700, y: 820, width: 210, height: 90, turn: 0 };
/** Where V is read in "model-a-form": gray 8, 7, 6 and 5. */
export const READING = [[510, 405, 88], [585, 463, 75], [652, 513, 62], [724, 568, 50]] as const;

const R = 300;
const [LX, LY, LZ] = lightVector(FIRST), FLAT = Math.hypot(LX, LY), UX = LX / FLAT, UY = LY / FLAT;
/** Angle between the surface of the ball and the light, in degrees, or null outside the ball. */
export function angleAt(x: number, y: number, edge = 1): number | null {
  const px = (x - BALL.x) / R, py = (y - BALL.y) / R, d = px * px + py * py;
  if (d > edge * edge) return null;
  return (Math.acos(Math.min(1, Math.max(-1, px * LX + py * LY + Math.sqrt(Math.max(0, 1 - d)) * LZ))) * 180) / Math.PI;
}
/** Point of the ball on the line of the light: 1 is the lit edge, -1 the opposite one. */
const onAxis = (d: number) => [BALL.x + UX * d * R, BALL.y + UY * d * R] as const;

const tone = (n: number) => [0, 12, 25, 38, 50, 62, 75, 88, 100][n - 1]!;
function paper(v: number): Pixels {
  const data = blankPixels();
  new Uint32Array(data.buffer).fill(0xff000000 + levelOf(v) * 0x010101);
  return data;
}
function ballPixels(shade: (angle: number, x: number, y: number) => number): Pixels {
  const data = blankPixels();
  drawEllipse(data, BALL, 0, false);
  for (let y = BALL.y - R - 1; y <= BALL.y + R; y++) for (let x = BALL.x - R - 1; x <= BALL.x + R; x++) {
    const at = 4 * (y * WIDTH + x);
    if (data[at + 3] === 0) continue;
    const dx = x + 0.5 - BALL.x, dy = y + 0.5 - BALL.y, k = Math.min(1, (R - 0.01) / Math.hypot(dx, dy));
    data[at] = data[at + 1] = data[at + 2] = levelOf(shade(angleAt(BALL.x + dx * k, BALL.y + dy * k)!, dx / R, dy / R));
  }
  return data;
}
function castPixels(): Pixels {
  const data = blankPixels();
  drawEllipse(data, CAST, levelOf(tone(2)), false);
  drawEllipse(data, CONTACT, levelOf(tone(1)), false);
  return data;
}
function linePixels(): Pixels {
  const data = blankPixels();
  drawEllipse(data, BALL, levelOf(0), false, 4);
  drawEllipse(data, TERMINATOR, levelOf(0), false, 3);
  return data;
}

/** Place of the layer used by the first step. */
export const FIRST_LAYER: Record<StudioId, number> = { "light-and-shadow": 3, "model-a-form": 0, "vary-edges": 1, free: 1 };

/** Layers at the start of each exercise: what the learner has at the end of the lesson before. */
export function startingLayers(id: StudioId): Layer[] {
  if (id === FREE) return [makeLayer("floor", paper(100)), makeLayer("layer")];
  if (id === "light-and-shadow") return [makeLayer("floor", paper(100)), makeLayer("cast"), makeLayer("ball"), makeLayer("lines")];
  if (id === "model-a-form") return [
    makeLayer("floor", paper(tone(7))), makeLayer("cast", castPixels()),
    makeLayer("ball", ballPixels((angle) => (angle < 90 ? tone(8) : tone(3)))), makeLayer("lines", linePixels()),
  ];
  const back = (x: number, y: number) => Math.max(0, -(x * UX + y * UY) - 0.55) / 0.45; // reflected light, up to V 31
  return [
    makeLayer("floor", paper(FLOOR_TONE)), makeLayer("cast", castPixels()),
    makeLayer("ball", ballPixels((angle, x, y) => (angle < 90 ? blended(TARGETS, angle) : SHADOW_TONE + 6 * back(x, y))), { locked: true }),
    makeLayer("lines", linePixels(), { visible: false }),
  ];
}

export type Check = { name: string; ok: boolean; value: number };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Angles at the center of the ball, clockwise from the right, away from both ends of the terminator (-53 and 127). */
const OUTLINE = range(72).map((i) => 5 * i).filter((a) => [127, 307].every((end) => Math.abs(a - end) > 15));
const LIT = range(13).map((i) => 157 + 10 * i);

/** Facts measured on the picture, without the layer of lines. */
export function measure(id: ExerciseId, layers: readonly Layer[]): Check[] {
  const image = blankPixels();
  flatten(image, layers.filter((l) => l.kind !== "lines"), FULL);
  const v = (x: number, y: number) => readV(image, x, y);
  const ball = (from: number, to: number) => {
    const found: number[] = [];
    for (let y = 260; y < 850; y += 10) for (let x = 410; x < 1000; x += 10) { const a = angleAt(x, y, 0.95); if (a !== null && a >= from && a <= to) found.push(v(x, y)); }
    return found;
  };
  /** Largest change of V over a few pixels along the light. */
  const jump = (from: number, to: number, over: number) => {
    let most = 0;
    for (let d = from; d > to + over / R; d -= 1 / R) most = Math.max(most, Math.abs(v(...onAxis(d)) - v(...onAxis(d - over / R))));
    return Math.round(most);
  };
  const around = (degrees: number, r: number) => { const a = (degrees * Math.PI) / 180; return v(BALL.x + r * Math.cos(a), BALL.y + r * Math.sin(a)); };
  const contact = Math.round(v(700, 858));

  if (id === "light-and-shadow") {
    const light = ball(0, 82), dark = ball(98, 180), cast = [v(1100, 820), v(1400, 820)], floor = [v(1650, 820), v(1060, 1000), v(300, 820)];
    const right = light.filter((x) => x >= 62).length + dark.filter((x) => x <= 38).length;
    const share = Math.floor((100 * right) / (light.length + dark.length));
    const gap = Math.round(Math.min(...light) - Math.max(...dark, ...cast));
    return [
      { name: "terminator", ok: share >= 98, value: share },
      { name: "cast", ok: Math.max(...cast) <= 38 && Math.min(...floor) >= 62, value: Math.round(Math.max(...cast)) },
      { name: "contact", ok: contact <= 12, value: contact },
      { name: "gap", ok: gap >= 24, value: gap },
    ];
  }
  if (id === "model-a-form") {
    const off = Math.round(Math.max(...READING.map(([x, y, target]) => Math.abs(v(x, y) - target))));
    const darkest = Math.round(Math.max(...ball(105, 180)));
    const step = jump(0.97, 0, 6);
    const seen = OUTLINE.filter((a) => Math.abs(around(a, R - 4) - around(a, R + 4)) >= 5).length;
    const share = Math.floor((100 * seen) / OUTLINE.length);
    return [
      { name: "planes", ok: off <= 5, value: off },
      { name: "steps", ok: step <= 7, value: step },
      { name: "shadow", ok: darkest <= 32, value: darkest },
      { name: "outline", ok: share === 100, value: share },
    ];
  }
  const lost = Math.round(Math.abs(v(880, 770) - v(930, 800)));
  const fade = range(700).filter((i) => { const x = v(1100 + i, 820); return x >= 26 && x <= 37; }).length;
  const width = Math.max(...LIT.map((a) => {
    const inside = around(a, R - 25), outside = around(a, R + 25), span = inside - outside;
    if (span < 5) return 50;
    return range(50).filter((i) => { const k = (around(a, R - 25 + i) - outside) / span; return k > 0.1 && k < 0.9; }).length;
  }));
  const step = jump(0.3, -0.6, 6);
  return [
    { name: "lost", ok: lost <= 5 && v(880, 770) < FLOOR_TONE - 5, value: lost },
    { name: "contact", ok: contact <= 12, value: contact },
    { name: "fade", ok: fade >= 40, value: fade },
    { name: "lit", ok: width <= 5, value: width },
    { name: "turn", ok: step <= 10, value: step },
  ];
}
export { HEIGHT, WIDTH };
