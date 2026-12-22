export type Point = readonly [number, number];
export type BoxState = { horizon: number; v1: number; v2: number; x: number; y: number };
export type Visible = "top" | "under" | "none";

export const VIEW = { width: 640, height: 420 };
export const INITIAL: BoxState = { horizon: 130, v1: 40, v2: 600, x: 300, y: 270 };
const HALF = 65, DEPTH = 0.34, GAP = 90;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function moveHandle(s: BoxState, handle: "v1" | "v2" | "edge", x: number, y: number): BoxState {
  if (handle === "edge") return { ...s, x: clamp(x, s.v1 + GAP, s.v2 - GAP), y: clamp(y, 80, 340) };
  const horizon = clamp(y, 40, 390);
  return handle === "v1"
    ? { ...s, horizon, v1: clamp(x, 24, s.x - GAP) }
    : { ...s, horizon, v2: clamp(x, s.x + GAP, VIEW.width - 24) };
}

function cross(p: Point, q: Point, r: Point, s: Point): Point | null {
  const d = (p[0] - q[0]) * (r[1] - s[1]) - (p[1] - q[1]) * (r[0] - s[0]);
  if (Math.abs(d) < 1e-6) return null;
  const a = p[0] * q[1] - p[1] * q[0], b = r[0] * s[1] - r[1] * s[0];
  return [(a * (r[0] - s[0]) - (p[0] - q[0]) * b) / d, (a * (r[1] - s[1]) - (p[1] - q[1]) * b) / d];
}
const along = (p: Point, v: Point): Point => [p[0] + (v[0] - p[0]) * DEPTH, p[1] + (v[1] - p[1]) * DEPTH];

export function buildBox(s: BoxState) {
  const V1: Point = [s.v1, s.horizon], V2: Point = [s.v2, s.horizon];
  const A: Point = [s.x, s.y - HALF], B: Point = [s.x, s.y + HALF];
  const C = along(A, V1), D = along(B, V1), E = along(A, V2), F = along(B, V2);
  // A face level with the eye is seen edge-on: its far corner is on the horizon,
  // directly above or below the other one.
  const top = cross(C, V2, E, V1), base = cross(D, V2, F, V1);
  const G: Point = top ?? [base![0], s.horizon];
  const J: Point = base ?? [top![0], s.horizon];
  const visible: Visible = A[1] > s.horizon ? "top" : B[1] < s.horizon ? "under" : "none";
  return { V1, V2, A, B, C, D, E, F, G, J, visible };
}
