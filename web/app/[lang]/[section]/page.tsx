import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ProgressPanel } from "@/components/progress-panel";
import { getLibrary } from "@/lib/content";
import { LANGS, dictionaries, isLang, lessonPath, progressPath, progressSegment } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang, section: progressSegment(lang) }));

export async function generateMetadata({ params }: PageProps<"/[lang]/[section]">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { title: dictionaries[lang].progress } : {};
}

export default async function ProgressPage({ params }: PageProps<"/[lang]/[section]">) {
  const { lang, section } = await params;
  if (!isLang(lang) || section !== progressSegment(lang)) notFound();
  const lessons = getLibrary().lessons.map((l) => ({ id: l.fr.id, title: l[lang].title, href: lessonPath(lang, l.fr.id) }));
  return (
    <PageShell lang={lang} alternates={{ fr: progressPath("fr"), en: progressPath("en") }}>
      <h1 className="mt-6 mb-6 text-5xl">{dictionaries[lang].progress}</h1>
      <ProgressPanel lang={lang} lessons={lessons} />
    </PageShell>
  );
}
