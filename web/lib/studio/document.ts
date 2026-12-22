import { applyMask, dab, drawEllipse, flatten, flood, FULL, HEIGHT, isEmpty, join, levelOf, WIDTH, type Ellipse, type Pixels, type Rect } from "./paint";

export const LAYER_KINDS = ["floor", "cast", "ball", "lines", "layer"] as const;
export type LayerKind = (typeof LAYER_KINDS)[number];
export type Layer = { readonly id: number; readonly kind: LayerKind; readonly copy: boolean; readonly data: Pixels; visible: boolean; locked: boolean; revision: number };
export type LayerInfo = Omit<Layer, "data">;
export type Brush = { size: number; opacity: number; soft: boolean; tone: number | "erase" };
/** Why nothing was drawn: the layer is hidden, or its transparency is locked. */
export type Refusal = "hidden" | "locked";
export type Snapshot = { layers: readonly LayerInfo[]; active: number; canUndo: boolean; canRedo: boolean };

export const MAX_LAYERS = 8;
const MAX_STEPS = 40, MAX_BYTES = 120_000_000;
export const blankPixels = (): Pixels => new Uint8ClampedArray(4 * WIDTH * HEIGHT);
let nextId = 1;
export const makeLayer = (kind: LayerKind, data = blankPixels(), options: Partial<Pick<Layer, "copy" | "visible" | "locked">> = {}): Layer =>
  ({ id: nextId++, kind, data, copy: false, visible: true, locked: false, revision: 0, ...options });

type Step = { layer: Layer; rect: Rect; pixels: Pixels } | { layers: Layer[]; active: number };
type Stroke = { layer: Layer; brush: Brush; base: Pixels; dirty: Rect | null; x: number; y: number };

const cut = (data: Pixels, r: Rect): Pixels => {
  const w = 4 * (r.right - r.left), out = new Uint8ClampedArray(w * (r.bottom - r.top));
  for (let j = r.top; j < r.bottom; j++) out.set(data.subarray(4 * (j * WIDTH + r.left), 4 * (j * WIDTH + r.left) + w), w * (j - r.top));
  return out;
};
const paste = (data: Pixels, r: Rect, from: Pixels) => {
  const w = 4 * (r.right - r.left);
  for (let j = r.top; j < r.bottom; j++) data.set(from.subarray(w * (j - r.top), w * (j - r.top + 1)), 4 * (j * WIDTH + r.left));
};
const sizeOf = (s: Step) => ("pixels" in s ? s.pixels.length : 0);

/** A drawing: its layers, from back to front, and what can be undone. */
export class StudioDocument {
  layers: Layer[];
  active: number;
  private past: Step[] = [];
  private future: Step[] = [];
  private stroke: Stroke | null = null;
  private mask = new Uint8Array(WIDTH * HEIGHT);
  private listeners = new Set<() => void>();
  private snapshot: Snapshot;
  /** Part of the picture to draw again. */
  dirty: Rect | null = FULL;

  constructor(layers: Layer[], active = layers.length - 1) {
    this.layers = layers;
    this.active = layers[active]!.id;
    this.snapshot = this.look();
  }

  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  getSnapshot = () => this.snapshot;
  private look(): Snapshot {
    return {
      layers: this.layers.map(({ id, kind, copy, visible, locked, revision }) => ({ id, kind, copy, visible, locked, revision })),
      active: this.active, canUndo: this.past.length > 0, canRedo: this.future.length > 0,
    };
  }
  private changed(rect: Rect | null) {
    if (rect) this.dirty = join(this.dirty, rect);
    this.snapshot = this.look();
    this.listeners.forEach((l) => l());
  }
  get current(): Layer { return this.layers.find((l) => l.id === this.active)!; }

  private remember(step: Step) {
    this.past.push(step);
    this.future = [];
    let bytes = this.past.reduce((sum, s) => sum + sizeOf(s), 0);
    while (this.past.length > 1 && (this.past.length > MAX_STEPS || bytes > MAX_BYTES)) bytes -= sizeOf(this.past.shift()!);
  }
  /** Run a change of pixels on the active layer, and remember what it replaced. */
  private edit(change: (layer: Layer) => Rect | null): Refusal | null {
    this.endStroke();
    const layer = this.current;
    if (!layer.visible) return "hidden";
    const before = layer.data.slice(), rect = change(layer);
    if (!rect) return "locked";
    if (isEmpty(rect)) return null;
    this.remember({ layer, rect, pixels: cut(before, rect) });
    layer.revision++;
    this.changed(rect);
    return null;
  }

