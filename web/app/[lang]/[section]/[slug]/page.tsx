import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Interactive } from "@/components/interactive";
import { MarkOpened, Prerequisites } from "@/components/lesson-status";
import { Markdown } from "@/components/markdown";
import { PageShell } from "@/components/page-shell";
import { SelfCheck } from "@/components/self-check";
import { getLibrary } from "@/lib/content";
import { LANGS, dictionaries, homePath, isLang, lessonPath, lessonsSegment } from "@/lib/i18n";

type Props = PageProps<"/[lang]/[section]/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () =>
  LANGS.flatMap((lang) => getLibrary().lessons.map((l) => ({ lang, section: lessonsSegment(lang), slug: l.fr.id })));

async function find(params: Props["params"]) {
  const { lang, section, slug } = await params;
  if (!isLang(lang) || section !== lessonsSegment(lang)) notFound();
  const library = getLibrary();
  const lesson = library.lessons.find((l) => l.fr.id === slug)?.[lang];
  if (!lesson) notFound();
  return { lang, library, lesson };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lesson } = await find(params);
  return { title: lesson.title, alternates: { languages: { fr: lessonPath("fr", lesson.id), en: lessonPath("en", lesson.id) } } };
}

export default async function LessonPage({ params }: Props) {
  const { lang, library, lesson } = await find(params);
  const t = dictionaries[lang];
  const learningModule = library.path.modules.find((m) => m.folder === lesson.module)!;
  const prerequisites = lesson.prerequisites.map((c) => {
    const id = library.lessons.find((l) => l.fr.competency === c)?.fr.id;
    return { title: library.path.competencies[c]![lang], ...(id && { lesson: { id, href: lessonPath(lang, id) } }) };
  });
  return (
    <PageShell lang={lang} alternates={{ fr: lessonPath("fr", lesson.id), en: lessonPath("en", lesson.id) }}>
      <MarkOpened id={lesson.id} />
      <div className="max-w-[52rem] py-8">
        <Link href={`${homePath(lang)}#path`}>{learningModule.title[lang]}</Link>
        <h1 className="mt-4 mb-6 text-4xl sm:text-5xl">{lesson.title}</h1>
        <div className="text-xl"><Markdown nodes={lesson.intro} figures={lesson.figures} /></div>
        <Prerequisites lang={lang} items={prerequisites} />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label={t.inLesson} className="self-start text-base lg:sticky lg:top-6">
          <ol className="border-l-2 border-construct">
            {lesson.sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="block py-1.5 pl-4 text-ink no-underline hover:bg-pale">{s.title}</a></li>
            ))}
          </ol>
        </nav>
        <div>
          {lesson.sections.map((section) => (
            <section key={section.id} className="mb-14">
              <h2 id={section.id} className="mb-4 text-3xl">{section.title}</h2>
              {section.blocks.map((block, i) =>
                block.type === "markdown" ? <Markdown key={i} nodes={block.nodes} figures={lesson.figures} />
                : block.type === "interactive" ? <Interactive key={i} id={block.id} lang={lang} />
                : <SelfCheck key={i} lang={lang} id={lesson.id} checks={block.checks} />)}
            </section>
          ))}
          <p className="text-base text-soft">{t.reviewed}</p>
        </div>
      </div>
    </PageShell>
  );
}
