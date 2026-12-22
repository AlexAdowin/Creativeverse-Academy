export type FloorState = { x: number; foot: number; eye: number };

export const VIEW = { width: 640, height: 480 };
export const HORIZON = 150;
export const PERSON = 170; // centimetres
export const EYE = { min: 60, max: 220 };
export const INITIAL: FloorState = { x: 210, foot: 400, eye: 160 };
/** Fixed person at the back, to compare with. */
export const OTHER = { x: 500, foot: 230 };
const TILE_DIAGONAL = 70; // centimetres
const PIXELS = 2800 / VIEW.width; // the lessons use an image 2800 px wide
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const moveTo = (s: FloorState, x: number, foot: number): FloorState =>
  ({ ...s, x: clamp(x, 40, VIEW.width - 40), foot: clamp(foot, HORIZON + 60, VIEW.height - 20) });

/** The distance from the foot to the horizon stands for the height of the eye. */
export const heightOf = (foot: number, eye: number, real = PERSON) => ((foot - HORIZON) * real) / eye;

export function figures(s: FloorState) {
  const distance = Math.round((s.foot - HORIZON) * PIXELS);
  return { distance, height: Math.round((distance * PERSON) / s.eye) };
}

/** Points on the bottom edge joined to both vanishing points: a floor tiled at 45 degrees. */
export function tilePoints(eye: number): number[] {
  const step = ((VIEW.height - HORIZON) * TILE_DIAGONAL) / eye;
  const n = Math.ceil((1.5 * VIEW.width) / step);
  return Array.from({ length: 2 * n + 1 }, (_, i) => VIEW.width / 2 + (i - n) * step);
}
