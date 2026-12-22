"use client";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { CENTER, HALF_WIDTH, INITIAL, VIEW, arc, limits, moreOpen, moveTo, visibleFace, type Handle } from "@/lib/cylinder";
import { dictionaries, type Lang } from "@/lib/i18n";

const SHOWN = { stroke: "var(--color-ink)", strokeWidth: 4 };
const HIDDEN = { stroke: "var(--color-correct)", strokeWidth: 2, strokeDasharray: "6 6" };

export default function Cylinder({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].cylinder;
  const svg = useRef<SVGSVGElement>(null);
  const [state, setState] = useState(INITIAL);
  const { horizon, top, base } = state;
  const face = visibleFace(state);
  const range = limits(state);

  const drag = (key: Handle) => (e: PointerEvent<SVGGElement>) => {
    const matrix = svg.current?.getScreenCTM();
    if (!matrix || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    setState((s) => moveTo(s, key, y));
  };
  const press = (key: Handle) => (e: KeyboardEvent) => {
    const step = { ArrowUp: -8, ArrowRight: -8, ArrowDown: 8, ArrowLeft: 8, Home: 1000, End: -1000 }[e.key];
    if (!step) return;
    e.preventDefault();
    setState((s) => moveTo(s, key, s[key] + step));
  };
  // Screen readers hear a height: 0 at the bottom of the drawing.
  const height = (y: number) => Math.round(VIEW.height - y);

  return (
    <figure className="my-4">
      <svg ref={svg} viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} role="group" aria-label={t.label}
        className="block h-auto w-full rounded-lg border border-rule bg-white">
        <line x1={0} x2={VIEW.width} y1={horizon} y2={horizon} stroke="var(--color-link)" strokeWidth={2} />
        <g fill="none" strokeLinecap="round">
          <path d={arc(top, horizon, "back")} {...(face === "top" ? SHOWN : HIDDEN)} />
          <path d={arc(base, horizon, "back")} {...(face === "under" ? SHOWN : HIDDEN)} />
          <path d={arc(top, horizon, "front")} {...SHOWN} />
          <path d={arc(base, horizon, "front")} {...SHOWN} />
          {[-1, 1].map((side) => (
            <line key={side} x1={CENTER + side * HALF_WIDTH} x2={CENTER + side * HALF_WIDTH} y1={top} y2={base} {...SHOWN} />
          ))}
        </g>
        {([["horizon", 60], ["top", CENTER], ["base", CENTER]] as const).map(([key, x]) => (
          <g key={key} role="slider" tabIndex={0} aria-orientation="vertical" aria-label={t[key]} data-handle={key}
            aria-valuemin={height(range[key][1])} aria-valuemax={height(range[key][0])} aria-valuenow={height(state[key])}
            transform={`translate(${x} ${state[key]})`}
            className="group cursor-ns-resize touch-none outline-none"
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag(key)} onKeyDown={press(key)}>
            <circle r={26} fill="transparent" />
            <circle r={13} strokeWidth={1.5} className="fill-construct stroke-link group-focus-visible:stroke-ink group-focus-visible:stroke-4" />
            <circle r={4} className="fill-ink" />
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-base text-soft">
        <output className="block text-lg font-bold text-ink">{t.faces[face]} {t.open[moreOpen(state)]}</output>
        {t.help}
      </figcaption>
    </figure>
  );
}
