import type { Point } from "./sphere-light";

export const CHOICES = ["sharp", "soft", "lost"] as const;
export type Choice = (typeof CHOICES)[number];
/** Edges, in order: lit outline, terminator, ball against its cast shadow, far end of the cast shadow. Same as A to D in the "vary-edges" lesson. */
export const ANSWERS: readonly Choice[] = ["sharp", "soft", "lost", "soft"];
export const FIRST_TRY: Choice[] = ["soft", "sharp", "sharp", "sharp"];
export const EDGE_COUNT = ANSWERS.length;

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const HEIGHT = rad(40), VIEW = rad(25);
/** Apparent width of the lamp, in degrees: a 20 cm lampshade 2.3 m away. */
export const LAMP = 5;

/** Edge of the cast shadow for one part of the lamp, as [cx, cy, rx, ry] in ball radii: s = -1 is full shadow, 1 full light. */
export function shadowEdge(s: number, lamp = LAMP): readonly [number, number, number, number] {
  const shift = (s * rad(lamp)) / 2;
  const near = -Math.tan((HEIGHT + shift) / 2), far = 1 / Math.tan((HEIGHT - shift) / 2);
  return [(near + far) / 2, Math.cos(VIEW), (far - near) / 2, (1 + shift / Math.sin(HEIGHT)) * Math.sin(VIEW)];
}

/** Outline of the ball between two angles, in degrees, clockwise from the right. */
export const outline = (from: number, to: number): Point[] =>
  Array.from({ length: Math.floor((to - from) / 2) + 1 }, (_, i) => [Math.cos(rad(from + 2 * i)), Math.sin(rad(from + 2 * i))] as const);
/** Parts of the outline: lit side, shadow side against the floor, shadow side against the cast shadow. */
export const LIT = [127, 307] as const, AGAINST_FLOOR = [-53, 29] as const, AGAINST_SHADOW = [29, 111] as const;

/** Without a form shadow on the ball (B lost), edge C has nothing to merge with the cast shadow. */
export const isBlocked = (choices: readonly Choice[], edge: number) => edge === 2 && choices[1] === "lost";
export const isRight = (choices: readonly Choice[], edge: number) => choices[edge] === ANSWERS[edge] && !isBlocked(choices, edge);
