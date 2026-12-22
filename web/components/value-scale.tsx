"use client";
import { useId, useState } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import { FIRST_STARTS, FIRST_TRY, GROUNDS, MIDDLE, SPAN, TARGETS, badJump, gapOf, grayOf, isClose, newTry, nextToFix, type Ground } from "@/lib/value-scale";

const BUTTON = "min-h-11 cursor-pointer rounded-md border border-control px-4 font-bold";

export default function ValueScale({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].values;
  const id = useId();
  const [values, setValues] = useState(FIRST_TRY);
  const [starts, setStarts] = useState(FIRST_STARTS);
  const [box, setBox] = useState(MIDDLE);
  const [ground, setGround] = useState<Ground>("white");
  const [checked, setChecked] = useState(false);
  const inner = TARGETS.map((_, i) => i).slice(1, -1);
  const right = inner.filter((i) => isClose(values, i)).length;
  const first = nextToFix(values), uneven = badJump(values);
  const verdict = () => first !== null ? t.score(right, first + 1)
    : uneven ? t.uneven(uneven.box + 1, uneven.jump) : t.allRight;

  return (
    <div role="group" aria-label={t.label} className="my-6 rounded-lg border border-rule bg-white p-4 sm:p-6">
      <p className="mb-4 max-w-[66ch]">{t.help}</p>
      <div data-ground={ground} className="rounded-lg border border-rule px-3 py-8 sm:px-8" style={{ background: GROUNDS[ground] }}>
        <div className="flex h-28 ring-1 ring-control" role="radiogroup" aria-label={t.boxes}>
          {values.map((v, i) => i === 0 || i === 8
            ? <div key={i} className="flex-1" style={{ background: grayOf(v) }} aria-hidden="true" />
            : (
              <label key={i} data-box={i + 1} className="relative flex-1 cursor-pointer has-focus-visible:z-10 has-focus-visible:outline-4 has-focus-visible:outline-link" style={{ background: grayOf(v) }}>
                <input type="radio" name={`${id}-box`} checked={box === i} onChange={() => setBox(i)} aria-label={t.box(i + 1)} className="absolute inset-0 size-full cursor-pointer appearance-none outline-none" />
              </label>
            ))}
        </div>
        {checked && (
          <div className="mt-3 flex h-12 ring-1 ring-control" data-target aria-hidden="true">
            {TARGETS.map((v, i) => <div key={i} className="flex-1" style={{ background: grayOf(v) }} />)}
          </div>
        )}
      </div>
      <div className="flex px-3 text-center text-base sm:px-8" aria-hidden="true">
        {values.map((_, i) => <span key={i} className={`flex-1 border-t-4 pt-1 ${i === box ? "border-link font-bold" : "border-transparent text-soft"}`}>{i + 1}</span>)}
      </div>
      <label className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-bold">
        {t.box(box + 1)}
        <input type="range" min={starts[box]} max={starts[box]! + SPAN} step={1} value={values[box]}
          onChange={(e) => { const v = Number(e.target.value); setChecked(false); setValues((all) => all.map((old, i) => (i === box ? v : old))); }}
          className="h-11 min-w-48 flex-1 cursor-pointer accent-ink" />
      </label>
      <fieldset className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
        <legend className="float-left mr-5 font-bold">{t.ground}</legend>
        {(Object.keys(GROUNDS) as Ground[]).map((g) => (
          <label key={g} className="flex min-h-11 cursor-pointer items-center gap-2">
            <input type="radio" name={`${id}-ground`} checked={ground === g} onChange={() => setGround(g)} className="size-5 accent-ink" />
            {t.grounds[g]}
          </label>
        ))}
      </fieldset>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" onClick={() => setChecked(true)} className={`${BUTTON} bg-ink text-white`}>{t.check}</button>
        <button type="button" onClick={() => { const next = newTry(Math.random); setValues(next.values); setStarts(next.starts); setBox(MIDDLE); setChecked(false); }} className={`${BUTTON} bg-white`}>{t.again}</button>
      </div>
      <output className="mt-4 block font-bold">{checked && verdict()}</output>
      {checked && (
        <ul className="mt-2 text-base">
          {inner.map((i) => {
            const gap = gapOf(values, i), ok = isClose(values, i);
            return <li key={i} data-result={i + 1} className={`border-t border-rule py-2 ${ok ? "text-soft" : "text-correct"}`}>{t.result(i + 1, values[i]!, TARGETS[i]!)} {ok ? t.close : gap > 0 ? t.tooLight(gap) : t.tooDark(-gap)}</li>;
          })}
        </ul>
      )}
    </div>
  );
}
