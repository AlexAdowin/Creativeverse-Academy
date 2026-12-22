/** Pixel operations of the studio. Layers are plain RGBA arrays, so every operation can be tested without a browser. */
export const WIDTH = 1800, HEIGHT = 1200;
export type Pixels = Uint8ClampedArray<ArrayBuffer>;
/** Left and top included, right and bottom excluded. */
export type Rect = { left: number; top: number; right: number; bottom: number };
export type Ellipse = { x: number; y: number; width: number; height: number; turn: number };

export const FULL: Rect = { left: 0, top: 0, right: WIDTH, bottom: HEIGHT };
export const isEmpty = (r: Rect) => r.right <= r.left || r.bottom <= r.top;
export const join = (a: Rect | null, b: Rect): Rect => a === null ? b : ({ left: Math.min(a.left, b.left), top: Math.min(a.top, b.top), right: Math.max(a.right, b.right), bottom: Math.max(a.bottom, b.bottom) });
const around = (x: number, y: number, rx: number, ry: number): Rect => ({
  left: Math.max(0, Math.floor(x - rx)), top: Math.max(0, Math.floor(y - ry)),
  right: Math.min(WIDTH, Math.ceil(x + rx) + 1), bottom: Math.min(HEIGHT, Math.ceil(y + ry) + 1),
});
export const levelOf = (v: number) => Math.round((255 * v) / 100);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Add one touch of the brush to the mask of the stroke. A stroke never exceeds its opacity, even where it crosses itself. */
export function dab(mask: Uint8Array, x: number, y: number, size: number, soft: boolean, strength = 1): Rect {
  const r = size / 2, box = around(x, y, r + 1, r + 1);
  for (let j = box.top; j < box.bottom; j++) for (let i = box.left; i < box.right; i++) {
    const d = Math.hypot(i + 0.5 - x, j + 0.5 - y);
    const cover = soft ? (d < r ? (1 + Math.cos((Math.PI * d) / r)) / 2 : 0) : clamp(r + 0.5 - d);
    const at = j * WIDTH + i, value = Math.round(255 * cover * strength);
    if (value > mask[at]!) mask[at] = value;
  }
  return box;
}

/** Lay a tone over one pixel. A locked layer keeps its transparency. */
function lay(data: Pixels, at: number, tone: number, a: number, locked: boolean) {
  const under = data[at + 3]! / 255;
  const out = locked ? under : a + under * (1 - a);
  if (out === 0) return;
  const mix = locked ? a : a / out;
  for (let c = 0; c < 3; c++) data[at + c] = tone * mix + data[at + c]! * (1 - mix);
  data[at + 3] = 255 * out;
}

/** Apply the mask of a stroke to `data`, starting again from `base`, the layer as it was before the stroke. */
export function applyMask(data: Pixels, base: Pixels, mask: Uint8Array, rect: Rect, opacity: number, tone: number | "erase", locked: boolean) {
  for (let j = rect.top; j < rect.bottom; j++) for (let i = rect.left; i < rect.right; i++) {
    const at = 4 * (j * WIDTH + i), a = (opacity * mask[at / 4]!) / 255;
    data[at] = base[at]!; data[at + 1] = base[at + 1]!; data[at + 2] = base[at + 2]!; data[at + 3] = base[at + 3]!;
    if (a === 0) continue;
    if (tone === "erase") data[at + 3] = base[at + 3]! * (1 - a);
    else lay(data, at, tone, a, locked);
  }
}

/** Box around a turned ellipse, with a margin for its line. */
export function ellipseBox({ x, y, width, height, turn }: Ellipse, margin = 2): Rect {
  const t = (turn * Math.PI) / 180, a = width / 2, b = height / 2;
  return around(x, y, Math.hypot(a * Math.cos(t), b * Math.sin(t)) + margin, Math.hypot(a * Math.sin(t), b * Math.cos(t)) + margin);
}

