"use client";
import { useState } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import { checkSeries, hexToHsv, hsvToHex, inRange, parseTone, type Hsv, type Issue, type ToneReport } from "@/lib/shading-series";

type Fields = { h: string; s: string; v: string };
// Row B of the lesson: the learner sees a wrong series corrected before entering their own.
const EXAMPLE: Fields[] = [["70", "90"], ["52", "72"], ["36", "54"], ["20", "36"], ["8", "20"]].map(([s, v]) => ({ h: "15", s: s!, v: v! }));
const LIMITS = { h: 360, s: 100, v: 100 };

function Strip({ label, colors }: { label: string; colors: (string | null)[] }) {
  return (
    <div>
      <p className="mb-1 text-base">{label}</p>
      <div className="flex h-20 overflow-hidden rounded-lg border border-rule bg-white" aria-hidden="true">
        {colors.map((color, i) => <div key={i} className="flex-1" style={{ background: color ?? "transparent" }} />)}
      </div>
    </div>
  );
}

export default function ShadingSeries({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].shading;
  const [fields, setFields] = useState(EXAMPLE);
  const [byEye, setByEye] = useState(false);
  const tones = fields.map((f) => parseTone(f.h, f.s, f.v));
  const reports = checkSeries(tones, byEye ? "eye" : "numbers");
  const base = tones[0];
  const n = (value: number) => value.toLocaleString(lang, { maximumFractionDigits: 1 });
  const change = (i: number, next: Partial<Fields>) => setFields((all) => all.map((f, k) => (k === i ? { ...f, ...next } : f)));
  const pick = (i: number, hex: string) => {
    const { h, s, v } = hexToHsv(hex);
    change(i, { h: String(h), s: String(s), v: String(v) });
  };

  const explain = (issue: Issue) =>
    issue.type === "notDarker" ? t.notDarker(issue.than) : t[issue.type](n(issue.gap), n(issue.target));
  const verdict = (r: ToneReport) => {
    if (r.status === "invalid") return t.invalid;
    if (r.status === "base") return t.base;
    const unsure = r.hueUnsure && r.saturationUnsure ? t.unsureBoth : r.hueUnsure ? t.unsureHue : r.saturationUnsure ? t.unsureSaturation : "";
    if (r.issues.length > 0) return r.issues.map(explain).join(" ");
    return unsure || (base ? t.ok : "");
  };

  const toFix = reports.filter((r) => r.status === "fix").length;
  const summary = reports.some((r) => r.status === "invalid") ? t.incomplete
    : toFix > 0 ? t.toFix(toFix)
    : reports.some((r) => r.hueUnsure || r.saturationUnsure) ? t.partlyUnsure : t.allOk;
  const corrected = (tone: Hsv | null) => (tone && base ? hsvToHex({ ...base, v: tone.v }) : null);

  return (
    <div role="group" aria-label={t.label} className="my-6 rounded-lg border border-rule bg-white p-4 sm:p-6">
      <p className="mb-4 max-w-[66ch]">{t.help}</p>
      <div className="grid gap-3">
        <Strip label={t.yours} colors={tones.map((tone) => tone && hsvToHex(tone))} />
        <Strip label={t.corrected} colors={tones.map(corrected)} />
      </div>
      <output className="mt-4 block font-bold">{summary}</output>
      <ol className="mt-4">
        {fields.map((f, i) => {
          const tone = tones[i], report = reports[i]!;
          return (
            <li key={i} data-tone={i + 1} className="grid items-center gap-x-6 gap-y-2 border-t border-rule py-3 sm:grid-cols-[auto_minmax(0,1fr)]">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
                <span className="w-3 font-bold" aria-hidden="true">{i + 1}</span>
                <input type="color" aria-label={t.colorOf(i + 1)} value={tone ? hsvToHex(tone) : "#ffffff"} onChange={(e) => pick(i, e.target.value)}
                  className="h-11 w-12 cursor-pointer rounded-md border border-control bg-white p-1" />
                {(["h", "s", "v"] as const).map((key) => (
                  <label key={key} className="flex items-center gap-1 sm:gap-1.5">
                    <span aria-hidden="true">{t.letters[key]}</span>
                    <input type="number" inputMode="decimal" min={0} max={LIMITS[key]} step="any" value={f[key]}
                      aria-label={t.fieldOf(t.letters[key], i + 1)} aria-invalid={!inRange(f[key], LIMITS[key])}
                      onChange={(e) => change(i, { [key]: e.target.value })}
                      className="h-11 w-11 rounded-md border border-control bg-white px-1 sm:w-14 sm:px-2 [appearance:textfield] aria-invalid:border-2 aria-invalid:border-correct" />
                  </label>
                ))}
              </div>
              <p className={`text-base ${report.status === "fix" || report.status === "invalid" ? "text-correct" : "text-soft"}`}>{verdict(report)}</p>
            </li>
          );
        })}
      </ol>
      <label className="flex items-start gap-3 border-t border-rule pt-4">
        <input type="checkbox" checked={byEye} onChange={(e) => setByEye(e.target.checked)} className="mt-1.5 size-5 shrink-0 accent-ink" />
        {t.byEye}
      </label>
    </div>
  );
}
