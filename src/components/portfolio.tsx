import { Form } from "@/components/form";
import { MotionToggle } from "@/components/motion";
import { contact, content, type Lang } from "@/lib/content";

export function Portfolio({ lang }: { lang: Lang }) {
  const t = content[lang];
  const otherLang = lang === "en" ? "es" : "en";

  return (
    <>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <header>
        <a href="#main">J. C. Calvo</a>
        <nav>
          <a href="#work">{t.nav.work}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#contact">{t.nav.contact}</a>
          <a href={lang === "en" ? "/es" : "/"} lang={otherLang} hrefLang={otherLang} aria-label={t.nav.otherLabel}>{t.nav.other}</a>
        </nav>
      </header>

      <main id="main">
        <div className="gallery">
          <div className="form"><Form /></div>
          <div className="words">
            <section className="hero" data-shape="sphere">
              <h1>{t.hero.name}</h1>
              <p>{t.hero.line}</p>
              <MotionToggle play={t.motion.play} pause={t.motion.pause} />
            </section>
            <h2 className="hidden" id="work">{t.work.heading}</h2>
            {t.work.items.map((item) => (
              <article key={item.name} data-shape={item.shape}>
                <h3>{item.name}</h3>
                <p>{item.body}</p>
                <p className="quiet">{item.role}</p>
              </article>
            ))}
          </div>
        </div>

        <section className="rows" id="experience">
          <h2>{t.experience.heading}</h2>
          <ol>
            {t.experience.items.map((job) => (
              <li key={job.where}>
                <h3>{job.where}</h3>
                <p>{job.role}</p>
                <time>{job.when}</time>
              </li>
            ))}
          </ol>
        </section>

        <section className="rows">
          <h2>{t.about.heading}</h2>
          <dl>
            {t.about.items.map(([name, list]) => (
              <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
            ))}
          </dl>
        </section>

        <section className="contact" id="contact">
          <h2>{t.contact.heading}</h2>
          <p>{t.contact.body}</p>
          <ul>
            {contact.email && <li><a href={`mailto:${contact.email}`}>{t.contact.email}</a></li>}
            <li><a href={contact.whatsapp}>WhatsApp</a></li>
            <li><a href={contact.linkedin}>LinkedIn</a></li>
            <li><a href={contact.github}>GitHub</a></li>
            <li><a href={t.cv.href} download>{t.cv.label}</a></li>
          </ul>
        </section>
      </main>
    </>
  );
}