/** Draw a filled ellipse, or only its line when `line` gives a width in pixels. `turn` is clockwise, in degrees. */
export function drawEllipse(data: Pixels, e: Ellipse, tone: number, locked: boolean, line = 0): Rect {
  const box = ellipseBox(e, line + 2), t = (e.turn * Math.PI) / 180, cos = Math.cos(t), sin = Math.sin(t);
  const a = e.width / 2, b = e.height / 2;
  for (let j = box.top; j < box.bottom; j++) for (let i = box.left; i < box.right; i++) {
    const dx = i + 0.5 - e.x, dy = j + 0.5 - e.y, u = dx * cos + dy * sin, v = dy * cos - dx * sin;
    const k = Math.hypot(u / a, v / b), slope = Math.hypot(u / (a * a), v / (b * b));
    const inside = slope === 0 ? Math.min(a, b) : ((1 - k) * k) / slope; // distance to the edge, close to it
    const cover = line ? clamp(line / 2 + 0.5 - Math.abs(inside)) : clamp(inside + 0.5);
    if (cover > 0) lay(data, 4 * (j * WIDTH + i), tone, cover, locked);
  }
  return box;
}

/** Fill the area of one tone that touches a pixel. The fill goes one pixel under the neighboring tones, so that no pale line remains. */
export function flood(data: Pixels, x: number, y: number, tone: number, tolerance: number, locked: boolean): Rect | null {
  const start = y * WIDTH + x, seed = [0, 1, 2, 3].map((c) => data[4 * start + c]!) as [number, number, number, number];
  if (locked && seed[3] === 0) return null;
  const limit = (tolerance * 255) / 100;
  const same = (p: number) => {
    const at = 4 * p, alpha = data[at + 3]!;
    if (Math.abs(alpha - seed[3]) > limit) return false;
    return seed[3] === 0 || (Math.abs(data[at]! - seed[0]) <= limit && Math.abs(data[at + 1]! - seed[1]) <= limit && Math.abs(data[at + 2]! - seed[2]) <= limit);
  };
  const state = new Uint8Array(WIDTH * HEIGHT); // 1 filled, 2 border
  const todo = [start], border: number[] = [];
  state[start] = 1;
  let left = x, right = x, top = y, bottom = y;
  const visit = (p: number) => {
    if (state[p]) return;
    if (same(p)) { state[p] = 1; todo.push(p); } else { state[p] = 2; border.push(p); }
  };
  while (todo.length) {
    const p = todo.pop()!, i = p % WIDTH, j = (p - i) / WIDTH;
    if (i < left) left = i; if (i > right) right = i;
    if (j < top) top = j; if (j > bottom) bottom = j;
    if (i > 0) visit(p - 1);
    if (i < WIDTH - 1) visit(p + 1);
    if (j > 0) visit(p - WIDTH);
    if (j < HEIGHT - 1) visit(p + WIDTH);
  }
  for (let p = top * WIDTH; p < (bottom + 1) * WIDTH; p++) if (state[p] === 1) lay(data, 4 * p, tone, 1, locked);
  for (const p of border) {
    const at = 4 * p, alpha = data[at + 3]! / 255;
    if (seed[3] > 127) { if (alpha > 0) data[at] = data[at + 1] = data[at + 2] = tone; }
    else if (!locked) { // the fill passes behind a half-transparent edge
      for (let c = 0; c < 3; c++) data[at + c] = data[at + c]! * alpha + tone * (1 - alpha);
      data[at + 3] = 255;
    }
  }
  return { left: Math.max(0, left - 1), top: Math.max(0, top - 1), right: Math.min(WIDTH, right + 2), bottom: Math.min(HEIGHT, bottom + 2) };
}

/** Stack the visible layers over white paper. */
export function flatten(out: Pixels, layers: readonly { data: Pixels; visible: boolean }[], rect: Rect) {
  const seen = layers.filter((l) => l.visible);
  for (let j = rect.top; j < rect.bottom; j++) for (let i = rect.left; i < rect.right; i++) {
    const at = 4 * (j * WIDTH + i);
    let r = 255, g = 255, b = 255;
    for (const { data } of seen) {
      const a = data[at + 3]!;
      if (a === 0) continue;
      const k = a / 255;
      r += (data[at]! - r) * k; g += (data[at + 1]! - g) * k; b += (data[at + 2]! - b) * k;
    }
    out[at] = r; out[at + 1] = g; out[at + 2] = b; out[at + 3] = 255;
  }
}

/** Brightness V, from 0 to 100, as a color picker shows it. */
export const readV = (image: Pixels, x: number, y: number) => {
  const at = 4 * (Math.min(HEIGHT - 1, Math.max(0, Math.floor(y))) * WIDTH + Math.min(WIDTH - 1, Math.max(0, Math.floor(x))));
  return Math.max(image[at]!, image[at + 1]!, image[at + 2]!) / 2.55;
};
