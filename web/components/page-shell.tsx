import Link from "next/link";
import type { ReactNode } from "react";
import { dictionaries, homePath, progressPath, studioPath, type Lang } from "@/lib/i18n";

type Props = { lang: Lang; alternates: Record<Lang, string>; children: ReactNode };

export function PageShell({ lang, alternates, children }: Props) {
  const t = dictionaries[lang];
  return (
    <div className="mx-auto max-w-[76rem] px-6">
      <a href="#main" className="sr-only bg-white p-3 focus:not-sr-only">{t.skip}</a>
      <header className="flex flex-wrap items-center gap-x-8 gap-y-2 py-6">
        <Link href={homePath(lang)} className="font-display text-xl font-bold text-ink no-underline">CreativeVerse Academy</Link>
        <nav aria-label={t.mainNav} className="flex flex-wrap items-center gap-x-6 sm:ml-auto">
          <Link href={`${homePath(lang)}#path`} className="py-2 text-ink">{t.path}</Link>
          <Link href={studioPath(lang)} className="py-2 text-ink">{t.studio}</Link>
          <Link href={progressPath(lang)} className="py-2 text-ink">{t.progress}</Link>
          <span className="flex gap-3">
            {(["fr", "en"] as const).map((l) => (
              // Plain link: each language has its own document language.
              <a key={l} href={alternates[l]} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}
                className="px-1 py-2 text-soft no-underline aria-[current]:border-b-4 aria-[current]:border-construct aria-[current]:font-bold aria-[current]:text-ink">
                {l === "fr" ? "Français" : "English"}
              </a>
            ))}
          </span>
        </nav>
      </header>
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <footer className="mt-16 border-t border-rule py-8 text-base text-soft">
        <p>{t.noDiploma} {t.storageNote}</p>
      </footer>
    </div>
  );
}
