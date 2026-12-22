import { FIRST, lightVector, type Point } from "./sphere-light";

/** Brightness V of the three planes to set, from the "model-a-form" lesson. */
export const TARGETS = [75, 62, 50];
export const LIGHT_TONE = 88, SHADOW_TONE = 25, FLOOR_TONE = 38, CAST_TONE = 12;
export const LIMIT = 5;
export const FIRST_TRY = [60, 72, 34];
/** Lowest V of each slider: the ranges differ so that the position of the thumb gives no hint. */
export const FIRST_STARTS = [38, 20, 12];
export const SPAN = 55;

/** Angle to the light, in degrees, at the dark edge of each light plane, from the darkest one. */
export const EDGES = [90, 70, 55, 35];
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const [LX, LY, LZ] = lightVector(FIRST);
const ACROSS = Math.hypot(LX, LY), UX = LX / ACROSS, UY = LY / ACROSS;

/** Visible part of the ball where light arrives within `angle` degrees: outlines to fill together, both drawn in the same direction. */
export function cap(angle: number): Point[][] {
  const c = Math.cos(rad(angle)), s = Math.sin(rad(angle)), n = 48;
  const ring = Array.from({ length: n }, (_, i): Point => {
    const t = (2 * Math.PI * i) / n, along = c * ACROSS - s * LZ * Math.cos(t), side = -s * Math.sin(t);
    return [UX * along - UY * side, UY * along + UX * side];
  });
  if (c >= ACROSS) return [ring];
  const edge = Math.acos(c / ACROSS);
  const rim = Array.from({ length: n + 1 }, (_, i): Point => {
    const t = edge * ((2 * i) / n - 1);
    return [UX * Math.cos(t) - UY * Math.sin(t), UY * Math.cos(t) + UX * Math.sin(t)];
  });
  return [rim, ring];
}

/** Center of a plane on the page, along the direction of the light. */
export function middleOf(plane: number): Point {
  const at = (angle: number) => Math.cos(rad(angle)) * ACROSS - Math.sin(rad(angle)) * LZ;
  const along = (at(EDGES[3 - plane]!) + at(EDGES[2 - plane]!)) / 2;
  return [UX * along, UY * along];
}

/** Brightness at an angle once the edges between the planes are blended. */
export function blended(tones: number[], angle: number): number {
  const stops: Point[] = [[0, LIGHT_TONE], [17, LIGHT_TONE], [45, tones[0]!], [62.5, tones[1]!], [80, tones[2]!], [90, SHADOW_TONE + 2]];
  const i = Math.max(1, stops.findIndex(([a]) => angle <= a));
  const [a, v] = stops[i - 1]!, [b, w] = stops[i]!;
  return v + ((w - v) * (angle - a)) / (b - a);
}

export const gapOf = (tones: number[], plane: number) => tones[plane]! - TARGETS[plane]!;
export const isClose = (tones: number[], plane: number) => Math.abs(gapOf(tones, plane)) <= LIMIT;
/** Light must drop from plane to plane, down to the shadow. Returns the first broken step: 0 is light to plane 1, 3 is plane 3 to shadow. */
export function wrongOrder(tones: number[]): number | null {
  const all = [LIGHT_TONE, ...tones, SHADOW_TONE];
  const i = all.findIndex((v, k) => k > 0 && v >= all[k - 1]!);
  return i < 0 ? null : i - 1;
}
