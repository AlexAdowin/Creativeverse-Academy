/** Target brightness V of the nine boxes, as printed in the "value-scale" lesson. */
export const TARGETS = [0, 12, 25, 38, 50, 62, 75, 88, 100];
export const LIMIT = 5;
/** Smallest and largest jump of V between two neighbors: an even scale has 12 or 13. */
export const JUMP = { min: 8, max: 17 };
export const MIDDLE = 4;
/** First attempt: far too dark in the middle, so that every box needs work. */
export const FIRST_TRY = [0, 3, 8, 14, 22, 31, 43, 68, 100];
/** Lowest V of each slider. The ranges differ so that the position of the thumb does not give the answer. */
export const FIRST_STARTS = [0, 0, 0, 5, 12, 28, 35, 40, 40];
export const SPAN = 60;
export const GROUNDS = { white: "#ffffff", gray: "#808080", black: "#000000" } as const;
export type Ground = keyof typeof GROUNDS;

export const grayOf = (v: number) => `#${Math.round((255 * v) / 100).toString(16).padStart(2, "0").repeat(3)}`;
/** Positive when the box is too light. */
export const gapOf = (values: number[], box: number) => values[box]! - TARGETS[box]!;
export const isClose = (values: number[], box: number) => Math.abs(gapOf(values, box)) <= LIMIT;

/** The box to correct first: the middle, then its halves, because the others depend on them. */
export function nextToFix(values: number[]): number | null {
  return [MIDDLE, 2, 6, 1, 3, 5, 7].find((box) => !isClose(values, box)) ?? null;
}

/** First pair of neighbors, given by its darker box, that blends together or jumps too far. */
export function badJump(values: number[]): { box: number; jump: number } | null {
  for (let box = 0; box < 8; box++) {
    const jump = values[box + 1]! - values[box]!;
    if (jump < JUMP.min || jump > JUMP.max) return { box, jump };
  }
  return null;
}

/** A new uneven scale with new slider ranges: black and white stay, every other box starts outside the limit. */
export function newTry(random: () => number, targets = TARGETS, span = SPAN): { values: number[]; starts: number[] } {
  const starts = targets.map((target) => Math.min(100 - span, Math.max(0, target - 10 - Math.floor(random() * 41))));
  const values = targets.map((target, i) => {
    if (target === 0 || target === 100) return target;
    const options = Array.from({ length: span + 1 }, (_, k) => starts[i]! + k).filter((v) => Math.abs(v - target) > LIMIT + 2 && Math.abs(v - target) <= 25);
    return options[Math.floor(random() * options.length)]!;
  });
  return { values, starts };
}
