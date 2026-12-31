import type { MetadataRoute } from "next";
import { paths } from "@/components/header";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(paths).flatMap(({ en, es }) => {
    const languages = { en: new URL(en, SITE_URL).href, es: new URL(es, SITE_URL).href };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
