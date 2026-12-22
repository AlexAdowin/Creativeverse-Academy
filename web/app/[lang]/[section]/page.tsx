import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ProgressPanel } from "@/components/progress-panel";
import { getLibrary } from "@/lib/content";
import { LANGS, dictionaries, isLang, lessonPath, progressPath, progressSegment, studioPath, studioSegment, type Lang } from "@/lib/i18n";
import { EXERCISES, FREE } from "@/lib/studio/exercises";
import { studioText } from "@/lib/studio/text";

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => [progressSegment(lang), studioSegment(lang)].map((section) => ({ lang, section })));

export async function generateMetadata({ params }: PageProps<"/[lang]/[section]">): Promise<Metadata> {
  const { lang, section } = await params;
  return isLang(lang) ? { title: section === studioSegment(lang) ? studioText[lang].title : dictionaries[lang].progress } : {};
}

function StudioList({ lang }: { lang: Lang }) {
  const t = studioText[lang];
  return (
    <PageShell lang={lang} alternates={{ fr: studioPath("fr"), en: studioPath("en") }}>
      <h1 className="mt-6 mb-6 text-5xl">{t.title}</h1>
      <p className="max-w-[60ch] text-xl">{t.intro}</p>
      <ul className="mt-8 max-w-[52rem]">
        {([...EXERCISES, FREE] as const).map((id) => (
          <li key={id} className="border-t border-rule py-5">
            <h2 className="text-2xl"><Link href={studioPath(lang, id)}>{t.names[id]}</Link></h2>
            <p className="mt-1">{t.about[id]}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[66ch] text-base text-soft">{t.limits}</p>
    </PageShell>
  );
}

export default async function SectionPage({ params }: PageProps<"/[lang]/[section]">) {
  const { lang, section } = await params;
  if (!isLang(lang)) notFound();
  if (section === studioSegment(lang)) return <StudioList lang={lang} />;
  if (section !== progressSegment(lang)) notFound();
  const lessons = getLibrary().lessons.map((l) => ({ id: l.fr.id, title: l[lang].title, href: lessonPath(lang, l.fr.id) }));
  return (
    <PageShell lang={lang} alternates={{ fr: progressPath("fr"), en: progressPath("en") }}>
      <h1 className="mt-6 mb-6 text-5xl">{dictionaries[lang].progress}</h1>
      <ProgressPanel lang={lang} lessons={lessons} />
    </PageShell>
  );
}
