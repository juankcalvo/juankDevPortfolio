import { Header, paths } from "@/components/header";
import { contact, content, type Lang } from "@/lib/content";

export function Services({ lang }: { lang: Lang }) {
  const { services: t, nav, cv } = content[lang];
  return (
    <>
      <Header lang={lang} page="services" />
      <main id="main" className="services">
        <div className="intro">
          <h1>{t.title}</h1>
          <p>{t.line}</p>
          <ul className="links">
            <li><a href={contact.whatsapp}>{t.ask}</a></li>
            <li><a href={`${paths.home[lang]}#experience`}>{nav.experience}</a></li>
            <li><a href={cv.href} download>{cv.label}</a></li>
          </ul>
        </div>
        {[{ heading: t.heading, rows: t.items }, { heading: t.how, rows: t.steps }].map(({ heading, rows }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <dl>
              {rows.map(([name, body]) => <div key={name}><dt>{name}</dt><dd>{body}</dd></div>)}
            </dl>
          </section>
        ))}
      </main>
    </>
  );
}
