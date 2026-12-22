"use client";
import { useId, useState } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import { castShadow, FIRST, formShadow, lightVector, type Point } from "@/lib/sphere-light";
import { CAST_TONE, EDGES, FIRST_STARTS, FIRST_TRY, FLOOR_TONE, LIGHT_TONE, SHADOW_TONE, SPAN, TARGETS, blended, cap, gapOf, isClose, middleOf, wrongOrder } from "@/lib/tone-planes";
import { grayOf, newTry } from "@/lib/value-scale";

const RADIUS = 100, X = 135, Y = 125;
const BUTTON = "min-h-11 cursor-pointer rounded-md border border-control px-4 font-bold";
const path = (outlines: Point[][]) => outlines.map((points) => `M${points.map(([x, y]) => `${(X + x * RADIUS).toFixed(1)} ${(Y + y * RADIUS).toFixed(1)}`).join("L")}Z`).join("");
const SHADOW = path([formShadow(lightVector(FIRST))]), CAST = path([castShadow(FIRST)]);
const PLANES = EDGES.map((angle) => path(cap(angle)));
const FINE = Array.from({ length: 45 }, (_, i) => 90 - 2 * i).map((angle) => ({ angle, d: path(cap(angle)) }));

function Ball({ label, layers, children }: { label: string; layers: { d: string; tone: number }[]; children?: React.ReactNode }) {
  return (
    <figure>
      <svg viewBox="0 0 430 270" role="img" aria-label={label} className="block h-auto w-full rounded-lg border border-rule" style={{ background: grayOf(FLOOR_TONE) }}>
        <path d={CAST} fill={grayOf(CAST_TONE)} />
        <circle cx={X} cy={Y} r={RADIUS} fill={grayOf(SHADOW_TONE)} />
        <path d={SHADOW} fill={grayOf(SHADOW_TONE)} />
        {layers.map(({ d, tone }, i) => <path key={i} d={d} fillRule="nonzero" fill={grayOf(tone)} />)}
        {children}
      </svg>
      <figcaption className="mt-1 text-base">{label}</figcaption>
    </figure>
  );
}

export default function TonePlanes({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].planes;
  const id = useId();
  const [tones, setTones] = useState(FIRST_TRY);
  const [starts, setStarts] = useState(FIRST_STARTS);
  const [plane, setPlane] = useState(0);
  const [checked, setChecked] = useState(false);
  const right = TARGETS.filter((_, i) => isClose(tones, i)).length;
  const order = wrongOrder(tones);
  const verdict = right === 3 ? t.allRight : `${t.score(right)} ${order === null ? "" : t.order(order)}`;

  return (
    <div role="group" aria-label={t.label} className="my-6 rounded-lg border border-rule bg-white p-4 sm:p-6">
      <p className="mb-4 max-w-[66ch]">{t.help}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Ball label={t.flat} layers={[tones[2]!, tones[1]!, tones[0]!, LIGHT_TONE].map((tone, i) => ({ d: PLANES[i]!, tone }))}>
          {TARGETS.map((_, i) => {
            const [x, y] = middleOf(i);
            return <g key={i}><circle cx={X + x * RADIUS} cy={Y + y * RADIUS} r={11} fill="#fff" stroke={i === plane ? "var(--color-link)" : "var(--color-ink)"} strokeWidth={i === plane ? 4 : 1} /><text x={X + x * RADIUS} y={Y + y * RADIUS + 5.5} fontSize={16} fontWeight={700} textAnchor="middle" fill="var(--color-ink)">{i + 1}</text></g>;
          })}
        </Ball>
        <Ball label={t.blended} layers={FINE.map(({ angle, d }) => ({ d, tone: blended(tones, angle) }))} />
      </div>
      <fieldset className="mt-4 flex flex-wrap gap-x-5">
        <legend className="font-bold">{t.choose}</legend>
        {t.names.map((name, i) => (
          <label key={i} className="flex min-h-11 cursor-pointer items-center gap-2">
            <input type="radio" name={`${id}-plane`} checked={plane === i} onChange={() => setPlane(i)} className="size-5 accent-ink" />
            {i + 1}. {name}
          </label>
        ))}
      </fieldset>
      <label className="flex flex-wrap items-center gap-x-4 gap-y-1 font-bold">
        {t.tone(plane + 1)}
        <input type="range" min={starts[plane]} max={starts[plane]! + SPAN} step={1} value={tones[plane]}
          onChange={(e) => { const v = Number(e.target.value); setChecked(false); setTones((all) => all.map((old, i) => (i === plane ? v : old))); }}
          className="h-11 min-w-48 flex-1 cursor-pointer accent-ink" />
      </label>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" onClick={() => setChecked(true)} className={`${BUTTON} bg-ink text-white`}>{t.check}</button>
        <button type="button" onClick={() => { const next = newTry(Math.random, TARGETS, SPAN); setTones(next.values); setStarts(next.starts); setPlane(0); setChecked(false); }} className={`${BUTTON} bg-white`}>{t.again}</button>
      </div>
      <output className="mt-4 block font-bold">{checked && verdict}</output>
      {checked && (
        <ul className="mt-2 text-base">
          {TARGETS.map((target, i) => {
            const gap = gapOf(tones, i), ok = isClose(tones, i);
            return <li key={i} data-result={i + 1} className={`border-t border-rule py-2 ${ok ? "text-soft" : "text-correct"}`}>{t.result(i + 1, tones[i]!, target)} {ok ? t.close : gap > 0 ? t.tooLight(gap) : t.tooDark(-gap)}</li>;
          })}
        </ul>
      )}
    </div>
  );
}
