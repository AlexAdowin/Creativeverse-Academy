"use client";
import { useEffect, useRef, useState } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import { CENTER, FIRST, HEIGHT, RADIUS, VIEW, castShadow, formShadow, labels, lightVector, shade, shadowLength, sideOf, terminator, type Point } from "@/lib/sphere-light";

const place = ([x, y]: Point): Point => [CENTER[0] + x * RADIUS, CENTER[1] + y * RADIUS];
const path = (points: Point[]) => `M${points.map((p) => place(p).map((v) => v.toFixed(1)).join(" ")).join("L")}`;

export default function SphereLight({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].sphere;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [light, setLight] = useState(FIRST);
  const [zones, setZones] = useState(false);
  const l = lightVector(light);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    const vector = lightVector(light), image = context.createImageData(VIEW.width, VIEW.height);
    for (let row = 0, i = 0; row < VIEW.height; row++) for (let column = 0; column < VIEW.width; column++, i += 4) {
      const level = Math.round(255 * shade((column + 0.5 - CENTER[0]) / RADIUS, (row + 0.5 - CENTER[1]) / RADIUS, vector));
      image.data[i] = image.data[i + 1] = image.data[i + 2] = level;
      image.data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
  }, [light]);

  const summary = `${t.sides[sideOf(l)]} ${t.length(shadowLength(light.height).toLocaleString(lang, { maximumFractionDigits: 1 }))}`;
  return (
    <figure className="my-6">
      <div className="relative overflow-hidden rounded-lg border border-rule">
        <canvas ref={canvas} width={VIEW.width} height={VIEW.height} role="img" aria-label={t.label} className="block h-auto w-full" />
        {zones && (
          <svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} className="absolute inset-0 size-full" aria-hidden="true" data-zones>
            <defs>
              <mask id="outside-ball"><rect width={VIEW.width} height={VIEW.height} fill="#fff" /><circle cx={CENTER[0]} cy={CENTER[1]} r={RADIUS} fill="#000" /></mask>
            </defs>
            <path d={`${path(castShadow(light))}Z`} mask="url(#outside-ball)" fill="none" stroke="#7fd4f5" strokeWidth={4} />
            <path d={`${path(formShadow(l))}Z`} fill="none" stroke="#7fd4f5" strokeWidth={3} />
            <path d={path(terminator(l))} fill="none" stroke="#ff8a75" strokeWidth={5} />
            {labels(light).map(({ name, at }) => {
              const [x, y] = place(at);
              return <g key={name}><circle cx={x} cy={y} r={15} fill="#fff" stroke="var(--color-ink)" strokeWidth={1.5} /><text x={x} y={y + 7} fontSize={20} fontWeight={700} textAnchor="middle" fill="var(--color-ink)">{name}</text></g>;
            })}
          </svg>
        )}
      </div>
      <figcaption className="mt-3 text-base text-soft">
        {([["turn", -180, 180, 5], ["height", HEIGHT.min, HEIGHT.max, 5]] as const).map(([key, min, max, by]) => (
          <label key={key} className="flex flex-wrap items-center gap-x-4 gap-y-1 font-bold text-ink">
            <span className="min-w-44">{t[key]}</span>
            <input type="range" min={min} max={max} step={by} value={light[key]} aria-valuetext={`${light[key]}°`} data-light={key}
              onChange={(e) => setLight((old) => ({ ...old, [key]: Number(e.target.value) }))} className="h-11 min-w-48 flex-1 cursor-pointer accent-ink" />
          </label>
        ))}
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-bold text-ink">
          <input type="checkbox" checked={zones} onChange={(e) => setZones(e.target.checked)} className="size-5 accent-ink" />
          {t.show}
        </label>
        {zones && <p className="text-ink">{t.legend}</p>}
        <output className="mt-1 block text-lg font-bold text-ink">{summary}</output>
        {t.help}
      </figcaption>
    </figure>
  );
}
