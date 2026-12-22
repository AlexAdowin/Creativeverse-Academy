export type Point = readonly [number, number];
export const VIEW = { width: 640, height: 440 };
// Lengths in drawing units at the depth of the mug's axis, straight below the eye's aim.
const FOCAL = 620, RADIUS = 115, REACH = 75, TOP = 150, BASE = 350, CENTER = 320, HORIZON = -20;
const HANDLE = { top: 190, low: 310 };

/** Page position of a point at `radius` from the axis, `angle` from the viewer (positive to the right). */
export function project(radius: number, angle: number, height: number): Point {
  const k = FOCAL / (FOCAL - radius * Math.cos(angle));
  return [CENTER + radius * Math.sin(angle) * k, HORIZON + height * k];
}

export type Position = "front" | "side" | "back";
/** The wall is visible until the line of sight grazes it. */
export function positionOf(degrees: number): Position {
  const facing = Math.cos((degrees * Math.PI) / 180);
  return facing < RADIUS / FOCAL ? "back" : facing > Math.cos(Math.PI / 9) ? "front" : "side";
}

const toPath = (points: Point[]) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;

export function buildMug(degrees: number) {
  const angle = (degrees * Math.PI) / 180;
  const k = RADIUS / FOCAL, s = 1 - k * k;
  const ellipse = (height: number) => ({ y: HORIZON + height / s, a: RADIUS / Math.sqrt(s), b: (height * k) / s });
  const top = ellipse(TOP), base = ellipse(BASE);
  const curve = Array.from({ length: 41 }, (_, i) => {
    const t = (i * Math.PI) / 40;
    return project(RADIUS + REACH * Math.sin(t), angle, (HANDLE.top + HANDLE.low) / 2 - ((HANDLE.low - HANDLE.top) / 2) * Math.cos(t));
  });
  const [x1, x2] = [CENTER - top.a, CENTER + top.a];
  return {
    center: [CENTER, HORIZON + TOP] as Point,
    rim: project(RADIUS, angle, TOP),
    foot: project(RADIUS, angle, BASE),
    opposite: project(-RADIUS, angle, TOP),
    tip: project(RADIUS + REACH, angle, TOP),
    ends: [curve[0]!, curve.at(-1)!] as const,
    handle: toPath(curve),
    body: `M${x1} ${top.y}V${base.y}A${base.a} ${base.b} 0 0 0 ${x2} ${base.y}V${top.y}A${top.a} ${top.b} 0 0 0 ${x1} ${top.y}Z`,
    top: { cx: CENTER, cy: top.y, rx: top.a, ry: top.b },
    position: positionOf(degrees),
  };
}
