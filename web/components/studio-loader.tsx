"use client";
import dynamic from "next/dynamic";
import type { Lang } from "@/lib/i18n";
import type { StudioId } from "@/lib/studio/exercises";

// The studio needs a browser and a lot of memory: it is loaded only on its own pages.
const Studio = dynamic(() => import("./studio"), { ssr: false });

export function StudioLoader({ lang, id }: { lang: Lang; id: StudioId }) {
  return <div className="min-h-[60vh]"><Studio lang={lang} id={id} /></div>;
}
