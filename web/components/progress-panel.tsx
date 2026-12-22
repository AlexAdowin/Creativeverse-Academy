"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import { levelOf, mergeProgress, parseProgress } from "@/lib/progress";
import { clearProgress, saveProgress, useProgress } from "@/lib/progress-store";

type Props = { lang: Lang; lessons: { id: string; title: string; href: string }[] };

export function ProgressPanel({ lang, lessons }: Props) {
  const t = dictionaries[lang];
  const progress = useProgress();
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const started = lessons.filter((l) => progress.lessons[l.id]);

  const exportFile = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `creativeverse-${new Date().toISOString().slice(0, 10)}.json` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const importFile = async (file: File | undefined) => {
    if (!file) return;
    const other = file.size < 2_000_000 ? parseProgress(await file.text()) : null;
    setMessage(!other ? t.importBad : saveProgress((p) => mergeProgress(p, other)) ? t.importOk : t.saveFailed);
    if (input.current) input.current.value = "";
  };

  return (
    <>
      <p className="max-w-[66ch]">{t.levelHelp}</p>
      {started.length === 0 ? <p className="my-8 font-bold">{t.progressEmpty}</p> : (
        <ul className="my-8">
          {started.map((l) => (
            <li key={l.id} className="flex flex-wrap justify-between gap-x-6 border-t border-rule py-4">
              <Link href={l.href} className="font-bold">{l.title}</Link>
              <span>{t.levels[levelOf(progress.lessons[l.id])]}</span>
            </li>
          ))}
        </ul>
      )}
      <h2 className="mt-12 text-3xl">{t.transferTitle}</h2>
      <p className="my-4 max-w-[66ch]">{t.transferIntro}</p>
      <div className="flex flex-wrap gap-4">
        <button type="button" className="btn" onClick={exportFile} disabled={Object.keys(progress.lessons).length === 0}>{t.exportLabel}</button>
        <button type="button" className="btn-light" onClick={() => input.current?.click()}>{t.importLabel}</button>
        <input ref={input} type="file" accept="application/json,.json" aria-label={t.importLabel} tabIndex={-1} className="hidden"
          onChange={(e) => void importFile(e.target.files?.[0])} />
      </div>
      <p role="status" className="mt-4 min-h-7 font-bold">{message}</p>
      {Object.keys(progress.lessons).length > 0 && (
        <button type="button" className="mt-8 py-2 text-correct underline underline-offset-4"
          onClick={() => { if (window.confirm(t.clearConfirm)) setMessage(clearProgress() ? "" : t.saveFailed); }}>{t.clear}</button>
      )}
    </>
  );
}
