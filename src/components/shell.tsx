import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { motionScript } from "@/components/motion-script";
import { content, type Lang } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-text" });

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export function metadataFor(lang: Lang): Metadata {
  const { title, description } = content[lang].meta;
  const url = lang === "en" ? "/" : "/es";
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url, languages: { en: "/", es: "/es", "x-default": "/" } },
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
