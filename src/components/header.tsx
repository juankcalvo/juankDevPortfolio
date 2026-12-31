import Link from "next/link";
import { content, type Lang } from "@/lib/content";

export const paths = { home: { en: "/", es: "/es" }, services: { en: "/services", es: "/es/servicios" } };

export function Header({ lang, page }: { lang: Lang; page: keyof typeof paths }) {
  const { nav } = content[lang];
  const otherLang = lang === "en" ? "es" : "en";
  const home = paths.home[lang];
  return (
    <>
      <a className="skip" href="#main">{nav.skip}</a>
      <header>
        <Link href={home}>J. C. Calvo</Link>
        <nav>
          <Link href={`${home}#work`}>{nav.work}</Link>
          <Link href={paths.services[lang]} aria-current={page === "services" ? "page" : undefined}>{nav.services}</Link>
          <Link className="roomy" href={`${home}#experience`}>{nav.experience}</Link>
          <Link href={`${home}#contact`}>{nav.contact}</Link>
          <a href={paths[page][otherLang]} lang={otherLang} hrefLang={otherLang} aria-label={nav.otherLabel}>{nav.other}</a>
        </nav>
      </header>
    </>
  );
}
