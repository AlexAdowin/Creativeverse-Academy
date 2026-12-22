import Link from "next/link";
import { notFound } from "next/navigation";
import { Interactive } from "@/components/interactive";
import { LessonLevel } from "@/components/lesson-status";
import { PageShell } from "@/components/page-shell";
import { getLibrary } from "@/lib/content";
import { dictionaries, homePath, isLang, lessonPath } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dictionaries[lang];
  const { path, lessons } = getLibrary();
  const first = lessons[0];
  return (
    <PageShell lang={lang} alternates={{ fr: homePath("fr"), en: homePath("en") }}>
      <div className="grid items-center gap-10 pt-6 pb-16 lg:grid-cols-[5fr_6fr]">
        <div>
          <h1 className="text-4xl sm:text-5xl">{t.tagline}</h1>
          <p className="my-6 max-w-[34ch] text-xl">{t.intro}</p>
          {first && <Link className="btn" href={lessonPath(lang, first.fr.id)}>{t.start}</Link>}
        </div>
        <Interactive id="two-point-box" lang={lang} />
      </div>
      <section id="path" className="border-t border-rule pt-14">
        <h2 className="text-4xl">{path.title[lang]}</h2>
        <p className="mt-4 max-w-[60ch]">{t.pathIntro}</p>
        <ol className="mt-10">
          {path.modules.map((module, n) => {
            const ready = lessons.filter((l) => l.fr.module === module.folder);
            return (
              <li key={module.folder} className={`-mx-4 grid grid-cols-[2.5rem_1fr] gap-x-6 border-t border-rule px-4 py-6 md:grid-cols-[3.5rem_1fr_1fr] ${ready.length ? "bg-pale" : ""}`}>
                <span className="font-display text-4xl leading-none font-light text-soft">{n}</span>
                <div>
                  <h3 className="text-2xl">{module.title[lang]}</h3>
                  {ready.length === 0 ? <p className="text-base text-soft">{t.soon}</p> : (
                    <ul>{ready.map((l) => (
                      <li key={l.fr.id} className="mt-2"><Link className="font-bold" href={lessonPath(lang, l.fr.id)}>{l[lang].title}</Link><br /><LessonLevel lang={lang} id={l.fr.id} /></li>
                    ))}</ul>
                  )}
                </div>
                <p className="col-start-2 text-soft md:col-start-3">{module.outcome[lang]}</p>
              </li>
            );
          })}
        </ol>
      </section>
    </PageShell>
  );
}
