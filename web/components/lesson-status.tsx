"use client";
import Link from "next/link";
import { useEffect } from "react";
import { dictionaries, type Lang } from "@/lib/i18n";
import { levelOf, openLesson } from "@/lib/progress";
import { saveProgress, useProgress } from "@/lib/progress-store";

export function LessonLevel({ lang, id }: { lang: Lang; id: string }) {
  const level = levelOf(useProgress().lessons[id]);
  return <span className="text-base text-soft">{dictionaries[lang].levels[level]}</span>;
}

export function MarkOpened({ id }: { id: string }) {
  useEffect(() => { saveProgress((p) => openLesson(p, id, new Date())); }, [id]);
  return null;
}

export type Prerequisite = { title: string; lesson?: { id: string; href: string } };

export function Prerequisites({ lang, items }: { lang: Lang; items: Prerequisite[] }) {
  const t = dictionaries[lang];
  const { lessons } = useProgress();
  if (items.length === 0) return null;
  return (
    <div className="mt-6 text-base">
      <p className="font-bold">{t.prerequisites}</p>
      <ul>
        {items.map(({ title, lesson }) => (
          <li key={title}>
            {lesson ? <Link href={lesson.href}>{title}</Link> : title}{" "}
            <span className="text-soft">({!lesson ? t.soon.toLowerCase() : lessons[lesson.id]?.practicedAt ? t.prerequisiteDone : t.prerequisiteTodo})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
