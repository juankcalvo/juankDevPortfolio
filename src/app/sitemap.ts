import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: SITE_URL, es: `${SITE_URL}/es` };
  return [
    { url: languages.en, alternates: { languages } },
    { url: languages.es, alternates: { languages } },
  ];
}
