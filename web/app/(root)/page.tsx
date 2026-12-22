import { dictionaries, homePath } from "@/lib/i18n";

export default function LanguageChoice() {
  return (
    <main className="mx-auto grid max-w-4xl gap-12 px-6 py-20 sm:grid-cols-2">
      <h1 className="text-4xl sm:col-span-2">CreativeVerse Academy</h1>
      {(["fr", "en"] as const).map((lang) => (
        <section key={lang} lang={lang}>
          <p className="mb-6 text-xl">{dictionaries[lang].tagline}</p>
          <a className="btn" href={homePath(lang)}>{lang === "fr" ? "Continuer en français" : "Continue in English"}</a>
        </section>
      ))}
    </main>
  );
}
