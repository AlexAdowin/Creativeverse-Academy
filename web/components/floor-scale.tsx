"use client";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { EYE, HORIZON, INITIAL, OTHER, PERSON, VIEW, figures, heightOf, moveTo, tilePoints } from "@/lib/floor-scale";
import { dictionaries, type Lang } from "@/lib/i18n";

const STEP: Record<string, [number, number]> = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] };

/** Standing person drawn in centimetres, feet at the origin. */
function Person({ x, foot, eye, fill }: { x: number; foot: number; eye: number; fill: string }) {
  const k = heightOf(foot, eye) / PERSON;
  return (
    <g transform={`translate(${x} ${foot}) scale(${k})`} fill={fill} stroke="var(--color-ink)" strokeWidth={3} strokeLinejoin="round">
      <path vectorEffect="non-scaling-stroke" d="M-14 0L-21 -95L-25 -140H25L21 -95L14 0Z" />
      <ellipse vectorEffect="non-scaling-stroke" cy={-157} rx={11} ry={13} />
    </g>
  );
}

export default function FloorScale({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].floor;
  const svg = useRef<SVGSVGElement>(null);
  const [state, setState] = useState(INITIAL);
  const { x, foot, eye } = state;
  const { distance, height } = figures(state);

  const drag = (e: PointerEvent<SVGGElement>) => {
    const matrix = svg.current?.getScreenCTM();
    if (!matrix || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    setState((s) => moveTo(s, p.x, p.y));
  };
  const press = (e: KeyboardEvent) => {
    const step = STEP[e.key];
    if (!step) return;
    e.preventDefault();
    setState((s) => moveTo(s, s.x + step[0], s.foot + step[1]));
  };
  const near = <Person x={x} foot={foot} eye={eye} fill="var(--color-construct)" />;
  const other = <Person {...OTHER} eye={eye} fill="var(--color-pale)" />;

  return (
    <figure className="my-6">
      <svg ref={svg} viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} role="group" aria-label={t.label}
        className="block h-auto w-full rounded-lg border border-rule bg-white">
        <g stroke="var(--color-rule)" strokeWidth={1.5}>
          {tilePoints(eye).flatMap((p) => [0, VIEW.width].map((v) => <line key={`${p}-${v}`} x1={p} y1={VIEW.height} x2={v} y2={HORIZON} />))}
        </g>
        <line x1={0} x2={VIEW.width} y1={HORIZON} y2={HORIZON} stroke="var(--color-link)" strokeWidth={2} />
        {foot < OTHER.foot ? <>{near}{other}</> : <>{other}{near}</>}
        <line x1={x} x2={x} y1={foot} y2={HORIZON} stroke="var(--color-correct)" strokeWidth={2.5} strokeDasharray="7 5" />
        <g role="button" tabIndex={0} aria-label={t.move} data-handle="foot" transform={`translate(${x} ${foot})`}
          className="group cursor-grab touch-none outline-none active:cursor-grabbing"
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag} onKeyDown={press}>
          <circle r={26} fill="transparent" />
          <circle r={13} strokeWidth={1.5} className="fill-construct stroke-link group-focus-visible:stroke-ink group-focus-visible:stroke-4" />
          <circle r={4} className="fill-ink" />
        </g>
      </svg>
      <figcaption className="mt-3 text-base text-soft">
        <label className="flex flex-wrap items-center gap-x-4 gap-y-1 font-bold text-ink">
          {t.eye(eye)}
          <input type="range" min={EYE.min} max={EYE.max} step={10} value={eye} aria-valuetext={`${eye} cm`}
            onChange={(e) => setState((s) => ({ ...s, eye: Number(e.target.value) }))} className="h-11 min-w-48 flex-1 cursor-pointer accent-ink" />
        </label>
        <output className="block text-lg font-bold text-ink">{t.result(distance, PERSON, eye, height)}</output>
        {t.help}
      </figcaption>
    </figure>
  );
}