  beginStroke(x: number, y: number, brush: Brush, strength = 1): Refusal | null {
    this.endStroke();
    const layer = this.current;
    if (!layer.visible) return "hidden";
    if (layer.locked && brush.tone === "erase") return "locked";
    this.stroke = { layer, brush: { ...brush }, base: layer.data.slice(), dirty: null, x, y };
    this.touch([[x, y]], strength);
    return null;
  }
  strokeTo(x: number, y: number, strength = 1) {
    const s = this.stroke;
    if (!s) return;
    const length = Math.hypot(x - s.x, y - s.y), gap = Math.max(1, s.brush.size * 0.06), n = Math.floor(length / gap);
    if (n === 0) return;
    const points = Array.from({ length: n }, (_, i) => [s.x + ((x - s.x) * (i + 1) * gap) / length, s.y + ((y - s.y) * (i + 1) * gap) / length] as const);
    [s.x, s.y] = points[n - 1]!;
    this.touch(points, strength);
  }
  private touch(points: readonly (readonly [number, number])[], strength: number) {
    const { layer, brush, base } = this.stroke!;
    let rect: Rect | null = null;
    for (const [x, y] of points) { const box = dab(this.mask, x, y, brush.size, brush.soft, strength); if (!isEmpty(box)) rect = join(rect, box); }
    if (!rect) return;
    applyMask(layer.data, base, this.mask, rect, brush.opacity, brush.tone === "erase" ? "erase" : levelOf(brush.tone), layer.locked);
    this.stroke!.dirty = join(this.stroke!.dirty, rect);
    this.dirty = join(this.dirty, rect);
  }
  endStroke() {
    const s = this.stroke;
    if (!s) return;
    this.stroke = null;
    if (!s.dirty) return;
    for (let j = s.dirty.top; j < s.dirty.bottom; j++) this.mask.fill(0, j * WIDTH + s.dirty.left, j * WIDTH + s.dirty.right);
    this.remember({ layer: s.layer, rect: s.dirty, pixels: cut(s.base, s.dirty) });
    s.layer.revision++;
    this.changed(null);
  }

  fill(x: number, y: number, v: number, tolerance: number): Refusal | null {
    if (x < 0 || y < 0 || x >= WIDTH || y >= HEIGHT) return null;
    return this.edit((l) => flood(l.data, Math.floor(x), Math.floor(y), levelOf(v), tolerance, l.locked));
  }
  ellipse(e: Ellipse, v: number, line = 0): Refusal | null {
    return this.edit((l) => drawEllipse(l.data, e, levelOf(v), l.locked, line));
  }

  private rebuild(layers: Layer[], active: number) {
    this.endStroke();
    this.remember({ layers: this.layers, active: this.active });
    this.layers = layers;
    this.active = active;
    this.changed(FULL);
  }
  replaceAll(layers: Layer[], active = layers.length - 1) { this.rebuild(layers, layers[active]!.id); }
  /** A new empty layer goes just above the active one. */
  add() {
    if (this.layers.length >= MAX_LAYERS) return;
    const layer = makeLayer("layer"), at = this.layers.indexOf(this.current) + 1;
    this.rebuild(this.layers.toSpliced(at, 0, layer), layer.id);
  }
  /** The copy goes under the layer, hidden: it keeps the state before the next changes. */
  duplicate() {
    if (this.layers.length >= MAX_LAYERS) return;
    this.endStroke();
    const from = this.current;
    const copy = makeLayer(from.kind, from.data.slice(), { copy: true, visible: false, locked: from.locked });
    this.rebuild(this.layers.toSpliced(this.layers.indexOf(from), 0, copy), from.id);
  }
  remove() {
    if (this.layers.length === 1) return;
    const at = this.layers.indexOf(this.current), rest = this.layers.toSpliced(at, 1);
    this.rebuild(rest, rest[Math.max(0, at - 1)]!.id);
  }
  select(id: number) { this.endStroke(); if (this.layers.some((l) => l.id === id)) { this.active = id; this.changed(null); } }
  show(id: number, visible: boolean) { this.endStroke(); const l = this.layers.find((x) => x.id === id); if (l) { l.visible = visible; this.changed(FULL); } }
  lock(id: number, locked: boolean) { this.endStroke(); const l = this.layers.find((x) => x.id === id); if (l) { l.locked = locked; this.changed(null); } }

  undo() { this.endStroke(); this.swap(this.past, this.future); }
  redo() { this.endStroke(); this.swap(this.future, this.past); }
  private swap(from: Step[], to: Step[]) {
    const step = from.pop();
    if (!step) return;
    if ("pixels" in step) {
      to.push({ ...step, pixels: cut(step.layer.data, step.rect) });
      paste(step.layer.data, step.rect, step.pixels);
      step.layer.revision++;
      this.changed(step.rect);
    } else {
      to.push({ layers: this.layers, active: this.active });
      this.layers = step.layers;
      this.active = step.active;
      this.changed(FULL);
    }
  }

  /** Ask for the whole picture at the next render. */
  redraw() { this.dirty = FULL; }
  /** Bring `image` up to date. Returns the part that changed. */
  render(image: Pixels): Rect | null {
    const rect = this.dirty;
    this.dirty = null;
    if (rect) flatten(image, this.layers, rect);
    return rect;
  }
}
