import { Form } from "@/components/form";
import { Header } from "@/components/header";
import { MotionToggle } from "@/components/motion";
import { Jobs, Projects, Terms } from "@/components/rows";
import { contact, content, type Lang } from "@/lib/content";

export function Portfolio({ lang }: { lang: Lang }) {
  const t = content[lang];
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
      <Header lang={lang} page="home" />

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
              <Projects items={t.work.items} />
            </section>
          </div>
        </div>

        <div className="pair">
          <section id="experience">
            <Jobs heading={t.experience.heading} items={t.experience.items} />
            <Jobs heading={t.experience.studies} items={t.experience.study} />
          </section>
          <section>
            <Terms heading={t.about.heading} items={t.about.items} />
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
