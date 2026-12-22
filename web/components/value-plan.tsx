"use client";
import { useId, useState } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import { FIRST_PLAN, GOAL, limitTo, masses, MAX_KEPT, mergedWith, nextTone, polygon, SCENE, seen, V, ZONES, type Count } from "@/lib/value-plan";
import { grayOf } from "@/lib/value-scale";

const BUTTON = "min-h-11 cursor-pointer rounded-md border border-control px-4 font-bold";
const toneOf = (n: number) => grayOf(V[n]!);

function Picture({ plan, label, lines, onZone }: { plan: number[]; label?: string; lines?: boolean; onZone?: (zone: number) => void }) {
  return (
    <svg viewBox={`0 0 ${SCENE.width} ${SCENE.height}`} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} className="block h-auto w-full border border-ink">
      {ZONES.map((zone, i) => (
        <polygon key={zone.id} data-zone={i} points={polygon(i)} fill={toneOf(plan[i]!)} stroke={lines ? "#7fb2c8" : toneOf(plan[i]!)} strokeWidth={lines ? 2 : 0.6}
          onClick={onZone && (() => onZone(i))} className={onZone && "cursor-pointer"} />
      ))}
    </svg>
  );
}

/** Six pictures of 540 x 360 px on a sheet of 1800 x 840 px. */
function saveSheet(plans: number[][]) {
  const canvas = document.createElement("canvas");
  canvas.width = 1800;
  canvas.height = 840;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#fff";
  c.fillRect(0, 0, 1800, 840);
  plans.forEach((plan, n) => {
    c.save();
    c.translate(30 + 600 * (n % 3), 40 + 400 * Math.floor(n / 3));
    c.scale(0.9, 0.9);
    c.beginPath();
    c.rect(0, 0, SCENE.width, SCENE.height);
    c.clip();
    ZONES.forEach((zone, i) => {
      c.beginPath();
      zone.points.forEach(([x, y]) => c.lineTo(x!, y!));
      c.closePath();
      c.fillStyle = c.strokeStyle = toneOf(plan[i]!);
      c.lineWidth = 0.6;
      c.fill();
      c.stroke();
    });
    c.restore();
  });
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob), link = document.createElement("a");
    link.href = url;
    link.download = "creativeverse-value-plan.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }, "image/png");
}

export default function ValuePlan({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].plan;
  const id = useId(), colon = lang === "fr" ? " : " : ": ";
  const [count, setCount] = useState<Count>(2);
  const [plan, setPlan] = useState(FIRST_PLAN);
  const [lines, setLines] = useState(false);
  const [checked, setChecked] = useState(false);
  const [kept, setKept] = useState<number[][]>([]);
  const [notice, setNotice] = useState("");

  const change = (next: number[]) => { setPlan(next); setChecked(false); setNotice(""); };
  const turn = (zone: number) => change(plan.map((tone, i) => (i === zone ? nextTone(tone, count) : tone)));
  const keep = () => {
    if (kept.some((k) => k.join() === plan.join())) setNotice(t.already);
    else if (kept.length === MAX_KEPT) setNotice(t.full);
    else { setKept([...kept, plan]); setNotice(""); }
  };
  const share = checked ? seen(plan) : 0;
  const merged = checked ? mergedWith(plan).map((z) => t.zones[z]!.toLowerCase()).join(", ") : "";

  return (
    <div role="group" aria-label={t.label} className="my-6 rounded-lg border border-rule bg-white p-4 sm:p-6">
      <p className="mb-4 max-w-[66ch]">{t.help}</p>
      <div className="flex flex-wrap items-end gap-4">
        <div className="min-w-60 flex-1"><Picture plan={plan} label={t.scene} lines={lines} onZone={turn} /></div>
        <figure className="w-28 text-base"><div className="w-[90px]"><Picture plan={plan} /></div><figcaption className="mt-1 text-soft">{t.small}</figcaption></figure>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-6">
        <fieldset className="flex flex-wrap gap-x-5">
          <legend className="sr-only">{t.values}</legend>
          {([2, 3] as const).map((n) => (
            <label key={n} className="flex min-h-11 cursor-pointer items-center gap-2">
              <input type="radio" name={`${id}-count`} checked={count === n} onChange={() => { setCount(n); change(limitTo(plan, n)); }} className="size-5 accent-ink" />{n === 2 ? t.two : t.three}
            </label>
          ))}
        </fieldset>
        <label className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" checked={lines} onChange={(e) => setLines(e.target.checked)} className="size-5 accent-ink" />{t.lines}</label>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {t.zones.map((name, i) => (
          <button key={name} type="button" data-turn={i} onClick={() => turn(i)} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-control bg-white px-3 text-left text-base">
            <span aria-hidden="true" className="size-6 shrink-0 rounded-sm border border-control" style={{ background: toneOf(plan[i]!) }} />
            <span><strong>{name}</strong>{colon}{t.tones[plan[i]!]}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => setChecked(true)} className={`${BUTTON} bg-ink text-white`}>{t.check}</button>
        <button type="button" onClick={keep} className={`${BUTTON} bg-white`}>{t.keep}</button>
      </div>
      <output className="mt-4 block min-h-7 font-bold">{checked && `${t.masses(masses(plan))} ${t.seen(share)} ${share < GOAL ? t.merged(merged) : merged ? t.partly(merged) : t.good}`}</output>
      <p role="status" data-notice>{notice}</p>
      {kept.length > 0 && (
        <section aria-label={t.kept(kept.length)} className="mt-4 border-t border-rule pt-4">
          <h3 className="mb-3 text-xl">{t.kept(kept.length)}</h3>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {kept.map((k, i) => (
              <li key={k.join()} data-kept={k.join("")}>
                <Picture plan={k} label={t.version(i + 1)} />
                <div className="flex flex-wrap items-center gap-x-4 text-base">
                  <span>{i + 1}</span>
                  <button type="button" aria-label={`${t.take}${colon}${t.version(i + 1)}`} className="min-h-11 text-link underline" onClick={() => { if (k.includes(5)) setCount(3); change(k); }}>{t.take}</button>
                  <button type="button" aria-label={`${t.drop}${colon}${t.version(i + 1)}`} className="min-h-11 text-link underline" onClick={() => { setKept(kept.filter((o) => o !== k)); setNotice(""); }}>{t.drop}</button>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => saveSheet(kept)} className={`${BUTTON} mt-3 bg-white`}>{t.save}</button>
          <p className="mt-2 text-base text-soft">{t.note}</p>
        </section>
      )}
    </div>
  );
}
