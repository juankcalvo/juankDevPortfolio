import { Form } from "@/components/form";
import { MotionToggle } from "@/components/motion";
import { contact, content, type Lang } from "@/lib/content";

export function Portfolio({ lang }: { lang: Lang }) {
  const t = content[lang];
  const otherLang = lang === "en" ? "es" : "en";
  const links = (
    <ul className="links">
      <li><a href={t.cv.href} download>{t.cv.label}</a></li>
      <li><a href={contact.github}>GitHub</a></li>
      <li><a href={contact.linkedin}>LinkedIn</a></li>
      <li><a href={contact.whatsapp}>WhatsApp</a></li>
      {contact.email && <li><a href={`mailto:${contact.email}`}>{t.contact.email}</a></li>}
    </ul>
  );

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
              {links}
              <MotionToggle play={t.motion.play} pause={t.motion.pause} />
            </section>
            <section id="work">
              <h2>{t.work.heading}</h2>
              {t.work.items.map((item) => (
                <article key={item.name} data-shape={item.shape}>
                  <h3>{item.name}</h3>
                  <p className="quiet">{item.role}</p>
                  <canvas aria-hidden="true" />
                  <p className="body">{item.body}</p>
                  <p className="quiet stack">{item.stack}</p>
                  {item.sites && <p className="sites">{item.sites.map((site) => <a key={site} href={`https://${site}`}>{site}</a>)}</p>}
                </article>
              ))}
            </section>
          </div>
        </div>

        <div className="pair">
          <section id="experience">
            {[{ heading: t.experience.heading, items: t.experience.items }, { heading: t.experience.studies, items: t.experience.study }].map(({ heading, items }) => (
              <div key={heading}>
                <h2>{heading}</h2>
                <ol>
                  {items.map((job) => (
                    <li key={job.where}>
                      <h3>{job.where}</h3>
                      <time>{job.when}</time>
                      <p className="quiet">{job.role}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </section>
          <section>
            <h2>{t.about.heading}</h2>
            <dl>
              {t.about.items.map(([name, list]) => (
                <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
              ))}
            </dl>
          </section>
        </div>

        <section className="contact" id="contact">
          <h2>{t.contact.heading}</h2>
          <div>
            <p>{t.contact.body}</p>
            {links}
          </div>
        </section>
      </main>
    </>
  );
}
