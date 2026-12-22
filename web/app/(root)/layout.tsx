import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fontClasses } from "../fonts";
import "../globals.css";

export const metadata: Metadata = { title: "CreativeVerse Academy" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="fr" className={fontClasses}><body>{children}</body></html>;
}
