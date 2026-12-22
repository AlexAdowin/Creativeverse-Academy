export type Vector = readonly [number, number, number];
export type Point = readonly [number, number];
export type Light = { turn: number; height: number };

export const VIEW = { width: 640, height: 400 };
export const CENTER: Point = [320, 190];
export const RADIUS = 80;
export const HEIGHT = { min: 30, max: 75 };
/** Same light as the step-by-step of the "light-and-shadow" lesson: from the left, 40 degrees high. */
export const FIRST: Light = { turn: -90, height: 40 };

const rad = (degrees: number) => (degrees * Math.PI) / 180;
// Seen from far away, looking down 25 degrees. Axes: x to the right, y down the page, z to the eye.
const SIN = Math.sin(rad(25)), COS = Math.cos(rad(25));
const FLOOR: Vector = [0, -COS, SIN];
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const samples = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n);

/** Direction towards the light. `turn` is 0 behind the viewer, -90 on the left, 180 behind the ball. */
export function lightVector({ turn, height }: Light): Vector {
  const flat = Math.cos(rad(height)), up = Math.sin(rad(height));
  const x = Math.sin(rad(turn)) * flat, near = Math.cos(rad(turn)) * flat;
  return [x, near * SIN - up * COS, near * COS + up * SIN];
}

/** Direction of the light on the page. */
function onPage(l: Vector): Point {
  const k = Math.hypot(l[0], l[1]);
  return k < 1e-6 ? [-1, 0] : [l[0] / k, l[1] / k];
}

/** Visible half of the circle at right angles to the light, in ball radii. */
export function terminator(l: Vector): Point[] {
  const [x, y] = onPage(l);
  return samples(48).map((s) => {
    const a = Math.cos(Math.PI * s), b = -l[2] * Math.sin(Math.PI * s);
    return [-y * a + x * b, x * a + y * b] as const;
  });
}

/** Form shadow: from the terminator to the outline of the ball on the far side. */
export function formShadow(l: Vector): Point[] {
  const [x, y] = onPage(l);
  return [...terminator(l), ...samples(48).map((s) => {
    const a = -Math.cos(Math.PI * s), b = -Math.sin(Math.PI * s);
    return [-y * a + x * b, x * a + y * b] as const;
  })];
}

/** Cast shadow on the floor: an ellipse, as long as 1 / sin(height) times the ball. */
export function castShadow({ turn, height }: Light): Point[] {
  const x = -Math.sin(rad(turn)), near = -Math.cos(rad(turn));
  return samples(72).map((s) => {
    const along = 1 / Math.tan(rad(height)) + Math.cos(2 * Math.PI * s) / Math.sin(rad(height)), across = Math.sin(2 * Math.PI * s);
    return [x * along - near * across, COS + (near * along + x * across) * SIN] as const;
  });
}

export type Side = "front" | "side" | "back";
/** The form shadow covers (1 - z) / 2 of the visible disc: at most 20% from the front, over 50% from behind. */
export const sideOf = (l: Vector): Side => (l[2] > 0.6 ? "front" : l[2] < -1e-9 ? "back" : "side");
export const shadowLength = (height: number) => 1 / Math.sin(rad(height));

/** Letters placed in the middle of each zone, or left out where the zone is too thin or hidden. */
export function labels(light: Light): { name: "A" | "B" | "C"; at: Point }[] {
  const l = lightVector(light), [x, y] = onPage(l);
  const lit = (1 - l[2]) / 2, dark = (-1 - l[2]) / 2;
  const tip = 1 / Math.tan(rad(light.height)) + 0.55 / Math.sin(rad(light.height));
  const cast: Point = [-Math.sin(rad(light.turn)) * tip, COS - Math.cos(rad(light.turn)) * tip * SIN];
  return [
    ...(1 + l[2] > 0.3 ? [{ name: "A" as const, at: [x * lit, y * lit] as const }] : []),
    ...(1 - l[2] > 0.3 ? [{ name: "B" as const, at: [x * dark, y * dark] as const }] : []),
    ...(Math.hypot(...cast) > 1.2 ? [{ name: "C" as const, at: cast }] : []),
  ];
}

const step = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Diffuse light sent back, as a screen level from 0 to 1. */
const screen = (energy: number) => Math.min(1, energy) ** (1 / 2.2);

/** Brightness of a matte ball on a matte floor at a point of the page, in ball radii. */
export function shade(x: number, y: number, l: Vector): number {
  const d2 = x * x + y * y;
  const height = (p: Vector) => dot(p, FLOOR);
  const floor = () => {
    const z = (-1 + y * COS) / SIN, p: Vector = [x, y, z];
    const along = dot(p, l), across = Math.sqrt(Math.max(0, dot(p, p) - along * along));
    // Soft edge: it widens with the distance to the ball.
    const blur = along < 0 ? 0.02 - along * 0.03 : 0;
    const direct = along < 0 ? step(1 - blur, 1 + blur, across) : 1;
    // The ball hides part of the surrounding light, most of all near the contact point.
    const r2 = dot(p, p), open = 1 - 1 / r2 ** 1.5;
    return 0.6 * (0.85 * height(l) * direct + 0.1 * open);
  };
  if (d2 >= 1) return screen(floor());
  const n: Vector = [x, y, Math.sqrt(1 - d2)], up = height(n);
  const ball = 0.85 * (0.85 * Math.max(0, dot(n, l)) + 0.045 + 0.02 * up + 0.05 * Math.max(0, -up) * step(-1, -0.6, up));
  const edge = step(0.985, 1, Math.sqrt(d2));
  return screen(edge > 0 ? ball * (1 - edge) + floor() * edge : ball);
}
