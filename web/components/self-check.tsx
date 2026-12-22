"use client";
import { useState } from "react";
import type { Check } from "@/lib/content";
import { dictionaries, type Lang } from "@/lib/i18n";
import { addCheck, confirmableFrom, levelOf, markPracticed, missed } from "@/lib/progress";
import { saveProgress, useProgress } from "@/lib/progress-store";

type Props = { lang: Lang; id: string; checks: Check[] };
type Outcome = "saved" | "failed" | null;

export function SelfCheck({ lang, id, checks }: Props) {
  const t = dictionaries[lang];
  const progress = useProgress().lessons[id];
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [now, setNow] = useState(Date.now); // refreshed when a check is saved or restarted
  const answered = Object.keys(answers).length;
  const history = progress?.checks ?? [];
  const from = confirmableFrom(progress);
  const confirmed = levelOf(progress) === "selfAssessed";
  const date = (d: Date) => d.toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" });

  const save = () => {
    const at = new Date();
    const values = checks.map((_, i) => answers[i]!);
    setOutcome(saveProgress((p) => addCheck(p, id, values, at)) ? "saved" : "failed");
    setNow(at.getTime());
  };
  const practice = () => { if (!saveProgress((p) => markPracticed(p, id, new Date()))) setOutcome("failed"); };
  const restart = () => { setAnswers({}); setOutcome(null); setNow(Date.now()); };

  return (
    <div>
      <button type="button" className="btn-light" onClick={practice} disabled={!!progress?.practicedAt}>
        {progress?.practicedAt ? `✓ ${t.practicedDone}` : t.practiced}
      </button>
      {from && !confirmed && !outcome && (
        <p className="mt-4 max-w-[66ch] rounded-lg bg-pale p-4">
          {now >= from.getTime() ? t.secondNow : t.secondWait(date(from))}
        </p>
      )}
      <ul className="my-6">
        {checks.map((check, i) => (
          <li key={check.text} className="border-t border-rule py-4">
            <fieldset disabled={outcome !== null} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <legend className="float-left min-w-0 flex-[1_1_20rem]">{check.text}</legend>
              <div className="flex gap-2">
                {[true, false].map((value) => (
                  <label key={String(value)} className="relative cursor-pointer">
                    <input type="radio" name={`${id}-${i}`} checked={answers[i] === value}
                      onChange={() => setAnswers((a) => ({ ...a, [i]: value }))}
                      className="peer absolute inset-0 size-full cursor-pointer opacity-0" />
                    <span className={`block min-w-16 rounded-md border-2 border-control bg-white px-4 py-2 text-center peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${value ? "peer-checked:border-ok peer-checked:bg-ok" : "peer-checked:border-correct peer-checked:bg-correct"}`}>
                      {value ? t.yes : t.no}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <p aria-live="polite" className="text-correct">{answers[i] === false && check.fix}</p>
          </li>
        ))}
      </ul>
      {outcome === null ? (
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" className="btn" onClick={save} disabled={answered < checks.length}>{t.save}</button>
          <span className="text-soft">{t.answered(answered, checks.length)}</span>
        </div>
      ) : (
        <button type="button" className="btn-light" onClick={restart}>{t.again}</button>
      )}
      <p role="status" className={outcome === "failed" ? "mt-4 font-bold text-correct" : "mt-4 font-bold"}>
        {outcome === "failed" ? t.saveFailed : outcome === "saved"
          ? `${t.saved} ${confirmed ? t.confirmed : from ? t.secondWait(date(from)) : t.toFix(missed(history.at(-1)!))}` : ""}
      </p>
      {outcome !== null && history.length > 0 && (
        <div className="mt-4">
          <h3 className="text-xl">{t.history}</h3>
          <ul>{history.map((c) => <li key={c.at}>{lang === "fr" ? `${date(new Date(c.at))} : ` : `${date(new Date(c.at))}: `}{t.toFix(missed(c)).toLowerCase()}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
