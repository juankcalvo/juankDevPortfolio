import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { paths } from "@/components/header";
import { motionScript } from "@/components/motion-script";
import { content, type Lang } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-text" });

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export function metadataFor(lang: Lang, page: keyof typeof paths = "home"): Metadata {
  const { meta, services } = content[lang];
  const title = page === "home" ? meta.title : `${services.title}, Juan Carlos Calvo`;
  const description = page === "home" ? meta.description : services.description;
  const { en, es } = paths[page];
  const url = paths[page][lang];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url, languages: { en, es, "x-default": en } },
    openGraph: { type: "website", url, title, description, locale: lang === "en" ? "en_US" : "es_CR" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={text.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        {children}
      </body>
    </html>
  );
}
