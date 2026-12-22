export type CylinderState = { horizon: number; top: number; base: number };
export type Handle = keyof CylinderState;

export const VIEW = { width: 640, height: 480 };
export const INITIAL: CylinderState = { horizon: 90, top: 200, base: 350 };
// Radius divided by distance to the eye: the same circle seen at any height keeps
// its width, and its opening grows in proportion to its distance to the horizon.
const RATIO = 0.21, FOCAL = 620, GAP = 60;
export const CENTER = 320;
export const HALF_WIDTH = (FOCAL * RATIO) / Math.sqrt(1 - RATIO * RATIO);
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const limits = (s: CylinderState): Record<Handle, [number, number]> => ({
  horizon: [30, VIEW.height - 30],
  top: [80, s.base - GAP],
  base: [s.top + GAP, VIEW.height - 80],
});

export function moveTo(s: CylinderState, handle: Handle, y: number): CylinderState {
  return { ...s, [handle]: clamp(y, ...limits(s)[handle]) };
}

export const halfHeight = (y: number, horizon: number) => RATIO * Math.abs(y - horizon);

/** Half of an ellipse, from its left end to its right end. */
export function arc(y: number, horizon: number, side: "front" | "back"): string {
  const bulgesDown = (y >= horizon) === (side === "front");
  return `M${CENTER - HALF_WIDTH} ${y}A${HALF_WIDTH} ${halfHeight(y, horizon)} 0 0 ${bulgesDown ? 0 : 1} ${CENTER + HALF_WIDTH} ${y}`;
}

export type Visible = "top" | "under" | "none";
export const visibleFace = (s: CylinderState): Visible => (s.top > s.horizon ? "top" : s.base < s.horizon ? "under" : "none");
export function moreOpen(s: CylinderState): "top" | "base" | "same" {
  const d = Math.abs(s.top - s.horizon) - Math.abs(s.base - s.horizon);
  return Math.abs(d) < 1 ? "same" : d > 0 ? "top" : "base";
}
