"use client";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import { INITIAL, VIEW, buildBox, moveHandle, type Point } from "@/lib/two-point-box";

const STEP: Record<string, [number, number]> = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] };
const STYLE = {
  near: { stroke: "var(--color-ink)", strokeWidth: 4.5 },
  edge: { stroke: "var(--color-ink)", strokeWidth: 3 },
  guide: { stroke: "#6fc3da", strokeWidth: 1.6 },
  hidden: { stroke: "var(--color-correct)", strokeWidth: 1.8, strokeDasharray: "5 5" },
  horizon: { stroke: "var(--color-link)", strokeWidth: 2 },
};
const Line = ({ p, q, kind }: { p: Point; q: Point; kind: keyof typeof STYLE }) => (
  <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} strokeLinecap="round" {...STYLE[kind]} />
);

export default function TwoPointBox({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].box;
  const svg = useRef<SVGSVGElement>(null);
  const [state, setState] = useState(INITIAL);
  const b = buildBox(state);
  const topKind = b.visible === "top" ? "edge" : "hidden", baseKind = b.visible === "under" ? "edge" : "hidden";

  const handles = [
    { key: "v1", at: b.V1, label: t.v1, tag: "V1" },
    { key: "v2", at: b.V2, label: t.v2, tag: "V2" },
    { key: "edge", at: [state.x, state.y] as Point, label: t.edge, tag: "" },
  ] as const;

  const drag = (key: "v1" | "v2" | "edge") => (e: PointerEvent<SVGGElement>) => {
    const matrix = svg.current?.getScreenCTM();
    if (!matrix || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    setState((s) => moveHandle(s, key, p.x, p.y));
  };
  const press = (key: "v1" | "v2" | "edge") => (e: KeyboardEvent) => {
    const step = STEP[e.key];
    if (!step) return;
    e.preventDefault();
    setState((s) => {
      const [x, y] = key === "edge" ? [s.x, s.y] : [s[key], s.horizon];
      return moveHandle(s, key, x + step[0], y + step[1]);
    });
  };

  return (
    <figure className="my-4">
      <svg ref={svg} viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} role="group" aria-label={t.label}
        className="block h-auto w-full rounded-lg border border-rule bg-white">
        <Line p={[0, state.horizon]} q={[VIEW.width, state.horizon]} kind="horizon" />
        {([[b.A, b.V1], [b.B, b.V1], [b.A, b.V2], [b.B, b.V2], [b.C, b.V2], [b.E, b.V1], [b.D, b.V2], [b.F, b.V1]] as const)
          .map(([p, q], i) => <Line key={i} p={p} q={q} kind="guide" />)}
        <Line p={b.C} q={b.G} kind={topKind} /><Line p={b.E} q={b.G} kind={topKind} />
        <Line p={b.D} q={b.J} kind={baseKind} /><Line p={b.F} q={b.J} kind={baseKind} />
        <Line p={b.G} q={b.J} kind="hidden" />
        {([[b.A, b.C], [b.B, b.D], [b.A, b.E], [b.B, b.F], [b.C, b.D], [b.E, b.F]] as const)
          .map(([p, q], i) => <Line key={i} p={p} q={q} kind="edge" />)}
        <Line p={b.A} q={b.B} kind="near" />
        {handles.map(({ key, at, label, tag }) => (
          <g key={key} role="button" tabIndex={0} aria-label={label} data-handle={key} transform={`translate(${at[0]} ${at[1]})`}
            className="group cursor-grab touch-none outline-none active:cursor-grabbing"
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag(key)} onKeyDown={press(key)}>
            <circle r={24} fill="transparent" />
            <circle r={13} strokeWidth={1.5} className="fill-construct stroke-link group-focus-visible:stroke-ink group-focus-visible:stroke-4" />
            <circle r={4} className="fill-ink" />
            {tag && <text y={-22} textAnchor="middle" fontSize={17} className="fill-ink">{tag}</text>}
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-base text-soft">
        <output className="block text-lg font-bold text-ink">{t[b.visible]}</output>
        {t.help}
      </figcaption>
    </figure>
  );
}
