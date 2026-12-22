"use client";
import { useId, useState } from "react";
import { ANSWERS, AGAINST_FLOOR, AGAINST_SHADOW, CHOICES, FIRST_TRY, LIT, isBlocked, isRight, outline, shadowEdge, type Choice } from "@/lib/edge-choice";
import { dictionaries, type Lang } from "@/lib/i18n";
import type { Point } from "@/lib/sphere-light";
import { FLOOR_TONE, LIGHT_TONE, SHADOW_TONE, TARGETS, blended, cap } from "@/lib/tone-planes";
import { grayOf } from "@/lib/value-scale";

const R = 100, X = 150, Y = 130;
const BUTTON = "min-h-11 cursor-pointer rounded-md border border-control px-4 font-bold";
const at = ([x, y]: Point) => `${(X + x * R).toFixed(1)} ${(Y + y * R).toFixed(1)}`;
const line = (points: Point[]) => `M${points.map(at).join("L")}`;
const LAYERS = Array.from({ length: 45 }, (_, i) => 90 - 2 * i).map((angle) => ({ angle, d: cap(angle).map((o) => `${line(o)}Z`).join("") }));
const TAGS: Point[] = [[-1.2, -0.62], [0.2, 0.02], [1.2, 0.3], [2.75, 0.42]];
const POINTERS: Record<number, Point> = { 0: [-0.86, -0.51], 2: [0.78, 0.64], 3: [2.6, 0.84] };

/** Fade the ball into its surroundings along part of its outline: nested crescents, thin at both ends. */
function Fade({ part, tone, width }: { part: readonly [number, number]; tone: number; width: number }) {
  const edge = outline(...part), steps = 14;
  return Array.from({ length: steps }, (_, i) => {
    const inner = edge.map(([x, y], k): Point => {
      const depth = 1 - width * ((steps - i) / steps) * Math.sqrt(Math.sin((Math.PI * k) / (edge.length - 1)));
      return [x * depth, y * depth];
    });
    return <path key={i} d={`${line([...edge, ...inner.reverse()])}Z`} fill={grayOf(tone)} fillOpacity={0.12} />;
  });
}

function Scene({ choices, edge, label }: { choices: Choice[]; edge: number; label: string }) {
  const glow = useId();
  const [lit, turn, contact, tip] = choices as [Choice, Choice, Choice, Choice];
  const cast = contact === "lost" ? SHADOW_TONE : 12;
  const bands = tip === "sharp" ? 1 : 28;
  const tone = (angle: number) => (turn === "sharp" ? blended(TARGETS, Math.min(angle, 80)) : blended(TARGETS, angle));
  return (
    <svg viewBox="0 0 480 285" role="img" aria-label={label} className="block h-auto w-full rounded-lg border border-rule" style={{ background: grayOf(FLOOR_TONE) }}>
      {lit === "lost" && (
        <>
          <defs><radialGradient id={glow} gradientUnits="userSpaceOnUse" cx={X - 40} cy={Y - 30} r={190}><stop offset="0.45" stopColor={grayOf(LIGHT_TONE)} /><stop offset="1" stopColor={grayOf(FLOOR_TONE)} /></radialGradient></defs>
          <rect width={480} height={285} fill={`url(#${glow})`} />
        </>
      )}
      {Array.from({ length: bands }, (_, i) => {
        const s = bands === 1 ? 0 : 1 - (2 * i) / (bands - 1);
        const [cx, cy, rx, ry] = shadowEdge(s, tip === "lost" ? 28 : undefined);
        return <ellipse key={i} cx={X + cx * R} cy={Y + cy * R} rx={rx * R} ry={ry * R} fill={grayOf(FLOOR_TONE + ((cast - FLOOR_TONE) * (i + 1)) / bands)} />;
      })}
      <ellipse cx={X} cy={Y + 0.906 * R} rx={35} ry={14.8} fill="#000" />
      <circle cx={X} cy={Y} r={R} fill={grayOf(turn === "lost" ? TARGETS[2]! : SHADOW_TONE)} />
      {LAYERS.map(({ angle, d }) => <path key={angle} d={d} fill={grayOf(turn === "lost" ? Math.max(TARGETS[2]!, tone(angle)) : tone(angle))} />)}
      {lit === "soft" && <Fade part={LIT} tone={FLOOR_TONE} width={0.2} />}
      {turn !== "lost" && <Fade part={AGAINST_FLOOR} tone={FLOOR_TONE} width={0.03} />}
      {contact === "soft" && <Fade part={AGAINST_SHADOW} tone={cast} width={0.14} />}
      {TAGS.map((tag, i) => (
        <g key={i}>
          {POINTERS[i] && <path d={line([tag, POINTERS[i]])} stroke="#fff" strokeWidth={2} />}
          <circle cx={X + tag[0] * R} cy={Y + tag[1] * R} r={13} fill="#fff" stroke={i === edge ? "var(--color-link)" : "var(--color-ink)"} strokeWidth={i === edge ? 4 : 1} />
          <text x={X + tag[0] * R} y={Y + tag[1] * R + 6} fontSize={17} fontWeight={700} textAnchor="middle" fill="var(--color-ink)">{"ABCD"[i]}</text>
        </g>
      ))}
    </svg>
  );
}

export default function EdgeChoice({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].edges;
  const id = useId();
  const [choices, setChoices] = useState(FIRST_TRY);
  const [edge, setEdge] = useState(0);
  const [checked, setChecked] = useState(false);
  const right = ANSWERS.filter((_, i) => isRight(choices, i)).length;

  return (
    <div role="group" aria-label={t.label} className="my-6 rounded-lg border border-rule bg-white p-4 sm:p-6">
      <p className="mb-4 max-w-[66ch]">{t.help}</p>
      <Scene choices={choices} edge={edge} label={t.scene} />
      <div className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {t.names.map((name, i) => (
          <fieldset key={i} onFocus={() => setEdge(i)} className="flex flex-wrap gap-x-5">
            <legend className="font-bold">{"ABCD"[i]}. {name}</legend>
            {CHOICES.map((choice, k) => (
              <label key={choice} className="flex min-h-11 cursor-pointer items-center gap-2">
                <input type="radio" name={`${id}-${i}`} checked={choices[i] === choice} className="size-5 accent-ink"
                  onChange={() => { setEdge(i); setChecked(false); setChoices((all) => all.map((old, n) => (n === i ? choice : old))); }} />
                {t.choices[k]}
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" onClick={() => setChecked(true)} className={`${BUTTON} bg-ink text-white`}>{t.check}</button>
        <button type="button" onClick={() => { setChoices(FIRST_TRY); setEdge(0); setChecked(false); }} className={`${BUTTON} bg-white`}>{t.reset}</button>
      </div>
      <output className="mt-4 block font-bold">{checked && (right === ANSWERS.length ? t.allRight : t.score(right))}</output>
      {checked && (
        <ul className="mt-2 text-base">
          {choices.map((choice, i) => (
            <li key={i} data-result={i + 1} className={`border-t border-rule py-2 ${isRight(choices, i) ? "text-soft" : "text-correct"}`}>
              {"ABCD"[i]}. {isRight(choices, i) ? t.good : t.bad} {isBlocked(choices, i) ? t.blocked : t.why[i]![CHOICES.indexOf(choice)]}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
