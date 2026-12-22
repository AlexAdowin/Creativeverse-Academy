export const CONFIRM_AFTER_DAYS = 3;
const DAY = 86_400_000;

export type CheckRecord = { at: string; answers: boolean[] };
export type LessonProgress = { openedAt: string; practicedAt?: string; checks: CheckRecord[] };
export type Progress = { version: 1; lessons: Record<string, LessonProgress> };
export type Level = "none" | "discovered" | "practiced" | "selfAssessed";

export const EMPTY: Progress = { version: 1, lessons: {} };

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isDate = (v: unknown): v is string => typeof v === "string" && !Number.isNaN(Date.parse(v));

/** Returns null when the text is not a valid progress file. Unknown fields are dropped. */
export function parseProgress(text: string): Progress | null {
  let data: unknown;
  try { data = JSON.parse(text); } catch { return null; }
  if (!isObject(data) || data.version !== 1 || !isObject(data.lessons)) return null;
  const lessons: [string, LessonProgress][] = [];
  for (const [id, value] of Object.entries(data.lessons)) {
    if (!/^[a-z0-9-]{1,80}$/.test(id) || !isObject(value) || !isDate(value.openedAt) || !Array.isArray(value.checks)) return null;
    if (value.practicedAt !== undefined && !isDate(value.practicedAt)) return null;
    const checks: CheckRecord[] = [];
    for (const check of value.checks as unknown[]) {
      if (!isObject(check) || !isDate(check.at) || !Array.isArray(check.answers) || check.answers.length === 0) return null;
      if (!check.answers.every((a) => typeof a === "boolean")) return null;
      checks.push({ at: check.at, answers: check.answers });
    }
    lessons.push([id, { openedAt: value.openedAt, ...(value.practicedAt && { practicedAt: value.practicedAt }), checks }]);
  }
  return { version: 1, lessons: Object.fromEntries(lessons) };
}

const time = (iso: string) => Date.parse(iso);
const earliest = (a?: string, b?: string) => (!a ? b : !b ? a : time(a) <= time(b) ? a : b);

export function mergeProgress(a: Progress, b: Progress): Progress {
  const lessons = { ...a.lessons };
  for (const [id, other] of Object.entries(b.lessons)) {
    const mine = lessons[id];
    if (!mine) { lessons[id] = other; continue; }
    const byDate = new Map([...mine.checks, ...other.checks].map((c) => [c.at, c]));
    const practicedAt = earliest(mine.practicedAt, other.practicedAt);
    lessons[id] = {
      openedAt: earliest(mine.openedAt, other.openedAt)!,
      ...(practicedAt && { practicedAt }),
      checks: [...byDate.values()].sort((x, y) => time(x.at) - time(y.at)),
    };
  }
  return { version: 1, lessons };
}

const update = (p: Progress, id: string, now: Date, change: (l: LessonProgress) => LessonProgress): Progress => ({
  version: 1,
  lessons: { ...p.lessons, [id]: change(p.lessons[id] ?? { openedAt: now.toISOString(), checks: [] }) },
});
export const openLesson = (p: Progress, id: string, now: Date) => (p.lessons[id] ? p : update(p, id, now, (l) => l));
export const markPracticed = (p: Progress, id: string, now: Date) =>
  update(p, id, now, (l) => (l.practicedAt ? l : { ...l, practicedAt: now.toISOString() }));
/** Checking one's work implies that the exercise was done. */
export const addCheck = (p: Progress, id: string, answers: boolean[], now: Date) =>
  update(markPracticed(p, id, now), id, now, (l) => ({ ...l, checks: [...l.checks, { at: now.toISOString(), answers }] }));

export const missed = (check: CheckRecord) => check.answers.filter((a) => !a).length;

/** First day on which a new complete check confirms the skill, or null without a complete latest check. */
export function confirmableFrom(lesson: LessonProgress | undefined): Date | null {
  const last = lesson?.checks.at(-1);
  if (!lesson || !last || missed(last) > 0) return null;
  const first = lesson.checks.find((c) => missed(c) === 0)!;
  return new Date(time(first.at) + CONFIRM_AFTER_DAYS * DAY);
}

export function levelOf(lesson: LessonProgress | undefined): Level {
  if (!lesson) return "none";
  const from = confirmableFrom(lesson);
  if (from && time(lesson.checks.at(-1)!.at) >= from.getTime()) return "selfAssessed";
  return lesson.practicedAt ? "practiced" : "discovered";
}
