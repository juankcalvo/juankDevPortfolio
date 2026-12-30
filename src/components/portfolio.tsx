import { Art } from "@/components/art";
import { Demo } from "@/components/demo";
import { MotionToggle } from "@/components/motion";
import { contact, content, type Lang } from "@/lib/content";

export function Portfolio({ lang }: { lang: Lang }) {
  const t = content[lang];
  const otherLang = lang === "en" ? "es" : "en";
  const email = contact.email && `mailto:${contact.email}`;

  return (
    <>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <header className="bar">
        <a className="brand" href="#main">Juan Carlos Calvo</a>
        <nav>
          <a href="#work">{t.nav.work}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#contact">{t.nav.contact}</a>
          <a className="lang" href={lang === "en" ? "/es" : "/"} lang={otherLang} hrefLang={otherLang}>{t.nav.other}</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero band">
          <div className="lead">
            <p className="name">{t.hero.name}</p>
            <h1>{t.hero.title}</h1>
            <p className="body">{t.hero.body}</p>
            <p className="actions">
              <a className="button" href="#work">{t.hero.work}</a>
              <a className="button quiet" href={t.cv.href} download>{t.cv.label}</a>
            </p>
          </div>
          <div className="try">
            <h2>{t.demo.heading}</h2>
            <p>{t.demo.intro}</p>
            <Demo t={t.demo} />
          </div>
        </section>

        <section className="work" id="work">
          <div className="band head">
            <h2>{t.work.heading}</h2>
            <p>{t.work.intro}</p>
            <MotionToggle play={t.work.play} pause={t.work.pause} />
          </div>
          {t.work.items.map((item) => (
            <article key={item.name} className={`sheet ${item.art}-sheet`}>
              <div className="band">
                <div className="text">
                  <h3>{item.name}</h3>
                  <p className="what">{item.what}</p>
                  <p>{item.body}</p>
                  <p className="role"><b>{item.role}</b>{item.stack && <span>{item.stack}</span>}</p>
                </div>
                <Art id={item.art} words={t.work.art} />
              </div>
            </article>
          ))}
        </section>

        <section className="band past" id="experience">
          <h2>{t.experience.heading}</h2>
          <ol>
            {t.experience.items.map((job) => (
              <li key={job.where}>
                <time>{job.when}</time>
                <div>
                  <h3>{job.where}</h3>
                  <p className="what">{job.role}</p>
                </div>
                <p>{job.what}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="band about">
          <div>
            <h2>{t.about.heading}</h2>
            <dl>
              {t.about.skills.map(([name, list]) => (
                <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
              ))}
            </dl>
          </div>
          <div className="aside">
            <h3>{t.about.studyHeading}</h3>
            <ul>{t.about.study.map((line) => <li key={line}>{line}</li>)}</ul>
            <h3>{t.about.gameHeading}</h3>
            <p>{t.about.game}</p>
          </div>
        </section>

        <section className="band contact" id="contact">
          <h2>{t.contact.heading}</h2>
          <p>{t.contact.body}</p>
          <p className="actions">
            {email && <a className="button" href={email}>{t.contact.write}</a>}
            <a className={email ? "button quiet" : "button"} href={contact.whatsapp}>{t.contact.whatsapp}</a>
            <a className="button quiet" href={t.cv.href} download>{t.cv.label}</a>
          </p>
          <footer>
            <a href={contact.linkedin}>LinkedIn</a>
            <a href={contact.github}>GitHub</a>
            <span>San José, Costa Rica</span>
          </footer>
        </section>
      </main>
    </>
  );
}
