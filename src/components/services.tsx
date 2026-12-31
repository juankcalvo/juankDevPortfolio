import { Form } from "@/components/form";
import { Header } from "@/components/header";
import { MotionToggle } from "@/components/motion";
import { Jobs, Projects, Terms } from "@/components/rows";
import { contact, content, type Lang } from "@/lib/content";

export function Services({ lang }: { lang: Lang }) {
  const { services: t, experience, motion, cv } = content[lang];
  const links = (
    <ul className="links">
      <li><a href={contact.whatsapp}>{t.ask}</a></li>
      <li><a href={cv.href} download>{cv.label}</a></li>
      <li><a href={contact.linkedin}>LinkedIn</a></li>
    </ul>
  );
  return (
    <>
      <Header lang={lang} page="services" />
      <main id="main">
        <div className="gallery">
          <div className="form"><Form /></div>
          <div className="words">
            <section className="hero" data-shape="sphere">
              <h1>{t.heading}</h1>
              <p>{t.line}</p>
              {links}
              <MotionToggle play={motion.play} pause={motion.pause} />
            </section>
            <section>
              <h2>{t.scope}</h2>
              <Projects items={t.items} />
            </section>
          </div>
        </div>

        <div className="pair">
          <section><Terms heading={t.start} items={t.steps} /></section>
          <section><Terms heading={t.ways} items={t.options} /></section>
          <section><Jobs heading={t.background} items={experience.items} /></section>
          <section><Terms heading={t.terms} items={t.promises} /></section>
        </div>

        <section className="contact" id="contact">
          <h2>{t.closing}</h2>
          <div>
            <p>{t.invite}</p>
            {links}
          </div>
        </section>
      </main>
    </>
  );
}
