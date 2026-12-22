"use client";
import { useState } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import { VIEW, buildMug, type Point } from "@/lib/mug-handle";

const Guide = ({ p, q }: { p: Point; q: Point }) => (
  <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="var(--color-link)" strokeWidth={2.5} strokeDasharray="8 6" />
);

export default function MugHandle({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].mug;
  const [degrees, setDegrees] = useState(50);
  const m = buildMug(degrees);
  const handle = (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={m.handle} stroke="var(--color-ink)" strokeWidth={26} />
      <path d={m.handle} stroke="#ffffff" strokeWidth={18} />
    </g>
  );
  return (
    <figure className="my-4">
      <svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} role="img" aria-label={t.label}
        className="block h-auto w-full rounded-lg border border-rule bg-white">
        {m.position === "back" && handle}
        <g fill="#ffffff" stroke="var(--color-ink)" strokeWidth={4}>
          <path d={m.body} />
          <ellipse {...m.top} />
        </g>
        {m.position !== "back" && handle}
        <Guide p={m.opposite} q={m.tip} />
        {m.position !== "back" && <Guide p={m.rim} q={m.foot} />}
        <circle cx={m.center[0]} cy={m.center[1]} r={6} className="fill-link" />
        <text x={m.center[0] - 28} y={m.center[1] + 22} fontSize={20} className="fill-link">O</text>
        {[m.rim, ...(m.position === "back" ? [] : m.ends)].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} className="fill-correct" />)}
      </svg>
      <figcaption className="mt-3 text-base text-soft">
        <label className="flex flex-wrap items-center gap-x-4 gap-y-1 font-bold text-ink">
          {t.turn}
          <input type="range" min={-180} max={180} step={5} value={degrees} aria-valuetext={t.positions[m.position]}
            onChange={(e) => setDegrees(Number(e.target.value))} className="h-11 min-w-48 flex-1 cursor-pointer accent-ink" />
        </label>
        <output className="block text-lg font-bold text-ink">{t.positions[m.position]}</output>
        {t.help}
      </figcaption>
    </figure>
  );
}
