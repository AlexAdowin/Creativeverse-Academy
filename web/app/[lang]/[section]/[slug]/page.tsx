import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Interactive } from "@/components/interactive";
import { MarkOpened, Prerequisites } from "@/components/lesson-status";
import { Markdown } from "@/components/markdown";
import { PageShell } from "@/components/page-shell";
import { SelfCheck } from "@/components/self-check";
import { StudioLoader } from "@/components/studio-loader";
import { getLibrary } from "@/lib/content";
import { LANGS, dictionaries, homePath, isLang, lessonPath, lessonsSegment, studioPath, studioSegment, type Lang } from "@/lib/i18n";
import { EXERCISES, FREE, isExercise, type StudioId } from "@/lib/studio/exercises";
import { studioText } from "@/lib/studio/text";

type Props = PageProps<"/[lang]/[section]/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () =>
  LANGS.flatMap((lang) => [
    ...getLibrary().lessons.map((l) => ({ lang, section: lessonsSegment(lang), slug: l.fr.id })),
    ...[...EXERCISES, FREE].map((slug) => ({ lang, section: studioSegment(lang), slug })),
  ]);

/** The exercise when the address is one of the studio, or null for a lesson. */
async function findStudio(params: Props["params"]): Promise<{ lang: Lang; id: StudioId } | null> {
  const { lang, section, slug } = await params;
  return isLang(lang) && section === studioSegment(lang) && (isExercise(slug) || slug === FREE) ? { lang, id: slug } : null;
}

function StudioPage({ lang, id }: { lang: Lang; id: StudioId }) {
  const t = studioText[lang];
  return (
    <PageShell lang={lang} alternates={{ fr: studioPath("fr", id), en: studioPath("en", id) }}>
      <Link href={studioPath(lang)}>{t.title}</Link>
      <h1 className="mt-2 mb-3 text-4xl">{t.names[id]}</h1>
      <p className="mb-5 max-w-[66ch]">{t.about[id]} {id !== FREE && <Link href={lessonPath(lang, id)}>{t.backToLesson}</Link>}</p>
      <StudioLoader lang={lang} id={id} />
    </PageShell>
  );
}

async function find(params: Props["params"]) {
  const { lang, section, slug } = await params;
  if (!isLang(lang) || section !== lessonsSegment(lang)) notFound();
  const library = getLibrary();
  const lesson = library.lessons.find((l) => l.fr.id === slug)?.[lang];
  if (!lesson) notFound();
  return { lang, library, lesson };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const studio = await findStudio(params);
  if (studio) return { title: `${studioText[studio.lang].title} : ${studioText[studio.lang].names[studio.id]}` };
  const { lesson } = await find(params);
  return { title: lesson.title, alternates: { languages: { fr: lessonPath("fr", lesson.id), en: lessonPath("en", lesson.id) } } };
}

export default async function SlugPage({ params }: Props) {
  const studio = await findStudio(params);
  if (studio) return <StudioPage {...studio} />;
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
          {lesson.sections.map((section, i) => (
            <section key={section.id} className="mb-14">
              <h2 id={section.id} className="mb-4 text-3xl">{section.title}</h2>
              {isExercise(lesson.id) && lesson.sections[i + 1]?.blocks.some((b) => b.type === "checks") && (
                <p className="mb-6"><Link className="btn" href={studioPath(lang, lesson.id)}>{studioText[lang].fromLesson}</Link></p>
              )}
              {section.blocks.map((block, k) =>
                block.type === "markdown" ? <Markdown key={k} nodes={block.nodes} figures={lesson.figures} />
                : block.type === "interactive" ? <Interactive key={k} id={block.id} lang={lang} />
                : <SelfCheck key={k} lang={lang} id={lesson.id} checks={block.checks} />)}
            </section>
          ))}
          <p className="text-base text-soft">{t.reviewed}</p>
        </div>
      </div>
    </PageShell>
  );
}
