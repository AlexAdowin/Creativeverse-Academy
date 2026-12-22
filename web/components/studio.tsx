"use client";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent } from "react";
import type { Lang } from "@/lib/i18n";
import { MAX_LAYERS, StudioDocument, type Refusal } from "@/lib/studio/document";
import { BALL, FIRST_LAYER, isExercise, measure, startingLayers, type Check, type StudioId } from "@/lib/studio/exercises";
import { ellipseBox, HEIGHT, readV, WIDTH, type Ellipse, type Pixels } from "@/lib/studio/paint";
import { loadDrawing, makeSaver } from "@/lib/studio/storage";
import { studioText, TOOLS, type Tool } from "@/lib/studio/text";
import { grayOf, TARGETS } from "@/lib/value-scale";

const BUTTON = "min-h-11 rounded-md border border-control bg-white px-3 text-base font-bold disabled:cursor-not-allowed disabled:border-rule disabled:text-soft disabled:opacity-60 aria-pressed:bg-ink aria-pressed:text-white";
const PANEL = "border-t border-rule pt-3";
const VIEWS = ["fit", "25", "100", "200"] as const;
type View = (typeof VIEWS)[number];
type Paint = { size: number; opacity: number; soft: boolean };
type Fields = Record<keyof Ellipse, string>;
const SHORTCUTS: Record<string, Tool> = { b: "brush", e: "eraser", g: "fill", i: "picker" };
const toFields = (e: Ellipse): Fields => ({ width: String(e.width), height: String(e.height), x: String(e.x), y: String(e.y), turn: String(e.turn) });

function readEllipse(f: Fields): Ellipse | null {
  const read = (text: string) => (text.trim() === "" ? NaN : Number(text.replace(",", ".")));
  const e = { width: read(f.width), height: read(f.height), x: read(f.x), y: read(f.y), turn: read(f.turn) };
  return Object.values(e).every(Number.isFinite) && [e.width, e.height].every((n) => n >= 2 && n <= 3000) && Math.abs(e.x) <= 5000 && Math.abs(e.y) <= 5000 ? e : null;
}

function Slider({ label, unit, value, min, max, onChange }: { label: string; unit: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <label className="flex flex-wrap items-center gap-x-3 text-base">
      <span className="min-w-20 font-bold">{label}</span>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-11 min-w-28 flex-1 cursor-pointer accent-ink" />
      <span className="min-w-14 text-right tabular-nums">{value}{unit}</span>
    </label>
  );
}

export default function Studio({ lang, id }: { lang: Lang; id: StudioId }) {
  const t = studioText[lang];
  const [opened, setOpened] = useState<{ doc: StudioDocument; lost: boolean } | null>(null);
  useEffect(() => {
    let live = true;
    const start = () => new StudioDocument(startingLayers(id), FIRST_LAYER[id]);
    loadDrawing(id).then(
      (saved) => { if (live) setOpened({ doc: saved ? new StudioDocument(saved.layers, saved.active) : start(), lost: false }); },
      () => { if (live) setOpened({ doc: start(), lost: true }); },
    );
    return () => { live = false; };
  }, [id]);
  return opened ? <Workspace lang={lang} id={id} doc={opened.doc} lost={opened.lost} /> : <p role="status">{t.loading}</p>;
}

