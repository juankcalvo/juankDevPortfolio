import Link from "next/link";
import { Form } from "@/components/form";
import { Header, paths } from "@/components/header";
import { MotionToggle } from "@/components/motion";
import { contact, content, type Lang } from "@/lib/content";

function Columns({ heading, items }: { heading: string; items: string[][] }) {
  return (
    <section className="columns">
      <h2>{heading}</h2>
      <dl>{items.map(([name, body]) => <div key={name}><dt>{name}</dt><dd>{body}</dd></div>)}</dl>
    </section>
  );
}

/** Written for someone who gives the page less than a minute: one idea per line and one thing to do. */
export function Services({ lang }: { lang: Lang }) {
  const { services: t, motion } = content[lang];
  const call = <a className="call" href={`${contact.whatsapp}?text=${encodeURIComponent(t.message)}`}>{t.ask}</a>;
  return (
    <>
      <Header lang={lang} page="services" />
      <main id="main">
        <div className="gallery brief">
          <div className="form"><Form /></div>
          <div className="words">
            <section className="hero" data-shape="sphere">
              <h1>{t.heading}</h1>
              <p>{t.line}</p>
              {call}
            </section>
            <section>
              {t.items.map((item) => (
                <article key={item.name} data-shape={item.shape}>
                  <h2>{item.name}</h2>
                  <canvas aria-hidden="true" />
                  <p>{item.body}</p>
                </article>
              ))}
            </section>
          </div>
        </div>
        <Columns heading={t.results} items={t.proof} />
        <Columns heading={t.monthly} items={t.scope} />
        <Columns heading={t.start} items={t.steps} />
        <section className="contact" id="contact">
          <h2>{t.closing}</h2>
          <div>
            {call}
            <p><Link href={`${paths.home[lang]}#work`}>{t.more}</Link></p>
            <MotionToggle play={motion.play} pause={motion.pause} />
          </div>
        </section>
      </main>
    </>
  );
}
