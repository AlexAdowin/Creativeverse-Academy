import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, dictionaries, isLang } from "@/lib/i18n";
import { fontClasses } from "../fonts";
import "../globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    title: { default: "CreativeVerse Academy", template: "%s | CreativeVerse Academy" },
    description: dictionaries[lang].intro,
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <html lang={lang} className={fontClasses}><body>{children}</body></html>;
}