function Workspace({ lang, id, doc, lost }: { lang: Lang; id: StudioId; doc: StudioDocument; lost: boolean }) {
  const t = studioText[lang];
  const uid = useId();
  const { layers, active, canUndo, canRedo } = useSyncExternalStore(doc.subscribe, doc.getSnapshot);
  const [tool, setTool] = useState<Tool>("brush");
  const [paints, setPaints] = useState<{ brush: Paint; eraser: Paint }>({ brush: { size: 60, opacity: 100, soft: false }, eraser: { size: 60, opacity: 100, soft: false } });
  const [tone, setTone] = useState(25);
  const [tolerance, setTolerance] = useState(10);
  const [fields, setFields] = useState(toFields(BALL));
  const [lineOnly, setLineOnly] = useState(false);
  const [view, setView] = useState<View>("fit");
  const [pen, setPen] = useState({ seen: false, pressure: true });
  const [notice, setNotice] = useState(lost ? t.lost : "");
  const [spoken, setSpoken] = useState("");
  const [status, setStatus] = useState<"saving" | "saved" | "failed" | null>(null);
  const [checks, setChecks] = useState<{ of: string; list: Check[] } | null>(null);

  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGGElement>(null);
  const readout = useRef<HTMLParagraphElement>(null);
  const picture = useRef<{ image: ImageData; context: CanvasRenderingContext2D } | null>(null);
  const waiting = useRef(0);
  const pointer = useRef({ x: WIDTH / 2, y: HEIGHT / 2 });
  const drag = useRef<{ kind: "stroke" } | { kind: "pan"; x: number; y: number; left: number; top: number } | null>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);

  const state = layers.map((l) => `${l.id}.${l.revision}.${l.visible}`).join();
  const ellipse = readEllipse(fields);
  const settings = tool === "eraser" ? paints.eraser : paints.brush;

  /** Bring the screen up to date at the next frame. */
  const refresh = useCallback(() => {
    if (waiting.current) return;
    waiting.current = requestAnimationFrame(() => {
      waiting.current = 0;
      const p = picture.current;
      if (!p) return;
      const r = doc.render(p.image.data as Pixels);
      if (r) p.context.putImageData(p.image, 0, 0, r.left, r.top, r.right - r.left, r.bottom - r.top);
    });
  }, [doc]);
  useEffect(() => {
    const context = canvas.current!.getContext("2d")!;
    picture.current = { image: context.createImageData(WIDTH, HEIGHT), context };
    doc.redraw();
    refresh();
    const stop = doc.subscribe(refresh);
    return () => { stop(); cancelAnimationFrame(waiting.current); waiting.current = 0; picture.current = null; };
  }, [doc, refresh]);

  // Save shortly after each change, and at once when the page is left.
  useEffect(() => {
    const save = makeSaver(id);
    let timer = 0, busy = false, again = false;
    const run = async () => {
      timer = 0;
      if (busy) { again = true; return; }
      busy = true;
      try { do { again = false; await save(doc); } while (again); setStatus("saved"); } catch { setStatus("failed"); }
      busy = false;
    };
    const stop = doc.subscribe(() => { setStatus("saving"); clearTimeout(timer); timer = window.setTimeout(run, 700); });
    const leave = () => { if (document.visibilityState === "hidden" && timer) { clearTimeout(timer); void run(); } };
    document.addEventListener("visibilitychange", leave);
    return () => { stop(); document.removeEventListener("visibilitychange", leave); if (timer) { clearTimeout(timer); void run(); } };
  }, [doc, id]);

  const visibleV = (x: number, y: number) => {
    const p = picture.current;
    if (!p) return 0;
    doc.render(p.image.data as Pixels);
    p.context.putImageData(p.image, 0, 0);
    return Math.round(readV(p.image.data as Pixels, x, y));
  };
  const place = (x: number, y: number) => {
    pointer.current = { x, y };
    ring.current?.setAttribute("transform", `translate(${x} ${y})`);
    const p = picture.current;
    if (readout.current && p) readout.current.textContent = t.at(Math.floor(x), Math.floor(y), Math.round(readV(p.image.data as Pixels, x, y)));
  };
  const say = (refusal: Refusal | null) => setNotice(refusal ? t.refused[refusal] : "");

  /** What a click, a tap or the space bar does, except for the brush and the eraser. */
  const apply = (x: number, y: number) => {
    if (tool === "fill") say(doc.fill(x, y, tone, tolerance));
    else if (tool === "picker") { const v = visibleV(x, y); setTone(v); setNotice(t.at(Math.floor(x), Math.floor(y), v)); }
    else if (tool === "ellipse") setFields((f) => ({ ...f, x: String(Math.round(x)), y: String(Math.round(y)) }));
  };
  const begin = (x: number, y: number, strength: number) => {
    const refusal = doc.beginStroke(x, y, { size: settings.size, opacity: settings.opacity / 100, soft: settings.soft, tone: tool === "eraser" ? "erase" : tone }, strength);
    say(refusal);
    return refusal === null;
  };

  const pointOf = (e: { clientX: number; clientY: number }) => {
    const box = canvas.current!.getBoundingClientRect();
    return { x: ((e.clientX - box.left) * WIDTH) / box.width, y: ((e.clientY - box.top) * HEIGHT) / box.height };
  };
  const strengthOf = (e: { pointerType: string; pressure: number }) => (e.pointerType === "pen" && pen.pressure ? e.pressure : 1);
  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 || !e.isPrimary) return;
    if (e.pointerType === "pen" && !pen.seen) setPen((p) => ({ ...p, seen: true }));
    const { x, y } = pointOf(e);
    if (tool === "hand") {
      const f = frame.current!;
      if (e.pointerType !== "touch") { drag.current = { kind: "pan", x: e.clientX, y: e.clientY, left: f.scrollLeft, top: f.scrollTop }; e.currentTarget.setPointerCapture(e.pointerId); }
      return;
    }
    if (tool === "brush" || tool === "eraser") {
      const from = e.shiftKey ? lastPoint.current : null;
      if (!begin(from?.x ?? x, from?.y ?? y, strengthOf(e))) return;
      if (from) doc.strokeTo(x, y, strengthOf(e));
      drag.current = { kind: "stroke" };
      lastPoint.current = { x, y };
      e.currentTarget.setPointerCapture(e.pointerId);
      refresh();
    } else apply(x, y);
    place(x, y);
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!e.isPrimary) return;
    const d = drag.current;
    if (d?.kind === "pan") { frame.current!.scrollTo(d.left - (e.clientX - d.x), d.top - (e.clientY - d.y)); return; }
    const { x, y } = pointOf(e);
    if (d) {
      const events = e.nativeEvent.getCoalescedEvents?.() ?? [];
      for (const each of events.length ? events : [e.nativeEvent]) { const q = pointOf(each); doc.strokeTo(q.x, q.y, strengthOf(each)); }
      lastPoint.current = { x, y };
      refresh();
    }
    place(x, y);
  };
  const up = () => { if (drag.current?.kind === "stroke") doc.endStroke(); drag.current = null; };

  const keys = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) {
      const key = e.key.toLowerCase();
      if (e.target instanceof HTMLInputElement && e.target.type === "text") return;
      if (key === "z") { e.preventDefault(); if (e.shiftKey) doc.redo(); else doc.undo(); }
      if (key === "y") { e.preventDefault(); doc.redo(); }
      return;
    }
    if (e.target !== canvas.current || e.altKey) return;
    const step = e.shiftKey ? 1 : 10, by = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (by) {
      e.preventDefault();
      const x = Math.min(WIDTH - 1, Math.max(0, Math.round(pointer.current.x) + by[0]!)), y = Math.min(HEIGHT - 1, Math.max(0, Math.round(pointer.current.y) + by[1]!));
      place(x, y);
      setSpoken(readout.current?.textContent ?? "");
    } else if (e.key === " ") {
      e.preventDefault();
      const { x, y } = pointer.current;
      if (tool === "brush" || tool === "eraser") { if (begin(x, y, 1)) { doc.endStroke(); lastPoint.current = { x, y }; } } else apply(x, y);
    } else if (SHORTCUTS[e.key.toLowerCase()]) setTool(SHORTCUTS[e.key.toLowerCase()]!);
  };

  const save = () => {
    visibleV(0, 0);
    canvas.current!.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = `creativeverse-${id}.png`; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    }, "image/png");
  };
  const nameOf = (l: { kind: keyof typeof t.layer; copy: boolean; id: number }) => {
    const same = layers.filter((o) => o.kind === l.kind && o.copy === l.copy);
    return `${t.layer[l.kind]}${same.length > 1 ? ` ${same.findIndex((o) => o.id === l.id) + 1}` : ""}${l.copy ? ` (${t.copy})` : ""}`;
  };
  const current = layers.find((l) => l.id === active)!;
  const setPaint = (change: Partial<Paint>) => setPaints((p) => ({ ...p, [tool]: { ...settings, ...change } }));
  const exercise = isExercise(id) ? t.exercise[id] : null;
  const shown = checks?.of === state ? checks.list : null;
  const box = ellipse && ellipseBox(ellipse, 0);

  return (
    <div onKeyDown={keys} className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr]">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <button type="button" className={BUTTON} disabled={!canUndo} onClick={() => { doc.undo(); setNotice(""); }}>{t.undo}</button>
          <button type="button" className={BUTTON} disabled={!canRedo} onClick={() => doc.redo()}>{t.redo}</button>
          <label className="flex min-h-11 items-center gap-2 text-base font-bold">{t.view}
            <select value={view} onChange={(e) => setView(e.target.value as View)} className="min-h-11 rounded-md border border-control bg-white px-2 font-normal">
              {VIEWS.map((v) => <option key={v} value={v}>{v === "fit" ? t.fit : `${v} %`}</option>)}
            </select>
          </label>
          <button type="button" className={BUTTON} onClick={save}>{t.exportPng}</button>
          <button type="button" className={BUTTON} onClick={() => { doc.replaceAll(startingLayers(id), FIRST_LAYER[id]); setNotice(t.restarted); }}>{t.restart}</button>
        </div>
        <div ref={frame} className="max-h-[78vh] overflow-auto rounded-lg border border-control bg-white">
          <div className="relative" style={{ width: view === "fit" ? "min(100%, 117vh)" : `${18 * Number(view)}px` }}>
            <canvas ref={canvas} width={WIDTH} height={HEIGHT} tabIndex={0} role="application" aria-label={t.canvas} aria-describedby={`${uid}-keys`}
              onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
              className={`block h-auto w-full ${tool === "hand" ? "cursor-grab" : "cursor-crosshair"}`}
              style={{ touchAction: tool === "hand" ? "auto" : "none", imageRendering: view === "200" ? "pixelated" : "auto" }} />
            <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden">
              <g ref={ring} transform={`translate(${WIDTH / 2} ${HEIGHT / 2})`} fill="none">
                {(tool === "brush" || tool === "eraser") && [["#fff", 3], ["#000", 1]].map(([color, width]) => <circle key={color} r={settings.size / 2} stroke={String(color)} strokeWidth={width} vectorEffect="non-scaling-stroke" />)}
                {(tool === "fill" || tool === "picker") && [["#fff", 4], ["#000", 1.5]].map(([color, width]) => <path key={color} d="M-24 0H-6M6 0H24M0 -24V-6M0 6V24" stroke={String(color)} strokeWidth={width} vectorEffect="non-scaling-stroke" />)}
              </g>
              {tool === "ellipse" && ellipse && box && (
                <g fill="none" transform={`rotate(${ellipse.turn} ${ellipse.x} ${ellipse.y})`}>
                  {[["#fff", 4], ["#b3261e", 2]].map(([color, width]) => <ellipse key={color} cx={ellipse.x} cy={ellipse.y} rx={ellipse.width / 2} ry={ellipse.height / 2} stroke={String(color)} strokeWidth={width} strokeDasharray="8 6" vectorEffect="non-scaling-stroke" />)}
                </g>
              )}
            </svg>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap justify-between gap-x-6 text-base">
          <p ref={readout} data-readout className="tabular-nums">{"\u00a0"}</p>
          <p role="status" className={status === "failed" ? "text-correct" : "text-soft"}>{status === "saving" ? t.saving : status === "saved" ? t.saved : status === "failed" ? t.saveFailed : ""}</p>
        </div>
        <p className="sr-only" aria-live="polite">{spoken}</p>
        <p role="status" data-notice className="min-h-8 font-bold">{notice}</p>
        <p id={`${uid}-keys`} className="max-w-[80ch] text-base text-soft">{t.keys}</p>
      </div>

      <div className="grid content-start gap-4 sm:grid-cols-2 lg:row-span-2 lg:grid-cols-1">
        <section aria-label={t.toolsLabel}>
          <h2 className="mb-2 text-xl">{t.toolsLabel}</h2>
          <div className="grid grid-cols-2 gap-2">
            {TOOLS.map((name) => <button key={name} type="button" aria-pressed={tool === name} className={BUTTON} onClick={() => { setTool(name); setNotice(""); }}>{t.tools[name]}</button>)}
          </div>
          <p className="mt-2 text-base text-soft">{t.help[tool]}</p>
          {(tool === "brush" || tool === "eraser") && (
            <>
              <Slider label={t.size} unit=" px" min={2} max={300} value={settings.size} onChange={(size) => setPaint({ size })} />
              <Slider label={t.opacity} unit=" %" min={5} max={100} value={settings.opacity} onChange={(opacity) => setPaint({ opacity })} />
              <label className="flex min-h-11 items-center gap-2 text-base"><input type="checkbox" className="size-5 accent-ink" checked={settings.soft} onChange={(e) => setPaint({ soft: e.target.checked })} />{t.soft}</label>
              {pen.seen && <label className="flex min-h-11 items-center gap-2 text-base"><input type="checkbox" className="size-5 accent-ink" checked={pen.pressure} onChange={(e) => setPen({ seen: true, pressure: e.target.checked })} />{t.pressure}</label>}
            </>
          )}
          {tool === "fill" && <Slider label={t.tolerance} unit="" min={0} max={50} value={tolerance} onChange={setTolerance} />}
          {tool === "ellipse" && (
            <form className="mt-2 grid grid-cols-2 gap-2 text-base" onSubmit={(e) => { e.preventDefault(); if (ellipse) say(doc.ellipse(ellipse, tone, lineOnly ? 4 : 0)); else setNotice(t.ellipse.bad); }}>
              {(["width", "height", "x", "y", "turn"] as const).map((key) => (
                <label key={key} className="flex flex-col justify-end">{t.ellipse[key]}
                  <input type="text" inputMode="decimal" value={fields[key]} onChange={(e) => setFields((f) => ({ ...f, [key]: e.target.value }))} className="min-h-11 w-full rounded-md border border-control bg-white px-2" />
                </label>
              ))}
              <label className="col-span-2 flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 accent-ink" checked={lineOnly} onChange={(e) => setLineOnly(e.target.checked)} />{t.ellipse.line}</label>
              <button type="submit" className={`${BUTTON} col-span-2`}>{t.ellipse.draw}</button>
            </form>
          )}
        </section>

        <section aria-label={t.gray} className={PANEL}>
          <h2 className="mb-2 text-xl">{t.gray}</h2>
          <div className="grid grid-cols-9 overflow-hidden rounded-md border border-control">
            {TARGETS.map((v, i) => (
              <button key={v} type="button" aria-label={t.grayOf(i + 1, v)} aria-pressed={tone === v} onClick={() => setTone(v)}
                className="min-h-11 text-base font-bold aria-pressed:shadow-[inset_0_0_0_3px_#fff,inset_0_0_0_6px_var(--color-link)]" style={{ background: grayOf(v), color: v < 50 ? "#fff" : "#000" }}>{i + 1}</button>
            ))}
          </div>
          <Slider label={t.tone} unit="" min={0} max={100} value={tone} onChange={setTone} />
          <div aria-hidden="true" className="h-6 rounded border border-control" style={{ background: grayOf(tone) }} />
        </section>

        <section aria-label={t.layers} className={PANEL}>
          <h2 className="mb-2 text-xl">{t.layers}</h2>
          <fieldset>
            <legend className="sr-only">{t.active}</legend>
            <ul>
              {layers.toReversed().map((l) => (
                <li key={l.id}>
                  <label className={`flex min-h-11 cursor-pointer items-center gap-2 rounded px-2 text-base ${l.id === active ? "bg-pale font-bold" : ""} ${l.visible ? "" : "text-soft line-through"}`}>
                    <input type="radio" name={`${uid}-layer`} className="size-5 accent-ink" checked={l.id === active} onChange={() => { doc.select(l.id); setNotice(""); }} />{nameOf(l)}
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
          <div className="mt-1 text-base">
            <label className="flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 accent-ink" checked={current.visible} onChange={(e) => doc.show(active, e.target.checked)} />{t.visible}</label>
            <label className="flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 accent-ink" checked={current.locked} onChange={(e) => doc.lock(active, e.target.checked)} />{t.locked}</label>
          </div>
          <div className="mt-1 flex flex-wrap gap-2">
            <button type="button" className={BUTTON} disabled={layers.length >= MAX_LAYERS} onClick={() => doc.add()}>{t.add}</button>
            <button type="button" className={BUTTON} disabled={layers.length >= MAX_LAYERS} onClick={() => doc.duplicate()}>{t.duplicate}</button>
            <button type="button" className={BUTTON} disabled={layers.length === 1} onClick={() => doc.remove()}>{t.remove}</button>
          </div>
        </section>
      </div>

      {exercise && isExercise(id) && (
        <div className="grid content-start gap-x-10 gap-y-6 md:grid-cols-2">
          <section aria-label={t.steps}>
            <h2 className="mb-2 text-2xl">{t.steps}</h2>
            <ol className="list-decimal pl-6">{exercise.steps.map((s) => <li key={s} className="mb-2">{s}</li>)}</ol>
          </section>
          <section aria-label={t.check}>
            <button type="button" className="btn" onClick={() => setChecks({ of: state, list: measure(id, doc.layers) })}>{t.check}</button>
            <p className="mt-3 text-base text-soft">{t.checkNote}</p>
            <output className="mt-3 block font-bold">{shown && t.result(shown.filter((c) => c.ok).length, shown.length)}</output>
            {shown && (
              <ul className="mt-2 text-base">
                {shown.map(({ name, ok, value }) => {
                  const text = exercise.checks[name]!;
                  return (
                    <li key={name} data-check={name} data-ok={ok} className="border-t border-rule py-2">
                      <span className={`font-bold ${ok ? "text-ok" : "text-correct"}`}>{ok ? t.yes : t.no}</span> {text.ask} {text.found(value)}
                      {!ok && <><br />{text.fix}</>}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
