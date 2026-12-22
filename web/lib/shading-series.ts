export type Hsv = { h: number; s: number; v: number };
export type Issue =
  | { type: "hue"; gap: number; target: number }
  | { type: "gray" | "garish"; gap: number; target: number }
  | { type: "notDarker"; than: number };
export type ToneReport = { status: "invalid" | "base" | "ok" | "fix"; issues: Issue[]; hueUnsure: boolean; saturationUnsure: boolean };

// Limits stated in the "shade-a-color" lesson.
export const HUE_LIMIT = 3, MIN_BASE_SATURATION = 40;
export const SATURATION_LIMIT = { numbers: 5, eye: 10 };
// Screens store 256 levels per channel. Below these amounts, rounding alone can
// exceed the limits, so the tone is left to the eye instead of being called wrong.
const MIN_CHROMA_LEVELS = 28, MIN_BRIGHTNESS_LEVELS = 25;

export function hsvToHex({ h, s, v }: Hsv): string {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6;
    const c = (v / 100) * (1 - (s / 100) * Math.max(0, Math.min(k, 4 - k, 1)));
    return Math.round(c * 255).toString(16).padStart(2, "0");
  };
  return `#${channel(5)}${channel(3)}${channel(1)}`;
}

export function hexToHsv(hex: string): Hsv {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  const sector = d === 0 ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: Math.round(sector * 60) % 360, s: max === 0 ? 0 : Math.round((d / max) * 100), v: Math.round((max / 255) * 100) };
}

export const inRange = (text: string, max: number) => text.trim() !== "" && Number(text) >= 0 && Number(text) <= max;

export function parseTone(h: string, s: string, v: string): Hsv | null {
  return inRange(h, 360) && inRange(s, 100) && inRange(v, 100) ? { h: Number(h), s: Number(s), v: Number(v) } : null;
}

/** Hue is a circle: 359 and 1 are 2 degrees apart. */
export function hueGap(a: number, b: number): number {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
}

const chroma = (t: Hsv) => (255 * t.s * t.v) / 10000;
const brightness = (t: Hsv) => (255 * t.v) / 100;

/** Compares every tone with the first one, and its brightness with the tone before. */
export function checkSeries(tones: (Hsv | null)[], mode: keyof typeof SATURATION_LIMIT): ToneReport[] {
  const base = tones[0] ?? null;
  return tones.map((tone, i) => {
    if (!tone) return { status: "invalid", issues: [], hueUnsure: false, saturationUnsure: false };
    if (i === 0) return { status: "base", issues: [], hueUnsure: false, saturationUnsure: false };
    const issues: Issue[] = [];
    let hueUnsure = false, saturationUnsure = false;
    if (base) {
      hueUnsure = base.s < MIN_BASE_SATURATION || Math.min(chroma(base), chroma(tone)) < MIN_CHROMA_LEVELS;
      saturationUnsure = Math.min(brightness(base), brightness(tone)) < MIN_BRIGHTNESS_LEVELS;
      const drift = hueGap(tone.h, base.h), gap = tone.s - base.s;
      if (!hueUnsure && drift > HUE_LIMIT) issues.push({ type: "hue", gap: drift, target: base.h });
      if (!saturationUnsure && Math.abs(gap) > SATURATION_LIMIT[mode])
        issues.push({ type: gap < 0 ? "gray" : "garish", gap: Math.abs(gap), target: base.s });
    }
    const before = tones[i - 1];
    if (before && tone.v >= before.v) issues.push({ type: "notDarker", than: i });
    return { status: issues.length ? "fix" : "ok", issues, hueUnsure, saturationUnsure };
  });
}
